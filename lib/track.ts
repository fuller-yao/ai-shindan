/**
 * 計測。
 *
 * Plausible / Umami / GA4 のどれを入れても動くように、
 * 「あれば送る、無ければ何もしない」という書き方にしてある。
 * 解析ツールを決めるまでは、何も入れなくてよい（エラーにならない）。
 *
 * 取るべきもの:
 *   - diagnosis_start   : 診断を始めた
 *   - diagnosis_answer  : どの設問で何を答えたか（＝どこで離脱するか分かる）
 *   - diagnosis_done    : 最後まで答えた
 *   - affiliate_click   : 収益リンクを踏んだ（subid付き）
 */
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Props }) => void;
    umami?: { track: (event: string, data?: Props) => void };
    gtag?: (cmd: string, event: string, params?: Props) => void;
  }
}

export function track(event: string, props: Props = {}): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.plausible) window.plausible(event, { props });
    else if (window.umami) window.umami.track(event, props);
    else if (window.gtag) window.gtag('event', event, props);
    else if (process.env.NODE_ENV === 'development') {
      // 開発中は、何が飛ぶはずだったかコンソールで見える
      console.debug('[track]', event, props);
    }
  } catch {
    /* 計測でサイトを落とさない */
  }
}
