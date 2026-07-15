# 文字起こしツール診断

Next.js（App Router）。全ページ静的生成。DBなし。

---

## 動かす

```bash
npm install
npm run dev      # http://localhost:3000
```

## 公開する（Vercel／無料）

1. GitHubにこのリポジトリをpush
2. [vercel.com](https://vercel.com) でGitHubを連携 → このリポジトリを選ぶ
3. 設定はいじらず Deploy（Next.jsは自動認識される）

`https://〇〇.vercel.app` が発行されます。**この時点でA8の提携審査に出せます。**
独自ドメインは後から足せます（買ったら下の「★」を全部差し替える）。

★ドメインを差し替える場所（3ヶ所）：
- `app/layout.tsx` の `metadataBase`
- `app/sitemap.ts` の `BASE`
- `app/robots.ts` の `sitemap`

---

## ★収益リンクの入れ方（提携が通ったら）

`lib/tools.ts` を開いて、`affiliate.link` の `null` をA8のリンクに置き換えるだけ。

```ts
affiliate: {
  asp: 'a8',
  payout: '新規有料プラン契約の30%',
  approvalRate: 79.1,
  pcOnly: true,
  link: null,          // ← ここにA8のリンクを貼る
}
```

**`link` が `null` の間は、公式サイトへのリンクが出ます**（成果の出ないリンクを踏ませない）。
リンクを入れた瞬間、診断・カード・PR表記・クリック計測が全部そこを向きます。

### リンクは必ず `<AffiliateLink>` 経由で

生の `<a href="...">` でアフィリリンクを書かないこと。
`components/AffiliateLink.tsx` に **PR表記（ステマ規制対応）が内蔵**されています。
このコンポーネントを使う限り、表記漏れは起きません。

---

## ★レビューの書き方（ここが堀）

`lib/tools.ts` の `review: ''` を埋める。

空のままだと、カードに「実使用レビューは準備中です。使っていないものを『使った』とは書きません」と出ます。
**嘘をつかない設計です。** 埋めれば、そのまま結果カードに出ます。

---

## 記事を足す

1. `app/articles/<slug>/page.mdx` を作る
2. `lib/articles.ts` に1行足す

記事一覧とsitemapが自動で追従します。

---

## 計測

`lib/track.ts` は「解析ツールがあれば送る、無ければ何もしない」設計。
Plausible / Umami / GA4 のどれを入れても動きます（今は何も入れなくてOK）。

取れるもの：

| イベント | 分かること |
|---|---|
| `diagnosis_start` | 診断を始めた人数 |
| `diagnosis_answer` | **どの設問で離脱したか** |
| `diagnosis_done` | 最後まで答えた人数 |
| `affiliate_click` | 収益リンクのクリック（**subid付き**） |

`subid` には回答パターンが入ります（例：`web-mid-cheap-solo-easy-notta_paid`）。
A8の成果データと突き合わせれば、**どの回答をした人が実際に契約したか**まで遡れます。

---

## 構成

```
lib/tools.ts       ツールのデータ ＋ ★affiliateリンクの差し込み口
lib/questions.ts   設問
lib/match.ts       診断ロジック（ルールベース＝理由を説明できる）
lib/track.ts       計測
lib/articles.ts    記事の一覧

components/
  Diagnosis.tsx      診断本体
  ToolCard.tsx       結果カード
  AffiliateLink.tsx  ★PR表記が内蔵されたリンク

app/
  page.tsx                トップ（診断）
  articles/               記事
  about/                  運営者情報 ← ★名前と連絡先を書く
  privacy/                プライバシーポリシー
```

---

## 公開前にやること

- [ ] `app/about/page.tsx` に**名前（ハンドルネーム可）と連絡先**を書く ← 提携審査で見られる
- [ ] 最初の記事 `app/articles/notta-free-plan/page.mdx` の **★の箇所を埋める**
      （Nottaの無料プランを実際に試す。無料なので今日できる）
- [ ] Vercelにデプロイ
- [ ] A8の管理画面で、このサイトを**新しいサイトとして登録**
- [ ] Notta（プログラムID: s00000024524001）に**提携申請**
