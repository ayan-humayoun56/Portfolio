import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Now',
  description: 'What Ayan Humayoun is focusing on now — current research, reading, and projects.',
};

export default function NowLayout({ children }: { children: React.ReactNode }) {
  return children;
}
