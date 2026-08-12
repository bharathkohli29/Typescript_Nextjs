import React from 'react';
import { Header } from '../src/components/Header';

export const metadata = {
  title: 'Next.js App TS 5.4.5',
  description: 'Next.js Monolithic Portal with TypeScript 5.4'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0 }}>
        <Header />
        <main style={{ padding: '2rem' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
