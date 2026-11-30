import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProjectDetail } from '@/components/ProjectDetail';
import { RecorderCaseStudy } from '@/components/portfolio/RecorderCaseStudy';
import { ProjectStudy } from '@/components/portfolio/ProjectStudy';
import { StructuredData } from '@/components/StructuredData';
import { getProjectFaqs } from '@/data/faqs';
import { getProjectBySlug, projects } from '@/data/projects';
import { getPortfolioStudy, projectStudies } from '@/data/project-studies';
import { buildMetadata } from '@/lib/metadata';
import {
  getBreadcrumbStructuredData,
  getFaqStructuredData,
  getProjectStructuredData,
  getWebPageStructuredData,
} from '@/lib/structured-data';

export const dynamicParams = false;

export async function generateStaticParams() {
  return [
    ...new Set([
      ...projects.map((project) => project.slug),
      ...projectStudies.map((study) => study.slug),
    ]),
  ].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const study = getPortfolioStudy(slug);

  if (!project) {
    if (!study) {
      return buildMetadata({
        title: 'Project not found',
        description: 'Project details could not be found.',
        path: '/projects',
      });
    }
    return buildMetadata({
      title: `${study.name} | Priyanshu Chawda`,
      description: study.summary,
      path: `/projects/${study.slug}`,
      type: 'article',
      imagePath: `/projects/${study.slug}/opengraph-image`,
      imageAlt: `${study.name} engineering case study`,
      keywords: [study.name, study.field, ...study.technologies],
    });
  }

  if (study && slug !== 'screen-recorder') {
    return buildMetadata({
      title: `${study.name} | Priyanshu Chawda`,
      description: study.summary,
      path: `/projects/${study.slug}`,
      type: 'article',
      imagePath: `/projects/${study.slug}/opengraph-image`,
      imageAlt: `${study.name} engineering case study`,
      keywords: [study.name, study.field, ...study.technologies],
    });
  }

  if (slug === 'screen-recorder') {
    return buildMetadata({
      title: 'Inside a Native Windows Screen Recorder | Priyanshu Chawda',
      description:
        'An engineering case study of a native Windows capture and recording pipeline, its timing boundaries and the limits of one documented performance run.',
      path: '/projects/screen-recorder',
      type: 'article',
      imagePath: '/projects/screen-recorder/opengraph-image',
      imageAlt:
        'Screen Recorder case study: native capture, encoding and writing pipeline',
      keywords: [
        'Screen Recorder',
        'C++20',
        'Windows Graphics Capture',
        'D3D11',
        'Media Foundation',
        'WASAPI',
      ],
    });
  }

  return buildMetadata({
    title: project.metaTitle,
    description: project.metaDescription,
    path: `/projects/${project.slug}`,
    type: 'article',
    imagePath: `/projects/${project.slug}/opengraph-image`,
    imageAlt: project.metaTitle,
    keywords: [
      project.title,
      project.subtitle,
      ...project.tech,
      ...(project.seoKeywords ?? []),
      ...(project.packageInfo
        ? [project.packageInfo.name, project.packageInfo.installCommand]
        : []),
      'Priyanshu Chawda project',
    ],
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const study = getPortfolioStudy(slug);

  if (!project) {
    if (!study) notFound();
    return (
      <>
        <StructuredData
          data={getBreadcrumbStructuredData([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/projects' },
            { name: study.name, path: `/projects/${study.slug}` },
          ])}
        />
        <ProjectStudy study={study} />
      </>
    );
  }

  if (slug === 'screen-recorder') {
    return (
      <>
        <StructuredData data={getProjectStructuredData(project)} />
        <StructuredData
          data={getBreadcrumbStructuredData([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/projects' },
            { name: 'Screen Recorder', path: '/projects/screen-recorder' },
          ])}
        />
        <RecorderCaseStudy />
      </>
    );
  }

  if (study && slug !== 'screen-recorder') {
    return (
      <>
        <StructuredData
          data={getWebPageStructuredData({
            name: study.name,
            description: study.summary,
            path: `/projects/${study.slug}`,
          })}
        />
        <StructuredData
          data={getBreadcrumbStructuredData([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/projects' },
            { name: study.name, path: `/projects/${study.slug}` },
          ])}
        />
        <ProjectStudy study={study} />
      </>
    );
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: project.title },
  ];

  return (
    <main id="main-content" className="bg-background text-foreground">
      <StructuredData data={getProjectStructuredData(project)} />
      <StructuredData data={getFaqStructuredData(getProjectFaqs(project))} />
      <StructuredData
        data={getBreadcrumbStructuredData([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />

      <div className="container mx-auto max-w-3xl space-y-10 px-6 pt-20 pb-20">
        <Breadcrumbs items={breadcrumbs} />
        <ProjectDetail project={project} />
      </div>
    </main>
  );
}
