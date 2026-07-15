'use client';

import { TOOLS, type ToolId } from '@/lib/tools';
import { AffiliateLink } from './AffiliateLink';

export type CardKind = 'honest' | 'pick' | 'upsell';

const TAG: Record<CardKind, string> = {
  honest: '無料で足ります',
  pick: 'あなたに合うのは',
  upsell: '足りなくなったら',
};

export function ToolCard({
  id,
  why,
  kind,
  subid,
}: {
  id: ToolId;
  why: string;
  kind: CardKind;
  subid?: string;
}) {
  const tool = TOOLS[id];

  return (
    <article className={`card ${kind}`}>
      <div className="tag">{TAG[kind]}</div>
      <h3 className="name">{tool.name}</h3>
      <p className="kind">{tool.kind}</p>

      {/* なぜこれが選ばれたか。ルールベースなので必ず説明できる。 */}
      <p className="why">{why}</p>

      <ul className="facts">
        {tool.facts.map((f, i) => (
          <li key={i} className={f.tone ?? 'plain'}>
            {f.text}
          </li>
        ))}
      </ul>

      {/* ★ここが堀。埋まっていないうちは、埋まっていないと正直に書く。 */}
      {tool.review ? (
        <div className="review">
          <div className="review-h">実際に使ってみて</div>
          <p>{tool.review}</p>
        </div>
      ) : (
        <div className="review empty">
          実使用レビューは準備中です。契約して使ってから書きます。
          <br />
          使っていないものを「使った」とは書きません。
        </div>
      )}

      <AffiliateLink tool={tool} subid={subid} />
    </article>
  );
}
