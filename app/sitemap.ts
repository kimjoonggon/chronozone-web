import { CZ_ARTICLES } from '@/lib/czArticles';
import { CONTENT_MODIFIED } from '@/lib/siteDates';
import { hash } from '@/lib/regionContent';
import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { BRANDS } from '@/lib/brands';
import { MODELS } from '@/lib/models';
import { REGIONS } from '@/lib/regions';
import { CONDITIONS } from '@/lib/conditions';
import { GUIDES } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const tones = ['gold', 'blue', 'black', 'white', 'rose'];
  const images = (path: string): string[] => {
    if (!path) return ['/images/home/home-hero.jpg'];
    const [, group, slug, model] = path.split('/');
    if (model && group === 'brand') return [`/images/models/${slug}/${model}/1.jpg`];
    if (slug && group === 'brand') { const b = BRANDS.find(x => x.slug === slug); return b ? [b.hero] : []; }
    if (slug && group === 'region') return [`/images/region/region-${tones[hash(slug) % 5]}.jpg`];
    return [`/images/list/list-${group}.jpg`];
  };
  const u = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') =>
    ({ url: `${SITE.url}${path}`, lastModified: CONTENT_MODIFIED[path || '/'], changeFrequency, priority, images: images(path).map(p => SITE.url + p) });
  return [
    u('', 1, 'weekly'),
    u('/brand', 0.9), ...BRANDS.map((b) => u(`/brand/${b.slug}`, 0.9)), ...MODELS.map((m) => u(`/brand/${m.brand}/${m.slug}`, 0.8)),
    u('/region', 0.9), ...REGIONS.map((r) => u(`/region/${r.slug}`, 0.8)),
    u('/condition', 0.7), ...CONDITIONS.map((c) => u(`/condition/${c.slug}`, 0.7)),
    u('/guide', 0.6), ...GUIDES.map((g) => u(`/guide/${g.slug}`, 0.6)),
    u('/estimate', 0.7),
    ...CZ_ARTICLES.map(a => ({url: SITE.url+'/guide/articles/'+a.slug,lastModified:a.published,changeFrequency:'monthly' as const,priority:0.6,images:a.images.map(p=>SITE.url+p)})),
  ];
}
