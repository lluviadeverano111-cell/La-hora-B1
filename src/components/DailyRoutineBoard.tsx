import { useState, type DragEvent } from 'react';
import { Eye, EyeOff, Plus, RotateCcw, X } from 'lucide-react';
import { getDailyRoutineCards, type DailyRoutineCardItem } from '../data/lessonData';
import { playFeedbackTone, type Region } from '../utils/audio';

interface DailyRoutineBoardProps {
  region: Region;
}

const DEFAULT_SLOT_COUNT = 8;
const MAX_SLOT_COUNT = 10;

type DragPayload =
  | { source: 'tray'; cardId: string }
  | { source: 'slot'; slotIndex: number; cardId: string };

export function DailyRoutineBoard({ region }: DailyRoutineBoardProps) {
  const cards = getDailyRoutineCards(region);
  const cardById = Object.fromEntries(cards.map((c) => [c.id, c])) as Record<
    string,
    DailyRoutineCardItem
  >;

  const [slotCount, setSlotCount] = useState<number>(DEFAULT_SLOT_COUNT);
  const [slots, setSlots] = useState<(string | null)[]>(() =>
    Array<string | null>(MAX_SLOT_COUNT).fill(null)
  );
  const [slotTimes, setSlotTimes] = useState<string[]>(() =>
    Array<string>(MAX_SLOT_COUNT).fill('')
  );
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const [dragOverTray, setDragOverTray] = useState(false);
  const [dragging, setDragging] = useState<DragPayload | null>(null);
  const [showLabels, setShowLabels] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleSlots = slots.slice(0, slotCount);
  const placedIds = new Set(visibleSlots.filter((id): id is string => id !== null));
  const trayCards = cards.filter((c) => !placedIds.has(c.id));
  const placedCount = placedIds.size;

  const findTargetEmptySlot = (currentSlots: (string | null)[]) => {
    if (activeSlot !== null && activeSlot < slotCount && currentSlots[activeSlot] === null) {
      return activeSlot;
    }
    const firstEmpty = currentSlots.slice(0, slotCount).findIndex((s) => s === null);
    return firstEmpty;
  };

  const placeFromTray = (cardId: string, targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= slotCount) return;
    setSlots((prev) => {
      const next = [...prev];
      const existingIdx = next.indexOf(cardId);
      if (existingIdx !== -1) next[existingIdx] = null;
      next[targetIndex] = cardId;
      return next;
    });
    setActiveSlot(null);
    playFeedbackTone('tick');
  };

  const moveOrSwapSlot = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex || toIndex < 0 || toIndex >= slotCount) return;
    setSlots((prev) => {
      const next = [...prev];
      const temp = next[toIndex];
      next[toIndex] = next[fromIndex];
      next[fromIndex] = temp;
      return next;
    });
    setSlotTimes((prev) => {
      const next = [...prev];
      const temp = next[toIndex];
      next[toIndex] = next[fromIndex];
      next[fromIndex] = temp;
      return next;
    });
    setActiveSlot(null);
    playFeedbackTone('tick');
  };

  const removeFromSlot = (slotIndex: number) => {
    setSlots((prev) => {
      const next = [...prev];
      next[slotIndex] = null;
      return next;
    });
    setSlotTimes((prev) => {
      const next = [...prev];
      next[slotIndex] = '';
      return next;
    });
    if (activeSlot === slotIndex) setActiveSlot(null);
    playFeedbackTone('tick');
  };

  const handleTrayCardClick = (cardId: string) => {
    // If a filled slot is currently selected, replace it; otherwise put into selected or first empty slot
    if (activeSlot !== null && activeSlot < slotCount) {
      placeFromTray(cardId, activeSlot);
      return;
    }
    const emptyIdx = findTargetEmptySlot(slots);
    if (emptyIdx !== -1) {
      placeFromTray(cardId, emptyIdx);
      return;
    }
    // If all visible slots are full and we can expand up to 10, auto-add a slot
    if (slotCount < MAX_SLOT_COUNT) {
      const nextIdx = slotCount;
      setSlotCount(slotCount + 1);
      setSlots((prev) => {
        const next = [...prev];
        next[nextIdx] = cardId;
        return next;
      });
      playFeedbackTone('tick');
    }
  };

  const handleSlotClick = (slotIndex: number) => {
    if (activeSlot === null) {
      setActiveSlot(slotIndex);
      return;
    }
    if (activeSlot === slotIndex) {
      setActiveSlot(null);
      return;
    }
    // If either slot holds a card, move/swap them
    if (slots[activeSlot] !== null || slots[slotIndex] !== null) {
      if (slots[activeSlot] !== null) {
        moveOrSwapSlot(activeSlot, slotIndex);
      } else {
        setActiveSlot(slotIndex);
      }
      return;
    }
    setActiveSlot(slotIndex);
  };

  const handleDragStart = (e: DragEvent, payload: DragPayload) => {
    setDragging(payload);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('application/json', JSON.stringify(payload));
  };

  const readDragPayload = (e: DragEvent): DragPayload | null => {
    if (dragging) return dragging;
    try {
      const raw = e.dataTransfer.getData('application/json');
      if (raw) return JSON.parse(raw) as DragPayload;
    } catch {
      return null;
    }
    return null;
  };

  const handleDropOnSlot = (e: DragEvent, targetIndex: number) => {
    e.preventDefault();
    setDragOverSlot(null);
    const payload = readDragPayload(e);
    setDragging(null);
    if (!payload) return;

    if (payload.source === 'tray') {
      placeFromTray(payload.cardId, targetIndex);
    } else {
      moveOrSwapSlot(payload.slotIndex, targetIndex);
    }
  };

  const handleDropOnTray = (e: DragEvent) => {
    e.preventDefault();
    setDragOverTray(false);
    const payload = readDragPayload(e);
    setDragging(null);
    if (payload && payload.source === 'slot') {
      removeFromSlot(payload.slotIndex);
    }
  };

  const handleReset = () => {
    setSlots(Array<string | null>(MAX_SLOT_COUNT).fill(null));
    setSlotTimes(Array<string>(MAX_SLOT_COUNT).fill(''));
    setSlotCount(DEFAULT_SLOT_COUNT);
    setActiveSlot(null);
    playFeedbackTone('tick');
  };

  const updateSlotTime = (index: number, value: string) => {
    setSlotTimes((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#241138]">
            <span className="mr-2 font-mono-num text-[#DB2777]">1.</span>Мой день
          </h3>
          <p className="mt-1 text-xs font-medium text-[#7D6499]">
            Расскажи о своём дне по часам и расставь карточки по порядку — перетаскивай или нажимай на карточку и место
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowLabels((prev) => !prev)}
            aria-pressed={showLabels}
            className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] ${
              showLabels
                ? 'border-[#6D28D9] bg-[#F5EEFF] text-[#6D28D9]'
                : 'border-[#EADBF0] bg-[#FDF9FC] text-[#5B4275] hover:bg-[#F5EEFC]'
            }`}
          >
            {showLabels ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Подписи
          </button>

          {slotCount < MAX_SLOT_COUNT && (
            <button
              type="button"
              onClick={() => setSlotCount((prev) => Math.min(MAX_SLOT_COUNT, prev + 1))}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-xl border border-[#EADBF0] bg-[#FDF9FC] px-3 py-2 text-xs font-semibold text-[#5B4275] transition-colors hover:bg-[#F5EEFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9]"
            >
              <Plus className="h-3.5 w-3.5" />
              Место {slotCount + 1}
            </button>
          )}

          {placedCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#F9A8D4] bg-[#FFF0F7] px-3 py-2 text-xs font-semibold text-[#BE185D] transition-colors hover:bg-[#FCE7F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Очистить
            </button>
          )}
        </div>
      </div>

      {/* Ordered Slots Grid (1, 2, 3...) */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        {visibleSlots.map((cardId, idx) => {
          const card = cardId ? cardById[cardId] : null;
          const isSelected = activeSlot === idx;
          const isDragTarget = dragOverSlot === idx;

          if (!card) {
            return (
              <button
                key={`slot-${idx}`}
                type="button"
                onClick={() => handleSlotClick(idx)}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (dragOverSlot !== idx) setDragOverSlot(idx);
                }}
                onDragLeave={() => {
                  if (dragOverSlot === idx) setDragOverSlot(null);
                }}
                onDrop={(e) => handleDropOnSlot(e, idx)}
                aria-label={`Место ${idx + 1}, пустое`}
                className={`group flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777] ${
                  isDragTarget
                    ? 'border-[#DB2777] bg-[#FFF0F7]'
                    : isSelected
                      ? 'border-[#6D28D9] bg-[#F5EEFF]'
                      : 'border-[#DFC8EA] bg-[#FDF9FC] hover:border-[#C084FC] hover:bg-[#FAF5FF]'
                }`}
              >
                <span
                  className={`font-display text-3xl font-bold tabular-nums transition-transform group-hover:scale-105 ${
                    isDragTarget
                      ? 'text-[#DB2777]'
                      : isSelected
                        ? 'text-[#6D28D9]'
                        : 'text-[#C4A8D8]'
                  }`}
                >
                  {idx + 1}
                </span>
                {isSelected && (
                  <span className="mt-1 text-[11px] font-semibold text-[#6D28D9]">
                    Выбери карточку
                  </span>
                )}
              </button>
            );
          }

          return (
            <div
              key={`slot-${idx}`}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, { source: 'slot', slotIndex: idx, cardId: card.id })
              }
              onDragEnd={() => {
                setDragging(null);
                setDragOverSlot(null);
                setDragOverTray(false);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverSlot !== idx) setDragOverSlot(idx);
              }}
              onDragLeave={() => {
                if (dragOverSlot === idx) setDragOverSlot(null);
              }}
              onDrop={(e) => handleDropOnSlot(e, idx)}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition-transform ${
                isDragTarget
                  ? 'scale-[1.02] border-[#DB2777] ring-2 ring-[#F9A8D4]'
                  : isSelected
                    ? 'border-[#6D28D9] ring-2 ring-[#6D28D9]'
                    : 'border-[#EADBF0] hover:border-[#C084FC]'
              }`}
            >
              {/* Top control strip: slot number, optional time note, remove button */}
              <div className="flex items-center justify-between gap-1.5 border-b border-[#F3E8FA] bg-[#FDF9FC] px-2.5 py-1.5">
                <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
                  {idx + 1}
                </span>

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={slotTimes[idx]}
                  onChange={(e) => updateSlotTime(idx, e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  placeholder="__:__"
                  aria-label={`Время для действия ${idx + 1}`}
                  className="w-14 rounded-md border border-transparent bg-transparent px-1 py-0.5 text-center font-mono-num text-xs font-semibold tabular-nums text-[#241138] placeholder:text-[#C4A8D8] hover:border-[#EADBF0] focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromSlot(idx);
                  }}
                  aria-label={`Убрать карточку с места ${idx + 1}`}
                  className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#886EA3] transition-colors hover:bg-[#FCE7F3] hover:text-[#BE185D]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Card image (click to pick up / swap) */}
              <button
                type="button"
                onClick={() => handleSlotClick(idx)}
                title={card.labelEs}
                className="relative aspect-[4/3] w-full cursor-grab overflow-hidden bg-[#F5EEFC] active:cursor-grabbing focus-visible:outline-none"
              >
                {!failedImages[card.id] ? (
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={() => setFailedImages((prev) => ({ ...prev, [card.id]: true }))}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FCE7F3] to-[#EDE9FE] p-3 text-center text-xs font-bold text-[#241138]">
                    {card.labelEs}
                  </div>
                )}
              </button>

              {showLabels && (
                <p className="border-t border-[#F3E8FA] bg-white px-2.5 py-1.5 text-center text-xs font-semibold text-[#241138]">
                  {card.labelEs}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Card Tray */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!dragOverTray) setDragOverTray(true);
        }}
        onDragLeave={() => setDragOverTray(false)}
        onDrop={handleDropOnTray}
        className={`mt-6 border-t border-[#EFE3F4] pt-6 transition-colors ${
          dragOverTray ? 'rounded-xl bg-[#FFF0F7]/70 p-3' : ''
        }`}
      >
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <span className="text-xs font-bold text-[#6D28D9]">Карточки действий</span>
          <span className="text-xs font-medium tabular-nums text-[#886EA3]">
            {placedCount} из {cards.length} на доске
          </span>
        </div>

        {trayCards.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {trayCards.map((card) => (
              <button
                key={card.id}
                type="button"
                draggable
                onDragStart={(e) => handleDragStart(e, { source: 'tray', cardId: card.id })}
                onDragEnd={() => {
                  setDragging(null);
                  setDragOverSlot(null);
                  setDragOverTray(false);
                }}
                onClick={() => handleTrayCardClick(card.id)}
                title={card.labelEs}
                aria-label={`Поставить карточку: ${card.labelEs}`}
                className="group flex cursor-grab flex-col overflow-hidden rounded-xl border border-[#EADBF0] bg-[#FDF9FC] text-left transition-transform hover:-translate-y-0.5 hover:border-[#DB2777] active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5EEFC]">
                  {!failedImages[card.id] ? (
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() => setFailedImages((prev) => ({ ...prev, [card.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FCE7F3] to-[#EDE9FE] p-2 text-center text-xs font-bold text-[#241138]">
                      {card.labelEs}
                    </div>
                  )}
                </div>
                {showLabels && (
                  <span className="w-full border-t border-[#F3E8FA] bg-white px-2 py-1.5 text-center text-xs font-semibold text-[#241138]">
                    {card.labelEs}
                  </span>
                )}
              </button>
            ))}
          </div>
        ) : (
          <p className="py-4 text-center text-xs font-semibold text-[#886EA3]">
            Все карточки уже расставлены на доске
          </p>
        )}
      </div>
    </div>
  );
}
