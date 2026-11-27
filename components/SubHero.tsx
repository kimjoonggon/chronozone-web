import Link from 'next/link';
import Header from './Header';

export default function SubHero({ img, pos, crumbs, eyebrow, title, lead }: {
  img: string; pos?: string; crumbs: { name: string; href?: string }[]; eyebrow: string; title: string; lead?: string;
}) {
  return (
    <section className="top sub" style={{ ['--img' as string]: `url(${img})`, ['--pos' as string]: pos ?? 'center' }}>
      <Header />
      <nav className="crumb" aria-label="경로">
        {crumbs.map((c, i) => (
          <span key={c.name}>{i > 0 && ' › '}{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</span>
        ))}
      </nav>
      <div className="pad">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
      </div>
    </section>
  );
}
