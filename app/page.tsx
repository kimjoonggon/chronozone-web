import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TypingTitle from '@/components/TypingTitle';
import Reveal from '@/components/Reveal';
import Dial from '@/components/Dial';
import HomeEffects from '@/components/HomeEffects';
import { FixedContact, ContactPair } from '@/components/ContactButtons';
import { SITE } from '@/lib/site';
import { BRANDS } from '@/lib/brands';
import { REGIONS, GROUPS } from '@/lib/regions';
import { CONDITIONS } from '@/lib/conditions';
import { GUIDES } from '@/lib/guides';
import { SELL_METHODS, MARKET_VARIANTS } from '@/lib/common';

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

const LOGOS = ['rolex', 'omega', 'cartier', 'patek', 'ap', 'iwc', 'vacheron', 'breitling', 'hublot', 'zenith', 'chanel', 'gp'];

// 히어로 배경 4장 (3초 + 전환 1초로 순환)
const HERO_SLIDES = [
  '/images/home/home-hero.jpg',
  '/images/hero/sub-126613ln.jpg',
  '/images/hero/gp.jpg',
  '/images/brand/brand-ap.jpg',
];

// 브랜드 카드: 구성품 없는 공식 이미지
const BRAND_CARDS: { slug: string; photo: string }[] = [
  { slug: 'rolex', photo: '/images/hero/daytona.jpg' },
  { slug: 'omega', photo: '/images/brand/brand-omega.jpg' },
  { slug: 'cartier', photo: '/images/brand/brand-cartier.jpg' },
  { slug: 'patek', photo: '/images/brand/brand-patek.jpg' },
  { slug: 'ap', photo: '/images/brand/brand-ap.jpg' },
  { slug: 'iwc', photo: '/images/brand/brand-iwc.jpg' },
];

const COND_PHOTO: Record<string, string> = {
  'no-warranty': '/images/region/region-white.jpg',
  'no-box': '/images/region/region-black.jpg',
  scratch: '/images/hero/gp.jpg',
  polish: '/images/hero/skydweller.jpg',
  stopped: '/images/list/list-condition.jpg',
  overhaul: '/images/region/region-gold.jpg',
  fullset: '/images/models/rolex/datejust-178384/1.jpg',
};

const HOME_GUIDES = ['sell-now-or-wait', 'process', 'estimate-vs-final'];

