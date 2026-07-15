import type { Answers } from './questions';
import type { ToolId } from './tools';

/**
 * 診断ロジック。
 *
 * 原則（崩さない）:
 *  1. 無料で足りる人には、無料を「1番目」に出す。報酬が0円でも降格させない。
 *  2. 選ばれた理由(why)を必ず添える。説明できない推薦はしない。
 *  3. 対面で録りたい人にNottaのWeb版を出さない。
 *     → 正直な推奨が、そのまま「PC限定・スマホ申込は否認」の回避になる。
 */

export type Pick = { id: ToolId; why: string };

export type Result = {
  /** 結果の見出し。「無料で足ります」と言うべき時は、そう言う。 */
  verdict: string;
  /** 無料で足りる、と正直に言う枠。報酬は0円。 */
  honest: Pick[];
  /** その人に本当に合う本命。 */
  picks: Pick[];
  /** 「無料/いまの構成の上限に当たったら」枠。 */
  upsell: Pick[];
  isFree: boolean;
};

export function match(a: Answers): Result {
  const picks: Pick[] = [];
  const honest: Pick[] = [];
  const upsell: Pick[] = [];

  const meeting = a.what === 'web' || a.what === 'person' || a.what === 'itv';
  const offline = a.what === 'person' || a.what === 'itv';

  // ── 無料で足りる：音声メモ × 少量 ──────────────────
  if (a.what === 'memo' && a.vol === 'tiny') {
    honest.push({
      id: 'gdocs',
      why: '自分用の音声メモを、月2時間ほど。これならブラウザだけで足ります。',
    });
    honest.push({
      id: 'notta_free',
      why: '1回3分の壁がありますが、音声メモなら3分で足りることがほとんどです。',
    });
    return {
      verdict: '無料で足ります。お金を払う必要はありません。',
      honest,
      picks,
      upsell,
      isFree: true,
    };
  }

  // ── 無料で足りる：自分でプログラムを動かせる ──────────
  if (a.pay === 'zero' && a.hand === 'cli') {
    honest.push({
      id: 'whisper',
      why: '「無料で済ませたい」＋「自分でプログラムを動かせる」。この組み合わせに、勝てる有料ツールはほぼありません。',
    });
    if (meeting) {
      upsell.push({
        id: 'notta_paid',
        why: 'ただし、会議中にリアルタイムで文字にしたいならWhisperでは無理です。そこだけが有料の出番。',
      });
    }
    return {
      verdict: '無料で足ります。自分でプログラムを動かせるなら、これが一番強い手です。',
      honest,
      picks,
      upsell,
      isFree: true,
    };
  }

  // ── 無料では足りない：正直に言う ────────────────────
  if (a.pay === 'zero' && meeting) {
    honest.push({
      id: 'notta_free',
      why: '無料プランは1回3分まで。会議は録れません。「無料で議事録」は、ここで必ず詰まります。',
    });
    upsell.push(
      a.hand === 'cli'
        ? { id: 'whisper', why: 'どうしても0円なら、Whisperを自分で動かす道があります。' }
        : {
            id: 'notta_paid',
            why: '会議を録るなら、ここが最低ライン。年払いなら月1,185円です。',
          }
    );
    return {
      verdict: '正直に言います。無料では足りません。',
      honest,
      picks,
      upsell,
      isFree: false,
    };
  }

  // ── 対面・取材 → ハードウェア ────────────────────────
  // （収益の都合ではなく、本当にそう。PC限定のSaaSはここでは間違い）
  if (offline) {
    if (a.pay === 'buy' || a.pay === 'cheap') {
      picks.push({
        id: 'notta_memo',
        why: '買い切りで、毎月300分は無料で使える。月額を払い続けたくないあなたに一番近い形です。',
      });
      picks.push({
        id: 'plaud',
        why: 'AIボイスレコーダーの定番。対面の商談・取材で実績があります。',
      });
    } else {
      picks.push({
        id: 'plaud',
        why: '対面の会議・インタビューを、まるごと任せられます。',
      });
      picks.push({
        id: 'notta_memo',
        why: '28gのカード型。財布に入れて持ち歩けます。',
      });
    }
    if (a.hand === 'easy') {
      picks.push({
        id: 'zenchord',
        why: '「設定で迷いたくない」なら、耳に着けるだけのイヤホン型が一番迷いません。',
      });
    }
    if (a.what === 'itv' && (a.vol === 'big' || a.vol === 'huge')) {
      upsell.push({
        id: 'notta_brain',
        why: '取材が月30時間。録った後の「あの発言どこだっけ」を探す時間のほうが、そのうち重くなります。',
      });
    }
    return {
      verdict: '対面で録るなら、ソフトではなく「録る機械」です。',
      honest,
      picks,
      upsell,
      isFree: false,
    };
  }

  // ── Web会議 → Notta Web版 ──────────────────────────
  if (a.what === 'web') {
    let verdict: string;
    if (a.who === 'team') {
      verdict = 'Web会議をチームで。Nottaのビジネスプランが素直です。';
      picks.push({
        id: 'notta_paid',
        why: 'チームで共有するなら、ビジネスプラン（年払いで月2,508円/人）。同じNottaの上位プランです。',
      });
    } else if (a.vol === 'tiny') {
      verdict = '量が少ないので、いちばん安く済ませられます。';
      picks.push({
        id: 'notta_paid',
        why: '月2時間なら、プレミアムの月1,800分は使い切れません。年払いにして月1,185円に抑えるのが正解です。',
      });
      honest.push({
        id: 'notta_free',
        why: '念のため書いておきます。無料プランは1回3分まで。会議には使えません。',
      });
    } else {
      verdict = 'Web会議を自動で録る。ここは選択肢がはっきりしています。';
      picks.push({
        id: 'notta_paid',
        why: 'ZoomやTeamsに入れておけば、あとは勝手に文字起こしと要約まで終わります。',
      });
    }

    if (a.vol === 'big' || a.vol === 'huge') {
      upsell.push({
        id: 'notta_brain',
        why: '月30時間ぶんの議事録は、溜まると探せなくなります。読み返すのがしんどくなったら、ここ。',
      });
    }
    if (a.pay === 'buy') {
      picks.push({
        id: 'notta_memo',
        why: '「毎月払うのは嫌い」とのことなので、買い切りも置いておきます。PCにつなげばWeb会議も録れます。',
      });
    }
    return { verdict, honest, picks, upsell, isFree: false };
  }

  // ── 音声メモだが量が多い ────────────────────────────
  picks.push({
    id: 'notta_paid',
    why: '月120分の無料枠はすぐ尽きます。プレミアムなら月1,800分。',
  });
  if (a.pay === 'buy') {
    picks.push({
      id: 'notta_memo',
      why: '買い切り派なら、カード型を持ち歩いて思いついた瞬間に押すのが速いです。',
    });
  }
  if (a.hand === 'cli') {
    honest.push({
      id: 'whisper',
      why: '自分でプログラムを動かせるなら、無料で回す道もあります。',
    });
  }
  return {
    verdict: '音声メモですが、量が多いですね。',
    honest,
    picks,
    upsell,
    isFree: false,
  };
}

/**
 * 回答からトラッキング用の subid を作る。
 * アフィリンクに付けておくと、後から
 * 「どの回答パターンが実際に収益になったか」を遡れる。
 */
export function subid(a: Partial<Answers>, toolId: ToolId): string {
  return [a.what, a.vol, a.pay, a.who, a.hand, toolId].filter(Boolean).join('-');
}
