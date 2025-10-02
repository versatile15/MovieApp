import './globals.css';
import { ReactNode } from 'react';
import Navbar from '../src/components/Navbar';
import QueryProvider from '../src/components/QueryProvider';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <Navbar />
          <main style={{ maxWidth: 1000, margin: '0 auto', padding: 16 }}>{children}</main>
        </QueryProvider>
      </body>
    </html>
  );
}
