'use client';

import { motion } from 'motion/react';
import { researchInterests } from '@/content/data/research';
import { sectionLabel } from '@/lib/animations';

export function ResearchSection() {
  return (
    <section className="section-padding border-t border-border overflow-hidden">
      <div className="container-main mx-auto">
        <div className="grid gap-6 md:gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={sectionLabel}
              className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent"
            >
              Research
            </motion.p>
          </div>
          <div className="md:col-span-7 md:col-start-6 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            >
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
  );
}
