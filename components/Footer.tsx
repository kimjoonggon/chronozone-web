import Link from 'next/link';
import { SITE, NAV } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-in">
        <div className="ft-logo">CHRONOZONE</div>
        <nav className="ft-nav">{NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
        <p>{SITE.name} 사업자등록번호 {SITE.bizNo}</p>
        <p>{SITE.address}</p>
        <p>전화 <a href={SITE.phoneHref}>{SITE.phone}</a></p>
        <p className="ft-c">© {new Date().getFullYear()} CHRONOZONE. 대표자명, 영업시간은 추후 업데이트됩니다.</p>
      </div>
    </footer>
  );
}
