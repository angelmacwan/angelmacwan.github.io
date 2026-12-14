'use client';

import React, { useState } from 'react';
import { TelemetryHeader } from '@/components/kinetic/telemetry-header';
import { HeroCanvas } from '@/components/kinetic/hero-canvas';
import { MarqueeTicker } from '@/components/kinetic/marquee-ticker';
import { WorksIndex } from '@/components/kinetic/works-index';
import { PracticeAccordion } from '@/components/kinetic/practice-accordion';
import { SkillsMatrix } from '@/components/kinetic/skills-matrix';
import { KineticFooter } from '@/components/kinetic/kinetic-footer';
import { CaseStudyTakeover } from '@/components/kinetic/case-study-takeover';

export default function Home() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(
    null
  );

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)] overflow-hidden transition-colors duration-500">
      {/* 1. Architectural Telemetry Header */}
      <TelemetryHeader />

      {/* 2. Hero Section + Living Generative Canvas */}
      <section
        id="hero"
        className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-center pt-20 pb-12 overflow-hidden"
      >
        {/* Full-Bleed Living Generative Bio-Data Topology Canvas */}
        <HeroCanvas className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80" />

        {/* Editorial Composition: Eyebrow + Headline + Bio Strip */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 my-auto">
          {/* Eyebrow Status */}
          <div className="mb-6 sm:mb-8 flex items-center justify-between font-mono-tech text-[var(--muted)]">
            <span className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span>00 / HYBRID TECHNOLOGIST</span>
            </span>
            <span className="hidden sm:inline-block">
              DATA ENG &times; BIOLOGICAL AI &times; AGENT ENGINES
            </span>
          </div>

          {/* Asymmetric Editorial Display Headline */}
          <h1 className="hero-display font-syne font-extrabold uppercase select-none leading-[0.98] text-[clamp(1.85rem,3.5vw,3.85rem)] tracking-[-0.035em] max-w-4xl">
            <div className="block">DATA SYSTEMS,</div>
            <div className="block">
              <span className="font-serif-ed italic font-normal lowercase tracking-normal pr-2 sm:pr-4 text-[1.08em] text-[var(--accent)]">
                biological
              </span>
              <span>AI,</span>
            </div>
            <div className="block">&amp; AGENT ENGINES.</div>
          </h1>

          {/* 2-Column Sub-Hero Description Strip */}
          <div className="hairline-t pt-6 mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 items-end">
            <div className="md:col-span-8">
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                <strong className="font-medium text-[var(--fg)]">
                  Data Engineer at IBM
                </strong>{' '}
                working on cloud data pipelines and governance across Snowflake,
                Databricks, and AWS. Outside of work, I research applied ML for
                clinical ophthalmology imaging and biomedical literature mining,
                and build open-source tooling around visual ML workflows,
                enterprise RAG, and multi-agent simulation.
              </p>
            </div>

            <div className="md:col-span-4 flex flex-wrap md:justify-end items-center gap-3">
              <a
                href="mailto:armacwan@gmail.com?subject=Let%27s%20Build%20Together"
                className="magnetic group inline-flex items-center gap-2.5 border border-[var(--accent)] bg-[var(--accent)] px-5 py-3 font-mono-tech text-white hover:bg-transparent hover:text-[var(--accent)] transition-all duration-300"
              >
                <span>GET IN TOUCH</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
              <a
                href="#works"
                className="magnetic group inline-flex items-center gap-2.5 hairline-all px-5 py-3 font-mono-tech text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300"
              >
                <span>EXPLORE INDEX</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">
                  &darr;
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Velocity-Reactive Typographic Marquee */}
      <MarqueeTicker />

      {/* 4. Signature Selected Works & Artifacts Index */}
      <WorksIndex onSelectProject={(idx) => setSelectedProjectIndex(idx)} />

      {/* 5. The Three Disciplines ("Practice") Expandable Accordion */}
      <PracticeAccordion />

      {/* 6. Technical Stack & Capabilities Repertoire */}
      <SkillsMatrix />

      {/* 7. Kinetic Footer & Interactive CTA */}
      <KineticFooter />

      {/* 8. Full-Screen Case Study Deep-Dive Takeover */}
      <CaseStudyTakeover
        projectIndex={selectedProjectIndex}
        onClose={() => setSelectedProjectIndex(null)}
        onNavigate={(idx) => setSelectedProjectIndex(idx)}
      />
    </div>
  );
}
