'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  future?: boolean;
}

interface ResearchTimelineProps {
  items: TimelineItem[];
}

function Dot({
  index,
  active,
  setActive,
  future,
}: {
  index: number;
  active: number | null;
  setActive: (i: number | null) => void;
  future?: boolean;
}) {
  return (
    <motion.button
      onClick={() => setActive(active === index ? null : index)}
      onMouseEnter={() => setActive(index)}
      onMouseLeave={() => setActive(null)}
      className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center"
      whileHover={{ scale: 1.3 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      aria-label={future ? `Future: ${index}` : `Select ${index}`}
    >
      <span
        className={`block h-3 w-3 rounded-full border-2 transition-all duration-300 ${
          active === index
            ? 'border-accent bg-accent shadow-[0_0_12px_var(--color-accent)]'
            : future
              ? 'border-dashed border-border/60 bg-bg/50'
              : 'border-border bg-bg group-hover:border-accent'
        }`}
      />
    </motion.button>
  );
}

export function ResearchTimeline({ items }: ResearchTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end 70%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="relative">
      <div className="absolute left-[9px] top-2 h-[calc(100%-16px)] w-px overflow-hidden">
        <motion.div
          className="h-full w-full bg-gradient-to-b from-accent via-accent/50 to-transparent"
          style={{ scaleY: lineHeight, originY: 0 }}
        />
      </div>

      <div className="space-y-6">
        {items.map((item, i) => (
          <motion.div
            key={`${item.year}-${item.title}`}
            className="group relative flex gap-5"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] as const }}
            onMouseEnter={() => setActiveIndex(i)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div className="flex flex-col items-center">
              <Dot
                index={i}
                active={activeIndex}
                setActive={setActiveIndex}
                future={item.future}
              />
              {i < items.length - 1 && <div className="w-px flex-1 bg-transparent" />}
            </div>

            <div className="w-12 shrink-0 pt-0.5 text-right">
              <span
                className={`text-mono text-[11px] font-medium ${
                  item.future ? 'text-text-tertiary' : 'text-accent'
                }`}
              >
                {item.year}
              </span>
            </div>

            <motion.div
              className={`flex-1 rounded-[var(--radius-md)] border p-5 transition-all duration-300 ${
                item.future
                  ? 'border-dashed border-border/60 bg-surface/50'
                  : 'border-border bg-surface'
              } ${
                activeIndex === i
                  ? 'border-accent/40 bg-surface shadow-[0_0_24px_var(--color-accent-glow)]'
                  : 'hover:border-border-hover hover:shadow-md'
              }`}
              animate={{
                y: activeIndex === i ? -2 : 0,
              }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-start gap-2">
                <h3
                  className={`text-sm font-medium ${
                    item.future ? 'text-text-tertiary' : 'text-text-primary'
                  }`}
                >
                  {item.title}
                </h3>
                {item.future && (
                  <span className="shrink-0 rounded-full border border-dashed border-border/40 px-2 py-0.5 text-mono text-[9px] font-medium tracking-wider text-text-tertiary">
                    Planned
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-sm text-text-secondary">{item.description}</p>

              <motion.div
                className="mt-3 overflow-hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: activeIndex === i ? 'auto' : 0,
                  opacity: activeIndex === i ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {item.future ? (
                    <span className="rounded-full border border-border bg-bg px-2 py-0.5 text-mono text-[9px] text-text-tertiary">
                      Upcoming milestone
                    </span>
                  ) : (
                    <span className="rounded-full border border-border bg-bg px-2 py-0.5 text-mono text-[9px] text-text-tertiary">
                      Completed milestone
                    </span>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
