import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2, XCircle, Eye } from 'lucide-react';
import { IMAGES, type RegionalLessonContent } from '../data/lessonData';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';
import { IllustratedFrame } from './IllustratedFrame';

interface PracticeProps {
  region: Region;
  content: RegionalLessonContent;
}

export function StoryClozeActivity({ region, content }: PracticeProps) {
  const segments = content.storySegments;
  const blanks = segments.filter((s) => s.type === 'blank');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [openBlankId, setOpenBlankId] = useState<string | null>(null);

  const answeredBlanks = blanks.filter((b) => b.id && answers[b.id] !== undefined);
  const wrongBlanks = answeredBlanks.filter((b) => b.id && answers[b.id] !== b.correct);
  const correctCount = blanks.filter((b) => b.id && answers[b.id] === b.correct).length;

  const handleSelect = (blankId: string, option: string, correct?: string) => {
    setAnswers((prev) => ({ ...prev, [blankId]: option }));
    setOpenBlankId(null);
    playFeedbackTone(option === correct ? 'correct' : 'wrong');
  };

  const handleShowSolution = () => {
    const solved: Record<string, string> = {};
    blanks.forEach((b) => {
      if (b.id && b.correct) solved[b.id] = b.correct;
    });
    setAnswers(solved);
    setOpenBlankId(null);
    playFeedbackTone('correct');
  };

  const handleReset = () => {
    setAnswers({});
    setOpenBlankId(null);
  };

  const fullCorrectStory = segments.map((s) => (s.type === 'text' ? s.content : s.correct)).join('');

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">2.</span>{content.storyTitle}
        </h3>
        <button
          type="button"
          onClick={() => speakSpanish(fullCorrectStory, { rate: 0.92, region })}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F5EEFC] px-3.5 py-2 text-xs font-semibold text-[#6D28D9] hover:bg-[#EADBF8]"
        >
          <Volume2 className="h-4 w-4" />
          Послушать
        </button>
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <IllustratedFrame
            src={IMAGES.train}
            alt="Поезд уходит со станции под часами"
            caption="Нажми на пропуск в тексте и выбери верный вариант."
            className="h-full"
            aspectClass="aspect-[4/3] lg:h-[calc(100%-44px)]"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <p className="text-base leading-9 text-[#241138] md:text-[17px]">
            {segments.map((seg, idx) => {
              if (seg.type === 'text') {
                return <span key={idx}>{seg.content}</span>;
              }
              const id = seg.id!;
              const picked = answers[id];
              const isAnswered = picked !== undefined;
              const isRight = isAnswered && picked === seg.correct;
              const isWrong = isAnswered && picked !== seg.correct;
              const isOpen = openBlankId === id;

              return (
                <span key={id} className="relative mx-1 inline-block align-baseline">
                  <button
                    type="button"
                    onClick={() => setOpenBlankId(isOpen ? null : id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-0.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#DB2777] ${
                      isRight
                        ? 'border-[#16A34A] bg-[#F0FDF4] text-[#15803D]'
                        : isWrong
                          ? 'border-[#E11D48] bg-[#FFF1F2] text-[#BE123C]'
                          : 'border-dashed border-[#DB2777] bg-[#FDF2F8] text-[#BE185D]'
                    }`}
                  >
                    {picked ?? 'выбрать…'}
                    {isRight && ' ✓'}
                    {isWrong && ' ✕'}
                  </button>

                  {isOpen && seg.options && (
                    <span className="absolute left-0 top-full z-20 mt-1.5 flex min-w-[240px] flex-col gap-1 rounded-xl border border-[#EADBF0] bg-white p-1.5 shadow-lg">
                      {seg.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelect(id, opt, seg.correct)}
                          className={`cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                            picked === opt
                              ? 'bg-[#6D28D9] text-white'
                              : 'text-[#241138] hover:bg-[#FAF5FC]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </span>
                  )}
                </span>
              );
            })}
          </p>

          {answeredBlanks.length > 0 && (
            <div className="space-y-2 rounded-xl bg-[#FAF5FC] p-4 text-sm">
              <p className="font-bold text-[#241138]">
                Верно: {correctCount} из {blanks.length}
              </p>
              {wrongBlanks.map((b) => (
                <p key={b.id} className="text-[#881337]">
                  <span className="font-semibold">{answers[b.id!]}</span> — {b.tip}
                </p>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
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
      </div>
    </div>
  );
}

export function MatchPairsActivity({ content }: Pick<PracticeProps, 'content'>) {
  const pairs = content.matchPairs;
  const shuffledRight = useMemo(
    () => [pairs[3], pairs[0], pairs[5], pairs[2], pairs[4], pairs[1]],
    [pairs]
  );

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);

  const handleRightClick = (rightId: string) => {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      setMatchedIds((prev) => [...prev, rightId]);
      setSelectedLeft(null);
      playFeedbackTone('correct');
    } else {
      setWrongFlash(rightId);
      playFeedbackTone('wrong');
      setTimeout(() => setWrongFlash(null), 550);
    }
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">4.</span>Соедини пары
        </h3>
        <div className="flex items-center gap-3 text-sm font-semibold text-[#634B7A]">
          <span className="font-mono-num">
            {matchedIds.length}/{pairs.length}
          </span>
          <button
            type="button"
            onClick={() => {
              setMatchedIds([]);
              setSelectedLeft(null);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#EADBF0] px-3 py-1.5 text-xs font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2.5">
          {pairs.map((item, i) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedLeft === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                onClick={() => {
                  setSelectedLeft(item.id);
                  playFeedbackTone('tick');
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                  isMatched
                    ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                    : isSelected
                      ? 'border-[#DB2777] bg-[#FDF2F8] text-[#9D174D]'
                      : 'border-[#EADBF0] bg-[#FDFBFE] text-[#241138] hover:border-[#C084FC]'
                }`}
              >
                <span>{item.left}</span>
                <span className="font-mono-num text-xs font-bold opacity-75">
                  {isMatched ? `#${i + 1} ✓` : `#${i + 1}`}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {shuffledRight.map((item) => {
            const pairNum = pairs.findIndex((p) => p.id === item.id) + 1;
            const isMatched = matchedIds.includes(item.id);
            const isWrong = wrongFlash === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleRightClick(item.id)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  isMatched
                    ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                    : isWrong
                      ? 'border-[#E11D48] bg-[#FFF1F2] text-[#BE123C]'
                      : selectedLeft
                        ? 'border-[#E9D5FF] bg-[#FAF5FF] text-[#241138] hover:border-[#7C3AED]'
                        : 'border-[#EADBF0] bg-white text-[#241138] hover:bg-[#FAF5FC]'
                }`}
              >
                <span className="italic">{item.right}</span>
                {isMatched && (
                  <span className="font-mono-num shrink-0 text-xs font-bold">#{pairNum} ✓</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {matchedIds.length === pairs.length && (
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#FEFCE8] px-4 py-3 text-sm font-semibold text-[#713F12]">
          <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
          {content.matchSuccessNote}
        </div>
      )}
    </div>
  );
}

export function SentenceBuilderActivity({ region, content }: PracticeProps) {
  const items = content.sentenceBuildItems;
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<string[]>([]);

  const item = items[idx];
  const remaining = item.tiles.filter((t) => !chosen.includes(t));
  const isComplete = chosen.length === item.correctOrder.length;
  const isCorrect = isComplete && chosen.every((t, i) => t === item.correctOrder[i]);
  const isWrong = isComplete && !isCorrect;

  const addTile = (tile: string) => {
    const next = [...chosen, tile];
    setChosen(next);
    if (next.length === item.correctOrder.length) {
      const ok = next.every((t, i) => t === item.correctOrder[i]);
      playFeedbackTone(ok ? 'correct' : 'wrong');
    } else {
      const posOk = tile === item.correctOrder[next.length - 1];
      playFeedbackTone(posOk ? 'tick' : 'wrong');
    }
  };

  const removeTile = (tile: string) => {
    setChosen((prev) => prev.filter((t) => t !== tile));
  };

  const switchItem = (nextIdx: number) => {
    setIdx(nextIdx);
    setChosen([]);
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">3.</span>Собери фразу
        </h3>
        <div className="flex gap-1.5">
          {items.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => switchItem(i)}
              className={`h-9 w-9 cursor-pointer rounded-lg font-mono-num text-sm font-bold transition-colors ${
                i === idx
                  ? 'bg-[#241138] text-[#FDE047]'
                  : 'bg-[#F5EEFC] text-[#634B7A] hover:bg-[#EADBF8]'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-base font-semibold text-[#241138]">{item.ruPrompt}</p>
        <span className="font-mono-num text-sm font-semibold text-[#DB2777]">{item.clockHint}</span>
      </div>

      <div className="min-h-[68px] rounded-xl border-2 border-dashed border-[#DFC7EA] bg-[#FDF9FC] p-3">
        {chosen.length === 0 ? (
          <p className="py-2 text-sm text-[#957CAD]">Нажимай на блоки ниже по порядку…</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {chosen.map((tile, tileIdx) => {
              const slotOk = tile === item.correctOrder[tileIdx];
              return (
                <button
                  key={tile}
                  type="button"
                  onClick={() => removeTile(tile)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 ${
                    slotOk ? 'bg-[#16A34A]' : 'bg-[#E11D48]'
                  }`}
                >
                  {tile}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {remaining.map((tile) => (
          <button
            key={tile}
            type="button"
            onClick={() => addTile(tile)}
            className="cursor-pointer rounded-lg border border-[#EADBF0] bg-[#FEFCE8] px-3.5 py-2 text-sm font-semibold text-[#241138] transition-colors hover:bg-[#FEF08A]"
          >
            {tile}
          </button>
        ))}
      </div>

      {isCorrect && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F0FDF4] px-4 py-3 text-sm text-[#14532D]">
          <span className="inline-flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
            Точно в цель!
          </span>
          <button
            type="button"
            onClick={() => speakSpanish(item.correctOrder.join(' '), { rate: 0.92, region })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#15803D]"
          >
            <Volume2 className="h-3.5 w-3.5" />
            Прослушать
          </button>
        </div>
      )}

      {isWrong && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#FFF1F2] px-4 py-3 text-sm font-medium text-[#881337]">
          <XCircle className="h-5 w-5 shrink-0 text-[#E11D48]" />
          Порядок нарушен — нажми на красный блок, чтобы убрать его, и попробуй снова.
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setChosen(item.correctOrder)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FEFCE8] px-4 py-2.5 text-sm font-semibold text-[#854D0E] hover:bg-[#FEF08A]"
        >
          <Eye className="h-4 w-4" />
          Ответ
        </button>
        <button
          type="button"
          onClick={() => setChosen([])}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EADBF0] px-4 py-2.5 text-sm font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
        >
          <RotateCcw className="h-4 w-4" />
          Очистить
        </button>
      </div>
    </div>
  );
}

export function ProfePracticeSection({ region, content }: PracticeProps) {
  return (
    <section id="practica" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
      <div className="mb-8">
        <p className="text-sm font-medium text-[#7C3AED]">03 · Интерактивная практика</p>
        <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
          Соединяем циферблат и Pluscuamperfecto
        </h2>
      </div>

      <div className="space-y-8">
        <StoryClozeActivity region={region} content={content} />
        <MatchPairsActivity content={content} />
        <SentenceBuilderActivity region={region} content={content} />
      </div>
    </section>
  );
}
