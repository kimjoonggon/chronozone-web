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
import { SellMethods, Dispatch } from '@/components/SellMethods';
import { FixedContact } from '@/components/ContactButtons';
import { CONDITIONS, conditionBySlug } from '@/lib/conditions';
import { BRANDS } from '@/lib/brands';
import { CONDITION_DECISION } from '@/lib/contentDecision';
import { pageMeta, webPageLd, breadcrumbLd, faqLd } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() { return CONDITIONS.map((c) => ({ condition: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ condition: string }> }): Promise<Metadata> {
  const { condition } = await params;
  const c = conditionBySlug(condition); if (!c) return {};
  return pageMeta(`/condition/${c.slug}`, c.title, `${c.name}도 매입 문의가 가능해요. 상태별 확인 방법과 사진 준비, 매입 견적을 비교할 때 필요한 기준을 정리했어요. 즉시 현금 지급, 전국 당일 출장 매입.`, '/images/list/list-condition.jpg');
}

export default async function ConditionPage({ params }: { params: Promise<{ condition: string }> }) {
  const { condition } = await params;
  const c = conditionBySlug(condition); if (!c) notFound();
  const decision = CONDITION_DECISION[c.slug];
  const faq = [
    ...c.qa,
    { q: '출장 매입도 되나요?', a: '네, 전국 출장 매입이 가능해요. 시간이 맞지 않으면 택배 매입으로도 진행할 수 있어요.' },
    { q: '필요한 서류가 있나요?', a: '신분증만 있으면 됩니다.' },
  ];
  const path = `/condition/${c.slug}`;
  return (
    <>
      <JsonLd graph={[webPageLd(await generateMetadata({ params })), breadcrumbLd([{ name: '홈', path: '/' }, { name: '상태별', path: '/condition' }, { name: c.name, path }]), faqLd(faq)]} />
      <SubHero img="/images/list/list-condition.jpg" pos={c.pos} crumbs={[{ name: '홈', href: '/' }, { name: '상태별', href: '/condition' }, { name: c.name }]} eyebrow={c.name} title={c.title} />
      <main className="white">
        <div className="wrap two">
          <article>
<Sections>
            <div className="sum"><small>핵심 요약</small><p>{c.name}도 매입 문의가 가능해요. 있는 그대로의 상태를 알려주시면 대략적인 시세를 먼저 안내하고, 동의하시면 당일 현금 지급 또는 즉시 이체로 진행해요. 전국 출장 매입이 가능하고 준비물은 신분증 하나예요.</p></div>

            <h2>이런 고민, 많이 하세요</h2>
            {c.situation.map((t) => <p key={t} className="body">{t}</p>)}

            <h2 style={{ marginTop: 40 }}>{c.name}, 이렇게 생각해 보세요</h2>
            {c.explain.map((t) => <p key={t} className="body">{t}</p>)}

            <h2 style={{ marginTop: 40 }}>팔기 전에 이런 점이 궁금하실 거예요</h2>
            {c.qa.map((x) => (
              <div key={x.q}><h3>{x.q}</h3><p className="body">{x.a}</p></div>
            ))}

            <h2 style={{ marginTop: 40 }}>{decision[0]}</h2>
            <p className="body">{decision[1]}</p>

            <h2 style={{ marginTop: 40 }}>시계를 정리하는 방법, 어떤 게 맞을까요?</h2>
            <SellMethods />

            <h2 style={{ marginTop: 40 }}>전국 당일 출장 매입으로 진행해요</h2>
            <Dispatch />
            <p className="body">지역별 안내는 <Link href="/region" className="inl">전국 지역 매입 페이지</Link>에서 확인할 수 있어요.</p>

            <div style={{ marginTop: 40 }}><Faq items={faq} title={`${c.name} 매입 자주 묻는 질문`} /></div>

            <h2 style={{ marginTop: 40 }}>이런 모델도 많이 문의하세요</h2>
            <div className="chips" style={{ marginTop: 0 }}>
              {c.models.map((m) => <Link key={m.slug} href={`/brand/${m.brand}/${m.slug}`}>{m.label}</Link>)}
            </div>

            <h2 style={{ marginTop: 40 }}>다른 상태도 확인해 보세요</h2>
            <div className="chips" style={{ marginTop: 0 }}>
              {c.related.map((s) => { const r = conditionBySlug(s)!; return <Link key={s} href={`/condition/${s}`}>{r.name}</Link>; })}
              <Link href="/condition">전체 보기</Link>
            </div>

            <h2 style={{ marginTop: 40 }}>브랜드별로 확인해 보세요</h2>
            <div className="chips" style={{ marginTop: 0 }}>
              {BRANDS.slice(0, 8).map((b, i) => <Link key={b.slug} href={`/brand/${b.slug}`} className={i === 0 ? 'on' : ''}>{b.name}</Link>)}
            </div>
</Sections>
          </article>
          <QuoteBox title="내 시계, 얼마 받을까?" />
        </div>
      <RelatedArticles path={'/condition/'+condition}/></main>
      <Footer />
      <FixedContact />
    </>
  );
}
