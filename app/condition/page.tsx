import type { Metadata } from 'next';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { FixedContact } from '@/components/ContactButtons';
import { CONDITIONS } from '@/lib/conditions';
import { breadcrumbLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: '보증서 박스 없는 시계, 고장 난 시계도 매입되나요?',
  description: '보증서나 박스가 없어도, 스크래치가 있거나 폴리싱을 했어도, 멈췄거나 오버홀을 안 했어도 시계 매입 문의가 가능해요. 상태별로 궁금한 점을 정리했어요.',
  alternates: { canonical: '/condition' },
};

export default function ConditionIndex() {
  return (
    <>
      <JsonLd graph={[breadcrumbLd([{ name: '홈', path: '/' }, { name: '상태별', path: '/condition' }])]} />
      <SubHero img="/images/list/list-condition.jpg" crumbs={[{ name: '홈', href: '/' }, { name: '상태별' }]} eyebrow="상태별 매입" title="상태가 어떻든 일단 물어보세요" />
      <main className="white">
        <div className="wrap">
          <h2>이런 시계도 팔 수 있을까요?</h2>
          <p className="body">보증서가 없어서, 박스를 버려서, 스크래치가 있어서, 멈춰서 팔기를 망설이고 계신가요? 상태가 완벽하지 않은 시계도 매입 문의는 가능해요. 해당하는 항목을 눌러서 자주 묻는 질문을 확인해 보세요.</p>
          {CONDITIONS.map((c) => (
            <Link key={c.slug} href={`/condition/${c.slug}`} className="row">
              <b>{c.name}</b>
              <span>{c.short}<i>›</i></span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
      <FixedContact kakaoLabel="카톡 문의" telLabel="전화 문의" />
    </>
  );
}
