'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export function GsapReveal() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const heroBadge = document.querySelector('[data-gsap-hero-badge]');
    const heroTitle = document.querySelector('[data-gsap-hero-title]');
    const heroDesc = document.querySelector('[data-gsap-hero-desc]');
    const profileCard = document.querySelector('[data-gsap-profile]');

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    if (profileCard) {
      tl.fromTo(
        profileCard,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, delay: 0.3 },
      );
    }

    if (heroBadge) {
      tl.fromTo(
        heroBadge,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.4',
      );
    }

    if (heroTitle) {
      const words = heroTitle.querySelectorAll('.gsap-word');
      if (words.length) {
        tl.fromTo(
          words,
          { y: 60, opacity: 0, rotateX: -40 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.06,
            ease: 'power3.out',
          },
          '-=0.3',
        );
      }
    }

    if (heroDesc) {
      tl.fromTo(
        heroDesc,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.2',
      );
    }
  }, []);

  return null;
}
