import RelatedArticles from '@/components/RelatedArticles';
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
import { REGIONS, regionBySlug } from '@/lib/regions';
import { BRANDS } from '@/lib/brands';
import { pageMeta, webPageLd, breadcrumbLd, faqLd } from '@/lib/seo';
import { regionTitle } from '@/lib/titles';
import { popularFor, NOBOX, pick, hash, josa } from '@/lib/regionContent';
import { REGION_DECISION } from '@/lib/contentDecision';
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
  return pageMeta(`/region/${r.slug}`, regionTitle(r.name, r.slug), `${r.name}에서 롤렉스와 명품시계를 팔 때 궁금한 점, 지역별 상담 위치와 매입 견적 비교, 진행 순서를 정리했어요. 사진 2~3장이면 대략적인 시세를 바로 안내하고, 당일 현금 지급 또는 즉시 이체가 가능해요.`, heroOf(r.slug).img);
}


export default async function RegionPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const r = regionBySlug(region); if (!r) notFound();
  const n = r.name;
  const brandLinks = (<>
    <Link href="/brand/rolex" className="inl">롤렉스</Link>, <Link href="/brand/omega" className="inl">오메가</Link>, <Link href="/brand/patek" className="inl">파텍필립</Link>
  </>);
  const hero = heroOf(r.slug);
  const ancestors = regionAncestors(r);
  const parent = ancestors[ancestors.length - 1];
  const children = REGIONS.filter((x) => x.parent === r.slug);
  const near = r.near.map((s) => regionBySlug(s)).filter((x): x is NonNullable<typeof x> => !!x);
  const extraLinks = (EXTRA_LINKS[r.slug] ?? []).filter((x) => ![...ancestors, ...children, ...near].some((a) => x.href === `/region/${a.slug}`));
  const path = `/region/${r.slug}`;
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
      <JsonLd graph={[webPageLd(await generateMetadata({ params })), 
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

            <h2>{n} 명품시계 출장 매입 문의 전 확인할 점</h2>
            <p className="body">{REGION_DECISION[r.slug]}</p>
            <p className="body">이 페이지는 지역별 출장·택배 상담 안내예요. 특정 지역에 별도 매장이 있다는 뜻은 아니며, 실제 방문 일정과 위치는 상담에서 확인해 주세요.</p>

            <h2 style={{ marginTop: 40 }}>팔기 전에 이런 점이 궁금하실 거예요</h2>
            <h3>보증서나 박스가 없어도 괜찮을까요?</h3>
            <p className="body">{pick(NOBOX, r.slug)}</p>
            <h3>지금 팔아야 할까요, 더 기다려야 할까요?</h3>
            <p className="body">판매 시점은 필요한 자금 일정과 현재 받을 수 있는 견적, 계속 보유할 이유를 함께 고려해 판단하세요.</p>
            <h3>{n}에서는 어떻게 만나서 진행하나요?</h3>
            <p className="body">사진 견적을 받은 뒤 실제 장소와 시간, 감정 및 지급 방식을 공식 카카오톡이나 전화에서 협의하세요. 먼저 시계를 보내거나 이동하실 필요는 없어요.</p>

            <h2 style={{ marginTop: 40 }}>{n}에서 시계 시세와 매입 견적 비교하기</h2>
            <p className="body">지역명 자체보다는 모델·레퍼런스·상태·구성품에 따라 시계 평가 조건이 달라져요. {brandLinks} 등 브랜드별 안내에서 어떤 정보를 준비할지 먼저 확인해 보세요.</p>
            <p className="body">모델 안내 예시는 {modelLinks}예요. 내 시계와 같은 번호인지 확인하고 견적을 비교해 주세요.</p>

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
      <RelatedArticles path={'/region/'+region}/></main>
      <Footer />
      <FixedContact />
    </>
  );
}
