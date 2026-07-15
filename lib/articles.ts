/**
 * 記事の一覧。
 * 新しい記事を書いたら、app/articles/<slug>/page.mdx を作って、ここに1行足す。
 * sitemap も記事一覧も自動で追従します。
 */
export type Article = {
  slug: string;
  title: string;
  desc: string;
  date: string;
};

export const ARTICLES: Article[] = [
  {
    slug: 'notta-free-plan',
    title: 'Nottaの無料プランで、会議の議事録は作れるのか？（実際に試した）',
    desc: '「無料で議事録」を狙う人が、必ずぶつかる壁の話。',
    date: '2026-07-12',
  },
];
