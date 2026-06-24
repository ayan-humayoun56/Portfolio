'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ResearchTimeline } from '@/components/effects/ResearchTimeline';
import { ReadingTimeline } from '@/components/effects/ReadingTimeline';
import {
  activeResearch,
  researchInterests,
  researchTimeline,
  readingList,
  researchSkills,
} from '@/content/data/research';
import {
  fadeUpScale,
  fadeInBlur,
  sectionLabel,
} from '@/lib/animations';

export default function ResearchPage() {
  return (
    <div className="page-top">
      <section className="section-padding">
        <div className="container-main mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-1 text-sm text-text-tertiary transition-colors hover:text-text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Link>
          </motion.div>
          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={sectionLabel}
              className="md:col-span-4"
            >
              <p className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Research
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpScale}
              className="md:col-span-7 md:col-start-6"
            >
              <h1 className="heading-display text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
                Securing systems
                <br />
                <span className="text-accent">designed to think</span>.
              </h1>
              <motion.p
                variants={fadeInBlur}
                transition={{ delay: 0.3 }}
                className="mt-4 max-w-lg font-mono text-base leading-relaxed text-text-secondary"
              >
                My research examines how language models can be manipulated and
                exploited — and how to build defenses that matter in practice.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border">
        <div className="container-main mx-auto">
          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={sectionLabel}
              className="md:col-span-4"
            >
              <p className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Active
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUpScale}
              whileHover={{ y: -2 }}
              className="md:col-span-7 md:col-start-6"
            >
              <div className="rounded-[var(--radius-md)] border border-l-2 border-l-accent border-border bg-surface p-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-mono text-[11px] font-medium text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {activeResearch.status}
                </span>
                <h2 className="mt-4 text-lg font-medium text-text-primary">
                  {activeResearch.title}
                </h2>
                <p className="mt-2 font-mono text-sm leading-relaxed text-text-secondary">
                  {activeResearch.description}
                </p>
                <div className="mt-4 rounded-[var(--radius-sm)] bg-accent-subtle px-4 py-3">
                  <p className="text-mono text-xs font-medium text-accent">Current Phase</p>
                  <p className="mt-1 text-sm text-text-primary">{activeResearch.currentPhase}</p>
                </div>
                <a
                  href={activeResearch.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm text-accent transition-colors hover:text-accent-hover"
                >
                  View repository <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border overflow-hidden">
        <div className="container-main mx-auto">
          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={sectionLabel}
              className="md:col-span-4"
            >
              <p className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Interests
              </p>
            </motion.div>
            <div className="md:col-span-7 md:col-start-6 overflow-hidden">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                className="space-y-6"
              >
                <div className="marquee-row marquee-right group">
                  <div className="marquee-track">
                    {[...Array(2)].map((_, idx) => (
                      <div key={idx} className="marquee-content">
                        {researchInterests.map((interest) => (
                          <span key={interest.topic} className="heading-display marquee-item">
                            {interest.topic}
                            <span className="marquee-dot" />
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="marquee-row marquee-left group">
                  <div className="marquee-track">
                    {[...Array(2)].map((_, idx) => (
                      <div key={idx} className="marquee-content">
                        {researchInterests.map((interest) => (
                          <span key={interest.topic} className="heading-display marquee-item">
                            {interest.topic}
                            <span className="marquee-dot" />
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border">
        <div className="container-main mx-auto">
          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={sectionLabel}
              className="md:col-span-4"
            >
              <p className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Timeline
              </p>
            </motion.div>
            <div className="md:col-span-7 md:col-start-6">
              <ResearchTimeline items={researchTimeline} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border">
        <div className="container-main mx-auto">
          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={sectionLabel}
              className="md:col-span-4"
            >
              <p className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Reading
              </p>
              <motion.p
                className="mt-3 font-mono text-sm leading-relaxed text-text-tertiary"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                Papers shaping my research direction
              </motion.p>
            </motion.div>
            <div className="md:col-span-7 md:col-start-6">
              <ReadingTimeline papers={readingList} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border overflow-hidden">
        <div className="container-main mx-auto">
          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={sectionLabel}
              className="md:col-span-4"
            >
              <p className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Skills
              </p>
            </motion.div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
          className="mt-8 space-y-6"
        >
          <div className="marquee-row marquee-right group">
            <div className="marquee-track">
              {[...Array(2)].map((_, idx) => (
                <div key={idx} className="marquee-content">
                  {researchSkills.map((skill) => (
                    <span key={skill} className="heading-display marquee-item">
                      {skill}
                      <span className="marquee-dot" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="marquee-row marquee-left group">
            <div className="marquee-track">
              {[...Array(2)].map((_, idx) => (
                <div key={idx} className="marquee-content">
                  {researchSkills.map((skill) => (
                    <span key={skill} className="heading-display marquee-item">
                      {skill}
                      <span className="marquee-dot" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
