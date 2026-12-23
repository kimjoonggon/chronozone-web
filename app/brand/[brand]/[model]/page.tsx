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
import { brandBySlug } from '@/lib/brands';
import { MODELS, modelBy, modelsOf, modelTitle } from '@/lib/models';
import { pageMeta, webPageLd, breadcrumbLd, faqLd } from '@/lib/seo';
import { SellMethods, Dispatch } from '@/components/SellMethods';
import { MODEL_STORIES } from '@/lib/modelStories';
import { BRAND_STORIES } from '@/lib/brandStories';
import { MODEL_DECISION } from '@/lib/contentDecision';
import { josa } from '@/lib/regionContent';
import { modelTitleSeo } from '@/lib/titles';

/** 모델 전용 분위기 사진이 있으면 브랜드 사진 대신 사용 */
const HERO: Record<string, { img: string; pos?: string }> = {
  'submariner-126613lb': { img: '/images/hero/sub-126613lb.jpg', pos: '72% center' },
  'submariner-126613ln': { img: '/images/hero/sub-126613ln.jpg' },
  'gmt-master-ii-126710blnr': { img: '/images/brand/model-rolex-gmt.jpg' },
  'datejust-126233': { img: '/images/brand/model-rolex-daydate.jpg' },
  'datejust-178384': { img: '/images/brand/model-rolex-daydate.jpg' },
  'daytona-126508': { img: '/images/hero/daytona.jpg' },
  'sky-dweller-326238': { img: '/images/hero/skydweller.jpg' },
  'yacht-master-226627': { img: '/images/hero/ym-226627.jpg' },
  'yacht-master-226658': { img: '/images/hero/ym-226658.jpg', pos: '55% center' },
};

const MODEL_FAMILY: Record<string, string> = {
  "submariner-126613lb": "submariner",
  "submariner-126613ln": "submariner",
  "gmt-master-ii-126710blnr": "gmt-master",
  "datejust-126233": "datejust",
  "datejust-178384": "datejust",
  "daytona-126508": "daytona",
  "sky-dweller-326238": "sky-dweller",
  "yacht-master-226627": "yacht-master",
  "yacht-master-226658": "yacht-master",
  "seamaster-diver-300m-212-30-41-20-01-003": "seamaster",
  "speedmaster-57-332-10-41-51-01-001": "speedmaster",
  "speedmaster-moonwatch-snoopy": "speedmaster",
  "santos-w2sa0009": "santos",
  "santos-w2sa0030": "santos",
  "santos-dumont-w2sa0034": "santos",
  "tank-francaise-w51004q4": "tank",
  "santos-wssa0018": "santos",
  "santos-wssa0039": "santos",
  "tank-must-wsta0136": "tank",
  "nautilus-5711-1r": "nautilus",
  "nautilus-5811-1g": "nautilus",
  "nautilus-chronograph-5980-1r": "nautilus",
  "overseas-4500v": "overseas",
  "portugieser-chronograph-iw371624": "portugieser",
  "portugieser-42-iw501705": "portugieser",
  "portofino-iw356523": "portofino",
  "el-primero-03-3300-3600": "el-primero",
  "classic-fusion-aerofusion-525-ox-0180-lr": "classic-fusion",
  "j12-h0682": "j12",
  "laureato-panda": "laureato"
};

export const dynamicParams = false;
export function generateStaticParams() { return MODELS.map((m) => ({ brand: m.brand, model: m.slug })); }

