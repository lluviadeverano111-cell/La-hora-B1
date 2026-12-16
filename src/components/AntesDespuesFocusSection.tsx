import { useState } from 'react';
import { Check, CheckCircle2, Eye, RotateCcw, Volume2, X, XCircle } from 'lucide-react';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';
import { AntesDespuesTableBuilder } from './AntesDespuesTableBuilder';
import { CollapsibleExercises } from './CollapsibleExercises';

interface AntesDespuesFocusSectionProps {
  region: Region;
}

interface TextClozeSegment {
  type: 'text' | 'blank';
  content?: string;
  id?: string;
  options?: string[];
  correct?: string;
  tip?: string;
}

interface TranslationPairItem {
  id: string;
  ruPhrase: string;
  options: [string, string];
  correct: string;
  tip: string;
}

interface ChoiceItem {
  id: string;
  clockNote: string;
  ruPrompt: string;
  options: string[];
  correct: string;
  tip: string;
}

function getStoryClozeSegments(region: Region): TextClozeSegment[] {
  const isLatam = region === 'latam';
  return [
    {
      type: 'text',
      content:
        'El sábado queríamos ir a un concierto muy especial. Como las puertas abrían a las ocho, salimos de casa ',
    },
    {
      type: 'blank',
      id: 'ad-cl1',
      options: ['antes de las ocho', 'antes las ocho', 'las ocho antes'],
      correct: 'antes de las ocho',
      tip: 'Точка на часах («до восьми») → всегда «antes de + la / las».',
    },
    {
      type: 'text',
      content: '. Llegamos a la entrada del teatro ',
    },
    {
      type: 'blank',
      id: 'ad-cl2',
      options: ['antes media hora', 'media hora antes', 'antes de media hora'],
      correct: 'media hora antes',
      tip: 'Отрезок времени («на полчаса раньше») стоит впереди: «media hora antes».',
    },
    {
      type: 'text',
      content: ', cuando todavía casi no había cola. ',
    },
    {
      type: 'blank',
      id: 'ad-cl3',
      options: ['Después quince minutos', 'Quince minutos después', 'Después de quince minutos'],
      correct: 'Quince minutos después',
      tip: '«Спустя 15 минут» — отрезок времени + «después» без предлога «de».',
    },
    {
      type: 'text',
      content: ' empezó a llegar muchísima gente. ',
    },
    {
      type: 'blank',
      id: 'ad-cl4',
      options: ['Antes del concierto', 'Concierto antes', 'Antes el concierto'],
      correct: 'Antes del concierto',
      tip: 'Перед событием/существительным нужен предлог «de»: antes de + el = «Antes del concierto».',
    },
    {
      type: 'text',
      content:
        ' nos tomamos algo rápido en el bar de la esquina. El espectáculo fue increíble, pero ',
    },
    {
      type: 'blank',
      id: 'ad-cl5',
      options: ['después las diez', 'las diez después', 'después de las diez'],
      correct: 'después de las diez',
      tip: 'Точка на часах («после десяти») → «después de las diez».',
    },
    {
      type: 'text',
      content: isLatam
        ? ' nos dimos cuenta de que el último bus salía muy pronto. Corrimos a la terminal y subimos '
        : ' nos dimos cuenta de que el último tren salía muy pronto. Corrimos a la estación y subimos ',
    },
    {
      type: 'blank',
      id: 'ad-cl6',
      options: ['cinco minutos antes', 'antes cinco minutos', 'antes de cinco minutos'],
      correct: 'cinco minutos antes',
      tip: '«За 5 минут до того как…» — отрезок времени впереди: «cinco minutos antes de que…».',
    },
    {
      type: 'text',
      content: ' de que cerraran las puertas. ¡Qué alivio volver a casa ',
    },
    {
      type: 'blank',
      id: 'ad-cl7',
      options: ['antes medianoche', 'antes de medianoche', 'medianoche antes'],
      correct: 'antes de medianoche',
      tip: '«До полуночи» — точка во времени → «antes de medianoche».',
    },
    {
      type: 'text',
      content: '!',
    },
  ];
}

