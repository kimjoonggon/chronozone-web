import { entries, activeCategories, categories, archivePath } from '@/lib/czArchive';
import type { Metadata } from 'next';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import Sections from '@/components/Sections';
import JsonLd from '@/components/JsonLd';
import { FixedContact } from '@/components/ContactButtons';
import { GUIDES } from '@/lib/guides';
import { pageMeta, webPageLd, breadcrumbLd } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/guide', '시계 팔기 전에 읽어보세요, 매입 가이드 모음', '개인거래와 매입업체 비교, 지금 팔지 기다릴지, 매입 절차, 택배 매입, 정품 확인까지 시계를 팔기 전에 궁금한 점을 정리했어요.', '/images/list/list-guide.jpg');

export default function GuideIndex() {
  return (
    <>
      <JsonLd graph={[webPageLd(metadata, 'CollectionPage'), breadcrumbLd([{ name: '홈', path: '/' }, { name: '가이드', path: '/guide' }])]} />
      <SubHero img="/images/list/list-guide.jpg" crumbs={[{ name: '홈', href: '/' }, { name: '가이드' }]} eyebrow="매입 가이드" title="시계 팔기 전에 궁금한 점" />
      <main className="white">
        <div className="wrap">
<Sections>
          <h2>처음 파는 거라 막막하신가요?</h2>
          <p className="body">먼저 내 시계가 어떤 모델인지 확인한 뒤, 판매 방법과 예상 견적을 비교하세요. 택배나 출장으로 진행한다면 인수·최종 지급·반환 조건을 확인하고, 구성품이나 소유 관계가 애매할 때는 해당 가이드를 먼저 읽어보세요.</p>
          <div className="cbd">
            {GUIDES.map((g, i) => (
              <Link key={g.slug} href={`/guide/${g.slug}`} className="cb g">
                <em>{String(i + 1).padStart(2, '0')} · {g.cat}</em>
                <b>{g.title}</b>
                <small>{g.lead}</small>
                <span>읽어보기 ›</span>
              </Link>
            ))}
          </div>
          <section aria-label="새로운 매입 가이드"><nav aria-label="매입 글 분류" style={{display:"flex",gap:16,flexWrap:"wrap",marginBlock:20}}>{activeCategories().map(k=><Link key={k} href={archivePath(k,1)}>{categories[k]}</Link>)}</nav>
            <h2>새로운 매입 가이드</h2>
            <div className="cbd">{entries("all").slice(0,12).map(a=><Link key={a.slug} href={'/guide/articles/'+a.slug} className="cb g"><b>{a.title}</b><small>{a.summary}</small><span>읽어보기 ›</span></Link>)}</div>{entries("all").length>12&&<Link href={archivePath("all",2)}>다음 글 목록 →</Link>}
          </section>
</Sections>
        </div>
      </main>
      <Footer />
      <FixedContact kakaoLabel="카톡 문의" telLabel="전화 문의" />
    </>
  );
}