export default function Home() {
  const market = MARKET_VARIANTS[2];
  const guides = HOME_GUIDES.map((s) => GUIDES.find((g) => g.slug === s)!).filter(Boolean);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeEffects />

      {/* 1. 히어로 */}
      <section className="top home">
        <div className="hbgs" aria-hidden="true">
          {HERO_SLIDES.map((s, i) => <div key={s} className="hs" style={{ backgroundImage: `url(${s})`, animationDelay: `${i * 4 - 1}s` }} />)}
        </div>
        <Header />
        <div className="shine" aria-hidden="true">
          <i className="spk" style={{ left: '63%', top: '34%' }} />
          <i className="spk" style={{ left: '74%', top: '54%', animationDelay: '1.1s' }} />
          <i className="spk" style={{ left: '69%', top: '22%', animationDelay: '2.1s' }} />
          <i className="spk" style={{ left: '83%', top: '40%', animationDelay: '.5s' }} />
        </div>
        <div className="pad">
          <div className="eyebrow">전국 당일 매입</div>
          <h1>내 <TypingTitle />,<br />얼마 받을 수 있을까?</h1>
          <p className="lead">사진 2~3장이면 대략적인 시세를 바로 알려드려요. 보증서와 박스 없어도, 스크래치가 있어도 일단 물어보세요.</p>
          <ContactPair className="hb" />
        </div>
      </section>

      <div className="mq" aria-hidden="true">
        <div className="mq-t">
          {[...LOGOS, ...LOGOS].map((l, i) => <img key={i} src={`/logos/${l}-w.png`} alt="" height={26} loading="lazy" />)}
        </div>
      </div>

      <main>
        {/* 2. 브랜드 */}
        <section className="white tall">
          <div className="wrap">
            <Reveal><div className="kick">브랜드별 시세 안내</div></Reveal>
            <Reveal delay={100}><h2>어떤 시계든<br />일단 물어보세요</h2></Reveal>
            <Reveal delay={150}><p className="body">롤렉스부터 파텍필립까지, 브랜드와 모델을 가리지 않고 시세를 안내해요. 보증서와 박스가 없어도, 상태가 아쉬워도 괜찮아요.</p></Reveal>
            <div className="bgrid">
              {BRAND_CARDS.map((c, i) => {
                const b = BRANDS.find((x) => x.slug === c.slug)!;
                return (
                  <Reveal key={c.slug} delay={(i % 4) * 90}>
                    <Link href={`/brand/${b.slug}`} className="bc">
                      <img src={c.photo} alt={`${b.name} 매입`} loading="lazy" />
                      <div className="bc-in">
                        <img className="bc-logo" src={`/logos/${b.slug}-w.png`} alt="" loading="lazy" />
                        <b>{b.name}</b>
                        <small className="go">시세 보기 →</small>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
            <Link href="/brand" className="more">브랜드 전체 보기 →</Link>
          </div>
        </section>

        {/* 3. 진행 방법 */}
        <section className="gray tall">
          <div className="wrap">
            <Reveal><div className="kick">진행 방법</div></Reveal>
            <Reveal delay={150}><h2>사진 2~3장이면<br />시작할 수 있어요</h2></Reveal>
            <div className="pcs">
              <Reveal delay={150}>
                <div className="pc">
                  <div className="pc-img stk">
                    <img src="/images/models/rolex/submariner-126613lb/1.jpg" alt="서브마리너 사진 예시 1" loading="lazy" />
                    <img src="/images/models/rolex/submariner-126613lb/2.jpg" alt="서브마리너 사진 예시 2" loading="lazy" />
                    <img src="/images/models/rolex/submariner-126613lb/3.jpg" alt="서브마리너 사진 예시 3" loading="lazy" />
                  </div>
                  <div className="pc-t"><em>1</em><b>사진 보내기</b><p>정면, 측면, 뒷면 중 2~3장만 카톡으로 보내주세요.</p></div>
                </div>
              </Reveal>
              <Reveal delay={300}>
                <div className="pc">
                  <div className="pc-img chat">
                    <span className="me">롤렉스 서브마리너 팔려고 하는데 시세 좀 알 수 있을까요?</span>
                    <span className="we">안녕하세요, 크로노존입니다. 정면, 측면, 뒷면 사진 2~3장만 보내주세요.</span>
                    <span className="me">사진 3장 보냈어요</span>
                    <span className="we">확인했어요. 대략적인 시세 먼저 안내드릴게요.</span>
                  </div>
                  <div className="pc-t"><em>2</em><b>대략적인 시세 안내</b><p>담당자가 모델과 상태를 확인하고 먼저 알려드려요.</p></div>
                </div>
              </Reveal>
              <Reveal delay={450}>
                <div className="pc">
                  <div className="pc-img full"><img src="/images/home/home-extra.jpg" alt="감정 후 당일 지급" loading="lazy" /><span>당일 지급</span></div>
                  <div className="pc-t"><em>3</em><b>동의하면 진행</b><p>출장 또는 택배로 진행하고, 당일 지급해요.</p></div>
                </div>
              </Reveal>
            </div>
            <Link href="/guide/process" className="more">매입 절차 자세히 보기 →</Link>
          </div>
        </section>

        {/* 4. 이용 안내 */}
        <section className="white tall">
          <div className="wrap">
            <Reveal><div className="kick">이용 안내</div></Reveal>
            <Reveal delay={100}><h2>부담 없이<br />판매할 수 있어요</h2></Reveal>
            <Reveal delay={150}>
              <p className="body">시세만 물어보는 분들도 많아요. 사진 견적은 무료이고, 안내드린 금액이 마음에 들지 않으면 그냥 마치셔도 괜찮아요. 다른 업체와 비교해 본 뒤에 정하셔도 돼요.</p>
            </Reveal>
            <div className="bento">
              <Reveal delay={100}><div className="bx w"><small>어디서든</small><div><b>전국 출장, 택배</b><p>가까운 곳이면 직접 찾아가요</p></div></div></Reveal>
              <Reveal delay={200}><div className="bx"><small>비용</small><div><b>견적 무료</b><p>안 팔아도 괜찮아요</p></div></div></Reveal>
              <Reveal delay={300}><div className="bx"><small>준비물</small><div><b>신분증만</b><p>서류는 이것만 있으면 돼요</p></div></div></Reveal>
              <Reveal delay={400}><div className="bx"><small>비교</small><div><b>다른 곳과 비교해도 돼요</b><p>금액이 안 맞으면 그냥 마치셔도 괜찮아요</p></div></div></Reveal>
            </div>
          </div>
        </section>

        {/* 5. 당일 지급 */}
        <section className="band">
          <Dial />
          <div className="wrap">
            <Reveal><div className="k">SAME DAY</div></Reveal>
            <Reveal delay={150}><div className="sub"><span className="hl">당일</span> 그 자리에서 지급해요</div></Reveal>
            <Reveal delay={300}><p>금액에 동의하시면 바로 진행해요.<br />견적만 받아보고 안 팔아도 괜찮아요.</p></Reveal>
            <Reveal delay={450}><div className="pills"><span>현금</span><span>즉시 이체</span><span>전국 출장, 택배</span></div></Reveal>
          </div>
        </section>

        {/* 6. 판매 방법 비교 */}
        <section className="white tall">
          <div className="wrap">
            <Reveal><div className="kick">판매 방법 비교</div></Reveal>
            <Reveal delay={100}><h2>어떻게 파는 게<br />나에게 맞을까요?</h2></Reveal>
            <Reveal delay={150}><p className="body">시계를 정리하는 방법은 크게 네 가지예요. 어느 쪽이 정답이라기보다 시간, 안전, 금액 중 무엇을 더 중요하게 보느냐에 따라 맞는 방법이 달라요.</p></Reveal>
            <div className="cmp4">
              {SELL_METHODS.map((m, i) => (
                <Reveal key={m.title} delay={i * 90}>
                  <div className={`cmp-c hv ${m.title === '즉시 매입' ? 'pick' : ''}`}>
                    <b>{m.title}</b><small>{m.sub}</small>
                    <p><em>장점</em>{m.pro}</p>
                    <p><em>단점</em>{m.con}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Link href="/guide/sell-methods" className="more">가이드에서 자세히 보기 →</Link>
          </div>
        </section>

        {/* 7. 전국 출장 */}
        <section className="dk tall">
          <div className="wrap">
            <Reveal><div className="kick lt">전국 출장 매입</div></Reveal>
            <Reveal delay={100}><h2>계신 곳으로<br />감정사가 찾아가요</h2></Reveal>
            <Reveal delay={150}>
              <p className="body">먼저 사진으로 1차 견적을 받아보시고, 금액이 맞거나 다른 곳과 비교해 보신 뒤에 일정을 조율하면 돼요. 원하시는 장소에서 감정사와 만나 시계를 확인하고, 당일 현금 지급이나 즉시 이체로 마무리해요. 신분증만 준비하세요.</p>
            </Reveal>
            <div className="rgs">
              {GROUPS.map((g, i) => (
                <Reveal key={g} delay={i * 90}>
                  <div className="rg-row">
                    <b>{g}</b>
                    <div>
                      {REGIONS.filter((r) => r.group === g).slice(0, 8).map((r) => <Link key={r.slug} href={`/region/${r.slug}`}>{r.name}</Link>)}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Link href="/region" className="more lt">지역 전체 보기 →</Link>
          </div>
        </section>

        {/* 8. 상태별 매입 */}
        <section className="white tall">
          <div className="wrap">
            <Reveal><div className="kick">상태별 매입</div></Reveal>
            <Reveal delay={100}><h2>이런 상태여도<br />매입 문의해 보세요</h2></Reveal>
            <Reveal delay={150}><p className="body">보증서나 박스가 없어도, 스크래치가 있거나 멈춰 있어도 일단 물어보세요. 상태를 있는 그대로 확인하고 안내해 드려요.</p></Reveal>
            <div className="cgrid">
              {CONDITIONS.map((c, i) => (
                <Reveal key={c.slug} delay={(i % 4) * 90}>
                  <Link href={`/condition/${c.slug}`} className="cc">
                    <img src={COND_PHOTO[c.slug]} alt={c.name} loading="lazy" />
                    <div className="cc-in"><b>{c.name}</b><small>{c.short}</small></div>
                  </Link>
                </Reveal>
              ))}
            </div>
            <Link href="/condition" className="more">상태별 전체 보기 →</Link>
          </div>
        </section>

        {/* 9. 지금 팔까, 기다릴까 */}
        <section className="gray tall">
          <div className="wrap">
            <Reveal><div className="kick">시장 이야기</div></Reveal>
            <Reveal delay={100}><h2>지금 팔까,<br />더 기다릴까</h2></Reveal>
            <Reveal delay={150}>
              <div className="mk">
                {market.map((t) => <p key={t} className="body">{t}</p>)}
              </div>
            </Reveal>
            <div className="ggrid">
              {guides.map((g, i) => (
                <Reveal key={g.slug} delay={i * 100}>
                  <Link href={`/guide/${g.slug}`} className="gc">
                    <small>{g.cat}</small>
                    <b>{g.title}</b>
                    <p>{g.lead}</p>
                    <span>읽어보기 →</span>
                  </Link>
                </Reveal>
              ))}
            </div>
            <Link href="/guide" className="more">가이드 전체 보기 →</Link>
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
