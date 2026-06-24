import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts and writeups on AI security, adversarial ML, and vulnerability research by Ayan Humayoun.',
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
