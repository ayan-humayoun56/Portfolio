'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { nowContent } from '@/content/data/now';
import { fadeUp, fadeUpScale, fadeInBlur, sectionLabel, staggerFast, cardVariants } from '@/lib/animations';

export default function NowPage() {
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
              whileInView="visible"
              viewport={{ once: true }}
              variants={sectionLabel}
              className="md:col-span-4"
            >
              <p className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Now
              </p>
            </motion.div>
            <div className="md:col-span-7 md:col-start-6">
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={fadeUpScale}
                className="heading-display text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl"
              >
                What I&apos;m doing
                <br />
                <span className="text-accent">right now</span>.
              </motion.h1>
              <motion.p
                initial="hidden"
                animate="visible"
                variants={fadeInBlur}
                transition={{ delay: 0.3 }}
                className="mt-4 font-mono text-sm text-text-tertiary"
              >
                A /now page &mdash; inspired by Derek Sivers.
              </motion.p>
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
                Currently
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={staggerFast}
              className="md:col-span-7 md:col-start-6 grid gap-4 sm:grid-cols-2"
            >
              {nowContent.now.areas.map((area, i) => (
                <motion.div
                  key={area.title}
                  custom={i}
                  variants={cardVariants}
                  whileHover={{ y: -3, scale: 1.01, borderColor: 'var(--color-accent)', transition: { duration: 0.3 } }}
                  className="rounded-[var(--radius-md)] border border-border bg-surface p-5"
                >
                  <h3 className="text-sm font-medium text-text-primary">{area.title}</h3>
                  <p className="mt-2 font-mono text-sm leading-relaxed text-text-secondary">
                    {area.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {area.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-bg px-2 py-0.5 text-mono text-[10px] text-text-tertiary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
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
                Goals
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={staggerFast}
              className="md:col-span-7 md:col-start-6 grid gap-3 sm:grid-cols-2"
            >
              {nowContent.now.goals.map((goal, i) => (
                <motion.div
                  key={goal.title}
                  custom={i}
                  variants={cardVariants}
                  whileHover={{ y: -2 }}
                  className="rounded-[var(--radius-md)] border border-border bg-surface px-4 py-3"
                >
                  <p className="text-sm font-medium text-text-primary">{goal.title}</p>
                  <p className="mt-0.5 text-sm text-text-tertiary">{goal.deadline}</p>
                </motion.div>
              ))}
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
                Reading
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={staggerFast}
              className="md:col-span-7 md:col-start-6 space-y-3"
            >
              {nowContent.reading.map((item, i) => (
                <motion.div
                  key={item.title}
                  custom={i}
                  variants={cardVariants}
                  whileHover={{ y: -2 }}
                  className="rounded-[var(--radius-md)] border border-border bg-surface p-4"
                >
                  <p className="text-sm font-medium text-text-primary">{item.title}</p>
                  <p className="mt-0.5 text-mono text-xs text-text-tertiary">
                    {item.authors} &middot; {item.type}
                  </p>
                  {item.thoughts && (
                    <p className="mt-2 font-mono text-sm text-text-secondary">{item.thoughts}</p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border">
        <div className="container-main mx-auto">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-mono text-xs text-text-tertiary"
          >
            Last updated: {nowContent.lastUpdated}
          </motion.p>
        </div>
      </section>
    </div>
  );
}
