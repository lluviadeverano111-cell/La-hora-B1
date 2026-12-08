import { useState } from 'react';
import { ChevronDown, ChevronUp, Volume2 } from 'lucide-react';
import type { OpeningHoursCardItem } from '../data/lessonData';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface OpeningHoursGridProps {
  region: Region;
  items: OpeningHoursCardItem[];
}

export function OpeningHoursGrid({ region, items }: OpeningHoursGridProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
    playFeedbackTone('tick');
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">3.</span>График работы
        </h3>
        <span className="text-xs font-semibold text-[#886EA3]">Скажи, со скольки до скольки открыто</span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const isOpen = !!openIds[item.id];

          return (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#EADBF0] bg-[#FDF9FC] transition-shadow hover:shadow-md"
            >
              {/* Storefront illustration + clean door sign plaque (place + digits only, no hints) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle(item.id);
                  }
                }}
                aria-expanded={isOpen}
                aria-label={`${item.placeEs}: ${item.hoursDigits}. Показать ответ.`}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F5EEFC]"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />

                {/* Door sign plaque */}
                <div className="absolute inset-x-3 bottom-3 rounded-xl border-2 border-[#241138] bg-[#FFFDF9]/95 px-3.5 py-2.5 text-center shadow-md backdrop-blur-xs">
                  <p className="font-display text-base font-bold leading-tight text-[#241138]">
                    {item.placeEs}
                  </p>
                  <p className="mt-1 font-mono-num text-xl font-bold tracking-wider text-[#DB2777]">
                    {item.hoursDigits}
                  </p>
                </div>
              </div>

              {/* Subtle toggle bar */}
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-bold text-[#6D28D9] transition-colors hover:bg-[#F5EEFC]"
              >
                <span>{isOpen ? 'Скрыть ответ' : 'Ответ'}</span>
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {/* Revealed answers with audio */}
              {isOpen && (
                <div className="space-y-2.5 border-t border-[#EADBF0] bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold leading-snug text-[#241138]">
                      {item.answerDeA}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakSpanish(item.answerDeA, { rate: 0.92, region })}
                      aria-label={`Прослушать: ${item.answerDeA}`}
                      className="shrink-0 cursor-pointer text-[#DB2777] hover:text-[#BE185D]"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-2 border-t border-[#F5EEFC] pt-2.5">
                    <p className="text-xs font-medium leading-snug text-[#5B4275]">
                      {item.answerDesdeHasta}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakSpanish(item.answerDesdeHasta, { rate: 0.92, region })}
                      aria-label={`Прослушать: ${item.answerDesdeHasta}`}
                      className="shrink-0 cursor-pointer text-[#6D28D9] hover:text-[#4C1D95]"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
