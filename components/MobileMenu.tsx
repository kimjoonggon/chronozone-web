'use client';
import Link from 'next/link';
import { useState } from 'react';
import { NAV } from '@/lib/site';

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="burger" aria-label="메뉴 열기" aria-expanded={open} onClick={() => setOpen(!open)}><i /></button>
      {open && (
        <div className="mm" onClick={() => setOpen(false)}>
          {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}<span>›</span></Link>)}
        </div>
      )}
    </>
  );
}
