import type { Metadata } from 'next';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import JsonLd from '@/components/JsonLd';
import { FixedContact } from '@/components/ContactButtons';
import { GUIDES } from '@/lib/guides';
import { breadcrumbLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: '시계 팔기 전에 읽어보세요, 매입 가이드 모음',
  description: '개인거래와 매입업체 비교, 지금 팔지 기다릴지, 매입 절차, 택배 매입, 정품 확인까지 시계를 팔기 전에 궁금한 점을 정리했어요.',
  alternates: { canonical: '/guide' },
};

export default function GuideIndex() {
  return (
    <>
      <JsonLd graph={[breadcrumbLd([{ name: '홈', path: '/' }, { name: '가이드', path: '/guide' }])]} />
      <SubHero img="/images/list/list-guide.jpg" crumbs={[{ name: '홈', href: '/' }, { name: '가이드' }]} eyebrow="매입 가이드" title="시계 팔기 전에 궁금한 점" />
      <main className="white">
        <div className="wrap">
<Sections>
          <h2>처음 파는 거라 막막하신가요?</h2>
          <p className="body">시세, 절차, 방법 비교, 정품 확인까지 시계를 팔기 전에 많이 궁금해하시는 점을 모았어요. 궁금한 글부터 읽어보세요.</p>
          <div className="cbd">
            {GUIDES.map((g, i) => (
              <Link key={g.slug} href={`/guide/${g.slug}`} className="cb g">
                <em>{String(i + 1).padStart(2, '0')} · {g.cat}</em>
                <b>{g.title}</b>
                <small>{g.lead}</small>
                <span>읽어보기 ›</span>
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
