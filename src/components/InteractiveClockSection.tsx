import { useRef, useState, type PointerEvent } from 'react';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Lightbulb,
  ChevronRight,
  Shuffle,
} from 'lucide-react';
import type { RegionalLessonContent } from '../data/lessonData';
import { describeSpanishTime, formatDigital } from '../utils/spanishTime';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface AnalogClockSvgProps {
  hours24: number;
  minutes: number;
  size?: number;
  interactive?: boolean;
  showGuides?: boolean;
  minusLabel?: string;
  onChange?: (nextHours24: number, nextMinutes: number) => void;
}

export function AnalogClockSvg({
  hours24,
  minutes,
  size = 270,
  interactive = false,
  showGuides = false,
  minusLabel = 'menos …',
  onChange,
}: AnalogClockSvgProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [dragging, setDragging] = useState<'minute' | 'hour' | null>(null);
  const lastMinuteRef = useRef(minutes);
  lastMinuteRef.current = minutes;

  const h12 = hours24 % 12;
  const minuteAngle = minutes * 6;
  const hourAngle = h12 * 30 + minutes * 0.5;

  const updateFromPointer = (clientX: number, clientY: number, hand: 'minute' | 'hour') => {
    if (!svgRef.current || !onChange) return;
    const rect = svgRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;

    if (hand === 'minute') {
      const snappedMin = (Math.round(deg / 30) * 5) % 60;
      const prev = lastMinuteRef.current;
      let nextH = hours24;
      if (prev >= 45 && snappedMin <= 15) {
        nextH = (hours24 + 1) % 24;
      } else if (prev <= 15 && snappedMin >= 45) {
        nextH = (hours24 + 23) % 24;
      }
      if (snappedMin !== prev || nextH !== hours24) {
        playFeedbackTone('tick');
        onChange(nextH, snappedMin);
      }
    } else {
      const hourIdx = Math.round(deg / 30) % 12;
      const isPm = hours24 >= 12;
      const nextH = (isPm ? 12 : 0) + hourIdx;
      if (nextH !== hours24) {
        playFeedbackTone('tick');
        onChange(nextH, minutes);
      }
    }
  };

  const handlePointerDown = (e: PointerEvent<SVGSVGElement>) => {
    if (!interactive || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    const radius = rect.width / 2;
    const hand: 'minute' | 'hour' = dist < radius * 0.52 ? 'hour' : 'minute';
    setDragging(hand);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX, e.clientY, hand);
  };

  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!interactive || !dragging) return;
    updateFromPointer(e.clientX, e.clientY, dragging);
  };

  const handlePointerUp = (e: PointerEvent<SVGSVGElement>) => {
    if (dragging) {
      setDragging(null);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const numbers = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 240 240"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      role={interactive ? 'slider' : 'img'}
      aria-label={`Циферблат: ${formatDigital(hours24, minutes)}`}
      className={`select-none ${interactive ? 'cursor-grab touch-none active:cursor-grabbing' : ''}`}
    >
      <circle cx="120" cy="120" r="114" fill="#FFFFFF" stroke="#E5D1EE" strokeWidth="3" />

      {showGuides && (
        <>
          <path d="M 120 120 L 120 16 A 104 104 0 0 1 120 224 Z" fill="#FEFCE8" opacity="0.65" />
          <path d="M 120 120 L 120 224 A 104 104 0 0 1 120 16 Z" fill="#FDF2F8" opacity="0.65" />
        </>
      )}

      {Array.from({ length: 60 }).map((_, i) => {
        const isHour = i % 5 === 0;
        const rad = ((i * 6 - 90) * Math.PI) / 180;
        const r1 = isHour ? 96 : 101;
        const r2 = 107;
        return (
          <line
            key={i}
            x1={120 + r1 * Math.cos(rad)}
            y1={120 + r1 * Math.sin(rad)}
            x2={120 + r2 * Math.cos(rad)}
            y2={120 + r2 * Math.sin(rad)}
            stroke={isHour ? '#6D28D9' : '#D8C2E6'}
            strokeWidth={isHour ? 2.4 : 1.1}
            strokeLinecap="round"
          />
        );
      })}

      {numbers.map((num, idx) => {
        const rad = ((idx * 30 - 90) * Math.PI) / 180;
        const r = 80;
        return (
          <text
            key={num}
            x={120 + r * Math.cos(rad)}
            y={120 + r * Math.sin(rad) + 5}
            textAnchor="middle"
            className="font-mono-num fill-[#241138] text-[14px] font-semibold"
          >
            {num}
          </text>
        );
      })}

      {showGuides && (
        <>
          <text x="155" y="124" textAnchor="middle" className="fill-[#A16207] text-[10px] font-semibold">
            y …
          </text>
          <text x="85" y="124" textAnchor="middle" className="fill-[#BE185D] text-[10px] font-semibold">
            {minusLabel}
          </text>
        </>
      )}

      <g transform={`rotate(${hourAngle} 120 120)`}>
        <line x1="120" y1="126" x2="120" y2="68" stroke="#6D28D9" strokeWidth="6.5" strokeLinecap="round" />
      </g>

      <g transform={`rotate(${minuteAngle} 120 120)`}>
        <line x1="120" y1="130" x2="120" y2="34" stroke="#DB2777" strokeWidth="4.2" strokeLinecap="round" />
        {interactive && (
          <circle cx="120" cy="36" r="7" fill="#FACC15" stroke="#DB2777" strokeWidth="2.2" />
        )}
      </g>

      <circle cx="120" cy="120" r="6" fill="#241138" />
      <circle cx="120" cy="120" r="2.5" fill="#FDE047" />
    </svg>
  );
}

