import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../types';
import { Play, Pause, Volume2, VolumeX, Music2, Disc, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface SongItem {
  id: string;
  titleEn: string;
  titleBn: string;
  artistEn: string;
  artistBn: string;
  year: string;
  genreEn: string;
  genreBn: string;
  lyricSampleEn: string[];
  lyricSampleBn: string[];
  audioFrequencyBase: number;
  spotifyUrl?: string;
  youtubeUrl?: string;
}

const FEATURED_SONGS: SongItem[] = [
  {
    id: 'cholo-shobai',
    titleEn: 'Cholo Shobai',
    titleBn: 'চল সবাই',
    artistEn: 'Habib Wahid & Various Artists',
    artistBn: 'হাবিব ওয়াহিদ ও অন্যান্য',
    year: '2016',
    genreEn: 'Inspirational Anthem',
    genreBn: 'অনুপ্রেরণামূলক জাতীয় গান',
    lyricSampleEn: [
      '“Cholo shobai eksathe shopno dekhi,”',
      '“Notun ek bhorer pothe haati...”',
      '“Amader haat dhorlei poth hobe shorol.”'
    ],
    lyricSampleBn: [
      '“চল সবাই একসাথে স্বপ্ন দেখি,”',
      '“নতুন এক ভোরের পথে হাঁটি...”',
      '“আমাদের হাত ধরলেই পথ হবে সরল।”'
    ],
    audioFrequencyBase: 261.63, // C4 note
  },
  {
    id: 'bhoboghure',
    titleEn: 'Bhoboghure',
    titleBn: 'ভবঘুরে',
    artistEn: 'Topu / Yaatri',
    artistBn: 'তপু (যাত্রী)',
    year: '2008',
    genreEn: 'Contemporary Rock Ballad',
    genreBn: 'আধুনিক রক ব্যালাড',
    lyricSampleEn: [
      '“Ami ek bhoboghure moner thikanay,”',
      '“Khujey firi tomai shob kuashay...”',
      '“Tomar chokhe neme asha shondhata je amar.”'
    ],
    lyricSampleBn: [
      '“আমি এক ভবঘুরে মনের ঠিকানায়,”',
      '“খুঁজে ফিরি তোমায় সব কুয়াশায়...”',
      '“তোমার চোখে নেমে আসা সন্ধ্যাটা যে আমার।”'
    ],
    audioFrequencyBase: 293.66, // D4
  },
  {
    id: 'mon-karigor',
    titleEn: 'Mon Karigor',
    titleBn: 'মন কারিগর',
    artistEn: 'Tahsan Khan',
    artistBn: 'তাহসান খান',
    year: '2014',
    genreEn: 'Melodic Romantic',
    genreBn: 'রোমান্টিক মেলোডি',
    lyricSampleEn: [
      '“Mon karigor goreche tomai emon kore,”',
      '“Je dikei takai tomai dekhai pore...”',
      '“Hridoy jeno ek obiroto shur.”'
    ],
    lyricSampleBn: [
      '“মন কারিগর গড়েছে তোমায় এমন করে,”',
      '“যে দিকেই তাকাই তোমায় দেখাই পড়ে...”',
      '“হৃদয় যেন এক অবিরত সুর।”'
    ],
    audioFrequencyBase: 329.63, // E4
  },
  {
    id: 'anonna',
    titleEn: 'Anonna',
    titleBn: 'অনন্যা',
    artistEn: 'Ayub Bachchu / LRB',
    artistBn: 'আইয়ুব বাচ্চু (এলআরবি)',
    year: '1988',
    genreEn: 'Seminal Rock Classic',
    genreBn: 'কালজয়ী ব্যান্ড ক্লাসিক',
    spotifyUrl: 'https://open.spotify.com/track/6j1FTv81yFdARO7LQPfwsj?si=11dedbc2f7fb4051',
    lyricSampleEn: [
      '“Ononna, tumi ki dekhcho amay?”',
      '“Ei raate klanto shob ghoribari...”',
      '“Smriti gulo ghire dhore bohudur theke.”'
    ],
    lyricSampleBn: [
      '“অনন্যা, তুমি কি দেখছো আমায়?”',
      '“এই রাতে ক্লান্ত সব ঘরবাড়ি...”',
      '“স্মৃতিগুলো ঘিরে ধরে বহুদূর থেকে।”'
    ],
    audioFrequencyBase: 349.23, // F4
  },
  {
    id: 'tumi-chhara',
    titleEn: 'Tumi Chhara',
    titleBn: 'তুমি ছাড়া',
    artistEn: 'Partha Barua / Souls',
    artistBn: 'পার্থ বড়ুয়া (সোলস)',
    year: '2004',
    genreEn: 'Acoustic Pop',
    genreBn: 'অ্যাকোস্টিক মেলোডি',
    lyricSampleEn: [
      '“Tumi chhara ar ke ache bolo,”',
      '“Ei bhalobashar shagor paar hobo...”',
      '“Tomari haate haat rekhe choli.”'
    ],
    lyricSampleBn: [
      '“তুমি ছাড়া আর কে আছে বলো,”',
      '“এই ভালোবাসার সাগর পার হবো...”',
      '“তোমারি হাতে হাত রেখে চলি।”'
    ],
    audioFrequencyBase: 392.00, // G4
  },
  {
    id: 'o-priyotoma',
    titleEn: 'O Priyotoma',
    titleBn: 'ও প্রিয়তমা',
    artistEn: 'Arijit Singh & Somlata',
    artistBn: 'অরিজিৎ সিং ও সোমলতা আচার্য্য',
    year: '2023',
    genreEn: 'Romantic Blockbuster',
    genreBn: 'রোমান্টিক আধুনিক ক্লাসিক',
    youtubeUrl: 'https://youtu.be/KUff03C8Ki0?si=gaXZ6MDOQuWoQb0O',
    lyricSampleEn: [
      '“Ei mon tomakei chay sharakhon,”',
      '“O Priyotoma, tumi acho bole...”',
      '“Bhalobashar rong legeche du chokhe.”'
    ],
    lyricSampleBn: [
      '“এই মন তোমাকেই চায় সারাক্ষণ,”',
      '“ও প্রিয়তমা, তুমি আছো বলে...”',
      '“ভালোবাসার রঙ লেগেছে দু চোখে।”'
    ],
    audioFrequencyBase: 440.00, // A4
  },
];

interface GaanChillSoundLoungeProps {
  language: Language;
  onExploreMore?: () => void;
}

export const GaanChillSoundLounge: React.FC<GaanChillSoundLoungeProps> = ({
  language,
  onExploreMore,
}) => {
  const [selectedSongIndex, setSelectedSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeLyricIndex, setActiveLyricIndex] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  const currentSong = FEATURED_SONGS[selectedSongIndex];

  // Rotate lyric line while playing
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveLyricIndex((prev) => (prev + 1) % currentSong.lyricSampleEn.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isPlaying, currentSong]);

  // Subtle web audio synthetic ambient sound generator
  const startAudio = () => {
    try {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxClass) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtxClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Stop existing oscillators
      oscNodesRef.current.forEach((osc) => {
        try { osc.stop(); osc.disconnect(); } catch (e) { /* ignore */ }
      });
      oscNodesRef.current = [];

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMuted ? 0 : 0.08, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Create a warm melodic chord (base + third + fifth)
      const baseFreq = currentSong.audioFrequencyBase;
      const freqs = [baseFreq, baseFreq * 1.25, baseFreq * 1.5];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();

        // Soft sine wave for musical warmth
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // LFO / gentle frequency vibrato
        oscGain.gain.setValueAtTime(0.04 / (idx + 1), ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(masterGain);

        osc.start();
        oscNodesRef.current.push(osc);
      });
    } catch (e) {
      // AudioContext blocked or unsupported in sandbox
    }
  };

  const stopAudio = () => {
    try {
      oscNodesRef.current.forEach((osc) => {
        try { osc.stop(); osc.disconnect(); } catch (e) { /* ignore */ }
      });
      oscNodesRef.current = [];
    } catch (e) {
      // ignore
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      startAudio();
    }
  };

  const handleSelectSong = (index: number) => {
    setSelectedSongIndex(index);
    setActiveLyricIndex(0);
    if (isPlaying) {
      stopAudio();
      setTimeout(() => startAudio(), 100);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(
        nextMuted ? 0 : 0.08,
        audioCtxRef.current.currentTime
      );
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        try { audioCtxRef.current.close(); } catch (e) { /* ignore */ }
      }
    };
  }, []);

  return (
    <div className="bg-[#121211] text-[#FAFAF8] p-5 sm:p-9 lg:p-11 border border-[#262522]">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#262522]">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 bg-[#1B1A18] border border-[#2E2D29] flex items-center justify-center text-[#C9A461] shrink-0">
            <Music2 className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#C9A461] font-medium">
              {language === 'en' ? 'Gaanchill Listening Room' : 'গানচিল লিসেনিং রুম'}
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-medium text-[#FAFAF8] tracking-tight">
              {language === 'en' ? 'The Living Lyrical Archive' : 'জীবন্ত গীতিকবিতা ও সুরের ধারা'}
            </h3>
          </div>
        </div>

        {/* Global Controls & Attribution */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleToggleMute}
            className="w-11 h-11 sm:w-auto sm:h-auto sm:p-2 bg-[#1B1A18] hover:bg-[#262522] border border-[#2E2D29] text-[#A5A29B] hover:text-[#FAFAF8] flex items-center justify-center transition-colors cursor-pointer"
            aria-label={isMuted ? 'Unmute preview sound' : 'Mute preview sound'}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#C9A461]" />}
          </button>

          {onExploreMore && (
            <button
              onClick={onExploreMore}
              className="text-xs uppercase tracking-[0.14em] text-[#D6D3CD] hover:text-[#C9A461] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{language === 'en' ? 'Full Archive' : 'সম্পূর্ণ ক্যাটালগ'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-center">
        {/* Left Column: Turntable & Acoustic Visualizer (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 bg-[#0E0E0D] border border-[#262522] space-y-6">
          {/* Vinyl Record */}
          <div className="relative">
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#161514] p-2 border border-[#2E2D29] flex items-center justify-center relative"
            >
              {/* Vinyl Grooves */}
              <div className="w-full h-full rounded-full border border-[#262522] flex items-center justify-center">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[#22211E] flex items-center justify-center">
                  {/* Center Brass Label */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#1B1A18] border border-[#C9A461]/70 flex items-center justify-center text-center p-1">
                    <Disc className="w-5 h-5 text-[#C9A461]" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Play / Pause Control */}
            <button
              onClick={handleTogglePlay}
              className="absolute -bottom-2 -right-2 w-11 h-11 rounded-full bg-[#C9A461] hover:bg-[#D6B476] text-[#141413] flex items-center justify-center transition-colors cursor-pointer z-20"
              aria-label={isPlaying ? 'Pause song preview' : 'Play song preview'}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current translate-x-0.5" />}
            </button>
          </div>

          {/* Acoustic Soundwave Bars */}
          <div className="w-full flex items-end justify-center gap-1.5 h-12 px-2">
            {[...Array(18)].map((_, i) => {
              const heights = [30, 62, 90, 42, 76, 95, 48, 72, 86, 56, 80, 38, 68, 92, 52, 74, 44, 60];
              const targetHeight = isPlaying ? `${heights[i % heights.length]}%` : '16%';
              const duration = isPlaying ? 0.5 + (i % 6) * 0.14 : 0.6;

              return (
                <motion.div
                  key={i}
                  animate={{ height: targetHeight }}
                  transition={{
                    repeat: isPlaying ? Infinity : 0,
                    repeatType: 'reverse',
                    duration: duration,
                    ease: 'easeInOut',
                  }}
                  className={`w-1 min-h-[5px] transition-colors ${
                    isPlaying
                      ? i % 3 === 0
                        ? 'bg-[#C9A461]'
                        : 'bg-[#8E8B84]'
                      : 'bg-[#2E2D29]'
                  }`}
                />
              );
            })}
          </div>

          <div className="text-center">
            <span className="text-xs text-[#8E8B84]">
              {isPlaying ? (
                <span className="text-[#C9A461] font-medium">
                  {language === 'en' ? 'Ambient chord preview playing' : 'অ্যাম্বিয়েন্ট সুর বাজছে'}
                </span>
              ) : (
                <span>{language === 'en' ? 'Press play for a quiet tonal preview' : 'নীরব সুরের আভাস শুনতে প্লে চাপুন'}</span>
              )}
            </span>
          </div>
        </div>

        {/* Right Column: Song Lyric Stage & Selector (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Song Metadata */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A5A29B]">
              <span className="uppercase tracking-[0.14em] text-[#C9A461] font-medium">
                {language === 'en' ? currentSong.genreEn : currentSong.genreBn}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{currentSong.year}</span>
              <span aria-hidden="true">·</span>
              <span>
                {language === 'en' ? 'Lyrics: Asif Iqbal' : 'কথা: আসিফ ইকবাল'}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h4 className="font-display text-3xl sm:text-4xl text-[#FAFAF8] font-medium tracking-tight">
                {language === 'en' ? currentSong.titleEn : currentSong.titleBn}
              </h4>

              <div className="flex flex-wrap items-center gap-3">
                {currentSong.spotifyUrl && (
                  <a
                    href={currentSong.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#2E2D29] hover:border-[#C9A461] text-[#D6D3CD] hover:text-[#C9A461] text-xs uppercase tracking-[0.12em] font-medium transition-colors"
                    title="Listen on Spotify"
                  >
                    <span>{language === 'en' ? 'Spotify' : 'স্পটিফাই'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {currentSong.youtubeUrl && (
                  <a
                    href={currentSong.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#2E2D29] hover:border-[#C9A461] text-[#D6D3CD] hover:text-[#C9A461] text-xs uppercase tracking-[0.12em] font-medium transition-colors"
                    title="Watch on YouTube"
                  >
                    <span>{language === 'en' ? 'YouTube' : 'ইউটিউব'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm text-[#A5A29B]">
              <span className="text-[#7D7A74]">{language === 'en' ? 'Performed by ' : 'কণ্ঠ: '}</span>
              <span className="font-medium text-[#FAFAF8]">
                {language === 'en' ? currentSong.artistEn : currentSong.artistBn}
              </span>
            </p>
          </div>

          {/* Archival Lyric Excerpt Plate */}
          <div className="p-6 bg-[#1B1A18] border border-[#262522] space-y-3">
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#8E8B84] font-medium">
              {language === 'en' ? 'Selected Lyric Excerpt' : 'নির্বাচিত গীতবাণী'}
            </div>

            <div className="space-y-1.5 py-1 min-h-[88px] flex flex-col justify-center">
              {(language === 'en' ? currentSong.lyricSampleEn : currentSong.lyricSampleBn).map(
                (line, idx) => (
                  <motion.p
                    key={idx}
                    animate={{
                      opacity: isPlaying ? (activeLyricIndex === idx ? 1 : 0.5) : 0.9,
                      x: isPlaying && activeLyricIndex === idx ? 4 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                    className={`font-editorial italic text-lg sm:text-xl transition-colors ${
                      isPlaying && activeLyricIndex === idx
                        ? 'text-[#C9A461]'
                        : 'text-[#E8E6E1]'
                    }`}
                  >
                    {line}
                  </motion.p>
                )
              )}
            </div>
          </div>

          {/* Track Index Selector */}
          <div className="space-y-2.5 pt-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E8B84] block">
              {language === 'en' ? 'Select Recording' : 'অন্য গান নির্বাচন করুন'}
            </span>
            <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
              {FEATURED_SONGS.map((song, idx) => {
                const isCurrent = idx === selectedSongIndex;
                return (
                  <button
                    key={song.id}
                    onClick={() => handleSelectSong(idx)}
                    className={`min-h-[42px] px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-2 border whitespace-nowrap shrink-0 ${
                      isCurrent
                        ? 'bg-[#C9A461] text-[#141413] border-[#C9A461] font-semibold'
                        : 'bg-[#1B1A18] text-[#D6D3CD] border-[#262522] hover:border-[#6E6C66] hover:text-[#FAFAF8]'
                    }`}
                  >
                    <span>{language === 'en' ? song.titleEn : song.titleBn}</span>
                    <span className="text-[10px] opacity-75 tabular-nums">{song.year}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
