import RelatedArticles from '@/components/RelatedArticles';
import type { Metadata } from 'next';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import JsonLd from '@/components/JsonLd';
import { FixedContact, ContactPair } from '@/components/ContactButtons';
import Faq from '@/components/Faq';
import { CONDITIONS } from '@/lib/conditions';
import { pageMeta, webPageLd, breadcrumbLd, faqLd } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/condition', '보증서 박스 없는 시계, 고장 난 시계도 매입되나요?', '보증서나 박스가 없어도, 스크래치가 있거나 폴리싱을 했어도, 멈췄거나 오버홀을 안 했어도 시계 매입 문의가 가능해요. 상태별로 궁금한 점을 정리했어요.', '/images/list/list-condition.jpg');

const CONDITION_FAQ = [
            { q: '고장 난 시계도 문의할 수 있나요?', a: '네, 가능해요. 멈췄거나 고장 난 상태 그대로 사진을 보내주세요. 수리를 먼저 하지 않으셔도 돼요.' },
            { q: '폴리싱을 했는데 많이 손해인가요?', a: '폴리싱 여부와 정도에 따라 달라요. 사진으로 케이스 상태를 보고 안내해 드려요.' },
            { q: '여러 가지가 해당되는데 어디서 보면 되나요?', a: '해당하는 항목을 각각 보셔도 되고, 사진만 먼저 보내주셔도 돼요.' },
            { q: '안내받은 금액이 마음에 들지 않으면 어떻게 되나요?', a: '팔지 않으셔도 괜찮아요. 견적은 무료예요.' },
          ];

export default function ConditionIndex() {
  return (
    <>
      <JsonLd graph={[webPageLd(metadata, 'CollectionPage'), faqLd(CONDITION_FAQ), breadcrumbLd([{ name: '홈', path: '/' }, { name: '상태별', path: '/condition' }])]} />
      <SubHero img="/images/list/list-condition.jpg" crumbs={[{ name: '홈', href: '/' }, { name: '상태별' }]} eyebrow="상태별 매입" title="상태가 어떻든 일단 물어보세요" />
      <main className="white">
        <div className="wrap">
<Sections>
          <h2>이런 시계도 팔 수 있을까요?</h2>
          <p className="body ds"><span>보증서가 없어서, 박스를 버려서, 스크래치가 있어서, 멈춰서 팔기를 망설이고 계신가요?</span><span>상태가 완벽하지 않은 시계도 문의할 수 있어요. 수리·폴리싱을 먼저 하기보다 현재 상태와 가지고 있는 구성품을 각각 기록해 주세요. 여러 상태가 겹친 경우 모두 알려주시면 비교하기 좋아요.</span></p>
          <div className="cbd">
            {CONDITIONS.map((c, i) => (
              <Link key={c.slug} href={`/condition/${c.slug}`} className="cb">
                <em>{String(i + 1).padStart(2, '0')}</em>
                <b>{c.name}</b>
                <small>{c.short}</small>
                <p><i>Q</i>{c.qa[0].q}</p>
                <span>자세히 보기 ›</span>
              </Link>
            ))}
          </div>

          <h2 style={{ marginTop: 56 }}>상태가 겹쳐도 괜찮아요</h2>
          <p className="body ds"><span>스크래치도 있고 박스도 없다면, 해당하는 항목을 각각 확인해 보셔도 되고 사진만 먼저 보내주셔도 돼요.</span><span>상태는 사진으로 확인하고, 시세는 시계 전체를 보고 안내해 드려요.</span></p>

          <h2 style={{ marginTop: 56 }}>상태를 보여주는 사진, 이렇게 찍어주세요</h2>
          <div className="tips">
            <div><b>정면</b><p>다이얼 전체가 나오게 찍어주세요. 모델명과 글자가 보이면 좋아요.</p></div>
            <div><b>측면</b><p>케이스 옆면과 크라운이 보이게 찍어주세요. 긁힘과 폴리싱 흔적을 확인해요.</p></div>
            <div><b>뒷면</b><p>케이스백이 보이게 찍어주세요. 각인과 상태를 확인해요.</p></div>
            <div><b>브레이슬릿</b><p>잠금장치와 링크가 보이게 찍어주세요. 늘어짐과 긁힘을 확인해요.</p></div>
          </div>
          <p className="body">잘 찍지 못하셔도 괜찮아요. 보이는 대로만 보내주세요. 부족하면 담당자가 다시 요청드려요.</p>

          <div style={{ marginTop: 40 }}><Faq title="상태별 자주 묻는 질문" items={CONDITION_FAQ} /></div>

          <div className="cta-box">
            <b>내 시계 상태, 사진으로 먼저 확인해 보세요</b>
            <p>사진 2~3장이면 대략적인 시세를 바로 알려드려요. 24시간 상담 가능해요.</p>
            <ContactPair />
          </div>
</Sections>
        </div>
      <RelatedArticles path={'/condition'}/></main>
      <Footer />
      <FixedContact kakaoLabel="카톡 문의" telLabel="전화 문의" />
    </>
  );
}