/** 모델마다 서로 다른 각도의 사진 2장만 보여줘요 (비슷한 각도 중복 방지) */
const PHOTO_PICK: Record<string, number[]> = {
  'santos-dumont-w2sa0034': [2, 3], 'santos-w2sa0009': [1, 3], 'santos-w2sa0030': [1, 2], 'santos-wssa0018': [1, 3], 'santos-wssa0039': [1, 3],
  'tank-francaise-w51004q4': [2, 3], 'tank-must-wsta0136': [2, 3], 'j12-h0682': [2, 1], 'laureato-panda': [1, 3],
  'classic-fusion-aerofusion-525-ox-0180-lr': [1, 3], 'portofino-iw356523': [2, 3], 'portugieser-42-iw501705': [2, 1], 'portugieser-chronograph-iw371624': [2, 3],
  'seamaster-diver-300m-212-30-41-20-01-003': [1, 2], 'speedmaster-57-332-10-41-51-01-001': [2, 1], 'speedmaster-moonwatch-snoopy': [1, 2],
  'nautilus-5711-1r': [1, 2], 'nautilus-5811-1g': [1, 2], 'nautilus-chronograph-5980-1r': [3, 2],
  'datejust-126233': [1, 3], 'datejust-178384': [1, 3], 'daytona-126508': [1, 3], 'gmt-master-ii-126710blnr': [1, 2], 'sky-dweller-326238': [1, 2],
  'submariner-126613lb': [2, 3], 'submariner-126613ln': [2, 3], 'yacht-master-226627': [2, 3], 'yacht-master-226658': [1, 2],
  'overseas-4500v': [1, 3], 'el-primero-03-3300-3600': [1, 3],
};

export async function generateMetadata({ params }: { params: Promise<{ brand: string; model: string }> }): Promise<Metadata> {
  const { brand, model } = await params;
  const b = brandBySlug(brand); const m = modelBy(brand, model); if (!b || !m) return {};
  const t = `${b.name} ${modelTitle(m)}`;
  return pageMeta(`/brand/${b.slug}/${m.slug}`, modelTitleSeo(t, m.slug), `${t}${m.nick ? `(${m.nick})` : ''} 매입 시세를 사진 2~3장으로 바로 안내해요. 즉시 현금 지급, 보증서와 박스 없어도 문의 가능.`, `/images/models/${b.slug}/${m.slug}/1.jpg`);
}

