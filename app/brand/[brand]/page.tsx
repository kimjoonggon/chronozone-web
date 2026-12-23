import RelatedArticles from '@/components/RelatedArticles';
import SiteImage from '@/components/SiteImage';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import QuoteBox from '@/components/QuoteBox';
import { FixedContact } from '@/components/ContactButtons';
import { BRANDS, brandBySlug } from '@/lib/brands';
import { BRAND_STORIES } from '@/lib/brandStories';
import { modelsOf, modelTitle } from '@/lib/models';
import { BRAND_LINEUP } from '@/lib/brandLineup';
import { BRAND_POPULAR } from '@/lib/brandPopular';
import { SITE } from '@/lib/site';
import { josa } from '@/lib/regionContent';
import { pageMeta, webPageLd, breadcrumbLd, faqLd } from '@/lib/seo';
import { brandTitle } from '@/lib/titles';
import { BRAND_DECISION } from '@/lib/contentDecision';

const RELATED = [
  { slug: 'authenticity', label: '정품 확인' },
  { slug: 'reference-serial', label: '레퍼런스와 시리얼' },
  { slug: 'service-before-sell', label: '서비스센터와 판매' },
  { slug: 'sell-now-or-wait', label: '지금 팔까 기다릴까' },
];

export const dynamicParams = false;
export function generateStaticParams() { return BRANDS.map((b) => ({ brand: b.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ brand: string }> }): Promise<Metadata> {
  const { brand } = await params;
  const b = brandBySlug(brand); if (!b) return {};
  return pageMeta(`/brand/${b.slug}`, brandTitle(b.name, b.slug), `${b.name} 브랜드별 컬렉션과 모델 구분, 매입 견적을 비교할 때 확인할 조건을 정리했어요. 즉시 현금 지급, 전국 당일 출장 매입, 보증서와 박스 없어도 문의 가능.`, b.hero);
}

export default async function BrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const { brand } = await params;
  const b = brandBySlug(brand); if (!b) notFound();
  const s = BRAND_STORIES[b.slug];
  const models = modelsOf(b.slug);
  const lineup = BRAND_LINEUP[b.slug];
  const faq = [
    { q: `${b.name} 시계, 보증서와 박스 없어도 매입되나요?`, a: '네, 가능해요. 보증서와 박스가 있으면 정품 확인이 수월하지만 시계만 있어도 매입해요. 일단 문의해 주세요.' },
    { q: `${b.name} 시계를 팔고 싶은데 어떻게 시작하나요?`, a: '정면, 측면, 뒷면 사진 2~3장을 카톡으로 보내주시면 담당자가 모델과 상태를 확인하고 대략적인 시세를 먼저 알려드려요.' },
    { q: '출장 매입도 되나요?', a: '네, 전국 출장 매입이 가능해요. 시간이 맞지 않으면 택배 매입으로도 진행할 수 있어요.' },
    { q: '대금은 언제 받나요?', a: '금액에 동의하시면 당일 현금 지급 또는 즉시 이체로 받으실 수 있어요.' },
  ];
  return (
    <>
      <JsonLd graph={[webPageLd(await generateMetadata({ params })), breadcrumbLd([{ name: '홈', path: '/' }, { name: '브랜드', path: '/brand' }, { name: b.name, path: `/brand/${b.slug}` }]), faqLd(faq)]} />
      <SubHero img={b.hero} pos={b.pos} crumbs={[{ name: '홈', href: '/' }, { name: '브랜드', href: '/brand' }, { name: b.name }]} eyebrow={`${b.name} 매입`} title={brandTitle(b.name, b.slug)} />
      <main className="white">
        <div className="wrap two">
          <article>
<Sections>
            <SiteImage className="blogo" src={`/logos/${b.slug}.png`} alt={`${b.name} 로고`} height={28} />

            {/* 1. 브랜드 한눈에 */}
            <div className="sum"><small>{b.name} 한눈에</small><p>{b.name} 매입 견적은 모델 번호, 소재, 상태, 구성품에 따라 달라져요. 모델명이 보이는 사진 2~3장으로 먼저 예상 견적을 확인하고 실물 확인 후 최종 조건을 비교해 보세요.</p></div>
            {lineup && (
              <dl className="facts">
                {lineup.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            )}

            {/* 2. 브랜드 이야기와 연혁 */}
            <h2>{b.name}{josa(b.name, '은는')} 이런 브랜드예요</h2>
            {s.story.map((t) => <p key={t} className="body">{t}</p>)}
            {s.fun && <p className="body">{s.fun}</p>}
            {lineup && (
              <ol className="tline">
                {lineup.timeline.map(([y, t]) => <li key={y}><b>{y}</b><span>{t}</span></li>)}
              </ol>
            )}

            {/* 3. 컬렉션 전체 라인업 */}
            {lineup && (
              <>
                <h2 style={{ marginTop: 40 }}>{b.name} 컬렉션</h2>
                <p className="body">{b.name}의 대표 라인이에요. 어떤 모델이든 사진만 보내주시면 시세를 안내해요.</p>
                <div className="colls">
                  {lineup.collections.map((c) => {
                    const m = c.model ? models.find((x) => x.slug.startsWith(c.model!)) : undefined;
                    const inner = (<><b>{c.name}</b><p>{c.desc}</p><span>{m ? '모델 보기 ›' : '시세 문의 ›'}</span></>);
                    return m
                      ? <Link key={c.name} href={`/brand/${b.slug}/${m.slug}`} className="col">{inner}</Link>
                      : <a key={c.name} href={SITE.kakao} target="_blank" rel="noopener" className="col">{inner}</a>;
                  })}
                </div>
              </>
            )}

            {/* 4. 인기 모델 */}
            <h2 style={{ marginTop: 40 }}>{b.name} 인기 모델</h2>
            {models.length > 0 ? (
              <>
                {(BRAND_POPULAR[b.slug] ?? []).map((t) => <p key={t} className="body">{t}</p>)}
                <p className="body">아래 모델을 누르면 이야기와 비교 내용을 볼 수 있어요.</p>
                {models.map((m) => (
                  <Link key={m.slug} href={`/brand/${b.slug}/${m.slug}`} className="mrow">
                    <SiteImage src={`/images/models/${b.slug}/${m.slug}/1.jpg`} alt={`${b.name} ${modelTitle(m)}${m.nick ? ' ' + m.nick : ''}`} width={72} height={72} sizes="(min-width: 900px) 88px, 72px" loading="lazy" />
                    <div><b>{m.name}</b><small>{[m.ref, m.nick].filter(Boolean).join(', ')}</small></div>
                    <i>›</i>
                  </Link>
                ))}
              </>
            ) : (
              <>
                {(BRAND_POPULAR[b.slug] ?? []).map((t) => <p key={t} className="body">{t}</p>)}
                <p className="body">모델명이나 레퍼런스 번호를 모르셔도 괜찮아요. 사진을 보내주시면 담당자가 모델부터 확인해 드려요.</p>
              </>
            )}

            {/* 5. 매입 포인트와 시장 */}
            <h2 style={{ marginTop: 40 }}>{b.name} 매입 포인트</h2>
            <p className="body">{b.name} 시계를 볼 때 시세에 영향을 주는 부분이에요.</p>
            <ul className="chk">{b.check.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="body">{BRAND_DECISION[b.slug]}</p>
            <p className="body">{s.vs}</p>
            <div className="chips" style={{ marginTop: 0 }}>
              {s.vsWith.map((v) => <Link key={v.slug} href={`/brand/${v.slug}`}>{v.label} 보기</Link>)}
            </div>

            {/* 6. FAQ, 관련 가이드, 다른 브랜드 */}
            <div style={{ marginTop: 40 }}><Faq items={faq} title={`${b.name} 매입 자주 묻는 질문`} /></div>

            <h2 style={{ marginTop: 40 }}>함께 보면 좋은 가이드</h2>
            <div className="chips" style={{ marginTop: 0 }}>
              {RELATED.map((g) => <Link key={g.slug} href={`/guide/${g.slug}`}>{g.label}</Link>)}
            </div>

            <h2 style={{ marginTop: 40 }}>다른 브랜드</h2>
            <div className="chips" style={{ marginTop: 0 }}>
              {BRANDS.filter((x) => x.slug !== b.slug).map((x) => <Link key={x.slug} href={`/brand/${x.slug}`}>{x.name}</Link>)}
            </div>
</Sections>
          </article>
          <QuoteBox title={`내 ${b.name}, 얼마 받을까?`} />
        </div>
      <RelatedArticles path={'/brand/'+brand}/></main>
      <Footer />
      <FixedContact />
    </>
  );
}
