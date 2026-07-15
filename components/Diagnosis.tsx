'use client';

import { useState } from 'react';
import { QUESTIONS, type Answers } from '@/lib/questions';
import { match, subid as makeSubid } from '@/lib/match';
import { ToolCard } from './ToolCard';
import { track } from '@/lib/track';

export function Diagnosis() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});

  const done = step >= QUESTIONS.length;
  const result = done ? match(answers as Answers) : null;

  function choose(key: keyof Answers, value: string, label: string) {
    if (step === 0) track('diagnosis_start');
    track('diagnosis_answer', { step: step + 1, key, value });

    const next = { ...answers, [key]: value } as Partial<Answers>;
    setAnswers(next);
    setStep((s) => s + 1);

    if (step + 1 >= QUESTIONS.length) {
      track('diagnosis_done', {
        path: Object.values(next).join('-'),
      });
    }
    // labelは回答表示に使うのでStateから引く（下のrenderで参照）
    void label;
  }

  function reset() {
    setStep(0);
    setAnswers({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function labelOf(key: keyof Answers): string {
    const q = QUESTIONS.find((x) => x.key === key)!;
    return q.opts.find((o) => o.v === answers[key])?.label ?? '';
  }

  return (
    <>
      <div className="tape">
        {QUESTIONS.slice(0, step + 1).map((q, i) => {
          const answered = i < step;
          return (
            <div key={q.key}>
              <section className="line">
                <div className="who sys">診断</div>
                <p className="q">{q.q}</p>

                {!answered && (
                  <div className="opts">
                    {q.opts.map((o) => (
                      <button
                        key={o.v}
                        className="opt"
                        onClick={() => choose(q.key, o.v, o.label)}
                      >
                        {o.label}
                        {o.sub && <small>{o.sub}</small>}
                      </button>
                    ))}
                  </div>
                )}
              </section>

              {answered && (
                <section className="line">
                  <div className="who you">あなた</div>
                  <p className="said">{labelOf(q.key)}</p>
                </section>
              )}
            </div>
          );
        })}
      </div>

      {result && (
        <section className="summary">
          <div className="sum-head">
            <span className="sq" />
            要約
          </div>

          <p className={`verdict ${result.isFree ? 'free' : ''}`}>{result.verdict}</p>

          {result.honest.map((p) => (
            <ToolCard
              key={p.id}
              id={p.id}
              why={p.why}
              kind="honest"
              subid={makeSubid(answers, p.id)}
            />
          ))}
          {result.picks.map((p) => (
            <ToolCard
              key={p.id}
              id={p.id}
              why={p.why}
              kind="pick"
              subid={makeSubid(answers, p.id)}
            />
          ))}
          {result.upsell.map((p) => (
            <ToolCard
              key={p.id}
              id={p.id}
              why={p.why}
              kind="upsell"
              subid={makeSubid(answers, p.id)}
            />
          ))}

          <button className="again" onClick={reset}>
            もう一度、最初から
          </button>
        </section>
      )}
    </>
  );
}
