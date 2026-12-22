import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SiteImage from '@/components/SiteImage';
import { FixedContact, KakaoButton, TelButton } from '@/components/ContactButtons';
import { abs, pageMeta, webPageLd, breadcrumbLd, faqLd } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { CZ_ARTICLES } from '@/lib/czArticles';
import type { CzBlock } from '@/lib/czArticles';
import styles from './article.module.css';

export const dynamicParams = false;
export function generateStaticParams() { return CZ_ARTICLES.map(a => ({slug:a.slug})); }
const find = (slug: string) => CZ_ARTICLES.find(a=>a.slug===slug);
const pathFor = (slug:string) => '/guide/articles/'+slug;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const a=find((await params).slug); if(!a)return {};
  return pageMeta(pathFor(a.slug),a.meta_title,a.meta_description,a.image,true);
}
function Inline({text}:{text:string}){
  return <>{text.split(/(\*\*[^*]+\*\*)/g).map((v,i)=>v.startsWith('**')&&v.endsWith('**')?<strong key={i}>{v.slice(2,-2)}</strong>:v)}</>;
}
function Blocks({blocks}:{blocks:CzBlock[]}){
  return <>{blocks.map((b,i)=>b.type==='list'?<ul key={i}>{b.items.map((v,j)=><li key={j}>{/^([^:：]{1,20})[:：]\s+/.test(v) ? <><strong>{v.slice(0,v.search(/[:：]/)+1)}</strong><Inline text={v.slice(v.search(/[:：]/)+1)}/></> : <Inline text={v}/>}</li>)}</ul>:b.type==='heading'?<h3 key={i}><Inline text={b.text}/></h3>:<p key={i}><Inline text={b.text}/></p>)}</>;
}
export default async function Article({params}:{params:Promise<{slug:string}>}){
  const a=find((await params).slug);if(!a)notFound();
  const path=pathFor(a.slug), meta=pageMeta(path,a.meta_title,a.meta_description,a.image,true);
  const crumbs=[{name:'홈',path:'/'},{name:'가이드',path:'/guide'},{name:a.title,path}];
  return <>
    <JsonLd graph={[webPageLd(meta),breadcrumbLd(crumbs),{ '@type':'Article',headline:a.title,description:a.meta_description,mainEntityOfPage:abs(path),image:a.images.map(abs),datePublished:a.published,dateModified:a.published,inLanguage:'ko-KR',author:{'@type':'Organization',name:SITE.name,url:SITE.url},publisher:{'@type':'Organization',name:SITE.name,url:SITE.url}},faqLd(a.faq)]}/>
    <div className={styles.top}><Header dark={false}/></div>
    <main className={styles.main} data-cz-native-article="v1">
      <nav className={styles.crumb} aria-label="현재 위치"><Link href="/">홈</Link> / <Link href="/guide">매입 가이드</Link></nav>
      <p className={styles.kicker}>시계 매입 · 견적 비교</p>
      <h1>{a.title}</h1>
      <p className={styles.date}><time dateTime={a.published}>{a.published.slice(0,10)}</time> · 크로노존</p>
      <div className={styles.answer}><span>먼저 확인하세요</span><p><Inline text={a.summary}/></p></div>
      <figure className={styles.photo}><SiteImage src={a.image} alt="검은 천 위에 놓인 사각형 손목시계" sizes="(min-width: 850px) 760px, 100vw" loading="eager" /></figure>
      <div className={styles.cta} data-cz-cta="top"><div><strong>어떤 조건으로 견적을 받아야 할까요?</strong><p>모델과 구성품 정보를 함께 보내주세요.</p></div><KakaoButton label="사진으로 견적 문의"/></div>
      <nav className={styles.toc} aria-label="글 목차">{a.sections.map((s,i)=><a key={i} href={'#check-'+(i+1)}>{s.heading}</a>)}</nav>
      <Blocks blocks={a.intro}/>
      {a.sections.map((s,i)=><section className={styles.section} key={i} id={'check-'+(i+1)}><h2>{s.heading}</h2><Blocks blocks={s.blocks}/>{i===0&&<figure className={styles.photo}><SiteImage src={a.images[1]} alt="스마트폰으로 손목시계 사진을 촬영하는 모습" sizes="(min-width: 850px) 760px, 100vw" loading="lazy" /></figure>}{i===a.sections.length-1&&<figure className={styles.photo}><SiteImage src={a.images[2]} alt="장비로 손목시계 상태를 확인하는 모습" sizes="(min-width: 850px) 760px, 100vw" loading="lazy" /></figure>}{i===Math.floor((a.sections.length-1)/2)&&<aside className={styles.cta} data-cz-cta="middle"><div><strong>{a.middleCta}</strong><p>견적의 전제와 실제 거래 조건을 확인해 보세요.</p></div><TelButton label="전화로 조건 확인"/></aside>}</section>)}
      <section className={styles.faq}><h2>자주 묻는 질문</h2>{a.faq.map((f,i)=><details key={i} open><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
      <aside className={styles.cta+' '+styles.end} data-cz-cta="bottom"><div><strong>내 시계의 견적 조건을 확인해 보세요.</strong><p>비교에 필요한 정보부터 차근차근 정리해 드려요.</p></div><KakaoButton label="카톡으로 내 시계 문의"/></aside>
      <nav className={styles.related} aria-label="관련 가이드"><h2>이 가이드도 확인해 보세요</h2><Link href="/guide/sell-methods">개인 거래와 매입업체 비교</Link><Link href="/guide/disagree">감정 후 견적이 맞지 않을 때</Link><Link href="/estimate">사진 견적 안내</Link><Link href="/guide">전체 가이드 보기</Link></nav>
    </main><Footer/><FixedContact kakaoLabel="사진 견적" telLabel="전화 문의"/>
  </>;
}
