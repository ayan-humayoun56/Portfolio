'use client';

import { useEffect, useRef } from 'react';

const navLinks1 = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'Research', href: '/research' },
];

const navLinks2 = [
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'GitHub', href: 'https://github.com/ayan-humayoun56' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ayan-humayun-02940b3a3' },
];

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/ayan-humayoun56',
    icon: 'M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ayan-humayun-02940b3a3',
    icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'X',
    href: 'https://x.com/ayanhumayoun',
    icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    label: 'Email',
    href: 'mailto:ayanhumayoun1@gmail.com',
    icon: 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75',
  },
];

export function Footer() {
  const watermarkRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    const fitWatermark = () => {
      const svg = watermarkRef.current;
      const text = textRef.current;
      if (!svg || !text) return;
      try {
        const bbox = text.getBBox();
        svg.setAttribute('viewBox', `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`);
      } catch (e) {}
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitWatermark);
    } else {
      window.addEventListener('load', fitWatermark);
    }
    window.addEventListener('resize', fitWatermark);
    return () => window.removeEventListener('resize', fitWatermark);
  }, []);

  return (
    <footer className="border-t border-border bg-bg">
      <div className="container-main mx-auto pb-0 pt-16 md:pt-20">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[350px_1fr]">
          {/* Left Card — Video Background */}
          <div
            className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] p-8"
            style={{ boxShadow: '0 12px 40px rgba(0, 255, 65, 0.18)', background: '#006622' }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
            >
              <source
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_104800_bc43ae09-f494-43e3-97d7-2f8c1692cfd7.mp4"
                type="video/mp4"
              />
            </video>
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0B0B0B]/80 via-[#0B0B0B]/40 to-transparent" />

            {/* Logo */}
            <div className="relative z-[2] flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-[8px] border-[1.5px] border-white/85 bg-white/15">
                <span className="text-mono text-base font-bold tracking-tight text-white">A</span>
              </div>
              <span
                className="text-[22px] font-bold tracking-tight text-white"
                style={{ fontFamily: '"Unbounded Variable", "Unbounded", sans-serif' }}
              >
                Ayan Humayoun
              </span>
            </div>

            {/* Tagline */}
            <div className="relative z-[2] mb-7 mt-auto">
              <p className="text-[19px] font-normal leading-relaxed text-white">
                Securing the intelligent<br />
                <span style={{ color: 'rgba(255, 255, 255, 0.65)' }}>
                  future, one exploit at a time.
                </span>
              </p>
            </div>

            {/* Social row */}
            <div className="relative z-[2] flex items-center justify-between gap-3">
              <span className="text-mono text-[17px] italic tracking-wide text-white/90">
                Stay in touch!
              </span>
              <div className="flex gap-[7px]">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-[9px] text-white transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      background: '#1C1C1C',
                      boxShadow: '0 6px 18px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.2)',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.background = '#000';
                      el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.45), 0 3px 8px rgba(0,0,0,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.background = '#1C1C1C';
                      el.style.boxShadow = '0 6px 18px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.2)';
                    }}
                    aria-label={link.label}
                  >
                    <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="currentColor">
                      <path d={link.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card — Content */}
          <div
            className="relative flex flex-col justify-between overflow-visible rounded-[28px] border border-border bg-surface p-10"
            style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}
          >
            {/* Floating Badge */}
            <div className="absolute right-10 top-[-36px] z-10 flex flex-col items-start gap-1.5 max-md:right-4 max-md:top-[-28px]">
              <div
                className="flex h-24 w-24 items-center justify-center rounded-[22px] max-md:h-16 max-md:w-16 max-md:rounded-[16px]"
                style={{
                  transform: 'rotate(-10deg)',
                  background: 'linear-gradient(135deg, #00FF41 0%, #00CC33 55%, #009922 100%)',
                  boxShadow:
                    'inset 3px 3px 8px rgba(255,255,255,0.35), inset -3px -3px 12px rgba(0,0,0,0.18), 8px 14px 28px rgba(0,200,50,0.35)',
                }}
              >
                <span
                  className="block font-bold text-white"
                  style={{
                    fontFamily: 'var(--font-ibm-plex-mono), ui-monospace, monospace',
                    fontSize: '42px',
                    letterSpacing: '-0.04em',
                    transform: 'rotate(10deg)',
                    textShadow: '0 3px 6px rgba(0,0,0,0.25)',
                    lineHeight: 1,
                  }}
                >
                  A
                </span>
              </div>
              <div
                className="mt-1 flex items-center gap-1.5"
                style={{ transform: 'rotate(-4deg)' }}
              >
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] text-text-tertiary">
                  <path
                    d="M3 20 C 6 14, 10 9, 18 5"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M18 5 L 12 5"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M18 5 L 18 11"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="text-mono text-xl italic tracking-wide"
                  style={{ color: '#545454', whiteSpace: 'nowrap' }}
                >
                  Feeling lucky?
                </span>
              </div>
            </div>

            {/* Nav Columns */}
            <div className="flex flex-row gap-[72px] pt-2 max-md:flex-col max-md:gap-6">
              <div>
                <h3 className="text-mono mb-[18px] text-2xl italic tracking-wide text-text-tertiary">
                  Navigate
                </h3>
                {navLinks1.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="mb-3.5 block text-sm font-semibold text-text-primary no-underline transition-colors duration-200 hover:text-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div>
                <h3 className="text-mono mb-[18px] text-2xl italic tracking-wide text-text-tertiary">
                  Connect
                </h3>
                {navLinks2.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="mb-3.5 block text-sm font-semibold text-text-primary no-underline transition-colors duration-200 hover:text-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom — Copyright + Subscribe */}
            <div className="mt-12 flex flex-row items-end justify-between max-md:flex-col max-md:items-start max-md:gap-6">
              <p className="text-mono text-xs font-medium text-text-tertiary">
                &copy; {new Date().getFullYear()} Ayan Humayoun. All rights reserved.
              </p>
              <div className="flex flex-col gap-3.5">
                <h4 className="text-[15px] font-normal leading-relaxed text-text-secondary">
                  I break things to understand them.
                  <strong className="block text-[19px] font-bold text-text-primary">
                    Let&apos;s secure the future together.
                  </strong>
                </h4>
                <div className="flex w-full flex-col rounded-[12px] border border-border p-[5px] sm:w-[310px] sm:flex-row" style={{ background: '#1C1C1C' }}>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="flex-1 rounded-[12px] bg-transparent px-3.5 py-2.5 text-[13.5px] text-text-primary outline-none placeholder:text-text-tertiary"
                  />
                  <button
                    type="button"
                    className="cursor-pointer rounded-[8px] bg-accent px-[22px] py-2.5 text-[13.5px] font-semibold text-[#0B0B0B] transition-all duration-200 hover:bg-accent-hover hover:-translate-y-px"
                    style={{
                      boxShadow: '0 6px 20px rgba(0,200,50,0.28), 0 2px 8px rgba(0,200,50,0.15)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow =
                        '0 8px 28px rgba(0,200,50,0.35), 0 4px 12px rgba(0,200,50,0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow =
                        '0 6px 20px rgba(0,200,50,0.28), 0 2px 8px rgba(0,200,50,0.15)';
                    }}
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Watermark */}
        <div
          className="pointer-events-none relative z-0 mx-auto select-none"
          style={{ maxWidth: '1150px', marginTop: '-60px', lineHeight: 0 }}
        >
          <svg
            ref={watermarkRef}
            id="footerWatermarkSvg"
            viewBox="62 95 876 175"
            preserveAspectRatio="xMidYMid meet"
            className="block h-auto w-full overflow-visible"
            aria-hidden="true"
          >
            <text
              ref={textRef}
              id="footerWatermarkText"
              x="500"
              y="240"
              textAnchor="middle"
              fontSize="320"
              fontFamily="'Unbounded Variable', 'Unbounded', sans-serif"
              fontWeight="700"
              letterSpacing="-0.03em"
              fill="rgba(255, 255, 255, 0.04)"
            >
              Ayan Humayoun
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
