'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { Experience } from '@/types';

interface ExperienceTimelineProps {
  items: Experience[];
}

function CareerGraph({ items }: { items: Experience[] }) {
  const types = items
    .filter((i) => i.type !== 'Education')
    .map((i) => ({ type: i.type, label: i.company }));

  const typeColors: Record<string, string> = {
    Startup: 'bg-accent',
    Enterprise: 'bg-accent/60',
    Remote: 'bg-accent/40',
    Internship: 'bg-accent/20',
  };

  return (
    <div className="mb-8 rounded-[var(--radius-md)] border border-border bg-surface/50 p-5">
      <p className="text-mono text-[10px] font-medium uppercase tracking-widest text-text-tertiary mb-3">
        Career trajectory
      </p>
      <div className="flex items-end gap-1.5">
        {types.map((item, i) => (
          <motion.div
            key={item.label}
            className="group relative flex-1"
            initial={{ height: 0, opacity: 0 }}
            whileInView={{ height: 'auto', opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] }}
          >
            <div
              className={`h-full min-h-[24px] rounded-[var(--radius-sm)] ${typeColors[item.type] || 'bg-accent/10'} transition-all duration-300 group-hover:min-h-[32px]`}
              style={{ height: `${20 + (types.length - i) * 8}px` }}
            />
            <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-surface-hover px-2 py-1 text-mono text-[9px] text-text-secondary opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
              {item.label}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-2 flex gap-4">
        {Object.entries(typeColors).map(([type, color]) => (
          <div key={type} className="flex items-center gap-1.5">
            <div className={`h-2 w-2 rounded-sm ${color}`} />
            <span className="text-mono text-[9px] text-text-tertiary">{type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dot({ index, active, setActive }: { index: number; active: number | null; setActive: (i: number | null) => void }) {
  return (
    <motion.button
      onClick={() => setActive(active === index ? null : index)}
      onMouseEnter={() => setActive(index)}
      onMouseLeave={() => setActive(null)}
      className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center"
      whileHover={{ scale: 1.3 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      aria-label={`Select ${index}`}
    >
      <span
        className={`block h-3 w-3 rounded-full border-2 transition-all duration-300 ${
          active === index
            ? 'border-accent bg-accent shadow-[0_0_12px_var(--color-accent)]'
            : 'border-border bg-bg group-hover:border-accent'
        }`}
      />
    </motion.button>
  );
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end 70%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="relative">
      <CareerGraph items={items} />

      <div className="relative">
        {/* Timeline vertical line — draws on scroll */}
        <div className="absolute left-[9px] top-2 h-[calc(100%-16px)] w-px overflow-hidden md:left-[9px]">
          <motion.div
            ref={lineRef}
            className="h-full w-full bg-gradient-to-b from-accent via-accent/50 to-transparent"
            style={{ scaleY: lineHeight, originY: 0 }}
          />
        </div>

        <div className="space-y-8">
          {items.map((item, i) => {
            const startYear = item.period.split(' – ')[0].split(' ').pop();

            return (
              <motion.div
                key={`${item.company}-${item.role}`}
                className="group relative flex gap-5"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] }}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <Dot index={i} active={activeIndex} setActive={setActiveIndex} />
                  {i < items.length - 1 && <div className="w-px flex-1 bg-transparent" />}
                </div>

                {/* Year label */}
                <div className="w-12 shrink-0 pt-0.5 text-right">
                  <span className="text-mono text-[11px] font-medium text-text-tertiary">
                    {startYear}
                  </span>
                </div>

                {/* Content card */}
                <motion.div
                  className={`flex-1 rounded-[var(--radius-md)] border p-5 transition-all duration-300 ${
                    activeIndex === i
                      ? 'border-accent/40 bg-surface shadow-[0_0_24px_var(--color-accent-glow)]'
                      : 'border-border bg-surface hover:border-border-hover hover:shadow-md'
                  }`}
                  animate={{
                    y: activeIndex === i ? -2 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-text-primary">{item.role}</h3>
                        {item.isFounder && (
                          <span className="rounded-full bg-accent/10 px-2 py-0.5 text-mono text-[9px] font-medium tracking-wider text-accent">
                            Founder
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm text-accent/90">{item.company}</p>
                    </div>
                    <span className="shrink-0 text-mono text-[10px] text-text-tertiary">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-2.5 font-mono text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>

                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-bg px-2 py-0.5 text-mono text-[9px] text-text-tertiary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Expand indicator on active */}
                  <motion.div
                    className="mt-3 overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: activeIndex === i ? 'auto' : 0,
                      opacity: activeIndex === i ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-mono text-[10px] text-text-tertiary">
                      {item.location} &middot; {item.type}
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
