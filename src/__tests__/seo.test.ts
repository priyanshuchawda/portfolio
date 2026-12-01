import { describe, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import nextConfig from '../../next.config';
import manifest from '@/app/manifest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import {
  dynamicParams as projectImageDynamicParams,
  generateStaticParams as generateProjectImageStaticParams,
} from '@/app/projects/[slug]/opengraph-image';
import { generateMetadata as generateProjectMetadata } from '@/app/projects/[slug]/page';
import {
  dynamicParams as writingImageDynamicParams,
  generateStaticParams as generateWritingImageStaticParams,
} from '@/app/writing/[slug]/opengraph-image';
import { generateMetadata as generateWritingMetadata } from '@/app/writing/[slug]/page';
import { pageMetadata } from '@/data/seo';
import { buildMetadata } from '@/lib/metadata';
import { getAiProfile, getLlmsText } from '@/lib/ai-profile';
import { sameAsLinks, siteConfig } from '@/lib/site';
import {
  baseStructuredData,
  getFaqStructuredData,
  getProjectListStructuredData,
  getProjectStructuredData,
  getStudyStructuredData,
  getServiceCatalogStructuredData,
  personStructuredData,
  serializeJsonLd,
} from '@/lib/structured-data';
import { getProjectFaqs, homeFaqs } from '@/data/faqs';
import { getProjectBySlug, projects } from '@/data/projects';
import { projectStudies } from '@/data/project-studies';
import { services } from '@/data/services';
import { writingPosts } from '@/data/writing';

const aiProfile = getAiProfile();

const MIN_META_DESCRIPTION_LENGTH = 25;
const MAX_META_DESCRIPTION_LENGTH = 160;
const codeauditProjectUrl = `${siteConfig.url}/projects/codeaudit`;

function getProjectUrl(slug: string) {
  return `${siteConfig.url}/projects/${slug}`;
}

function getMetadataImageUrl(images: unknown) {
  const firstImage = Array.isArray(images) ? images[0] : images;

  if (typeof firstImage === 'string') {
    return firstImage;
  }

  if (firstImage && typeof firstImage === 'object' && 'url' in firstImage) {
    return String(firstImage.url);
  }

  return undefined;
}

function expectValidMetaDescription(label: string, description: string) {
  expect(description, `${label} should not be empty`).toBeTruthy();
  expect(
    description.length,
    `${label} should be at least ${MIN_META_DESCRIPTION_LENGTH} characters`,
  ).toBeGreaterThanOrEqual(MIN_META_DESCRIPTION_LENGTH);
  expect(
    description.length,
    `${label} should be at most ${MAX_META_DESCRIPTION_LENGTH} characters`,
  ).toBeLessThanOrEqual(MAX_META_DESCRIPTION_LENGTH);
}

