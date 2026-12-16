import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

interface CollapsibleExercisesProps {
  count: number;
  children: ReactNode;
}

function formatExerciseCount(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} упражнение`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} упражнения`;
  }
  return `${count} упражнений`;
}

export function CollapsibleExercises({ count, children }: CollapsibleExercisesProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 px-5 py-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777] ${
          isOpen
            ? 'border-[#241138] bg-[#241138] text-white shadow-sm'
            : 'border-[#E6D2F0] bg-white text-[#241138] shadow-2xs hover:border-[#DB2777] hover:bg-[#FFF5FA]'
        }`}
      >
        <span className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
              isOpen ? 'bg-[#FDE047] text-[#241138]' : 'bg-[#FCE7F3] text-[#DB2777]'
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </span>
          <span>
            <span className="block font-display text-lg font-bold leading-tight">
              {isOpen ? 'Скрыть упражнения' : 'Показать все упражнения'}
            </span>
            <span
              className={`mt-0.5 block text-xs font-medium ${
                isOpen ? 'text-[#E9D5FF]' : 'text-[#7D6499]'
              }`}
            >
              {formatExerciseCount(count)} к этой теории
            </span>
          </span>
        </span>

        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
            isOpen ? 'bg-white/12 text-[#FDE047]' : 'bg-[#F5EEFC] text-[#6D28D9]'
          }`}
        >
          {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </span>
      </button>

      <div className={isOpen ? 'mt-6 space-y-6' : 'hidden'}>
        {children}

        {count >= 3 && (
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EADBF0] bg-white px-4 py-2 text-xs font-bold text-[#6D28D9] transition-colors hover:border-[#6D28D9] hover:bg-[#FAF5FF]"
            >
              <ChevronUp className="h-4 w-4" />
              Скрыть упражнения
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
