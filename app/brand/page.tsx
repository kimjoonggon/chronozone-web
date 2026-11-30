import type { Metadata } from 'next';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import { FixedContact } from '@/components/ContactButtons';
import JsonLd from '@/components/JsonLd';
import { BRANDS } from '@/lib/brands';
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
<Sections>
          <p className="body">브랜드와 모델, 레퍼런스 번호를 알면 더 빨라요. 모르셔도 사진 2~3장이면 확인해 드려요.</p>
          <div className="blg">
            {BRANDS.map((b) => (
              <Link key={b.slug} href={`/brand/${b.slug}`} aria-label={`${b.name} 시세 보기`} style={{ ['--bg' as string]: `url(/images/brand/card/${b.slug}.jpg)`, ['--bp' as string]: 'center' }}>
                <img src={`/logos/mark/${b.slug}.png`} alt={b.name} loading="lazy" />
                <span>시세 보기 ›</span>
              </Link>
            ))}
          </div>
</Sections>
        </div>
      </main>
      <Footer />
      <FixedContact kakaoLabel="카톡 문의" telLabel="전화 문의" />
    </>
  );
}
