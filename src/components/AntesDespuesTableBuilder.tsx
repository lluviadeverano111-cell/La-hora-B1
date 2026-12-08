import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Eye, GripVertical, RotateCcw, X } from 'lucide-react';
import { playFeedbackTone, type Region } from '../utils/audio';

interface AntesDespuesTableBuilderProps {
  region: Region;
}

interface TableCellSpec {
  id: string;
  rowLabel: string;
  col: 'de' | 'bare';
  correctText: string;
  hint: string;
}

interface TableRowSpec {
  label: string;
  left: TableCellSpec;
  right: TableCellSpec;
}

function getTableRows(region: Region): TableRowSpec[] {
  const isLatam = region === 'latam';
  const bareExample = isLatam
    ? 'El bus salió media hora después.'
    : 'El tren salió media hora después.';

  return [
    {
      label: 'Перевод',
      left: {
        id: 'tb-tr-de',
        rowLabel: 'Перевод',
        col: 'de',
        correctText: 'до восьми · после восьми',
        hint: 'Здесь нужен перевод модели «antes de / después de» с точным часом.',
      },
      right: {
        id: 'tb-tr-bare',
        rowLabel: 'Перевод',
        col: 'bare',
        correctText: 'на полчаса раньше · на полчаса позже',
        hint: 'Здесь нужен перевод модели с отрезком времени перед «antes / después».',
      },
    },
    {
      label: 'Вопрос',
      left: {
        id: 'tb-q-de',
        rowLabel: 'Вопрос',
        col: 'de',
        correctText: 'До / после которого часа или события?',
        hint: 'Модель «antes de / después de» отвечает на вопрос о конкретном часе или событии.',
      },
      right: {
        id: 'tb-q-bare',
        rowLabel: 'Вопрос',
        col: 'bare',
        correctText: 'На сколько раньше или позже?',
        hint: 'Модель «отрезок + antes / después» отвечает на вопрос «на сколько раньше / позже?».',
      },
    },
    {
      label: 'Формула',
      left: {
        id: 'tb-f-de',
        rowLabel: 'Формула',
        col: 'de',
        correctText: 'antes / después de + час (la / las) или событие',
        hint: 'Для точки на часах ставим «antes / después de» впереди.',
      },
      right: {
        id: 'tb-f-bare',
        rowLabel: 'Формула',
        col: 'bare',
        correctText: 'отрезок времени + antes / después (без «de»)',
        hint: 'Для промежутка отрезок времени всегда стоит перед «antes / después».',
      },
    },
    {
      label: 'Без ошибки',
      left: {
        id: 'tb-ok-de',
        rowLabel: 'Без ошибки',
        col: 'de',
        correctText: 'antes de las ocho',
        hint: 'С часом нельзя опускать предлог «de» и артикль «las».',
      },
      right: {
        id: 'tb-ok-bare',
        rowLabel: 'Без ошибки',
        col: 'bare',
        correctText: 'media hora antes',
        hint: 'Нельзя писать «antes media hora» — отрезок идёт впереди.',
      },
    },
    {
      label: 'Пример',
      left: {
        id: 'tb-ex-de',
        rowLabel: 'Пример',
        col: 'de',
        correctText: 'Llámame antes de las ocho.',
        hint: 'Здесь нужен пример предложения с «antes de las ocho».',
      },
      right: {
        id: 'tb-ex-bare',
        rowLabel: 'Пример',
        col: 'bare',
        correctText: bareExample,
        hint: 'Здесь нужен пример предложения с «media hora después».',
      },
    },
  ];
}

