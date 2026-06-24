'use client';

import { motion } from 'motion/react';
import { Card3DTilt } from '@/components/effects/Card3DTilt';

const skills = [
  {
    category: 'Languages',
    items: ['Python', 'C++'],
  },
  {
    category: 'Security',
    items: ['Burp Suite', 'Nmap', 'Wireshark', 'Kali Linux'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'Docker', 'Linux'],
  },
  {
    category: 'AI / ML',
    items: ['PyTorch', 'Scikit-learn', 'HuggingFace', 'Pandas'],
  },
  {
    category: 'Networking',
    items: ['VLANs', 'Subnetting', 'Cisco Packet Tracer'],
  },
  {
    category: 'Research',
    items: ['Adversarial ML', 'LLM Security', 'Literature Review'],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.04, ease: [0.19, 1, 0.22, 1] as const },
  }),
};

export function SkillsSection() {
  return (
    <section className="section-padding border-t border-border" data-scroll-section>
      <div className="container-main mx-auto">
        <div className="grid gap-6 md:gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] as const }}
              className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent"
              data-scroll-label
            >
              Skills
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.33, 1, 0.68, 1] as const }}
              className="mt-4 heading-display text-2xl font-semibold tracking-tight text-text-primary md:text-3xl"
              data-scroll-heading
            >
              <span className="scroll-char inline-block">T</span><span className="scroll-char inline-block">o</span><span className="scroll-char inline-block">o</span><span className="scroll-char inline-block">l</span><span className="scroll-char inline-block">s</span>
              <span className="scroll-char inline-block">&nbsp;</span>
              <span className="scroll-char inline-block">&amp;</span>
              <span className="scroll-char inline-block">&nbsp;</span>
              <span className="scroll-char inline-block">e</span><span className="scroll-char inline-block">x</span><span className="scroll-char inline-block">p</span><span className="scroll-char inline-block">e</span><span className="scroll-char inline-block">r</span><span className="scroll-char inline-block">t</span><span className="scroll-char inline-block">i</span><span className="scroll-char inline-block">s</span><span className="scroll-char inline-block">e</span><span className="scroll-char inline-block">.</span>
            </motion.h2>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((group, i) => (
                <motion.div
                  key={group.category}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={cardVariants}
                  data-scroll-item
                >
                  <Card3DTilt className="rounded-[var(--radius-md)] border border-border bg-surface p-5" glow={false}>
                  <h4 className="text-mono text-xs font-medium uppercase tracking-wider text-accent">
                    {group.category}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-bg px-2.5 py-1 text-mono text-[11px] text-text-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  </Card3DTilt>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
