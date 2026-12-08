import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Clock, Eye, RotateCcw, Volume2, X } from 'lucide-react';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface TimeEtiquetteGamesProps {
  region: Region;
}

/* ───────────────────────── Game 1 Data: Visual Clock-Gate Timeline ───────────────────────── */

interface TimelineGateRound {
  id: string;
  gateTime: string;
  gateLabelEs: string; // e.g. 'las ocho'
  eventTime: string;
  eventPercent: number; // 0..100 position along the timeline bar (gate is at 50%)
  ruEvent: string;
  correctSide: 'antes' | 'despues';
  sentenceEs: string;
  tip: string;
}

function getTimelineGateRounds(region: Region): TimelineGateRound[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'tg1',
      gateTime: '08:00',
      gateLabelEs: 'las ocho',
      eventTime: '07:35',
      eventPercent: 26,
      ruEvent: 'Salir de casa para evitar el tráfico.',
      correctSide: 'antes',
      sentenceEs: 'Salgo de casa antes de las ocho para evitar el tráfico.',
      tip: '07:35 — раньше 08:00 → «antes de las ocho».',
    },
    {
      id: 'tg2',
      gateTime: '20:00',
      gateLabelEs: 'las ocho',
      eventTime: '20:40',
      eventPercent: 78,
      ruEvent: 'Cenar en casa con toda la familia.',
      correctSide: 'despues',
      sentenceEs: 'Cenamos en casa después de las ocho.',
      tip: '20:40 — позже 20:00 → «después de las ocho».',
    },
    {
      id: 'tg3',
      gateTime: '08:00',
      gateLabelEs: 'las ocho',
      eventTime: '08:25',
      eventPercent: 72,
      ruEvent: 'Llamar a la oficina para hablar con el jefe.',
      correctSide: 'despues',
      sentenceEs: 'Llamo a la oficina después de las ocho.',
      tip: '08:25 — уже после 08:00 → «después de las ocho».',
    },
    {
      id: 'tg4',
      gateTime: '20:00',
      gateLabelEs: 'las ocho',
      eventTime: '19:20',
      eventPercent: 22,
      ruEvent: 'Recoger el paquete en la tienda.',
      correctSide: 'antes',
      sentenceEs: 'Tengo que recoger el paquete antes de las ocho.',
      tip: '19:20 — до закрытия в 20:00 → «antes de las ocho».',
    },
    {
      id: 'tg5',
      gateTime: '14:00',
      gateLabelEs: 'las dos',
      eventTime: '14:30',
      eventPercent: 75,
      ruEvent: isLatam
        ? 'Almorzar en el café con unos amigos.'
        : 'Comer en el café con unos amigos.',
      correctSide: 'despues',
      sentenceEs: isLatam
        ? 'Almorzamos en el café después de las dos.'
        : 'Comemos en el café después de las dos.',
      tip: '14:30 — после двух → «después de las dos».',
    },
    {
      id: 'tg6',
      gateTime: '12:00',
      gateLabelEs: 'las doce',
      eventTime: '11:15',
      eventPercent: 24,
      ruEvent: isLatam ? 'Enviar el reporte al jefe.' : 'Enviar el informe al jefe.',
      correctSide: 'antes',
      sentenceEs: isLatam
        ? 'Envío el reporte antes de las doce.'
        : 'Envío el informe antes de las doce.',
      tip: '11:15 — до двенадцати → «antes de las doce».',
    },
  ];
}

/* ───────────────────────── Game 2 Data: Etiquette Stamp Detector ───────────────────────── */

interface StampCard {
  id: string;
  timeWordsEs: string;
  sceneEs: string;
  correct: 'a tiempo' | 'a deshoras';
  sentenceEs: string;
  tip: string;
}

