import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Shuffle, Volume2, RefreshCw } from 'lucide-react';
import type { RegionalLessonContent, TheoryGroup } from '../data/lessonData';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface FlipCardsSectionProps {
  region: Region;
  content: RegionalLessonContent;
}

interface FlashCardItem {
  id: string;
  groupId: TheoryGroup['id'];
  groupLabel: string;
  es: string;
  ru: string;
  note?: string;
}

const FRONT_PALETTE: Record<
  TheoryGroup['id'],
  { card: string; label: string; cue: string }
> = {
  dial: {
    card: 'border-[#F9A8D4] bg-[#FFF0F7] text-[#241138]',
    label: 'text-[#BE185D]',
    cue: 'text-[#9D4E7B]',
  },
  prepositions: {
    card: 'border-[#FDE047] bg-[#FEFCE8] text-[#241138]',
    label: 'text-[#A16207]',
    cue: 'text-[#856224]',
  },
  relative: {
    card: 'border-[#D8B4FE] bg-[#F5EEFF] text-[#241138]',
    label: 'text-[#6D28D9]',
    cue: 'text-[#6A4C93]',
  },
  pluscuamperfecto: {
    card: 'border-[#F472B6] bg-[#FCE7F3] text-[#241138]',
    label: 'text-[#9D174D]',
    cue: 'text-[#833961]',
  },
  hace: {
    card: 'border-[#C084FC] bg-[#FAF5FF] text-[#241138]',
    label: 'text-[#7E22CE]',
    cue: 'text-[#6B21A8]',
  },
};

