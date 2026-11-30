import type { Metadata } from 'next';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Lab | Priyanshu Chawda',
  description:
    'Small engineering experiments in embedded systems, robotics simulation and coding-model evaluation, with validation limits stated.',
  path: '/lab',
});

const experiments = [
  {
    number: '01',
    field: 'ESP8266 · robotics · simulation',
    title: 'AgriRover',
    description:
      'A rover firmware and offline dashboard experiment with control and safety abstractions.',
    evidence:
      'Repository evidence reports tests and a successful firmware compile. The firmware was not flashed; physical sensing, movement and stop behavior remain unverified.',
    href: 'https://github.com/priyanshuchawda/AgriRover',
  },
  {
    number: '02',
    field: 'ESP8266 · RTC · OLED',
    title: 'Smart Medicine Reminder',
    description:
      'A small reminder prototype built around a DS3231 real-time clock and SSD1306 display.',
    evidence:
      'This is a scheduling reminder, not a medical device. A reminder signal does not verify that medication was taken.',
    href: 'https://github.com/priyanshuchawda/smart-medicine-reminder-esp8266',
  },
  {
    number: '03',
    field: 'Research engineering · evaluation',
    title: 'Long Context Coding Benchmark',
    description:
      'A commit-locked pilot built around a small set of pull-request-grounded coding tasks.',
    evidence:
      'Three tasks were reviewed. This is an early benchmark pilot, not a general ranking of coding models.',
    href: 'https://github.com/priyanshuchawda/long-context-coding-benchmark',
  },
];

export default function LabPage() {
  return (
    <main id="main-content" className="page-wrap">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Engineering Lab — Priyanshu Chawda',
          description:
            'Experiments and early-stage engineering work with explicit validation boundaries.',
          path: '/lab',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">The lab · prototypes with open questions</p>
        <h1 className="display">
          Some things are worth testing before they are finished.
        </h1>
        <p>
          Hardware projects and evaluation pilots belong here with their rough
          edges intact. I’ll be explicit about what was simulated, compiled,
          tested or physically verified.
        </p>
      </header>
      <section className="work-list" aria-label="Experiments">
        {experiments.map((item) => (
          <article className="work-row" key={item.number}>
            <span className="work-number">{item.number}</span>
            <div>
              <span className="work-field">{item.field}</span>
              <h2 className="display">
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
              </h2>
              <p>{item.description}</p>
              <p>{item.evidence}</p>
            </div>
            <a
              className="work-out"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.title} source repository`}
            >
              Source ↗
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}