describe('SEO indexing contract', () => {
  test('keeps page and project titles short and unique for Bing', () => {
    const pageTitles = Object.values(pageMetadata).map((meta) => meta.title);
    const projectTitles = projects.map((project) => project.metaTitle);
    const writingTitles = writingPosts.map((post) => post.metaTitle);
    const titles = [...pageTitles, ...projectTitles, ...writingTitles];

    titles.forEach((title) => {
      expect(title.length).toBeLessThanOrEqual(70);
    });
    expect(new Set(titles).size).toBe(titles.length);
  });

  test('keeps rendered meta descriptions useful, unique, and in Bing range', () => {
    expectValidMetaDescription(
      'siteConfig.description',
      siteConfig.description,
    );
    expect(pageMetadata.home.description).toBe(siteConfig.description);

    const routeDescriptions = [
      ...Object.entries(pageMetadata).map(([key, meta]) => ({
        label: `pageMetadata.${key}.description`,
        description: meta.description,
      })),
      ...projects.map((project) => ({
        label: `projects.${project.slug}.metaDescription`,
        description: project.metaDescription,
      })),
      ...writingPosts.map((post) => ({
        label: `writingPosts.${post.slug}.metaDescription`,
        description: post.metaDescription,
      })),
    ];

    routeDescriptions.forEach(({ label, description }) => {
      expectValidMetaDescription(label, description);
    });

    const descriptions = routeDescriptions.map((item) => item.description);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  test('keeps project descriptions used by schema in Bing range', () => {
    projects.forEach((project) => {
      expectValidMetaDescription(
        `projects.${project.slug}.summary`,
        project.summary,
      );
    });
  });

  test('uses absolute page metadata titles instead of the root title template', () => {
    const metadata = buildMetadata(pageMetadata.contact);

    expect(metadata.title).toEqual({
      absolute: pageMetadata.contact.title,
    });
  });

  test('uses the canonical entity name in Open Graph site metadata', () => {
    const metadata = buildMetadata(pageMetadata.about);

    expect(metadata.openGraph?.siteName).toBe(siteConfig.name);
  });

  test('uses one canonical origin in sitemap and robots', () => {
    const entries = sitemap();
    const robotsTxt = robots();

    expect(entries.length).toBeGreaterThan(1);
    expect(entries[0]?.url).toContain(siteConfig.url);
    expect(robotsTxt.sitemap).toBe(`${siteConfig.url}/sitemap.xml`);
    expect(robotsTxt.host).toBe(siteConfig.url);
    entries.forEach((entry) => {
      const url = new URL(entry.url);
      expect(url.origin).toBe(siteConfig.url);
      expect(entry.url).not.toContain('localhost');
      expect(entry.url).not.toContain('example.com');
    });
  });

  test('keeps the reviewed browser security headers in place', async () => {
    const headerRules =
      typeof nextConfig.headers === 'function'
        ? await nextConfig.headers()
        : [];
    const siteRule = headerRules.find((rule) => rule.source === '/(.*)');
    const headers = new Map(
      siteRule?.headers.map(({ key, value }) => [key.toLowerCase(), value]),
    );

    expect(headers.get('content-security-policy')).toContain(
      "default-src 'self'",
    );
    expect(headers.get('x-content-type-options')).toBe('nosniff');
    expect(headers.get('x-frame-options')).toBe('DENY');
    expect(headers.get('referrer-policy')).toBe(
      'strict-origin-when-cross-origin',
    );
    expect(headers.get('x-xss-protection')).toBe('0');
  });

  test('separates search, training preference, and user-requested fetchers without changing permissions', () => {
    const rules = robots().rules;
    const googleRule = Array.isArray(rules)
      ? rules.find((rule) => rule.userAgent.includes('Googlebot'))
      : undefined;
    const bingRule = Array.isArray(rules)
      ? rules.find((rule) => rule.userAgent.includes('Bingbot'))
      : undefined;
    const searchAiRule = Array.isArray(rules)
      ? rules.find((rule) => rule.userAgent.includes('OAI-SearchBot'))
      : undefined;
    const trainingRule = Array.isArray(rules)
      ? rules.find((rule) => rule.userAgent.includes('GPTBot'))
      : undefined;
    const userFetchRule = Array.isArray(rules)
      ? rules.find((rule) => rule.userAgent.includes('ChatGPT-User'))
      : undefined;
    const bulkRule = Array.isArray(rules)
      ? rules.find((rule) => rule.userAgent.includes('CCBot'))
      : undefined;
    const wildcardRule = Array.isArray(rules)
      ? rules.find((rule) => rule.userAgent === '*')
      : undefined;

    expect(googleRule?.allow).toBe('/');
    expect(bingRule?.allow).toBe('/');
    expect(searchAiRule?.allow).toBe('/');
    expect(trainingRule?.allow).toBe('/');
    expect(userFetchRule?.allow).toBe('/');
    expect(searchAiRule?.userAgent).not.toContain('GPTBot');
    expect(trainingRule?.userAgent).not.toContain('OAI-SearchBot');
    expect(googleRule?.disallow).toContain('/cdn-cgi/');
    expect(bingRule?.disallow).toContain('/cdn-cgi/');
    expect(wildcardRule?.disallow).toContain('/cdn-cgi/');
    expect(bulkRule?.disallow).toBe('/');
  });

  test('serializes structured data safely with canonical sameAs links', () => {
    const serialized = serializeJsonLd({
      ...baseStructuredData,
      probe: '<script>alert(1)</script>',
    });

    expect(serialized).not.toContain('<script>');
    sameAsLinks.forEach((link) => {
      expect(serialized).toContain(link);
    });
  });

  test('does not ship a root loading shell that hides prerendered page content', () => {
    expect(existsSync(join(process.cwd(), 'src/app/loading.tsx'))).toBe(false);
  });

  test('keeps WebSite schema site-name signals complete', () => {
    const websiteSchema = baseStructuredData['@graph'].find(
      (item) => item['@type'] === 'WebSite',
    );

    expect(websiteSchema).toEqual(
      expect.objectContaining({
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        url: siteConfig.url,
      }),
    );
  });

  test('keeps person schema fields populated', () => {
    expect(personStructuredData.name).toBe(siteConfig.name);
    expect(personStructuredData.url).toBe(siteConfig.url);
    expect(siteConfig.profileImage).toMatch(/^https:\/\//);
    expect(personStructuredData.image).toBe(siteConfig.profileImage);
    expect(personStructuredData.image).not.toContain('/opengraph-image');
    expect(personStructuredData.jobTitle).toBe(siteConfig.jobTitle);
    expect(personStructuredData.knowsAbout.length).toBeGreaterThan(0);
    expect(personStructuredData.jobTitle).toBe('Computer Engineering student');
    expect(personStructuredData).not.toHaveProperty('alumniOf');
    expect(personStructuredData).not.toHaveProperty('hasCredential');
  });

  test('generates a browser manifest for Search Console-friendly inspection', () => {
    const webManifest = manifest();

    expect(webManifest.name).toContain(siteConfig.name);
    expect(webManifest.start_url).toBe('/');
    expect(webManifest.icons?.[0]?.src).toBe('/icon.svg');
  });

  test('sitemap includes key routes', () => {
    const urls = sitemap().map((entry) => entry.url);
    const requiredRoutes = [
      siteConfig.url,
      `${siteConfig.url}/about`,
      `${siteConfig.url}/projects`,
      `${siteConfig.url}/services`,
      `${siteConfig.url}/writing`,
      `${siteConfig.url}/achievements`,
      `${siteConfig.url}/contact`,
    ];

    requiredRoutes.forEach((route) => {
      expect(urls).toContain(route);
    });
    expect(urls).toContain(`${siteConfig.url}/contact`);
    writingPosts.forEach((post) => {
      expect(urls).toContain(`${siteConfig.url}/writing/${post.slug}`);
    });
    projects.forEach((project) => {
      expect(urls).toContain(getProjectUrl(project.slug));
    });
  });

  test('sitemap uses stable content dates for freshness signals', () => {
    const entries = sitemap();
    const homeEntry = entries.find((entry) => entry.url === siteConfig.url);
    const projectEntry = entries.find(
      (entry) => entry.url === `${siteConfig.url}/projects/${projects[0].slug}`,
    );
    const writingEntry = entries.find(
      (entry) =>
        entry.url === `${siteConfig.url}/writing/${writingPosts[0].slug}`,
    );

    expect(homeEntry?.lastModified).toBeUndefined();
    expect(projectEntry?.lastModified).toEqual(new Date(projects[0].updatedAt));
    expect(writingEntry?.lastModified).toEqual(
      new Date(writingPosts[0].updatedAt),
    );
    expect(
      entries.filter(
        (entry) => entry.url === `${siteConfig.url}/projects/nimbule`,
      ),
    ).toHaveLength(1);
    expect(
      entries.find(
        (entry) => entry.url === `${siteConfig.url}/projects/nimbule`,
      )?.lastModified,
    ).toBeUndefined();
  });

  test('generates FAQ, project list, and service catalog schema', () => {
    const faqSchema = getFaqStructuredData(homeFaqs);
    const projectListSchema = getProjectListStructuredData(projects);
    const serviceCatalogSchema = getServiceCatalogStructuredData(services);

    expect(faqSchema['@type']).toBe('FAQPage');
    expect(faqSchema.mainEntity.length).toBeGreaterThan(0);
    expect(projectListSchema['@type']).toBe('ItemList');
    expect(projectListSchema.itemListElement.length).toBe(projects.length);
    expect(serviceCatalogSchema['@type']).toBe('OfferCatalog');
    expect(serviceCatalogSchema.itemListElement.length).toBe(services.length);
  });

  test('uses consistent typed source-code markup for current case studies', () => {
    projectStudies.forEach((study) => {
      const schema = getStudyStructuredData(study);
      expect(schema['@type']).toBe('SoftwareSourceCode');
      expect(schema.name).toBe(study.name);
      expect(schema.codeRepository).toBe(study.href);
      expect(schema.url).toBe(getProjectUrl(study.slug));
      if (schema.programmingLanguage) {
        expect(schema.programmingLanguage).toEqual(
          expect.arrayContaining(
            study.technologies.filter((technology) =>
              [
                'C',
                'C++',
                'C#',
                'Java',
                'JavaScript',
                'TypeScript',
                'Python',
                'Kotlin',
                'Rust',
                'Go',
                'Swift',
              ].includes(technology),
            ),
          ),
        );
        expect(schema.programmingLanguage).not.toContain('Next.js');
        expect(schema.programmingLanguage).not.toContain('OAuth');
        expect(schema.programmingLanguage).not.toContain('Android');
      }
    });
  });

  test('generates project FAQ answers without grammar or casing defects', () => {
    projects.forEach((project) => {
      getProjectFaqs(project).forEach((item) => {
        expect(item.answer).not.toMatch(/\bis builds\b/i);
        expect(item.answer).not.toMatch(/\baI\b/);
        expect(item.answer).not.toMatch(/\ba AI\b/);
      });
    });
  });

  test('CodeAudit metadata describes the public code-review scope accurately', async () => {
    const metadata = await generateProjectMetadata({
      params: Promise.resolve({ slug: 'codeaudit' }),
    });

    expect(metadata.alternates?.canonical).toBe('/projects/codeaudit');
    expect(metadata.openGraph?.url).toBe('/projects/codeaudit');
    expect(getMetadataImageUrl(metadata.openGraph?.images)).toBe(
      '/projects/codeaudit/opengraph-image',
    );
    expect(getMetadataImageUrl(metadata.twitter?.images)).toBe(
      '/projects/codeaudit/opengraph-image',
    );
    expect(metadata.title).toEqual({
      absolute: 'CodeAudit | Priyanshu Chawda',
    });
    expect(metadata.description).toContain('repository review helpers');
    expect(metadata.keywords).toBeUndefined();
  });

  test('every project page has canonical metadata, social image, and keyword coverage', async () => {
    await Promise.all(
      projects.map(async (project) => {
        const metadata = await generateProjectMetadata({
          params: Promise.resolve({ slug: project.slug }),
        });
        const imagePath = `/projects/${project.slug}/opengraph-image`;

        const study = projectStudies.find(({ slug }) => slug === project.slug);
        expect(metadata.title).toEqual({
          absolute:
            project.slug === 'screen-recorder'
              ? 'ScreenRecorder · Native Windows Capture | Priyanshu Chawda'
              : study
                ? `${study.name} | Priyanshu Chawda`
                : project.metaTitle,
        });
        expect(metadata.description).toBe(
          project.slug === 'screen-recorder'
            ? 'An engineering case study of a native Windows capture and recording pipeline, its timing boundaries and the limits of one documented performance run.'
            : study
              ? study.summary
              : project.metaDescription,
        );
        expect(metadata.alternates?.canonical).toBe(
          `/projects/${project.slug}`,
        );
        expect(metadata.openGraph?.url).toBe(`/projects/${project.slug}`);
        expect(getMetadataImageUrl(metadata.openGraph?.images)).toBe(imagePath);
        expect(getMetadataImageUrl(metadata.twitter?.images)).toBe(imagePath);
        expect(metadata.keywords).toBeUndefined();
      }),
    );
  });

  test('writing page metadata uses route-specific generated images', async () => {
    const post = writingPosts[0];
    const metadata = await generateWritingMetadata({
      params: Promise.resolve({ slug: post.slug }),
    });
    const expectedImagePath = `/writing/${post.slug}/opengraph-image`;

    expect(getMetadataImageUrl(metadata.openGraph?.images)).toBe(
      expectedImagePath,
    );
    expect(getMetadataImageUrl(metadata.twitter?.images)).toBe(
      expectedImagePath,
    );
  });

  test('generated social image routes are bounded to known slugs', () => {
    expect(projectImageDynamicParams).toBe(false);
    expect(writingImageDynamicParams).toBe(false);
    expect(generateProjectImageStaticParams()).toEqual(
      [
        ...new Set([
          ...projects.map((project) => project.slug),
          ...projectStudies.map((study) => study.slug),
        ]),
      ].map((slug) => ({ slug })),
    );
    expect(generateWritingImageStaticParams()).toEqual(
      writingPosts.map((post) => ({ slug: post.slug })),
    );
  });

  test('CodeAudit MCP structured data includes package, source, and skill install facts', () => {
    const project = getProjectBySlug('codeaudit');
    expect(project).toBeDefined();

    const schema = getProjectStructuredData(project!);

    expect(schema['@type']).toBe('SoftwareSourceCode');
    expect(schema.name).toBe('CodeAudit MCP');
    expect(schema.url).toBe(codeauditProjectUrl);
    expect(schema.sameAs).toEqual(
      expect.arrayContaining([
        'https://github.com/priyanshuchawda/codeaudit',
        'https://www.npmjs.com/package/@priyanshuchawda/codeaudit',
        'https://skills.sh/priyanshuchawda/codeaudit',
      ]),
    );
    expect(schema.codeRepository).toBe(
      'https://github.com/priyanshuchawda/codeaudit',
    );
    expect(schema.runtimePlatform).toBe('Node.js');
    expect(schema.softwareVersion).toBe('0.1.5');
    expect(schema.installUrl).toBe(
      'https://www.npmjs.com/package/@priyanshuchawda/codeaudit',
    );
    expect(schema.usageInfo).toContain('npx -y @priyanshuchawda/codeaudit');
    expect(schema.usageInfo).toContain(
      'npx skills add priyanshuchawda/codeaudit --skill codeaudit',
    );
  });

  test('every project structured data exposes canonical source and freshness facts', () => {
    projects.forEach((project) => {
      const schema = getProjectStructuredData(project);
      const sameAs = [
        project.links.github,
        project.links.demo,
        project.links.npm,
        project.links.skills,
      ].filter(Boolean);

      expect(schema['@type']).toBe(
        project.links.github ? 'SoftwareSourceCode' : 'CreativeWork',
      );
      expect(schema.name).toBe(project.title);
      expect(schema.description).toBe(project.summary);
      expect(schema.url).toBe(getProjectUrl(project.slug));
      expect(schema.dateModified).toBe(project.updatedAt);
      expect(schema.mainEntityOfPage).toBe(getProjectUrl(project.slug));
      expect(schema.codeRepository).toBe(project.links.github);

      if (sameAs.length > 0) {
        expect(schema.sameAs).toEqual(expect.arrayContaining(sameAs));
      }

      if (project.links.github) {
        expect(schema.programmingLanguage).toBeTruthy();
      }
    });
  });

  test('AI-readable discovery files describe the public CodeAudit scope accurately', () => {
    const llmsText = getLlmsText();

    expect(llmsText).toContain(codeauditProjectUrl);
    expect(llmsText).toContain(
      'heuristic review aids, not comprehensive security analysis',
    );

    expect(aiProfile.keyPages).toContain(codeauditProjectUrl);
    expect(aiProfile.image).toBe(siteConfig.profileImage);
    expect(aiProfile.projects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          name: 'CodeAudit',
          url: codeauditProjectUrl,
          github: 'https://github.com/priyanshuchawda/codeaudit',
        }),
      ]),
    );
  });

  test('AI-readable discovery files include every current project page', () => {
    const llmsText = getLlmsText();

    projectStudies.forEach((project) => {
      const projectUrl = getProjectUrl(project.slug);
      const profileProject = aiProfile.projects.find(
        (item) => item.name === project.name,
      );

      expect(llmsText).toContain(project.name);
      expect(llmsText).toContain(projectUrl);
      expect(llmsText).toContain(project.href);
      expect(aiProfile.keyPages).toContain(projectUrl);
      expect(profileProject).toEqual(
        expect.objectContaining({
          name: project.name,
          url: projectUrl,
          summary: expect.any(String),
          github: project.href,
        }),
      );
    });
    expect(aiProfile.education).toEqual({
      program: 'Computer Engineering',
      dates: '2024–2028',
      location: 'Pune, India',
    });
    expect(JSON.stringify(aiProfile)).not.toMatch(
      /PES Modern College of Engineering|B\.Tech/i,
    );
    expect(llmsText).not.toMatch(/PES Modern College of Engineering|B\.Tech/i);
    expect(aiProfile).not.toHaveProperty('lastUpdated');
    expect(aiProfile.keyPages).toContain(`${siteConfig.url}/services`);
  });

  test('legacy RepoSentinel project URL redirects to the CodeAudit project URL', async () => {
    const redirects =
      typeof nextConfig.redirects === 'function'
        ? await nextConfig.redirects()
        : [];

    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: '/projects/reposentinel-mcp',
          destination: '/projects/codeaudit',
          permanent: true,
        }),
      ]),
    );
  });

  test('redirects duplicate hosts and legacy project slugs to canonical project URLs', async () => {
    const redirects =
      typeof nextConfig.redirects === 'function'
        ? await nextConfig.redirects()
        : [];
    const sitemapUrls = sitemap().map((entry) => entry.url);

    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: '/:path*',
          destination: `${siteConfig.url}/:path*`,
          permanent: true,
          has: [
            expect.objectContaining({
              type: 'host',
              value: 'www.priyanshuworks.tech',
            }),
          ],
        }),
        expect.objectContaining({
          source: '/projects/gemma_control',
          destination: '/projects/gemma-control',
          permanent: true,
        }),
        expect.objectContaining({
          source: '/projects/screen_recorder',
          destination: '/projects/screen-recorder',
          permanent: true,
        }),
      ]),
    );
    expect(sitemapUrls).not.toContain(
      `${siteConfig.url}/projects/gemma_control`,
    );
    expect(sitemapUrls).not.toContain(
      `${siteConfig.url}/projects/screen_recorder`,
    );
    expect(sitemapUrls).not.toContain(
      `${siteConfig.url}/projects/reposentinel-mcp`,
    );
    sitemapUrls.forEach((url) => {
      expect(url).not.toContain('www.priyanshuworks.tech');
    });
  });
});
