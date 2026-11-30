'use client';

import Image from 'next/image';
import { useRef } from 'react';

export interface PortfolioMedia {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
}

export function MediaLightbox({ media }: { media: PortfolioMedia }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <figure className="case-product-image">
      <button
        className="media-viewer-trigger"
        type="button"
        aria-label={`Enlarge image: ${media.alt}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={media.sizes}
          priority={media.priority}
        />
        <span aria-hidden="true">View larger ↗</span>
      </button>
      <figcaption>{media.caption}</figcaption>
      <dialog
        className="media-viewer"
        ref={dialogRef}
        aria-label="Expanded project image"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <form method="dialog">
          <button
            className="media-viewer-close"
            aria-label="Close expanded image"
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </form>
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes="90vw"
          priority={media.priority}
        />
        <p>{media.caption}</p>
      </dialog>
    </figure>
  );
}
