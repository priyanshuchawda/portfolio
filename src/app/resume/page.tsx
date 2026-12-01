import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { featuredStudies } from '@/data/project-studies';
import { profile } from '@/data/profile';
import { siteConfig } from '@/lib/site';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Résumé | Priyanshu Chawda',
  description:
    'Résumé of Priyanshu Chawda, Computer Engineering student at PES Modern College of Engineering, with selected systems, Android, AI and web projects.',
  path: '/resume',
});

export default function ResumePage() {
  return (
    <main id="main-content" className="page-wrap resume-page">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Résumé — Priyanshu Chawda',
          description:
            'Education, technical focus and selected engineering projects.',
          path: '/resume',
        })}
      />
      <header className="page-intro resume-heading">
        <div className="resume-heading-row">
          <div>
            <p className="eyebrow">Résumé</p>
            <h1 className="display">Priyanshu Chawda</h1>
            <p>
              Computer Engineering student · Native systems · Android · Applied
              AI
            </p>
          </div>
          <a
            className="button-primary resume-download"
            href="/documents/priyanshu-chawda-resume.pdf"
            download
          >
            Download PDF
          </a>
        </div>
        <nav className="resume-links" aria-label="Contact and profiles">
          <a href={`mailto:${profile.links.email}`}>Email</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span>{profile.educationDetails.location}</span>
        </nav>
        <p className="resume-print-hint">
          You can also print this page or save it as a PDF.
        </p>
      </header>

      <section className="resume-section" aria-labelledby="resume-summary">
        <h2 id="resume-summary">Summary</h2>
        <p>
          I build native Windows software and Android applications, and explore
          on-device AI and API infrastructure. My project work includes a C++
          recording pipeline, Android widgets, camera capability research and
          confirmation-gated local model actions.
        </p>
      </section>

      <section className="resume-section" aria-labelledby="resume-education">
        <h2 id="resume-education">Education</h2>
        <div className="resume-education-row">
          <div>
            <h3>{profile.educationDetails.degree}</h3>
            <p>{profile.educationDetails.institution}</p>
          </div>
          <p>
            {profile.educationDetails.dates}
            <br />
            {profile.educationDetails.location}
          </p>
        </div>
      </section>

      <section className="resume-section" aria-labelledby="resume-skills">
        <h2 id="resume-skills">Technical skills</h2>
        <div className="resume-skills-grid">
          {profile.technicalSkills.map((group) => (
            <div className="resume-skill" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.technologies.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section" aria-labelledby="resume-projects">
        <div className="resume-section-heading">
          <h2 id="resume-projects">Selected engineering work</h2>
          <Link href="/projects">All projects</Link>
        </div>
        <div className="resume-project-list">
          {featuredStudies.map((study) => (
            <article
              className="resume-project"
              data-resume-project={study.slug}
              key={study.slug}
            >
              <div>
                <h3>
                  <Link href={`/projects/${study.slug}`}>{study.name}</Link>
                </h3>
                <p className="resume-project-field">{study.field}</p>
                <p>{study.summary}</p>
              </div>
              <div className="resume-project-links">
                <Link href={`/projects/${study.slug}`}>Case study</Link>
                <a href={study.href} target="_blank" rel="noreferrer">
                  Source
                </a>
                {study.releaseUrl ? (
                  <a href={study.releaseUrl} target="_blank" rel="noreferrer">
                    Release
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="resume-section resume-contact"
        aria-labelledby="resume-contact"
      >
        <h2 id="resume-contact">Contact</h2>
        <p>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <span aria-hidden="true"> · </span>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <span aria-hidden="true"> · </span>
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </section>
    </main>
  );
}