function getStampCards(region: Region): StampCard[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'st1',
      timeWordsEs: 'Son las dos y cuarto de la madrugada.',
      sceneEs:
        'Un compañero de trabajo te llama por un tema urgente cuando ya llevas horas durmiendo.',
      correct: 'a deshoras',
      sentenceEs: 'Mi compañero siempre llama a deshoras.',
      tip: 'Llamar de madrugada, fuera de un horario normal → «a deshoras».',
    },
    {
      id: 'st2',
      timeWordsEs: isLatam
        ? 'Faltan cinco para las siete de la tarde.'
        : 'Son las siete menos cinco de la tarde.',
      sceneEs: isLatam
        ? 'El bus sale a las siete en punto y tú ya estás en la terminal con tu boleto.'
        : 'El tren sale a las siete en punto y tú ya estás en el andén con tu billete.',
      correct: 'a tiempo',
      sentenceEs: isLatam
        ? 'Llegamos justo a tiempo para el bus.'
        : 'Llegamos justo a tiempo para el tren.',
      tip: 'Llegar antes de la salida, sin retraso → «a tiempo».',
    },
    {
      id: 'st3',
      timeWordsEs: isLatam
        ? 'Faltan veinte para las cinco de la tarde.'
        : 'Son las cinco menos veinte de la tarde.',
      sceneEs: isLatam
        ? 'Con tantas reuniones te olvidaste de almorzar y tomas la sopa ahora.'
        : 'Con tantas reuniones te olvidaste de comer y te tomas la sopa ahora.',
      correct: 'a deshoras',
      sentenceEs: isLatam
        ? 'Hoy estoy almorzando a deshoras.'
        : 'Hoy estoy comiendo a deshoras.',
      tip: isLatam
        ? 'Almorzar muy tarde, fuera del horario habitual → «a deshoras».'
        : 'Comer muy tarde, fuera del horario habitual → «a deshoras».',
    },
    {
      id: 'st4',
      timeWordsEs: isLatam
        ? 'Faltan cinco para las diez de la mañana.'
        : 'Son las diez menos cinco de la mañana.',
      sceneEs: 'El examen empieza a las diez en punto y ya estás en el aula.',
      correct: 'a tiempo',
      sentenceEs: 'Llegué a tiempo al examen.',
      tip: 'Llegar sin retraso, antes de empezar → «a tiempo».',
    },
    {
      id: 'st5',
      timeWordsEs: isLatam
        ? 'Faltan diez para la medianoche.'
        : 'Son las doce menos diez de la noche.',
      sceneEs: 'El vecino de arriba enciende la aspiradora en plena noche.',
      correct: 'a deshoras',
      sentenceEs: 'El vecino limpia la casa a deshoras.',
      tip: 'Hacer ruido casi a medianoche, en un momento inoportuno → «a deshoras».',
    },
    {
      id: 'st6',
      timeWordsEs: isLatam
        ? 'Faltan cinco para las ocho de la noche.'
        : 'Son las ocho menos cinco de la tarde.',
      sceneEs: isLatam
        ? 'La obra de teatro empieza a las ocho y acaban de sentarse en sus asientos.'
        : 'La obra de teatro empieza a las ocho y acabáis de sentaros en vuestras butacas.',
      correct: 'a tiempo',
      sentenceEs: 'Entramos al teatro justo a tiempo.',
      tip: 'Entrar justo antes de que empiece la obra → «justo a tiempo».',
    },
  ];
}

/* ───────────────────────── Game 3 Data: Crazy Tuesday Story Blitz ───────────────────────── */

type BlitzOption = 'antes de las ocho' | 'después de las ocho' | 'a tiempo' | 'a deshoras';

const BLITZ_OPTIONS: BlitzOption[] = [
  'antes de las ocho',
  'después de las ocho',
  'a tiempo',
  'a deshoras',
];

interface BlitzEpisode {
  id: string;
  time: string;
  ruContext: string;
  before: string;
  after: string;
  correct: BlitzOption;
  tip: string;
}

function getBlitzEpisodes(region: Region): BlitzEpisode[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'bz1',
      time: '07:45',
      ruContext: 'Нужно выехать до 8:00, пока нет пробок.',
      before: 'Salgo de casa ',
      after: ' para evitar el tráfico.',
      correct: 'antes de las ocho',
      tip: '07:45 — раньше восьми → «antes de las ocho».',
    },
    {
      id: 'bz2',
      time: '08:55',
      ruContext: 'Рабочий день начинается в 9:00, ты успела!',
      before: isLatam ? 'Hoy por fin llegué ' : 'Hoy por fin he llegado ',
      after: ' a la oficina.',
      correct: 'a tiempo',
      tip: 'Пришла вовремя, без опоздания → «a tiempo».',
    },
    {
      id: 'bz3',
      time: '16:30',
      ruContext: 'Когда завал на работе, приходится обедать совсем не вовремя.',
      before: isLatam
        ? 'Cuando tengo mucho trabajo, siempre almuerzo '
        : 'Cuando tengo mucho trabajo, siempre como ',
      after: '.',
      correct: 'a deshoras',
      tip: 'Есть в сбитый, неурочный час → «a deshoras».',
    },
    {
      id: 'bz4',
      time: '20:25',
      ruContext: 'В спортзал лучше ходить после 20:00 — меньше народу.',
      before: 'Me gusta entrenar ',
      after: ' porque hay menos gente.',
      correct: 'después de las ocho',
      tip: '20:25 — после восьми вечера → «después de las ocho».',
    },
    {
      id: 'bz5',
      time: '21:55',
      ruContext: 'Фильм в 22:00 — вы успели купить билеты прямо перед началом.',
      before: '¡Qué suerte! Llegamos justo ',
      after: ' al cine.',
      correct: 'a tiempo',
      tip: '«Как раз вовремя» → «justo a tiempo».',
    },
    {
      id: 'bz6',
      time: '23:50',
      ruContext: 'Подруга присылает голосовые почти в полночь.',
      before: 'No entiendo por qué siempre me escribe ',
      after: '.',
      correct: 'a deshoras',
      tip: 'Писать/звонить слишком поздно ночью → «a deshoras».',
    },
  ];
}

