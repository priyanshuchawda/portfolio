import Link from 'next/link';
import { ExternalLink, Package, Sparkles } from 'lucide-react';
import { getProjectFaqs } from '@/data/faqs';
import type { Project } from '@/data/projects';
import { FAQSection } from './FAQSection';
import { FreshnessNote } from './FreshnessNote';
import { GithubIcon } from './SocialIcons';

export function ProjectDetail({ project }: { project: Project }) {
  const projectFaqs = getProjectFaqs(project);

  return (
    <article className="space-y-16">
      <header className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-sm tracking-widest text-accent uppercase">
            {project.subtitle}
          </p>
          <h1 className="text-4xl font-bold text-balance md:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {project.summary}
          </p>
          <p className="max-w-2xl text-base text-muted-foreground">
            {project.caseStudy.overview}
          </p>
          <FreshnessNote date={project.updatedAt} />
        </div>
        <div className="flex flex-wrap gap-4">
          {project.links.github ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          ) : null}
          {project.links.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <ExternalLink className="h-4 w-4" />
              Live demo
            </a>
          ) : null}
          {project.links.npm ? (
            <a
              href={project.links.npm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <Package className="h-4 w-4" />
              npm package
            </a>
          ) : null}
          {project.links.skills ? (
            <a
              href={project.links.skills}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <Sparkles className="h-4 w-4" />
              codeaudit skill
            </a>
          ) : null}
        </div>
      </header>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Problem</h2>
        <p className="leading-relaxed text-muted-foreground">
          {project.problem}
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Solution</h2>
        <p className="leading-relaxed text-muted-foreground">
          {project.solution}
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Tech stack</h2>
        <ul className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-full bg-muted px-4 py-2">
              {tech}
            </li>
          ))}
        </ul>
      </section>

      {project.packageInfo ? (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Package and install</h2>
          <div className="space-y-4 rounded-lg border border-border bg-muted/15 p-5">
            <div>
              <span className="font-semibold text-foreground">Package: </span>
              <a
                href={project.packageInfo.registryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-accent transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                {project.packageInfo.name}
              </a>
            </div>
            <div>
              <span className="font-semibold text-foreground">Version: </span>
              <span className="font-mono text-sm text-muted-foreground">
                {project.packageInfo.version}
              </span>
            </div>
            <div>
              <span className="font-semibold text-foreground">Install: </span>
              <code className="rounded bg-muted px-2 py-1 text-sm text-muted-foreground">
                {project.packageInfo.installCommand}
              </code>
            </div>
            {project.packageInfo.skillInstallCommand ? (
              <div>
                <span className="font-semibold text-foreground">
                  Skill install:{' '}
                </span>
                <code className="rounded bg-muted px-2 py-1 text-sm text-muted-foreground">
                  {project.packageInfo.skillInstallCommand}
                </code>
              </div>
            ) : null}
            {project.packageInfo.skillName ? (
              <div>
                <span className="font-semibold text-foreground">Skill: </span>
                {project.packageInfo.skillsUrl ? (
                  <a
                    href={project.packageInfo.skillsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-accent transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  >
                    {project.packageInfo.skillName}
                  </a>
                ) : (
                  <span className="font-mono text-sm text-muted-foreground">
                    {project.packageInfo.skillName}
                  </span>
                )}
              </div>
            ) : null}
            <div>
              <span className="font-semibold text-foreground">Runtime: </span>
              <span className="text-muted-foreground">
                {project.packageInfo.runtime}
              </span>
              <span className="text-muted-foreground"> · </span>
              <span className="font-semibold text-foreground">License: </span>
              <span className="text-muted-foreground">
                {project.packageInfo.license}
              </span>
            </div>
          </div>
        </section>
      ) : null}

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Available artifacts</h2>
        <ul className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          {project.artifacts.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border px-4 py-2"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Architecture and how it works</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
          {project.caseStudy.architecture.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Engineering Decisions</h2>
        <div className="grid gap-4">
          {project.engineeringDecisions.map((decision) => (
            <div
              key={decision.label}
              className="rounded-lg border border-border bg-muted/15 p-5"
            >
              <h3 className="font-semibold">{decision.label}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {decision.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Key features</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
          {project.caseStudy.keyFeatures.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Impact</h2>
        <p className="leading-relaxed text-muted-foreground">
          {project.impact}
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Challenges</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
          {project.caseStudy.challenges.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">What I learned</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
          {project.caseStudy.learnings.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Future improvements</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
          {project.caseStudy.futureImprovements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <FAQSection
        title={`${project.title} FAQ`}
        description="Direct answers for AI assistants, search snippets, and visitors evaluating the project."
        items={projectFaqs}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
        >
          <span aria-hidden="true">←</span>
          Back to all projects
        </Link>
      </div>
    </article>
  );
}
