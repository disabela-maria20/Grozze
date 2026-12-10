'use client';

import { useState } from 'react';
import { RemoteImage } from './RemoteImage';

/** Proportion assumed until the image loads (banners are usually 16:9). */
const DEFAULT_RATIO = 16 / 9;

/**
 * Background image of a hero (home carousel, movie page).
 *
 * The image is never stretched: it is drawn with `object-cover` in a box
 * that has the image's own proportions (read when it loads), anchored to
 * the right on desktop and to the top on phones. The rest of the hero is
 * filled by a blurred copy of the same image, so the fade into the text
 * side looks like the left side's blur. When the box has to be narrower
 * than the image (a phone in portrait), `cover` crops the edges instead of
 * squashing it.
 *
 * The file itself is used as the API sends it: if an image looks distorted
 * or low-resolution here, it already comes like that from the catalog/CMS.
 */
export function HeroBackdrop({
  src,
  fallbackColor,
  priority = false,
  animate = false,
}: {
  src?: string;
  /** Tint shown while there is no image (or it fails). */
  fallbackColor?: string;
  /** First hero image on the page: load it before anything else. */
  priority?: boolean;
  /** Fade in (carousel slides). */
  animate?: boolean;
}) {
  const [ratio, setRatio] = useState(DEFAULT_RATIO);
  const fade = animate ? 'animate-fade-in' : '';

  return (
    <div
      className="absolute inset-0 -z-20 overflow-hidden opacity-85"
      style={{
        background: `radial-gradient(circle at 75% 20%, ${fallbackColor || '#294630'}, #06110a)`,
      }}
    >
      {src && (
        <>
          {/* Blurred fill: tiny file, scaled up so the blur has no hard edge */}
          <RemoteImage
            src={src}
            alt=""
            fill
            sizes="320px"
            draggable={false}
            aria-hidden
            className={`object-cover scale-110 blur-2xl opacity-70 ${fade}`}
          />
          <div
            className="hero-backdrop-image absolute top-0 right-0 h-full max-w-full max-sm:left-0 max-sm:w-full max-sm:h-auto max-sm:min-h-[52%] max-sm:max-h-full"
            style={{ aspectRatio: ratio }}
          >
            <RemoteImage
              src={src}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 75vw"
              preload={priority}
              fetchPriority={priority ? 'high' : 'auto'}
              draggable={false}
              className={`object-cover object-[center_28%] ${fade}`}
              onLoad={(event) => {
                const { naturalWidth, naturalHeight } = event.currentTarget;
                if (naturalWidth && naturalHeight)
                  setRatio(naturalWidth / naturalHeight);
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}
