'use client';

import { motion } from 'motion/react';

const logos: Record<string, React.ReactNode> = {
  Python: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M12 2c-4 0-4 1.7-4 2.5V6h4v.5H7C5 6.5 2 8.3 2 12s2.5 5 5 5h2v-2.5c0-1.7 1.5-3 3.5-3H15c2 0 3-1.5 3-3V6.5c0-2-1.5-3.5-4-3.5h-2zm-2.5 3c.6 0 1 .4 1 1s-.4 1-1 1-.9-.4-.9-1 .4-1 .9-1zM15 17c2 0 5-1.8 5-5s-2.5-5-5-5h-2v2.5c0 1.7-1.5 3-3.5 3H9c-2 0-3 1.5-3 3v2.5c0 2 1.5 3.5 4 3.5h2c4 0 4-1.7 4-2.5V18h-4v-.5h5zm-1.5-3c.6 0 1 .4 1 1s-.4 1-1 1-.9-.4-.9-1 .4-1 .9-1z"
        fill="currentColor"
      />
    </svg>
  ),
  'C++': (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M12 2L2 7v10l10 5 10-5V7l-10-5zM9 12c0-1.7 1.3-3 3-3 1 0 1.9.5 2.5 1.3l2-1.2C15.5 7.8 13.9 7 12 7c-2.8 0-5 2.2-5 5s2.2 5 5 5c1.9 0 3.5-.8 4.5-2.1l-2-1.2c-.6.8-1.5 1.3-2.5 1.3-1.7 0-3-1.3-3-3zm8.5-1H16v-1h-1.5v1H13v1.5h1.5V14H16v-1.5h1.5V11z"
        fill="currentColor"
      />
    </svg>
  ),
  'Burp Suite': (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  Nmap: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path d="M12 2L2 7v10l10 5 10-5V7l-10-5z" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  Wireshark: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M4 20V8c0-1 .8-2 2-2h12c1.2 0 2 1 2 2v12"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M8 12v4M12 10v6M16 8v8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M2 20h20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M8 4v2"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  ),
  'Kali Linux': (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M5 4h14c.6 0 1 .4 1 1v10c0 .6-.4 1-1 1H5c-.6 0-1-.4-1-1V5c0-.6.4-1 1-1z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M8 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 16l2 4h10l2-4" stroke="currentColor" strokeWidth="1.2" fill="none" />
    </svg>
  ),
  AWS: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M12 6c-1.7 0-3 1.3-3 3v1c0 1.7 1.3 3 3 3s3-1.3 3-3V9c0-1.7-1.3-3-3-3z"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
      <path d="M9 11c0 1.7 1.3 3 3 3s3-1.3 3-3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M8 14v2M12 14v2M16 14v2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  ),
  Azure: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M6 20l4-14h4l4 14H6z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="none"
      />
      <path
        d="M10 12l-3 8h10l-3-8"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.3"
      />
    </svg>
  ),
  Docker: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M4 14c0 3.3 2.7 6 6 6h4c3.3 0 6-2.7 6-6v-1H4v1z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="none"
      />
      <path
        d="M4 13h16M10 10v3M7 10v3M13 10v3M16 10v3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <rect x="4" y="11" width="16" height="1" fill="currentColor" opacity="0.2" />
    </svg>
  ),
  Linux: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M12 2c-2 0-3.5 1.5-3.5 3.5v1l-1.5 2C5.5 10 5 11.5 5 13v2c0 3 2.5 5 5 5h4c3 0 5-2 5-5v-2c0-1.5-.5-3-2-4.5l-1.5-2v-1C15.5 3.5 14 2 12 2z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="none"
      />
      <circle cx="9" cy="11" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="15" cy="11" r="1" fill="currentColor" opacity="0.5" />
      <path d="M10 14c0 1.1.9 2 2 2s2-.9 2-2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M12 20v2M9 22h6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
    </svg>
  ),
  PyTorch: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M12 2v14M8 10l4-4 4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="18" r="4" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M12 20v2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  ),
  'Scikit-learn': (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <circle cx="17" cy="7" r="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <circle cx="7" cy="17" r="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <circle cx="17" cy="17" r="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M9 7h6M7 9v6M17 9v6M9 17h6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  ),
  NumPy: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path d="M12 2l-8 4v12l8 4 8-4V6l-8-4z" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M12 6l-5 2.5v5L12 16l5-2.5v-5L12 6z" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M7 8.5l5 2.5M12 11l5-2.5M12 11v5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  ),
  Pandas: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path d="M8 4v16M16 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 7v10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
      <path d="M4 12h16" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" opacity="0.2" />
    </svg>
  ),
  HuggingFace: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M6 8c0-2 1.5-4 4-4s4 2 4 4M10 8c0-2 1.5-4 4-4s4 2 4 4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M4 16c0-2 2-4 4-4h8c2 0 4 2 4 4v2H4v-2z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="none"
      />
      <circle cx="8" cy="17" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="16" cy="17" r="1" fill="currentColor" opacity="0.5" />
      <path d="M12 12v4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
    </svg>
  ),
  VLANs: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <rect x="3" y="3" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <rect x="14" y="3" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <rect x="3" y="16" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <rect x="14" y="16" width="7" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M6.5 8v8M17.5 8v8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M10 10.5h4M10 13.5h4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  ),
  'Static Routing': (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <circle cx="12" cy="5" r="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <circle cx="5" cy="19" r="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <circle cx="19" cy="19" r="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M12 7l-5 10M12 7l5 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M7 17l10-4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
    </svg>
  ),
  Subnetting: (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <rect x="4" y="7" width="16" height="10" rx="1" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <rect x="7" y="9" width="4" height="6" rx="0.5" stroke="currentColor" strokeWidth="1" fill="none" />
      <rect x="13" y="9" width="4" height="6" rx="0.5" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M12 7V4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <path d="M8 4h8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
    </svg>
  ),
  'Cisco Packet Tracer': (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <circle cx="12" cy="9" r="3" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M9 15l3 4 3-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12v3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M7 12h10" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" opacity="0.2" />
    </svg>
  ),
  'Literature Review': (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path d="M4 4h16v16H4z" stroke="currentColor" strokeWidth="1.3" fill="none" rx="1" />
      <path d="M8 8h8M8 12h6M8 16h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M16 14l2 2-2 2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
    </svg>
  ),
  'Adversarial ML': (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M12 3c-1.5 0-3 .8-4 2-.5.6-.8 1.3-1 2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M7 8c-1.5 1-2.5 2.5-2.5 4s1 3 2.5 4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M9 11c-.5.8-.8 1.7-.8 2.5 0 1.2.6 2.3 1.8 3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M17 8c1.5 1 2.5 2.5 2.5 4s-1 3-2.5 4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M15 11c.5.8.8 1.7.8 2.5 0 1.2-.6 2.3-1.8 3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M10 16c.6.6 1.3 1 2 1s1.4-.4 2-1"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M12 3v1M12 20v1"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  ),
  'LLM Security': (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M9 4h6c.6 0 1 .4 1 1v2M8 4H7c-.6 0-1 .4-1 1v2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="4" y="7" width="16" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path
        d="M12 10v3M10 12h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M9 18v2M15 18v2"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  ),
};

const fallbackIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.3" fill="none" />
    <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

interface SkillLogoProps {
  name: string;
  size?: number;
}

export function SkillLogo({ name, size = 16 }: SkillLogoProps) {
  const logo = logos[name] ?? fallbackIcon;

  return (
    <motion.span
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      whileHover={{ scale: 1.3 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
    >
      <motion.span
        className="absolute inset-0 rounded-full opacity-0"
        style={{ backgroundColor: 'currentColor' }}
        initial={false}
        whileHover={{ opacity: 0.1, scale: 2 }}
        transition={{ duration: 0.25 }}
      />
      <motion.span
        className="relative"
        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        {logo}
      </motion.span>
    </motion.span>
  );
}
