import Link from 'next/link';
import { ARTICLES } from '@/lib/articles';

export const metadata = { title: '記事' };

export default function Articles() {
  return (
    <main className="prose">
      <h1>記事</h1>
      <ul className="artlist">
        {ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link href={`/articles/${a.slug}`}>{a.title}</Link>
            <p>{a.desc}</p>
            <time>{a.date}</time>
          </li>
        ))}
      </ul>
    </main>
  );
}
