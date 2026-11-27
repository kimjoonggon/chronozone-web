import Link from 'next/link';
import { NAV } from '@/lib/site';
import { ContactPair } from './ContactButtons';
import MobileMenu from './MobileMenu';

export default function Header({ dark = true }: { dark?: boolean }) {
  return (
    <header className={`hd ${dark ? 'hd-dark' : ''}`}>
      <Link href="/" className="logo" aria-label="크로노존 홈">CHRONOZONE</Link>
      <nav className="menu" aria-label="주요 메뉴">
        {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
      </nav>
      <ContactPair className="hd-btns" />
      <MobileMenu />
    </header>
  );
}
