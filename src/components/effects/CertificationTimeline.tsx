 'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { Certification } from '@/types';
import { FaAws, FaMicrosoft } from 'react-icons/fa';
import { SiTryhackme, SiCisco, SiDatacamp } from 'react-icons/si';
import { RiShieldCheckLine } from 'react-icons/ri';
import type { IconType } from 'react-icons';

const issuerIcon: Record<string, IconType | null> = {
  'Amazon Web Services': FaAws,
  'TryHackMe': SiTryhackme,
  'Microsoft': FaMicrosoft,
  'Cisco': SiCisco,
  'OPSWAT': RiShieldCheckLine,
  'Deloitte': RiShieldCheckLine,
  'DataCamp': SiDatacamp,
};

function IssuerIcon({ issuer }: { issuer: string }) {
  const Icon = issuerIcon[issuer];
  return Icon ? <Icon className="h-3.5 w-3.5 shrink-0" /> : null;
}

interface CertificationTimelineProps {
  items: Certification[];
}

function Dot({ active }: { active: boolean }) {
  return (
    <motion.span
      className={`relative z-10 block h-3 w-3 rounded-full border-2 transition-all duration-300 ${
        active
          ? 'border-accent bg-accent shadow-[0_0_12px_var(--color-accent)]'
          : 'border-border bg-bg'
      }`}
      whileHover={{ scale: 1.4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
    />
  );
}

export function CertificationTimeline({ items }: CertificationTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end 70%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const grouped = items.reduce(
    (acc, cert) => {
      const year = cert.year;
      if (!acc[year]) acc[year] = [];
      acc[year].push(cert);
      return acc;
    },
    {} as Record<string, Certification[]>,
  );

  const years = Object.keys(grouped).sort((a, b) => Number(b) - Number(a));

  let globalIndex = 0;

  return (
    <div ref={containerRef} className="relative">
      <div className="absolute left-[9px] top-2 h-[calc(100%-16px)] w-px overflow-hidden">
        <motion.div
          className="h-full w-full bg-gradient-to-b from-accent via-accent/50 to-transparent"
          style={{ scaleY: lineScale, originY: 0 }}
        />
      </div>

      <div className="space-y-6">
        {years.map((year) => {
          const certs = grouped[year];
          return (
            <div key={year}>
              <motion.p
                className="relative mb-3 pl-8 font-mono text-sm font-medium text-accent"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                {year}
              </motion.p>
              {certs.map((cert) => {
                const idx = globalIndex++;
                return (
                  <motion.div
                    key={`${cert.issuer}-${cert.name}`}
                    className="group relative flex gap-4 pb-4 pl-8"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.19, 1, 0.22, 1] }}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onMouseLeave={() => setActiveIdx(null)}
                  >
                    {/* Dot */}
                    <div className="absolute left-[3px] top-1.5">
                      <Dot active={activeIdx === idx} />
                    </div>

                    {/* Card */}
                    <motion.div
                      className={`flex-1 rounded-[var(--radius-md)] border p-4 transition-all duration-300 ${
                        activeIdx === idx
                          ? 'border-accent/40 bg-surface shadow-[0_0_20px_var(--color-accent-glow)]'
                          : 'border-border bg-surface hover:border-border-hover hover:shadow-sm'
                      }`}
                      animate={{ y: activeIdx === idx ? -1 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="text-sm font-medium text-text-primary">{cert.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-text-tertiary inline-flex items-center gap-1">
                        <IssuerIcon issuer={cert.issuer} />
                        {cert.issuer}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
