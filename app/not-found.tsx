import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FixedContact } from '@/components/ContactButtons';

export const metadata = { title: '페이지를 찾을 수 없어요', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <section className="top sub" style={{ ['--img' as string]: 'url(/images/list/list-brand.jpg)' }}>
        <Header />
        <div className="pad"><div className="eyebrow">404</div><h1>페이지를 찾을 수 없어요</h1></div>
      </section>
      <main className="white"><div className="wrap">
        <p className="body">주소가 바뀌었거나 없어진 페이지예요. 아래에서 찾아보세요.</p>
        <div className="chips"><Link href="/" className="on">홈</Link><Link href="/brand">브랜드</Link><Link href="/region">지역</Link><Link href="/condition">상태별</Link><Link href="/guide">가이드</Link><Link href="/estimate">무료 견적</Link></div>
      </div></main>
      <Footer /><FixedContact />
    </>
  );
}
