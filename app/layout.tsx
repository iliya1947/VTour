import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VTour SaaS MVP',
  description: 'Virtual 360° real estate tours platform'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
