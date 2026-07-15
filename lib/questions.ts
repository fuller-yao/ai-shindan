export type Answers = {
  what: 'web' | 'person' | 'itv' | 'memo';
  vol: 'tiny' | 'mid' | 'big' | 'huge';
  pay: 'zero' | 'cheap' | 'ok' | 'buy';
  who: 'solo' | 'team';
  hand: 'easy' | 'mid' | 'cli';
};

export type QuestionKey = keyof Answers;

export type Question = {
  key: QuestionKey;
  q: string;
  opts: { v: string; label: string; sub?: string }[];
};

export const QUESTIONS: Question[] = [
  {
    key: 'what',
    q: '何を録りたいですか？',
    opts: [
      { v: 'web', label: 'Web会議', sub: 'Zoom・Teams・Google Meet' },
      { v: 'person', label: '対面の会議・商談', sub: '会議室、打ち合わせ、営業先' },
      { v: 'itv', label: 'インタビュー・取材', sub: '1対1でじっくり話を聞く' },
      { v: 'memo', label: '自分用の音声メモ', sub: '思いついたことを声で残す' },
    ],
  },
  {
    key: 'vol',
    q: '月にどれくらい録りますか？',
    opts: [
      { v: 'tiny', label: '月2時間くらいまで', sub: '週1回、短い打ち合わせがある程度' },
      { v: 'mid', label: '月5〜10時間', sub: '週に1〜2回、1時間の会議' },
      { v: 'big', label: '月30時間くらい', sub: 'ほぼ毎日、会議がある' },
      { v: 'huge', label: 'それ以上／読めない', sub: 'とにかく多い' },
    ],
  },
  {
    key: 'pay',
    q: 'お金はどこまで出せますか？',
    opts: [
      { v: 'zero', label: '無料で済ませたい' },
      { v: 'cheap', label: '月1,000〜2,000円なら', sub: 'コーヒー数杯分' },
      { v: 'ok', label: '月3,000円以上でも、時間が浮くなら' },
      { v: 'buy', label: '買い切りの機材にならお金を出せる', sub: '毎月払うのは嫌い' },
    ],
  },
  {
    key: 'who',
    q: '使うのは？',
    opts: [
      { v: 'solo', label: '自分だけ' },
      { v: 'team', label: 'チームで共有したい', sub: '議事録を人に見せる・一緒に直す' },
    ],
  },
  {
    key: 'hand',
    q: 'パソコンの設定は得意ですか？',
    opts: [
      { v: 'easy', label: 'とにかく簡単なのがいい', sub: '設定で迷いたくない' },
      { v: 'mid', label: '人並み', sub: '説明を読めば、だいたいできる' },
      {
        v: 'cli',
        label: '得意。自分でプログラムを動かせる',
        sub: 'Python や Docker を触ったことがある',
      },
    ],
  },
];
