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
 *      勝手に公式サイトへのリンクにフォールバックする。
 *      → 未提携の状態で成果の出ないリンクを踏ませない。
 *   3. クリックを計測する。どの回答パターンが収益になったか後で分かる。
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

  const href = isLive
    ? subid
      ? `${aff!.link}${aff!.link!.includes('?') ? '&' : '?'}subid=${encodeURIComponent(subid)}`
      : aff!.link!
    : tool.officialUrl;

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
