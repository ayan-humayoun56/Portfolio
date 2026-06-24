'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { experience } from '@/content/data/experience';
import { ExperienceTimeline } from '@/components/effects/ExperienceTimeline';
import { fadeUpScale, fadeInBlur, sectionLabel } from '@/lib/animations';

export default function ExperiencePage() {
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
            <div className="md:col-span-4">
              <motion.p
                initial="hidden"
                animate="visible"
                variants={sectionLabel}
                className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent"
              >
                Experience
              </motion.p>
            </div>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpScale}
              className="md:col-span-7 md:col-start-6"
            >
              <h1 className="heading-display text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
                Building and breaking,
                <br />
                <span className="text-accent">professionally</span>.
              </h1>
              <motion.p
                variants={fadeInBlur}
                transition={{ delay: 0.3 }}
                className="mt-4 font-mono text-base leading-relaxed text-text-secondary"
              >
                From security engineering to founding AI startups.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border">
        <div className="container-main mx-auto">
          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <div className="md:col-span-4" />
            <div className="md:col-span-7 md:col-start-6">
              <ExperienceTimeline items={experience} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
