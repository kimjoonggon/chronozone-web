import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE } from '@/lib/site';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0B0D12' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: '롤렉스 명품시계 매입, 내 시계 얼마 받을 수 있을까?', template: '%s' },
  description: '롤렉스, 오메가, 까르띠에, 파텍필립 등 명품시계 매입 시세를 사진 2~3장으로 바로 안내해요. 즉시 현금 지급, 즉시 이체, 전국 출장, 택배 매입.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'ko_KR', siteName: SITE.name, url: SITE.url },
  robots: { index: true, follow: true },
  // 서치어드바이저·서치콘솔에서 받은 코드를 아래에 넣으면 돼요
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION, other: { 'naver-site-verification': '7cc534d509de37cef860e5f73aae6a75e104b827' } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="alternate" type="application/rss+xml" title="크로노존 시계 매입 가이드" href="/rss.xml" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
