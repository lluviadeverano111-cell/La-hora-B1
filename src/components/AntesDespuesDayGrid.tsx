import { useState } from 'react';
import { ChevronDown, ChevronUp, Volume2 } from 'lucide-react';
import { getBoundaryTimeCards } from '../data/lessonData';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface AntesDespuesDayGridProps {
  region: Region;
}

export function AntesDespuesDayGrid({ region }: AntesDespuesDayGridProps) {
  const items = getBoundaryTimeCards(region);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
    playFeedbackTone('tick');
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">5.</span>Antes de las … · Después de las …
        </h3>
        <span className="text-xs font-semibold text-[#886EA3]">
          Расскажи, что ты делаешь до и после этого времени
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const isOpen = !!openIds[item.id];

          return (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#EADBF0] bg-[#FDF9FC] transition-shadow hover:shadow-md"
            >
              {/* Pure boundary-time illustration with integrated digital clock */}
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
                aria-label={`${item.imageAlt}. Показать пример ответа.`}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F5EEFC]"
              >
                {!failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FCE7F3] to-[#EDE9FE] p-4 text-center text-xs font-semibold text-[#5B4275]">
                    {item.imageAlt}
                  </div>
                )}
              </div>

              {/* Single toggle button */}
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-bold text-[#6D28D9] transition-colors hover:bg-[#F5EEFC]"
              >
                <span>{isOpen ? 'Скрыть пример' : 'Пример ответа'}</span>
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {/* Revealed before/after Spanish examples with regional speech */}
              {isOpen && (
                <div className="space-y-2.5 border-t border-[#EADBF0] bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold leading-snug text-[#241138]">
                      {item.beforeExampleEs}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakSpanish(item.beforeExampleEs, { rate: 0.92, region })}
                      aria-label={`Прослушать: ${item.beforeExampleEs}`}
                      className="shrink-0 cursor-pointer text-[#DB2777] hover:text-[#BE185D]"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-2 border-t border-[#F5EEFC] pt-2.5">
                    <p className="text-sm font-semibold leading-snug text-[#5B4275]">
                      {item.afterExampleEs}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakSpanish(item.afterExampleEs, { rate: 0.92, region })}
                      aria-label={`Прослушать: ${item.afterExampleEs}`}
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
