import {CZ_ARTICLES} from './czArticles';
export const PAGE_SIZE=12;
export const categories:Record<string,string>={estimate:'견적 준비',brand:'브랜드·모델 확인',condition:'상태·구성품',region:'지역·거래 방법',guide:'판매 가이드'};
export function category(a:(typeof CZ_ARTICLES)[number]){const root=a.topic?.related.split('/')[1]||'guide';return root in categories?root:'guide'}
export function entries(key:string){return [...CZ_ARTICLES].filter(a=>key==='all'||category(a)===key).sort((a,b)=>b.published.localeCompare(a.published)||a.slug.localeCompare(b.slug))}
export function archivePath(key:string,n:number){return '/guide/archive/'+key+'/'+n}
export function activeCategories(){return Object.keys(categories).filter(k=>entries(k).length)}
