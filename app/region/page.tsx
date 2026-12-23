import RelatedArticles from '@/components/RelatedArticles';
import type { Metadata } from 'next';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import RegionTabs from '@/components/RegionTabs';
import JsonLd from '@/components/JsonLd';
import { FixedContact, ContactPair } from '@/components/ContactButtons';
import Faq from '@/components/Faq';
import { REGIONS } from '@/lib/regions';
import { pageMeta, webPageLd, breadcrumbLd, faqLd } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata: Metadata = pageMeta('/region', '지역별 롤렉스 명품시계 매입, 우리 동네에서도 되나요?', '서울, 경기, 인천, 광역시 등 전국 어디서든 롤렉스, 명품시계 매입이 가능해요. 출장 또는 택배로 진행하고 사진 2~3장이면 대략적인 시세를 바로 안내해요.', '/images/list/list-region.jpg');

const FAQ = [
  { q: '우리 동네가 목록에 없는데 되나요?', a: '네, 가능해요. 목록은 계속 추가하고 있고, 목록에 없는 지역도 전국 출장 또는 택배로 진행할 수 있어요. 계신 지역을 말씀해 주세요.' },
  { q: '야간이나 주말에도 출장이 되나요?', a: '네, 방문 출장은 야간과 주말에도 가능해요. 시간과 장소는 담당 감정사와 조율해서 정해요.' },
  { q: '사진 견적은 얼마나 걸리나요?', a: '사진을 보내주시면 대략 10~30분 이내에 안내받으실 수 있어요. 문의가 몰리는 시간에는 조금 더 걸릴 수 있어요.' },
  { q: '택배로 보내도 안전한가요?', a: '택배는 반드시 담당자와 사전 협의한 뒤에 보내셔야 해요. 먼저 사진 견적과 일정을 맞추고, 안전하게 포장해서 보내주세요. 협의 없이 보내시면 분실 위험이 있어서 진행하기 어려워요.' },
  { q: '매장에 직접 가도 되나요?', a: '네, 매장 방문도 가능해요. 예약제로 운영하고 있어서 먼저 연락 주시면 방문 시간을 조율해 드려요.' },
  { q: '어떤 시계는 매입이 안 되나요?', a: '도난품, 분실품, 장물, 가품은 매입하지 않아요. 출처가 불분명한 시계는 거래가 어려워요.' },
];

