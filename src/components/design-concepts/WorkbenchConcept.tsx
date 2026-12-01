'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { PortfolioStudy } from '@/data/project-studies';
import { ProjectArt, ProjectKicker } from './ProjectArt';

export function WorkbenchConcept({ projects }: { projects: PortfolioStudy[] }) {
  const [selected, setSelected] = useState(0);
  const [load, setLoad] = useState(42);
  const project = projects[selected];
  return (
    <div className="workbench-shell">
      <header className="workbench-command">
        <div>
          <span className="workbench-mark">
            PC<span>_</span>
          </span>
          <span>
            PERSONAL SYSTEMS LAB <i>·</i> PUNE / IN
          </span>
        </div>
        <div className="workbench-command-right">
          <span>
            <i /> INDEPENDENT PROJECTS / 2026
          </span>
          <Link href="/contact">CONTACT ↗</Link>
        </div>
      </header>
      <section className="workbench-hero">
        <div className="workbench-hero-copy">
          <p>ENGINEERING / PORTFOLIO 2026</p>
          <h1>
            Priyanshu
            <br />
            <span>Chawda</span>
          </h1>
          <p className="workbench-bio">
            Computer Engineering student building native systems, on-device AI
            and practical software.
          </p>
          <div>
            <Link href="/projects">
              BROWSE PROJECTS <b>↗</b>
            </Link>
            <a href="https://github.com/priyanshuchawda">GITHUB ↗</a>
          </div>
        </div>
        <div className="workbench-console">
          <div className="console-head">
            <span>SYSTEMS / EXPLORING</span>
            <span>01—06</span>
          </div>
          <div
            className="console-orbit"
            role="img"
            aria-label="Native systems, local intelligence and hardware"
          >
            <i />
            <i />
            <i />
            <b>PC</b>
            <span>SYS</span>
            <em>AI</em>
            <small>HW</small>
          </div>
          <div className="console-tags">
            <span>01 / NATIVE</span>
            <span>02 / LOCAL AI</span>
            <span>03 / HARDWARE</span>
          </div>
          <div className="console-meter">
            <label htmlFor="load-slider">
              PIPELINE EXPLORER <span>ILLUSTRATIVE, NOT A BENCHMARK</span>
            </label>
            <input
              id="load-slider"
              type="range"
              min="0"
              max="100"
              value={load}
              onChange={(event) => setLoad(Number(event.currentTarget.value))}
            />
            <div>
              <span>QUEUE OCCUPANCY</span>
              <b>{load}%</b>
            </div>
            <i
              style={
                { '--load': `${load}%` } as CSSProperties & { '--load': string }
              }
            />
          </div>
        </div>
      </section>
      <section className="workbench-projects">
        <div className="workbench-project-index">
          <div className="workbench-section-title">
            <span>PROJECT SELECTOR / 06 ITEMS</span>
            <h2>Choose a system.</h2>
          </div>
          <div
            className="workbench-project-list"
            role="group"
            aria-label="Select a flagship project"
          >
            {projects.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                <span>{item.number}</span>
                <b>{item.name}</b>
                <small>{item.field.split(' · ')[0]}</small>
                <i>↗</i>
              </button>
            ))}
          </div>
        </div>
        <article className="workbench-active">
          <div className="workbench-active-head">
            <ProjectKicker project={project} />
            <span>ACTIVE STUDY / {project.number}</span>
          </div>
          <div className="workbench-active-art">
            <ProjectArt project={project} />
          </div>
          <div className="workbench-active-copy">
            <div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
            </div>
            <Link href={`/projects/${project.slug}`}>
              OPEN CASE STUDY <b>↗</b>
            </Link>
          </div>
          <div className="workbench-active-foot">
            <span>{project.status.toUpperCase()}</span>
            <span>FACTS FROM THE PUBLIC PROJECT RECORD</span>
          </div>
        </article>
      </section>
      <section className="workbench-footer">
        <span>
          BUILD <i>·</i> MEASURE <i>·</i> IMPROVE
        </span>
        <p>Computer Engineering · Expected 2028</p>
        <Link href="/about">ABOUT THIS ENGINEER ↗</Link>
      </section>
    </div>
  );
}
