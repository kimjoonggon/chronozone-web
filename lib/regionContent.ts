import type { Region } from './regions';

export type RType = 'lux' | 'biz' | 'young' | 'family' | 'industry' | 'admin';

const TYPE: Record<string, RType> = {
  // 명품 상권 / 고급 주거
  apgujeong: 'lux', hannam: 'lux', jamsil: 'lux', gwanggyo: 'lux', busan: 'lux', daegu: 'lux',
  // 업무지구
  gangnam: 'biz', yeouido: 'biz', pangyo: 'biz', songdo: 'biz', seoul: 'biz', daejeon: 'biz', suwon: 'biz', seongnam: 'biz', incheon: 'biz',
  // 젊은 상권 / 관광
  hongdae: 'young', seongsu: 'young', bupyeong: 'young', jeonju: 'young', gangneung: 'young', gyeongju: 'young', jeju: 'young',
  // 산업단지
  ansan: 'industry', pyeongtaek: 'industry', ulsan: 'industry', changwon: 'industry', gumi: 'industry', pohang: 'industry',
  asan: 'industry', cheonan: 'industry', yeosu: 'industry', gunsan: 'industry', icheon: 'industry', gimhae: 'industry', cheongju: 'industry', siheung: 'industry',
  // 행정 / 공공
  sejong: 'admin', gwacheon: 'admin', chuncheon: 'admin', wonju: 'admin', jinju: 'admin', iksan: 'admin', suncheon: 'admin', mokpo: 'admin', chungju: 'admin', gwangju: 'admin',
};
export const typeOf = (r: Region): RType => TYPE[r.slug] ?? 'family';

export const hash = (s: string) => { let h = 7; for (const c of s) h = (h * 33 + c.charCodeAt(0)) >>> 0; return h; };
const pick = <T,>(arr: T[], seed: string, salt = 0) => arr[(hash(seed) + salt) % arr.length];

/** 받침에 따라 조사 고르기 */
export const josa = (w: string, pair: '은는' | '이가' | '을를' | '과와' | '으로로') => {
  const last = w[w.length - 1];
  if (/[0-9]/.test(last)) { const hasD = '013678'.includes(last); if (pair === '으로로') return hasD && last !== '0'.repeat(0) && last !== '6' && last !== '7' && last !== '8' ? '으로' : (last === '6' || last === '7' || last === '8') ? '로' : hasD ? '으로' : '로'; return hasD ? pair[0] : pair[1]; }
  const c = w.charCodeAt(w.length - 1);
  const has = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 !== 0 : false;
  const rieul = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 === 8 : false;
  if (pair === '으로로') return has && !rieul ? '으로' : '로';
  return has ? pair[0] : pair[1];
};

