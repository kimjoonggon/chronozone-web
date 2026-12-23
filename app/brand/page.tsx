import RelatedArticles from '@/components/RelatedArticles';
import SiteImage from '@/components/SiteImage';
import type { Metadata } from 'next';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import { FixedContact } from '@/components/ContactButtons';
import JsonLd from '@/components/JsonLd';
import { BRANDS } from '@/lib/brands';
import { pageMeta, webPageLd, breadcrumbLd } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/brand', '명품시계 브랜드별 매입 시세, 우리 시계는 얼마일까?', '롤렉스, 오메가, 까르띠에, 파텍필립, 오데마 피게, IWC 등 브랜드별 시계 매입 시세를 사진 2~3장으로 안내해요. 즉시 현금 지급, 전국 당일 매입.', '/images/list/list-brand.jpg');

export default function BrandIndex() {
  return (
    <>
      <JsonLd graph={[webPageLd(metadata, 'CollectionPage'), breadcrumbLd([{ name: '홈', path: '/' }, { name: '브랜드', path: '/brand' }])]} />
      <SubHero img="/images/list/list-brand.jpg" crumbs={[{ name: '홈', href: '/' }, { name: '브랜드' }]} eyebrow="브랜드별 매입" title="어떤 브랜드든 시세를 안내해요" />
      <main className="white">
        <div className="wrap">
<Sections>
          <p className="body">같은 브랜드라도 레퍼런스·소재·기능·다이얼이 다르면 매입 조건이 달라져요. 아래 브랜드에서 모델별 확인 포인트를 확인하고 정확한 번호와 상태가 같은 시계를 비교하세요. 번호를 모르시면 시계 사진으로 먼저 문의할 수 있어요.</p>
          <div className="blg">
            {BRANDS.map((b) => (
              <Link key={b.slug} href={`/brand/${b.slug}`} aria-label={`${b.name} 시세 보기`} style={{ ['--bg' as string]: `url(/images/brand/card/${b.slug}.jpg)`, ['--bp' as string]: 'center' }}>
                <SiteImage src={`/logos/mark/${b.slug}.png`} alt={b.name} loading="lazy" />
                <span>시세 보기 ›</span>
              </Link>
            ))}
          </div>
</Sections>
        </div>
      <RelatedArticles path={'/brand'}/></main>
      <Footer />
      <FixedContact kakaoLabel="카톡 문의" telLabel="전화 문의" />
    </>
  );
}
