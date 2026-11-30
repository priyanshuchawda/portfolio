import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';
import { SocialImageCard, socialImageSize } from '@/lib/social-image';

/** Accessible fallback text for the default portfolio social image. */
export const alt = `${siteConfig.name} - Computer Engineering portfolio`;
/** Pixel dimensions for the default portfolio social image. */
export const size = socialImageSize;
/** MIME type returned by the generated social image endpoint. */
export const contentType = 'image/png';

/** Render the default portfolio social sharing image. */
export default function Image() {
  return new ImageResponse(
    <SocialImageCard
      eyebrow="Computer Engineering / Software / Experiments"
      title={siteConfig.name}
      description="Software projects across native systems, Android, developer tools and computing experiments."
    />,
    size,
  );
}
