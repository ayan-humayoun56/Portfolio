import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Ayan Humayoun for research collaborations, security discussions, or PhD opportunities.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
