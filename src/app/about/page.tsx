'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { certifications } from '@/content/data/certifications';
import { CertificationTimeline } from '@/components/effects/CertificationTimeline';
import {
  fadeUp,
  fadeUpScale,
  sectionLabel,
} from '@/lib/animations';
import { EncryptedText } from '@/components/ui/encrypted-text';
import {
  SiPython, SiCplusplus, SiBurpsuite, SiWireshark, SiKalilinux,
  SiDocker, SiLinux, SiPytorch, SiScikitlearn, SiNumpy, SiPandas,
  SiHuggingface, SiCisco,
} from 'react-icons/si';
import { FaAws, FaMicrosoft } from 'react-icons/fa';
import {
  FiBook, FiShield, FiShare2, FiGitBranch, FiGrid, FiTerminal,
} from 'react-icons/fi';
import type { IconType } from 'react-icons';

const interests = [
  'AI Security & LLM Vulnerabilities',
  'Adversarial Machine Learning',
  'Cloud Security Architecture',
  'Secure Intelligent Systems',
  'AI Safety',
  'Applied Security Research',
];

const skills = [
  { category: 'Languages', items: ['Python', 'C++'] },
  { category: 'Security Tools', items: ['Burp Suite', 'Nmap', 'Wireshark', 'Kali Linux'] },
  { category: 'Cloud & DevOps', items: ['AWS', 'Azure', 'Docker', 'Linux'] },
  { category: 'AI/ML', items: ['PyTorch', 'Scikit-learn', 'NumPy', 'Pandas', 'HuggingFace'] },
  { category: 'Networking', items: ['VLANs', 'Static Routing', 'Subnetting', 'Cisco Packet Tracer'] },
  { category: 'Research', items: ['Literature Review', 'Adversarial ML', 'LLM Security'] },
];

const allSkills = skills.flatMap((g) => g.items);

const skillIconMap: Record<string, IconType> = {
  Python: SiPython,
  'C++': SiCplusplus,
  'Burp Suite': SiBurpsuite,
  Nmap: FiTerminal,
  Wireshark: SiWireshark,
  'Kali Linux': SiKalilinux,
  AWS: FaAws,
  Azure: FaMicrosoft,
  Docker: SiDocker,
  Linux: SiLinux,
  PyTorch: SiPytorch,
  'Scikit-learn': SiScikitlearn,
  NumPy: SiNumpy,
  Pandas: SiPandas,
  HuggingFace: SiHuggingface,
  VLANs: FiShare2,
  'Static Routing': FiGitBranch,
  Subnetting: FiGrid,
  'Cisco Packet Tracer': SiCisco,
  'Literature Review': FiBook,
  'Adversarial ML': FiShield,
  'LLM Security': FiShield,
};

export default function AboutPage() {
  return (
    <div className="page-top">
      <section className="section-padding">
        <div className="container-main mx-auto">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1 text-sm text-text-tertiary transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </Link>

          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={sectionLabel}
              className="md:col-span-4"
            >
              <p className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent">
                About
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpScale}
              className="md:col-span-7 md:col-start-6"
            >
              <h1 className="heading-display text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
                I study how AI
                <br />
                <span className="text-accent">systems break</span>.
              </h1>
              <div className="mt-6 space-y-4 font-mono text-base leading-relaxed text-text-secondary">
                <p>
                  <EncryptedText
                    text="I grew up in Karachi and started my CS degree at UBIT, University of Karachi. My first exposure to security came unexpectedly — during a data science internship at Rhombix Technologies, I watched ML models fail in production in ways nobody had anticipated. That experience shifted my focus from building AI systems to securing them."
                    className="inline"
                    encryptedClassName="text-text-tertiary"
                    revealedClassName="text-text-secondary"
                    revealDelayMs={18}
                    flipDelayMs={28}
                  />
                </p>
                <p>
                  <EncryptedText
                    text="Since then, I've co-founded two AI ventures (VektaLabs and Novatos AI), worked as a security engineer at AEROX ERP, and deepened my understanding of how attackers think. Each role taught me something different about the intersection of AI and security — from cloud-native infrastructure to enterprise vulnerability assessment."
                    className="inline"
                    encryptedClassName="text-text-tertiary"
                    revealedClassName="text-text-secondary"
                    revealDelayMs={18}
                    flipDelayMs={28}
                  />
                </p>
                <p>
                  <EncryptedText
                    text="I'm now conducting independent research on LLM vulnerability detection. My long-term goal is a funded PhD at a US institution where I can contribute empirical research to AI security."
                    className="inline"
                    encryptedClassName="text-text-tertiary"
                    revealedClassName="text-text-secondary"
                    revealDelayMs={18}
                    flipDelayMs={28}
                  />
                </p>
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
                {/* Row 1 — scrolls right (left to right) */}
                <div className="marquee-row marquee-right group">
                  <div className="marquee-track">
                    {[...Array(2)].map((_, idx) => (
                      <div key={idx} className="marquee-content">
                        {interests.map((interest) => (
                          <span key={interest} className="heading-display marquee-item">
                            {interest}
                            <span className="marquee-dot" />
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Row 2 — scrolls left (right to left) */}
                <div className="marquee-row marquee-left group">
                  <div className="marquee-track">
                    {[...Array(2)].map((_, idx) => (
                      <div key={idx} className="marquee-content">
                        {interests.map((interest) => (
                          <span key={interest} className="heading-display marquee-item">
                            {interest}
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
                Education
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUpScale}
              className="md:col-span-7 md:col-start-6"
            >
              <motion.div
                whileHover={{ y: -2 }}
                className="rounded-[var(--radius-md)] border border-border bg-surface p-6"
              >
                <h3 className="text-base font-medium text-text-primary">
                  University of Karachi — UBIT
                </h3>
                <p className="mt-1 text-sm text-text-secondary">BSc Computer Science</p>
                <p className="text-mono text-xs text-text-tertiary">
                  Jan 2024 &ndash; Dec 2027 (Expected)
                </p>
                <div className="mt-5">
                  <p className="mb-3 text-xs font-medium text-accent">Relevant Coursework</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Operating Systems',
                      'Computer Networks',
                      'Cloud Computing',
                      'Machine Learning',
                      'Cybersecurity',
                      'Secure Systems',
                      'Applied AI',
                    ].map((course) => (
                      <span
                        key={course}
                        className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-mono text-[11px] text-text-secondary"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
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
                Certifications
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="md:col-span-7 md:col-start-6"
            >
              <CertificationTimeline items={certifications} />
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
                  {allSkills.map((skill) => {
                    const Icon = skillIconMap[skill];
                    return (
                      <span key={skill} className="heading-display marquee-item gap-2">
                        {Icon && <Icon className="h-[1em] w-[1em] shrink-0" />}
                        {skill}
                        <span className="marquee-dot" />
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="marquee-row marquee-left group">
            <div className="marquee-track">
              {[...Array(2)].map((_, idx) => (
                <div key={idx} className="marquee-content">
                  {allSkills.map((skill) => {
                    const Icon = skillIconMap[skill];
                    return (
                      <span key={skill} className="heading-display marquee-item gap-2">
                        {Icon && <Icon className="h-[1em] w-[1em] shrink-0" />}
                        {skill}
                        <span className="marquee-dot" />
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