const TRICKY_PRESETS = [
  { label: '00:50', h: 0, m: 50 },
  { label: '07:45', h: 7, m: 45 },
  { label: '12:45', h: 12, m: 45 },
  { label: '13:15', h: 13, m: 15 },
  { label: '19:35', h: 19, m: 35 },
  { label: '23:55', h: 23, m: 55 },
];

interface ClockProps {
  region: Region;
  content: RegionalLessonContent;
}

/** Part of Theory: Interactive clock with sector guides & live Spanish breakdown */
export function ClockTheoryExplorer({ region, content }: ClockProps) {
  const [hours24, setHours24] = useState(19);
  const [minutes, setMinutes] = useState(45);

  const breakdown = describeSpanishTime(hours24, minutes, region);

  const updateTime = (nextH: number, nextM: number) => {
    setHours24(nextH);
    setMinutes(nextM);
  };

  const adjustMinutes = (delta: number) => {
    const total = (hours24 * 60 + minutes + delta + 1440) % 1440;
    updateTime(Math.floor(total / 60), total % 60);
  };

  return (
    <div id="reloj" className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">1.</span>Разбор на циферблате
        </h3>
        <span className="text-xs font-semibold text-[#886EA3]">Крути стрелки</span>
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-between gap-5 lg:col-span-5">
          <div className="flex w-full items-center justify-between">
            <span className="font-mono-num text-3xl font-semibold text-[#241138]">
              {breakdown.digital}
            </span>
            <button
              type="button"
              onClick={() => updateTime((hours24 + 12) % 24, minutes)}
              className="cursor-pointer rounded-lg bg-[#FEF08A] px-3 py-1.5 text-xs font-bold text-[#241138] transition-colors hover:bg-[#FDE047]"
            >
              {hours24 < 12 ? '00–11' : '12–23'} · ±12ч
            </button>
          </div>

          <AnalogClockSvg
            hours24={hours24}
            minutes={minutes}
            size={260}
            interactive
            showGuides
            minusLabel={content.clockMinusLabel}
            onChange={(h, m) => updateTime(h, m)}
          />

          <div className="flex flex-wrap items-center justify-center gap-2">
            {[-15, -5, 5, 15].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => adjustMinutes(d)}
                className="cursor-pointer rounded-lg border border-[#EADBF0] px-3 py-1.5 font-mono-num text-xs font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
              >
                {d > 0 ? `+${d}` : d} мин
              </button>
            ))}
          </div>

          <div className="flex w-full flex-wrap justify-center gap-1.5">
            {TRICKY_PRESETS.map((p) => {
              const active = hours24 === p.h && minutes === p.m;
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => updateTime(p.h, p.m)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono-num text-xs font-semibold transition-colors ${
                    active ? 'bg-[#6D28D9] text-white' : 'bg-[#F5EEFC] text-[#4C1D95] hover:bg-[#EADBF8]'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-center gap-5 border-t border-[#F0E4F5] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          {/* 1. Two ways to say the time — green cards */}
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4">
              <div>
                <p className="text-xs font-semibold text-[#047857]">{breakdown.primaryLabel}</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#064E3B]">
                  {breakdown.primaryPhrase}
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakSpanish(breakdown.primaryPhrase, { region })}
                aria-label="Прослушать первый вариант"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#059669] text-white transition-transform hover:scale-105"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-start justify-between gap-4 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
              <div>
                <p className="text-xs font-semibold text-[#15803D]">{breakdown.secondaryLabel}</p>
                <p className="mt-1 text-base font-bold text-[#14532D]">{breakdown.secondaryPhrase}</p>
              </div>
              <button
                type="button"
                onClick={() => speakSpanish(breakdown.secondaryPhrase.replace(/\s*\/\s*/g, '. '), { region })}
                aria-label="Прослушать второй вариант"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0]"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DigitalClockDisplay({ hours24, minutes }: { hours24: number; minutes: number }) {
  const h = String(((hours24 % 24) + 24) % 24).padStart(2, '0');
  const m = String(((minutes % 60) + 60) % 60).padStart(2, '0');

  return (
    <div
      role="img"
      aria-label={`Электронные часы: ${h}:${m}`}
      className="flex h-[235px] w-[260px] flex-col items-center justify-center rounded-3xl border-4 border-[#E5D1EE] bg-[#241138] px-6 shadow-md"
    >
      <div className="mb-3 flex w-full items-center justify-between text-[11px] font-semibold tracking-widest text-[#C4B5FD]">
        <span>DIGITAL</span>
        <span className="rounded bg-[#3B1E5C] px-1.5 py-0.5 font-mono-num text-[#FDE047]">24H</span>
      </div>

      <div className="flex w-full items-center justify-center rounded-2xl border border-[#4C2875] bg-[#160824] px-5 py-6">
        <span className="font-mono-num text-5xl font-bold tracking-wider text-[#FDE047]">
          {h}
          <span className="mx-1 text-[#F472B6]">:</span>
          {m}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-1.5">
        <span className="h-1.5 w-8 rounded-full bg-[#DB2777]" />
        <span className="h-1.5 w-3 rounded-full bg-[#A855F7]" />
        <span className="h-1.5 w-3 rounded-full bg-[#FDE047]" />
      </div>
    </div>
  );
}

const REGISTER_BADGE_STYLES = {
  formal: 'bg-[#241138] text-[#FDE047]',
  informal: 'bg-[#FEF08A] text-[#713F12]',
  neutral: 'bg-white text-[#6D28D9] border border-[#EADBF0]',
} as const;

/** Exercise 1.1: Clean NO-HINTS clock (analog & digital) with varied formal/informal Spanish questions */
export function ClockSayTimeExercise({ region, content }: ClockProps) {
  const items = content.clockSayTimeItems;
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const item = items[idx];

  const selectOption = (optIdx: number) => {
    setPicked(optIdx);
    const ok = optIdx === item.correctIndex;
    playFeedbackTone(ok ? 'correct' : 'wrong');
    if (ok && !solvedIds.includes(item.id)) {
      setSolvedIds((prev) => [...prev, item.id]);
    }
  };

  const goTo = (nextIdx: number) => {
    setIdx(nextIdx);
    setPicked(null);
  };

  const pickRandom = () => {
    const others = items.map((_, i) => i).filter((i) => i !== idx);
    const randomIdx = others[Math.floor(Math.random() * others.length)] ?? 0;
    goTo(randomIdx);
    playFeedbackTone('tick');
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-bold text-[#241138]">
          <span className="mr-2 font-mono-num text-[#DB2777]">2.</span>Который час?
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-mono-num text-xs font-bold text-[#6D28D9]">
            {solvedIds.length}/{items.length}
          </span>
          <button
            type="button"
            onClick={pickRandom}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#EADBF0] px-3 py-1.5 text-xs font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Другой вопрос
          </button>
        </div>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Alternates clean analog dial (no hints) and 24h digital clock */}
        <div className="flex flex-col items-center gap-3 lg:col-span-5">
          <button
            type="button"
            onClick={() => speakSpanish(item.questionEs, { rate: 0.92, region })}
            aria-label={`Прослушать вопрос: ${item.questionEs}`}
            className={`group relative cursor-pointer transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB2777] ${
              item.displayType === 'analog' ? 'rounded-full' : 'rounded-3xl'
            }`}
          >
            {item.displayType === 'analog' ? (
              <AnalogClockSvg hours24={item.hour24} minutes={item.minute} size={235} />
            ) : (
              <DigitalClockDisplay hours24={item.hour24} minutes={item.minute} />
            )}
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2.5 text-sm font-semibold text-[#634B7A]">
            {item.displayType === 'analog' ? (
              <span className="rounded-lg bg-[#FEF08A] px-3 py-1 text-xs font-bold text-[#241138]">
                {item.dayPartRu}
              </span>
            ) : (
              <span className="rounded-lg bg-[#F5EEFC] px-3 py-1 text-xs font-bold text-[#6D28D9]">
                электронные · 24ч
              </span>
            )}
            <span className="text-xs text-[#886EA3]">Нажми на часы, чтобы услышать вопрос</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 lg:col-span-7">
          <div>
            <div className="mb-4 rounded-xl bg-[#FDF2F8] px-4 py-3.5">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span
                  className={`inline-block rounded-md px-2.5 py-0.5 text-[11px] font-bold ${
                    REGISTER_BADGE_STYLES[item.registerTone]
                  }`}
                >
                  {item.registerLabel}
                </span>
                <button
                  type="button"
                  onClick={() => speakSpanish(item.questionEs, { rate: 0.92, region })}
                  aria-label="Озвучить вопрос"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#DB2777] text-white hover:bg-[#BE185D]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <p className="font-display text-2xl font-bold italic leading-snug text-[#241138]">
                «{item.questionEs}»
              </p>
            </div>

            <div className="space-y-2.5">
              {item.options.map((opt, optIdx) => {
                const isSelected = picked === optIdx;
                const isRight = optIdx === item.correctIndex;
                let cls = 'border-[#EADBF0] bg-[#FDFBFE] text-[#241138] hover:border-[#C084FC]';

                if (picked !== null) {
                  if (isRight) {
                    cls = 'border-[#16A34A] bg-[#F0FDF4] text-[#14532D]';
                  } else if (isSelected && !isRight) {
                    cls = 'border-[#E11D48] bg-[#FFF1F2] text-[#881337]';
                  } else {
                    cls = 'border-[#F2E7F7] bg-white text-[#957CAD] opacity-65';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectOption(optIdx)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${cls}`}
                  >
                    <span>{opt}</span>
                    {picked !== null && isRight && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
                    )}
                    {picked !== null && isSelected && !isRight && (
                      <XCircle className="h-4 w-4 shrink-0 text-[#E11D48]" />
                    )}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#FAF5FC] px-4 py-3 text-sm text-[#4F3966]">
                <span>{item.explanation}</span>
                <button
                  type="button"
                  onClick={() => speakSpanish(item.options[item.correctIndex], { rate: 0.92, region })}
                  aria-label="Прослушать верный ответ"
                  className="shrink-0 cursor-pointer text-[#6D28D9] hover:text-[#4C1D95]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-1.5">
              {items.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Вопрос ${i + 1}`}
                  className={`h-2.5 w-6 cursor-pointer rounded-full transition-colors ${
                    solvedIds.includes(c.id)
                      ? 'bg-[#16A34A]'
                      : i === idx
                        ? 'bg-[#DB2777]'
                        : 'bg-[#EADBF0]'
                  }`}
                />
              ))}
            </div>

            {idx < items.length - 1 && (
              <button
                type="button"
                onClick={() => goTo(idx + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#241138] px-4 py-2 text-sm font-semibold text-[#FDE047] hover:bg-[#3B1E5C]"
              >
                Дальше
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Exercise 1.2: Clean NO-HINTS draggable clock for setting the target time */
export function ClockSetHandsExercise({ region, content }: ClockProps) {
  const challenges = content.clockChallenges;
  const [hours24, setHours24] = useState(12);
  const [minutes, setMinutes] = useState(0);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const currentChallenge = challenges[challengeIdx];
  const breakdown = describeSpanishTime(hours24, minutes, region);

  const adjustMinutes = (delta: number) => {
    const total = (hours24 * 60 + minutes + delta + 1440) % 1440;
    setHours24(Math.floor(total / 60));
    setMinutes(total % 60);
    setStatus('idle');
  };

  const checkClockChallenge = () => {
    const exactMatch =
      hours24 === currentChallenge.targetHour24 && minutes === currentChallenge.targetMinute;
    if (exactMatch) {
      setStatus('correct');
      playFeedbackTone('correct');
      if (!solvedIds.includes(currentChallenge.id)) {
        setSolvedIds((prev) => [...prev, currentChallenge.id]);
      }
    } else {
      setStatus('wrong');
      playFeedbackTone('wrong');
    }
  };

  const goToChallenge = (idx: number) => {
    setChallengeIdx(idx);
    setStatus('idle');
    setShowHint(false);
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-bold text-[#241138]">Поставь стрелки</h3>
        <div className="flex items-center gap-3">
          <span className="font-mono-num text-xs font-bold text-[#6D28D9]">
            {solvedIds.length}/{challenges.length}
          </span>
          <div className="flex gap-1.5">
            {challenges.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => goToChallenge(i)}
                aria-label={`Задача ${i + 1}`}
                className={`h-2.5 w-6 cursor-pointer rounded-full transition-colors ${
                  solvedIds.includes(c.id)
                    ? 'bg-[#16A34A]'
                    : i === challengeIdx
                      ? 'bg-[#DB2777]'
                      : 'bg-[#EADBF0]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-between gap-4 lg:col-span-5">
          <div className="flex w-full items-center justify-between">
            <span className="font-mono-num text-2xl font-semibold text-[#241138]">
              {breakdown.digital}
            </span>
            <button
              type="button"
              onClick={() => {
                setHours24((h) => (h + 12) % 24);
                setStatus('idle');
              }}
              className="cursor-pointer rounded-lg bg-[#FEF08A] px-3 py-1.5 text-xs font-bold text-[#241138] hover:bg-[#FDE047]"
            >
              {hours24 < 12 ? '00–11' : '12–23'} · ±12ч
            </button>
          </div>

          {/* Clean draggable clock WITHOUT y/menos guides */}
          <AnalogClockSvg
            hours24={hours24}
            minutes={minutes}
            size={245}
            interactive
            showGuides={false}
            onChange={(h, m) => {
              setHours24(h);
              setMinutes(m);
              setStatus('idle');
            }}
          />

          <div className="flex flex-wrap justify-center gap-2">
            {[-15, -5, 5, 15].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => adjustMinutes(d)}
                className="cursor-pointer rounded-lg border border-[#EADBF0] px-3 py-1.5 font-mono-num text-xs font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
              >
                {d > 0 ? `+${d}` : d} мин
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-[#F0E4F5] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div>
            <p className="font-display text-2xl font-bold leading-snug text-[#241138]">
              {currentChallenge.prompt}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => speakSpanish(currentChallenge.audioText, { rate: 0.9, region })}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F5EEFC] px-3.5 py-2 text-sm font-semibold text-[#6D28D9] hover:bg-[#EADBF8]"
              >
                <Volume2 className="h-4 w-4" />
                Послушать
              </button>
              <button
                type="button"
                onClick={() => setShowHint((s) => !s)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FEFCE8] px-3.5 py-2 text-sm font-semibold text-[#854D0E] hover:bg-[#FEF08A]"
              >
                <Lightbulb className="h-4 w-4" />
                Подсказка
              </button>
            </div>

            {showHint && (
              <p className="mt-3 rounded-xl bg-[#FEFCE8] px-4 py-2.5 text-sm text-[#713F12]">
                {currentChallenge.hint}
              </p>
            )}

            {status === 'correct' && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#F0FDF4] p-4 text-sm text-[#14532D]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                <div>
                  <p className="font-bold">Верно!</p>
                  <p className="mt-0.5">{currentChallenge.explanation}</p>
                </div>
              </div>
            )}

            {status === 'wrong' && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#FFF1F2] p-4 text-sm text-[#881337]">
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D48]" />
                <div>
                  <p className="font-bold">Проверь стрелки и время суток (±12ч).</p>
                  <p className="mt-0.5">
                    Сейчас стоит <span className="font-mono-num font-semibold">{breakdown.digital}</span>.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={checkClockChallenge}
              className="cursor-pointer rounded-xl bg-[#DB2777] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#BE185D]"
            >
              Проверить
            </button>
            <button
              type="button"
              onClick={() => {
                setHours24(currentChallenge.targetHour24);
                setMinutes(currentChallenge.targetMinute);
                setStatus('correct');
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EADBF0] px-4 py-2.5 text-sm font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
            >
              <RotateCcw className="h-4 w-4" />
              Ответ
            </button>
            {challengeIdx < challenges.length - 1 && (
              <button
                type="button"
                onClick={() => goToChallenge(challengeIdx + 1)}
                className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#241138] px-4 py-2.5 text-sm font-semibold text-[#FDE047] hover:bg-[#3B1E5C]"
              >
                Дальше
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
