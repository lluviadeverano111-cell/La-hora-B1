import { useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, Volume2, XCircle } from 'lucide-react';
import type { InlineDrill } from '../data/lessonData';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface MicroDrillCardProps {
  region: Region;
  title: string;
  drills: InlineDrill[];
  exerciseNumber?: number;
}

export function MicroDrillCard({ region, title, drills, exerciseNumber }: MicroDrillCardProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const answeredCount = drills.filter((d) => answers[d.id] !== undefined).length;
  const correctCount = drills.filter((d) => answers[d.id] === d.correct).length;

  const pick = (drill: InlineDrill, opt: string) => {
    setAnswers((prev) => ({ ...prev, [drill.id]: opt }));
    playFeedbackTone(opt === drill.correct ? 'correct' : 'wrong');
  };

  const handleShowSolution = () => {
    const solved: Record<string, string> = {};
    drills.forEach((d) => {
      solved[d.id] = d.correct;
    });
    setAnswers(solved);
    playFeedbackTone('correct');
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          {exerciseNumber !== undefined && (
            <span className="mr-2 font-mono-num text-[#DB2777]">{exerciseNumber}.</span>
          )}
          {title}
        </h3>
        {answeredCount > 0 && (
          <span className="font-mono-num text-sm font-bold text-[#6D28D9]">
            {correctCount} / {drills.length}
          </span>
        )}
      </div>

      <div className="divide-y divide-[#F2E7F7]">
        {drills.map((d, i) => {
          const picked = answers[d.id];
          const isAnswered = picked !== undefined;
          const isRight = isAnswered && picked === d.correct;
          const isWrong = isAnswered && picked !== d.correct;
          const fullSentence = `${d.before}${d.correct}${d.after}`.replace(/\s+/g, ' ').trim();

          return (
            <div key={d.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-medium text-[#886EA3]">
                  {i + 1}. {d.ruCue}
                </p>
                <button
                  type="button"
                  onClick={() => speakSpanish(fullSentence, { rate: 0.93, region })}
                  aria-label={`Прослушать предложение ${i + 1}`}
                  className="cursor-pointer text-[#7C3AED] hover:text-[#5B21B6]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-1.5 text-base font-medium leading-relaxed text-[#241138]">
                {d.before}
                <span
                  className={`mx-1 inline-block rounded-md px-2 py-0.5 font-semibold ${
                    isRight
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : isWrong
                        ? 'bg-[#FFE4E6] text-[#BE123C]'
                        : 'bg-[#FEF9C3] text-[#854D0E]'
                  }`}
                >
                  {picked ?? '___'}
                </span>
                {d.after}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {d.options.map((opt) => {
                  const active = picked === opt;
                  let cls = 'border-[#EADBF0] bg-[#FDFBFE] text-[#241138] hover:border-[#C084FC]';
                  if (active && opt === d.correct) {
                    cls = 'border-[#16A34A] bg-[#F0FDF4] text-[#15803D]';
                  } else if (active && opt !== d.correct) {
                    cls = 'border-[#E11D48] bg-[#FFF1F2] text-[#BE123C]';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => pick(d, opt)}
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
                  {d.tip}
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
          onClick={handleReset}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EADBF0] px-4 py-2.5 text-sm font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
        >
          <RotateCcw className="h-4 w-4" />
          Сбросить
        </button>
      </div>
    </div>
  );
}