export function FlipCardsSection({ region, content }: FlipCardsSectionProps) {
  const baseCards = useMemo<FlashCardItem[]>(() => {
    const list: FlashCardItem[] = [];
    content.theoryGroups.forEach((group) => {
      group.rows.forEach((row, idx) => {
        list.push({
          id: `${group.id}-${idx}`,
          groupId: group.id,
          groupLabel: group.label,
          es: row.es,
          ru: row.ru,
          note: row.note,
        });
      });
    });
    return list;
  }, [content]);

  const [order, setOrder] = useState<string[]>(() => baseCards.map((c) => c.id));
  const [filter, setFilter] = useState<'all' | TheoryGroup['id']>('all');
  const [direction, setDirection] = useState<'ru-es' | 'es-ru'>('ru-es');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [knownIds, setKnownIds] = useState<Record<string, boolean>>({});

  const orderedCards = useMemo(() => {
    const map = new Map(baseCards.map((c) => [c.id, c]));
    const full = order.map((id) => map.get(id)).filter((c): c is FlashCardItem => Boolean(c));
    return filter === 'all' ? full : full.filter((c) => c.groupId === filter);
  }, [baseCards, order, filter]);

  const knownCount = baseCards.filter((c) => knownIds[c.id]).length;

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    playFeedbackTone('tick');
  };

  const toggleKnown = (id: string) => {
    const next = !knownIds[id];
    setKnownIds((prev) => ({ ...prev, [id]: next }));
    if (next) playFeedbackTone('correct');
  };

  const handleShuffle = () => {
    const next = [...order];
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
    setFlippedIds({});
    playFeedbackTone('tick');
  };

  const handleReset = () => {
    setFlippedIds({});
    setKnownIds({});
    setOrder(baseCards.map((c) => c.id));
  };

  const speakCard = (text: string) => {
    const clean = text.replace(/\s*·\s*/g, '. ').replace(/\s*\/\s*/g, '. ');
    speakSpanish(clean, { rate: 0.92, region });
  };

  return (
    <section id="cards" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
          11. Переверни и переведи
        </h2>

        <div className="inline-flex gap-1.5 rounded-xl bg-[#F4EAF8] p-1.5">
          <button
            type="button"
            onClick={() => {
              setDirection('ru-es');
              setFlippedIds({});
            }}
            className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
              direction === 'ru-es' ? 'bg-white text-[#241138] shadow-sm' : 'text-[#634B7A] hover:text-[#241138]'
            }`}
          >
            RU → ES
          </button>
          <button
            type="button"
            onClick={() => {
              setDirection('es-ru');
              setFlippedIds({});
            }}
            className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
              direction === 'es-ru' ? 'bg-white text-[#241138] shadow-sm' : 'text-[#634B7A] hover:text-[#241138]'
            }`}
          >
            ES → RU
          </button>
        </div>
      </div>

      {/* Filter & deck controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              filter === 'all'
                ? 'bg-[#241138] text-[#FDE047]'
                : 'bg-white text-[#634B7A] border border-[#EADBF0] hover:bg-[#FAF5FC]'
            }`}
          >
            Все ({baseCards.length})
          </button>
          {content.theoryGroups.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setFilter(g.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                filter === g.id
                  ? 'bg-[#241138] text-[#FDE047]'
                  : 'bg-white text-[#634B7A] border border-[#EADBF0] hover:bg-[#FAF5FC]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#634B7A]">
          <span className="font-mono-num text-[#241138]">
            Знаю: {knownCount} / {baseCards.length}
          </span>
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#EADBF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Перемешать
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#EADBF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить
          </button>
        </div>
      </div>

      {/* 3D Flip-Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {orderedCards.map((card) => {
          const isFlipped = Boolean(flippedIds[card.id]);
          const isKnown = Boolean(knownIds[card.id]);
          const palette = FRONT_PALETTE[card.groupId];

          const frontMain = direction === 'ru-es' ? card.ru : card.es;
          const backMain = direction === 'ru-es' ? card.es : card.ru;

          return (
            <div key={card.id} className="flip-scene min-h-[250px]">
              <div
                onClick={() => toggleFlip(card.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip(card.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`Карточка: ${frontMain}. Нажми, чтобы перевернуть.`}
                className={`flip-card-inner relative h-full min-h-[250px] w-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777] ${
                  isFlipped ? 'is-flipped' : ''
                }`}
              >
                {/* FRONT */}
                <div
                  className={`flip-face absolute inset-0 flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-shadow hover:shadow-md ${palette.card}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-bold ${palette.label}`}>
                      {card.groupLabel}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {isKnown && (
                        <CheckCircle2 className="h-4 w-4 text-[#16A34A]" aria-label="Отмечено как изученное" />
                      )}
                      {direction === 'es-ru' && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakCard(card.es);
                          }}
                          aria-label={`Прослушать: ${card.es}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/80 text-[#6D28D9] hover:bg-white"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p
                    className={`my-auto py-3 leading-snug ${
                      direction === 'es-ru'
                        ? 'font-display text-lg font-bold text-[#241138]'
                        : 'text-base font-bold text-[#241138]'
                    }`}
                  >
                    {frontMain}
                  </p>

                  <div className={`flex items-center justify-between text-xs font-medium ${palette.cue}`}>
                    <span>{direction === 'ru-es' ? 'Переведи на испанский' : 'Переведи на русский'}</span>
                    <RefreshCw className="h-3.5 w-3.5 opacity-70" />
                  </div>
                </div>

                {/* BACK */}
                <div className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#4C1D95] bg-[#241138] p-5 text-white shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F9A8D4]">
                      {direction === 'ru-es' ? 'Español' : 'Перевод'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakCard(card.es);
                      }}
                      aria-label={`Прослушать: ${card.es}`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#DB2777] text-white hover:bg-[#BE185D]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="my-auto py-2">
                    <p
                      className={`leading-snug ${
                        direction === 'ru-es'
                          ? 'font-display text-lg font-bold text-[#FDE047]'
                          : 'text-base font-bold text-[#FDE047]'
                      }`}
                    >
                      {backMain}
                    </p>
                    {card.note && (
                      <p className="mt-2 text-xs leading-relaxed text-[#E9D5FF]">{card.note}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleKnown(card.id);
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                        isKnown
                          ? 'bg-[#16A34A] text-white'
                          : 'bg-white/12 text-[#FEF08A] hover:bg-white/20'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isKnown ? 'Знаю' : 'Отметить'}
                    </button>
                    <span className="text-xs text-[#C4B5FD]">назад ↻</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
