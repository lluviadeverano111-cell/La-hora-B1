import { useState } from 'react';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, Award } from 'lucide-react';
import type { RegionalLessonContent } from '../data/lessonData';
import { formatDigital } from '../utils/spanishTime';
import { playFeedbackTone } from '../utils/audio';
import { AnalogClockSvg } from './InteractiveClockSection';

interface AnswerRecord {
  questionId: string;
  selected: number[];
  isCorrect: boolean;
}

interface FinalQuizSectionProps {
  content: RegionalLessonContent;
}

export function FinalQuizSection({ content }: FinalQuizSectionProps) {
  const questions = content.finalQuiz;
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];

  const saveRecord = (nextSelected: number[], ok: boolean) => {
    setRecords((prev) => {
      const filtered = prev.filter((r) => r.questionId !== q.id);
      return [...filtered, { questionId: q.id, selected: nextSelected, isCorrect: ok }];
    });
  };

  const handleOptionClick = (optionIdx: number) => {
    if (done) return;

    if (!q.multiSelect) {
      const nextSelected = [optionIdx];
      const ok = q.correctIndices.includes(optionIdx);
      setSelected(nextSelected);
      setDone(true);
      playFeedbackTone(ok ? 'correct' : 'wrong');
      saveRecord(nextSelected, ok);
      return;
    }

    // Multi-select: immediate green/red feedback on every clicked option
    if (selected.includes(optionIdx)) return;
    const nextSelected = [...selected, optionIdx];
    const isOptRight = q.correctIndices.includes(optionIdx);
    setSelected(nextSelected);
    playFeedbackTone(isOptRight ? 'correct' : 'wrong');

    const allCorrectFound = q.correctIndices.every((ci) => nextSelected.includes(ci));
    if (allCorrectFound) {
      const hadTrap = nextSelected.some((si) => !q.correctIndices.includes(si));
      setDone(true);
      saveRecord(nextSelected, !hadTrap);
    }
  };

  const handleFinishMultiEarly = () => {
    const allCorrectFound = q.correctIndices.every((ci) => selected.includes(ci));
    const hadTrap = selected.some((si) => !q.correctIndices.includes(si));
    setDone(true);
    saveRecord(selected, allCorrectFound && !hadTrap);
  };

  const handleNext = () => {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
      setSelected([]);
      setDone(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIdx(0);
    setSelected([]);
    setDone(false);
    setRecords([]);
    setFinished(false);
  };

  const score = records.filter((r) => r.isCorrect).length;
  const currentRecord = records.find((r) => r.questionId === q.id);
  const currentWasPerfect = currentRecord?.isCorrect ?? false;

  return (
    <section id="test" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
          10. Итоговый тест
        </h2>
        {!finished && (
          <p className="font-mono-num text-sm font-semibold text-[#634B7A]">
            {idx + 1} / {questions.length}
          </p>
        )}
      </div>

      {finished ? (
        <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-10">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#F0E4F5] pb-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FEF08A] text-[#241138]">
                <Award className="h-8 w-8" />
              </div>
              <div>
                <p className="font-mono-num text-3xl font-bold text-[#241138]">
                  {score} из {questions.length}
                </p>
                <p className="mt-1 text-base text-[#634B7A]">
                  {score >= questions.length - 2
                    ? 'Отличный результат.'
                    : score >= Math.ceil(questions.length * 0.65)
                      ? 'Хорошо — посмотри пару ошибок ниже.'
                      : 'Разбери ошибки ниже и пройди ещё раз.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#DB2777] px-5 py-3 text-sm font-bold text-white hover:bg-[#BE185D]"
            >
              <RotateCcw className="h-4 w-4" />
              Пройти заново
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {questions.map((item, i) => {
              const rec = records.find((r) => r.questionId === item.id);
              const ok = rec?.isCorrect ?? false;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl p-4 text-sm ${
                    ok ? 'bg-[#F0FDF4] text-[#14532D]' : 'bg-[#FFF1F2] text-[#881337]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {ok ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
                    )}
                    <div>
                      <p className="font-bold">
                        {i + 1}. {item.prompt}
                      </p>
                      {!ok && <p className="mt-1 opacity-90">{item.explanation}</p>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
          <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-[#F4EAF8]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#DB2777] via-[#7C3AED] to-[#FACC15] transition-transform duration-300"
              style={{
                width: '100%',
                transform: `scaleX(${(idx + (done ? 1 : 0)) / questions.length})`,
                transformOrigin: 'left',
              }}
            />
          </div>

          <div className={`grid gap-8 ${q.clock ? 'lg:grid-cols-12' : ''}`}>
            {q.clock && (
              <div className="flex flex-col items-center justify-center rounded-2xl bg-[#FAF5FC] p-5 lg:col-span-4">
                <AnalogClockSvg hours24={q.clock.hour24} minutes={q.clock.minute} size={190} />
                <span className="mt-3 font-mono-num text-xl font-bold text-[#241138]">
                  {formatDigital(q.clock.hour24, q.clock.minute)}
                </span>
              </div>
            )}

            <div className={q.clock ? 'lg:col-span-8' : ''}>
              <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[#9333EA]">
                <span>
                  {q.multiSelect
                    ? `Несколько верных вариантов (${q.correctIndices.length})`
                    : 'Один верный вариант'}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold leading-snug text-[#241138]">
                {q.prompt}
              </h3>
              {q.subPrompt && <p className="mt-1.5 text-sm text-[#634B7A]">{q.subPrompt}</p>}

              <div className="mt-5 space-y-2.5">
                {q.options.map((opt, optionIdx) => {
                  const isPicked = selected.includes(optionIdx);
                  const isRight = q.correctIndices.includes(optionIdx);

                  let boxClass =
                    'border-[#EADBF0] bg-[#FDFBFE] text-[#241138] hover:border-[#C084FC]';
                  let stateTag: string | null = null;

                  if (isPicked) {
                    if (isRight) {
                      boxClass = 'border-[#16A34A] bg-[#F0FDF4] text-[#14532D]';
                      stateTag = 'Верно';
                    } else {
                      boxClass = 'border-[#E11D48] bg-[#FFF1F2] text-[#881337]';
                      stateTag = 'Ловушка';
                    }
                  } else if (done) {
                    if (isRight) {
                      boxClass = 'border-[#CA8A04] bg-[#FEFCE8] text-[#713F12]';
                      stateTag = 'Верно';
                    } else {
                      boxClass = 'border-[#F2E7F7] bg-white text-[#957CAD] opacity-65';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={done || isPicked}
                      onClick={() => handleOptionClick(optionIdx)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-colors disabled:cursor-default ${boxClass}`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center border text-xs ${
                            q.multiSelect ? 'rounded' : 'rounded-full'
                          } ${
                            isPicked && isRight
                              ? 'border-[#16A34A] bg-[#16A34A] text-white'
                              : isPicked && !isRight
                                ? 'border-[#E11D48] bg-[#E11D48] text-white'
                                : 'border-[#C9B3D9] bg-white'
                          }`}
                        >
                          {isPicked ? (isRight ? '✓' : '✕') : ''}
                        </span>
                        <span>{opt}</span>
                      </span>

                      {stateTag && (
                        <span className="shrink-0 text-xs font-bold">{stateTag}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {done && (
                <div
                  className={`mt-5 flex items-start gap-2.5 rounded-xl p-4 text-sm ${
                    currentWasPerfect
                      ? 'bg-[#F0FDF4] text-[#14532D]'
                      : 'bg-[#FEFCE8] text-[#713F12]'
                  }`}
                >
                  {currentWasPerfect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#CA8A04]" />
                  )}
                  <p>{q.explanation}</p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {!done && q.multiSelect && selected.length > 0 && (
                  <button
                    type="button"
                    onClick={handleFinishMultiEarly}
                    className="cursor-pointer rounded-xl bg-[#FEFCE8] px-5 py-2.5 text-sm font-semibold text-[#854D0E] hover:bg-[#FEF08A]"
                  >
                    Показать все верные
                  </button>
                )}

                {done && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#241138] px-6 py-3 text-sm font-bold text-[#FDE047] transition-colors hover:bg-[#3B1E5C]"
                  >
                    {idx + 1 < questions.length ? 'Следующий вопрос' : 'Показать результат'}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
