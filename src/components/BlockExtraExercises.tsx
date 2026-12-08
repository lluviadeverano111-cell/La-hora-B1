import { useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, Volume2, XCircle, ArrowRight } from 'lucide-react';
import type { PrepositionFixItem, TimelinePairItem } from '../data/lessonData';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface PrepositionFixCardProps {
  region: Region;
  items: PrepositionFixItem[];
}

export function PrepositionFixCard({ region, items }: PrepositionFixCardProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const answeredCount = items.filter((item) => answers[item.id] !== undefined).length;
  const correctCount = items.filter((item) => answers[item.id] === item.correct).length;

  const pick = (item: PrepositionFixItem, val: string) => {
    setAnswers((prev) => ({ ...prev, [item.id]: val }));
    playFeedbackTone(val === item.correct ? 'correct' : 'wrong');
  };

  const handleShowSolution = () => {
    const solved: Record<string, string> = {};
    items.forEach((item) => {
      solved[item.id] = item.correct;
    });
    setAnswers(solved);
    playFeedbackTone('correct');
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">10.</span>Исправь ошибку
        </h3>
        {answeredCount > 0 && (
          <span className="font-mono-num text-sm font-bold text-[#6D28D9]">
            {correctCount} / {items.length}
          </span>
        )}
      </div>

      <div className="divide-y divide-[#F2E7F7]">
        {items.map((item, i) => {
          const picked = answers[item.id];
          const isAnswered = picked !== undefined;
          const isRight = isAnswered && picked === item.correct;
          const isWrong = isAnswered && picked !== item.correct;

          const parts = item.wrongSentence.split(item.wrongPart);

          return (
            <div key={item.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-medium text-[#886EA3]">
                  {i + 1}. {item.ruMeaning}
                </p>
                <button
                  type="button"
                  onClick={() => speakSpanish(item.fixedSentence, { rate: 0.92, region })}
                  aria-label="Прослушать верную фразу"
                  className="cursor-pointer text-[#7C3AED] hover:text-[#5B21B6]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-1.5 text-base font-medium text-[#241138]">
                {parts[0]}
                <span className="rounded bg-[#FFE4E6] px-1.5 py-0.5 text-[#BE123C] line-through decoration-2">
                  {item.wrongPart}
                </span>
                {parts[1]}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {item.options.map((opt) => {
                  const active = picked === opt;
                  let cls = 'border-[#EADBF0] bg-[#FDFBFE] text-[#241138] hover:border-[#C084FC]';
                  if (active && opt === item.correct) {
                    cls = 'border-[#16A34A] bg-[#F0FDF4] text-[#15803D]';
                  } else if (active && opt !== item.correct) {
                    cls = 'border-[#E11D48] bg-[#FFF1F2] text-[#BE123C]';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => pick(item, opt)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isRight && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Верно
                </p>
              )}
              {isWrong && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#BE123C]">
                  <XCircle className="h-3.5 w-3.5 shrink-0" />
                  {item.tip}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleShowSolution}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FEFCE8] px-4 py-2.5 text-sm font-semibold text-[#854D0E] hover:bg-[#FEF08A]"
        >
          <Eye className="h-4 w-4" />
          Ответы
        </button>
        <button
          type="button"
          onClick={() => setAnswers({})}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EADBF0] px-4 py-2.5 text-sm font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
        >
          <RotateCcw className="h-4 w-4" />
          Сбросить
        </button>
      </div>
    </div>
  );
}

interface TimelinePairCardProps {
  region: Region;
  items: TimelinePairItem[];
}

export function TimelinePairCard({ region, items }: TimelinePairCardProps) {
  const [firstAnswers, setFirstAnswers] = useState<Record<string, string>>({});
  const [secondAnswers, setSecondAnswers] = useState<Record<string, string>>({});

  const anyAnswered = items.some(
    (item) => firstAnswers[item.id] !== undefined || secondAnswers[item.id] !== undefined
  );
  const correctCount = items.filter(
    (item) =>
      firstAnswers[item.id] === item.firstCorrect &&
      secondAnswers[item.id] === item.secondCorrect
  ).length;

  const handleShowSolution = () => {
    const f: Record<string, string> = {};
    const s: Record<string, string> = {};
    items.forEach((item) => {
      f[item.id] = item.firstCorrect;
      s[item.id] = item.secondCorrect;
    });
    setFirstAnswers(f);
    setSecondAnswers(s);
    playFeedbackTone('correct');
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">1.</span>Прошлое и будущее по часам
        </h3>
        {anyAnswered && (
          <span className="font-mono-num text-sm font-bold text-[#6D28D9]">
            {correctCount} / {items.length}
          </span>
        )}
      </div>

      <div className="divide-y divide-[#F2E7F7]">
        {items.map((item) => {
          const fPicked = firstAnswers[item.id];
          const sPicked = secondAnswers[item.id];
          const fWrong = fPicked !== undefined && fPicked !== item.firstCorrect;
          const sWrong = sPicked !== undefined && sPicked !== item.secondCorrect;
          const bothRight = fPicked === item.firstCorrect && sPicked === item.secondCorrect;
          const anyWrong = fWrong || sWrong;
          const fullSentence = `${item.sentenceBefore}${item.firstCorrect}${item.sentenceMiddle}${item.secondCorrect}${item.sentenceAfter}`;

          return (
            <div key={item.id} className="py-5 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono-num text-xs font-bold">
                  <span className="rounded bg-[#F3E8FF] px-2 py-0.5 text-[#6D28D9]">
                    {item.timeEarlier}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#DB2777]" />
                  <span className="rounded bg-[#FCE7F3] px-2 py-0.5 text-[#BE185D]">
                    {item.timeLater}
                  </span>
                  <span className="font-sans font-medium text-[#765E91]">{item.ruContext}</span>
                </div>
                <button
                  type="button"
                  onClick={() => speakSpanish(fullSentence, { rate: 0.92, region })}
                  aria-label="Прослушать фразу"
                  className="cursor-pointer text-[#7C3AED] hover:text-[#5B21B6]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-y-2 text-base font-medium text-[#241138]">
                <span>{item.sentenceBefore}</span>
                <span className="mx-1.5 inline-flex gap-1 rounded-lg bg-[#FAF5FC] p-1">
                  {item.firstOptions.map((opt) => {
                    const active = fPicked === opt;
                    const ok = active && opt === item.firstCorrect;
                    const bad = active && opt !== item.firstCorrect;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setFirstAnswers((prev) => ({ ...prev, [item.id]: opt }));
                          playFeedbackTone(opt === item.firstCorrect ? 'correct' : 'wrong');
                        }}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-sm font-semibold transition-colors ${
                          ok
                            ? 'bg-[#16A34A] text-white'
                            : bad
                              ? 'bg-[#E11D48] text-white'
                              : 'bg-white text-[#4F3966] hover:bg-[#F3E8FF]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </span>
                <span>{item.sentenceMiddle}</span>
                <span className="mx-1.5 inline-flex gap-1 rounded-lg bg-[#FAF5FC] p-1">
                  {item.secondOptions.map((opt) => {
                    const active = sPicked === opt;
                    const ok = active && opt === item.secondCorrect;
                    const bad = active && opt !== item.secondCorrect;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setSecondAnswers((prev) => ({ ...prev, [item.id]: opt }));
                          playFeedbackTone(opt === item.secondCorrect ? 'correct' : 'wrong');
                        }}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-sm font-semibold transition-colors ${
                          ok
                            ? 'bg-[#16A34A] text-white'
                            : bad
                              ? 'bg-[#E11D48] text-white'
                              : 'bg-white text-[#4F3966] hover:bg-[#FCE7F3]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </span>
                <span>{item.sentenceAfter}</span>
              </div>

              {bothRight && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Верно
                </p>
              )}
              {anyWrong && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#BE123C]">
                  <XCircle className="h-3.5 w-3.5 shrink-0" />
                  {item.tip}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleShowSolution}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FEFCE8] px-4 py-2.5 text-sm font-semibold text-[#854D0E] hover:bg-[#FEF08A]"
        >
          <Eye className="h-4 w-4" />
          Ответы
        </button>
        <button
          type="button"
          onClick={() => {
            setFirstAnswers({});
            setSecondAnswers({});
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EADBF0] px-4 py-2.5 text-sm font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
        >
          <RotateCcw className="h-4 w-4" />
          Сбросить
        </button>
      </div>
    </div>
  );
}
