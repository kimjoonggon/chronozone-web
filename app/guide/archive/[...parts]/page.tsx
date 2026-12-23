import {notFound} from 'next/navigation';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import Footer from '@/components/Footer';
import {FixedContact} from '@/components/ContactButtons';
import JsonLd from '@/components/JsonLd';
import {pageMeta,webPageLd,breadcrumbLd} from '@/lib/seo';
import {entries,activeCategories,categories,archivePath,PAGE_SIZE} from '@/lib/czArchive';
const keys=()=>['all',...activeCategories()];
const titleFor=(k:string)=>k==='all'?'전체 매입 가이드':categories[k];
export const dynamicParams=false;
export function generateStaticParams(){return keys().flatMap(k=>Array.from({length:Math.max(0,Math.ceil(entries(k).length/PAGE_SIZE)-(k==='all'?1:0))},(_,i)=>({parts:[k,String(i+(k==='all'?2:1))]})))}
function resolve(parts:string[]){const k=parts[0],n=Number(parts[1]);if(parts.length!==2||!keys().includes(k)||!Number.isInteger(n)||String(n)!==parts[1]||n<(k==='all'?2:1)||n>Math.ceil(entries(k).length/PAGE_SIZE))notFound();return {k,n,rows:entries(k)}}
function meta(k:string,n:number){return pageMeta(archivePath(k,n),titleFor(k)+' · '+n+'페이지','시계 매입을 준비하는 분을 위한 '+titleFor(k)+' 최신 글 모음 '+n+'페이지입니다.','/images/list/list-guide.jpg')}
export async function generateMetadata({params}:{params:Promise<{parts:string[]}>}){const {k,n}=resolve((await params).parts);return meta(k,n)}
export default async function Archive({params}:{params:Promise<{parts:string[]}>}){const {k,n,rows}=resolve((await params).parts),count=Math.ceil(rows.length/PAGE_SIZE);const p=(v:number)=>k==='all'&&v===1?'/guide':archivePath(k,v);const title=titleFor(k)+' · '+n+'페이지';return <><JsonLd graph={[webPageLd(meta(k,n),'CollectionPage'),breadcrumbLd([{name:'홈',path:'/'},{name:'가이드',path:'/guide'},{name:title,path:p(n)}])]}/><SubHero img="/images/list/list-guide.jpg" crumbs={[{name:'홈',href:'/'},{name:'가이드',href:'/guide'},{name:title}]} eyebrow="매입 가이드" title={title}/><main className="white"><div className="wrap"><p className="body">총 {rows.length}개 글 · 최신순</p><nav aria-label="분류" style={{display:'flex',gap:16,flexWrap:'wrap',marginBlock:20}}><Link href="/guide">전체</Link>{activeCategories().map(key=><Link key={key} href={archivePath(key,1)}>{categories[key]}</Link>)}</nav><div className="cbd">{rows.slice((n-1)*PAGE_SIZE,n*PAGE_SIZE).map(a=><Link key={a.slug} href={'/guide/articles/'+a.slug} className="cb g"><b>{a.title}</b><small>{a.summary}</small><span>읽어보기 ›</span></Link>)}</div><nav aria-label="페이지 이동" style={{display:'flex',gap:16,paddingBlock:24,flexWrap:'wrap'}}>{n>1&&<Link href={p(n-1)}>이전</Link>}<Link href={p(1)}>첫 페이지</Link><span aria-current="page">{n} / {count}</span>{n<count&&<Link href={p(n+1)}>다음</Link>}</nav></div></main><Footer/><FixedContact kakaoLabel="카톡 문의" telLabel="전화 문의"/></>}
