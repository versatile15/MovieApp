'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 16px',
      borderBottom: '1px solid #eee',
      marginBottom: 16,
    }}>
      <div><strong>🎬 Movies</strong></div>
      <div style={{ display: 'flex', gap: 12 }}>
        <Link href="/">Search</Link>
        <Link href="/favorites">Favorites</Link>
      </div>
    </nav>
  );
}
