import type { Metadata } from 'next';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import RegionTabs from '@/components/RegionTabs';
import JsonLd from '@/components/JsonLd';
import { FixedContact } from '@/components/ContactButtons';
import { REGIONS } from '@/lib/regions';
import { breadcrumbLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: '지역별 롤렉스 명품시계 매입, 우리 동네에서도 되나요?',
  description: '서울, 경기, 인천, 광역시 등 전국 어디서든 롤렉스, 명품시계 매입이 가능해요. 출장 또는 택배로 진행하고 사진 2~3장이면 대략적인 시세를 바로 안내해요.',
  alternates: { canonical: '/region' },
};

export default function RegionIndex() {
  return (
    <>
      <JsonLd graph={[breadcrumbLd([{ name: '홈', path: '/' }, { name: '지역', path: '/region' }])]} />
      <SubHero img="/images/list/list-region.jpg" crumbs={[{ name: '홈', href: '/' }, { name: '지역' }]} eyebrow="지역별 매입" title="어디서든 당일 매입해요" />
      <main className="white">
        <div className="wrap">
          <h2>우리 동네에서도 되나요?</h2>
          <p className="body">네, 전국 어디든 가능해요. 가까운 곳은 직접 찾아가는 <b>출장 매입</b>, 멀다면 <b>택배 매입</b>으로 진행해요. 어느 쪽이든 사진 2~3장으로 먼저 시세를 안내해 드리고, 동의하시면 당일 지급해요.</p>
          <RegionTabs />
          <noscript>
            <ul>{REGIONS.map((r) => <li key={r.slug}><a href={`/region/${r.slug}`}>{r.name}</a></li>)}</ul>
          </noscript>
        </div>
      </main>
      <Footer />
      <FixedContact kakaoLabel="카톡 문의" telLabel="전화 문의" />
    </>
  );
}
