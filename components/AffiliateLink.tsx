'use client';

import type { Tool } from '@/lib/tools';
import { track } from '@/lib/track';

/**
 * ★アフィリエイトリンクは、必ずこのコンポーネント経由で描画すること。
 *
 *  理由:
 *   1. PR表記（ステマ規制対応）がこの中に埋まっている。
 *      生の <a href="アフィリリンク"> を書くと表記が漏れる。だから書かない。
 *   2. 提携審査が通っていない（link === null）間は、
 *      公式サイトへのリンクにフォールバックする。
 *      → 未提携の状態で成果の出ないリンクを踏ませない。
 *   3. クリックを計測する。どの回答パターンが収益になったか後で分かる。
 *
 * ★重要（A8のリンクは改変しない）:
 *   A8の広告リンクは a8mat= の形式で発行される。ここに独自のクエリを
 *   足すと成果が正しく計測されない恐れがあるため、URLは一切いじらない。
 *   回答パターン(subid)は自前の解析イベント側にだけ記録する。
 */
export function AffiliateLink({
  tool,
  subid,
}: {
  tool: Tool;
  subid?: string;
}) {
  const aff = tool.affiliate;
  const isLive = Boolean(aff?.link);

  // ★A8リンクはそのまま使う（改変しない）
  const href = isLive ? aff!.link! : tool.officialUrl;

  const onClick = () => {
    track(isLive ? 'affiliate_click' : 'official_click', {
      tool: tool.id,
      subid: subid ?? '',
    });
  };

  return (
    <div className="linkbox">
      <a
        className={isLive ? 'cta' : 'cta ghost'}
        href={href}
        target="_blank"
        rel={isLive ? 'sponsored noopener' : 'noopener'}
        onClick={onClick}
      >
        {tool.name} を見る
      </a>

      {/* A8のインプレッション計測用1x1画像。広告主から指定された素材の一部。 */}
      {isLive && aff!.impressionPixel && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={aff!.impressionPixel}
          width={1}
          height={1}
          alt=""
          aria-hidden="true"
          style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }}
        />
      )}

      {/* PR表記。リンクのすぐ隣。ここを消すと法令違反になります。 */}
      <p className="prnote">
        {isLive ? (
          <>広告リンクです（{aff!.asp.toUpperCase()}）。ここから購入・契約されると、当サイトに報酬が入ります。</>
        ) : (
          <>公式サイトへのリンクです。広告ではありません（報酬は発生しません）。</>
        )}
      </p>

      {/* Nottaは「PCのみ対象・スマホ申込は否認」。ユーザーにとっても事故なので必ず出す。 */}
      {isLive && aff!.pcOnly && (
        <p className="pcwarn">
          有料プランの申し込みは <b>PCのブラウザから</b> 行ってください。スマホアプリ内から課金すると、
          プランの扱いが変わることがあります。
        </p>
      )}
    </div>
  );
}
    });
  };

  return (
    <div className="linkbox">
      <a
        className={isLive ? 'cta' : 'cta ghost'}
        href={href}
        target="_blank"
        rel={isLive ? 'sponsored noopener' : 'noopener'}
        onClick={onClick}
      >
        {tool.name} を見る
      </a>

      {/* PR表記。リンクのすぐ隣。ここを消すと法令違反になります。 */}
      <p className="prnote">
        {isLive ? (
          <>広告リンクです（{aff!.asp.toUpperCase()}）。ここから契約されると、当サイトに報酬が入ります。</>
        ) : (
          <>公式サイトへのリンクです。広告ではありません（報酬は発生しません）。</>
        )}
      </p>

      {/* Nottaは「PCのみ対象・スマホ申込は否認」。ユーザーにとっても事故なので必ず出す。 */}
      {isLive && aff!.pcOnly && (
        <p className="pcwarn">
          有料プランの申し込みは <b>PCのブラウザから</b> 行ってください。スマホアプリ内から課金すると、
          プランの扱いが変わることがあります。
        </p>
      )}
    </div>
  );
}
