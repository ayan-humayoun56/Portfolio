'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Project } from '@/types';

interface ProjectsCarouselProps {
  projects: Project[];
  autoPlayInterval?: number;
}

export function ProjectsCarousel({ projects, autoPlayInterval = 6000 }: ProjectsCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % projects.length);
    }, autoPlayInterval);
    return () => clearInterval(timerRef.current);
  }, [projects.length, autoPlayInterval, isPaused]);

  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const next = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % projects.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 400 : -400, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -400 : 400, opacity: 0 }),
  };

  if (!projects.length) return null;

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="overflow-hidden rounded-[var(--radius-lg)]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="w-full"
          >
            <ProjectCard project={projects[current]} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={prev}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-200 hover:border-accent hover:text-accent hover:shadow-sm"
          aria-label="Previous project"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex gap-2">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-6 bg-accent shadow-[0_0_8px_var(--color-accent)]'
                  : 'w-1.5 bg-border hover:bg-text-tertiary'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-200 hover:border-accent hover:text-accent hover:shadow-sm"
          aria-label="Next project"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative w-full rounded-[var(--radius-md)] border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-lg">
      <div className="flex aspect-[21/9] items-center justify-center rounded-t-[var(--radius-md)] bg-gradient-to-br from-accent/5 to-accent/10">
        <span className="heading-display text-7xl font-semibold text-accent/20">
          {project.title.charAt(0)}
        </span>
      </div>
      <div className="p-6 md:p-8">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full bg-accent/10 px-3 py-0.5 font-mono text-xs font-medium tracking-wider text-accent">
            {project.category}
          </span>
          <span className="h-1 w-1 rounded-full bg-text-tertiary" />
          <span
            className={`font-mono text-xs font-medium uppercase tracking-wider ${
              project.status === 'active' ? 'text-accent' : 'text-text-tertiary'
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="text-xl font-medium text-text-primary transition-colors group-hover:text-accent md:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2 font-mono text-sm leading-relaxed text-text-secondary md:text-base">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-xs text-text-tertiary"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-accent"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            View on GitHub
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
}
