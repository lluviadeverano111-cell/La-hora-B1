import { useState } from 'react';
import { Volume2, ArrowRight } from 'lucide-react';
import {
  IMAGES,
  IRREGULAR_PARTICIPLES,
  type TheoryGroup,
} from '../data/lessonData';
import { speakSpanish, type Region } from '../utils/audio';

interface TheoryCardProps {
  region: Region;
  group: TheoryGroup;
  pluscuamperfectoFormula?: string;
}

const BACKDROP_MAP: Record<TheoryGroup['id'], { src: string; alt: string }> = {
  dial: {
    src: IMAGES.theoryDial,
    alt: 'Иллюстрация с винтажными часами и стрелками на розово-сиреневом фоне',
  },
  prepositions: {
    src: IMAGES.theoryCafe,
    alt: 'Испанское уличное кафе с часами на закате',
  },
  relative: {
    src: IMAGES.theoryHourglass,
    alt: 'Песочные часы и бумажные самолётики в сиренево-жёлтых тонах',
  },
  pluscuamperfecto: {
    src: IMAGES.dinner,
    alt: 'Готовый испанский ужин на столе к восьми вечера',
  },
  hace: {
    src: IMAGES.theoryHourglass,
    alt: 'Песочные часы и календарь для выражений с hace и hacía',
  },
};

const PLAQUE_STYLES = [
  {
    box: 'bg-[#FFF0F7]/96 border-[#F9A8D4] text-[#241138]',
    ru: 'text-[#BE185D]',
    note: 'text-[#6B3A5E]',
    btnIdle: 'bg-[#FCE7F3] text-[#BE185D] hover:bg-[#FBCFE8]',
    btnActive: 'bg-[#DB2777] text-white',
  },
  {
    box: 'bg-[#FEFCE8]/96 border-[#FDE047] text-[#241138]',
    ru: 'text-[#A16207]',
    note: 'text-[#6E5322]',
    btnIdle: 'bg-[#FEF08A] text-[#713F12] hover:bg-[#FDE047]',
    btnActive: 'bg-[#241138] text-[#FDE047]',
  },
  {
    box: 'bg-[#F5EEFF]/96 border-[#D8B4FE] text-[#241138]',
    ru: 'text-[#6D28D9]',
    note: 'text-[#553B75]',
    btnIdle: 'bg-[#EDE9FE] text-[#6D28D9] hover:bg-[#DDD6FE]',
    btnActive: 'bg-[#6D28D9] text-white',
  },
];

export function TheoryCard({ region, group, pluscuamperfectoFormula }: TheoryCardProps) {
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const backdrop = BACKDROP_MAP[group.id];

  const handleSpeak = (text: string) => {
    const clean = text.replace(/\s*·\s*/g, '. ').replace(/\s*\/\s*/g, '. ');
    speakSpanish(clean, {
      rate: 0.92,
      region,
      onStart: () => setSpeakingText(text),
      onEnd: () => setSpeakingText(null),
      onError: () => setSpeakingText(null),
    });
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E5D1EE] bg-[#2C1445]">
      {/* Illustrated poster background */}
      {!imgFailed ? (
        <img
          src={backdrop.src}
          alt={backdrop.alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#F472B6] via-[#7C3AED] to-[#FACC15]"
        />
      )}

      {/* Measured contrast scrim so artwork shines through while plaques pop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#241138]/50 via-[#241138]/30 to-[#241138]/60"
      />

      <div className="relative z-10 p-5 sm:p-7 md:p-8">
        {/* Pluscuamperfecto timeline plaque */}
        {group.id === 'pluscuamperfecto' && (
          <div className="mb-5 rounded-2xl border border-[#FDE047]/60 bg-[#241138]/92 p-5 text-white shadow-md backdrop-blur-xs">
            <div className="flex flex-wrap items-center gap-4">
              <div className="rounded-xl bg-[#6D28D9]/75 px-4 py-2.5">
                <span className="font-mono-num text-xs font-bold text-[#FDE047]">19:30 · раньше</span>
                <p className="mt-0.5 font-display text-lg font-semibold italic text-white">
                  ya habían preparado la cena
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#FDE047]" aria-hidden="true" />
              <div className="rounded-xl bg-[#DB2777]/85 px-4 py-2.5">
                <span className="font-mono-num text-xs font-bold text-[#FEF08A]">20:00 · позже</span>
                <p className="mt-0.5 font-display text-lg font-semibold italic text-white">
                  cuando llegué a casa
                </p>
              </div>
            </div>
            {pluscuamperfectoFormula && (
              <div className="mt-3 space-y-1 text-sm text-[#F3E8FF]">
                <p>
                  <span className="text-xs font-semibold text-[#C4B5FD]">Прошлое: </span>
                  <strong className="text-[#FDE047]">{pluscuamperfectoFormula}</strong> + participio
                </p>
                <p>
                  <span className="text-xs font-semibold text-[#C4B5FD]">Будущее: </span>
                  <strong className="text-[#FDE047]">
                    {region === 'latam'
                      ? 'habré / habrás / habrá / habremos / habrán (ustedes)'
                      : 'habré / habrás / habrá / habremos / habréis / habrán'}
                  </strong>{' '}
                  + participio
                </p>
              </div>
            )}
          </div>
        )}

        {/* Theory rules on colorful plaques over the illustration */}
        <div className="grid gap-4 md:grid-cols-2">
          {group.rows.map((row, idx) => {
            const palette = PLAQUE_STYLES[idx % PLAQUE_STYLES.length];
            const isSpeaking = speakingText === row.es;
            const spanFull = group.rows.length % 2 === 1 && idx === group.rows.length - 1;

            return (
              <div
                key={row.es}
                className={`flex items-start justify-between gap-3 rounded-2xl border p-4 shadow-md backdrop-blur-xs sm:p-5 ${palette.box} ${
                  spanFull ? 'md:col-span-2' : ''
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-bold leading-snug">{row.es}</p>
                  <p className={`mt-1.5 text-sm font-semibold ${palette.ru}`}>{row.ru}</p>
                  {row.note && <p className={`mt-1.5 text-xs leading-relaxed ${palette.note}`}>{row.note}</p>}
                </div>

                <button
                  type="button"
                  onClick={() => handleSpeak(row.es)}
                  aria-label={`Прослушать: ${row.es}`}
                  className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#241138] ${
                    isSpeaking ? palette.btnActive : palette.btnIdle
                  }`}
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Irregular participles sunny plaque for Pluscuamperfecto */}
        {group.id === 'pluscuamperfecto' && (
          <div className="mt-5 rounded-2xl border border-[#FDE047] bg-[#FEFCE8]/96 p-4 shadow-md backdrop-blur-xs sm:p-5">
            <p className="text-xs font-bold text-[#854D0E]">Нерегулярные причастия</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {IRREGULAR_PARTICIPLES.map((item) => (
                <button
                  key={item.inf}
                  type="button"
                  onClick={() => handleSpeak(`había ${item.part}`)}
                  className="cursor-pointer rounded-xl border border-[#FDE047] bg-white px-3 py-1.5 text-sm font-medium text-[#241138] shadow-xs transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#7C3AED]"
                  title={item.ru}
                >
                  <span className="text-[#886EA3]">{item.inf} →</span>{' '}
                  <span className="font-bold text-[#6D28D9]">{item.part}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
