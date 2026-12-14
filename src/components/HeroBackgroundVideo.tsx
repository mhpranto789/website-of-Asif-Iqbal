import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import { assetConfig } from '../data/assetConfig';

interface HeroBackgroundVideoProps {
  language?: Language;
  videoUrl?: string;
  posterUrl?: string;
}

export const HeroBackgroundVideo: React.FC<HeroBackgroundVideoProps> = ({
  videoUrl = assetConfig.heroVideoUrl,
  posterUrl = assetConfig.heroVideoPosterUrl,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let prefersReducedMotion = false;
    try {
      if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
        prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      }
    } catch {
      // Safe fallback
    }

    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video.loop = true;
    video.muted = true;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && containerRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!videoRef.current) return;
            if (entry.isIntersecting) {
              const playPromise = videoRef.current.play();
              if (playPromise !== undefined) {
                playPromise.then(() => setIsLoaded(true)).catch(() => {});
              }
            } else {
              videoRef.current.pause();
            }
          });
        },
        { threshold: 0.08 }
      );
      observer.observe(containerRef.current);
    } else {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.then(() => setIsLoaded(true)).catch(() => {});
      }
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden select-none">
      {/* Base Editorial Poster Frame */}
      <div
        className="absolute inset-0 bg-cover transition-opacity duration-700 pointer-events-none"
        style={{
          backgroundImage: `url(${posterUrl})`,
          backgroundPosition: 'center 10%',
          opacity: isLoaded ? 0.15 : 0.85,
        }}
      />

      {/* Subtle Ambient Hero Video */}
      {!hasError && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={posterUrl}
          onLoadedData={() => setIsLoaded(true)}
          onCanPlay={() => setIsLoaded(true)}
          onPlay={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`absolute inset-0 w-full h-full object-cover object-[center_10%] sm:object-[center_6%] transition-opacity duration-700 ease-out filter brightness-[0.82] contrast-[1.04] saturate-[0.88] pointer-events-none ${
            isLoaded ? 'opacity-85' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          <source src={videoUrl} type="video/mp4" />
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      )}

      {/* Warm Charcoal-Sepia Editorial Scrims (Zero Neon Glow Orbs) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#161310]/94 via-[#161310]/72 to-[#161310]/25 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#161310] to-transparent pointer-events-none" />
    </div>
  );
};
