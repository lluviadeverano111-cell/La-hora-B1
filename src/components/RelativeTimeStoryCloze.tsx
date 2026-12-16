import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Eye, RotateCcw, Volume2, X, XCircle } from 'lucide-react';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface RelativeTimeStoryClozeProps {
  region: Region;
}

interface StorySegment {
  type: 'text' | 'blank';
  content?: string;
  id?: string;
  num?: number;
  correct?: string;
  tip?: string;
}

interface StoryParagraph {
  id: string;
  segments: StorySegment[];
}

function getStoryData(region: Region): {
  title: string;
  subtitle: string;
  paragraphs: StoryParagraph[];
  bankOrder: string[];
} {
  const isLatam = region === 'latam';
  const approxMorning = isLatam ? 'como a las siete y pico' : 'sobre las siete y pico';
  const rushHour = isLatam ? 'hora pico' : 'hora punta';

  const paragraphs: StoryParagraph[] = [
    {
      id: 'p1',
      segments: [
        {
          type: 'text',
          content:
            'Ayer tuve una presentación clave en la oficina y viví una mañana contrarreloj. La noche anterior un cliente me llamó ',
        },
        {
          type: 'blank',
          id: 'r1',
          num: 1,
          correct: 'a deshoras',
          tip: 'Звонить среди ночи в неурочный час → «a deshoras».',
        },
        {
          type: 'text',
          content: isLatam
            ? ' para pedirme cambios urgentes: me mandó el último mensaje justo '
            : ' para pedirme cambios urgentes: me envió el último correo justo ',
        },
        {
          type: 'blank',
          id: 'r2',
          num: 2,
          correct: 'a medianoche',
          tip: '«В полночь» (00:00) всегда без артикля → «a medianoche».',
        },
        {
          type: 'text',
          content: isLatam
            ? `, cuando todo el barrio dormía. Por la mañana me desperté ${approxMorning}. De siete y cuarto a siete y media fui a toda velocidad y logré bañarme, desayunar y vestirme `
            : `, cuando todo el barrio dormía. Por la mañana me desperté ${approxMorning}. De siete y cuarto a siete y media fui a toda velocidad y logré ducharme, desayunar y vestirme `,
        },
        {
          type: 'blank',
          id: 'r3',
          num: 3,
          correct: 'en quince minutos',
          tip: 'С 7:15 до 7:30 все сборы заняли ровно 15 минут («за 15 минут») → «en quince minutos».',
        },
        {
          type: 'text',
          content: ', ¡todo un récord!, para poder salir de casa antes de las ocho.',
        },
      ],
    },
    {
      id: 'p2',
      segments: [
        {
          type: 'text',
          content: isLatam
            ? 'Cuando faltaba un cuarto para las ocho pedí un taxi, aunque era plena '
            : 'A las ocho menos cuarto pedí un taxi, aunque era plena ',
        },
        {
          type: 'blank',
          id: 'r4',
          num: 4,
          correct: rushHour,
          tip: isLatam
            ? '«Час пик» в Латинской Америке → «hora pico».'
            : '«Час пик» в Испании → «hora punta».',
        },
        {
          type: 'text',
          content: isLatam
            ? ' y las calles estaban congestionadas. El conductor me llamó enseguida y me dijo: «Tranquila, paso por ti '
            : ' y las calles estaban atascadas. El conductor me llamó enseguida y me dijo: «Tranquila, paso a recogerte ',
        },
        {
          type: 'blank',
          id: 'r5',
          num: 5,
          correct: 'dentro de un cuarto de hora',
          tip: 'От 7:45 до ровно 8:00 — «через четверть часа» в прямой речи: «dentro de un cuarto de hora» (с артиклем «un»).',
        },
        {
          type: 'text',
          content: isLatam
            ? ', a las ocho exactas, y si no hay accidentes cruzamos el centro en una media hora, más o menos». Al final tardó exactamente treinta minutos, desde las ocho hasta las ocho y media: recorrió toda la ciudad '
            : ', a las ocho clavadas, y si no hay accidentes cruzamos el centro en una media hora, más o menos». Al final tardó exactamente treinta minutos, desde las ocho hasta las ocho y media: recorrió toda la ciudad ',
        },
        {
          type: 'blank',
          id: 'r6',
          num: 6,
          correct: 'en media hora',
          tip: 'Точно 30 минут (с 8:00 до 8:30, «за полчаса») → «en media hora» (без артикля).',
        },
        {
          type: 'text',
          content: '.',
        },
      ],
    },
    {
      id: 'p3',
      segments: [
        {
          type: 'text',
          content: 'La reunión estaba fijada ',
        },
        {
          type: 'blank',
          id: 'r7',
          num: 7,
          correct: 'para las nueve en punto',
          tip: 'Дедлайн / назначенный срок «к ровно девяти» → «para las nueve en punto».',
        },
        {
          type: 'text',
          content: isLatam
            ? ', así que entré a la sala a las ocho y media, '
            : ', así que entré en la sala a las ocho y media, ',
        },
        {
          type: 'blank',
          id: 'r8',
          num: 8,
          correct: 'media hora antes',
          tip: '8:30 вместо 9:00 — «на полчаса раньше»: отрезок времени стоит впереди, «antes» в конце без «de».',
        },
        {
          type: 'text',
          content: isLatam
            ? ', para conectar la computadora con calma. Cuando faltaban cinco minutos para las nueve, mi compañera Lucía me mandó un audio diciendo: «¡Acabo de bajar del metro, llego '
            : ', para conectar el portátil con calma. Cuando faltaban cinco minutos para las nueve, mi compañera Lucía me mandó un audio diciendo: «¡Acabo de salir del metro, llego ',
        },
        {
          type: 'blank',
          id: 'r9',
          num: 9,
          correct: 'dentro de poco',
          tip: '«Скоро / вот-вот» в прямой речи (от настоящего момента) → «dentro de poco».',
        },
        {
          type: 'text',
          content: '!». Yo logré empezar ',
        },
        {
          type: 'blank',
          id: 'r10',
          num: 10,
          correct: 'a tiempo',
          tip: 'Начать без опоздания, вовремя → «a tiempo».',
        },
        {
          type: 'text',
          content: isLatam
            ? ', pero ella apareció a las nueve y cuarto —ya eran pasadas las nueve—, exactamente '
            : ', pero ella apareció a las nueve y cuarto —ya eran las nueve pasadas—, exactamente ',
        },
        {
          type: 'blank',
          id: 'r11',
          num: 11,
          correct: 'quince minutos después',
          tip: '9:15 вместо 9:00 — «на 15 минут позже»: отрезок времени впереди + «después» без «de».',
        },
        {
          type: 'text',
          content: '.',
        },
      ],
    },
    {
      id: 'p4',
      segments: [
        {
          type: 'text',
          content: isLatam
            ? 'La presentación duró una hora y salió genial. Después de las diez respiramos aliviadas y cerramos los últimos detalles. Cuando miramos el reloj ya eran las doce en punto, así que cerramos las computadoras '
            : 'La presentación duró una hora y salió genial. Después de las diez respiramos aliviadas y cerramos los últimos detalles. Cuando miramos el reloj ya eran las doce en punto, así que cerramos los portátiles ',
        },
        {
          type: 'blank',
          id: 'r12',
          num: 12,
          correct: 'al mediodía',
          tip: '«В полдень» (12:00): «mediodía» мужского рода → a + el = «al mediodía».',
        },
        {
          type: 'text',
          content: isLatam
            ? ' y nos sentamos a almorzar en la terraza '
            : ' y nos sentamos a comer en la terraza ',
        },
        {
          type: 'blank',
          id: 'r13',
          num: 13,
          correct: 'a eso de las doce y veinte',
          tip: '«Где-то в районе 12:20» (приблизительное время) → «a eso de las doce y veinte».',
        },
        {
          type: 'text',
          content: isLatam
            ? '. Cuando faltaban diez para la una, Lucía se rió y dijo: «Bueno, dentro de un rato volvemos a la oficina, que hoy la mañana fue una locura».'
            : '. Cuando ya era la una menos diez, Lucía se rió y dijo: «Venga, dentro de un rato volvemos a la oficina, que hoy la mañana fue una locura».',
        },
      ],
    },
  ];

  const bankOrder = [
    'en media hora',
    'quince minutos después',
    'a deshoras',
    'dentro de un cuarto de hora',
    'al mediodía',
    'para las nueve en punto',
    'en quince minutos',
    rushHour,
    'a tiempo',
    'a eso de las doce y veinte',
    'media hora antes',
    'a medianoche',
    'dentro de poco',
  ];

  return {
    title: 'Расставь фразы в текст · Una mañana contrarreloj',
    subtitle:
      'Итоговый рассказ в прошедшем времени по всем трём блокам теории: нажми на пропуск (или перетащи фразу из банка)',
    paragraphs,
    bankOrder,
  };
}