/** 이 지역에서 시계를 파는 분들의 상황 */
export function whoText(r: Region, t: RType) {
  const n = r.name;
  const V: Record<RType, string[]> = {
    lux: [
      `${n}${josa(n, '은는')} 백화점과 명품 매장이 가까워서 시계를 구입한 곳과 파는 곳을 비교해 보는 분이 많은 지역이에요. 새 모델이 나오거나 취향이 바뀌어서 기존 시계를 정리하려는 분도 계세요.`,
      `${n}에서 시계를 파시려는 분들은 대부분 처음 구입할 때 들인 금액이 커서, 지금 얼마나 받을 수 있는지 정확히 알고 싶어 하세요. 그래서 한 곳만 물어보기보다 여러 곳의 시세를 비교해 보시는 경우가 많아요.`,
      `명품 상권이 가까운 ${n}에서는 시계를 선물이나 예물로 받아 쓰다가 정리하는 경우도 많아요. 오래 차지 않은 시계도 상태가 좋으면 평가가 달라서 사진부터 확인해 보는 편이 좋아요.`,
    ],
    biz: [
      `${n}${josa(n, '은는')} 직장인이 많은 지역이라 평일에는 시간 내기가 어려워요. 그래서 먼저 사진으로 시세를 확인하고, 만날 시간은 나중에 정하려는 분이 많아요.`,
      `${n}에서 일하시는 분들은 승진 선물이나 기념으로 산 시계를 몇 해 차다가 새 모델로 바꾸려고 정리하는 경우가 많아요. 이럴 때는 구입 시기와 구성품 정보가 시세 계산에 도움이 돼요.`,
      `${n}에서는 이직이나 이사, 해외 근무 같은 일정이 겹쳐서 시계를 급하게 정리해야 하는 분도 계세요. 당일 현금 지급이나 즉시 이체가 가능한지부터 확인하시는 경우가 많아요.`,
    ],
    young: [
      `${n}${josa(n, '은는')} 젊은 층이 많이 모이는 지역이라 입문용으로 산 시계를 정리하고 다른 모델로 갈아타려는 분이 많아요. 처음 팔아보는 분이 대부분이라 시세가 어느 정도인지부터 궁금해하세요.`,
      `${n}에서 시계를 파시려는 분들은 처음 팔아보는 경우가 많아요. 보증서나 박스를 잃어버린 경우도 흔해서, 구성품이 없어도 되는지를 가장 먼저 물어보세요.`,
      `${n}에서는 선물 받은 시계가 취향과 맞지 않거나 사용하지 않는 시계를 정리하려는 경우가 많아요. 한 번 차보고 서랍에 둔 시계도 상태가 좋으면 평가가 달라요.`,
    ],
    family: [
      `${n}${josa(n, '은는')} 가족 단위로 사시는 분이 많은 지역이에요. 결혼 예물이나 집안에서 받은 선물을 오랫동안 보관하다가 이사나 목돈이 필요할 때 정리하는 경우가 많아요.`,
      `${n}에서는 낮에 시간을 내기 어려운 분들이 많아서 사진 견적을 먼저 받아보시는 경우가 많아요. 동의하신 뒤에 저녁이나 주말로 일정을 맞추는 방법도 있어요.`,
      `${n}에서 서랍 속에 오래 둔 시계가 있다면 지금 상태를 한 번 확인해 보세요. 멈춰 있거나 보증서가 없어도 시세를 안내해 드려요.`,
    ],
    industry: [
      `${n}${josa(n, '은는')} 산업단지 종사자가 많은 지역이라 근무 시간 때문에 약속 잡기가 어려운 분이 많아요. 먼저 사진으로 시세를 알아보고 퇴근 후나 휴무일에 맞춰 진행하려는 분이 많아요.`,
      `${n}에서 일하시는 분들은 성과급이나 기념으로 구입한 시계를 보유한 경우가 많아요. 몇 해 지난 모델이라도 레퍼런스에 따라 시세가 꽤 달라서 모델 번호부터 확인하는 게 좋아요.`,
      `서울과 거리가 있는 ${n}에서는 직접 가지고 나가기보다 출장이나 택배로 진행할 수 있는지를 먼저 궁금해하세요. 두 방법 모두 가능하고, 사진 견적으로 시작하시면 돼요.`,
    ],
    admin: [
      `${n}${josa(n, '은는')} 공공기관과 연구기관 종사자가 많은 지역이에요. 업무 특성상 시간이 정해져 있어서 사진 견적으로 먼저 시세를 확인하는 분이 많아요.`,
      `${n}에서는 인사 발령이나 이사로 시계를 정리하는 경우가 많아요. 이동이 잦으면 짐을 줄이려는 목적도 있어서, 택배나 출장 중 편한 방법을 고르시면 돼요.`,
      `${n}에서 시계를 파시려는 분들은 정확한 감정과 안전한 거래를 가장 중요하게 보세요. 시세는 사진으로 먼저 안내하고, 금액에 동의하신 뒤에 만나거나 택배로 진행해요.`,
    ],
  };
  return pick(V[t], r.slug);
}

/** 진행 방식에 대한 답 (지역 성격에 따라) */
export function meetText(r: Region, t: RType) {
  const n = r.name;
  const V: Record<RType, string> = {
    lux: `${n}에서는 원하시는 장소로 찾아가는 출장 매입이 가능해요. 시계는 고가라서 이동 중 분실이 걱정되는 분이 많은데, 장소는 금액에 동의하신 뒤에 정하시면 돼요.`,
    biz: `${n}에서는 사무실 근처나 퇴근길 편한 곳에서 만나는 출장 매입이 가능해요. 시간을 정하기 어려우면 사진 견적을 먼저 받고, 일정은 그다음에 맞추세요.`,
    young: `${n}에서는 가까운 곳에서 만나는 출장 매입이 가능하고, 멀다면 택배로도 진행할 수 있어요. 처음이라 낯설어도 사진 견적부터 시작하면 부담이 적어요.`,
    family: `${n}에서는 집 근처에서 만나는 출장 매입이 가능해요. 낯선 사람을 만나는 게 부담스러우면 택배 방식도 있고, 어느 쪽이든 시세는 사진으로 먼저 안내해요.`,
    industry: `${n}에서는 근무 시간을 피해 저녁이나 휴무일에 출장 매입을 진행할 수 있어요. 시간이 맞지 않으면 택배 매입으로 진행하는 분도 많아요.`,
    admin: `${n}에서는 출장 매입과 택배 매입 중 편한 방식을 고르시면 돼요. 택배는 사진으로 대략적인 시세를 먼저 안내받고 동의하신 뒤에 보내시는 순서예요.`,
  };
  return V[t];
}

