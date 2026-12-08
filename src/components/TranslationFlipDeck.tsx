import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Volume2 } from 'lucide-react';
import type { TranslationCardItem } from '../data/lessonData';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface TranslationFlipDeckProps {
  region: Region;
  items: TranslationCardItem[];
}

export function TranslationFlipDeck({ region, items }: TranslationFlipDeckProps) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const item = items[idx];
  const isEsToRu = item.direction === 'es-ru';

  const frontText = isEsToRu ? item.es : item.ru;
  const backText = isEsToRu ? item.ru : item.es;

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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">3.</span>Перевод: RU ⇄ ES
        </h3>
        <span className="font-mono-num text-xs font-bold text-[#6D28D9]">
          {idx + 1} / {items.length}
        </span>
      </div>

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
          aria-label={`Карточка перевода ${idx + 1}: ${frontText}. Нажми, чтобы перевернуть.`}
          className={`flip-card-inner relative min-h-[260px] w-full cursor-pointer sm:min-h-[245px] ${
            flipped ? 'is-flipped' : ''
          }`}
        >
          {/* Front face */}
          <div
            className={`flip-face absolute inset-0 flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
              isEsToRu
                ? 'border-[#F9A8D4] bg-[#FDF2F8]'
                : 'border-[#FDE047] bg-[#FEFCE8]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  isEsToRu
                    ? 'bg-[#DB2777] text-white'
                    : 'bg-[#241138] text-[#FDE047]'
                }`}
              >
                {isEsToRu ? 'ES → RU' : 'RU → ES'}
              </span>

              {isEsToRu && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakSpanish(item.es, { rate: 0.92, region });
                  }}
                  aria-label="Прослушать фразу"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#DB2777] text-white transition-transform hover:scale-105"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <p
              className={`my-auto py-4 font-display text-2xl font-bold leading-snug text-[#241138] sm:text-3xl ${
                isEsToRu ? 'italic' : ''
              }`}
            >
              {frontText}
            </p>
          </div>

          {/* Back face */}
          <div className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#4C2875] bg-[#241138] p-6 text-white sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg bg-[#3B1E5C] px-2.5 py-1 text-xs font-bold text-[#FDE047]">
                {isEsToRu ? 'RU' : 'ES'}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakSpanish(item.es, { rate: 0.92, region });
                }}
                aria-label="Прослушать испанский вариант"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#DB2777] text-white transition-transform hover:scale-105"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>

            <p
              className={`my-auto py-4 font-display text-2xl font-bold leading-snug text-[#FDE047] sm:text-3xl ${
                !isEsToRu ? 'italic' : ''
              }`}
            >
              {backText}
            </p>

            <p className="truncate text-xs text-[#C4B5FD]">{frontText}</p>
          </div>
        </div>
      </div>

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
              aria-label={`Карточка ${i + 1}`}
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
            {flipped ? 'Скрыть перевод' : 'Показать перевод'}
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