export default function RegionIndex() {
  return (
    <>
      <JsonLd graph={[webPageLd(metadata, 'CollectionPage'), breadcrumbLd([{ name: '홈', path: '/' }, { name: '지역', path: '/region' }]), faqLd(FAQ)]} />
      <SubHero img="/images/list/list-region.jpg" crumbs={[{ name: '홈', href: '/' }, { name: '지역' }]} eyebrow="지역별 매입" title="어디서든 당일 매입해요" />
      <main className="white">
        <div className="wrap">
<Sections>
          <h2>우리 동네에서도 되나요?</h2>
          <p className="body ds"><span>네, 전국 어디든 가능해요. 가까운 곳은 직접 찾아가는 <b>출장 매입</b>, 멀다면 <b>택배 매입</b>으로 진행해요.</span><span>먼저 사진 2~3장으로 예상 견적을 확인하고 실제 위치와 희망 시간, 출장 또는 택배 방법을 협의하세요. 지역 목록은 상담 안내이며 개별 매장 주소 목록이 아니에요. 목록에 없는 지역의 경우에도 일정 가능 여부를 문의할 수 있어요.</span></p>
          <RegionTabs />
          <noscript>
            <ul>{REGIONS.map((r) => <li key={r.slug}><a href={`/region/${r.slug}`}>{r.name}</a></li>)}</ul>
          </noscript>

          <h2 style={{ marginTop: 56 }}>매입은 이렇게 진행해요</h2>
          <p className="body">상황에 맞는 방법을 고르실 수 있어요. 어떤 방법이든 사진 견적이 먼저예요.</p>
          <div className="mth">
            <div><em>출장 매입</em><b>원하시는 곳으로 찾아가요</b><p>담당 감정사가 약속한 장소로 찾아가 시계를 확인하고, 동의하시면 현장에서 지급해요. 야간이나 주말에도 방문할 수 있고, 당일 진행도 가능해요.</p></div>
            <div><em>택배 매입</em><b>멀거나 시간이 안 맞을 때</b><p>담당자와 사전 협의한 뒤에 안전하게 포장해서 보내주세요. 협의 없이 먼저 보내시면 분실 위험이 있어서 진행하기 어려워요.</p></div>
            <div><em>매장 방문</em><b>예약 후 방문해 주세요</b><p>예약제로 운영하고 있어요. 먼저 연락 주시면 방문 시간을 조율해 드려요. 주소는 {SITE.address}예요.</p></div>
          </div>

          <h2 style={{ marginTop: 56 }}>진행 절차</h2>
          <div className="s4">
            <div className="step"><em>1</em><div><b>사진 보내기</b><p>카톡으로 정면, 측면, 뒷면 사진 2~3장을 보내주세요.</p></div></div>
            <div className="step"><em>2</em><div><b>대략적인 시세 안내</b><p>담당자가 모델과 상태를 확인하고, 대략 10~30분 이내에 먼저 알려드려요.</p></div></div>
            <div className="step"><em>3</em><div><b>일정과 방법 정하기</b><p>금액이 마음에 드시면 출장, 택배, 매장 방문 중 편한 방법을 골라 일정을 조율해요.</p></div></div>
            <div className="step"><em>4</em><div><b>확인 후 당일 지급</b><p>시계를 직접 확인한 뒤 최종 금액에 동의하시면 현금 또는 즉시 이체로 지급해요.</p></div></div>
          </div>

          <h2 style={{ marginTop: 56 }}>일정은 이렇게 잡아요</h2>
          <div className="info3">
            <div><b>사진 견적</b><p>10~30분 이내로 받아보실 수 있어요. 24시간 상담 가능해요.</p></div>
            <div><b>출장 매입</b><p>당일 가능해요. 시간과 장소는 담당 감정사와 조율해서 정해요.</p></div>
            <div><b>야간, 주말</b><p>방문 출장도 가능해요. 편한 시간을 말씀해 주세요.</p></div>
          </div>

          <h2 style={{ marginTop: 56 }}>안심하고 맡기실 수 있어요</h2>
          <ul className="bl">
            <li>준비물은 신분증 하나예요. 다른 서류는 필요 없어요.</li>
            <li>안내드린 금액이 마음에 들지 않으면 팔지 않으셔도 괜찮아요.</li>
            <li>금액에 동의하시면 현금 또는 즉시 이체로 당일 지급해요.</li>
          </ul>

          <div className="warn">
            <b>매입하지 않는 시계가 있어요</b>
            <p>도난품, 분실품, 장물, 가품(위조품)은 매입하지 않아요. 출처를 알면서 취득하거나 거래하면 형사 처벌의 대상이 될 수 있어요. 출처가 불분명한 시계는 거래가 어렵고, 필요한 경우 신분과 출처 확인을 요청드릴 수 있어요.</p>
          </div>

          <div style={{ marginTop: 56 }}><Faq items={FAQ} title="지역별 매입 자주 묻는 질문" /></div>

          <div className="cta-box">
            <b>계신 지역과 시계 사진을 보내주세요</b>
            <p>사진 2~3장이면 대략적인 시세를 10~30분 이내에 안내해 드려요. 24시간 상담 가능해요.</p>
            <ContactPair />
          </div>
</Sections>
        </div>
      <RelatedArticles path={'/region'}/></main>
      <Footer />
      <FixedContact kakaoLabel="카톡 문의" telLabel="전화 문의" />
    </>
  );
}
