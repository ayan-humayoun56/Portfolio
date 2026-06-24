'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { Typewriter } from '@/components/effects/Typewriter';
import { EncryptedText } from '@/components/ui/encrypted-text';
import { experience } from '@/content/data/experience';
import { projects } from '@/content/data/projects';

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.9]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.4]);

  const stats = [
    { label: 'Experience', value: `${experience.length} Roles` },
    { label: 'Projects', value: `${projects.length} Built` },
    { label: 'Research', value: 'Active' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Video Background */}
      <motion.div className="absolute inset-0 z-0" style={{ opacity: videoOpacity }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          poster="/hero-poster.jpg"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/85 via-[#0B0B0B]/60 to-[#0B0B0B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent" />
      </motion.div>

      {/* Hero Content */}
      <motion.div
        style={{ opacity, scale }}
        className="container-main relative z-10 mx-auto w-full pt-28 md:pt-36"
      >
        <div className="mx-auto max-w-4xl text-center">
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
            className="heading-display animate-fade-rise text-[clamp(2.8rem,7.5vw,6.5rem)] font-semibold leading-[0.92] tracking-tight"
          >
            Breaking{' '}
            <span className="text-accent">Things</span>
            {' '}to{' '}
            <EncryptedText
              text="Secure"
              className="inline text-accent"
              encryptedClassName="text-accent/30"
              revealedClassName="text-accent"
              revealDelayMs={60}
              flipDelayMs={35}
            />
            <br />
            Them.
          </motion.h1>

          {/* Subtext with Typewriter */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="animate-fade-rise-delay mx-auto mt-6 max-w-2xl font-mono text-sm leading-relaxed text-text-tertiary"
          >
            researching{' '}
            <Typewriter
              words={[
                'LLM vulnerabilities',
                'adversarial ML',
                'cloud security',
                'AI red teaming',
              ]}
              className="font-mono text-sm text-accent"
            />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="animate-fade-rise-delay mx-auto mt-3 max-w-xl font-mono text-base leading-relaxed text-text-secondary md:text-lg"
          >
            <EncryptedText
              text="CS undergraduate researching LLM vulnerabilities, adversarial ML, and cloud security. I build things to understand how they break."
              className="inline"
              encryptedClassName="text-text-tertiary"
              revealedClassName="text-text-secondary"
              revealDelayMs={25}
              flipDelayMs={30}
            />
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="animate-fade-rise-delay-2 mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/research"
              className="liquid-glass inline-flex items-center gap-2 rounded-full px-8 py-3 font-mono text-sm font-medium tracking-wider text-accent transition-all duration-300 hover:scale-[1.03]"
            >
              View Research
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-8 py-3 font-mono text-sm font-medium tracking-wider text-text-primary backdrop-blur-sm transition-all duration-300 hover:border-accent hover:text-accent hover:scale-[1.03]"
            >
              Download CV
              <Download className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
            className="animate-fade-rise-delay-2 mt-8 flex items-center justify-center gap-3"
          >
            <a
              href="mailto:ayanhumayoun1@gmail.com"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-200 hover:border-accent hover:text-accent hover:bg-accent/5"
              aria-label="Email"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </a>
            <a
              href="https://github.com/ayan-humayoun56"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-200 hover:border-accent hover:text-accent hover:bg-accent/5"
              aria-label="GitHub"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/ayan-humayun-02940b3a3"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-200 hover:border-accent hover:text-accent hover:bg-accent/5"
              aria-label="LinkedIn"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="animate-fade-rise-delay-2 mt-14 flex flex-wrap justify-center gap-10 border-t border-border/50 pt-8"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="heading-display text-xl font-semibold text-text-primary md:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-sm text-text-tertiary">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
