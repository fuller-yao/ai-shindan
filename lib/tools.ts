/**
 * ツールのデータ。
 *
 * ★ここが収益の差し込み口です。
 *   提携審査が通ったら affiliate.link に A8 のリンクを入れるだけで、
 *   診断もカードも記事も、全部そこを向きます。
 *
 * ★review は「実際に使ってから」自分の言葉で埋める場所です。
 *   ここだけは AI にも競合にも書けません。空のままでも動きますが、
 *   埋まっていないカードは「実使用レビュー準備中」と表示されます。
 */

export type ToolId =
  | 'notta_paid'
  | 'notta_free'
  | 'plaud'
  | 'notta_memo'
  | 'zenchord'
  | 'notta_brain'
  | 'whisper'
  | 'gdocs';

/** 成果条件。承認率を最も左右するので型で持つ。 */
export type ConfirmCondition =
  | 'paid'        // 有料プラン決済で確定
  | 'purchase'    // 商品購入で確定
  | 'free_signup'; // 無料登録で確定

export type Affiliate = {
  asp: 'a8' | 'moshimo' | 'accesstrade';
  payout: string;
  confirmCondition: ConfirmCondition;
  /** 承認率(%)。表面単価より優先してタイブレークに使う。 */
  approvalRate: number | null;
  /** 1クリックあたりの平均報酬額(円)。A8全体の平均値。 */
  epc: number | null;
  cookieDays: number | null;
  /** PC以外からの申込が否認されるか。true なら結果画面で必ず警告を出す。 */
  pcOnly: boolean;
  /** ★提携審査が通ったらここにリンクを入れる。null の間はリンクを描画しない。 */
  link: string | null;
  /** A8のインプレッション計測用1x1画像URL（任意）。リンク表示時に読み込む。 */
  impressionPixel?: string;
};

export type Fact = { text: string; tone?: 'plain' | 'warn' | 'bad' };

export type Tool = {
  id: ToolId;
  name: string;
  kind: string;
  /** 公式サイト。アフィリエイトが無くても必ず正直にリンクする。 */
  officialUrl: string;
  facts: Fact[];
  /** ★実際に使った感想。空文字なら「準備中」と表示される。 */
  review: string;
  affiliate: Affiliate | null;
};

