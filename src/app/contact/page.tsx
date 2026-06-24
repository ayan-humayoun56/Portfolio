'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/effects/ContactForm';
import {
  fadeUp,
  fadeUpScale,
  fadeInBlur,
  sectionLabel,
  staggerContainer,
  cardVariants,
} from '@/lib/animations';

const contacts = [
  { label: 'Email', value: 'ayanhumayoun1@gmail.com', href: 'mailto:ayanhumayoun1@gmail.com' },
  { label: 'GitHub', value: 'ayan-humayoun56', href: 'https://github.com/ayan-humayoun56' },
  {
    label: 'LinkedIn',
    value: 'ayan-humayun-02940b3a3',
    href: 'https://www.linkedin.com/in/ayan-humayun-02940b3a3',
  },
];

export default function ContactPage() {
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
                Contact
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpScale}
              className="md:col-span-7 md:col-start-6"
            >
              <h1 className="heading-display text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
                Get in touch.
              </h1>
              <motion.p
                variants={fadeInBlur}
                transition={{ delay: 0.3 }}
                className="mt-4 max-w-lg font-mono text-base leading-relaxed text-text-secondary"
              >
                I&apos;m always open to research collaborations, security discussions,
                or just a conversation about AI.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border">
        <div className="container-main mx-auto">
          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <div className="md:col-span-4" />
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={staggerContainer}
              className="md:col-span-7 md:col-start-6 space-y-4"
            >
              {contacts.map((item, i) => (
                <motion.div key={item.label} custom={i} variants={cardVariants}>
                  <motion.a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between rounded-[var(--radius-md)] border border-border bg-surface p-6 transition-all duration-200 hover:border-accent hover:shadow-md"
                    whileHover={{
                      y: -3,
                      scale: 1.01,
                      borderColor: 'var(--color-accent)',
                      transition: { duration: 0.3 },
                    }}
                  >
                    <div>
                      <p className="text-xs font-medium text-text-tertiary">{item.label}</p>
                      <p className="mt-1 font-mono text-base text-text-primary transition-colors group-hover:text-accent">
                        {item.value}
                      </p>
                    </div>
                    <motion.div
                      whileHover={{ x: 2, y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowUpRight className="h-4 w-4 text-text-tertiary transition-colors group-hover:text-accent" />
                    </motion.div>
                  </motion.a>
                </motion.div>
              ))}

              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="pt-4 font-mono text-sm text-text-tertiary"
              >
                Based in Karachi, Pakistan. Open to research collaborations and PhD
                opportunities.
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
                Send a message
              </p>
            </motion.div>
            <div className="md:col-span-7 md:col-start-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
