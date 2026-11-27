import { SELL_METHODS, DISPATCH } from '@/lib/common';

export function SellMethods() {
  return (
    <>
      <p className="body">시계를 정리하는 방법은 크게 네 가지예요. 어느 쪽이 정답이라기보다 시간, 안전, 금액 중 무엇을 더 중요하게 보느냐에 따라 맞는 방법이 달라요.</p>
      <div className="cmp">
        {SELL_METHODS.map((m) => (
          <div key={m.title} className="cmp-c">
            <b>{m.title}</b><small>{m.sub}</small>
            <p><em>장점</em>{m.pro}</p>
            <p><em>단점</em>{m.con}</p>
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
