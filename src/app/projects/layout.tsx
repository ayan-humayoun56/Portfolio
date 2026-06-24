import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Projects by Ayan Humayoun — AI security tools, cloud infrastructure, and research experimentation.',
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
