'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'Research', href: '/research' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ left: 0, width: 0, opacity: 0 });
  const tabsRef = useRef<(HTMLLIElement | null)[]>([]);
  const listRef = useRef<HTMLUListElement>(null);

  const activeIndex = navLinks.findIndex((link) => pathname === link.href);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const updateCursor = useCallback((index: number) => {
    const tab = tabsRef.current[index];
    if (tab && listRef.current) {
      const { width } = tab.getBoundingClientRect();
      setCursorPos({ left: tab.offsetLeft, width, opacity: 1 });
    }
  }, []);

  const resetCursor = useCallback(() => {
    if (activeIndex >= 0) {
      updateCursor(activeIndex);
    } else {
      setCursorPos((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [activeIndex, updateCursor]);

  useEffect(() => {
    resetCursor();
  }, [activeIndex, resetCursor]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-bg/85 backdrop-blur-xl shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="container-main mx-auto flex h-16 items-center justify-between md:h-20">
          <Link
            href="/"
            className="heading-display text-base font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
          >
            Ayan Humayoun
          </Link>

          <div className="hidden items-center md:flex">
            <ul
              ref={listRef}
              onMouseLeave={resetCursor}
              className="relative flex rounded-full border border-border bg-surface p-1"
            >
              <motion.li
                animate={cursorPos}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="pointer-events-none absolute z-0 rounded-full bg-accent/12"
                style={{ height: '32px', top: '4px' }}
              />

              {navLinks.map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <li
                    key={link.href}
                    ref={(el) => { tabsRef.current[i] = el; }}
                    onMouseEnter={() => updateCursor(i)}
                    className="relative z-10"
                  >
                    <Link
                      href={link.href}
                      className={`heading-display block cursor-pointer px-4 py-1.5 text-sm transition-colors duration-200 ${
                        isActive
                          ? 'text-accent'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex items-center justify-center md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 text-text-primary" />
            ) : (
              <Menu className="h-5 w-5 text-text-primary" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-bg md:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMobile}
                    className={`text-xl font-medium transition-colors hover:text-accent ${
                      pathname === link.href ? 'text-accent' : 'text-text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
