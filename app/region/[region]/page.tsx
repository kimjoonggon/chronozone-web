import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import QuoteBox from '@/components/QuoteBox';
import { FixedContact } from '@/components/ContactButtons';
import { REGIONS, regionBySlug } from '@/lib/regions';
import { BRANDS } from '@/lib/brands';
import { breadcrumbLd, faqLd } from '@/lib/seo';
import { regionTitle } from '@/lib/titles';
import { typeOf, whoText, meetText, popularFor, NOBOX, pick, hash, josa } from '@/lib/regionContent';
import { marketOf, WAIT_TEXT } from '@/lib/common';
import { SellMethods, Dispatch } from '@/components/SellMethods';

const EXTRA_LINKS: Record<string, { href: string; label: string }[]> = {
  "seongnam": [
    {
      "href": "/region/gwangju-gyeonggi",
      "label": "경기 광주"
    }
  ],
  "hanam": [
    {
      "href": "/region/gwangju-gyeonggi",
      "label": "경기 광주"
    }
  ],
  "yongin": [
    {
      "href": "/region/gwangju-gyeonggi",
      "label": "경기 광주"
    }
  ]
};

/** Only existing parent pages, with cycle protection. */
function regionAncestors(region: NonNullable<ReturnType<typeof regionBySlug>>) {
  const result: NonNullable<ReturnType<typeof regionBySlug>>[] = [];
  const seen = new Set([region.slug]);
  let slug = region.parent;
  while (slug && !seen.has(slug)) {
    const item = regionBySlug(slug);
    if (!item) break;
    seen.add(slug);
    result.unshift(item);
    slug = item.parent;
  }
  return result;
}

export const dynamicParams = false;
export function generateStaticParams() { return REGIONS.map((r) => ({ region: r.slug })); }

const TONES = ['gold', 'blue', 'black', 'white', 'rose'];
const POS = ['18% 40%', '50% 50%', '82% 60%', '35% 70%', '68% 30%'];
/** 같은 사진이 이웃 페이지에서 겹치지 않게 slug 기준으로 사진, 자르는 위치를 고정 선택 */
const heroOf = (slug: string) => { const h = hash(slug); return { img: `/images/region/region-${TONES[h % 5]}.jpg`, pos: POS[(h >> 3) % 5] }; };

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }): Promise<Metadata> {
  const { region } = await params;
  const r = regionBySlug(region); if (!r) return {};
  return {
    title: regionTitle(r.name, r.slug),
    description: `${r.name}에서 롤렉스와 명품시계를 팔 때 궁금한 점, 요즘 중고 시세 흐름, 진행 순서를 정리했어요. 사진 2~3장이면 대략적인 시세를 바로 안내하고, 당일 현금 지급 또는 즉시 이체가 가능해요.`,
    alternates: { canonical: `/region/${r.slug}` },
  };
}


const MODEL_PARAS: ((b: ReactNode, m: ReactNode, n: string) => ReactNode)[] = [
  (b, m) => (<>
    <p className="body">시계 이야기는 브랜드별로 정리해 두었어요. {b} 페이지에서 브랜드가 걸어온 길과 인기 모델을 볼 수 있어요.</p>
    <p className="body">요즘 문의가 많은 모델은 {m} 같은 인기 모델이에요. 모델명을 몰라도 괜찮아요. 시계 앞면과 뒷면 사진이면 담당자가 모델부터 찾아드려요.</p>
  </>),
  (b, m) => (<>
    <p className="body">처음 시계를 팔아보시는 분들은 &quot;우리 시계가 어떤 모델인지도 잘 모르겠어요&quot;라고 하시는 경우가 많아요. 그럴 땐 {b} 브랜드 페이지에서 모델 사진을 먼저 둘러보셔도 좋아요.</p>
    <p className="body">최근에는 {m} 같은 모델 문의가 특히 많았어요. 같은 모델이라도 연식과 상태에 따라 안내 금액이 달라서, 사진으로 확인한 뒤에 말씀드려요.</p>
  </>),
  (b, m) => (<>
    <p className="body">아버지가 쓰시던 시계, 선물로 받은 시계, 서랍에 오래 두었던 시계처럼 사연도 모델도 다양해요. 어떤 시계든 {b} 같은 브랜드별 안내를 보시면 대략적인 분위기를 아실 수 있어요.</p>
    <p className="body">많이 찾는 모델로는 {m} 등이 있어요. 해당되지 않아도 문의는 얼마든지 가능해요.</p>
  </>),
  (b, m) => (<>
    <p className="body">브랜드마다 인기 있는 모델과 확인하는 포인트가 달라요. {b} 페이지에 모델별 이야기를 정리해 두었으니 궁금하신 브랜드부터 읽어보세요.</p>
    <p className="body">문의가 자주 오는 모델을 꼽으면 {m} 정도예요. 이름이 같아도 소재와 다이얼에 따라 서로 다른 모델이라서, 정확한 안내는 사진을 본 뒤에 드릴 수 있어요.</p>
  </>),
  (b, m) => (<>
    <p className="body">모델명과 레퍼런스 번호를 알고 있으면 안내가 빨라지긴 해요. 하지만 모르셔도 걱정하지 마세요. 사진만 있으면 저희가 찾아드려요. 브랜드별 정리는 {b} 페이지에서 확인하실 수 있어요.</p>
    <p className="body">예를 들어 {m} 같은 모델은 문의가 꾸준한 편이에요.</p>
  </>),
  (b, m) => (<>
    <p className="body">{b} 같은 브랜드는 모델 수가 많아서 처음엔 헷갈리기 쉬워요. 그래서 모델별로 이야기와 확인 포인트를 따로 적어두었어요.</p>
    <p className="body">요즘 자주 들어오는 문의는 {m} 같은 모델이에요. 내 시계가 목록에 없더라도 사진 한 장이면 어떤 모델인지부터 알려드려요.</p>
  </>),
  (b, m) => (<>
    <p className="body">시계를 팔기 전에 내 시계가 어떤 모델인지 알아두면 마음이 한결 편해져요. {b} 브랜드 페이지에서 모델 사진과 설명을 보실 수 있어요.</p>
    <p className="body">찾는 분이 많은 모델은 {m} 같은 모델이에요. 보증서와 박스 유무, 스크래치 같은 상태도 함께 알려주시면 더 구체적으로 안내해 드려요.</p>
  </>),
  (b, m) => (<>
    <p className="body">{b} 외에도 다른 브랜드 시계도 모두 문의할 수 있어요. 브랜드별 페이지에는 이야기와 인기 모델, 상태 확인 포인트를 정리해 두었어요.</p>
    <p className="body">최근 문의가 이어진 모델로는 {m} 등이 있어요. 한 모델이라도 구성에 따라 안내가 달라지니, 사진을 보내주시면 구체적으로 말씀드릴게요.</p>
  </>),
];