export default async function ModelPage({ params }: { params: Promise<{ brand: string; model: string }> }) {
  const { brand, model } = await params;
  const b = brandBySlug(brand); const m = modelBy(brand, model); if (!b || !m) notFound();
  const t = `${b.name} ${modelTitle(m)}`;
  const path = `/brand/${b.slug}/${m.slug}`;
  const siblings = modelsOf(b.slug).filter((x) => x.slug !== m.slug);
  const sameFamily = siblings.filter((x) => MODEL_FAMILY[x.slug] === MODEL_FAMILY[m.slug] && MODEL_FAMILY[m.slug]);
  const others = [...sameFamily, ...siblings.slice(0, 6).filter((x) => !sameFamily.some((y) => y.slug === x.slug))];
  const st = MODEL_STORIES[m.slug];
  const bs = BRAND_STORIES[b.slug];
  const decision = MODEL_DECISION[m.slug];
  const faq = [
    { q: `${t}, 매입 가능한가요?`, a: '네, 가능해요. 보증서와 박스가 없어도, 스크래치가 있어도 일단 문의해 주세요. 사진 2~3장이면 대략적인 시세를 먼저 안내해 드려요.' },
    { q: `${m.name}${josa(m.name, '은는')} 구성품이 없어도 되나요?`, a: '네, 시계만 있어도 매입해요. 구성품이 있으면 정품 확인이 수월해서 더 좋지만, 없다고 해서 안 되는 건 아니에요.' },
    { q: '출장 매입도 되나요?', a: '네, 전국 출장 매입이 가능해요. 시간이 맞지 않으면 택배 매입으로도 진행할 수 있어요.' },
    { q: '필요한 서류가 있나요?', a: '신분증만 있으면 됩니다.' },
  ];
  return (
    <>
      <JsonLd graph={[webPageLd(await generateMetadata({ params })), breadcrumbLd([{ name: '홈', path: '/' }, { name: '브랜드', path: '/brand' }, { name: b.name, path: `/brand/${b.slug}` }, { name: modelTitle(m), path }]), faqLd(faq)]} />
      <SubHero img={HERO[m.slug]?.img ?? b.hero} pos={HERO[m.slug]?.pos ?? b.pos} crumbs={[{ name: '홈', href: '/' }, { name: '브랜드', href: '/brand' }, { name: b.name, href: `/brand/${b.slug}` }, { name: modelTitle(m) }]} eyebrow={m.nick ? `${b.name} ${m.nick}` : `${b.name} 매입 시세`} title={modelTitle(m)} />
      <main className="white">
        <div className="wrap two">
          <article>
<Sections>
            <div className="sum"><small>핵심 요약</small><p>{t}{m.nick ? `(${m.nick})` : ''}도 매입 가능해요. 모델명이 보이게 사진 2~3장만 보내주시면 대략적인 시세를 바로 안내하고, 동의하시면 당일 현금 지급 또는 즉시 이체로 진행해요. 전국 출장 매입이 가능해요.</p></div>

            <h2>{t} 매입 시 먼저 확인할 점</h2>
            <p className="body">{decision[0]}</p>

            <h2 style={{ marginTop: 40 }}>{m.name}, 이런 시계예요</h2>
            {m.intro.map((x) => <p key={x} className="body">{x}</p>)}
            {st && <p className="body">{st.story}</p>}
            {m.specs.map(([k, v]) => <div key={k} className="row"><b>{k}</b><span>{v}</span></div>)}
            <div className="gal" style={{ marginTop: 28 }}>
              {(PHOTO_PICK[m.slug] ?? [1, 2]).map((n) => <SiteImage key={n} src={`/images/models/${b.slug}/${m.slug}/${n}.jpg`} alt={`${t} 실물 사진 ${n}`} width={600} height={750} sizes="(min-width: 900px) 420px, 46vw" loading="lazy" />)}
            </div>

            {st && (
              <>
                <h2 style={{ marginTop: 40 }}>{m.name}, 다른 모델과 비교하면</h2>
                <p className="body">{st.vs}</p>
                {st.links && (
                  <div className="chips" style={{ marginTop: 0 }}>
                    {st.links.map((l) => <Link key={l.slug} href={`/brand/${l.brand}/${l.slug}`}>{l.label} 보기</Link>)}
                  </div>
                )}
              </>
            )}

            <h2 style={{ marginTop: 40 }}>{b.name}{josa(b.name, '은는')} 이런 브랜드예요</h2>
            <p className="body">{bs.story[0]}</p>
            <p className="body"><Link href={`/brand/${b.slug}`} className="inl">{b.name} 브랜드 이야기와 인기 모델 더 보기</Link></p>

            <h2 style={{ marginTop: 40 }}>{m.name} 중고 시세와 실제 매입 견적 비교</h2>
            <p className="body">{decision[1]}</p>
            <p className="body">온라인 판매 희망 가격과 실제 매입 견적은 같지 않을 수 있어요. <Link href="/guide/estimate-vs-final" className="inl">예상 견적과 최종 금액의 차이</Link>를 확인하고 같은 조건으로 비교해 보세요.</p>

            <h2 style={{ marginTop: 40 }}>시계를 정리하는 방법, 어떤 게 맞을까요?</h2>
            <SellMethods />

            <h2 style={{ marginTop: 40 }}>전국 당일 출장 매입으로 진행해요</h2>
            <Dispatch />
            <p className="body">지역별 안내는 <Link href="/region" className="inl">전국 지역 매입 페이지</Link>에서 확인할 수 있어요.</p>

            <div style={{ marginTop: 40 }}><Faq items={faq} /></div>
            {others.length > 0 && (
              <>
                <h2 style={{ marginTop: 40 }}>{b.name} 다른 모델</h2>
                <div className="chips" style={{ marginTop: 0 }}>
                  {others.map((x) => <Link key={x.slug} href={`/brand/${b.slug}/${x.slug}`}>{x.name}{x.ref ? ' ' + x.ref : ''}</Link>)}
                </div>
              </>
            )}
</Sections>
          </article>
          <QuoteBox title={`이 ${m.name}, 얼마 받을까?`} />
        </div>
      <RelatedArticles path={'/brand/'+brand+'/'+model}/></main>
      <Footer />
      <FixedContact />
    </>
  );
}