export function AntesDespuesTableBuilder({ region }: AntesDespuesTableBuilderProps) {
  const rows = useMemo(() => getTableRows(region), [region]);
  const allCells = useMemo(() => rows.flatMap((r) => [r.left, r.right]), [rows]);

  // Fixed shuffled card order so pairs are well mixed
  const bankCards = useMemo(() => {
    const order = [
      'tb-f-bare',
      'tb-tr-de',
      'tb-ex-bare',
      'tb-q-de',
      'tb-ok-bare',
      'tb-f-de',
      'tb-ex-de',
      'tb-tr-bare',
      'tb-ok-de',
      'tb-q-bare',
    ];
    const map = new Map(allCells.map((c) => [c.id, c.correctText]));
    return order.map((id) => map.get(id)!).filter(Boolean);
  }, [allCells]);

  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [activeCellId, setActiveCellId] = useState<string | null>(null);
  const [draggedCard, setDraggedCard] = useState<string | null>(null);
  const [dragOverCellId, setDragOverCellId] = useState<string | null>(null);

  const correctCount = allCells.filter((c) => placements[c.id] === c.correctText).length;
  const answeredCount = Object.keys(placements).length;
  const wrongCells = allCells.filter(
    (c) => placements[c.id] !== undefined && placements[c.id] !== c.correctText
  );

  const lockedCorrectTexts = new Set(
    allCells.filter((c) => placements[c.id] === c.correctText).map((c) => c.correctText)
  );
  const placedAnywhereTexts = new Set(Object.values(placements));

  const placeInCell = (cellId: string, text: string) => {
    const cell = allCells.find((c) => c.id === cellId);
    if (!cell) return;
    // Don't overwrite an already-correct cell
    if (placements[cellId] === cell.correctText) return;

    setPlacements((prev) => {
      const next = { ...prev };
      // If this card was placed wrongly in another cell, free it up
      for (const [k, v] of Object.entries(next)) {
        if (k !== cellId && v === text) {
          delete next[k];
        }
      }
      next[cellId] = text;
      return next;
    });

    const isRight = text === cell.correctText;
    playFeedbackTone(isRight ? 'correct' : 'wrong');
    setSelectedCard(null);
    setActiveCellId(null);
  };

  const handleCardClick = (text: string) => {
    if (lockedCorrectTexts.has(text)) return;
    if (activeCellId) {
      placeInCell(activeCellId, text);
      return;
    }
    setSelectedCard((prev) => (prev === text ? null : text));
  };

  const handleCellClick = (cell: TableCellSpec) => {
    const current = placements[cell.id];
    const isRight = current === cell.correctText;
    if (isRight) return;

    if (selectedCard) {
      placeInCell(cell.id, selectedCard);
      return;
    }

    if (current && !isRight) {
      // Clear wrong placement back to bank on click
      setPlacements((prev) => {
        const next = { ...prev };
        delete next[cell.id];
        return next;
      });
      setActiveCellId(cell.id);
      return;
    }

    setActiveCellId((prev) => (prev === cell.id ? null : cell.id));
  };

  const revealAll = () => {
    const solved: Record<string, string> = {};
    allCells.forEach((c) => {
      solved[c.id] = c.correctText;
    });
    setPlacements(solved);
    setSelectedCard(null);
    setActiveCellId(null);
    playFeedbackTone('correct');
  };

  const resetAll = () => {
    setPlacements({});
    setSelectedCard(null);
    setActiveCellId(null);
  };

  const renderDropCell = (cell: TableCellSpec) => {
    const placed = placements[cell.id];
    const isRight = placed === cell.correctText;
    const isWrong = placed !== undefined && !isRight;
    const isActive = activeCellId === cell.id;
    const isOver = dragOverCellId === cell.id;

    let cls =
      'border-dashed border-[#DFC7EE] bg-[#FDF9FC] text-[#886EA3] hover:border-[#6D28D9] hover:bg-[#FAF5FF]';
    if (isRight) {
      cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
    } else if (isWrong) {
      cls = 'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
    } else if (isOver || isActive) {
      cls = 'border-[#DB2777] bg-[#FDF2F8] text-[#BE185D] ring-2 ring-[#DB2777]/35';
    } else if (selectedCard) {
      cls = 'border-dashed border-[#6D28D9] bg-[#FAF5FF] text-[#6D28D9] hover:bg-[#F3E8FF]';
    }

    return (
      <div className="p-3 md:p-4">
        <button
          type="button"
          onClick={() => handleCellClick(cell)}
          onDragOver={(e) => {
            if (!isRight) {
              e.preventDefault();
              setDragOverCellId(cell.id);
            }
          }}
          onDragLeave={() => setDragOverCellId(null)}
          onDrop={(e) => {
            e.preventDefault();
            const cardText = e.dataTransfer.getData('text/plain') || draggedCard;
            setDragOverCellId(null);
            setDraggedCard(null);
            if (cardText) placeInCell(cell.id, cardText);
          }}
          title={
            isWrong
              ? 'Нажми, чтобы вернуть карточку в банк и попробовать снова'
              : 'Перетащи сюда карточку или нажми для выбора'
          }
          className={`flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs leading-snug transition-all sm:text-sm ${cls}`}
        >
          <span>{placed ?? (selectedCard ? 'Нажми, чтобы вставить…' : 'Перетащи сюда…')}</span>
          {isRight && <Check className="h-4 w-4 shrink-0 text-emerald-700" />}
          {isWrong && <X className="h-4 w-4 shrink-0 text-rose-600" />}
        </button>
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#241138]">
            <span className="mr-2 font-mono-num text-[#DB2777]">1.</span>Заполни таблицу сам
          </h3>
          <p className="mt-1 text-xs font-medium text-[#7D6499]">
            Перетащи карточки в нужные ячейки (или нажми на карточку, а затем на ячейку) — проверка мгновенная
          </p>
        </div>
        {answeredCount > 0 && (
          <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
            {correctCount} / {allCells.length}
          </span>
        )}
      </div>

      {/* Draggable / clickable card bank */}
      <div className="mb-5 rounded-2xl border border-[#EFE3F4] bg-[#FDF9FC] p-4">
        <p className="mb-2.5 text-xs font-bold text-[#7D6499]">
          Карточки ({allCells.length - lockedCorrectTexts.size} осталось):
        </p>
        <div className="flex flex-wrap gap-2">
          {bankCards.map((text) => {
            const isLocked = lockedCorrectTexts.has(text);
            const isWrongPlaced = !isLocked && placedAnywhereTexts.has(text);
            const isPicked = selectedCard === text;

            return (
              <button
                key={text}
                type="button"
                disabled={isLocked}
                draggable={!isLocked}
                onDragStart={(e) => {
                  setDraggedCard(text);
                  e.dataTransfer.setData('text/plain', text);
                  e.dataTransfer.effectAllowed = 'move';
                }}
                onDragEnd={() => {
                  setDraggedCard(null);
                  setDragOverCellId(null);
                }}
                onClick={() => handleCardClick(text)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all sm:text-sm ${
                  isLocked
                    ? 'cursor-default border-emerald-200 bg-emerald-50/70 text-emerald-700/60 line-through'
                    : isPicked
                      ? 'cursor-pointer border-[#DB2777] bg-[#DB2777] text-white shadow-sm'
                      : isWrongPlaced
                        ? 'cursor-grab border-rose-300 bg-rose-50 text-rose-800 hover:border-rose-500'
                        : 'cursor-grab border-[#DFC7EE] bg-white text-[#241138] shadow-2xs hover:-translate-y-0.5 hover:border-[#6D28D9] hover:bg-[#F5EEFF] active:cursor-grabbing'
                }`}
              >
                {isLocked ? (
                  <Check className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <GripVertical className="h-3.5 w-3.5 shrink-0 opacity-45" />
                )}
                <span>{text}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Matching 3-column interactive table */}
      <div className="overflow-hidden rounded-2xl border border-[#EADBF0] bg-white">
        <div className="grid grid-cols-2 border-b border-[#EADBF0] md:grid-cols-[120px_1fr_1fr]">
          <div className="hidden bg-[#FDF9FC] md:block" aria-hidden="true" />
          <div className="border-r border-[#EFE3F4] bg-[#FFF0F7] px-4 py-3.5 md:border-l md:px-5">
            <p className="font-display text-base font-bold text-[#BE185D] sm:text-lg">
              antes de / después de
            </p>
          </div>
          <div className="bg-[#F5EEFF] px-4 py-3.5 md:px-5">
            <p className="font-display text-base font-bold text-[#6D28D9] sm:text-lg">
              … antes / … después
            </p>
          </div>
        </div>

        {rows.map((row, idx) => (
          <div
            key={row.label}
            className={`grid md:grid-cols-[120px_1fr_1fr] ${
              idx < rows.length - 1 ? 'border-b border-[#EFE3F4]' : ''
            }`}
          >
            <div className="bg-[#FDF9FC] px-4 pt-3 pb-0.5 text-xs font-bold text-[#886EA3] md:flex md:items-center md:px-5 md:py-3">
              {row.label}
            </div>
            <div className="grid grid-cols-1 divide-y divide-[#EFE3F4] sm:grid-cols-2 sm:divide-x sm:divide-y-0 md:col-span-2 md:border-l md:border-[#EFE3F4]">
              {renderDropCell(row.left)}
              {renderDropCell(row.right)}
            </div>
          </div>
        ))}
      </div>

      {/* Live feedback for wrong cells */}
      {wrongCells.length > 0 && (
        <div className="mt-4 space-y-1.5 rounded-xl border border-rose-200 bg-rose-50/75 p-4 text-xs text-rose-900">
          {wrongCells.map((c) => (
            <p key={c.id}>
              <strong>
                {c.rowLabel} ({c.col === 'de' ? 'antes de / después de' : '… antes / … después'}):
              </strong>{' '}
              {c.hint}
            </p>
          ))}
        </div>
      )}

      {correctCount === allCells.length && (
        <p className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Идеально! Вся таблица собрана без единой ошибки.
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#F0E4F5] pt-4 text-xs font-semibold">
        <button
          type="button"
          onClick={revealAll}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[#6D28D9] hover:text-[#4C1D95]"
        >
          <Eye className="h-3.5 w-3.5" />
          Ответы
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[#7D6499] hover:text-[#241138]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Сбросить
        </button>
      </div>
    </div>
  );
}
