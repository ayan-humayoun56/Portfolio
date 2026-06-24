'use client';

import { motion } from 'motion/react';
import { projects } from '@/content/data/projects';
import { ProjectsCarousel } from '@/components/effects/ProjectsCarousel';
import { fadeUpScale, sectionLabel, staggerContainer } from '@/lib/animations';

export function ProjectsSection() {
  const featured = projects
    .filter((p) => p.status === 'active' || p.status === 'completed')
    .slice(0, 6);

  return (
    <section className="section-padding border-t border-border" data-scroll-section>
      <div className="container-main mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
          className="grid gap-6 md:gap-10 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <motion.p
              variants={sectionLabel}
              className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent"
              data-scroll-label
            >
              Projects
            </motion.p>
            <motion.h2
              variants={fadeUpScale}
              className="mt-4 heading-display text-2xl font-semibold tracking-tight text-text-primary md:text-3xl"
              data-scroll-heading
            >
              <span className="scroll-char inline-block">S</span><span className="scroll-char inline-block">e</span><span className="scroll-char inline-block">l</span><span className="scroll-char inline-block">e</span><span className="scroll-char inline-block">c</span><span className="scroll-char inline-block">t</span><span className="scroll-char inline-block">e</span><span className="scroll-char inline-block">d</span>
              <span className="scroll-char inline-block">&nbsp;</span>
              <span className="scroll-char inline-block">w</span><span className="scroll-char inline-block">o</span><span className="scroll-char inline-block">r</span><span className="scroll-char inline-block">k</span><span className="scroll-char inline-block">.</span>
            </motion.h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <ProjectsCarousel projects={featured} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
