import type { Metadata } from 'next';
import { SITE } from './site';

const INTENTS = ['즉시 현금 지급', '즉시 이체', '전국 당일 매입', '사진 견적', '고가매입', '출장 매입'];

/** slug 기준으로 항상 같은 의도어 선택 (매번 바뀌지 않음) */
export function intentOf(slug: string, offset = 0) {
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return INTENTS[(h + offset) % INTENTS.length];
}

export const abs = (path: string) => `${SITE.url}${path}`;

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
}

export function pageMeta(path: string, title: string, description: string, image: string, article = false, twitterImage = image): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: abs(path), siteName: SITE.name, locale: 'ko_KR', type: article ? 'article' : 'website', images: [{ url: abs(image), alt: title + ' 대표 이미지' }] },
    twitter: { card: 'summary_large_image', title, description, images: [abs(twitterImage)] },
  };
}

export function webPageLd(meta: Metadata, kind = 'WebPage') {
  const path = String(meta.alternates?.canonical ?? '/');
  const og = meta.openGraph?.images;
  const first = Array.isArray(og) ? og[0] : og;
  const image = typeof first === 'string' ? first : first instanceof URL ? first.href : first?.url;
  return {
    '@type': kind, '@id': abs(path) + '#webpage', url: abs(path),
    name: meta.title, description: meta.description, inLanguage: 'ko-KR',
    primaryImageOfPage: { '@type': 'ImageObject', url: image },
    isPartOf: { '@id': abs('/') + '#website' },
    publisher: { '@id': abs('/') + '#business' },
  };
}
