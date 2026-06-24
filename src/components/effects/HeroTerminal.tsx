'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';

const prompt = 'ayan@portfolio:~$';

const initialBoot = [
  { text: 'Loading kernel ...', delay: 200 },
  { text: 'Starting system services ...', delay: 600 },
  { text: 'Initializing user session ...', delay: 1000 },
  { text: `Session ready. Type 'help' for available commands.`, delay: 1500 },
];

const commands: Record<string, { output: string[]; description: string }> = {
  help: {
    output: [
      'Available commands:',
      '',
      '  about       - About Ayan',
      '  contact     - Contact information',
      '  education   - Current education',
      '  experience  - Work experience',
      '  interests   - Research interests',
      '  projects    - Projects overview',
      '  skills      - Technical skills',
      '  clear       - Clear terminal',
      '  help        - Show this message',
      '  neofetch    - Display system info',
      '',
    ],
    description: 'Show available commands',
  },
  whoami: {
    output: ['ayan'],
    description: 'Display current user',
  },
  about: {
    output: [
      'Ayan Humayoun',
      'AI Security Researcher',
      'CS undergraduate researching LLM vulnerabilities,',
      'adversarial ML, and cloud security.',
      'I build things to understand how they break.',
    ],
    description: 'About Ayan',
  },
  contact: {
    output: [
      'Email:    aayanh612@gmail.com',
      'GitHub:   github.com/ayan-h',
      'LinkedIn: linkedin.com/in/ayan-humayoun',
    ],
    description: 'Contact information',
  },
  education: {
    output: [
      'University of Karachi - UBIT',
      'BSc Computer Science',
      'Jan 2024 - Dec 2027 (Expected)',
    ],
    description: 'Current education',
  },
  experience: {
    output: [
      'Co-Founder @ VektaLabs (Apr 2026 - Present)',
      'Security Engineer @ AEROX ERP (Feb 2026 - Mar 2026)',
      'Co-Founder @ Novatos AI (Jun 2025 - Oct 2025)',
      'AI Software Engineer @ Jobnest (Apr 2025 - Jun 2025)',
      'Data Science Intern @ Rhombix Technologies (Dec 2024 - May 2025)',
    ],
    description: 'Work experience',
  },
  interests: {
    output: [
      'AI Security & LLM Vulnerabilities',
      'Adversarial Machine Learning',
      'Cloud Security Architecture',
      'AI Red Teaming',
      'AI Safety & Alignment',
    ],
    description: 'Research interests',
  },
  projects: {
    output: [
      'LLM-Based Vulnerability Detection (Active Research)',
      'Various security and AI projects',
      'Visit /projects for full list',
    ],
    description: 'Projects overview',
  },
  skills: {
    output: [
      'Languages:     Python, C++',
      'Security:      Burp Suite, Nmap, Wireshark, Kali Linux',
      'Cloud:         AWS, Azure, Docker, Linux',
      'AI/ML:         PyTorch, Scikit-learn, NumPy, HuggingFace',
      'Networking:    VLANs, Static Routing, Subnetting',
    ],
    description: 'Technical skills',
  },
  neofetch: {
    output: [
      'ayan@portfolio',
      '---------------------------',
      'OS:      Arch Linux x86_64',
      'Host:    Portfolio v0.1.0',
      'Kernel:  Next.js 16.2.9',
      'Shell:   zsh 5.9',
      'Uptime:  active since 2024',
      'Packages: varies',
      'Editor:  neovim',
      'DE:      custom bspwm',
      'Status:  researching AI security',
    ],
    description: 'Display system info',
  },
};

interface Line {
  text: string;
  isCommand?: boolean;
  isPrompt?: boolean;
}

export function HeroTerminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [bootDone, setBootDone] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const runBoot = async () => {
      for (const line of initialBoot) {
        await new Promise((resolve) => {
          timers.push(setTimeout(resolve, line.delay));
        });
        if (cancelled) return;
        setLines((prev) => [...prev, { text: `[  OK  ] ${line.text}` }]);
      }
      await new Promise((resolve) => {
        timers.push(setTimeout(resolve, 400));
      });
      if (!cancelled) {
        setLines((prev) => [...prev, { text: '' }, { text: prompt, isPrompt: true }]);
        setBootDone(true);
      }
    };

    runBoot();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (bootDone && containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines, bootDone]);

  useEffect(() => {
    if (bootDone) {
      inputRef.current?.focus();
    }
  }, [bootDone]);

  const executeCommand = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim().toLowerCase();

      setHistory((prev) => {
        const newHistory = [...prev, cmd];
        return newHistory;
      });
      setHistoryIdx(-1);

      if (trimmed === 'clear') {
        setLines([]);
        setInput('');
        setTimeout(() => {
          setLines([{ text: prompt, isPrompt: true }]);
        }, 50);
        return;
      }

      const cmdData = commands[trimmed];

      setLines((prev) => {
        const newLines: Line[] = [
          ...prev,
          { text: `${prompt} ${cmd}`, isCommand: true },
        ];

        if (cmdData) {
          cmdData.output.forEach((line) => {
            newLines.push({ text: line });
          });
        } else if (trimmed !== '') {
          newLines.push({
            text: `bash: ${trimmed}: command not found. Type 'help' for available commands.`,
          });
        }

        newLines.push({ text: '' });
        newLines.push({ text: prompt, isPrompt: true });
        return newLines;
      });

      setInput('');
    },
    [],
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const newIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
        setHistoryIdx(newIdx);
        setInput(history[newIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx !== -1) {
        const newIdx = historyIdx + 1;
        if (newIdx >= history.length) {
          setHistoryIdx(-1);
          setInput('');
        } else {
          setHistoryIdx(newIdx);
          setInput(history[newIdx]);
        }
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([{ text: prompt, isPrompt: true }]);
      setInput('');
    }
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] } },
      }}
      initial="hidden"
      animate="visible"
      className="overflow-hidden rounded-lg border border-border bg-black font-mono text-[12px] leading-relaxed shadow-lg"
    >
      {/* Title bar */}
      <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
        <span className="ml-2 text-[10px] text-text-tertiary">ayan@portfolio: ~</span>
      </div>

      {/* Terminal output */}
      <div
        ref={containerRef}
          className="h-[460px] overflow-y-auto bg-black p-3 text-text-secondary"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.length === 0 && bootDone && (
          <span className="inline-block h-4 w-2 bg-text-secondary animate-pulse" />
        )}

        {lines.map((line, i) => {
          if (line.isPrompt) {
            return null;
          }
          return (
            <div key={i} className="whitespace-pre-wrap">
              {line.text}
            </div>
          );
        })}

        {bootDone && (
          <div className="flex items-center">
            <span className="shrink-0 text-accent">{prompt}</span>
            <span className="ml-0 shrink-0">&nbsp;</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="min-w-0 flex-1 bg-transparent text-text-primary outline-none caret-transparent"
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal input"
            />
            <span className="h-4 w-[6px] bg-text-primary animate-pulse" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
