import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectFeature } from '@/components/portfolio/ProjectFeature';
import { HomeIdentityArtwork } from '@/components/portfolio/HomeIdentityArtwork';
import { StructuredData } from '@/components/StructuredData';
import { projectMilestones } from '@/data/achievements';
import { featuredProjects } from '@/data/project-studies';
import { profile } from '@/data/profile';
import { siteConfig } from '@/lib/site';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';
import './home-v3.css';

export const metadata: Metadata = buildMetadata({
  title: 'Priyanshu Chawda — Computer Engineering student',
  description:
    'Computer Engineering student at PES Modern College of Engineering building native Windows software, Android applications and on-device AI tools.',
  path: '/',
});

export default function Home() {
  return (
    <main id="main-content" className="home-main home-v3">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Priyanshu Chawda — Computer Engineering student',
          description:
            'Personal engineering portfolio of Priyanshu Chawda, a Computer Engineering student at PES Modern College of Engineering in Pune, expected to graduate in 2028.',
          path: '/',
          type: 'ProfilePage',
        })}
      />

      <div className="page-wrap">
        <section className="home-v3-hero" aria-labelledby="home-title">
          <div className="home-v3-intro">
            <p className="eyebrow">
              Computer Engineering student · Pune, India
            </p>
            <h1 id="home-title">Priyanshu Chawda</h1>
            <p className="home-v3-lede">
              I build native Windows software and Android apps, and explore
              on-device AI and the systems behind it.
            </p>
            <p className="home-v3-education">
              B.Tech · {profile.educationDetails.institution} ·{' '}
              {profile.educationDetails.dates}
            </p>
            <div className="home-v3-actions">
              <Link className="button-primary" href="#selected-projects">
                View selected work
              </Link>
              <a
                className="button-secondary"
                href="/documents/priyanshu-chawda-resume.pdf"
                download
              >
                Download résumé PDF
              </a>
            </div>
            <nav className="home-social-links" aria-label="Professional links">
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a href={`mailto:${siteConfig.email}`}>Email</a>
            </nav>
          </div>
          <HomeIdentityArtwork />
        </section>

        <section
          className="home-v3-work"
          id="selected-projects"
          aria-labelledby="work-title"
        >
          <div className="home-v3-section-head">
            <div>
              <h2 id="work-title">Selected projects</h2>
            </div>
            <Link href="/projects">
              All projects <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="home-featured-project">
            <ProjectFeature
              project={featuredProjects[0]}
              index={0}
              headingLevel={3}
              showProof
            />
          </div>

          <div className="home-project-list" aria-label="Other flagship work">
            {featuredProjects.slice(1).map((project) => (
              <article
                className={`home-project-item home-project-item-${project.slug}`}
                key={project.slug}
              >
                <div className="home-project-main">
                  <p>{project.field}</p>
                  <h3>
                    <Link href={project.href}>{project.name}</Link>
                  </h3>
                  <p className="home-project-summary">{project.description}</p>
                  <p className="home-project-technologies">
                    {project.technologies.slice(0, 4).join(' · ')}
                  </p>
                  <p className="home-project-status">
                    {getProjectStatusLabel(project.status)}
                  </p>
                </div>
                <div className="home-project-actions">
                  <Link href={project.href}>Case study</Link>
                  <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                    Source code <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="home-v3-skills" aria-labelledby="skills-title">
          <div className="home-v3-section-head">
            <h2 id="skills-title">Technical focus</h2>
            <Link href="/about">About me</Link>
          </div>
          <div className="home-skills-grid">
            {profile.technicalSkills.map((group) => (
              <article className="home-skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.technologies.join(' · ')}</p>
                <div className="home-skill-project-links">
                  {group.projects.map((project) => (
                    <Link href={project.href} key={project.href}>
                      {project.label} <span aria-hidden="true">↗</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="home-v3-milestones"
          aria-labelledby="milestones-title"
        >
          <div className="home-v3-section-head">
            <h2 id="milestones-title">Selected milestones</h2>
            <Link href="/achievements">All milestones</Link>
          </div>
          <div className="home-milestones-grid">
            {projectMilestones.map((milestone) => (
              <article className="home-milestone" key={milestone.title}>
                <p className="eyebrow">{milestone.category}</p>
                <h3>{milestone.title}</h3>
                <p>{milestone.summary}</p>
                <a href={milestone.href} target="_blank" rel="noreferrer">
                  {milestone.label} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="home-v3-explore" aria-labelledby="explore-title">
          <div className="home-v3-section-head">
            <h2 id="explore-title">More to explore</h2>
          </div>
          <div className="home-explore-links">
            <Link href="/lab">
              <span>Lab &amp; experiments</span>
              <small>Hardware, prototypes and research</small>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/writing">
              <span>Technical notes</span>
              <small>Write-ups from engineering projects</small>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/now">
              <span>Now</span>
              <small>Current work and learning</small>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="home-v3-contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Get in touch</h2>
            <p>
              For software engineering opportunities or a conversation about
              systems, Android and applied AI, reach me here.
            </p>
          </div>
          <div className="home-contact-links">
            <a href={`mailto:${siteConfig.email}`}>Email Priyanshu</a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={siteConfig.github} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <Link href="/resume">Résumé</Link>
          </div>
        </section>
      </div>
    </main>
  );
}

function getProjectStatusLabel(status: string) {
  if (/^Released/i.test(status)) {
    return /ongoing|active/i.test(status)
      ? 'Released · active work'
      : 'Released';
  }
  if (/^Active/i.test(status) || /active engineering/i.test(status)) {
    return 'In active development';
  }
  if (/^Experimental/i.test(status)) return 'Research';
  if (/documented/i.test(status)) return 'Implementation documented';
  return status;
}
