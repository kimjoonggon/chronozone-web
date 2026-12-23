import RelatedArticles from '@/components/RelatedArticles';
import { CONTENT_MODIFIED } from '@/lib/siteDates';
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
import { GUIDE_DECISION } from '@/lib/contentDecision';
import { SITE } from '@/lib/site';
import { pageMeta, webPageLd, breadcrumbLd, faqLd, abs } from '@/lib/seo';

const EXTRA_LINKS: Record<string, { href: string; label: string }[]> = {
  "process": [
    {
      "href": "/guide/disagree",
      "label": "최종 감정 금액이 맞지 않을 때"
    },
    {
      "href": "/guide/inheritance-gift",
      "label": "상속·선물로 받은 시계 판매 준비"
    }
  ],
  "authenticity": [
    {
      "href": "/guide/inheritance-gift",
      "label": "상속·선물 시계의 출처 확인"
    }
  ],
  "reference-serial": [
    {
      "href": "/brand/vacheron/overseas-4500v",
      "label": "바쉐론 콘스탄틴 오버시즈 4500V 모델 예시"
    },
    {
      "href": "/brand/hublot/classic-fusion-aerofusion-525-ox-0180-lr",
      "label": "위블로 클래식 퓨전 525.OX.0180.LR 모델 예시"
    }
  ],
  "courier": [
    {
      "href": "/region/jeju",
      "label": "제주 지역 출장·택배 안내"
    }
  ],
  "visit-checklist": [
    {
      "href": "/region/jeju",
      "label": "제주 지역 매입 안내"
    },
    {
      "href": "/guide/disagree",
      "label": "감정 후 금액에 동의하지 않을 때"
    }
  ]
};

export const dynamicParams = false;
export function generateStaticParams() { return GUIDES.map((g) => ({ guide: g.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ guide: string }> }): Promise<Metadata> {
  const { guide } = await params;
  const g = guideBySlug(guide); if (!g) return {};
  return pageMeta(`/guide/${g.slug}`, g.title, g.summary, '/images/list/list-guide.jpg', true);
}

export default async function GuidePage({ params }: { params: Promise<{ guide: string }> }) {
  const { guide } = await params;
  const g = guideBySlug(guide); if (!g) notFound();
  const path = `/guide/${g.slug}`;
  const article = {
    '@type': 'Article', headline: g.title, description: g.summary, mainEntityOfPage: abs(path),
    author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name },
    inLanguage: 'ko-KR', image: [abs('/images/list/list-guide.jpg')], dateModified: CONTENT_MODIFIED[path],
  };
  const extraLinks = (EXTRA_LINKS[g.slug] ?? []).filter((x) => !g.related.some((r) => r.href === x.href));
  const others = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 5);
  return (
    <>
      <JsonLd graph={[webPageLd(await generateMetadata({ params })), breadcrumbLd([{ name: '홈', path: '/' }, { name: '가이드', path: '/guide' }, { name: g.cat, path }]), faqLd(g.faq), article]} />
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
            <h2 style={{ marginTop: 40 }}>{GUIDE_DECISION[g.slug][0]}</h2>
            <p className="body">{GUIDE_DECISION[g.slug][1]}</p>
            {g.methods && (
              <section>
                <h2 style={{ marginTop: 40 }}>세 가지 방법을 비교해 보세요</h2>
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
              {extraLinks.map((r) => <Link key={r.href} href={r.href}>{r.label}</Link>)}
            </div>
            <h2 style={{ marginTop: 40 }}>다른 가이드</h2>
            {others.map((x) => (
              <Link key={x.slug} href={`/guide/${x.slug}`} className="row"><b>{x.title}</b><span><i>›</i></span></Link>
            ))}
</Sections>
          </article>
          <QuoteBox title="내 시계, 얼마 받을까?" />
        </div>
      <RelatedArticles path={'/guide/'+guide}/></main>
      <Footer />
      <FixedContact />
    </>
  );
}
