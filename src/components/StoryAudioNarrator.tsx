import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Language } from '../types';
import {
  Play,
  Pause,
  Square,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Mic,
  ChevronDown,
  Loader2,
  Gauge
} from 'lucide-react';

export interface StoryNarrationChapter {
  id: string;
  chapterNumber: string;
  chapterNumberBn: string;
  titleEn: string;
  titleBn: string;
  paragraphsEn: string[];
  paragraphsBn: string[];
}

interface StoryAudioNarratorProps {
  language: Language;
  chapters: StoryNarrationChapter[];
  activeChapterIndex?: number;
  onActiveChapterChange?: (index: number) => void;
  className?: string;
  playTrigger?: number;
}

export type VoiceModelType = 'adam' | 'puck' | 'system';

export const StoryAudioNarrator: React.FC<StoryAudioNarratorProps> = ({
  language,
  chapters,
  activeChapterIndex: controlledIndex,
  onActiveChapterChange,
  className = '',
  playTrigger,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [currentChapterIdx, setCurrentChapterIdx] = useState(0);
  const [currentParagraphIdx, setCurrentParagraphIdx] = useState(0);
  const [selectedVoiceModel, setSelectedVoiceModel] = useState<VoiceModelType>('adam');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [showVoiceSelect, setShowVoiceSelect] = useState(false);

  // Audio references & state
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Record<string, string>>({});
  const activeEngineRef = useRef<'audio' | 'speech' | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const speechHeartbeatRef = useRef<any>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const previousPlayTriggerRef = useRef<number | undefined>(playTrigger);

  const activeChapter = chapters[currentChapterIdx] || chapters[0];
  const activeParagraphs = language === 'en' ? activeChapter.paragraphsEn : activeChapter.paragraphsBn;

  // Format MM:SS helper
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Cancel any ongoing fetch/synthesis operations
  const cancelOperations = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (speechHeartbeatRef.current) {
      clearInterval(speechHeartbeatRef.current);
      speechHeartbeatRef.current = null;
    }
  }, []);

  // Full Stop Action
  const handleStop = useCallback(() => {
    cancelOperations();
    activeEngineRef.current = null;
    setIsPlaying(false);
    setIsPaused(false);
    setIsLoadingAudio(false);
    setCurrentParagraphIdx(0);
    setCurrentTime(0);
    setStatusMessage('');
  }, [cancelOperations]);

  // Clean Web Speech Synthesis Playback
  const playWithWebSpeech = useCallback((chapIdx: number, paraIdx: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setStatusMessage(language === 'en' ? 'Speech not supported in this browser' : 'এই ব্রাউজারে অডিও সাপোর্ট নেই');
      setIsPlaying(false);
      setIsPaused(false);
      setIsLoadingAudio(false);
      return;
    }

    cancelOperations();
    const chapter = chapters[chapIdx];
    if (!chapter) return;

    const paragraphs = language === 'en' ? chapter.paragraphsEn : chapter.paragraphsBn;
    const textToSpeak = paragraphs[paraIdx];

    if (!textToSpeak) {
      if (chapIdx + 1 < chapters.length) {
        const nextChap = chapIdx + 1;
        setCurrentChapterIdx(nextChap);
        setCurrentParagraphIdx(0);
        onActiveChapterChange?.(nextChap);
        playWithWebSpeech(nextChap, 0);
      } else {
        handleStop();
      }
      return;
    }

    activeEngineRef.current = 'speech';
    setIsLoadingAudio(false);
    setIsPlaying(true);
    setIsPaused(false);
    setStatusMessage(
      language === 'en'
        ? `Reading ${chapter.chapterNumber} (Part ${paraIdx + 1}/${paragraphs.length})`
        : `পাঠ চলছে ${chapter.chapterNumberBn} (অংশ ${paraIdx + 1}/${paragraphs.length})`
    );

    const titlePrefix =
      paraIdx === 0
        ? language === 'en'
          ? `${chapter.chapterNumber}: ${chapter.titleEn}. `
          : `${chapter.chapterNumberBn}: ${chapter.titleBn}। `
        : '';

    const utterance = new SpeechSynthesisUtterance(titlePrefix + textToSpeak);
    utterance.lang = language === 'bn' ? 'bn-BD' : 'en-US';
    utterance.rate = playbackSpeed * 0.95;
    utterance.pitch = 0.98;

    // Approximate progress timer for SpeechSynthesis
    const estimatedDurationSecs = Math.max(3, Math.ceil(textToSpeak.split(' ').length / (2.5 * playbackSpeed)));
    setDuration(estimatedDurationSecs);
    setCurrentTime(0);

    const startTime = Date.now();
    const speechProgressInterval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      if (elapsed <= estimatedDurationSecs) {
        setCurrentTime(elapsed);
      }
    }, 250);

    // Chromium speech synthesis heartbeat to prevent 15s freeze bug
    if (speechHeartbeatRef.current) clearInterval(speechHeartbeatRef.current);
    speechHeartbeatRef.current = setInterval(() => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        }
      }
    }, 10000);

    utterance.onend = () => {
      clearInterval(speechProgressInterval);
      const nextPara = paraIdx + 1;
      if (nextPara < paragraphs.length) {
        setCurrentParagraphIdx(nextPara);
        playWithWebSpeech(chapIdx, nextPara);
      } else if (chapIdx + 1 < chapters.length) {
        const nextChap = chapIdx + 1;
        setCurrentChapterIdx(nextChap);
        setCurrentParagraphIdx(0);
        onActiveChapterChange?.(nextChap);
        playWithWebSpeech(nextChap, 0);
      } else {
        handleStop();
      }
    };

    utterance.onerror = (e) => {
      clearInterval(speechProgressInterval);
      if (e.error === 'interrupted' || e.error === 'canceled') {
        return; // Expected on user stop / skip
      }
      console.warn('SpeechSynthesis error:', e);
      setIsPlaying(false);
      setIsPaused(false);
      setIsLoadingAudio(false);
    };

    window.speechSynthesis.speak(utterance);
  }, [chapters, language, playbackSpeed, cancelOperations, onActiveChapterChange, handleStop]);

  // AI Voice Model Playback with automatic caching & seamless fallback
  const playWithAiVoiceModel = useCallback(async (chapIdx: number, paraIdx: number) => {
    cancelOperations();

    const chapter = chapters[chapIdx];
    if (!chapter) return;

    const paragraphs = language === 'en' ? chapter.paragraphsEn : chapter.paragraphsBn;
    const textToSpeak = paragraphs[paraIdx];

    if (!textToSpeak) {
      if (chapIdx + 1 < chapters.length) {
        const nextChap = chapIdx + 1;
        setCurrentChapterIdx(nextChap);
        setCurrentParagraphIdx(0);
        onActiveChapterChange?.(nextChap);
        playWithAiVoiceModel(nextChap, 0);
      } else {
        handleStop();
      }
      return;
    }

    const titlePrefix =
      paraIdx === 0
        ? language === 'en'
          ? `${chapter.chapterNumber}: ${chapter.titleEn}. `
          : `${chapter.chapterNumberBn}: ${chapter.titleBn}। `
        : '';
    const fullText = titlePrefix + textToSpeak;
    const cacheKey = `${selectedVoiceModel}-${language}-${chapIdx}-${paraIdx}`;

    setIsLoadingAudio(true);
    setStatusMessage(
      language === 'en'
        ? `Preparing AI Voice narration...`
        : `স্টুডিও এআই কণ্ঠ প্রস্তুত হচ্ছে...`
    );

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      let audioSrc = audioCacheRef.current[cacheKey];

      if (!audioSrc) {
        // Set a 9s timeout for TTS fetch before seamlessly falling back
        const timeoutId = setTimeout(() => controller.abort(), 9000);

        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: fullText,
            voiceModel: selectedVoiceModel,
            language,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`TTS server response ${response.status}`);
        }

        const data = await response.json();
        if (!data.audioBase64) {
          throw new Error('No audio payload received');
        }

        audioSrc = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
        audioCacheRef.current[cacheKey] = audioSrc;
      }

      // Check if user cancelled while loading
      if (controller.signal.aborted) return;

      const audio = new Audio(audioSrc);
      audioPlayerRef.current = audio;
      activeEngineRef.current = 'audio';
      audio.muted = isMuted;
      audio.playbackRate = playbackSpeed;

      audio.ontimeupdate = () => {
        setCurrentTime(audio.currentTime);
        if (audio.duration && !isNaN(audio.duration)) {
          setDuration(audio.duration);
        }
      };

      audio.onloadedmetadata = () => {
        if (audio.duration && !isNaN(audio.duration)) {
          setDuration(audio.duration);
        }
      };

      audio.onended = () => {
        const nextPara = paraIdx + 1;
        if (nextPara < paragraphs.length) {
          setCurrentParagraphIdx(nextPara);
          playWithAiVoiceModel(chapIdx, nextPara);
        } else if (chapIdx + 1 < chapters.length) {
          const nextChap = chapIdx + 1;
          setCurrentChapterIdx(nextChap);
          setCurrentParagraphIdx(0);
          onActiveChapterChange?.(nextChap);
          playWithAiVoiceModel(nextChap, 0);
        } else {
          handleStop();
        }
      };

      audio.onerror = () => {
        console.warn('Audio playback error, falling back to speech synthesis');
        playWithWebSpeech(chapIdx, paraIdx);
      };

      await audio.play();
      setIsPlaying(true);
      setIsPaused(false);
      setIsLoadingAudio(false);
      setStatusMessage(
        language === 'en'
          ? `Playing ${chapter.chapterNumber} (Part ${paraIdx + 1}/${paragraphs.length})`
          : `পাঠ চলছে ${chapter.chapterNumberBn} (অংশ ${paraIdx + 1}/${paragraphs.length})`
      );
    } catch (err: any) {
      if (controller.signal.aborted) {
        // User aborted intentionally
        setIsLoadingAudio(false);
        return;
      }
      console.warn('AI TTS fallback activated:', err);
      // Seamlessly fallback to browser speech synthesis
      playWithWebSpeech(chapIdx, paraIdx);
    }
  }, [chapters, language, selectedVoiceModel, isMuted, playbackSpeed, cancelOperations, onActiveChapterChange, handleStop, playWithWebSpeech]);

  // Master Play Trigger
  const startPlaying = useCallback((chapIdx: number, paraIdx: number) => {
    if (selectedVoiceModel === 'system') {
      playWithWebSpeech(chapIdx, paraIdx);
    } else {
      playWithAiVoiceModel(chapIdx, paraIdx);
    }
  }, [selectedVoiceModel, playWithWebSpeech, playWithAiVoiceModel]);

  // Handle Play/Pause toggle
  const handlePlayToggle = useCallback(() => {
    // If loading audio, clicking allows cancel
    if (isLoadingAudio) {
      handleStop();
      return;
    }

    // If currently paused, resume accurately based on active engine
    if (isPaused) {
      if (activeEngineRef.current === 'audio' && audioPlayerRef.current) {
        audioPlayerRef.current.play().then(() => {
          setIsPlaying(true);
          setIsPaused(false);
          setStatusMessage(
            language === 'en'
              ? `Playing Chapter ${currentChapterIdx + 1}`
              : `পাঠ চলছে অধ্যায় ${currentChapterIdx + 1}`
          );
        }).catch((e) => {
          console.warn('Resume error:', e);
          startPlaying(currentChapterIdx, currentParagraphIdx);
        });
        return;
      }

      if (activeEngineRef.current === 'speech' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.resume();
        setIsPlaying(true);
        setIsPaused(false);
        setStatusMessage(
          language === 'en'
            ? `Playing Chapter ${currentChapterIdx + 1}`
            : `পাঠ চলছে অধ্যায় ${currentChapterIdx + 1}`
        );
        return;
      }

      // Default restart if engine reference was lost
      startPlaying(currentChapterIdx, currentParagraphIdx);
      return;
    }

    // If currently playing, pause smoothly
    if (isPlaying) {
      if (activeEngineRef.current === 'audio' && audioPlayerRef.current) {
        audioPlayerRef.current.pause();
      }
      if (activeEngineRef.current === 'speech' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.pause();
      }
      setIsPaused(true);
      setIsPlaying(false);
      setStatusMessage(language === 'en' ? 'Narration Paused' : 'পাঠ বিরতিতে রয়েছে');
      return;
    }

    // Start playback
    startPlaying(currentChapterIdx, currentParagraphIdx);
  }, [isLoadingAudio, isPaused, isPlaying, currentChapterIdx, currentParagraphIdx, language, handleStop, startPlaying]);

  // Pause Action
  const handlePause = useCallback(() => {
    if (isLoadingAudio) {
      handleStop();
      return;
    }
    if (activeEngineRef.current === 'audio' && audioPlayerRef.current) {
      audioPlayerRef.current.pause();
    }
    if (activeEngineRef.current === 'speech' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
    setIsPaused(true);
    setIsPlaying(false);
    setStatusMessage(language === 'en' ? 'Narration Paused' : 'পাঠ বিরতিতে রয়েছে');
  }, [isLoadingAudio, handleStop, language]);

  // External trigger handler (e.g. user clicked "Listen to chapter" in chapter list)
  useEffect(() => {
    if (playTrigger && playTrigger !== previousPlayTriggerRef.current) {
      previousPlayTriggerRef.current = playTrigger;
      const targetChap = controlledIndex !== undefined ? controlledIndex : currentChapterIdx;
      setCurrentChapterIdx(targetChap);
      setCurrentParagraphIdx(0);
      startPlaying(targetChap, 0);
    }
  }, [playTrigger, controlledIndex, currentChapterIdx, startPlaying]);

  // Sync controlled index from parent
  useEffect(() => {
    if (controlledIndex !== undefined && controlledIndex >= 0 && controlledIndex < chapters.length) {
      if (controlledIndex !== currentChapterIdx) {
        setCurrentChapterIdx(controlledIndex);
        setCurrentParagraphIdx(0);
        setCurrentTime(0);
        if (isPlaying) {
          startPlaying(controlledIndex, 0);
        }
      }
    }
  }, [controlledIndex, chapters.length, currentChapterIdx, isPlaying, startPlaying]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelOperations();
    };
  }, [cancelOperations]);

  // Skip to next chapter
  const handleNextChapter = () => {
    if (currentChapterIdx + 1 < chapters.length) {
      const nextIdx = currentChapterIdx + 1;
      const shouldContinuePlaying = isPlaying || isLoadingAudio;
      handleStop();
      setCurrentChapterIdx(nextIdx);
      setCurrentParagraphIdx(0);
      onActiveChapterChange?.(nextIdx);
      if (shouldContinuePlaying) {
        startPlaying(nextIdx, 0);
      }
    }
  };

  // Skip to previous chapter
  const handlePrevChapter = () => {
    if (currentChapterIdx > 0) {
      const prevIdx = currentChapterIdx - 1;
      const shouldContinuePlaying = isPlaying || isLoadingAudio;
      handleStop();
      setCurrentChapterIdx(prevIdx);
      setCurrentParagraphIdx(0);
      onActiveChapterChange?.(prevIdx);
      if (shouldContinuePlaying) {
        startPlaying(prevIdx, 0);
      }
    }
  };

  // Jump to specific paragraph/section within current chapter
  const handleSelectParagraph = (paraIdx: number) => {
    if (paraIdx === currentParagraphIdx && (isPlaying || isLoadingAudio)) return;
    const shouldPlay = isPlaying || isPaused || isLoadingAudio || true;
    handleStop();
    setCurrentParagraphIdx(paraIdx);
    if (shouldPlay) {
      startPlaying(currentChapterIdx, paraIdx);
    }
  };

  // Scrubber seeking
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || duration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newTime = pos * duration;
    setCurrentTime(newTime);
    if (audioPlayerRef.current) {
      audioPlayerRef.current.currentTime = newTime;
    }
  };

  // Toggle Mute
  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioPlayerRef.current) {
      audioPlayerRef.current.muted = nextMuted;
    }
  };

  // Toggle Playback Speed
  const cyclePlaybackSpeed = () => {
    const nextSpeed = playbackSpeed === 1 ? 1.25 : playbackSpeed === 1.25 ? 1.5 : 1;
    setPlaybackSpeed(nextSpeed);
    if (audioPlayerRef.current) {
      audioPlayerRef.current.playbackRate = nextSpeed;
    }
    if (isPlaying && activeEngineRef.current === 'speech') {
      // Re-trigger current paragraph with new speed
      playWithWebSpeech(currentChapterIdx, currentParagraphIdx);
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`w-full ${className}`}>
      <div
        className={`bg-white border transition-colors p-5 sm:p-6 ${
          isPlaying
            ? 'border-[#A67C37]'
            : isPaused
            ? 'border-[#DCD9D2]'
            : 'border-[#E8E6E1]'
        }`}
      >
        {/* Top Bar: Chapter Title & Voice Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFECE7]">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#6E6C66]">
              <span className="font-semibold text-[#A67C37]">
                {language === 'en' ? activeChapter.chapterNumber : activeChapter.chapterNumberBn}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {language === 'en'
                  ? `Part ${currentParagraphIdx + 1} of ${activeParagraphs.length}`
                  : `অংশ ${currentParagraphIdx + 1} / ${activeParagraphs.length}`}
              </span>
            </div>
            <h3 className="font-display font-medium text-lg sm:text-xl text-[#141413] truncate">
              {language === 'en' ? activeChapter.titleEn : activeChapter.titleBn}
            </h3>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0 flex-wrap">
            <button
              onClick={cyclePlaybackSpeed}
              className="px-2.5 py-1.5 border border-[#E8E6E1] hover:border-[#A67C37] bg-[#FAFAF8] text-xs font-medium text-[#141413] inline-flex items-center gap-1 transition-colors cursor-pointer tabular-nums"
              title="Change Speed (1x, 1.25x, 1.5x)"
            >
              <Gauge className="w-3.5 h-3.5 text-[#A67C37]" />
              <span>{playbackSpeed}x</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setShowVoiceSelect(!showVoiceSelect)}
                className="px-2.5 py-1.5 border border-[#E8E6E1] hover:border-[#A67C37] bg-[#FAFAF8] text-xs font-medium text-[#141413] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Select Narrator Voice"
              >
                <Mic className="w-3.5 h-3.5 text-[#A67C37]" />
                <span>
                  {selectedVoiceModel === 'adam'
                    ? 'Adam'
                    : selectedVoiceModel === 'puck'
                    ? 'Puck'
                    : 'Browser Voice'}
                </span>
                <ChevronDown className="w-3 h-3 text-[#6E6C66]" />
              </button>

              {showVoiceSelect && (
                <div className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-[#E8E6E1] p-1 shadow-lg z-50 text-xs space-y-0.5">
                  <button
                    onClick={() => {
                      setSelectedVoiceModel('adam');
                      setShowVoiceSelect(false);
                      if (isPlaying) {
                        handleStop();
                        setTimeout(() => playWithAiVoiceModel(currentChapterIdx, currentParagraphIdx), 50);
                      }
                    }}
                    className={`w-full px-3 py-2 text-left transition-colors cursor-pointer flex items-center justify-between ${
                      selectedVoiceModel === 'adam'
                        ? 'bg-[#F3F2EE] text-[#141413] font-semibold'
                        : 'text-[#575550] hover:bg-[#FAFAF8]'
                    }`}
                  >
                    <span>Adam</span>
                    <span className="text-[10px] text-[#A67C37] uppercase tracking-wider">Deep</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedVoiceModel('puck');
                      setShowVoiceSelect(false);
                      if (isPlaying) {
                        handleStop();
                        setTimeout(() => playWithAiVoiceModel(currentChapterIdx, currentParagraphIdx), 50);
                      }
                    }}
                    className={`w-full px-3 py-2 text-left transition-colors cursor-pointer flex items-center justify-between ${
                      selectedVoiceModel === 'puck'
                        ? 'bg-[#F3F2EE] text-[#141413] font-semibold'
                        : 'text-[#575550] hover:bg-[#FAFAF8]'
                    }`}
                  >
                    <span>Puck</span>
                    <span className="text-[10px] text-[#A67C37] uppercase tracking-wider">Warm</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedVoiceModel('system');
                      setShowVoiceSelect(false);
                      if (isPlaying) {
                        handleStop();
                        setTimeout(() => playWithWebSpeech(currentChapterIdx, currentParagraphIdx), 50);
                      }
                    }}
                    className={`w-full px-3 py-2 text-left transition-colors cursor-pointer flex items-center justify-between ${
                      selectedVoiceModel === 'system'
                        ? 'bg-[#F3F2EE] text-[#141413] font-semibold'
                        : 'text-[#575550] hover:bg-[#FAFAF8]'
                    }`}
                  >
                    <span>Browser Voice</span>
                    <span className="text-[10px] text-[#6E6C66] uppercase tracking-wider">Native</span>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={toggleMute}
              className={`p-2 border transition-colors cursor-pointer ${
                isMuted
                  ? 'border-[#9A3412]/40 bg-[#9A3412]/10 text-[#9A3412]'
                  : 'border-[#E8E6E1] hover:border-[#A67C37] text-[#575550] hover:text-[#141413] bg-[#FAFAF8]'
              }`}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="pt-3.5 pb-2 flex items-center gap-2.5 overflow-x-auto">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#6E6C66] whitespace-nowrap">
            {language === 'en' ? 'Parts' : 'অংশ'}
          </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {activeParagraphs.map((_, idx) => {
              const isCurrent = currentParagraphIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectParagraph(idx)}
                  className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    isCurrent && isPlaying
                      ? 'bg-[#A67C37] text-[#FAFAF8]'
                      : isCurrent
                      ? 'bg-[#141413] text-[#FAFAF8]'
                      : 'bg-[#F3F2EE] hover:bg-[#E8E6E1] text-[#3B3A37]'
                  }`}
                >
                  {language === 'en' ? `Part ${idx + 1}` : `অংশ ${idx + 1}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Scrubber */}
        <div className="py-3 space-y-1.5">
          <div
            ref={progressBarRef}
            onClick={handleSeek}
            className="w-full h-1.5 bg-[#E8E6E1] hover:bg-[#DCD9D2] cursor-pointer relative overflow-hidden transition-colors"
          >
            <div
              className="h-full bg-[#A67C37] transition-all duration-150"
              style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-[#6E6C66] tabular-nums">
            <span className="font-medium text-[#141413]">{formatTime(currentTime)}</span>
            <span className="flex items-center gap-1.5 truncate max-w-[280px] sm:max-w-none">
              {isLoadingAudio ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin text-[#A67C37] shrink-0" />
                  <span className="text-[#A67C37]">
                    {language === 'en' ? 'Preparing narration...' : 'পাঠ প্রস্তুত হচ্ছে...'}
                  </span>
                </>
              ) : isPlaying ? (
                <span className="text-[#141413] font-medium truncate">
                  {statusMessage || (language === 'en' ? 'Playing narration' : 'পাঠ চলছে')}
                </span>
              ) : isPaused ? (
                <span className="text-[#A67C37] font-medium">
                  {language === 'en' ? 'Paused' : 'বিরতিতে রয়েছে'}
                </span>
              ) : (
                <span>{language === 'en' ? 'Audio edition ready' : 'অডিও সংস্করণ প্রস্তুত'}</span>
              )}
            </span>
            <span>{duration > 0 ? formatTime(duration) : '0:00'}</span>
          </div>
        </div>

        {/* Transport Controls Bar */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <div className="hidden sm:block">
            <select
              value={currentChapterIdx}
              onChange={(e) => {
                const idx = Number(e.target.value);
                const shouldContinue = isPlaying || isLoadingAudio;
                handleStop();
                setCurrentChapterIdx(idx);
                setCurrentParagraphIdx(0);
                onActiveChapterChange?.(idx);
                if (shouldContinue) {
                  startPlaying(idx, 0);
                }
              }}
              className="px-3 py-1.5 border border-[#E8E6E1] bg-[#FAFAF8] text-xs font-medium text-[#141413] focus:outline-none focus:border-[#A67C37] cursor-pointer max-w-[220px] truncate"
            >
              {chapters.map((ch, idx) => (
                <option key={ch.id} value={idx}>
                  {language === 'en' ? ch.chapterNumber : ch.chapterNumberBn}:{' '}
                  {language === 'en' ? ch.titleEn : ch.titleBn}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 mx-auto sm:mx-0">
            <button
              onClick={handlePrevChapter}
              disabled={currentChapterIdx === 0}
              className={`p-2 border transition-colors cursor-pointer ${
                currentChapterIdx === 0
                  ? 'border-[#EFECE7] text-[#C8C5BE] cursor-not-allowed'
                  : 'border-[#E8E6E1] text-[#141413] hover:border-[#A67C37] bg-[#FAFAF8]'
              }`}
              title="Previous Chapter"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              onClick={handlePlayToggle}
              className={`h-10 px-5 font-semibold text-xs uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors cursor-pointer ${
                isLoadingAudio
                  ? 'bg-[#A67C37] text-[#FAFAF8]'
                  : isPlaying
                  ? 'bg-[#A67C37] hover:bg-[#876329] text-[#FAFAF8]'
                  : 'bg-[#141413] hover:bg-[#A67C37] text-[#FAFAF8]'
              }`}
              title={isPlaying ? 'Pause Narration' : isPaused ? 'Resume Narration' : 'Play Narration'}
            >
              {isLoadingAudio ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{language === 'en' ? 'Cancel' : 'বাতিল'}</span>
                </>
              ) : isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>{language === 'en' ? 'Pause' : 'থামান'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {isPaused
                      ? language === 'en'
                        ? 'Resume'
                        : 'পুনরায় চালান'
                      : language === 'en'
                      ? 'Listen'
                      : 'শুনুন'}
                  </span>
                </>
              )}
            </button>

            <button
              onClick={handleStop}
              disabled={!isPlaying && !isPaused && !isLoadingAudio}
              className={`p-2.5 border transition-colors cursor-pointer ${
                isPlaying || isPaused || isLoadingAudio
                  ? 'border-[#E8E6E1] text-[#141413] hover:border-[#9A3412] hover:text-[#9A3412] bg-[#FAFAF8]'
                  : 'border-[#EFECE7] text-[#C8C5BE] cursor-not-allowed bg-white'
              }`}
              title="Stop Narration"
            >
              <Square className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={handleNextChapter}
              disabled={currentChapterIdx === chapters.length - 1}
              className={`p-2 border transition-colors cursor-pointer ${
                currentChapterIdx === chapters.length - 1
                  ? 'border-[#EFECE7] text-[#C8C5BE] cursor-not-allowed'
                  : 'border-[#E8E6E1] text-[#141413] hover:border-[#A67C37] bg-[#FAFAF8]'
              }`}
              title="Next Chapter"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <div className="hidden sm:block text-[11px] uppercase tracking-[0.14em] text-[#6E6C66]">
            {language === 'en' ? 'Audio Monograph' : 'অডিও বয়ান'}
          </div>
        </div>
      </div>
    </div>
  );
};
