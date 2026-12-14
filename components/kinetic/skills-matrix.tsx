'use client';

import React from 'react';
import { RECOGNITIONS, SKILLS_MATRIX } from '@/lib/portfolio-data';

export function SkillsMatrix() {
  const sections = [
    { title: 'LANGUAGES', items: SKILLS_MATRIX.languages },
    { title: 'DATA SYSTEMS & CLOUD', items: SKILLS_MATRIX.dataCloud },
    { title: 'AI & RESEARCH ENGINES', items: SKILLS_MATRIX.aiResearch },
    { title: 'SYSTEMS, TOOLS & PROTOCOLS', items: SKILLS_MATRIX.systemsTools }
  ];

  return (
    <section id="skills" className="mx-auto max-w-[1440px] px-4 sm:px-8 py-16 sm:py-24 hairline-t">
      {/* Recognition & Credentials Strip */}
      <div className="mb-14 grid grid-cols-1 md:grid-cols-3 gap-4">
        {RECOGNITIONS.map((rec) => (
          <div
            key={rec.title}
            className="hairline-all p-5 bg-[var(--bg-elevated)]/40 flex flex-col justify-between gap-2"
          >
            <div className="font-mono-tech text-[10px] text-[var(--accent)] font-semibold">
              {rec.tag}
            </div>
            <div className="font-syne text-lg sm:text-xl font-bold uppercase tracking-tight text-[var(--fg)]">
              {rec.title}
            </div>
            <div className="font-mono-tech text-xs text-[var(--muted)]">
              {rec.detail}
            </div>
          </div>
        ))}
      </div>

      <div className="pb-8 hairline-b flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="font-mono-tech text-[var(--muted)] mb-2">03 / CAPABILITIES</div>
          <h2 className="font-syne text-3xl sm:text-5xl font-bold tracking-tight uppercase">
            Technical{' '}
            <span className="font-serif-ed italic font-normal lowercase text-[1.12em] text-[var(--accent)]">
              repertoire
            </span>
          </h2>
        </div>
        <div className="font-mono-tech text-[var(--muted)] text-xs">
          CORE TECHNOLOGIES DEPLOYED IN PRODUCTION &amp; RESEARCH
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
        {sections.map((sec, idx) => (
          <div key={sec.title} className="space-y-4">
            <div className="font-mono-tech text-[var(--accent)] font-semibold flex items-center gap-2">
              <span>0{idx + 1}</span>
              <span>/</span>
              <span>{sec.title}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {sec.items.map((item) => (
                <span
                  key={item}
                  className="hairline-all px-3 py-1.5 font-mono-tech text-xs text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