const MARKET = [
  [
    '2026년 들어 롤렉스가 전 세계 정가를 평균 7% 안팎 올렸고, 6월에는 골드 모델 가격을 한 번 더 올렸다는 보도가 있었어요. 새 시계 가격이 오르면 중고로 눈을 돌리는 분이 늘어나는 편이에요.',
    '다만 중고 시세가 정가 인상을 바로 따라가는 건 아니에요. 딜러들 사이에서는 정가 변화가 중고가에 두세 달 늦게 반영되는 경우가 많다는 이야기가 나와요.',
    '그래서 정가가 올랐다는 기사만 보고 판단하기보다, 내 시계 기준으로 지금 시세를 직접 확인해 보는 게 정확해요.',
  ],
  [
    '한때는 새 시계를 사고 싶어도 못 사던 시기라서 중고가가 정가를 크게 웃돌았어요. 최근 국내 보도에서는 롤렉스 중고 프리미엄이 몇 해 전보다 줄었다는 내용이 나와요.',
    '그렇다고 모든 모델이 같이 움직이지는 않아요. 서브마리너나 데이토나처럼 수요가 꾸준한 스틸 스포츠 모델은 비교적 버티고, 일부 모델은 조정을 받는 식으로 모델별 차이가 커졌어요.',
    '이럴수록 평균 시세보다 내 레퍼런스 시세가 중요해요. 같은 롤렉스라도 모델에 따라 상황이 꽤 달라요.',
  ],
  [
    '롤렉스가 자체 인증 중고 프로그램을 운영하는 것처럼, 중고 시계 시장에서 정품 확인과 이력이 점점 중요해지고 있어요. 보증서, 구성품, 정비 이력이 있는 시계는 평가에서 유리한 경우가 많아요.',
    '금이 들어간 콤비나 금통 모델은 소재 가격의 영향도 받아서 같은 모델이라도 시기에 따라 시세가 달라져요. 스틸 모델은 수요와 공급에 따라 움직이는 편이에요.',
    '시세는 매일 조금씩 달라져요. 팔 계획이 있다면 한 번 확인해 두는 것만으로도 판단이 쉬워져요.',
  ],
];
export const marketText = (r: Region) => pick(MARKET, r.slug, 1);

const POPULAR: { brand: string; slug: string; label: string }[] = [
  { brand: 'rolex', slug: 'submariner-126613lb', label: '서브마리너 126613LB' },
  { brand: 'rolex', slug: 'submariner-126613ln', label: '서브마리너 126613LN' },
  { brand: 'rolex', slug: 'daytona-126508', label: '데이토나 126508' },
  { brand: 'rolex', slug: 'gmt-master-ii-126710blnr', label: 'GMT마스터 II 126710BLNR' },
  { brand: 'rolex', slug: 'datejust-126233', label: '데이저스트 126233' },
  { brand: 'rolex', slug: 'yacht-master-226627', label: '요트마스터 226627' },
  { brand: 'rolex', slug: 'sky-dweller-326238', label: '스카이드웰러 326238' },
  { brand: 'patek', slug: 'nautilus-5711-1r', label: '파텍필립 노틸러스 5711' },
  { brand: 'omega', slug: 'speedmaster-moonwatch-snoopy', label: '오메가 스피드마스터 스누피' },
  { brand: 'cartier', slug: 'santos-w2sa0009', label: '까르띠에 산토스 W2SA0009' },
  { brand: 'iwc', slug: 'portugieser-chronograph-iw371624', label: 'IWC 포르투기저 IW371624' },
];
/** 지역마다 소개하는 인기 모델 4개를 다르게 (같은 모델이 모든 페이지에 반복되지 않도록) */
export function popularFor(r: Region) {
  const h = hash(r.slug); const out = [] as typeof POPULAR;
  for (let i = 0; out.length < 4; i++) { const p = POPULAR[(h + i * 3) % POPULAR.length]; if (!out.includes(p)) out.push(p); }
  return out;
}

export const NOBOX = [
  '보증서와 박스가 없어도 매입은 가능해요. 다만 구성품이 있으면 정품 확인과 연식 확인이 쉬워서 평가에 유리한 경우가 많아요. 차이가 얼마나 날지는 모델에 따라 달라서 사진으로 확인해 드려요.',
  '구성품이 없다고 포기하지 마세요. 시계 본체 상태가 좋다면 충분히 평가돼요. 보증서가 없을 때는 시계 뒷면과 케이스, 모델 번호 사진을 함께 보내주시면 더 정확해요.',
];
export const WAIT = [
  '시세는 매일 조금씩 달라지고, 앞으로 오를지 내릴지는 아무도 장담할 수 없어요. 오래 보관 중이라면 먼저 현재 시세만 확인해 보세요. 사진 견적은 무료이고 안 파셔도 괜찮아요.',
  '팔지 말지 고민 중이라면 시세부터 확인하는 걸 권해요. 금액을 알아야 비교도 되고, 더 가지고 있을지 정리할지 판단하기도 쉬워요. 견적만 받고 가셔도 괜찮아요.',
];
export { pick };
