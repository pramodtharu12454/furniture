import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sajilo Construction | Better spaces, made simple',
  description: 'Thoughtful furniture and beautiful spaces from Sajilo Construction, Butwal.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
