import { SELL_METHODS, DISPATCH } from '@/lib/common';

export function SellMethods() {
  const list = SELL_METHODS.filter((m) => m.title !== '전문 매장 거래');
  return (
    <>
      <p className="body">시계를 정리하는 방법은 크게 세 가지예요. 어느 쪽이 정답이라기보다 시간, 안전, 금액 중 무엇을 더 중요하게 보느냐에 따라 맞는 방법이 달라요.</p>
      <div className="cmp4 sub">
        {list.map((m, i) => (
          <div key={m.title} className={`sm c${i + 1}`}>
            <div className="sm-h"><span className="sm-n">0{i + 1}</span><small>{m.sub}</small></div>
            <b>{m.title}</b>
            <div className="sm-r pro"><em>장점</em><p>{m.pro}</p></div>
            <div className="sm-r con"><em>단점</em><p>{m.con}</p></div>
          </div>
        ))}
      </div>
      <p className="body" style={{ marginTop: 18 }}>시간 여유가 있고 직접 응대가 괜찮다면 개인 거래나 위탁 판매도 방법이고, 빠르게 안전하게 정리하고 싶다면 즉시 매입이 맞아요. 어느 쪽이든 먼저 지금 시세를 알아두면 비교하기 쉬워요.</p>
    </>
  );
}

export function Dispatch() {
  return (
    <>
      <p className="body">{DISPATCH[0]}</p>
      <p className="body">{DISPATCH[1]}</p>
    </>
  );
}
