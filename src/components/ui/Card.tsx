'use client';

import { type ReactNode } from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: ReactNode;
  hoverable?: boolean;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, hoverable = false, className = '', onClick }: CardProps) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4 } : undefined}
      transition={{ duration: 0.2, ease: [0.33, 1, 0.68, 1] as const }}
      className={`rounded-[var(--radius-md)] border border-border bg-surface p-6 ${
        hoverable ? 'cursor-pointer transition-colors hover:border-border-hover' : ''
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