function getTranslationPairItems(region: Region): TranslationPairItem[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'ad-s1',
      ruPhrase: 'Позвони мне до восьми.',
      options: ['Llámame antes de las ocho.', 'Llámame ocho horas antes.'],
      correct: 'Llámame antes de las ocho.',
      tip: 'Точка на часах (до 8:00) → «antes de las ocho». «Ocho horas antes» значит «за 8 часов до этого».',
    },
    {
      id: 'ad-s2',
      ruPhrase: 'Она пришла на полчаса раньше.',
      options: ['Ella llegó antes de la media hora.', 'Ella llegó media hora antes.'],
      correct: 'Ella llegó media hora antes.',
      tip: 'Отрезок времени («на полчаса раньше») стоит перед «antes» и без предлога «de».',
    },
    {
      id: 'ad-s3',
      ruPhrase: isLatam
        ? 'Автобус ушёл на 15 минут позже.'
        : 'Поезд ушёл на 15 минут позже.',
      options: isLatam
        ? ['El bus salió después quince minutos.', 'El bus salió quince minutos después.']
        : ['El tren salió después quince minutos.', 'El tren salió quince minutos después.'],
      correct: isLatam
        ? 'El bus salió quince minutos después.'
        : 'El tren salió quince minutos después.',
      tip: 'Отрезок времени («15 минут») всегда идёт впереди, а «después» — после него.',
    },
    {
      id: 'ad-s4',
      ruPhrase: 'После восьми мы уже дома.',
      options: [
        'Después de las ocho ya estamos en casa.',
        'Ocho horas después ya estamos en casa.',
      ],
      correct: 'Después de las ocho ya estamos en casa.',
      tip: 'Точка на часах (после 8:00) → «Después de las ocho». «Ocho horas después» — «спустя 8 часов».',
    },
    {
      id: 'ad-s5',
      ruPhrase: 'Спустя два часа начался дождь.',
      options: [
        'Después de las dos empezó a llover.',
        'Dos horas después empezó a llover.',
      ],
      correct: 'Dos horas después empezó a llover.',
      tip: '«Спустя два часа» — отрезок времени → «Dos horas después». «Después de las dos» = «после двух часов».',
    },
    {
      id: 'ad-s6',
      ruPhrase: 'Нужно выйти из дома до семи утра.',
      options: [
        'Hay que salir de casa antes de las siete de la mañana.',
        'Hay que salir de casa siete horas antes.',
      ],
      correct: 'Hay que salir de casa antes de las siete de la mañana.',
      tip: 'Ориентир — конкретный час (7:00) → «antes de las siete». «Siete horas antes» = «за 7 часов до».',
    },
  ];
}

function getChoiceItems(region: Region): ChoiceItem[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'ad-c1',
      clockNote: 'Встреча в 20:00 · Марта пришла в 19:30',
      ruPrompt: 'Марта пришла на полчаса раньше.',
      options: [
        'Marta llegó media hora antes.',
        'Marta llegó antes media hora.',
        'Marta llegó antes de media hora.',
      ],
      correct: 'Marta llegó media hora antes.',
      tip: '«На полчаса раньше» — отрезок всегда впереди: «media hora antes».',
    },
    {
      id: 'ad-c2',
      clockNote: 'Дедлайн — 20:00',
      ruPrompt: 'Отправь сообщение до восьми.',
      options: [
        'Envía el mensaje antes las ocho.',
        'Envía el mensaje antes de las ocho.',
        'Envía el mensaje las ocho antes.',
      ],
      correct: 'Envía el mensaje antes de las ocho.',
      tip: 'С точкой на часах всегда «antes de + la / las».',
    },
    {
      id: 'ad-c3',
      clockNote: 'Фильм в 21:00 · Мы пришли в 21:15',
      ruPrompt: 'Мы пришли на 15 минут позже.',
      options: [
        'Llegamos después quince minutos.',
        'Llegamos después de quince minutos.',
        'Llegamos quince minutos después.',
      ],
      correct: 'Llegamos quince minutos después.',
      tip: '«На 15 минут позже» — отрезок + «después» (без «de»).',
    },
    {
      id: 'ad-c4',
      clockNote: 'После 20:00',
      ruPrompt: 'После восьми я не пью кофе.',
      options: [
        'Después de las ocho no tomo café.',
        'Las ocho después no tomo café.',
        'Después las ocho no tomo café.',
      ],
      correct: 'Después de las ocho no tomo café.',
      tip: '«После восьми» — точка на часах → «después de las ocho».',
    },
    {
      id: 'ad-c5',
      clockNote: 'Урок в 10:00 · Вышла из дома в 09:30',
      ruPrompt: 'Она вышла за полчаса до урока.',
      options: [
        'Salió antes media hora de la clase.',
        'Salió media hora antes de la clase.',
        'Salió de media hora antes la clase.',
      ],
      correct: 'Salió media hora antes de la clase.',
      tip: 'Когда добавляем ориентир («до урока»), «de» появляется ПОСЛЕ «antes»: «media hora antes de la clase».',
    },
    {
      id: 'ad-c6',
      clockNote: isLatam ? 'Рейс в 14:00 · Взлетели в 14:15' : 'Поезд в 14:00 · Выехали в 14:15',
      ruPrompt: isLatam
        ? 'Самолёт вылетел спустя 15 минут.'
        : 'Поезд отправился спустя 15 минут.',
      options: isLatam
        ? [
            'El avión salió quince minutos después.',
            'El avión salió después de las quince.',
            'El avión salió después quince minutos.',
          ]
        : [
            'El tren salió quince minutos después.',
            'El tren salió después de las quince.',
            'El tren salió después quince minutos.',
          ],
      correct: isLatam
        ? 'El avión salió quince minutos después.'
        : 'El tren salió quince minutos después.',
      tip: '«Спустя 15 минут» — отрезок впереди: «quince minutos después».',
    },
  ];
}

