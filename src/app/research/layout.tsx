import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research',
  description: 'AI security research by Ayan Humayoun — LLM vulnerability detection, adversarial ML, and red teaming methodologies.',
};

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}
