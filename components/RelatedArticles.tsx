import Link from 'next/link';
import {entries,archivePath} from '@/lib/czArchive';
export default function RelatedArticles({path}:{path:string}){
 const key=path.split('/')[1];const rows=entries(key).filter(a=>{const rel=a.topic?.related||'/guide';return rel===path||rel.startsWith(path+'/')});
 if(!rows.length)return null;
 return <section className="wrap" aria-label="관련 매입 가이드" style={{paddingBlock:32}}><h2>함께 읽어보면 좋은 매입 가이드</h2><div className="cbd">{rows.slice(0,12).map(a=><Link key={a.slug} href={'/guide/articles/'+a.slug} className="cb g"><b>{a.title}</b><small>{a.summary}</small><span>읽어보기 ›</span></Link>)}</div><Link href={archivePath(key,1)}>분류별 글 전체 보기 →</Link></section>
}
