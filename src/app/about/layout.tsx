import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about Ayan Humayoun — CS student, AI security researcher with a focus on LLM vulnerabilities, adversarial ML, and cloud security.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
