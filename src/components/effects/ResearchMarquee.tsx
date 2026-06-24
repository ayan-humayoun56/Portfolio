'use client';

import { useRef } from 'react';
import { motion } from 'motion/react';
import type { ResearchInterest } from '@/types';

interface ResearchMarqueeProps {
  interests: ResearchInterest[];
}

const topics = [
  'LLM Vulnerability Detection',
  'Adversarial Machine Learning',
  'AI Red Teaming',
  'Cloud Security Architecture',
  'Secure Intelligent Systems',
  'AI Safety & Alignment',
  'Prompt Injection',
  'Model Extraction',
  'Zero-Trust AI',
  'Adversarial Robustness',
];

export function ResearchMarquee({ interests }: ResearchMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const allItems = interests.length > 0
    ? interests.map((i) => i.topic)
    : topics;

  return (
    <div ref={containerRef} className="w-full overflow-hidden py-4">
      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex shrink-0 gap-6"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              repeat: Infinity,
              duration: 60,
              ease: 'linear',
            },
          }}
          style={{ width: 'max-content' }}
        >
          {[...allItems, ...allItems, ...allItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex shrink-0 items-center gap-4 whitespace-nowrap rounded-full border border-accent/15 bg-accent/[0.03] px-6 py-3 font-mono text-sm text-text-secondary transition-colors hover:border-accent/40 hover:text-accent"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent/50" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
