import React, { useState } from 'react';
import { Language } from '../types';
import { getDrivePhotoUrl } from '../data/programGallery';
import { ArrowUpRight, Maximize2 } from 'lucide-react';

interface ProgramPhotoPlateProps {
  photoId: string;
  captionEn: string;
  captionBn: string;
  figureNumber?: string;
  aspectClass?: string;
  width?: 480 | 640 | 1000 | 1200;
  language: Language;
  onInspect?: () => void;
  onOpenAlbum?: () => void;
  albumLabelEn?: string;
  albumLabelBn?: string;
  darkSurface?: boolean;
}

export const ProgramPhotoPlate: React.FC<ProgramPhotoPlateProps> = ({
  photoId,
  captionEn,
  captionBn,
  figureNumber,
  aspectClass = 'aspect-[4/3]',
  width = 1000,
  language,
  onInspect,
  onOpenAlbum,
  albumLabelEn = 'View Work',
  albumLabelBn = 'কাজ দেখুন',
  darkSurface = false,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const caption = language === 'en' ? captionEn : captionBn;

  return (
    <figure className="group space-y-3">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden ${
          darkSurface ? 'bg-[#1B1A18]' : 'bg-[#F3F2EE]'
        }`}
      >
        {errored ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center space-y-1.5">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#A67C37] font-medium">
              {language === 'en' ? 'Archival Frame' : 'আর্কাইভাল ছবি'}
            </span>
            <span className={`font-editorial italic text-sm ${darkSurface ? 'text-[#C8C5BD]' : 'text-[#575550]'}`}>
              {caption}
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={onInspect}
            disabled={!onInspect}
            className={`relative block w-full h-full text-left ${onInspect ? 'cursor-pointer' : 'cursor-default'}`}
            aria-label={onInspect ? `${language === 'en' ? 'Inspect photograph' : 'ছবি বড় করে দেখুন'}: ${caption}` : undefined}
          >
            <img
              src={getDrivePhotoUrl(photoId, width)}
              alt={caption}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              onError={() => setErrored(true)}
              className={`w-full h-full object-cover object-top transition-all duration-700 ease-out ${
                loaded ? 'opacity-100' : 'opacity-0'
              } ${onInspect ? 'group-hover:scale-[1.03]' : ''}`}
            />
            {onInspect && (
              <span
                className="absolute bottom-3.5 right-3.5 w-8 h-8 bg-[#121211]/75 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            )}
          </button>
        )}
      </div>

      <figcaption className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-3 pt-0.5">
        <span
          className={`font-editorial italic text-xs sm:text-sm leading-snug ${
            darkSurface ? 'text-[#C8C5BD]' : 'text-[#575550]'
          }`}
        >
          {figureNumber && (
            <span className="not-italic font-body text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#A67C37] mr-1.5 sm:mr-2 tabular-nums">
              {figureNumber}
            </span>
          )}
          {caption}
        </span>

        {onOpenAlbum && (
          <button
            type="button"
            onClick={onOpenAlbum}
            className={`shrink-0 inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] font-medium transition-colors cursor-pointer self-start sm:self-auto ${
              darkSurface
                ? 'text-[#C9A461] hover:text-white'
                : 'text-[#A67C37] hover:text-[#141413]'
            }`}
          >
            <span>{language === 'en' ? albumLabelEn : albumLabelBn}</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        )}
      </figcaption>
    </figure>
  );
};
