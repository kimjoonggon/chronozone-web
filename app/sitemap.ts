import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { BRANDS } from '@/lib/brands';
import { MODELS } from '@/lib/models';
import { REGIONS } from '@/lib/regions';
import { CONDITIONS } from '@/lib/conditions';
import { GUIDES } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') =>
    ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    u('', 1, 'weekly'),
    u('/brand', 0.9), ...BRANDS.map((b) => u(`/brand/${b.slug}`, 0.9)), ...MODELS.map((m) => u(`/brand/${m.brand}/${m.slug}`, 0.8)),
    u('/region', 0.9), ...REGIONS.map((r) => u(`/region/${r.slug}`, 0.8)),
    u('/condition', 0.7), ...CONDITIONS.map((c) => u(`/condition/${c.slug}`, 0.7)),
    u('/guide', 0.6), ...GUIDES.map((g) => u(`/guide/${g.slug}`, 0.6)),
    u('/estimate', 0.7),
  ];
}
