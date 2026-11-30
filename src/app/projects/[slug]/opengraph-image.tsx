import { ImageResponse } from 'next/og';
import { getProjectBySlug, projects } from '@/data/projects';
import { getPortfolioStudy, projectStudies } from '@/data/project-studies';
import { siteConfig } from '@/lib/site';
import { SocialImageCard, socialImageSize } from '@/lib/social-image';

/** Restrict generated project social images to known project slugs. */
export const dynamicParams = false;
/** Pixel dimensions for project social images. */
export const size = socialImageSize;
/** MIME type returned by generated project social image endpoints. */
export const contentType = 'image/png';

/** Prebuild social images for every known project route. */
export function generateStaticParams() {
  return [
    ...new Set([
      ...projects.map((project) => project.slug),
      ...projectStudies.map((study) => study.slug),
    ]),
  ].map((slug) => ({ slug }));
}

/** Render a project-specific Open Graph image. */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const study = getPortfolioStudy(slug);

  if (!project && !study) {
    return new Response('Not found', { status: 404 });
  }

  if (study && slug !== 'screen-recorder') {
    return new ImageResponse(
      <SocialImageCard
        eyebrow={`${study.field} / ${siteConfig.name}`}
        title={study.name}
        description={study.summary}
        footer={`${siteConfig.url.replace('https://', '')}/projects/${slug}`}
      />,
      size,
    );
  }

  if (!project) {
    return new Response('Not found', { status: 404 });
  }

  return new ImageResponse(
    <SocialImageCard
      eyebrow={`${project.subtitle} / ${siteConfig.name}`}
      title={project.title}
      description={project.summary}
      footer={`${siteConfig.url.replace('https://', '')}/projects/${slug}`}
    />,
    size,
  );
}
