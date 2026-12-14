import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SongItem, Language } from '../types';
import { Play, Pause, Volume2, VolumeX, Maximize2, ArrowUpRight, Loader2 } from 'lucide-react';

function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

let playerCounter = 1;

interface CustomSongCardProps {
  song: SongItem;
  index: number;
  language: Language;
  isActive: boolean;
  onActivate: () => void;
  onOpenTheater: () => void;
  variant?: 'dark' | 'light';
}

export const CustomSongCard: React.FC<CustomSongCardProps> = ({
  song,
  index,
  language,
  isActive,
  onActivate,
  onOpenTheater,
  variant = 'dark',
}) => {
  const [hasMountedPlayer, setHasMountedPlayer] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [useHqThumb, setUseHqThumb] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const playerIdRef = useRef<number>(playerCounter++);
  const desiredPlayingRef = useRef(false);
  const isMutedRef = useRef(false);
  const hasHandshakeRef = useRef(false);
  const lastToggleAtRef = useRef(0);
  const handshakeTimersRef = useRef<number[]>([]);

  const youtubeId = song.youtubeId || '';
  const thumbUrl = youtubeId
    ? `https://i.ytimg.com/vi/${youtubeId}/${useHqThumb ? 'hqdefault' : 'maxresdefault'}.jpg`
    : '';

  const originParam =
    typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null'
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';

  const embedSrc = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&enablejsapi=1&controls=0&modestbranding=1&rel=0&fs=0&iv_load_policy=3&playsinline=1&disablekb=1&widgetid=${playerIdRef.current}${originParam}`
    : '';

  const sendCommand = useCallback((func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func,
          args,
          id: playerIdRef.current,
          channel: 'widget',
        }),
        '*'
      );
    } catch {
      // Ignore cross-origin postMessage errors
    }
  }, []);

  const sendListeningHandshake = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        JSON.stringify({
          event: 'listening',
          id: playerIdRef.current,
          channel: 'widget',
        }),
        '*'
      );
      sendCommand('addEventListener', ['onStateChange']);
      sendCommand('addEventListener', ['onReady']);
    } catch {
      // Ignore postMessage errors
    }
  }, [sendCommand]);

  // Listen to YouTube postMessage events strictly from this card's own iframe
  useEffect(() => {
    if (!hasMountedPlayer) return;

    const handleMessage = (event: MessageEvent) => {
      if (!iframeRef.current || event.source !== iframeRef.current.contentWindow) {
        return;
      }

      let payload: {
        event?: string;
        info?: {
          currentTime?: number;
          duration?: number;
          playerState?: number;
          muted?: boolean;
        };
      };

      if (typeof event.data === 'string') {
        try {
          payload = JSON.parse(event.data);
        } catch {
          return;
        }
      } else if (typeof event.data === 'object' && event.data !== null) {
        payload = event.data;
      } else {
        return;
      }

      if (payload.event === 'onReady' || payload.event === 'initialDelivery') {
        hasHandshakeRef.current = true;
        setIsLoading(false);
        if (desiredPlayingRef.current) {
          sendCommand('playVideo');
        } else {
          sendCommand('pauseVideo');
        }
        if (isMutedRef.current) {
          sendCommand('mute');
        }
      }

      if ((payload.event === 'infoDelivery' || payload.event === 'initialDelivery') && payload.info) {
        hasHandshakeRef.current = true;
        const info = payload.info;

        if (typeof info.duration === 'number' && info.duration > 0) {
          setDuration(info.duration);
        }
        if (typeof info.currentTime === 'number' && info.currentTime >= 0) {
          setCurrentTime(info.currentTime);
        }
        if (typeof info.muted === 'boolean') {
          isMutedRef.current = info.muted;
          setIsMuted(info.muted);
        }

        if (typeof info.playerState === 'number') {
          const sinceToggle = Date.now() - lastToggleAtRef.current;

          if (info.playerState === 1) {
            // PLAYING
            setIsLoading(false);
            if (sinceToggle > 500 || desiredPlayingRef.current) {
              desiredPlayingRef.current = true;
              setIsPlaying(true);
            } else {
              sendCommand('pauseVideo');
            }
          } else if (info.playerState === 2) {
            // PAUSED
            setIsLoading(false);
            if (sinceToggle > 500 || !desiredPlayingRef.current) {
              desiredPlayingRef.current = false;
              setIsPlaying(false);
            } else {
              sendCommand('playVideo');
            }
          } else if (info.playerState === 3) {
            // BUFFERING
            if (desiredPlayingRef.current) {
              setIsLoading(true);
            }
          } else if (info.playerState === 0) {
            // ENDED
            desiredPlayingRef.current = false;
            setIsPlaying(false);
            setIsLoading(false);
            setCurrentTime(0);
          }
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [hasMountedPlayer, sendCommand]);

  // Clean up handshake retry timers on unmount
  useEffect(() => {
    return () => {
      handshakeTimersRef.current.forEach((id) => window.clearTimeout(id));
      handshakeTimersRef.current = [];
    };
  }, []);

  // Retry listening handshake briefly after iframe loads until infoDelivery responds
  const handleIframeLoad = useCallback(() => {
    handshakeTimersRef.current.forEach((id) => window.clearTimeout(id));
    handshakeTimersRef.current = [];

    sendListeningHandshake();
    const t1 = window.setTimeout(() => {
      if (!hasHandshakeRef.current) sendListeningHandshake();
    }, 280);
    const t2 = window.setTimeout(() => {
      if (!hasHandshakeRef.current) sendListeningHandshake();
      setIsLoading(false);
    }, 900);
    handshakeTimersRef.current = [t1, t2];
  }, [sendListeningHandshake]);

  // Automatically pause when another song becomes active
  useEffect(() => {
    if (!isActive && hasMountedPlayer && (isPlaying || desiredPlayingRef.current)) {
      desiredPlayingRef.current = false;
      lastToggleAtRef.current = Date.now();
      setIsPlaying(false);
      setIsLoading(false);
      sendCommand('pauseVideo');
    }
  }, [isActive, hasMountedPlayer, isPlaying, sendCommand]);

  // One-touch Play / Pause handler
  const handleTogglePlay = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (!youtubeId) return;

      lastToggleAtRef.current = Date.now();

      if (!hasMountedPlayer) {
        onActivate();
        desiredPlayingRef.current = true;
        setIsPlaying(true);
        setIsLoading(true);
        setHasMountedPlayer(true);
        return;
      }

      if (desiredPlayingRef.current || isPlaying) {
        desiredPlayingRef.current = false;
        setIsPlaying(false);
        setIsLoading(false);
        sendCommand('pauseVideo');
      } else {
        onActivate();
        desiredPlayingRef.current = true;
        setIsPlaying(true);
        sendCommand('playVideo');
      }
    },
    [youtubeId, hasMountedPlayer, isPlaying, onActivate, sendCommand]
  );

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (hasMountedPlayer) {
      sendCommand(nextMuted ? 'mute' : 'unMute');
    }
  };

  const seekByClientX = (clientX: number) => {
    if (!progressRef.current || !duration || !hasMountedPlayer) return;
    const rect = progressRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const targetSec = ratio * duration;
    setCurrentTime(targetSec);
    sendCommand('seekTo', [targetSec, true]);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    seekByClientX(e.clientX);
  };

  const handleTouchSeek = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (e.touches[0]) {
      seekByClientX(e.touches[0].clientX);
    }
  };

  const handleExpandTheater = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasMountedPlayer && (isPlaying || desiredPlayingRef.current)) {
      desiredPlayingRef.current = false;
      lastToggleAtRef.current = Date.now();
      setIsPlaying(false);
      setIsLoading(false);
      sendCommand('pauseVideo');
    }
    onOpenTheater();
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const isDark = variant === 'dark';

  return (
    <article
      className={`group border transition-colors duration-300 flex flex-col overflow-hidden ${
        isDark
          ? isPlaying
            ? 'bg-[#1B1A18] border-[#C9A461]/70'
            : 'bg-[#1B1A18] border-[#262522] hover:border-[#3A3833]'
          : isPlaying
          ? 'bg-white border-[#A67C37]/75'
          : 'bg-white border-[#E8E6E1] hover:border-[#D6D3CB]'
      }`}
    >
      {/* Clean 16:9 Video / Poster Stage */}
      <div className="relative aspect-video w-full bg-[#0E0E0D] overflow-hidden">
        {/* Direct Synchronously-Mounted YouTube IFrame on 1st Touch */}
        {hasMountedPlayer && embedSrc && (
          <iframe
            ref={iframeRef}
            src={embedSrc}
            title={language === 'en' ? song.titleEn : song.titleBn}
            onLoad={handleIframeLoad}
            className="w-full h-full border-0 pointer-events-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}

        {/* Crisp Custom Poster Cover (Shown before 1st touch) */}
        {!hasMountedPlayer && thumbUrl && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={`Play ${song.titleEn}`}
            className="relative w-full h-full block cursor-pointer focus:outline-none text-left touch-manipulation"
          >
            <img
              src={thumbUrl}
              alt={language === 'en' ? song.titleEn : song.titleBn}
              loading="lazy"
              decoding="async"
              onLoad={(e) => {
                if (!useHqThumb && e.currentTarget.naturalWidth <= 120) {
                  setUseHqThumb(true);
                }
              }}
              onError={() => {
                if (!useHqThumb) setUseHqThumb(true);
              }}
              className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                useHqThumb ? 'scale-[1.18] group-hover:scale-[1.21]' : ''
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121211]/75 via-[#121211]/20 to-transparent" />

            {/* Minimal Centered Play Disc */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-[#121211]/80 border border-[#C9A461]/75 group-hover:bg-[#C9A461] text-[#FAFAF8] group-hover:text-[#141413] flex items-center justify-center backdrop-blur-sm transition-all duration-300 shadow-lg">
                <Play className="w-5 h-5 fill-current translate-x-0.5" />
              </span>
            </div>

            {/* Quiet Index & Year Corner */}
            <div className="absolute top-3.5 left-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#EAE8E3]/90 tabular-nums">
              <span className="text-[#C9A461] font-medium">{String(index + 1).padStart(2, '0')}</span>
              <span className="opacity-40" aria-hidden="true">·</span>
              <span>{song.yearText}</span>
            </div>
          </button>
        )}

        {/* Full-Surface One-Touch Play/Pause Overlay when player is active */}
        {hasMountedPlayer && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? `Pause ${song.titleEn}` : `Play ${song.titleEn}`}
            className="absolute inset-0 z-10 cursor-pointer focus:outline-none flex items-center justify-center bg-transparent hover:bg-black/15 transition-colors touch-manipulation"
          >
            {isLoading && (
              <span className="w-12 h-12 rounded-full bg-[#121211]/75 border border-[#C9A461]/55 flex items-center justify-center text-[#C9A461]">
                <Loader2 className="w-5 h-5 animate-spin" />
              </span>
            )}
            {!isLoading && !isPlaying && (
              <span className="w-14 h-14 rounded-full bg-[#121211]/82 border border-[#C9A461]/75 text-[#FAFAF8] flex items-center justify-center backdrop-blur-sm shadow-lg">
                <Play className="w-5 h-5 fill-current translate-x-0.5" />
              </span>
            )}
          </button>
        )}
      </div>

      {/* Bespoke Minimal Custom Control Bar */}
      <div
        className={`px-3.5 sm:px-5 py-2.5 sm:py-3 border-y flex items-center gap-2.5 sm:gap-3.5 ${
          isDark
            ? 'bg-[#151413] border-[#262522]'
            : 'bg-[#FAFAF8] border-[#E8E6E1]'
        }`}
      >
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className={`w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center transition-colors cursor-pointer shrink-0 touch-manipulation ${
            isDark
              ? isPlaying
                ? 'bg-[#C9A461] text-[#141413]'
                : 'bg-[#22211E] text-[#FAFAF8] hover:bg-[#C9A461] hover:text-[#141413]'
              : isPlaying
              ? 'bg-[#A67C37] text-white'
              : 'bg-[#141413] text-[#FAFAF8] hover:bg-[#A67C37]'
          }`}
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 sm:w-3.5 sm:h-3.5 animate-spin" />
          ) : isPlaying ? (
            <Pause className="w-4 h-4 sm:w-3.5 sm:h-3.5 fill-current" />
          ) : (
            <Play className="w-4 h-4 sm:w-3.5 sm:h-3.5 fill-current translate-x-[1px]" />
          )}
        </button>

        {/* Interactive Scrubber (Click + Touch) */}
        <div className="flex-1 flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div
            ref={progressRef}
            onClick={handleSeek}
            onTouchStart={handleTouchSeek}
            onTouchMove={handleTouchSeek}
            role="slider"
            aria-label="Seek track position"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            tabIndex={0}
            className="flex-1 py-3 sm:py-2 cursor-pointer touch-manipulation"
          >
            <div className={`w-full h-1.5 sm:h-1 overflow-hidden ${isDark ? 'bg-[#2E2D29]' : 'bg-[#E8E6E1]'}`}>
              <div
                className={`h-full transition-all duration-150 ${isDark ? 'bg-[#C9A461]' : 'bg-[#A67C37]'}`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <span className={`text-[11px] tabular-nums shrink-0 ${isDark ? 'text-[#A5A29B]' : 'text-[#6E6C66]'}`}>
            {hasMountedPlayer && duration > 0
              ? `${formatTime(currentTime)} / ${formatTime(duration)}`
              : song.yearText}
          </span>
        </div>

        {/* Mute, Theater & YouTube Icons */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
            title={isMuted ? 'Unmute' : 'Mute'}
            className={`w-9 h-9 sm:w-auto sm:h-auto sm:p-1.5 flex items-center justify-center transition-colors cursor-pointer touch-manipulation ${
              isDark
                ? 'text-[#A5A29B] hover:text-[#FAFAF8]'
                : 'text-[#6E6C66] hover:text-[#141413]'
            }`}
          >
            {isMuted ? (
              <VolumeX className={`w-4 h-4 sm:w-3.5 sm:h-3.5 ${isDark ? 'text-[#C9A461]' : 'text-[#A67C37]'}`} />
            ) : (
              <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={handleExpandTheater}
            aria-label="Open Theater View"
            title="Theater View"
            className={`w-9 h-9 sm:w-auto sm:h-auto sm:p-1.5 flex items-center justify-center transition-colors cursor-pointer touch-manipulation ${
              isDark
                ? 'text-[#A5A29B] hover:text-[#C9A461]'
                : 'text-[#6E6C66] hover:text-[#A67C37]'
            }`}
          >
            <Maximize2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>

          {song.externalLink && (
            <a
              href={song.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open on YouTube"
              title="Open on YouTube"
              className={`w-9 h-9 sm:w-auto sm:h-auto sm:p-1.5 flex items-center justify-center transition-colors ${
                isDark
                  ? 'text-[#A5A29B] hover:text-[#FAFAF8]'
                  : 'text-[#6E6C66] hover:text-[#141413]'
              }`}
            >
              <ArrowUpRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Simplified Song Title & Artist */}
      <div className="px-4 sm:px-5 py-4 sm:py-5 flex items-baseline justify-between gap-3 sm:gap-4">
        <div className="min-w-0 space-y-1">
          <h3
            className={`font-display text-xl sm:text-2xl font-medium transition-colors leading-snug truncate ${
              isDark
                ? 'text-[#FAFAF8] group-hover:text-[#C9A461]'
                : 'text-[#141413] group-hover:text-[#A67C37]'
            }`}
          >
            {language === 'en' ? song.titleEn : song.titleBn}
          </h3>
          <p className={`text-xs truncate ${isDark ? 'text-[#A5A29B]' : 'text-[#575550]'}`}>
            {song.artistCredit}
          </p>
        </div>

        <span
          className={`text-[11px] uppercase tracking-[0.16em] tabular-nums shrink-0 ${
            isDark ? 'text-[#C9A461]' : 'text-[#A67C37]'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </article>
  );
};
