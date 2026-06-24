'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import { experience } from '@/content/data/experience';
import { certifications } from '@/content/data/certifications';
import { projects } from '@/content/data/projects';
import {
  fadeUp,
  fadeUpScale,
  fadeInBlur,
  sectionLabel,
  staggerContainer,
  staggerFast,
  cardVariants,
  scaleIn,
} from '@/lib/animations';

const skills = [
  {
    category: 'Languages',
    items: ['Python', 'C++'],
  },
  {
    category: 'Security Tools',
    items: ['Burp Suite', 'Nmap', 'Wireshark', 'Kali Linux', 'Metasploit'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'Docker', 'Linux'],
  },
  {
    category: 'AI/ML',
    items: ['Scikit-learn', 'NumPy', 'Pandas', 'HuggingFace', 'PyTorch'],
  },
  {
    category: 'Networking',
    items: ['VLANs', 'Static Routing', 'Subnetting', 'Cisco Packet Tracer'],
  },
  {
    category: 'Research',
    items: ['Literature Review', 'Adversarial ML', 'LLM Security'],
  },
];

const education = {
  institution: 'University of Karachi — UBIT',
  degree: 'BSc Computer Science',
  period: 'Jan 2024 – Dec 2027 (Expected)',
  coursework: [
    'Operating Systems',
    'Computer Networks',
    'Cloud Computing',
    'Machine Learning',
    'Cybersecurity',
    'Secure Systems',
    'Applied AI',
  ],
};

export default function ResumePage() {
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
          <div className="flex items-start justify-between gap-6">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUpScale}
              className="max-w-xl"
            >
              <h1 className="heading-display text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
                Ayan Humayoun
              </h1>
              <motion.p
                variants={fadeUp}
                className="mt-2 font-mono text-base text-text-secondary"
              >
                AI Security Researcher
              </motion.p>
              <motion.p
                variants={fadeInBlur}
                transition={{ delay: 0.2 }}
                className="font-mono text-sm text-text-tertiary"
              >
                Karachi, Pakistan
              </motion.p>
            </motion.div>
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
            >
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-surface px-5 py-3 text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4" />
                PDF
              </a>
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
                Summary
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="md:col-span-7 md:col-start-6"
            >
              <p className="font-mono text-base leading-relaxed text-text-secondary">
                CS undergraduate at UBIT with experience in AI security research, cloud
                security, and vulnerability assessment. Currently conducting independent
                research on LLM vulnerability detection. Co-founded two AI ventures and
                worked in security engineering. Seeking PhD opportunities in AI security.
              </p>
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
                  {education.institution}
                </h3>
                <p className="mt-1 text-sm text-text-secondary">{education.degree}</p>
                <p className="text-mono text-xs text-text-tertiary">{education.period}</p>
                <div className="mt-5">
                  <p className="mb-3 text-xs font-medium text-accent">Relevant Coursework</p>
                  <div className="flex flex-wrap gap-1.5">
                    {education.coursework.map((course) => (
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
                Experience
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={staggerContainer}
              className="md:col-span-7 md:col-start-6 space-y-4"
            >
              {experience.map((role, i) => (
                <motion.div
                  key={`${role.company}-${role.role}`}
                  custom={i}
                  variants={cardVariants}
                  whileHover={{ y: -2, borderColor: 'var(--color-accent)', transition: { duration: 0.3 } }}
                  className="rounded-[var(--radius-md)] border border-border bg-surface p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-text-primary">{role.role}</h3>
                      <p className="text-sm text-accent">{role.company}</p>
                    </div>
                    <span className="shrink-0 text-mono text-xs text-text-tertiary">
                      {role.period}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-sm leading-relaxed text-text-secondary">
                    {role.description}
                  </p>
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
                Skills
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={staggerFast}
              className="md:col-span-7 md:col-start-6 grid gap-4 sm:grid-cols-2"
            >
              {skills.map((group) => (
                <motion.div
                  key={group.category}
                  variants={cardVariants}
                  whileHover={{ y: -2, borderColor: 'var(--color-accent)', transition: { duration: 0.3 } }}
                  className="rounded-[var(--radius-md)] border border-border bg-surface p-5"
                >
                  <h4 className="text-mono text-xs font-medium uppercase tracking-wider text-accent">
                    {group.category}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-mono text-[11px] text-text-secondary"
                      >
                        {skill}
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
                Certifications
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={staggerFast}
              className="md:col-span-7 md:col-start-6 space-y-3"
            >
              {certifications.map((cert) => (
                <motion.div
                  key={`${cert.issuer}-${cert.name}`}
                  variants={cardVariants}
                  whileHover={{ y: -2, borderColor: 'var(--color-accent)', transition: { duration: 0.3 } }}
                  className="rounded-[var(--radius-md)] border border-border bg-surface p-4"
                >
                  <p className="text-sm font-medium text-text-primary">{cert.name}</p>
                  <p className="text-mono text-xs text-text-tertiary">
                    {cert.issuer} &middot; {cert.year}
                  </p>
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
                Selected Projects
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={staggerFast}
              className="md:col-span-7 md:col-start-6 space-y-4"
            >
              {projects.slice(0, 4).map((project) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  whileHover={{ y: -2, borderColor: 'var(--color-accent)', transition: { duration: 0.3 } }}
                  className="rounded-[var(--radius-md)] border border-border bg-surface p-5"
                >
                  <h3 className="text-sm font-medium text-text-primary">{project.title}</h3>
                  <p className="mt-1 font-mono text-sm text-text-secondary">{project.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-mono text-[10px] text-text-tertiary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
