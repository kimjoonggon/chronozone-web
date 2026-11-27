import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import QuoteBox from '@/components/QuoteBox';
import { SellMethods, Dispatch } from '@/components/SellMethods';
import { FixedContact } from '@/components/ContactButtons';
import { BRANDS, brandBySlug } from '@/lib/brands';
import { BRAND_STORIES } from '@/lib/brandStories';
import { modelsOf, modelTitle } from '@/lib/models';
import { marketOf, WAIT_TEXT } from '@/lib/common';
import { pick, josa } from '@/lib/regionContent';
import { breadcrumbLd, faqLd } from '@/lib/seo';
import { brandTitle } from '@/lib/titles';

export const dynamicParams = false;
export function generateStaticParams() { return BRANDS.map((b) => ({ brand: b.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ brand: string }> }): Promise<Metadata> {
  const { brand } = await params;
  const b = brandBySlug(brand); if (!b) return {};
  return {
    title: brandTitle(b.name, b.slug),
    description: `${b.name} 브랜드 이야기와 인기 모델, 요즘 중고 시장 분위기, 시계를 정리하는 방법별 장단점을 정리했어요. 즉시 현금 지급, 전국 당일 출장 매입, 보증서와 박스 없어도 문의 가능.`,
    alternates: { canonical: `/brand/${b.slug}` },
    openGraph: { images: [b.hero] },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const { brand } = await params;
  const b = brandBySlug(brand); if (!b) notFound();
  const s = BRAND_STORIES[b.slug];
  const models = modelsOf(b.slug);
  const market = marketOf(b.slug);
  const faq = [
    { q: `${b.name} 시계, 보증서와 박스 없어도 매입되나요?`, a: '네, 가능해요. 보증서와 박스가 있으면 정품 확인이 수월하지만 시계만 있어도 매입해요. 일단 문의해 주세요.' },
    { q: `${b.name} 시계를 팔고 싶은데 어떻게 시작하나요?`, a: '정면, 측면, 뒷면 사진 2~3장을 카톡으로 보내주시면 담당자가 모델과 상태를 확인하고 대략적인 시세를 먼저 알려드려요.' },
    { q: '출장 매입도 되나요?', a: '네, 전국 출장 매입이 가능해요. 시간이 맞지 않으면 택배 매입으로도 진행할 수 있어요.' },
    { q: '대금은 언제 받나요?', a: '금액에 동의하시면 당일 현금 지급 또는 즉시 이체로 받으실 수 있어요.' },
  ];
  return (
    <>
      <JsonLd graph={[breadcrumbLd([{ name: '홈', path: '/' }, { name: '브랜드', path: '/brand' }, { name: b.name, path: `/brand/${b.slug}` }]), faqLd(faq)]} />
      <SubHero img={b.hero} pos={b.pos} crumbs={[{ name: '홈', href: '/' }, { name: '브랜드', href: '/brand' }, { name: b.name }]} eyebrow={`${b.name} 매입`} title={brandTitle(b.name, b.slug)} />
      <main className="white">
        <div className="wrap two">
          <article>
            <img className="blogo" src={`/logos/${b.slug}.png`} alt={`${b.name} 로고`} height={28} />
            <div className="sum"><small>핵심 요약</small><p>{b.name} 시계도 매입 가능해요. 모델명이 보이게 사진 2~3장만 보내주시면 대략적인 시세를 바로 안내하고, 동의하시면 당일 현금 지급 또는 즉시 이체로 진행해요. 전국 출장 매입이 가능하고 준비물은 신분증 하나예요.</p></div>

            <h2>{b.name}{josa(b.name, '은는')} 이런 브랜드예요</h2>
            {s.story.map((t) => <p key={t} className="body">{t}</p>)}
            {s.fun && <p className="body">{s.fun}</p>}

            <h2 style={{ marginTop: 40 }}>{b.name} 인기 모델</h2>
            {models.length > 0 ? (
              <>
                <p className="body">많은 분들이 찾는 {b.name} 모델이에요. 모델을 누르면 이야기와 비교 내용을 볼 수 있어요.</p>
                {models.map((m) => (
                  <Link key={m.slug} href={`/brand/${b.slug}/${m.slug}`} className="mrow">
                    <img src={`/images/models/${b.slug}/${m.slug}/1.jpg`} alt={`${b.name} ${modelTitle(m)}${m.nick ? ' ' + m.nick : ''}`} width={72} height={72} loading="lazy" />
                    <div><b>{m.name}</b><small>{[m.ref, m.nick].filter(Boolean).join(', ')}</small></div>
                    <i>›</i>
                  </Link>
                ))}
              </>
            ) : (
              <p className="body">{b.popular.length > 0 ? `${b.popular.join(', ')} 같은 모델이 많이 찾는 모델이에요.` : '모델명을 알려주시면 확인해 드려요.'} 모델명이나 레퍼런스 번호를 모르셔도 괜찮아요.</p>
            )}

            <h2 style={{ marginTop: 40 }}>{b.name}, 다른 브랜드와 비교하면</h2>
            <p className="body">{s.vs}</p>
            <div className="chips" style={{ marginTop: 0 }}>
              {s.vsWith.map((v) => <Link key={v.slug} href={`/brand/${v.slug}`}>{v.label} 보기</Link>)}
            </div>

            <h2 style={{ marginTop: 40 }}>요즘 중고 시장에서 {b.name}{josa(b.name, '은는')}</h2>
            {market.map((p) => <p key={p} className="body">{p}</p>)}
            <p className="body">{s.mood}</p>
            <p className="body">{pick(WAIT_TEXT, b.slug)}</p>

            <h2 style={{ marginTop: 40 }}>시계를 정리하는 방법, 어떤 게 맞을까요?</h2>
            <SellMethods />

            <h2 style={{ marginTop: 40 }}>전국 당일 출장 매입으로 진행해요</h2>
            <Dispatch />
            <p className="body">지역별 안내는 <Link href="/region" className="inl">전국 지역 매입 페이지</Link>에서 확인할 수 있어요.</p>

            <div style={{ marginTop: 40 }}><Faq items={faq} title={`${b.name} 매입 자주 묻는 질문`} /></div>

            <h2 style={{ marginTop: 40 }}>다른 브랜드</h2>
            <div className="chips" style={{ marginTop: 0 }}>
              {BRANDS.filter((x) => x.slug !== b.slug).map((x) => <Link key={x.slug} href={`/brand/${x.slug}`}>{x.name}</Link>)}
            </div>
          </article>
          <QuoteBox title={`내 ${b.name}, 얼마 받을까?`} />
        </div>
      </main>
      <Footer />
      <FixedContact />
    </>
  );
}
