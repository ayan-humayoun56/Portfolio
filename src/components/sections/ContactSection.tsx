'use client';

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Card3DTilt } from '@/components/effects/Card3DTilt';
import { ContactForm } from '@/components/effects/ContactForm';
import { cardHover, cardVariants, fadeUpScale, sectionLabel, staggerContainer } from '@/lib/animations';

const contacts = [
  { label: 'Email', value: 'ayanhumayoun1@gmail.com', href: 'mailto:ayanhumayoun1@gmail.com' },
  { label: 'GitHub', value: 'ayan-humayoun56', href: 'https://github.com/ayan-humayoun56' },
  {
    label: 'LinkedIn',
    value: 'ayan-humayun-02940b3a3',
    href: 'https://www.linkedin.com/in/ayan-humayun-02940b3a3',
  },
];

export function ContactSection() {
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
              Contact
            </motion.p>
            <motion.h2
              variants={fadeUpScale}
              className="mt-4 heading-display text-2xl font-semibold tracking-tight text-text-primary md:text-3xl"
              data-scroll-heading
            >
              <span className="scroll-char inline-block">G</span><span className="scroll-char inline-block">e</span><span className="scroll-char inline-block">t</span>
              <span className="scroll-char inline-block">&nbsp;</span>
              <span className="scroll-char inline-block">i</span><span className="scroll-char inline-block">n</span>
              <span className="scroll-char inline-block">&nbsp;</span>
              <span className="scroll-char inline-block">t</span><span className="scroll-char inline-block">o</span><span className="scroll-char inline-block">u</span><span className="scroll-char inline-block">c</span><span className="scroll-char inline-block">h</span><span className="scroll-char inline-block">.</span>
            </motion.h2>
          </div>

          <div className="space-y-4 md:col-span-7 md:col-start-6">
            {contacts.map((item, i) => (
              <motion.div
                key={item.label}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                data-scroll-item
              >
                <motion.div
                  initial="rest"
                  whileHover="hover"
                  variants={cardHover}
                >
                  <Card3DTilt className="group flex items-center justify-between rounded-[var(--radius-md)] border border-border bg-surface p-6 transition-all duration-200 hover:border-accent hover:shadow-md" glow={false}>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex w-full items-center justify-between"
                    >
                      <div>
                        <p className="text-xs font-medium text-text-tertiary">{item.label}</p>
                        <p className="mt-1 text-base text-text-primary transition-colors group-hover:text-accent">
                          {item.value}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-text-tertiary transition-colors group-hover:text-accent" />
                    </a>
                  </Card3DTilt>
                </motion.div>
              </motion.div>
            ))}

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-4 font-mono text-sm text-text-tertiary"
            >
              Based in Karachi, Pakistan. Open to research collaborations and PhD opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="border-t border-border pt-8"
            >
              <h3 className="mb-6 text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Send a message
              </h3>
              <ContactForm />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
