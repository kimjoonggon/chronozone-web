import { KakaoButton, TelButton } from './ContactButtons';

export default function QuoteBox({ title = '얼마 받을 수 있을까?', kakao = '카톡 견적', tel = '전화 상담' }: { title?: string; kakao?: string; tel?: string }) {
  return (
    <aside className="side">
      <b>{title}</b>
      <p>사진 2~3장이면 대략적인 시세를 바로 알려드려요.</p>
      <KakaoButton label={kakao} />
      <TelButton label={tel} />
    </aside>
  );
}
