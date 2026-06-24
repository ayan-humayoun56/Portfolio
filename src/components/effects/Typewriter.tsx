'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';

interface TypewriterProps {
  words: string[];
  className?: string;
}

export function Typewriter({ words, className = '' }: TypewriterProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wordsRef = useRef(words);
  wordsRef.current = words;

  const tick = useCallback(() => {
    const currentWords = wordsRef.current;
    const currentWord = currentWords[wordIndex];

    if (!isDeleting) {
      if (charIndex < currentWord.length) {
        setCharIndex((c) => c + 1);
      } else {
        setIsDeleting(true);
      }
    } else {
      if (charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((w) => (w + 1) % currentWords.length);
      }
    }
  }, [wordIndex, charIndex, isDeleting]);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const delay = isDeleting
      ? charIndex > 0
        ? 30 + Math.random() * 20
        : 400
      : charIndex < currentWord.length
        ? 60 + Math.random() * 40
        : 1800;

    timeoutRef.current = setTimeout(tick, delay);
    return () => clearTimeout(timeoutRef.current);
  }, [tick, wordIndex, charIndex, isDeleting]);

  return (
    <span className={className}>
      <span className="text-accent">{words[wordIndex].slice(0, charIndex)}</span>
      <motion.span
        className="inline-block h-[1em] w-[3px] bg-accent align-middle"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
      />
    </span>
  );
}
