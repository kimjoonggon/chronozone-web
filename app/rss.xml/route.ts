import { CZ_ARTICLES } from '@/lib/czArticles';
import { RSS_DATES } from '@/lib/siteDates';
import { SITE } from '@/lib/site';
import { GUIDES } from '@/lib/guides';

export const dynamic = 'force-static';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** 네이버 서치어드바이저 RSS 제출용 (가이드 글 기준) */
export function GET() {
  const items = GUIDES.map((g) => `
    <item>
      <title>${esc(g.title)}</title>
      <link>${SITE.url}/guide/${g.slug}</link>
      <guid>${SITE.url}/guide/${g.slug}</guid>
      <description>${esc(g.summary)}</description>
      ${RSS_DATES[g.slug] ? '<pubDate>' + esc(RSS_DATES[g.slug]) + '</pubDate>' : ''}
    </item>`).join('');
  const articleItems = CZ_ARTICLES.map(a => `<item><title>${esc(a.title)}</title><link>${SITE.url}/guide/articles/${a.slug}</link><guid>${SITE.url}/guide/articles/${a.slug}</guid><description>${esc(a.summary)}</description><pubDate>${new Date(a.published).toUTCString()}</pubDate></item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>${SITE.name} 시계 매입 가이드</title>
  <link>${SITE.url}</link>
  <description>롤렉스와 명품시계 매입 가이드</description>
  <language>ko</language>${items}${articleItems}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
