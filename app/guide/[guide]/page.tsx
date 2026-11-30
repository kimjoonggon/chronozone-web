import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import QuoteBox from '@/components/QuoteBox';
import { SellMethods, Dispatch } from '@/components/SellMethods';
import { FixedContact } from '@/components/ContactButtons';
import { GUIDES, guideBySlug } from '@/lib/guides';
import { marketOf } from '@/lib/common';
import { SITE } from '@/lib/site';
import { breadcrumbLd, faqLd, abs } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() { return GUIDES.map((g) => ({ guide: g.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ guide: string }> }): Promise<Metadata> {
  const { guide } = await params;
  const g = guideBySlug(guide); if (!g) return {};
  return { title: g.title, description: g.summary, alternates: { canonical: `/guide/${g.slug}` } };
}

export default async function GuidePage({ params }: { params: Promise<{ guide: string }> }) {
  const { guide } = await params;
  const g = guideBySlug(guide); if (!g) notFound();
  const path = `/guide/${g.slug}`;
  const article = {
    '@type': 'Article', headline: g.title, description: g.summary, mainEntityOfPage: abs(path),
    author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name },
    inLanguage: 'ko-KR',
  };
  const others = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 5);
  return (
    <>
      <JsonLd graph={[breadcrumbLd([{ name: '홈', path: '/' }, { name: '가이드', path: '/guide' }, { name: g.cat, path }]), faqLd(g.faq), article]} />
      <SubHero img="/images/list/list-guide.jpg" pos={g.pos} crumbs={[{ name: '홈', href: '/' }, { name: '가이드', href: '/guide' }, { name: g.cat }]} eyebrow={g.cat} title={g.title} />
      <main className="white">
        <div className="wrap two">
          <article>
<Sections>
            <div className="sum"><small>핵심 요약</small><p>{g.summary}</p></div>
            {g.sections.map((s, i) => (
              <section key={s.h}>
                <h2 style={i > 0 ? { marginTop: 40 } : undefined}>{s.h}</h2>
                {s.p.map((t) => <p key={t} className="body">{t}</p>)}
                {s.list && <ul className="bl">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              </section>
            ))}
            {g.market && (
              <section>
                <h2 style={{ marginTop: 40 }}>요즘 중고 시장 분위기는요</h2>
                {marketOf(g.slug).map((t) => <p key={t} className="body">{t}</p>)}
              </section>
            )}
            {g.methods && (
              <section>
                <h2 style={{ marginTop: 40 }}>네 가지 방법을 비교해 보세요</h2>
                <SellMethods />
              </section>
            )}
            {g.dispatch && (
              <section>
                <h2 style={{ marginTop: 40 }}>전국 당일 출장 매입으로 진행해요</h2>
                <Dispatch />
              </section>
            )}
            <div style={{ marginTop: 40 }}><Faq items={g.faq} /></div>

            <h2 style={{ marginTop: 40 }}>함께 읽어보면 좋아요</h2>
            <div className="chips" style={{ marginTop: 0 }}>
              {g.related.map((r) => <Link key={r.href} href={r.href}>{r.label}</Link>)}
            </div>
            <h2 style={{ marginTop: 40 }}>다른 가이드</h2>
            {others.map((x) => (
              <Link key={x.slug} href={`/guide/${x.slug}`} className="row"><b>{x.title}</b><span><i>›</i></span></Link>
            ))}
</Sections>
          </article>
          <QuoteBox title="내 시계, 얼마 받을까?" />
        </div>
      </main>
      <Footer />
      <FixedContact />
    </>
  );
}
