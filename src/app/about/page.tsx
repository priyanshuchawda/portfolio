import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { profile } from '@/data/profile';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'About | Priyanshu Chawda',
  description:
    'A little about Priyanshu Chawda: a Computer Engineering student who enjoys building software and understanding how its parts fit together.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <main id="main-content" className="page-wrap about-page">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'About Priyanshu Chawda',
          description:
            'A personal introduction to Priyanshu Chawda, Computer Engineering student and software builder.',
          path: '/about',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">About · Pune, India</p>
        <h1 className="display">Priyanshu Chawda</h1>
        <p>
          I’m a Computer Engineering student at{' '}
          {profile.educationDetails.institution}, graduating in 2028. I build
          native Windows software and Android applications, and explore
          on-device AI and the systems behind it.
        </p>
      </header>
      <section className="split-note">
        <div>
          <p className="eyebrow">Technical focus</p>
          <h2 className="display">What I work on</h2>
        </div>
        <div className="split-note-body">
          <p>
            My projects cover systems software, Android development, local AI
            and API infrastructure. Each area below links to work that shows how
            I have used it.
          </p>
          <ul className="about-skill-list">
            {profile.technicalSkills.map((group) => (
              <li key={group.title}>
                <strong>{group.title}</strong>
                <span>{group.technologies.join(' · ')}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="split-note">
        <div>
          <p className="eyebrow">Education</p>
          <h2 className="display">Computer Engineering</h2>
        </div>
        <div className="split-note-body">
          <p>
            <strong>{profile.educationDetails.degree}</strong>
            <br />
            {profile.educationDetails.institution}
            <br />
            {profile.educationDetails.dates} ·{' '}
            {profile.educationDetails.location}
          </p>
          <p>
            I use project write-ups to show my implementation choices, what I
            measured, and which questions are still open.
          </p>
          <Link className="project-link" href="/resume">
            View and download my résumé <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <section className="reading-room">
        <div>
          <p className="eyebrow">More information</p>
          <h2 className="display">Explore the work</h2>
        </div>
        <div>
          <div className="footer-links">
            <Link href="/projects">Projects ↗</Link>
            <Link href="/achievements">Milestones ↗</Link>
            <Link href="/lab">Lab ↗</Link>
            <Link href="/contact">Contact ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
