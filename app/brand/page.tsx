import type { Metadata } from 'next';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import { FixedContact } from '@/components/ContactButtons';
import JsonLd from '@/components/JsonLd';
import { BRANDS } from '@/lib/brands';
import { modelsOf } from '@/lib/models';
import { breadcrumbLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: '명품시계 브랜드별 매입 시세, 우리 시계는 얼마일까?',
  description: '롤렉스, 오메가, 까르띠에, 파텍필립, 오데마 피게, IWC 등 브랜드별 시계 매입 시세를 사진 2~3장으로 안내해요. 즉시 현금 지급, 전국 당일 매입.',
  alternates: { canonical: '/brand' },
};

export default function BrandIndex() {
  return (
    <>
      <JsonLd graph={[breadcrumbLd([{ name: '홈', path: '/' }, { name: '브랜드', path: '/brand' }])]} />
      <SubHero img="/images/list/list-brand.jpg" crumbs={[{ name: '홈', href: '/' }, { name: '브랜드' }]} eyebrow="브랜드별 매입" title="어떤 브랜드든 시세를 안내해요" />
      <main className="white">
        <div className="wrap">
          <p className="body">브랜드와 모델, 레퍼런스 번호를 알면 더 빨라요. 모르셔도 사진 2~3장이면 확인해 드려요.</p>
          {BRANDS.map((b) => {
            const n = modelsOf(b.slug).length;
            return (
              <Link key={b.slug} href={`/brand/${b.slug}`} className="row">
                <img className="rlogo" src={`/logos/${b.slug}.png`} alt="" height={22} loading="lazy" />
                <b>{b.name}</b>
                <span>{n > 0 ? `모델 ${n}개` : '시세 문의'}<i>›</i></span>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer />
      <FixedContact kakaoLabel="카톡 문의" telLabel="전화 문의" />
    </>
  );
}
