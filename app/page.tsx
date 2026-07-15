import { Diagnosis } from '@/components/Diagnosis';

export default function Home() {
  return (
    <>
      <header>
        <h1>
          会議を録りたい。<br />
          でも、<em>どれを選べばいい？</em>
        </h1>
        <p className="sub">
          5つ答えると、あなたに合う文字起こしツールが出ます。
          無料で足りる人には、正直に「無料で足ります」と言います。
        </p>
      </header>
      <main>
        <Diagnosis />
      </main>
    </>
  );
}
