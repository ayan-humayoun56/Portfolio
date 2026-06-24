'use client';

import { motion } from 'motion/react';
import { fadeUp, fadeUpScale, sectionLabel, staggerContainer } from '@/lib/animations';
import { EncryptedText } from '@/components/ui/encrypted-text';

export function AboutSection() {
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
              About
            </motion.p>
          </div>
          <div className="space-y-5 md:col-span-7 md:col-start-6">
            <motion.p
              variants={fadeUpScale}
              className="font-mono text-base leading-relaxed text-text-secondary md:text-lg"
            >
              <EncryptedText
                text="I'm a CS undergraduate at UBIT, University of Karachi, with a deep curiosity about how intelligent systems fail. My first exposure to security came during a data science internship when I watched ML models break in production — and that moment shifted my focus from building AI to securing it."
                className="inline"
                encryptedClassName="text-text-tertiary"
                revealedClassName="text-text-secondary"
                revealDelayMs={20}
                flipDelayMs={30}
              />
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="font-mono text-base leading-relaxed text-text-secondary md:text-lg"
            >
              <EncryptedText
                text="Since then, I've co-founded two AI ventures, worked as a security engineer, and started independent research on LLM vulnerability detection. I'm working toward a PhD in AI security."
                className="inline"
                encryptedClassName="text-text-tertiary"
                revealedClassName="text-text-secondary"
                revealDelayMs={20}
                flipDelayMs={30}
              />
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