export function AntesDespuesFocusSection({ region }: AntesDespuesFocusSectionProps) {
  const isLatam = region === 'latam';
  const clozeSegments = getStoryClozeSegments(region);
  const clozeBlanks = clozeSegments.filter((s) => s.type === 'blank');
  const pairItems = getTranslationPairItems(region);
  const choiceItems = getChoiceItems(region);

  /* Text Cloze state */
  const [clozeAnswers, setClozeAnswers] = useState<Record<string, string>>({});
  const [openBlankId, setOpenBlankId] = useState<string | null>(null);

  const clozeAnswered = clozeBlanks.filter((b) => b.id && clozeAnswers[b.id] !== undefined);
  const clozeWrong = clozeAnswered.filter((b) => b.id && clozeAnswers[b.id] !== b.correct);
  const clozeCorrectCount = clozeBlanks.filter(
    (b) => b.id && clozeAnswers[b.id] === b.correct
  ).length;
  const fullClozeStory = clozeSegments
    .map((s) => (s.type === 'text' ? s.content : s.correct))
    .join('');

  const pickCloze = (blankId: string, opt: string, correct?: string) => {
    setClozeAnswers((prev) => ({ ...prev, [blankId]: opt }));
    setOpenBlankId(null);
    playFeedbackTone(opt === correct ? 'correct' : 'wrong');
  };

  const revealClozeAll = () => {
    const solved: Record<string, string> = {};
    clozeBlanks.forEach((b) => {
      if (b.id && b.correct) solved[b.id] = b.correct;
    });
    setClozeAnswers(solved);
    setOpenBlankId(null);
    playFeedbackTone('correct');
  };

  /* Pair translation & Choice states */
  const [pairAnswers, setPairAnswers] = useState<Record<string, string>>({});
  const [choiceAnswers, setChoiceAnswers] = useState<Record<string, string>>({});

  const pairCorrectCount = pairItems.filter(
    (item) => pairAnswers[item.id] === item.correct
  ).length;
  const pairAnsweredCount = Object.keys(pairAnswers).length;

  const choiceCorrectCount = choiceItems.filter(
    (item) => choiceAnswers[item.id] === item.correct
  ).length;
  const choiceAnsweredCount = Object.keys(choiceAnswers).length;

  const pickPair = (item: TranslationPairItem, opt: string) => {
    setPairAnswers((prev) => ({ ...prev, [item.id]: opt }));
    playFeedbackTone(opt === item.correct ? 'correct' : 'wrong');
  };

  const revealPairAll = () => {
    const all: Record<string, string> = {};
    pairItems.forEach((item) => {
      all[item.id] = item.correct;
    });
    setPairAnswers(all);
  };

  const pickChoice = (item: ChoiceItem, opt: string) => {
    setChoiceAnswers((prev) => ({ ...prev, [item.id]: opt }));
    playFeedbackTone(opt === item.correct ? 'correct' : 'wrong');
  };

  const revealChoiceAll = () => {
    const all: Record<string, string> = {};
    choiceItems.forEach((item) => {
      all[item.id] = item.correct;
    });
    setChoiceAnswers(all);
  };

  return (
    <div className="space-y-6">
      {/* 1. Clean Comparison Table (Theory 4) */}
      <div className="overflow-hidden rounded-2xl border border-[#EADBF0] bg-white">
        {/* Table Column Headers */}
        <div className="grid grid-cols-2 border-b border-[#EADBF0] md:grid-cols-[120px_1fr_1fr]">
          <div className="hidden bg-[#FDF9FC] md:block" aria-hidden="true" />
          <div className="border-r border-[#EFE3F4] bg-[#FFF0F7] px-4 py-4 md:border-l md:px-6">
            <p className="font-display text-lg font-bold text-[#BE185D] sm:text-xl">
              antes de / después de
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#8C416A]">
              antes de las ocho · después de las ocho
            </p>
          </div>
          <div className="bg-[#F5EEFF] px-4 py-4 md:px-6">
            <p className="font-display text-lg font-bold text-[#6D28D9] sm:text-xl">
              … antes / … después
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#5D3F87]">
              media hora antes · media hora después
            </p>
          </div>
        </div>

        {/* Row 1: Перевод */}
        <div className="grid border-b border-[#EFE3F4] md:grid-cols-[120px_1fr_1fr]">
          <div className="bg-[#FDF9FC] px-4 pt-3 pb-1 text-xs font-bold text-[#886EA3] md:flex md:items-center md:px-5 md:py-4">
            Перевод
          </div>
          <div className="grid grid-cols-2 divide-x divide-[#EFE3F4] md:col-span-2 md:border-l md:border-[#EFE3F4]">
            <div className="px-4 py-3 text-sm font-semibold text-[#241138] md:px-6 md:py-4">
              до восьми · после восьми
            </div>
            <div className="px-4 py-3 text-sm font-semibold text-[#241138] md:px-6 md:py-4">
              на полчаса раньше · на полчаса позже
            </div>
          </div>
        </div>

        {/* Row 2: Вопрос */}
        <div className="grid border-b border-[#EFE3F4] md:grid-cols-[120px_1fr_1fr]">
          <div className="bg-[#FDF9FC] px-4 pt-3 pb-1 text-xs font-bold text-[#886EA3] md:flex md:items-center md:px-5 md:py-4">
            Вопрос
          </div>
          <div className="grid grid-cols-2 divide-x divide-[#EFE3F4] md:col-span-2 md:border-l md:border-[#EFE3F4]">
            <div className="px-4 py-3 text-sm text-[#4A3260] md:px-6 md:py-4">
              До / после которого часа или события?
            </div>
            <div className="px-4 py-3 text-sm text-[#4A3260] md:px-6 md:py-4">
              На сколько раньше или позже?
            </div>
          </div>
        </div>

        {/* Row 3: Формула */}
        <div className="grid border-b border-[#EFE3F4] md:grid-cols-[120px_1fr_1fr]">
          <div className="bg-[#FDF9FC] px-4 pt-3 pb-1 text-xs font-bold text-[#886EA3] md:flex md:items-center md:px-5 md:py-4">
            Формула
          </div>
          <div className="grid grid-cols-2 divide-x divide-[#EFE3F4] md:col-span-2 md:border-l md:border-[#EFE3F4]">
            <div className="px-4 py-3 text-sm text-[#241138] md:px-6 md:py-4">
              <strong>antes / después de</strong> + час (<strong>la / las</strong>) или событие
            </div>
            <div className="px-4 py-3 text-sm text-[#241138] md:px-6 md:py-4">
              <strong>отрезок времени</strong> + <strong>antes / después</strong>{' '}
              <span className="text-[#634B7A]">(без «de» в конце)</span>
            </div>
          </div>
        </div>

        {/* Row 4: Ошибка */}
        <div className="grid border-b border-[#EFE3F4] md:grid-cols-[120px_1fr_1fr]">
          <div className="bg-[#FDF9FC] px-4 pt-3 pb-1 text-xs font-bold text-[#886EA3] md:flex md:items-center md:px-5 md:py-4">
            Ошибка
          </div>
          <div className="grid grid-cols-2 divide-x divide-[#EFE3F4] md:col-span-2 md:border-l md:border-[#EFE3F4]">
            <div className="px-4 py-3 text-xs leading-relaxed text-[#6B3A5E] md:px-6 md:py-4 sm:text-sm">
              <span className="line-through opacity-75">antes las ocho</span> →{' '}
              <strong className="text-[#241138]">antes de las ocho</strong>
            </div>
            <div className="px-4 py-3 text-xs leading-relaxed text-[#553B75] md:px-6 md:py-4 sm:text-sm">
              <span className="line-through opacity-75">antes media hora</span> →{' '}
              <strong className="text-[#241138]">media hora antes</strong>
              <span className="mt-1 block text-xs text-[#7D6499]">
                + событие: <strong>media hora antes de la cena</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Row 5: Примеры */}
        <div className="grid md:grid-cols-[120px_1fr_1fr]">
          <div className="bg-[#FDF9FC] px-4 pt-3 pb-1 text-xs font-bold text-[#886EA3] md:flex md:items-center md:px-5 md:py-4">
            Примеры
          </div>
          <div className="grid grid-cols-1 divide-y divide-[#EFE3F4] sm:grid-cols-2 sm:divide-x sm:divide-y-0 md:col-span-2 md:border-l md:border-[#EFE3F4]">
            <div className="space-y-3 px-4 py-4 md:px-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#241138]">Llámame antes de las ocho.</p>
                  <p className="text-xs text-[#6B3A5E]">Позвони мне до восьми.</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakSpanish('Llámame antes de las ocho.', { rate: 0.92, region })}
                  aria-label="Прослушать: Llámame antes de las ocho."
                  className="shrink-0 cursor-pointer rounded-lg p-1.5 text-[#DB2777] hover:bg-[#FCE7F3]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#241138]">Cenamos después de las ocho.</p>
                  <p className="text-xs text-[#6B3A5E]">Мы ужинаем после восьми.</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakSpanish('Cenamos después de las ocho.', { rate: 0.92, region })}
                  aria-label="Прослушать: Cenamos después de las ocho."
                  className="shrink-0 cursor-pointer rounded-lg p-1.5 text-[#DB2777] hover:bg-[#FCE7F3]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 px-4 py-4 md:px-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#241138]">Llegó media hora antes.</p>
                  <p className="text-xs text-[#553B75]">Он пришёл на полчаса раньше.</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakSpanish('Llegó media hora antes.', { rate: 0.92, region })}
                  aria-label="Прослушать: Llegó media hora antes."
                  className="shrink-0 cursor-pointer rounded-lg p-1.5 text-[#6D28D9] hover:bg-[#EDE9FE]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#241138]">
                    {isLatam
                      ? 'El bus salió media hora después.'
                      : 'El tren salió media hora después.'}
                  </p>
                  <p className="text-xs text-[#553B75]">
                    {isLatam
                      ? 'Автобус ушёл на полчаса позже.'
                      : 'Поезд ушёл на полчаса позже.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakSpanish(
                      isLatam
                        ? 'El bus salió media hora después.'
                        : 'El tren salió media hora después.',
                      { rate: 0.92, region }
                    )
                  }
                  aria-label="Прослушать пример с media hora después"
                  className="shrink-0 cursor-pointer rounded-lg p-1.5 text-[#6D28D9] hover:bg-[#EDE9FE]"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CollapsibleExercises count={4}>
        {/* 1b. Interactive Fill-in-the-Table Exercise */}
        <AntesDespuesTableBuilder region={region} />

      {/* 2. Interactive Story Cloze Exercise: Fill in the text */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">2.</span>Вставь слова в текст · Un sábado de conciertos
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Нажми на каждый пропуск и выбери верную форму — подсветка появится сразу
            </p>
          </div>

          <div className="flex items-center gap-3">
            {clozeAnswered.length > 0 && (
              <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
                {clozeCorrectCount} / {clozeBlanks.length}
              </span>
            )}
            <button
              type="button"
              onClick={() => speakSpanish(fullClozeStory, { rate: 0.92, region })}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#F5EEFC] px-3.5 py-2 text-xs font-semibold text-[#6D28D9] hover:bg-[#EADBF8]"
            >
              <Volume2 className="h-4 w-4" />
              Послушать текст
            </button>
          </div>
        </div>

        <p className="text-base leading-9 text-[#241138] md:text-[17px]">
          {clozeSegments.map((seg, idx) => {
            if (seg.type === 'text') {
              return <span key={idx}>{seg.content}</span>;
            }
            const id = seg.id!;
            const picked = clozeAnswers[id];
            const isAnswered = picked !== undefined;
            const isRight = isAnswered && picked === seg.correct;
            const isWrong = isAnswered && picked !== seg.correct;
            const isOpen = openBlankId === id;

            return (
              <span key={id} className="relative mx-1 inline-block align-baseline">
                <button
                  type="button"
                  onClick={() => setOpenBlankId(isOpen ? null : id)}
                  className={`cursor-pointer rounded-lg border px-2.5 py-0.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#DB2777] ${
                    isRight
                      ? 'border-[#16A34A] bg-[#F0FDF4] text-[#15803D]'
                      : isWrong
                        ? 'border-[#E11D48] bg-[#FFF1F2] text-[#BE123C]'
                        : 'border-dashed border-[#DB2777] bg-[#FDF2F8] text-[#BE185D]'
                  }`}
                >
                  {picked ?? 'выбрать…'}
                  {isRight && ' ✓'}
                  {isWrong && ' ✕'}
                </button>

                {isOpen && seg.options && (
                  <span className="absolute left-0 top-full z-20 mt-1.5 flex min-w-[230px] flex-col gap-1 rounded-xl border border-[#EADBF0] bg-white p-1.5 shadow-lg">
                    {seg.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => pickCloze(id, opt, seg.correct)}
                        className={`cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                          picked === opt
                            ? 'bg-[#6D28D9] text-white'
                            : 'text-[#241138] hover:bg-[#FAF5FC]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </span>
                )}
              </span>
            );
          })}
        </p>

        {/* Live tips for wrong answers or success message */}
        {clozeWrong.length > 0 && (
          <div className="mt-5 space-y-2 rounded-xl border border-rose-200 bg-rose-50/70 p-4">
            {clozeWrong.map((b) => (
              <p key={b.id} className="flex items-start gap-2 text-xs text-rose-900">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>
                  <strong>{b.correct}</strong> — {b.tip}
                </span>
              </p>
            ))}
          </div>
        )}

        {clozeCorrectCount === clozeBlanks.length && (
          <p className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Отлично! Все 7 пропусков заполнены без единой ошибки.
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#F0E4F5] pt-4 text-xs font-semibold">
          <button
            type="button"
            onClick={revealClozeAll}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#6D28D9] hover:text-[#4C1D95]"
          >
            <Eye className="h-3.5 w-3.5" />
            Ответы
          </button>
          <button
            type="button"
            onClick={() => {
              setClozeAnswers({});
              setOpenBlankId(null);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#7D6499] hover:text-[#241138]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить
          </button>
        </div>
      </div>

      {/* 3. Exercise A: Choose the right translation between two very similar sentences */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">3.</span>Выбери верный перевод
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Два очень похожих предложения по разным формулам — выбери то, что точно передаёт смысл
            </p>
          </div>
          {pairAnsweredCount > 0 && (
            <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
              {pairCorrectCount} / {pairItems.length}
            </span>
          )}
        </div>

        <div className="divide-y divide-[#F3E8FA]">
          {pairItems.map((item, idx) => {
            const picked = pairAnswers[item.id];
            const isCorrect = picked === item.correct;

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                <p className="text-base font-semibold text-[#241138]">
                  <span className="mr-2 font-mono-num text-xs font-bold tabular-nums text-[#886EA3]">
                    {idx + 1}.
                  </span>
                  {item.ruPhrase}
                </p>

                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {item.options.map((opt) => {
                    const isPicked = picked === opt;
                    const optIsRight = opt === item.correct;

                    let cls =
                      'border-[#E2D0EC] bg-[#FDF9FC] text-[#241138] hover:border-[#6D28D9] hover:bg-[#FAF5FF]';
                    if (isPicked && optIsRight) {
                      cls = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold';
                    } else if (isPicked && !optIsRight) {
                      cls = 'border-rose-500 bg-rose-50 text-rose-900 font-bold';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => pickPair(item, opt)}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] ${cls}`}
                      >
                        <span>{opt}</span>
                        {isPicked && optIsRight && (
                          <Check className="h-4 w-4 shrink-0 text-emerald-700" />
                        )}
                        {isPicked && !optIsRight && (
                          <X className="h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-[#FDF9FC] px-3.5 py-2.5 text-xs">
                    <p
                      className={`font-medium ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? 'Верно · ' : 'Посмотри на формулу · '}
                      {item.tip}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakSpanish(item.correct, { rate: 0.92, region })}
                      aria-label={`Прослушать: ${item.correct}`}
                      className="shrink-0 cursor-pointer rounded-lg p-1.5 text-[#DB2777] hover:bg-[#FCE7F3]"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#F0E4F5] pt-4 text-xs font-semibold">
          <button
            type="button"
            onClick={revealPairAll}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#6D28D9] hover:text-[#4C1D95]"
          >
            <Eye className="h-3.5 w-3.5" />
            Ответы
          </button>
          <button
            type="button"
            onClick={() => setPairAnswers({})}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#7D6499] hover:text-[#241138]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить
          </button>
        </div>
      </div>

      {/* 4. Exercise B: Pick the exact Spanish phrase without falling into word-order traps */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">4.</span>Не попадись в ловушку порядка слов
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Посмотри на время и выбери единственно верную испанскую фразу
            </p>
          </div>
          {choiceAnsweredCount > 0 && (
            <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
              {choiceCorrectCount} / {choiceItems.length}
            </span>
          )}
        </div>

        <div className="divide-y divide-[#F3E8FA]">
          {choiceItems.map((item, idx) => {
            const picked = choiceAnswers[item.id];
            const isCorrect = picked === item.correct;

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-base font-semibold text-[#241138]">
                    <span className="mr-2 font-mono-num text-xs font-bold tabular-nums text-[#886EA3]">
                      {idx + 1}.
                    </span>
                    {item.ruPrompt}
                  </p>
                  <span className="font-mono-num text-xs font-semibold tabular-nums text-[#886EA3]">
                    {item.clockNote}
                  </span>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {item.options.map((opt) => {
                    const isPicked = picked === opt;
                    const optIsRight = opt === item.correct;

                    let cls =
                      'border-[#E2D0EC] bg-[#FDF9FC] text-[#241138] hover:border-[#DB2777] hover:bg-[#FFF0F7]';
                    if (isPicked && optIsRight) {
                      cls = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold';
                    } else if (isPicked && !optIsRight) {
                      cls = 'border-rose-500 bg-rose-50 text-rose-900 font-bold';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => pickChoice(item, opt)}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777] ${cls}`}
                      >
                        <span>{opt}</span>
                        {isPicked && optIsRight && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                        )}
                        {isPicked && !optIsRight && (
                          <X className="h-3.5 w-3.5 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                    <p
                      className={`font-medium ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? 'Верно · ' : 'Ошибка · '}
                      {item.tip}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakSpanish(item.correct, { rate: 0.92, region })}
                      aria-label={`Прослушать: ${item.correct}`}
                      className="shrink-0 cursor-pointer text-[#6D28D9] hover:text-[#4C1D95]"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#F0E4F5] pt-4 text-xs font-semibold">
          <button
            type="button"
            onClick={revealChoiceAll}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#6D28D9] hover:text-[#4C1D95]"
          >
            <Eye className="h-3.5 w-3.5" />
            Ответы
          </button>
          <button
            type="button"
            onClick={() => setChoiceAnswers({})}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#7D6499] hover:text-[#241138]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить
          </button>
        </div>
      </div>
      </CollapsibleExercises>
    </div>
  );
}
