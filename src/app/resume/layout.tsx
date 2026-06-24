import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Resume and CV of Ayan Humayoun — CS student, AI security researcher, and security engineer.',
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
