import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TypingTitle from '@/components/TypingTitle';
import Reveal from '@/components/Reveal';
import Dial from '@/components/Dial';
import { FixedContact, ContactPair } from '@/components/ContactButtons';
import { SITE } from '@/lib/site';

const BRANDS = ['롤렉스', '오메가', '까르띠에', '파텍필립', '오데마 피게', 'IWC'];
const BRAND_SLUG: Record<string, string> = { 롤렉스: 'rolex', 오메가: 'omega', 까르띠에: 'cartier', 파텍필립: 'patek', '오데마 피게': 'ap', IWC: 'iwc' };

const FAQ = [
  { q: '보증서와 박스가 없어도 매입되나요?', a: '네, 가능해요. 보증서와 박스가 있으면 평가에 유리하지만, 시계만 있어도 매입해요. 사진 2~3장이면 대략적인 시세를 먼저 안내해 드려요.' },
  { q: '스크래치가 있거나 고장 나도 팔 수 있나요?', a: '네, 상태와 상관없이 일단 문의해 주세요. 잔기스, 폴리싱, 멈춤 등 상태를 확인하고 시세를 안내해 드려요.' },
  { q: '매입할 때 필요한 서류가 있나요?', a: '신분증만 있으면 됩니다.' },
  { q: '택배로도 매입이 가능한가요?', a: '네, 가능해요. 먼저 사진으로 대략적인 시세를 안내받고, 금액에 동의하시면 진행해요. 시계부터 무작정 보내시면 안 되고, 견적에 동의하신 경우에만 진행해요.' },
  { q: '대금은 언제 받나요?', a: '금액에 동의하시면 당일 현금 지급 또는 즉시 이체로 받으실 수 있어요.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE.url}/#business`,
      name: SITE.name,
      url: SITE.url,
      telephone: '+82-70-5252-8679',
      image: `${SITE.url}/images/home/home-hero.jpg`,
      address: { '@type': 'PostalAddress', streetAddress: '동수북로 172, 4층', addressLocality: '부평구', addressRegion: '인천광역시', addressCountry: 'KR' },
      areaServed: { '@type': 'Country', name: '대한민국' },
      description: '롤렉스 등 명품시계 매입. 즉시 현금 지급, 전국 당일 매입.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="top" style={{ ['--img' as string]: 'url(/images/home/home-hero.jpg)' }}>
        <Header />
        <div className="pad">
          <div className="eyebrow">전국 당일 매입</div>
          <h1>내 <TypingTitle />,<br />얼마 받을 수 있을까?</h1>
          <p className="lead">사진 2~3장이면 대략적인 시세를 바로 알려드려요. 보증서와 박스 없어도, 스크래치가 있어도 일단 물어보세요.</p>
          <ContactPair className="hb" />
        </div>
      </section>
      <main>
        <section className="white">
          <div className="wrap">
            <h2>어떤 시계든<br />일단 물어보세요</h2>
            <p className="body" style={{ marginBottom: 0 }}>롤렉스부터 파텍필립까지, 브랜드와 모델을 가리지 않고 시세를 안내해요.</p>
            <div className="chips">
              {BRANDS.map((b, i) => <Link key={b} href={`/brand/${BRAND_SLUG[b]}`} className={i === 0 ? 'on' : ''}>{b}</Link>)}
            </div>
          </div>
        </section>

        <section className="gray">
          <div className="wrap">
            <Reveal><div className="kick">진행 방법</div></Reveal>
            <Reveal delay={150}><h2>사진 2~3장이면<br />시작할 수 있어요</h2></Reveal>
            <div className="tl">
              <Reveal delay={150}><div className="step"><em>1</em><div><b>사진 보내기</b><p>정면, 측면, 뒷면 중 2~3장만 카톡으로 보내주세요.</p>
                <div className="ths"><img src="/images/home/step-a.jpg" alt="서브마리너 정면 사진 예시" width={64} height={64} loading="lazy" /><img src="/images/home/step-b.jpg" alt="서브마리너 측면 사진 예시" width={64} height={64} loading="lazy" /><img src="/images/home/step-c.jpg" alt="서브마리너 뒷면 사진 예시" width={64} height={64} loading="lazy" /></div></div></div></Reveal>
              <Reveal delay={300}><div className="step"><em>2</em><div><b>대략적인 시세 안내</b><p>담당자가 모델과 상태를 확인하고 먼저 알려드려요.</p></div></div></Reveal>
              <Reveal delay={450}><div className="step"><em>3</em><div><b>동의하면 진행</b><p>출장 또는 택배로 진행하고, 당일 지급해요.</p></div></div></Reveal>
            </div>
          </div>
        </section>

        <section className="white">
          <div className="wrap">
            <div className="kick">이용 안내</div>
            <h2>부담 없이<br />시작할 수 있어요</h2>
            <div className="bento">
              <div className="bx w"><small>어디서든</small><div><b>전국 출장, 택배</b><p>가까운 곳이면 직접 찾아가요</p></div></div>
              <div className="bx"><small>비용</small><div><b>견적 무료</b><p>안 팔아도 괜찮아요</p></div></div>
              <div className="bx"><small>준비물</small><div><b>신분증만</b><p>서류는 이것만 있으면 돼요</p></div></div>
            </div>
          </div>
        </section>

        <section className="band">
          <Dial />
          <div className="wrap">
            <Reveal><div className="k">SAME DAY</div></Reveal>
            <Reveal delay={150}><div className="sub"><span className="hl">당일</span> 그 자리에서 지급해요</div></Reveal>
            <Reveal delay={300}><p>금액에 동의하시면 바로 진행해요.<br />견적만 받아보고 안 팔아도 괜찮아요.</p></Reveal>
            <Reveal delay={450}><div className="pills"><span>현금</span><span>즉시 이체</span><span>전국 출장, 택배</span></div></Reveal>
          </div>
        </section>

        <section className="white">
          <div className="wrap">
            <h2>자주 묻는 질문</h2>
            {FAQ.map((f) => (
              <details key={f.q} className="faq"><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <FixedContact />
    </>
  );
}