export const TOOLS: Record<ToolId, Tool> = {
  notta_paid: {
    id: 'notta_paid',
    name: 'Notta（Web版・プレミアム）',
    kind: 'SaaS / 月額',
    officialUrl: 'https://www.notta.ai/',
    facts: [
      { text: '年払い 14,220円（月あたり1,185円）。月払いは約1,980円' },
      { text: '月1,800分・1回5時間まで。ZoomやTeamsに入れておけば自動で録る' },
      {
        text: '有料プランはPCのブラウザから申し込む（アプリ内課金は対象外）',
        tone: 'warn',
      },
    ],
    review: '',
    affiliate: {
      asp: 'a8',
      payout: '新規有料プラン契約の30%',
      confirmCondition: 'paid',
      approvalRate: 79.1,
      epc: 79.15,
      cookieDays: 90,
      pcOnly: true,
      link: null,
    },
  },

  notta_free: {
    id: 'notta_free',
    name: 'Notta フリープラン',
    kind: 'SaaS / 無料',
    officialUrl: 'https://www.notta.ai/',
    facts: [
      { text: '無料。月120分まで' },
      { text: '1回3分まで。30分の会議は録れません', tone: 'bad' },
      { text: '音声メモや、精度のお試しには十分' },
    ],
    review: '',
    affiliate: null,
  },

  plaud: {
    id: 'plaud',
    name: 'PLAUD',
    kind: 'ハードウェア / 買い切り',
    officialUrl: 'https://jp.plaud.ai/',
    facts: [
      { text: 'AIボイスレコーダー本体。買い切りなので月額はかからない' },
      { text: '対面の会議・商談・インタビュー向け。PC縛りなし' },
      {
        text: '販売台数世界No.1のAI議事録デバイスブランド（ユーロモニター調べ・2026年3月調査）',
      },
      { text: '価格と付属プランは、実機を買って確認してから追記する' },
    ],
    review: '',
    affiliate: {
      asp: 'a8',
      payout: '購入額の10〜13%（販売数で上がる）',
      confirmCondition: 'purchase',
      approvalRate: 62.6,
      epc: 56.82,
      cookieDays: 90,
      pcOnly: false,
      // 提携完了（2026-08）。素材ID:003 のテキストリンク。
      link: 'https://px.a8.net/svt/ejp?a8mat=4BA6DA+AM8B5E+5J4W+5YZ76',
      // A8のインプレッション計測用1x1画像。リンクを表示したら一緒に読み込む。
      impressionPixel: 'https://www13.a8.net/0.gif?a8mat=4BA6DA+AM8B5E+5J4W+5YZ76',
    },
  },

  notta_memo: {
    id: 'notta_memo',
    name: 'Notta Memo',
    kind: 'ハードウェア / 買い切り',
    officialUrl: 'https://shop.notta.ai/ja-jp',
    facts: [
      { text: 'カード型。28g・厚さ0.35cm。財布に入る' },
      { text: '買うと、毎月300分のPro機能が永久無料でついてくる' },
      { text: '対面向け。PC縛りなし' },
    ],
    review: '',
    affiliate: {
      asp: 'a8',
      payout: '購入額の10%',
      confirmCondition: 'purchase',
      approvalRate: 100,
      epc: 9.79,
      cookieDays: 90,
      pcOnly: false,
      link: null,
    },
  },

  zenchord: {
    id: 'zenchord',
    name: 'ZENCHORD 1',
    kind: 'ハードウェア / イヤホン',
    officialUrl: 'https://www.acaliesmart.jp/',
    facts: [
      { text: 'イヤホン型。Notta搭載。着けたまま録れる' },
      { text: '通話・Web会議・対面、どれも録れる' },
      { text: '耳に着けるのが平気な人向け' },
    ],
    review: '',
    affiliate: {
      asp: 'a8',
      payout: '購入額の7%',
      confirmCondition: 'purchase',
      approvalRate: 50,
      epc: null,
      cookieDays: 90,
      pcOnly: false,
      link: null,
    },
  },

  notta_brain: {
    id: 'notta_brain',
    name: 'Notta Brain',
    kind: 'SaaS / 月額',
    officialUrl: 'https://www.notta.ai/brain/',
    facts: [
      { text: '溜まった議事録・PDF・Excelを横断して調べ、資料まで作る' },
      { text: '「先月なんて決めたっけ」を探す時間が消える' },
      { text: 'PCのみ対象', tone: 'warn' },
    ],
    review: '',
    affiliate: {
      asp: 'a8',
      payout: '新規有料プラン契約の50%（キャンペーン中）',
      confirmCondition: 'paid',
      approvalRate: null,
      epc: null,
      cookieDays: 90,
      pcOnly: true,
      link: null,
    },
  },

  whisper: {
    id: 'whisper',
    name: 'Whisper（OpenAI・オープンソース）',
    kind: '自分で動かす / 無料',
    officialUrl: 'https://github.com/openai/whisper',
    facts: [
      { text: '完全無料。自分のPCで動かす' },
      { text: '自分でプログラムを動かせるなら、精度もコスパも最強' },
      { text: 'リアルタイムではない。会議中に自動で、はできません', tone: 'bad' },
    ],
    review: '',
    affiliate: null,
  },

  gdocs: {
    id: 'gdocs',
    name: 'Google ドキュメントの音声入力',
    kind: '無料',
    officialUrl: 'https://docs.google.com/',
    facts: [
      { text: '完全無料。ブラウザだけで動く' },
      { text: 'マイクに向かって話す用。録音ファイルは文字起こしできません', tone: 'bad' },
      { text: '自分ひとりの音声メモなら、これで足ります' },
    ],
    review: '',
    affiliate: null,
  },
};