export function RelativeTimeStoryCloze({ region }: RelativeTimeStoryClozeProps) {
  const { title, subtitle, paragraphs, bankOrder } = useMemo(() => getStoryData(region), [region]);

  const blanks = useMemo(
    () =>
      paragraphs.flatMap((p) =>
        p.segments.filter((s): s is Required<Pick<StorySegment, 'id' | 'num' | 'correct' | 'tip'>> & { type: 'blank' } => s.type === 'blank')
      ),
    [paragraphs]
  );

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeBlankId, setActiveBlankId] = useState<string | null>('r1');
  const [draggedPhrase, setDraggedPhrase] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const correctCount = blanks.filter((b) => answers[b.id] === b.correct).length;
  const answeredCount = blanks.filter((b) => answers[b.id] !== undefined).length;
  const wrongBlanks = blanks.filter((b) => answers[b.id] !== undefined && answers[b.id] !== b.correct);

  const usedCorrectPhrases = new Set(
    blanks.filter((b) => answers[b.id] === b.correct).map((b) => b.correct)
  );
  const usedAnywherePhrases = new Set(Object.values(answers));

  const fullStoryText = useMemo(
    () =>
      paragraphs
        .map((p) =>
          p.segments.map((s) => (s.type === 'text' ? s.content : s.correct)).join('')
        )
        .join(' '),
    [paragraphs]
  );

  const findNextTargetBlank = (currentAnswers: Record<string, string>, afterId?: string): string | null => {
    const startIdx = afterId ? blanks.findIndex((b) => b.id === afterId) + 1 : 0;
    for (let offset = 0; offset < blanks.length; offset += 1) {
      const b = blanks[(startIdx + offset) % blanks.length];
      if (currentAnswers[b.id] !== b.correct) return b.id;
    }
    return null;
  };

  const placePhrase = (blankId: string, phrase: string) => {
    const target = blanks.find((b) => b.id === blankId);
    if (!target) return;

    setAnswers((prev) => {
      const next = { ...prev };
      // If this phrase was sitting in another wrong blank, free it up so it moves cleanly
      for (const [k, v] of Object.entries(next)) {
        if (k !== blankId && v === phrase) {
          delete next[k];
        }
      }
      next[blankId] = phrase;
      const isOk = phrase === target.correct;
      playFeedbackTone(isOk ? 'correct' : 'wrong');
      if (isOk) {
        setActiveBlankId(findNextTargetBlank(next, blankId));
      } else {
        setActiveBlankId(blankId);
      }
      return next;
    });
  };

  const handleBankClick = (phrase: string) => {
    const targetId =
      activeBlankId && answers[activeBlankId] !== blanks.find((b) => b.id === activeBlankId)?.correct
        ? activeBlankId
        : findNextTargetBlank(answers);
    if (!targetId) return;
    placePhrase(targetId, phrase);
  };

  const handleBlankClick = (blankId: string) => {
    const existing = answers[blankId];
    const target = blanks.find((b) => b.id === blankId);
    if (existing && target && existing !== target.correct) {
      // Clear a wrong answer on click so the user can pick again
      setAnswers((prev) => {
        const next = { ...prev };
        delete next[blankId];
        return next;
      });
      setActiveBlankId(blankId);
      return;
    }
    setActiveBlankId(blankId);
  };

  const revealAll = () => {
    const solved: Record<string, string> = {};
    blanks.forEach((b) => {
      solved[b.id] = b.correct;
    });
    setAnswers(solved);
    setActiveBlankId(null);
    playFeedbackTone('correct');
  };

  const resetAll = () => {
    setAnswers({});
    setActiveBlankId('r1');
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#241138]">
            <span className="mr-2 font-mono-num text-[#DB2777]">2.</span>{title}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#7D6499]">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          {answeredCount > 0 && (
            <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
              {correctCount} / {blanks.length}
            </span>
          )}
          <button
            type="button"
            onClick={() => speakSpanish(fullStoryText, { rate: 0.9, region })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#F5EEFC] px-3.5 py-2 text-xs font-semibold text-[#6D28D9] hover:bg-[#EADBF8]"
          >
            <Volume2 className="h-4 w-4" />
            Послушать текст
          </button>
        </div>
      </div>

      {/* Phrase Bank */}
      <div className="mb-6 rounded-2xl border border-[#EFE3F4] bg-[#FDF9FC] p-4">
        <p className="mb-2.5 text-xs font-bold text-[#7D6499]">
          Фразы для вставки ({blanks.length - usedCorrectPhrases.size} осталось):
        </p>
        <div className="flex flex-wrap gap-2">
          {bankOrder.map((phrase) => {
            const isLockedCorrect = usedCorrectPhrases.has(phrase);
            const isPlacedSomewhere = usedAnywherePhrases.has(phrase);

            return (
              <button
                key={phrase}
                type="button"
                disabled={isLockedCorrect}
                draggable={!isLockedCorrect}
                onDragStart={(e) => {
                  setDraggedPhrase(phrase);
                  e.dataTransfer.setData('text/plain', phrase);
                  e.dataTransfer.effectAllowed = 'move';
                }}
                onDragEnd={() => {
                  setDraggedPhrase(null);
                  setDragOverId(null);
                }}
                onClick={() => handleBankClick(phrase)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                  isLockedCorrect
                    ? 'cursor-default border-emerald-200 bg-emerald-50/70 text-emerald-700/60 line-through'
                    : isPlacedSomewhere
                      ? 'cursor-pointer border-rose-300 bg-rose-50 text-rose-800 hover:border-rose-500'
                      : 'cursor-grab border-[#DFC7EE] bg-white text-[#241138] shadow-2xs hover:-translate-y-0.5 hover:border-[#6D28D9] hover:bg-[#F5EEFF] active:cursor-grabbing'
                }`}
              >
                {isLockedCorrect && <Check className="h-3.5 w-3.5 shrink-0" />}
                {phrase}
              </button>
            );
          })}
        </div>
      </div>

      {/* Multi-paragraph B1 Story */}
      <div className="space-y-4 text-base leading-9 text-[#241138] md:text-[17px]">
        {paragraphs.map((para) => (
          <p key={para.id}>
            {para.segments.map((seg, idx) => {
              if (seg.type === 'text') {
                return <span key={idx}>{seg.content}</span>;
              }
              const id = seg.id!;
              const num = seg.num!;
              const picked = answers[id];
              const isAnswered = picked !== undefined;
              const isRight = isAnswered && picked === seg.correct;
              const isWrong = isAnswered && picked !== seg.correct;
              const isActive = activeBlankId === id;
              const isOver = dragOverId === id;

              let cls =
                'border-dashed border-[#C084FC] bg-[#FAF5FF] text-[#6D28D9] hover:border-[#DB2777]';
              if (isRight) {
                cls = 'border-emerald-600 bg-emerald-50 text-emerald-900';
              } else if (isWrong) {
                cls = 'border-rose-500 bg-rose-50 text-rose-900';
              } else if (isActive || isOver) {
                cls = 'border-[#DB2777] bg-[#FDF2F8] text-[#BE185D] ring-2 ring-[#DB2777]/35';
              }

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleBlankClick(id)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverId(id);
                  }}
                  onDragLeave={() => setDragOverId(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    const phrase = e.dataTransfer.getData('text/plain') || draggedPhrase;
                    setDragOverId(null);
                    setDraggedPhrase(null);
                    if (phrase) placePhrase(id, phrase);
                  }}
                  title={isWrong ? 'Нажми, чтобы очистить пропуск и выбрать снова' : `Пропуск ${num}`}
                  className={`mx-1 inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-0.5 align-baseline text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-[#DB2777] ${cls}`}
                >
                  <span className="font-mono-num text-[11px] opacity-65">{num}.</span>
                  <span>{picked ?? '________'}</span>
                  {isRight && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-700" />}
                  {isWrong && <X className="h-3.5 w-3.5 shrink-0 text-rose-600" />}
                </button>
              );
            })}
          </p>
        ))}
      </div>

      {/* Instant feedback for wrong placements */}
      {wrongBlanks.length > 0 && (
        <div className="mt-5 space-y-2 rounded-xl border border-rose-200 bg-rose-50/75 p-4">
          {wrongBlanks.map((b) => (
            <p key={b.id} className="flex items-start gap-2 text-xs text-rose-900">
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>
                <strong>Пропуск {b.num}:</strong> {b.tip} (Нажми на красный пропуск, чтобы заменить фразу.)
              </span>
            </p>
          ))}
        </div>
      )}

      {correctCount === blanks.length && (
        <p className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Блестяще! Все {blanks.length} фраз встали на свои места — ты уверенно соединяешь циферблат, предлоги времени и относительное время в рассказе о прошлом.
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