export default async function RegionPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const r = regionBySlug(region); if (!r) notFound();
  const n = r.name;
  const brandLinks = (<>
    <Link href="/brand/rolex" className="inl">롤렉스</Link>, <Link href="/brand/omega" className="inl">오메가</Link>, <Link href="/brand/patek" className="inl">파텍필립</Link>
  </>);
  const t = typeOf(r);
  const hero = heroOf(r.slug);
  const ancestors = regionAncestors(r);
  const parent = ancestors[ancestors.length - 1];
  const children = REGIONS.filter((x) => x.parent === r.slug);
  const near = r.near.map((s) => regionBySlug(s)).filter((x): x is NonNullable<typeof x> => !!x);
  const extraLinks = (EXTRA_LINKS[r.slug] ?? []).filter((x) => ![...ancestors, ...children, ...near].some((a) => x.href === `/region/${a.slug}`));
  const path = `/region/${r.slug}`;
  const market = marketOf(r.slug, 1);
  const popular = popularFor(r);
  const modelLinks = (<>{popular.map((p, i) => (<span key={p.slug}>{i > 0 && ', '}<Link href={`/brand/${p.brand}/${p.slug}`} className="inl">{p.label}</Link></span>))}</>);
  const faq = [
    { q: `${n}에서도 롤렉스 매입이 가능한가요?`, a: `네, 가능해요. ${n} 어디든 출장 매입 또는 택배 매입으로 진행하고, 사진 2~3장이면 대략적인 시세를 먼저 안내해 드려요.` },
    { q: `${n}에서 시계를 팔 때 필요한 서류가 있나요?`, a: '신분증만 있으면 됩니다. 보증서와 박스가 없어도 문의 가능해요.' },
    { q: `${n}에서 대금은 언제 받나요?`, a: '금액에 동의하시면 당일 현금 지급 또는 즉시 이체로 받으실 수 있어요.' },
    { q: '견적만 받아보고 안 팔아도 되나요?', a: '네, 괜찮아요. 사진 견적은 무료이고, 시세만 확인하고 가셔도 됩니다.' },
    { q: `${n}에서 스크래치가 있거나 멈춘 시계도 매입하나요?`, a: '네, 상태와 상관없이 일단 문의해 주세요. 잔기스, 폴리싱, 멈춤 등 상태를 확인하고 시세를 안내해 드려요.' },
  ];

  return (
    <>
      <JsonLd graph={[
        breadcrumbLd([{ name: '홈', path: '/' }, { name: '지역', path: '/region' }, ...ancestors.map((a) => ({ name: a.name, path: `/region/${a.slug}` })), { name: n, path }]),
        faqLd(faq),
      ]} />
      <SubHero img={hero.img} pos={hero.pos}
        crumbs={[{ name: '홈', href: '/' }, { name: '지역', href: '/region' }, ...ancestors.map((a) => ({ name: a.name, href: `/region/${a.slug}` })), { name: n }]}
        eyebrow={`${n} 시계 매입`} title={regionTitle(n, r.slug)} />
      <main className="white">
        <div className="wrap two">
          <article>
<Sections>
            <div className="sum">
              <small>핵심 요약</small>
              <p>{n}에서도 롤렉스와 명품시계 매입이 가능해요. 사진 2~3장이면 대략적인 시세를 바로 안내하고, 금액에 동의하시면 당일 현금 지급 또는 즉시 이체로 진행해요. 준비물은 신분증 하나예요.</p>
            </div>

            <h2>{n}에서 시계를 팔려는 분들, 이런 상황이 많아요</h2>
            <p className="body">{r.a}</p>
            <p className="body">{whoText(r, t)}</p>
            <p className="body">{r.b}</p>

            <h2 style={{ marginTop: 40 }}>팔기 전에 이런 점이 궁금하실 거예요</h2>
            <h3>보증서나 박스가 없어도 괜찮을까요?</h3>
            <p className="body">{pick(NOBOX, r.slug)}</p>
            <h3>지금 팔아야 할까요, 더 기다려야 할까요?</h3>
            <p className="body">{pick(WAIT_TEXT, r.slug, 1)}</p>
            <h3>{n}에서는 어떻게 만나서 진행하나요?</h3>
            <p className="body">{meetText(r, t)}</p>

            <h2 style={{ marginTop: 40 }}>요즘 중고 명품시계 시장, 이런 분위기예요</h2>
            {market.map((p) => <p key={p} className="body">{p}</p>)}
            {MODEL_PARAS[hash(r.slug) % MODEL_PARAS.length](brandLinks, modelLinks, n)}

            <h2 style={{ marginTop: 40 }}>시계를 정리하는 방법, 어떤 게 맞을까요?</h2>
            <SellMethods />

            <h2 style={{ marginTop: 40 }}>{n}에서는 전국 당일 출장 매입으로 진행해요</h2>
            <Dispatch />

            <h2 style={{ marginTop: 40 }}>{n} 매입, 이렇게 진행해요</h2>
            <div className="tl wtl">
              <div className="step"><em>1</em><div><b>사진 보내기</b><p>정면, 측면, 뒷면 중 2~3장만 카톡으로 보내주세요.</p></div></div>
              <div className="step"><em>2</em><div><b>대략적인 시세 안내</b><p>담당자가 모델과 상태를 확인하고 먼저 알려드려요.</p></div></div>
              <div className="step"><em>3</em><div><b>동의하면 진행</b><p>{n}{josa(n, '으로로')} 출장 또는 택배로 진행하고, 당일 지급해요.</p></div></div>
            </div>

            <h2 style={{ marginTop: 40 }}>이런 점이 좋아요</h2>
            <div className="row"><b>즉시 현금 지급, 즉시 이체</b><span>동의하시면 당일 지급</span></div>
            <div className="row"><b>준비물은 신분증만</b><span>다른 서류는 필요 없어요</span></div>
            <div className="row"><b>출장과 택배 모두 가능</b><span>전국 어디서든</span></div>
            <div className="row"><b>견적 무료</b><span>안 팔아도 괜찮아요</span></div>
            <div className="row"><b>상태가 달라도 문의 가능</b><span>스크래치, 멈춤, 구성품 없음</span></div>

            <div style={{ marginTop: 40 }}><Faq items={faq} title={`${n} 매입 자주 묻는 질문`} /></div>

            <h2 style={{ marginTop: 40 }}>브랜드별로 시세를 확인해 보세요</h2>
            <div className="chips" style={{ marginTop: 0 }}>
              {BRANDS.slice(0, 8).map((b, i) => <Link key={b.slug} href={`/brand/${b.slug}`} className={i === 0 ? 'on' : ''}>{b.name}</Link>)}
            </div>

            {(parent || children.length > 0 || near.length > 0 || extraLinks.length > 0) && (
              <>
                <h2 style={{ marginTop: 40 }}>가까운 지역도 함께 보세요</h2>
                <div className="chips" style={{ marginTop: 0 }}>
                  {parent && <Link href={`/region/${parent.slug}`} className="on">{parent.name}</Link>}
                  {children.map((c) => <Link key={c.slug} href={`/region/${c.slug}`}>{c.name}</Link>)}
                  {near.filter((x) => x.slug !== parent?.slug).map((x) => <Link key={x.slug} href={`/region/${x.slug}`}>{x.name}</Link>)}
                  {extraLinks.map((x) => <Link key={x.href} href={x.href}>{x.label}</Link>)}
                  <Link href="/region">전체 지역</Link>
                </div>
              </>
            )}
</Sections>
          </article>
          <QuoteBox title={`${n}에서 얼마 받을까?`} />
        </div>
      </main>
      <Footer />
      <FixedContact />
    </>
  );
}
