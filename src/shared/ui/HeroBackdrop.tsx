'use client';

import { RemoteImage } from './RemoteImage';

/**
 * Background image of a hero (home carousel, movie page): the banner fills
 * the whole hero, centered, with `object-cover`. Cover keeps the image's
 * own proportions: it never stretches or squashes it, it only crops the
 * edges that don't fit the hero's shape.
 *
 * Without a banner the hero shows only its tinted gradient (no poster).
 * The file is used as the API sends it: if a banner looks distorted or
 * low-resolution here, it already comes like that from the catalog/CMS.
 */
export function HeroBackdrop({
  src,
  fallbackColor,
  priority = false,
  animate = false,
}: {
  /** The movie's banner; leave empty when it only has a poster. */
  src?: string;
  /** Tint shown while there is no image (or it fails). */
  fallbackColor?: string;
  /** First hero image on the page: load it before anything else. */
  priority?: boolean;
  /** Fade in (carousel slides). */
  animate?: boolean;
}) {
  return (
    <div
      className="absolute inset-0 -z-20 overflow-hidden opacity-85"
      style={{
        background: `radial-gradient(circle at 75% 20%, ${fallbackColor || '#294630'}, #06110a)`,
      }}
    >
      {src && (
        <RemoteImage
          src={src}
          alt=""
          fill
          sizes="100vw"
          preload={priority}
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={false}
          className={`object-cover object-[center_28%] ${animate ? 'animate-fade-in' : ''}`}
        />
      )}
    </div>
  );
}
