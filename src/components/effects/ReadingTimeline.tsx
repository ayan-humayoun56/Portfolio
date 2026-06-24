'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { ResearchPaper } from '@/types';

interface ReadingTimelineProps {
  papers: ResearchPaper[];
}

export function ReadingTimeline({ papers }: ReadingTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative">
      <div className="absolute left-[9px] top-0 h-full w-px overflow-hidden">
        <motion.div
          className="h-full w-full bg-gradient-to-b from-accent via-accent/50 to-transparent"
          style={{ scaleY: lineScale, originY: 0 }}
        />
      </div>

      <div className="space-y-16">
        {papers.map((paper, i) => (
          <TimelineEntry key={paper.title} paper={paper} index={i} total={papers.length} />
        ))}
      </div>
    </div>
  );
}

function TimelineEntry({
  paper,
  index,
  total,
}: {
  paper: ResearchPaper;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      className="group relative flex gap-5"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        ease: [0.19, 1, 0.22, 1],
      }}
    >
      <div className="flex flex-col items-center">
        <motion.span
          className="relative z-10 block h-3 w-3 rounded-full border-2 border-accent bg-accent shadow-[0_0_12px_var(--color-accent)]"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 12,
            delay: 0.1,
          }}
        />
        {index < total - 1 && <div className="w-px flex-1 bg-transparent" />}
      </div>

      <motion.div
        className="flex-1 rounded-[var(--radius-md)] border border-border bg-surface p-5 transition-all duration-300 hover:border-accent/40 hover:shadow-[0_0_24px_var(--color-accent-glow)]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{
          duration: 0.6,
          ease: [0.19, 1, 0.22, 1],
          delay: 0.1,
        }}
      >
        <p className="text-sm font-medium leading-snug text-text-primary">
          {paper.title}
        </p>
        <p className="mt-1.5 text-mono text-xs text-text-tertiary">
          {paper.authors} &middot; {paper.venue}
        </p>

        <motion.div
          className="mt-3 overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          whileInView={{ height: 'auto', opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1], delay: 0.3 }}
        >
          <div className="rounded-[var(--radius-sm)] bg-accent-subtle px-3 py-2.5">
            <p className="text-mono text-[10px] font-medium uppercase tracking-wider text-accent">
              Why this paper
            </p>
            <p className="mt-1 font-mono text-sm leading-relaxed text-text-secondary">
              {paper.reason}
            </p>
          </div>
        </motion.div>

        <motion.div
          className="mt-3"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          {paper.url ? (
            <a
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-accent transition-colors hover:text-accent-hover"
            >
              <span className="underline-offset-2 underline">Read paper</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3 w-3"
                aria-hidden="true"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          ) : (
            <span className="text-mono text-[10px] text-text-tertiary">No public link</span>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
