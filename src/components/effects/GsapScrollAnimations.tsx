'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function GsapScrollAnimations() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const sections = document.querySelectorAll('[data-scroll-section]');
    sections.forEach((section) => {
      const label = section.querySelector('[data-scroll-label]');
      const heading = section.querySelector('[data-scroll-heading]');
      const items = section.querySelectorAll('[data-scroll-item]');

      if (label) {
        gsap.fromTo(
          label,
          { x: -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }

      if (heading) {
        const chars = heading.querySelectorAll('.scroll-char');
        if (chars.length > 0) {
          gsap.fromTo(
            chars,
            { y: 40, opacity: 0, rotateX: -30 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              duration: 0.6,
              stagger: 0.02,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
              },
            },
          );
        } else {
          gsap.fromTo(
            heading,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            },
          );
        }
      }

      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 30, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return null;
}