export function TimeEtiquetteGames({ region }: TimeEtiquetteGamesProps) {
  /* Game 1 state */
  const gateRounds = getTimelineGateRounds(region);
  const [gateIdx, setGateIdx] = useState(0);
  const [gateAnswers, setGateAnswers] = useState<Record<string, 'antes' | 'despues'>>({});

  /* Game 2 state */
  const stampCards = getStampCards(region);
  const [stampIdx, setStampIdx] = useState(0);
  const [stampAnswers, setStampAnswers] = useState<Record<string, 'a tiempo' | 'a deshoras'>>({});

  /* Game 3 state */
  const blitzEpisodes = getBlitzEpisodes(region);
  const [blitzAnswers, setBlitzAnswers] = useState<Record<string, BlitzOption>>({});

  /* Helpers for Game 1 */
  const currentGate = gateRounds[gateIdx];
  const gatePicked = gateAnswers[currentGate.id];
  const gateCorrectCount = gateRounds.filter((r) => gateAnswers[r.id] === r.correctSide).length;

  const chooseGate = (side: 'antes' | 'despues') => {
    setGateAnswers((prev) => ({ ...prev, [currentGate.id]: side }));
    playFeedbackTone(side === currentGate.correctSide ? 'correct' : 'wrong');
  };

  /* Helpers for Game 2 */
  const currentStamp = stampCards[stampIdx];
  const stampPicked = stampAnswers[currentStamp.id];
  const stampCorrectCount = stampCards.filter((c) => stampAnswers[c.id] === c.correct).length;

  const chooseStamp = (val: 'a tiempo' | 'a deshoras') => {
    setStampAnswers((prev) => ({ ...prev, [currentStamp.id]: val }));
    playFeedbackTone(val === currentStamp.correct ? 'correct' : 'wrong');
  };

  /* Helpers for Game 3 */
  const blitzCorrectCount = blitzEpisodes.filter((ep) => blitzAnswers[ep.id] === ep.correct).length;
  const blitzAnsweredCount = Object.keys(blitzAnswers).length;

  const chooseBlitz = (ep: BlitzEpisode, opt: BlitzOption) => {
    setBlitzAnswers((prev) => ({ ...prev, [ep.id]: opt }));
    playFeedbackTone(opt === ep.correct ? 'correct' : 'wrong');
  };

  const revealBlitzAll = () => {
    const all: Record<string, BlitzOption> = {};
    blitzEpisodes.forEach((ep) => {
      all[ep.id] = ep.correct;
    });
    setBlitzAnswers(all);
  };

  return (
    <div className="space-y-6">
      {/* ════════════════════ GAME 1: VISUAL CLOCK-GATE TIMELINE ════════════════════ */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">6.</span>Игра 1 · По какую сторону от часа?
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Посмотри на время события и нажми на нужную половину шкалы: «antes de» или «después de»
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="font-mono-num tabular-nums text-[#DB2777]">
              {gateCorrectCount} / {gateRounds.length}
            </span>
            {Object.keys(gateAnswers).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setGateAnswers({});
                  setGateIdx(0);
                }}
                className="inline-flex cursor-pointer items-center gap-1 text-[#7D6499] hover:text-[#241138]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Заново
              </button>
            )}
          </div>
        </div>

        {/* Event ticket */}
        <div className="rounded-2xl border border-[#F0E4F5] bg-[#FDF9FC] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#241138] px-3.5 py-2 font-mono-num text-lg font-bold tabular-nums text-[#FDE047]">
                <Clock className="h-4 w-4 text-[#FDE047]" aria-hidden="true" />
                {currentGate.eventTime}
              </span>
              <p className="text-base font-bold text-[#241138]">{currentGate.ruEvent}</p>
            </div>
            <span className="font-mono-num text-xs font-semibold tabular-nums text-[#886EA3]">
              Раунд {gateIdx + 1} из {gateRounds.length}
            </span>
          </div>

          {/* Interactive split timeline gate */}
          <div className="relative mt-6 grid grid-cols-2 gap-3">
            {/* Center clock gate marker */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-[#241138] bg-[#FDE047] px-3 py-1 font-mono-num text-sm font-extrabold tabular-nums text-[#241138] shadow-sm"
            >
              {currentGate.gateTime}
            </div>

            {(
              [
                {
                  side: 'antes',
                  label: `← antes de ${currentGate.gateLabelEs}`,
                  sub: `до ${currentGate.gateTime}`,
                  idle: 'border-[#F9A8D4] bg-[#FFF0F7] text-[#9D174D] hover:border-[#DB2777] hover:bg-[#FCE7F3]',
                },
                {
                  side: 'despues',
                  label: `después de ${currentGate.gateLabelEs} →`,
                  sub: `после ${currentGate.gateTime}`,
                  idle: 'border-[#D8B4FE] bg-[#F5EEFF] text-[#5B21B6] hover:border-[#6D28D9] hover:bg-[#EDE9FE]',
                },
              ] as const
            ).map((zone) => {
              const isPicked = gatePicked === zone.side;
              const isRight = zone.side === currentGate.correctSide;

              let cls: string = zone.idle;
              if (isPicked && isRight) {
                cls = 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500';
              } else if (isPicked && !isRight) {
                cls = 'border-rose-500 bg-rose-50 text-rose-900 ring-2 ring-rose-400';
              }

              return (
                <button
                  key={zone.side}
                  type="button"
                  onClick={() => chooseGate(zone.side)}
                  className={`flex min-h-[96px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 px-4 py-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#241138] ${cls}`}
                >
                  <span className="font-display text-base font-bold sm:text-lg">{zone.label}</span>
                  <span className="mt-1 text-xs font-semibold opacity-80">{zone.sub}</span>
                  {isPicked && (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold">
                      {isRight ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Верно
                        </>
                      ) : (
                        <>
                          <X className="h-3.5 w-3.5" /> Другая сторона
                        </>
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Visual ruler bar showing exact pin once answered */}
          <div className="relative mt-4 h-2.5 w-full rounded-full bg-[#EFE3F4]">
            <div className="absolute top-0 left-1/2 h-full w-0.5 -translate-x-1/2 bg-[#241138]" />
            {gatePicked && (
              <div
                style={{ left: `${currentGate.eventPercent}%` }}
                className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm transition-all ${
                  gatePicked === currentGate.correctSide ? 'bg-emerald-600' : 'bg-rose-500'
                }`}
              />
            )}
          </div>

          {/* Immediate result & audio */}
          {gatePicked && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 border border-[#EFE3F4]">
              <div>
                <p
                  className={`text-sm font-bold ${
                    gatePicked === currentGate.correctSide ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  {gatePicked === currentGate.correctSide ? 'Верно! ' : 'Посмотри на часы: '}
                  <span className="text-[#241138]">{currentGate.sentenceEs}</span>
                </p>
                <p className="mt-0.5 text-xs text-[#634B7A]">{currentGate.tip}</p>
              </div>
              <button
                type="button"
                onClick={() => speakSpanish(currentGate.sentenceEs, { rate: 0.92, region })}
                aria-label={`Прослушать: ${currentGate.sentenceEs}`}
                className="shrink-0 cursor-pointer rounded-xl bg-[#FCE7F3] p-2.5 text-[#BE185D] hover:bg-[#FBCFE8]"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Round selector bar */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setGateIdx((i) => (i - 1 + gateRounds.length) % gateRounds.length)}
            aria-label="Предыдущий раунд"
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#EADBF0] px-3 py-2 text-xs font-semibold text-[#5B4275] hover:bg-[#FAF5FF]"
          >
            <ChevronLeft className="h-4 w-4" />
            Назад
          </button>

          <div className="flex items-center gap-1.5">
            {gateRounds.map((r, i) => {
              const ans = gateAnswers[r.id];
              const isCurr = i === gateIdx;
              let dotCls = 'border-[#E2D0EC] bg-white text-[#7D6499]';
              if (ans === r.correctSide) {
                dotCls = 'border-emerald-600 bg-emerald-600 text-white';
              } else if (ans) {
                dotCls = 'border-rose-500 bg-rose-500 text-white';
              }
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setGateIdx(i)}
                  className={`h-8 w-8 cursor-pointer rounded-lg border font-mono-num text-xs font-bold tabular-nums transition-transform ${dotCls} ${
                    isCurr ? 'ring-2 ring-[#241138] ring-offset-1' : ''
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setGateIdx((i) => (i + 1) % gateRounds.length)}
            aria-label="Следующий раунд"
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#241138] px-3.5 py-2 text-xs font-bold text-[#FDE047] hover:bg-[#3B1D5C]"
          >
            Дальше
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ════════════════════ GAME 2: ETIQUETTE STAMP DETECTOR ════════════════════ */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">7.</span>Игра 2 · A tiempo или a deshoras?
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Прочитай ситуацию и поставь нужный штамп: a tiempo или a deshoras?
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="font-mono-num tabular-nums text-[#6D28D9]">
              {stampCorrectCount} / {stampCards.length}
            </span>
            {Object.keys(stampAnswers).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setStampAnswers({});
                  setStampIdx(0);
                }}
                className="inline-flex cursor-pointer items-center gap-1 text-[#7D6499] hover:text-[#241138]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Заново
              </button>
            )}
          </div>
        </div>

        {/* Situation card with Spanish time written in words */}
        <div className="rounded-2xl border border-[#E5D1EE] bg-gradient-to-br from-[#241138] to-[#3B1D5C] p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-display text-lg font-bold italic text-[#FDE047] sm:text-xl">
              {currentStamp.timeWordsEs}
            </span>

            {stampPicked && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1 font-display text-sm font-bold uppercase tracking-wide ${
                  stampPicked === currentStamp.correct
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                    : 'border-rose-400 bg-rose-500/20 text-rose-200'
                }`}
              >
                {stampPicked === currentStamp.correct ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <X className="h-4 w-4" />
                )}
                {stampPicked}
              </span>
            )}
          </div>

          <p className="mt-3 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
            {currentStamp.sceneEs}
          </p>

          {/* Two tactile game stamps without Russian translations */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {(
              [
                {
                  value: 'a tiempo',
                  title: 'A tiempo',
                  idle: 'border-[#FDE047]/50 bg-white/10 text-white hover:bg-[#FDE047] hover:text-[#241138]',
                },
                {
                  value: 'a deshoras',
                  title: 'A deshoras',
                  idle: 'border-[#F9A8D4]/50 bg-white/10 text-white hover:bg-[#DB2777] hover:text-white',
                },
              ] as const
            ).map((btn) => {
              const isPicked = stampPicked === btn.value;
              const isRight = btn.value === currentStamp.correct;

              let cls: string = btn.idle;
              if (isPicked && isRight) {
                cls = 'border-emerald-400 bg-emerald-600 text-white';
              } else if (isPicked && !isRight) {
                cls = 'border-rose-400 bg-rose-600 text-white';
              }

              return (
                <button
                  key={btn.value}
                  type="button"
                  onClick={() => chooseStamp(btn.value)}
                  className={`flex cursor-pointer items-center justify-center rounded-xl border-2 px-4 py-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047] ${cls}`}
                >
                  <span className="font-display text-lg font-bold">{btn.title}</span>
                </button>
              );
            })}
          </div>

          {stampPicked && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/12 px-4 py-3">
              <div>
                <p className="text-sm font-bold text-[#FDE047]">{currentStamp.sentenceEs}</p>
                <p className="mt-0.5 text-xs text-[#F3E8FF]">{currentStamp.tip}</p>
              </div>
              <button
                type="button"
                onClick={() => speakSpanish(currentStamp.sentenceEs, { rate: 0.92, region })}
                aria-label={`Прослушать: ${currentStamp.sentenceEs}`}
                className="shrink-0 cursor-pointer rounded-xl bg-[#FDE047] p-2.5 text-[#241138] hover:bg-[#FEF08A]"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Situation navigation */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStampIdx((i) => (i - 1 + stampCards.length) % stampCards.length)}
            aria-label="Предыдущая карточка"
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#EADBF0] px-3 py-2 text-xs font-semibold text-[#5B4275] hover:bg-[#FAF5FF]"
          >
            <ChevronLeft className="h-4 w-4" />
            Назад
          </button>

          <div className="flex items-center gap-1.5">
            {stampCards.map((c, i) => {
              const ans = stampAnswers[c.id];
              const isCurr = i === stampIdx;
              let dotCls = 'border-[#E2D0EC] bg-white text-[#7D6499]';
              if (ans === c.correct) {
                dotCls = 'border-emerald-600 bg-emerald-600 text-white';
              } else if (ans) {
                dotCls = 'border-rose-500 bg-rose-500 text-white';
              }
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setStampIdx(i)}
                  className={`h-8 w-8 cursor-pointer rounded-lg border font-mono-num text-xs font-bold tabular-nums transition-transform ${dotCls} ${
                    isCurr ? 'ring-2 ring-[#241138] ring-offset-1' : ''
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setStampIdx((i) => (i + 1) % stampCards.length)}
            aria-label="Следующая карточка"
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#DB2777] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#BE185D]"
          >
            Дальше
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ════════════════════ GAME 3: CRAZY TUESDAY STORY BLITZ ════════════════════ */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">8.</span>Игра 3 · Спаси вторник! Блиц по часам
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Пройди день с утра до полуночи и вставь в каждую сцену нужное выражение
            </p>
          </div>
          {blitzAnsweredCount > 0 && (
            <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
              {blitzCorrectCount} / {blitzEpisodes.length}
            </span>
          )}
        </div>

        {/* Visual day progress bar */}
        <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-[#F3E8FA]">
          <div
            style={{ width: `${(blitzCorrectCount / blitzEpisodes.length) * 100}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[#DB2777] to-[#6D28D9] transition-all duration-300"
          />
        </div>

        <div className="space-y-4">
          {blitzEpisodes.map((ep) => {
            const picked = blitzAnswers[ep.id];
            const isCorrect = picked === ep.correct;
            const fullSentence = `${ep.before}${ep.correct}${ep.after}`;

            return (
              <div
                key={ep.id}
                className="rounded-2xl border border-[#EFE3F4] bg-[#FDF9FC] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
                      {ep.time}
                    </span>
                    <span className="text-xs font-semibold text-[#634B7A]">{ep.ruContext}</span>
                  </div>

                  {picked && (
                    <button
                      type="button"
                      onClick={() => speakSpanish(fullSentence, { rate: 0.92, region })}
                      aria-label={`Прослушать: ${fullSentence}`}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#6D28D9] hover:text-[#4C1D95]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Слушать
                    </button>
                  )}
                </div>

                <p className="mt-2 font-display text-lg font-bold leading-snug text-[#241138]">
                  {ep.before}
                  <span
                    className={`mx-1 inline-block rounded-lg border px-2.5 py-0.5 font-sans text-sm font-bold ${
                      !picked
                        ? 'border-dashed border-[#C084FC] bg-white text-[#886EA3]'
                        : isCorrect
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-rose-500 bg-rose-50 text-rose-800'
                    }`}
                  >
                    {picked ?? '…'}
                  </span>
                  {ep.after}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {BLITZ_OPTIONS.map((opt) => {
                    const isOptPicked = picked === opt;
                    const optIsRight = opt === ep.correct;

                    let cls =
                      'border-[#E2D0EC] bg-white text-[#4A3260] hover:border-[#6D28D9] hover:bg-[#F5EEFF]';
                    if (isOptPicked && optIsRight) {
                      cls = 'border-emerald-600 bg-emerald-600 text-white';
                    } else if (isOptPicked && !optIsRight) {
                      cls = 'border-rose-500 bg-rose-500 text-white';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => chooseBlitz(ep, opt)}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] ${cls}`}
                      >
                        {isOptPicked && optIsRight && <Check className="h-3.5 w-3.5" />}
                        {isOptPicked && !optIsRight && <X className="h-3.5 w-3.5" />}
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <p
                    className={`mt-2.5 text-xs font-semibold ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? 'Верно · ' : 'Попробуй ещё · '}
                    {ep.tip}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#F0E4F5] pt-4 text-xs font-semibold">
          <button
            type="button"
            onClick={revealBlitzAll}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#6D28D9] hover:text-[#4C1D95]"
          >
            <Eye className="h-3.5 w-3.5" />
            Ответы
          </button>
          <button
            type="button"
            onClick={() => setBlitzAnswers({})}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#7D6499] hover:text-[#241138]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить
          </button>
        </div>
      </div>
    </div>
  );
}
