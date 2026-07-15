'use client';

import { useState } from 'react';
import { track } from '@/lib/track';

/**
 * お問い合わせフォーム。
 *
 * メールアドレスを表に出さずに連絡を受けるための仕組み。
 * 送信の受け取りは外部サービス（Formspree など）に預ける。
 *
 * ★使い方:
 *   1. https://formspree.io で無料登録し、自分の「専用メール」を登録
 *      （このメールは訪問者には一切見えない）
 *   2. 発行された送信先URL（https://formspree.io/f/xxxxx）を
 *      下の ENDPOINT に貼る
 *   これだけで、送信内容が自分のメールに届くようになる。
 *
 * ENDPOINT が空の間は、送信ボタンを押しても送信されず、
 * 「準備中」と表示される（空打ちで問い合わせが消える事故を防ぐ）。
 */
const ENDPOINT = 'https://formspree.io/f/xojgvzno'; // ★ここにFormspreeの送信先URLを貼る

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const ready = ENDPOINT.length > 0;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ready) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    setState('sending');
    track('contact_submit');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setState('done');
        form.reset();
      } else {
        setState('error');
      }
    } catch {
      setState('error');
    }
  }

  if (!ready) {
    return (
      <div className="review empty" style={{ marginTop: 0 }}>
        お問い合わせフォームは準備中です。
        <br />
        （公開までに送信先を設定します）
      </div>
    );
  }

  if (state === 'done') {
    return (
      <div className="form-done">
        送信しました。ありがとうございます。内容を確認して、必要なら返信します。
      </div>
    );
  }

  return (
    <form className="contact" onSubmit={onSubmit}>
      <label>
        お名前（ニックネーム可）
        <input type="text" name="name" autoComplete="off" />
      </label>

      <label>
        返信先メールアドレス
        <input type="email" name="email" required autoComplete="off" />
        <small>返信が必要な場合のみ入力してください。こちらから第三者に共有することはありません。</small>
      </label>

      <label>
        お問い合わせ内容
        <textarea name="message" rows={6} required />
      </label>

      {/* 簡易スパム除け（人間には見えない。ボットが埋めたら弾く） */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />

      <button type="submit" className="cta" disabled={state === 'sending'}>
        {state === 'sending' ? '送信中…' : '送信する'}
      </button>

      {state === 'error' && (
        <p className="form-error">
          送信に失敗しました。時間をおいて、もう一度お試しください。
        </p>
      )}
    </form>
  );
}
