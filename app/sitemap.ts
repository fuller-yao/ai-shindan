import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/articles';

const BASE = 'https://example.com'; // ★独自ドメインに差し替え

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, priority: 1 },
    { url: `${BASE}/articles` },
    { url: `${BASE}/about` },
    { url: `${BASE}/privacy` },
    ...ARTICLES.map((a) => ({ url: `${BASE}/articles/${a.slug}` })),
  ];
}
