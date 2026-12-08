import { useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Volume2 } from 'lucide-react';
import type { SituationCardItem } from '../data/lessonData';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface SituationFlipDeckProps {
  region: Region;
  items: SituationCardItem[];
  exerciseNumber?: number;
  subtitle?: string;
  headerExtra?: ReactNode;
}

export function SituationFlipDeck({
  region,
  items,
  exerciseNumber,
  subtitle,
  headerExtra,
}: SituationFlipDeckProps) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const item = items[idx];

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + items.length) % items.length;
    setIdx(wrapped);
    setFlipped(false);
    playFeedbackTone('tick');
  };

  const toggleFlip = () => {
    setFlipped((f) => !f);
    playFeedbackTone('tick');
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#241138]">
            {exerciseNumber !== undefined && (
              <span className="mr-2 font-mono-num text-[#DB2777]">{exerciseNumber}.</span>
            )}
            Скажи по-испански
          </h3>
          {subtitle && <p className="mt-1 text-xs font-medium text-[#7D6499]">{subtitle}</p>}
        </div>
        <span className="font-mono-num text-xs font-bold text-[#6D28D9]">
          {idx + 1} / {items.length}
        </span>
      </div>

      {headerExtra && <div className="mb-5">{headerExtra}</div>}

      {/* 3D flippable situation card */}
      <div className="flip-scene">
        <div
          role="button"
          tabIndex={0}
          onClick={toggleFlip}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleFlip();
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              goTo(idx + 1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goTo(idx - 1);
            }
          }}
          aria-pressed={flipped}
          aria-label={`Карточка ситуации ${idx + 1}: ${item.situationRu}. Нажми, чтобы перевернуть.`}
          className={`flip-card-inner relative min-h-[380px] w-full cursor-pointer sm:min-h-[320px] ${
            flipped ? 'is-flipped' : ''
          }`}
        >
          {/* Front: Illustration + crisp Russian situation */}
          <div className="flip-face absolute inset-0 grid overflow-hidden rounded-2xl border border-[#EADBF0] bg-[#FDF9FC] sm:grid-cols-12">
            <div className="relative h-48 overflow-hidden bg-[#F5EEFC] sm:col-span-6 sm:h-full">
              <img
                src={item.image}
                alt={item.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-lg bg-[#241138]/90 px-3 py-1 font-mono-num text-xs font-bold text-[#FDE047] shadow-sm backdrop-blur-xs">
                {item.timeBadge}
              </span>
            </div>

            <div className="flex flex-col justify-center p-5 sm:col-span-6 sm:p-7">
              <p className="text-xs font-semibold text-[#886EA3]">{item.contextLabel}</p>
              <p className="mt-2.5 font-display text-xl font-bold leading-snug text-[#241138] sm:text-2xl">
                {item.situationRu}
              </p>
            </div>
          </div>

          {/* Back: Natural Spanish answer + construction tag + audio */}
          <div className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#4C2875] bg-[#241138] p-6 text-white sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-lg bg-[#3B1E5C] px-3 py-1 text-xs font-bold text-[#FDE047]">
                {item.grammarTag}
              </span>
              <span className="font-mono-num text-xs font-semibold text-[#C4B5FD]">
                {item.timeBadge}
              </span>
            </div>

            <div className="my-auto py-4">
              <div className="flex items-start justify-between gap-4">
                <p className="font-display text-2xl font-bold leading-snug text-[#FDE047] sm:text-3xl">
                  {item.answerEs}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakSpanish(item.answerEs, { rate: 0.92, region });
                  }}
                  aria-label={`Прослушать: ${item.answerEs}`}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#DB2777] text-white transition-transform hover:scale-105"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              </div>

              {item.altAnswerEs && (
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#341A52] px-4 py-3">
                  <p className="text-sm font-medium text-[#F3E8FF]">
                    <span className="text-xs text-[#C4B5FD]">Также: </span>
                    {item.altAnswerEs}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakSpanish(item.altAnswerEs!, { rate: 0.92, region });
                    }}
                    aria-label={`Прослушать второй вариант: ${item.altAnswerEs}`}
                    className="shrink-0 cursor-pointer text-[#FDE047] hover:text-white"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            <p className="text-xs text-[#C4B5FD]">{item.situationRu}</p>
          </div>
        </div>
      </div>

      {/* Carousel navigation controls */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(idx - 1)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EADBF0] px-4 py-2 text-sm font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
        >
          <ChevronLeft className="h-4 w-4" />
          Назад
        </button>

        <div className="flex items-center gap-1.5">
          {items.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ситуация ${i + 1}`}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                i === idx ? 'w-7 bg-[#DB2777]' : 'w-2.5 bg-[#EADBF0] hover:bg-[#D8B4FE]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleFlip}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FEF08A] px-4 py-2 text-sm font-bold text-[#241138] hover:bg-[#FDE047]"
          >
            <RotateCw className="h-4 w-4" />
            {flipped ? 'К ситуации' : 'Ответ'}
          </button>
          <button
            type="button"
            onClick={() => goTo(idx + 1)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#241138] px-4 py-2 text-sm font-semibold text-[#FDE047] hover:bg-[#3B1E5C]"
          >
            Дальше
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
