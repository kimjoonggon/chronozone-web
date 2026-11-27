import { SITE } from '@/lib/site';

type Props = { kakaoLabel?: string; telLabel?: string; className?: string };

export function KakaoButton({ label = '카톡 견적', className = '' }: { label?: string; className?: string }) {
  return <a className={`btn kk ${className}`} href={SITE.kakao} target="_blank" rel="noopener">{label}</a>;
}
export function TelButton({ label = '전화 상담', className = '' }: { label?: string; className?: string }) {
  return <a className={`btn tel ${className}`} href={SITE.phoneHref}>{label}</a>;
}
export function ContactPair({ kakaoLabel, telLabel, className = '' }: Props) {
  return (
    <div className={`pair ${className}`}>
      <KakaoButton label={kakaoLabel} />
      <TelButton label={telLabel} />
    </div>
  );
}
/** 모바일 하단 고정 바 + PC 우측 하단 플로팅 (CSS로 전환) */
export function FixedContact({ kakaoLabel = '카톡 견적', telLabel = '전화 상담', home = false }: Props & { home?: boolean }) {
  return (
    <div className={`fixed-contact${home ? ' fc-home' : ''}`}>
      <KakaoButton label={kakaoLabel} />
      <TelButton label={telLabel} />
    </div>
  );
}
