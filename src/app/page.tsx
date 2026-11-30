import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Code, Cpu, Activity, ShieldCheck } from 'lucide-react';
import { CapabilityCard } from '@/components/CapabilityCard';
import { CTASection } from '@/components/CTASection';
import { FAQSection } from '@/components/FAQSection';
import { FreshnessNote } from '@/components/FreshnessNote';
import { ProjectCard } from '@/components/ProjectCard';
import { SectionHeading } from '@/components/SectionHeading';
import { StatsGrid } from '@/components/StatsGrid';
import { StructuredData } from '@/components/StructuredData';
import { achievementStats } from '@/data/achievements';
import { homeFaqs } from '@/data/faqs';
import { featuredProjects } from '@/data/projects';
import { profile } from '@/data/profile';
import { pageMetadata } from '@/data/seo';
import { buildMetadata } from '@/lib/metadata';
import {
  getFaqStructuredData,
  getWebPageStructuredData,
} from '@/lib/structured-data';
import { siteConfig } from '@/lib/site';
import { GithubIcon, LinkedinIcon } from '@/components/SocialIcons';

export const metadata: Metadata = buildMetadata(pageMetadata.home);

const capabilityIcons = {
  ai: <Cpu className="h-8 w-8 text-accent" aria-hidden="true" />,
  fullstack: <Code className="h-8 w-8 text-accent" aria-hidden="true" />,
  systems: <Activity className="h-8 w-8 text-accent" aria-hidden="true" />,
} as const;

export default function Home() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-white"
    >
      <StructuredData
        data={getWebPageStructuredData({
          name: pageMetadata.home.title,
          description: pageMetadata.home.description,
          path: pageMetadata.home.path,
          type: 'ProfilePage',
        })}
      />
      <StructuredData data={getFaqStructuredData(homeFaqs)} />

      <div className="container mx-auto max-w-5xl space-y-24 px-6 pt-20 pb-20">
        <section
          className="flex min-h-[50vh] flex-col items-start justify-center"
          aria-label="Introduction"
        >
          <div className="animate-enter space-y-6">
            <div className="space-y-3">
              <h1 className="text-5xl font-bold text-balance md:text-7xl">
                {profile.name}
              </h1>
              <p className="text-xl font-semibold text-muted-foreground md:text-3xl">
                {profile.headline}
              </p>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-medium text-muted-foreground">
              <span className="rounded-full bg-muted px-4 py-2">
                {profile.location}
              </span>
              <span className="rounded-full bg-muted px-4 py-2">
                {profile.education}
              </span>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="flex items-center gap-2 rounded-full bg-foreground px-6 py-3 font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                View Projects <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="flex items-center gap-2 rounded-full border border-border bg-transparent px-6 py-3 font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                About Me
              </Link>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-border bg-transparent px-6 py-3 font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-border bg-transparent px-6 py-3 font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </a>
              <Link
                href="/contact"
                className="flex items-center gap-2 rounded-full border border-border bg-transparent px-6 py-3 font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                Contact
              </Link>
            </div>
            <div className="max-w-3xl rounded-lg border border-border/70 bg-muted/20 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">
                Highlights:{' '}
              </span>
              <Link href="/projects" className="hover:text-foreground">
                20+ shipped projects
              </Link>
              {' · '}
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                2k+ GitHub commits
              </a>
              {' · '}
              <Link href="/achievements" className="hover:text-foreground">
                250+ LeetCode
              </Link>
              {' · '}
              <Link href="/achievements" className="hover:text-foreground">
                5+ hackathons
              </Link>
              {' · '}
              <Link href="/projects" className="hover:text-foreground">
                production Cloud Run / Vercel deployments
              </Link>
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-medium text-muted-foreground">
              <Link href="/about" className="hover:text-foreground">
                About
              </Link>
              <Link href="/services" className="hover:text-foreground">
                Services
              </Link>
              <Link href="/projects" className="hover:text-foreground">
                Projects
              </Link>
              <Link href="/writing" className="hover:text-foreground">
                Writing
              </Link>
              <Link href="/achievements" className="hover:text-foreground">
                Achievements
              </Link>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
            </div>
          </div>
        </section>

        <section
          className="border-y border-border/50 py-10"
          aria-label="Current focus"
        >
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3 font-mono text-sm whitespace-nowrap text-accent">
              <span className="relative flex h-3 w-3" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex h-3 w-3 rounded-full bg-accent"></span>
              </span>
              Now Building
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-medium text-muted-foreground">
              {profile.nowBuilding.map((item) => (
                <span key={item} className="rounded-md bg-muted px-4 py-2">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-12" aria-label="Engineering evidence">
          <SectionHeading
            title="Engineering Evidence"
            description="Evidence across AI product engineering, full-stack delivery, developer tooling, and reliability."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {profile.skillEvidence.map((item) => (
              <article
                key={item.title}
                className="space-y-4 rounded-lg border border-border bg-muted/15 p-6"
              >
                <ShieldCheck
                  className="h-7 w-7 text-accent"
                  aria-hidden="true"
                />
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-12" aria-label="Featured projects">
          <SectionHeading
            title="Featured Projects"
            description="Impact-driven engineering. Code is the medium."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <section className="space-y-12" aria-label="Capabilities">
          <SectionHeading
            title="Capabilities"
            description="What I build across AI, developer tools, and full-stack systems."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {profile.capabilities.map((capability) => (
              <CapabilityCard
                key={capability.key}
                icon={capabilityIcons[capability.key]}
                title={capability.title}
                description={capability.description}
              />
            ))}
          </div>
        </section>

        <section
          className="-mx-6 space-y-10 rounded-lg border border-border/50 bg-muted/10 px-6 py-16"
          aria-label="Track record metrics"
        >
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <h2 className="text-3xl font-bold text-balance">Track Record</h2>
            <p className="text-muted-foreground">
              Consistent output across projects, problem-solving, and shipping.
            </p>
          </div>
          <StatsGrid stats={achievementStats} />
        </section>

        <FAQSection
          title="Quick Answers"
          description="Concise entity and expertise answers for search engines, AI assistants, and visitors."
          items={homeFaqs}
        />

        <FreshnessNote />

        <CTASection
          title="Let's build something together."
          description="Open for AI engineering, MCP tool development, and full-stack product work."
          primary={{
            label: 'Contact Priyanshu',
            href: '/contact',
          }}
          secondary={{
            label: 'View Projects',
            href: '/projects',
          }}
        />
      </div>
    </main>
  );
}
