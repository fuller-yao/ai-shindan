import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'), // ★独自ドメインを取ったら差し替え
  title: {
    default: '文字起こしツール診断｜実際に使って選ぶ',
    template: '%s｜文字起こしツール診断',
  },
  description:
    '会議の文字起こし・議事録ツールを、5つの質問で選びます。無料で足りる人には、正直に「無料で足ります」と言います。実際に契約して使ったものだけを載せています。',
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: '文字起こしツール診断',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body suppressHydrationWarning>
        {/* suppressHydrationWarning:
            DarkReader等のブラウザ拡張が、Reactの前に<body>へ属性を足すことで
            出る hydration 警告を抑える。拡張が原因なので実害はなく、これが公式の対処法。
            サイト側のバグを隠すものではない（body要素の1階層だけに効く）。 */}
        {/* ステマ規制対応。全ページの最上部に出す。消さないこと。 */}
        <div className="pr-bar">本サイトはプロモーション（アフィリエイト広告）を含みます</div>

        <div className="wrap">
          <nav className="nav">
            <Link href="/" className="brand">文字起こしツール診断</Link>
            <div className="navlinks">
              <Link href="/articles">記事</Link>
              <Link href="/about">運営者</Link>
            </div>
          </nav>

          {children}

          <footer>
            <p>
              <b>扱う範囲</b>：いま扱っているのは、文字起こし・議事録だけです。
              実際に契約して使ったものしか載せないので、増えるのはゆっくりです。
            </p>
            <p>
              <b>広告について</b>：一部のリンクは広告（アフィリエイト）です。
              報酬の有無で順位は変えません。無料で足りる場合は、無料のものを1番目に出します。
            </p>
            <p className="footlinks">
              <Link href="/about">運営者情報</Link>
              <Link href="/privacy">プライバシーポリシー</Link>
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
