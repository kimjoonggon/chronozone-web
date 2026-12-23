import RelatedArticles from '@/components/RelatedArticles';
import type { Metadata } from 'next';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { FixedContact, ContactPair } from '@/components/ContactButtons';
import { Dispatch } from '@/components/SellMethods';
import { BRANDS } from '@/lib/brands';
import { pageMeta, webPageLd, breadcrumbLd, faqLd } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/estimate', '시계 무료 견적, 사진 2~3장이면 대략적인 시세를 알려드려요', '롤렉스와 명품시계 매입 견적은 무료예요. 카톡이나 전화로 문의하면 사진으로 1차 견적을 먼저 안내하고, 안 파셔도 괜찮아요. 금액이 맞으면 전국 어디든 일정을 조율해요.', '/images/list/list-estimate.jpg');

const faq = [
  { q: '견적은 정말 무료인가요?', a: '네, 무료예요. 견적만 받아보시고 안 파셔도 괜찮아요.' },
  { q: '다른 곳과 비교해 봐도 되나요?', a: '네, 비교해 보셔도 돼요. 안내받은 금액이 맞거나 다른 곳과 비교해 보신 뒤에 일정을 조율하시면 돼요.' },
  { q: '모델명을 몰라도 되나요?', a: '네, 몰라도 돼요. 사진을 보내주시면 모델을 확인해 드려요.' },
  { q: '보증서와 박스가 없어도 되나요?', a: '네, 없어도 문의 가능해요. 있다면 알려주세요.' },
  { q: '택배로 먼저 보내도 되나요?', a: '아니요, 먼저 보내지 마세요. 사진 견적을 받고 동의하신 경우에만 진행해요.' },
  { q: '필요한 서류가 있나요?', a: '신분증만 있으면 됩니다.' },
];

export default function EstimatePage() {
  return (
    <>
      <JsonLd graph={[webPageLd(metadata), breadcrumbLd([{ name: '홈', path: '/' }, { name: '무료 견적', path: '/estimate' }]), faqLd(faq)]} />
      <SubHero img="/images/list/list-estimate.jpg" crumbs={[{ name: '홈', href: '/' }, { name: '무료 견적' }]} eyebrow="무료 견적" title="사진 2~3장이면 대략적인 시세를 알려드려요" />
      <main className="white">
        <div className="wrap">
<Sections>
          <div className="sum"><small>핵심 요약</small><p>견적은 무료예요. 카톡이나 전화로 문의하고 사진 2~3장을 보내주시면 담당자가 1차 견적을 먼저 안내해요. 안내받은 금액이 맞거나 다른 곳과 비교해 보신 뒤에 일정을 조율하고, 안 파셔도 괜찮아요.</p></div>

          <div className="cta"><ContactPair kakaoLabel="카톡으로 견적 받기" telLabel="전화로 상담하기" /></div>

          <h2 style={{ marginTop: 40 }}>견적은 이렇게 받아요</h2>
          <div className="tl wtl">
            <div className="step"><em>1</em><div><b>문의하기</b><p>카톡이나 전화로 편하게 문의해 주세요.</p></div></div>
            <div className="step"><em>2</em><div><b>1차 견적 받기</b><p>정면, 측면, 뒷면 사진 2~3장을 보내주시면 담당자가 대략적인 시세를 먼저 안내해요.</p></div></div>
            <div className="step"><em>3</em><div><b>일정 조율하기</b><p>금액이 맞거나 다른 곳과 비교해 보신 뒤, 방문이나 출장 일정을 조율해요.</p></div></div>
          </div>

          <h2 style={{ marginTop: 40 }}>문의하실 때 알려주시면 좋아요</h2>
          <p className="body">꼭 다 알려주셔야 하는 건 아니에요. 아는 만큼만 말씀해 주세요.</p>
          <ul className="bl">
            <li>브랜드와 모델 이름, 레퍼런스 번호를 안다면 함께 알려주세요.</li>
            <li>보증서, 박스 같은 구성품이 있는지 알려주세요. 없어도 괜찮아요.</li>
            <li>스크래치, 멈춤, 폴리싱 이력 등 기억나는 상태를 말씀해 주세요.</li>
            <li>계신 지역을 알려주시면 출장이나 택배 중 편한 방법을 안내해 드려요.</li>
          </ul>

          <h2 style={{ marginTop: 40 }}>안 팔아도 괜찮아요</h2>
          <p className="body">견적을 받았다고 꼭 파셔야 하는 건 아니에요. 금액이 마음에 안 들면 진행하지 않으셔도 되고, 시간이 필요하면 충분히 생각하셔도 돼요. 팔지 말지 고민 중이라면 지금 시세만 확인해 두는 것도 좋은 방법이에요.</p>

          <h2 style={{ marginTop: 40 }}>무료 견적을 비교할 때 확인할 조건</h2>
          <p className="body">견적을 비교할 때는 모델 번호, 구성품, 상태와 예상 금액을 기록해 주세요. 광고의 판매 희망 가격과 실제 매입 금액은 다를 수 있으며, 사진으로 안내한 금액은 실물 확인 후 달라질 수 있어요.</p>

          <h2 style={{ marginTop: 40 }}>전국 당일 출장 매입으로 진행해요</h2>
          <Dispatch />
          <p className="body">지역별 안내는 <Link href="/region" className="inl">전국 지역 매입 페이지</Link>에서, 매입 절차가 궁금하다면 <Link href="/guide/process" className="inl">매입 절차 가이드</Link>에서 확인할 수 있어요.</p>

          <div style={{ marginTop: 40 }}><Faq items={faq} title="무료 견적 자주 묻는 질문" /></div>

          <h2 style={{ marginTop: 40 }}>브랜드별로 확인해 보세요</h2>
          <div className="chips" style={{ marginTop: 0 }}>
            {BRANDS.slice(0, 8).map((b, i) => <Link key={b.slug} href={`/brand/${b.slug}`} className={i === 0 ? 'on' : ''}>{b.name}</Link>)}
          </div>
</Sections>
        </div>
      <RelatedArticles path={'/estimate'}/></main>
      <Footer />
      <FixedContact />
    </>
  );
}
