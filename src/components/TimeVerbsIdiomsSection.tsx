import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Volume2,
  X,
} from 'lucide-react';
import { IMAGES, type SituationCardItem } from '../data/lessonData';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';
import { SituationFlipDeck } from './SituationFlipDeck';
import { CollapsibleExercises } from './CollapsibleExercises';

interface RegionSectionProps {
  region: Region;
}

interface TheoryEntry {
  id: string;
  kind: 'verb' | 'idiom';
  es: string;
  ru: string;
  note: string;
  exampleEs: string;
}

interface VerbChoiceItem {
  id: string;
  ruCue: string;
  before: string;
  after: string;
  options: [string, string, string];
  correct: string;
  tip: string;
}

interface TranslationDrillItem {
  id: string;
  ruPrompt: string;
  options: [string, string, string];
  correct: string;
  tip: string;
}

interface VerbQuestionCardItem {
  id: string;
  verb: 'tardar' | 'durar' | 'llevar';
  verbLabel: string;
  image: string;
  imageAlt: string;
  questionRu: string;
  questionEs: string;
  formula: string;
  formulaExample: string;
  sampleAnswers: [string, string];
}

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

const VERB_FORMULA_ROWS = [
  {
    verb: 'tardar',
    formula: 'tardar + время + en + inf.',
    example: 'Tardo 20 minutos en llegar.',
    tint: 'border-[#F9A8D4] bg-[#FFF5FA]',
    accent: 'text-[#BE185D]',
  },
  {
    verb: 'durar',
    formula: 'durar + время (без «en»)',
    example: 'La clase dura una hora.',
    tint: 'border-[#FDE047] bg-[#FEFCE8]',
    accent: 'text-[#A16207]',
  },
  {
    verb: 'llevar (действие)',
    formula: 'llevar + время + gerundio',
    example: 'Llevo dos años estudiando.',
    tint: 'border-[#D8B4FE] bg-[#F7F2FF]',
    accent: 'text-[#6D28D9]',
  },
  {
    verb: 'llevar (без действия)',
    formula: 'llevar + время + sin + inf.',
    example: 'Llevo tres meses sin tomar café.',
    tint: 'border-[#C4B5FD] bg-[#F3EEFF]',
    accent: 'text-[#5B21B6]',
  },
] as const;

function VerbFormulasCheatBar() {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
      {VERB_FORMULA_ROWS.map((row) => (
        <div
          key={row.verb}
          className={`rounded-xl border px-3.5 py-2.5 ${row.tint}`}
        >
          <p className={`text-xs font-bold ${row.accent}`}>{row.formula}</p>
          <p className="mt-1 text-xs font-medium italic text-[#241138]">
            {row.example}
          </p>
        </div>
      ))}
    </div>
  );
}

function getEntries(region: Region): TheoryEntry[] {
  const isLatam = region === 'latam';
  return [
    /* ── 3 Глагола времени ── */
    {
      id: 'v-tardar',
      kind: 'verb',
      es: 'Tardar (+ время + en + inf.)',
      ru: 'Занимать / тратить время (о человеке или пути)',
      note: '«Tardo veinte minutos en llegar al trabajo.» (У меня уходит 20 минут на дорогу до работы.)',
      exampleEs: 'Tardo veinte minutos en llegar al trabajo.',
    },
    {
      id: 'v-durar',
      kind: 'verb',
      es: 'Durar (+ время, без «en»)',
      ru: 'Длиться, продолжаться (о событии, фильме, встрече)',
      note: 'Только о событиях и явлениях: «La película dura dos horas.»',
      exampleEs: 'La película dura dos horas.',
    },
    {
      id: 'v-llevar',
      kind: 'verb',
      es: 'Llevar (+ время + gerundio / sin + inf.)',
      ru: 'Уже [сколько времени] делать (или не делать) что-то',
      note: '«Llevo media hora esperando.» (Я уже полчаса жду.) · «Llevo dos meses sin fumar.»',
      exampleEs: 'Llevo media hora esperando.',
    },

    /* ── 10 Идиом со временем ── */
    {
      id: 'i-contra-reloj',
      kind: 'idiom',
      es: 'Contra reloj (a contrarreloj)',
      ru: 'Наперегонки со временем, в условиях жёсткого дедлайна',
      note: '«Trabajamos contra reloj para terminar el proyecto.»',
      exampleEs: 'Trabajamos contra reloj para terminar el proyecto.',
    },
    {
      id: 'i-matar',
      kind: 'idiom',
      es: 'Matar el tiempo',
      ru: 'Убивать время',
      note: '«Leo un libro en el aeropuerto para matar el tiempo.»',
      exampleEs: 'Leo un libro en el aeropuerto para matar el tiempo.',
    },
    {
      id: 'i-perder-ganar',
      kind: 'idiom',
      es: 'Perder el tiempo / Ganar tiempo',
      ru: 'Терять время / Выигрывать время',
      note: '«No pierdas el tiempo; si salimos antes, ganamos tiempo.»',
      exampleEs: 'No pierdas el tiempo; si salimos antes, ganamos tiempo.',
    },
    {
      id: 'i-oro',
      kind: 'idiom',
      es: 'El tiempo es oro',
      ru: 'Время — деньги (буквально: время — золото)',
      note: '«Vamos al grano, que el tiempo es oro.»',
      exampleEs: 'Vamos al grano, que el tiempo es oro.',
    },
    {
      id: 'i-dar-tiempo',
      kind: 'idiom',
      es: 'Dar tiempo al tiempo',
      ru: 'Дать времени сделать своё дело, не торопить события',
      note: '«No te agobies ahora, hay que dar tiempo al tiempo.»',
      exampleEs: 'No te preocupes ahora, hay que dar tiempo al tiempo.',
    },
    {
      id: 'i-verdad',
      kind: 'idiom',
      es: 'A la hora de la verdad',
      ru: 'В решающий момент, когда доходит до дела',
      note: '«Habla mucho, pero a la hora de la verdad siempre duda.»',
      exampleEs: 'Habla mucho, pero a la hora de la verdad siempre duda.',
    },
    {
      id: 'i-mas-vale',
      kind: 'idiom',
      es: 'Más vale tarde que nunca',
      ru: 'Лучше поздно, чем никогда',
      note: '«Por fin empecé a estudiar español: más vale tarde que nunca.»',
      exampleEs: 'Por fin empecé a estudiar español: más vale tarde que nunca.',
    },
    {
      id: 'i-santiamen',
      kind: 'idiom',
      es: 'En un santiamén',
      ru: 'В мгновение ока, в два счёта',
      note: '«Preparó la cena en un santiamén.»',
      exampleEs: 'Preparó la cena en un santiamén.',
    },
    {
      id: 'i-tarde-en-tarde',
      kind: 'idiom',
      es: 'De tarde en tarde',
      ru: 'Изредка, время от времени',
      note: isLatam
        ? '«Nos vemos de tarde en tarde, pero siempre la pasamos genial.»'
        : '«Nos vemos de tarde en tarde, pero siempre lo pasamos genial.»',
      exampleEs: isLatam
        ? 'Nos vemos de tarde en tarde, pero siempre la pasamos genial.'
        : 'Nos vemos de tarde en tarde, pero siempre lo pasamos genial.',
    },
    {
      id: 'i-puntual',
      kind: 'idiom',
      es: 'Ser puntual como un reloj',
      ru: 'Быть пунктуальным как часы',
      note: '«Mi jefa es puntual como un reloj: siempre llega a las nueve en punto.»',
      exampleEs: 'Mi jefa es puntual como un reloj.',
    },
  ];
}

/* ───────────────────────── Block 05 Data: ONLY tardar · durar · llevar ───────────────────────── */

function getVerbChoiceDrills(region: Region): VerbChoiceItem[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'vc1',
      ruCue: 'У меня уходит 20 минут, чтобы дойти до станции пешком.',
      before: '',
      after: ' veinte minutos en llegar a la estación a pie.',
      options: ['Tardo', 'Duro', 'Llevo'],
      correct: 'Tardo',
      tip: 'Человек тратит время на дорогу + «en + inf.» → «tardar» (Tardo veinte minutos en llegar).',
    },
    {
      id: 'vc2',
      ruCue: 'Концерт длится почти два часа.',
      before: 'El concierto ',
      after: ' casi dos horas.',
      options: ['tarda', 'dura', 'lleva'],
      correct: 'dura',
      tip: 'Длительность события, концерта, фильма или встречи (без предлога «en») → «durar».',
    },
    {
      id: 'vc3',
      ruCue: 'Я уже сорок минут жду твоё сообщение.',
      before: '',
      after: ' cuarenta minutos esperando tu mensaje.',
      options: ['Tardo', 'Duro', 'Llevo'],
      correct: 'Llevo',
      tip: '«Уже [сколько времени] + делаю что-то» → «llevar + время + gerundio» (Llevo… esperando).',
    },
    {
      id: 'vc4',
      ruCue: 'Мы уже три месяца не пьём кофе по вечерам.',
      before: '',
      after: ' tres meses sin tomar café por la noche.',
      options: ['Tardamos', 'Duramos', 'Llevamos'],
      correct: 'Llevamos',
      tip: '«Уже [сколько времени] НЕ делаю что-то» → «llevar + время + sin + inf.» (Llevamos… sin tomar).',
    },
    {
      id: 'vc5',
      ruCue: 'Сколько времени у тебя занимает приготовление ужина?',
      before: '¿Cuánto ',
      after: ' en preparar la cena?',
      options: ['tardas', 'duras', 'llevas'],
      correct: 'tardas',
      tip: 'Есть предлог «en + infinitivo» и речь о том, сколько времени тратит человек → «tardar».',
    },
    {
      id: 'vc6',
      ruCue: 'Вчера совещание длилось три часа подряд.',
      before: 'Ayer la reunión ',
      after: ' tres horas seguidas.',
      options: ['tardó', 'duró', 'llevó'],
      correct: 'duró',
      tip: 'Подлежащее — событие («la reunión»), нет «en + inf.» → «durar» (duró tres horas).',
    },
    {
      id: 'vc7',
      ruCue: isLatam
        ? 'Сколько времени автобус едет до центра?'
        : 'Сколько времени поезд едет до центра?',
      before: '¿Cuánto ',
      after: isLatam
        ? ' el bus en llegar al centro?'
        : ' el tren en llegar al centro?',
      options: ['tarda', 'dura', 'lleva'],
      correct: 'tarda',
      tip: 'Транспорт «тратит время на путь до места» + «en llegar» → «tardar» (¿Cuánto tarda… en llegar?).',
    },
    {
      id: 'vc8',
      ruCue: 'Она уже два года живёт в Мадриде.',
      before: '',
      after: ' dos años viviendo en Madrid.',
      options: ['Tarda', 'Dura', 'Lleva'],
      correct: 'Lleva',
      tip: 'Действие началось в прошлом и длится до сих пор + gerundio («viviendo») → «llevar».',
    },
  ];
}

function getVerbSituations(region: Region): SituationCardItem[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'v-sit1',
      image: IMAGES.idiomTardar,
      imageAlt: 'Девушка в вагоне метро смотрит на наручные часы по дороге на работу',
      timeBadge: '25 min · Presente',
      contextLabel: 'Дорога на работу · настоящее время',
      situationRu: 'У тебя обычно уходит 25 минут, чтобы добраться до офиса на метро.',
      grammarTag: 'tardar + время + en + inf.',
      answerEs: 'Tardo veinticinco minutos en llegar a la oficina en metro.',
      altAnswerEs: 'En metro tardo veinticinco minutos.',
    },
    {
      id: 'v-sit2',
      image: IMAGES.idiomDurar,
      imageAlt: 'Зрители в старинном театре смотрят спектакль на освещённой сцене',
      timeBadge: '2 h 30 min · Pasado',
      contextLabel: 'Вчера в театре · прошедшее время',
      situationRu: 'Вчера спектакль длился почти два с половиной часа, но он был очень интересный.',
      grammarTag: 'durar (pasado: duró) + время',
      answerEs: 'Ayer la obra de teatro duró casi dos horas y media, pero fue muy interesante.',
      altAnswerEs: 'El espectáculo duró casi dos horas y media y estuvo muy interesante.',
    },
    {
      id: 'v-sit3',
      image: IMAGES.idiomMatarTiempo,
      imageAlt: 'Путешественница читает книгу в зале ожидания аэропорта с видом на самолёты',
      timeBadge: '45 min · Pasado',
      contextLabel: 'В аэропорту · прошедшее время',
      situationRu:
        'В аэропорту ты уже 45 минут ждала посадку, когда наконец объявили твой рейс.',
      grammarTag: 'llevar (pasado: llevaba) + время + gerundio',
      answerEs:
        'En el aeropuerto llevaba cuarenta y cinco minutos esperando el embarque cuando por fin anunciaron mi vuelo.',
      altAnswerEs: 'Llevaba tres cuartos de hora esperando mi vuelo.',
    },
    {
      id: 'v-sit4',
      image: IMAGES.sitCafe,
      imageAlt: 'Друзья весело общаются за столиком в солнечном кафе',
      timeBadge: '6 meses · Pasado',
      contextLabel: 'Встреча с подругой · llevar + sin',
      situationRu: 'Вы с подругой уже полгода не виделись и наконец встретились за кофе.',
      grammarTag: 'llevar (pasado: llevábamos) + время + sin + inf.',
      answerEs: isLatam
        ? 'Mi amiga y yo llevábamos seis meses sin vernos y por fin nos encontramos para tomar un café.'
        : 'Mi amiga y yo llevábamos seis meses sin vernos y por fin hemos quedado para tomar un café.',
      altAnswerEs: isLatam
        ? 'Llevábamos medio año sin vernos y por fin nos vimos para tomar un café.'
        : 'Llevábamos medio año sin vernos y por fin nos hemos visto para tomar un café.',
    },
    {
      id: 'v-sit5',
      image: IMAGES.sitDeadline,
      imageAlt: 'Человек сосредоточенно работает за ноутбуком дома вечером',
      timeBadge: '2 horas · Pasado',
      contextLabel: 'Вчера вечером · прошедшее время',
      situationRu: 'Вчера у тебя ушло почти два часа, чтобы закончить отчёт — данных было очень много.',
      grammarTag: 'tardar (pasado: tardé) + время + en + inf.',
      answerEs: isLatam
        ? 'Ayer tardé casi dos horas en terminar el reporte porque había muchos datos.'
        : 'Ayer tardé casi dos horas en terminar el informe porque había muchos datos.',
    },
    {
      id: 'v-sit6',
      image: IMAGES.boundary0900,
      imageAlt: 'Рабочий стол перед важным выступлением утром',
      timeBadge: '1 h 15 min · Futuro',
      contextLabel: 'Завтра утром · будущее время',
      situationRu:
        'Завтра презентация будет длиться час и пятнадцать минут — ровно до десяти пятнадцати.',
      grammarTag: 'durar (futuro: durará / va a durar)',
      answerEs:
        'Mañana la presentación durará una hora y cuarto, hasta las diez y cuarto en punto.',
      altAnswerEs: 'Mañana la presentación va a durar una hora y cuarto.',
    },
    {
      id: 'v-sit7',
      image: IMAGES.routineCommute,
      imageAlt: 'Утренняя дорога по городу с транспортом и часами',
      timeBadge: '1 hora · Futuro',
      contextLabel: 'Завтра в час пик · будущее время',
      situationRu: isLatam
        ? 'Завтра из-за пробок у нас уйдёт целый час, чтобы доехать до терминала.'
        : 'Завтра из-за пробок у нас уйдёт целый час, чтобы доехать до вокзала.',
      grammarTag: 'tardar (futuro: tardaremos / vamos a tardar)',
      answerEs: isLatam
        ? 'Mañana, por el tráfico, tardaremos una hora en llegar a la terminal.'
        : 'Mañana, por el tráfico, tardaremos una hora en llegar a la estación.',
      altAnswerEs: isLatam
        ? 'Mañana vamos a tardar una hora en llegar a la terminal.'
        : 'Mañana vamos a tardar una hora en llegar a la estación.',
    },
  ];
}

function getVerbQuestionCards(region: Region): VerbQuestionCardItem[] {
  const isLatam = region === 'latam';
  return [
    /* ── TARDAR (3 cards) ── */
    {
      id: 'vq-t1',
      verb: 'tardar',
      verbLabel: 'Tardar',
      image: IMAGES.verbTardarHomework,
      imageAlt: 'Уютный письменный стол с открытой тетрадью, ручками, чашкой чая и настольными часами',
      questionRu: 'Сколько времени обычно занимает домашняя работа?',
      questionEs: isLatam
        ? '¿Cuánto tardas normalmente en hacer la tarea?'
        : '¿Cuánto tardas normalmente en hacer los deberes?',
      formula: 'Tardar + время + en + infinitivo',
      formulaExample: isLatam
        ? 'Пример: Tardo media hora en hacer la tarea.'
        : 'Пример: Tardo media hora en hacer los deberes.',
      sampleAnswers: isLatam
        ? [
            'Normalmente tardo unos cuarenta minutos en hacer la tarea.',
            'Si el tema es difícil, tardo más de una hora en terminarla.',
          ]
        : [
            'Normalmente tardo unos cuarenta minutos en hacer los deberes.',
            'Si el tema es difícil, tardo más de una hora en terminarlos.',
          ],
    },
    {
      id: 'vq-t2',
      verb: 'tardar',
      verbLabel: 'Tardar',
      image: IMAGES.idiomTardar,
      imageAlt: 'Девушка в вагоне метро смотрит на наручные часы по дороге в центр города',
      questionRu: 'Сколько времени ты добираешься до магазина / центра города / работы / университета?',
      questionEs: '¿Cuánto tardas en llegar a la tienda, al centro, al trabajo o a la universidad?',
      formula: 'Tardar + время + en + infinitivo',
      formulaExample: 'Пример: Tardo quince minutos en llegar al centro.',
      sampleAnswers: [
        'Tardo diez minutos a pie en llegar al supermercado y media hora en llegar al centro.',
        isLatam
          ? 'En camión tardo cuarenta minutos en llegar a la universidad.'
          : 'En metro tardo veinticinco minutos en llegar al trabajo.',
      ],
    },
    {
      id: 'vq-t3',
      verb: 'tardar',
      verbLabel: 'Tardar',
      image: IMAGES.verbTardarMorning,
      imageAlt: 'Светлая прихожая утром: человек берёт сумку и ключи, глядя на наручные часы',
      questionRu: 'Сколько времени у тебя уходит утром на сборы перед выходом из дома?',
      questionEs: '¿Cuánto tardas por la mañana en prepararte antes de salir de casa?',
      formula: 'Tardar + время + en + infinitivo',
      formulaExample: 'Пример: Tardo media hora en prepararme.',
      sampleAnswers: [
        'Por la mañana tardo unos treinta minutos en ducharme, desayunar y vestirme.',
        'Cuando tengo prisa, tardo solo quince minutos en salir de casa.',
      ],
    },

    /* ── DURAR (3 cards) ── */
    {
      id: 'vq-d1',
      verb: 'durar',
      verbLabel: 'Durar',
      image: IMAGES.verbDurarClass,
      imageAlt: 'Урок испанского с преподавателем за столом с ноутбуком, тетрадью и часами на стене',
      questionRu: 'Сколько обычно длится урок по испанскому?',
      questionEs: '¿Cuánto dura normalmente tu clase de español?',
      formula: 'Durar + время (без «en»)',
      formulaExample: 'Пример: Mi clase de español dura una hora.',
      sampleAnswers: [
        'Mi clase de español dura una hora, pero a veces se pasa volando.',
        'Normalmente dura sesenta minutos, y los viernes dura una hora y media.',
      ],
    },
    {
      id: 'vq-d2',
      verb: 'durar',
      verbLabel: 'Durar',
      image: IMAGES.verbDurarSeries,
      imageAlt: 'Уютная гостиная вечером: человек под пледом с попкорном смотрит аниме или сериал на экране',
      questionRu: 'Сколько обычно длится серия твоего любимого аниме или сериала?',
      questionEs: '¿Cuánto dura normalmente un episodio de tu anime o serie favorita?',
      formula: 'Durar + время (без «en»)',
      formulaExample: 'Пример: Cada episodio dura veinticuatro minutos.',
      sampleAnswers: [
        'Un episodio de mi anime favorito dura unos veinticuatro minutos.',
        'Cada capítulo de la serie que estoy viendo dura casi una hora.',
      ],
    },
    {
      id: 'vq-d3',
      verb: 'durar',
      verbLabel: 'Durar',
      image: IMAGES.idiomDurar,
      imageAlt: 'Зрители в старинном театре смотрят спектакль или кино на сцене',
      questionRu: 'Сколько длился последний фильм или концерт, который тебе понравился?',
      questionEs: '¿Cuánto duró la última película o el último concierto que te gustó?',
      formula: 'Durar (прош. duró) + время (без «en»)',
      formulaExample: 'Пример: La película duró dos horas y cuarto.',
      sampleAnswers: [
        'La última película que vi duró dos horas y media, pero fue genial.',
        'El concierto duró casi dos horas y el ambiente estuvo increíble.',
      ],
    },

    /* ── LLEVAR (4 cards: gerundio + sin + inf.) ── */
    {
      id: 'vq-l1',
      verb: 'llevar',
      verbLabel: 'Llevar · gerundio',
      image: IMAGES.verbLlevarSpanish,
      imageAlt: 'Улыбающаяся студентка за столиком с карточками, тетрадью, наушниками и чашкой кофе учит испанский',
      questionRu: 'Сколько ты уже учишь испанский?',
      questionEs: '¿Cuánto tiempo llevas estudiando español?',
      formula: 'Llevar + время + gerundio (-ando / -iendo)',
      formulaExample: 'Пример: Llevo un año estudiando español.',
      sampleAnswers: [
        'Llevo un año y medio estudiando español y cada vez entiendo más.',
        'Llevo varios meses practicando español con mi profesora.',
      ],
    },
    {
      id: 'vq-l2',
      verb: 'llevar',
      verbLabel: 'Llevar · gerundio',
      image: IMAGES.verbLlevarCity,
      imageAlt: 'Солнечный вид с балкона с цветами на крыши города, площадь и башню с часами',
      questionRu: 'Сколько ты уже живёшь в этом городе?',
      questionEs: '¿Cuánto tiempo llevas viviendo en esta ciudad?',
      formula: 'Llevar + время + gerundio (-ando / -iendo)',
      formulaExample: 'Пример: Llevo cinco años viviendo aquí.',
      sampleAnswers: [
        'Llevo tres años viviendo en esta ciudad y me encanta mi barrio.',
        'Llevo toda la vida viviendo aquí, pero me gustaría viajar más.',
      ],
    },
    {
      id: 'vq-l3',
      verb: 'llevar',
      verbLabel: 'Llevar · sin + inf.',
      image: IMAGES.idiomMatarTiempo,
      imageAlt: 'Путешественница с книгой в зале ожидания аэропорта смотрит на самолёты',
      questionRu:
        'Сколько ты уже чего-нибудь НЕ делал(а)? (не был(а) в отпуске, не ел(а) сладкое, не ходил(а) в кино)',
      questionEs: '¿Cuánto tiempo llevas sin ir de vacaciones, sin comer dulces o sin ir al cine?',
      formula: 'Llevar + время + sin + infinitivo',
      formulaExample: 'Пример: Llevo seis meses sin ir de vacaciones.',
      sampleAnswers: [
        'Llevo casi un año sin ir de vacaciones a la playa.',
        'Llevo dos meses sin ir al cine porque veo series en casa.',
      ],
    },
    {
      id: 'vq-l4',
      verb: 'llevar',
      verbLabel: 'Llevar · gerundio',
      image: IMAGES.sitGym,
      imageAlt: 'Человек занимается любимым спортом и тренируется в светлом зале',
      questionRu: 'Сколько времени ты уже занимаешься своим хобби (спортом, музыкой, рисованием)?',
      questionEs: '¿Cuánto tiempo llevas practicando tu deporte o tu hobby favorito?',
      formula: 'Llevar + время + gerundio (-ando / -iendo)',
      formulaExample: 'Пример: Llevo seis meses haciendo yoga.',
      sampleAnswers: [
        'Llevo dos años entrenando en el gimnasio tres veces por semana.',
        'Llevo cinco meses tocando la guitarra en mi tiempo libre.',
      ],
    },
  ];
}

function getVerbTranslationDrills(region: Region): TranslationDrillItem[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'vt1',
      ruPrompt: 'У меня уходит полчаса на дорогу до университета.',
      options: [
        'Tardo media hora en llegar a la universidad.',
        'Duro media hora en llegar a la universidad.',
        'Llevo media hora en llegar a la universidad.',
      ],
      correct: 'Tardo media hora en llegar a la universidad.',
      tip: 'Когда человек тратит время на действие или дорогу → «tardar + время + en + inf.».',
    },
    {
      id: 'vt2',
      ruPrompt: 'Урок испанского длится полтора часа.',
      options: [
        'La clase de español tarda una hora y media.',
        'La clase de español dura una hora y media.',
        'La clase de español lleva una hora y media.',
      ],
      correct: 'La clase de español dura una hora y media.',
      tip: 'О длительности события, урока, фильма или встречи всегда используем «durar» (без «en»).',
    },
    {
      id: 'vt3',
      ruPrompt: 'Я уже двадцать минут жду тебя у входа.',
      options: [
        'Tardo veinte minutos esperándote en la entrada.',
        'Duro veinte minutos esperándote en la entrada.',
        'Llevo veinte minutos esperándote en la entrada.',
      ],
      correct: 'Llevo veinte minutos esperándote en la entrada.',
      tip: '«Уже [сколько времени] делаю что-то» → «llevar + время + gerundio».',
    },
    {
      id: 'vt4',
      ruPrompt: 'Он уже две недели не ходит в спортзал.',
      options: [
        'Tarda dos semanas sin ir al gimnasio.',
        'Dura dos semanas sin ir al gimnasio.',
        'Lleva dos semanas sin ir al gimnasio.',
      ],
      correct: 'Lleva dos semanas sin ir al gimnasio.',
      tip: '«Уже [сколько времени] НЕ делает что-то» → «llevar + время + sin + inf.».',
    },
    {
      id: 'vt5',
      ruPrompt: isLatam
        ? 'Сколько длится перелёт из Мехико в Мадрид?'
        : 'Сколько длится перелёт из Мадрида в Мехико?',
      options: isLatam
        ? [
            '¿Cuánto dura el vuelo de México a Madrid?',
            '¿Cuánto lleva el vuelo de México a Madrid?',
            '¿Cuánto dura en el vuelo de México a Madrid?',
          ]
        : [
            '¿Cuánto dura el vuelo de Madrid a México?',
            '¿Cuánto lleva el vuelo de Madrid a México?',
            '¿Cuánto dura en el vuelo de Madrid a México?',
          ],
      correct: isLatam
        ? '¿Cuánto dura el vuelo de México a Madrid?'
        : '¿Cuánto dura el vuelo de Madrid a México?',
      tip: '«Перелёт» — событие, поэтому «durar» и без предлога «en».',
    },
    {
      id: 'vt6',
      ruPrompt: 'Не переживай, я не задержусь: я быстро соберусь.',
      options: [
        'No te preocupes, no duro mucho en prepararme.',
        'No te preocupes, no tardo mucho en prepararme.',
        'No te preocupes, no llevo mucho en prepararme.',
      ],
      correct: 'No te preocupes, no tardo mucho en prepararme.',
      tip: '«Не тратить много времени / не задерживаться» + «en + inf.» → «no tardar mucho en…».',
    },
  ];
}

/* ───────────────────────── Block 06 Data: ONLY Idioms ───────────────────────── */

function getIdiomSituations(region: Region): SituationCardItem[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'vi-sit3',
      image: IMAGES.idiomMatarTiempo,
      imageAlt: 'Путешественница читает книгу в зале ожидания аэропорта с видом на самолёты',
      timeBadge: '30 min',
      contextLabel: 'В аэропорту',
      situationRu: 'До посадки ещё полчаса, и ты читаешь книгу в аэропорту, чтобы убить время.',
      grammarTag: 'matar el tiempo',
      answerEs: 'Leo un libro en el aeropuerto para matar el tiempo.',
      altAnswerEs: 'Estoy leyendo un libro para matar el tiempo.',
    },
    {
      id: 'vi-sit4',
      image: IMAGES.idiomContraReloj,
      imageAlt: 'Два дизайнера быстро работают за ноутбуками под большими часами',
      timeBadge: 'Дедлайн',
      contextLabel: 'Срочный проект',
      situationRu:
        'До сдачи проекта остался час — вся команда работает наперегонки со временем.',
      grammarTag: 'contra reloj',
      answerEs: 'Trabajamos contra reloj para terminar el proyecto.',
      altAnswerEs: 'Estamos trabajando a contrarreloj.',
    },
    {
      id: 'vi-sit5',
      image: IMAGES.idiomSantiamen,
      imageAlt: 'Улыбающаяся подруга ловко подбрасывает пасту на сковороде на солнечной кухне',
      timeBadge: '10 min',
      contextLabel: 'Быстрый ужин',
      situationRu: 'Твоя подруга приготовила вкусный ужин в мгновение ока — буквально в два счёта.',
      grammarTag: 'en un santiamén',
      answerEs: 'Mi amiga preparó la cena en un santiamén.',
      altAnswerEs: 'Hizo la pasta en un santiamén.',
    },
    {
      id: 'vi-sit6',
      image: IMAGES.idiomPuntual,
      imageAlt: 'Улыбающийся мужчина входит в кафе ровно в назначенный час, показывая на часы',
      timeBadge: '20:00',
      contextLabel: 'Встреча в кафе',
      situationRu:
        'Карлос никогда не опаздывает: он пунктуален как часы и всегда приходит ровно к назначенному времени.',
      grammarTag: 'ser puntual como un reloj',
      answerEs: 'Carlos es puntual como un reloj: siempre llega en punto.',
    },
    {
      id: 'vi-sit7',
      image: IMAGES.sitCafe,
      imageAlt: 'Друзья весело общаются за столиком в солнечном кафе',
      timeBadge: 'Изредка',
      contextLabel: 'Старые друзья',
      situationRu: 'Вы со старой подругой видитесь лишь изредка, но всегда отлично проводите время.',
      grammarTag: 'de tarde en tarde',
      answerEs: isLatam
        ? 'Nos vemos de tarde en tarde, pero siempre la pasamos genial.'
        : 'Nos vemos de tarde en tarde, pero siempre lo pasamos genial.',
    },
    {
      id: 'vi-sit8',
      image: IMAGES.sitDeadline,
      imageAlt: 'Человек сосредоточенно работает за ноутбуком дома вечером',
      timeBadge: 'План',
      contextLabel: 'Перед экзаменом',
      situationRu: 'Не теряй время: если начнёшь сейчас, выиграешь время вечером. Время — деньги!',
      grammarTag: 'perder/ganar tiempo · el tiempo es oro',
      answerEs: isLatam
        ? 'No pierdas el tiempo: si empiezas ahora, ganas tiempo en la tarde. ¡El tiempo es oro!'
        : 'No pierdas el tiempo: si empiezas ahora, ganas tiempo por la tarde. ¡El tiempo es oro!',
    },
    {
      id: 'vi-sit9',
      image: IMAGES.sitTerrace,
      imageAlt: 'Спокойный разговор друзей на солнечной террасе',
      timeBadge: 'Совет',
      contextLabel: 'Разговор по душам',
      situationRu:
        'Не торопи события — дай времени сделать своё дело. А начать никогда не поздно: лучше поздно, чем никогда.',
      grammarTag: 'dar tiempo al tiempo · más vale tarde que nunca',
      answerEs: 'Hay que dar tiempo al tiempo; además, más vale tarde que nunca.',
    },
    {
      id: 'vi-sit10',
      image: IMAGES.boundary0900,
      imageAlt: 'Рабочий стол перед важным выступлением утром',
      timeBadge: '09:00',
      contextLabel: 'Важное выступление',
      situationRu:
        'Коллега всегда много обещает, но в решающий момент начинает нервничать и сомневаться.',
      grammarTag: 'a la hora de la verdad',
      answerEs: 'Promete mucho, pero a la hora de la verdad siempre duda.',
    },
  ];
}

function getIdiomTranslationDrills(region: Region): TranslationDrillItem[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'vi-t4',
      ruPrompt: 'Мы работаем наперегонки со временем, чтобы сдать заказ сегодня.',
      options: [
        'Trabajamos contra reloj para entregar el pedido hoy.',
        'Trabajamos de tarde en tarde para entregar el pedido hoy.',
        'Trabajamos en un santiamén para entregar el pedido hoy.',
      ],
      correct: 'Trabajamos contra reloj para entregar el pedido hoy.',
      tip: '«Наперегонки со временем / в условиях жёсткого дедлайна» = «contra reloj».',
    },
    {
      id: 'vi-t5',
      ruPrompt: isLatam
        ? 'Пока я ждала автобус, я играла в телефоне, чтобы убить время.'
        : 'Пока я ждала поезд, я играла в телефоне, чтобы убить время.',
      options: isLatam
        ? [
            'Mientras esperaba el bus, jugué en el celular para ganar tiempo.',
            'Mientras esperaba el bus, jugué en el celular para matar el tiempo.',
            'Mientras esperaba el bus, jugué en el celular para dar tiempo al tiempo.',
          ]
        : [
            'Mientras esperaba el tren, jugué con el móvil para ganar tiempo.',
            'Mientras esperaba el tren, jugué con el móvil para matar el tiempo.',
            'Mientras esperaba el tren, jugué con el móvil para dar tiempo al tiempo.',
          ],
      correct: isLatam
        ? 'Mientras esperaba el bus, jugué en el celular para matar el tiempo.'
        : 'Mientras esperaba el tren, jugué con el móvil para matar el tiempo.',
      tip: '«Убивать время» в ожидании — «matar el tiempo».',
    },
    {
      id: 'vi-t6',
      ruPrompt: 'Он убрал всю комнату в два счёта (в мгновение ока).',
      options: [
        'Recogió toda la habitación en un santiamén.',
        'Recogió toda la habitación a la hora de la verdad.',
        'Recogió toda la habitación de tarde en tarde.',
      ],
      correct: 'Recogió toda la habitación en un santiamén.',
      tip: '«В мгновение ока / в два счёта» = «en un santiamén».',
    },
    {
      id: 'vi-t7',
      ruPrompt: 'Все много говорят, но в решающий момент мало кто помогает.',
      options: [
        'Todos hablan mucho, pero en un santiamén casi nadie ayuda.',
        'Todos hablan mucho, pero a la hora de la verdad casi nadie ayuda.',
        'Todos hablan mucho, pero más vale tarde que nunca casi nadie ayuda.',
      ],
      correct: 'Todos hablan mucho, pero a la hora de la verdad casi nadie ayuda.',
      tip: '«В решающий момент / когда доходит до дела» = «a la hora de la verdad».',
    },
    {
      id: 'vi-t8',
      ruPrompt: 'Мы ходим в этот ресторан лишь изредка, по особым случаям.',
      options: [
        'Vamos a este restaurante contra reloj, en ocasiones especiales.',
        'Vamos a este restaurante como un reloj, en ocasiones especiales.',
        'Vamos a este restaurante de tarde en tarde, en ocasiones especiales.',
      ],
      correct: 'Vamos a este restaurante de tarde en tarde, en ocasiones especiales.',
      tip: '«Изредка / время от времени» = «de tarde en tarde».',
    },
    {
      id: 'vi-t9',
      ruPrompt: 'Анна пунктуальна как часы — она никогда не опаздывает.',
      options: [
        'Ana es puntual como un reloj: nunca llega tarde.',
        'Ana es puntual contra reloj: nunca llega tarde.',
        'Ana pierde el tiempo como un reloj: nunca llega tarde.',
      ],
      correct: 'Ana es puntual como un reloj: nunca llega tarde.',
      tip: '«Быть пунктуальным как часы» = «ser puntual como un reloj».',
    },
    {
      id: 'vi-t10',
      ruPrompt: 'Не торопи события, дай времени сделать своё дело — и лучше поздно, чем никогда.',
      options: [
        'Hay que matar el tiempo, y el tiempo es oro.',
        'Hay que dar tiempo al tiempo, y más vale tarde que nunca.',
        'Hay que ganar tiempo, y a la hora de la verdad.',
      ],
      correct: 'Hay que dar tiempo al tiempo, y más vale tarde que nunca.',
      tip: '«Дать времени сделать своё дело» = «dar tiempo al tiempo»; «лучше поздно, чем никогда» = «más vale tarde que nunca».',
    },
    {
      id: 'vi-t11',
      ruPrompt: 'Давай не будем терять время: выйдем раньше, чтобы выиграть время — время деньги!',
      options: [
        'No perdamos el tiempo: salgamos antes para ganar tiempo, ¡el tiempo es oro!',
        'No matemos el tiempo: salgamos antes para dar tiempo al tiempo, ¡más vale tarde que nunca!',
        'No perdamos el tiempo: salgamos de tarde en tarde, ¡en un santiamén!',
      ],
      correct: 'No perdamos el tiempo: salgamos antes para ganar tiempo, ¡el tiempo es oro!',
      tip: '«Терять время» = «perder el tiempo», «выиграть время» = «ganar tiempo», «время — деньги» = «el tiempo es oro».',
    },
  ];
}

/* ───────────────────────── BLOCK 05: Глаголы времени (tardar · durar · llevar) ───────────────────────── */

export function TimeVerbsSection({ region }: RegionSectionProps) {
  const verbs = useMemo(() => getEntries(region).filter((e) => e.kind === 'verb'), [region]);
  const verbDrills = useMemo(() => getVerbChoiceDrills(region), [region]);
  const verbSituations = useMemo(() => getVerbSituations(region), [region]);
  const questionCards = useMemo(() => getVerbQuestionCards(region), [region]);
  const verbTranslations = useMemo(() => getVerbTranslationDrills(region), [region]);

  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [choiceAnswers, setChoiceAnswers] = useState<Record<string, string>>({});
  const [trAnswers, setTrAnswers] = useState<Record<string, string>>({});

  /* Question cards filter & reveal state */
  const [qFilter, setQFilter] = useState<'all' | 'tardar' | 'durar' | 'llevar'>('all');
  const [openQuestionIds, setOpenQuestionIds] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleQuestions = useMemo(
    () => (qFilter === 'all' ? questionCards : questionCards.filter((q) => q.verb === qFilter)),
    [questionCards, qFilter]
  );

  const choiceAnsweredCount = Object.keys(choiceAnswers).length;
  const choiceCorrectCount = verbDrills.filter((d) => choiceAnswers[d.id] === d.correct).length;

  const trAnsweredCount = Object.keys(trAnswers).length;
  const trCorrectCount = verbTranslations.filter((d) => trAnswers[d.id] === d.correct).length;

  const speakPhrase = (text: string) => {
    const clean = text.replace(/\s*·\s*/g, '. ').replace(/\s*\/\s*/g, '. ');
    speakSpanish(clean, {
      rate: 0.92,
      region,
      onStart: () => setSpeakingText(text),
      onEnd: () => setSpeakingText(null),
      onError: () => setSpeakingText(null),
    });
  };

  const chooseVerb = (item: VerbChoiceItem, opt: string) => {
    setChoiceAnswers((prev) => ({ ...prev, [item.id]: opt }));
    playFeedbackTone(opt === item.correct ? 'correct' : 'wrong');
  };

  const revealAllChoices = () => {
    const all: Record<string, string> = {};
    verbDrills.forEach((d) => {
      all[d.id] = d.correct;
    });
    setChoiceAnswers(all);
  };

  const chooseTranslation = (item: TranslationDrillItem, opt: string) => {
    setTrAnswers((prev) => ({ ...prev, [item.id]: opt }));
    playFeedbackTone(opt === item.correct ? 'correct' : 'wrong');
  };

  const revealAllTranslations = () => {
    const all: Record<string, string> = {};
    verbTranslations.forEach((d) => {
      all[d.id] = d.correct;
    });
    setTrAnswers(all);
  };

  const toggleQuestionSample = (id: string) => {
    setOpenQuestionIds((prev) => ({ ...prev, [id]: !prev[id] }));
    playFeedbackTone('tick');
  };

  return (
    <div className="space-y-6">
      {/* Theory 5 Poster Card: ONLY tardar, durar, llevar */}
      <div className="relative overflow-hidden rounded-3xl border border-[#E5D1EE] bg-[#2C1445]">
        <img
          src={IMAGES.theoryCafe}
          alt="Иллюстрация с часами и испанским кафе"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#241138]/65 via-[#241138]/45 to-[#241138]/75"
        />

        <div className="relative z-10 p-5 sm:p-7 md:p-8">
          <div className="grid gap-4 md:grid-cols-3">
            {verbs.map((row, idx) => {
              const palette = PLAQUE_STYLES[idx % PLAQUE_STYLES.length];
              const isSpeaking = speakingText === row.exampleEs;
              return (
                <div
                  key={row.id}
                  className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 shadow-md backdrop-blur-xs sm:p-5 ${palette.box}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-lg font-bold leading-snug">{row.es}</p>
                      <button
                        type="button"
                        onClick={() => speakPhrase(row.exampleEs)}
                        aria-label={`Прослушать пример: ${row.exampleEs}`}
                        className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-colors ${
                          isSpeaking ? palette.btnActive : palette.btnIdle
                        }`}
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className={`mt-1.5 text-sm font-semibold ${palette.ru}`}>{row.ru}</p>
                    <p className={`mt-1.5 text-xs leading-relaxed ${palette.note}`}>{row.note}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <CollapsibleExercises count={3}>
        {/* 1. Verb Choice Drill: tardar vs durar vs llevar */}
        <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">1.</span>Tardar, durar или llevar?
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Выбери нужный глагол по смыслу и формуле — подсказка и озвучка появятся сразу
            </p>
          </div>
          {choiceAnsweredCount > 0 && (
            <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
              {choiceCorrectCount} / {verbDrills.length}
            </span>
          )}
        </div>

        <div className="mb-5">
          <VerbFormulasCheatBar />
        </div>

        <div className="divide-y divide-[#F3E8FA]">
          {verbDrills.map((item, idx) => {
            const picked = choiceAnswers[item.id];
            const isCorrect = picked === item.correct;
            const fullSentence = `${item.before}${item.correct}${item.after}`.replace(/\s+/g, ' ').trim();

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-[#7D6499]">
                    <span className="mr-1.5 font-mono-num font-bold text-[#886EA3]">{idx + 1}.</span>
                    {item.ruCue}
                  </p>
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

                <p className="mt-1.5 text-base font-medium text-[#241138]">
                  {item.before}
                  <span
                    className={`mx-0.5 inline-block rounded-lg border px-2 py-0.5 text-sm font-bold ${
                      !picked
                        ? 'border-dashed border-[#C084FC] bg-[#FAF5FF] text-[#886EA3]'
                        : isCorrect
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-rose-500 bg-rose-50 text-rose-800'
                    }`}
                  >
                    {picked ?? '…'}
                  </span>
                  {item.after}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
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
                        onClick={() => chooseVerb(item, opt)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] ${cls}`}
                      >
                        <span>{opt}</span>
                        {isPicked && optIsRight && <Check className="h-3.5 w-3.5 text-emerald-700" />}
                        {isPicked && !optIsRight && <X className="h-3.5 w-3.5 text-rose-600" />}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <p
                    className={`mt-2.5 text-xs font-medium ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? 'Верно · ' : 'Посмотри на правило · '}
                    {item.tip}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#F0E4F5] pt-4 text-xs font-semibold">
          <button
            type="button"
            onClick={revealAllChoices}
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

      {/* 2. Illustrated Situations: presente, pasado & futuro with formulas */}
      <SituationFlipDeck
        region={region}
        items={verbSituations}
        exerciseNumber={2}
        subtitle="Обрати внимание на время: здесь есть настоящее, прошедшее и будущее — используй формулу ниже"
        headerExtra={<VerbFormulasCheatBar />}
      />

      {/* 3. Illustrated Speaking Question Cards: Ответь на вопросы о себе */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">3.</span>Ответь на вопросы о себе
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Ответь вслух на каждый вопрос по формуле с примером, затем открой варианты ответа и проверь себя
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `Все (${questionCards.length})` },
                { id: 'tardar', label: 'Tardar (3)' },
                { id: 'durar', label: 'Durar (3)' },
                { id: 'llevar', label: 'Llevar (4)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setQFilter(tab.id)}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  qFilter === tab.id
                    ? 'bg-[#241138] text-[#FDE047]'
                    : 'border border-[#EADBF0] bg-white text-[#634B7A] hover:bg-[#FAF5FC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {visibleQuestions.map((card, idx) => {
            const isOpen = Boolean(openQuestionIds[card.id]);
            const accentCls =
              card.verb === 'tardar'
                ? 'text-[#BE185D]'
                : card.verb === 'durar'
                  ? 'text-[#A16207]'
                  : 'text-[#6D28D9]';
            const formulaBg =
              card.verb === 'tardar'
                ? 'border-[#F9A8D4] bg-[#FFF5FA]'
                : card.verb === 'durar'
                  ? 'border-[#FDE047] bg-[#FEFCE8]'
                  : 'border-[#D8B4FE] bg-[#F7F2FF]';

            return (
              <div
                key={card.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#EADBF0] bg-[#FDF9FC]"
              >
                {/* 4:3 Illustration */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EEFC]">
                  {!failedImages[card.id] ? (
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FDF2F8] to-[#F3E8FF] p-6 text-center">
                      <span className="font-display text-lg font-bold text-[#6D28D9]">
                        {card.verbLabel}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col justify-between gap-3.5 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-bold ${accentCls}`}>
                        {idx + 1} · {card.verbLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakPhrase(card.questionEs)}
                        aria-label={`Прослушать вопрос: ${card.questionEs}`}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#6D28D9] border border-[#EADBF0] hover:bg-[#F5EEFF]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Вопрос
                      </button>
                    </div>

                    <p className="mt-2 font-display text-lg font-bold leading-snug text-[#241138]">
                      {card.questionEs}
                    </p>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-[#634B7A]">
                      {card.questionRu}
                    </p>

                    {/* Formula + concrete mini-example right on the card */}
                    <div className={`mt-3 rounded-xl border px-3 py-2.5 ${formulaBg}`}>
                      <p className={`text-xs font-bold ${accentCls}`}>{card.formula}</p>
                      <p className="mt-0.5 text-xs font-medium italic text-[#241138]">
                        {card.formulaExample}
                      </p>
                    </div>
                  </div>

                  {/* Expandable sample answers */}
                  <div className="border-t border-[#EFE3F4] pt-3">
                    <button
                      type="button"
                      onClick={() => toggleQuestionSample(card.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between text-xs font-bold text-[#6D28D9] hover:text-[#4C1D95]"
                    >
                      <span>{isOpen ? 'Скрыть примеры ответа' : 'Посмотреть примеры ответа'}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="mt-3 space-y-2">
                        {card.sampleAnswers.map((ans) => (
                          <div
                            key={ans}
                            className="flex items-start justify-between gap-2 rounded-xl bg-white px-3 py-2.5 border border-[#EFE3F4]"
                          >
                            <p className="text-xs font-semibold leading-relaxed text-[#241138]">
                              {ans}
                            </p>
                            <button
                              type="button"
                              onClick={() => speakPhrase(ans)}
                              aria-label={`Прослушать пример ответа: ${ans}`}
                              className="shrink-0 cursor-pointer rounded-lg p-1.5 text-[#DB2777] hover:bg-[#FCE7F3]"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Translation Exercise (RU → ES) purely on tardar · durar · llevar */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">4.</span>Переведи на испанский
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Выбери точный перевод с нужным глаголом — сверяйся с формулами и примерами
            </p>
          </div>
          {trAnsweredCount > 0 && (
            <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
              {trCorrectCount} / {verbTranslations.length}
            </span>
          )}
        </div>

        <div className="mb-5">
          <VerbFormulasCheatBar />
        </div>

        <div className="divide-y divide-[#F3E8FA]">
          {verbTranslations.map((item, idx) => {
            const picked = trAnswers[item.id];
            const isCorrect = picked === item.correct;

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                <p className="text-base font-semibold text-[#241138]">
                  <span className="mr-2 font-mono-num text-xs font-bold tabular-nums text-[#886EA3]">
                    {idx + 1}.
                  </span>
                  {item.ruPrompt}
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-3">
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
                        onClick={() => chooseTranslation(item, opt)}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] ${cls}`}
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
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-[#FDF9FC] px-3.5 py-2.5 text-xs">
                    <p
                      className={`font-medium ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? 'Верно · ' : 'Попробуй ещё · '}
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
            onClick={revealAllTranslations}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#6D28D9] hover:text-[#4C1D95]"
          >
            <Eye className="h-3.5 w-3.5" />
            Ответы
          </button>
          <button
            type="button"
            onClick={() => setTrAnswers({})}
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

/* ───────────────────────── BLOCK 06: Идиомы со временем + общие карточки ───────────────────────── */

export function TimeIdiomsSection({ region }: RegionSectionProps) {
  const entries = useMemo(() => getEntries(region), [region]);
  const verbs = useMemo(() => entries.filter((e) => e.kind === 'verb'), [entries]);
  const idioms = useMemo(() => entries.filter((e) => e.kind === 'idiom'), [entries]);
  const situations = useMemo(() => getIdiomSituations(region), [region]);
  const translationDrills = useMemo(() => getIdiomTranslationDrills(region), [region]);

  /* Theory TTS state */
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  /* Combined Flip-cards state (all 3 verbs + all 10 idioms) */
  const [cardOrder, setCardOrder] = useState<string[]>(() => entries.map((e) => e.id));
  const [cardFilter, setCardFilter] = useState<'all' | 'verb' | 'idiom'>('all');
  const [direction, setDirection] = useState<'ru-es' | 'es-ru'>('ru-es');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [knownIds, setKnownIds] = useState<Record<string, boolean>>({});

  /* Translation drill state */
  const [trAnswers, setTrAnswers] = useState<Record<string, string>>({});

  const orderedCards = useMemo(() => {
    const map = new Map(entries.map((e) => [e.id, e]));
    const full = cardOrder.map((id) => map.get(id)).filter((e): e is TheoryEntry => Boolean(e));
    return cardFilter === 'all' ? full : full.filter((e) => e.kind === cardFilter);
  }, [entries, cardOrder, cardFilter]);

  const knownCount = entries.filter((e) => knownIds[e.id]).length;
  const trAnsweredCount = Object.keys(trAnswers).length;
  const trCorrectCount = translationDrills.filter((d) => trAnswers[d.id] === d.correct).length;

  const speakPhrase = (text: string) => {
    const clean = text.replace(/\s*·\s*/g, '. ').replace(/\s*\/\s*/g, '. ');
    speakSpanish(clean, {
      rate: 0.92,
      region,
      onStart: () => setSpeakingText(text),
      onEnd: () => setSpeakingText(null),
      onError: () => setSpeakingText(null),
    });
  };

  const handleShuffle = () => {
    const next = [...cardOrder];
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setCardOrder(next);
    setFlippedIds({});
    playFeedbackTone('tick');
  };

  const handleResetCards = () => {
    setFlippedIds({});
    setKnownIds({});
    setCardOrder(entries.map((e) => e.id));
  };

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    playFeedbackTone('tick');
  };

  const toggleKnown = (id: string) => {
    const next = !knownIds[id];
    setKnownIds((prev) => ({ ...prev, [id]: next }));
    if (next) playFeedbackTone('correct');
  };

  const chooseTranslation = (item: TranslationDrillItem, opt: string) => {
    setTrAnswers((prev) => ({ ...prev, [item.id]: opt }));
    playFeedbackTone(opt === item.correct ? 'correct' : 'wrong');
  };

  const revealAllTranslations = () => {
    const all: Record<string, string> = {};
    translationDrills.forEach((d) => {
      all[d.id] = d.correct;
    });
    setTrAnswers(all);
  };

  return (
    <div className="space-y-6">
      {/* Theory 6 Poster Card: ONLY 10 Idioms */}
      <div className="relative overflow-hidden rounded-3xl border border-[#E5D1EE] bg-[#2C1445]">
        <img
          src={IMAGES.theoryCafe}
          alt="Иллюстрация с часами и испанским кафе"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#241138]/65 via-[#241138]/45 to-[#241138]/75"
        />

        <div className="relative z-10 p-5 sm:p-7 md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            {idioms.map((row, idx) => {
              const palette = PLAQUE_STYLES[idx % PLAQUE_STYLES.length];
              const isSpeaking = speakingText === row.exampleEs;
              return (
                <div
                  key={row.id}
                  className={`flex items-start justify-between gap-3 rounded-2xl border p-4 shadow-md backdrop-blur-xs sm:p-5 ${palette.box}`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-bold leading-snug">{row.es}</p>
                    <p className={`mt-1 text-sm font-semibold ${palette.ru}`}>{row.ru}</p>
                    <p className={`mt-1.5 text-xs leading-relaxed ${palette.note}`}>{row.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakPhrase(row.exampleEs)}
                    aria-label={`Прослушать пример: ${row.exampleEs}`}
                    className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-colors ${
                      isSpeaking ? palette.btnActive : palette.btnIdle
                    }`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <CollapsibleExercises count={3}>
        {/* 1. Illustrated Situations for Idioms ("Скажи по-испански") */}
        <SituationFlipDeck region={region} items={situations} exerciseNumber={1} />

      {/* 2. Translation Exercise (RU → ES) for Idioms */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">2.</span>Переведи на испанский
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Выбери точный перевод с нужной идиомой со временем
            </p>
          </div>
          {trAnsweredCount > 0 && (
            <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
              {trCorrectCount} / {translationDrills.length}
            </span>
          )}
        </div>

        <div className="divide-y divide-[#F3E8FA]">
          {translationDrills.map((item, idx) => {
            const picked = trAnswers[item.id];
            const isCorrect = picked === item.correct;

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                <p className="text-base font-semibold text-[#241138]">
                  <span className="mr-2 font-mono-num text-xs font-bold tabular-nums text-[#886EA3]">
                    {idx + 1}.
                  </span>
                  {item.ruPrompt}
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-3">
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
                        onClick={() => chooseTranslation(item, opt)}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] ${cls}`}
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
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-[#FDF9FC] px-3.5 py-2.5 text-xs">
                    <p
                      className={`font-medium ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? 'Верно · ' : 'Попробуй ещё · '}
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
            onClick={revealAllTranslations}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#6D28D9] hover:text-[#4C1D95]"
          >
            <Eye className="h-3.5 w-3.5" />
            Ответы
          </button>
          <button
            type="button"
            onClick={() => setTrAnswers({})}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#7D6499] hover:text-[#241138]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить
          </button>
        </div>
      </div>

      {/* 3. Combined Flip-Cards Deck at the end of Theory 6: ALL 3 Verbs & 10 Idioms */}
      <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#241138]">
              <span className="mr-2 font-mono-num text-[#DB2777]">3.</span>Карточки · Глаголы и идиомы
            </h3>
            <p className="mt-1 text-xs font-medium text-[#7D6499]">
              Нажми на карточку, чтобы перевернуть, прослушать и отметить изученное
            </p>
          </div>

          <div className="inline-flex gap-1 rounded-xl bg-[#F4EAF8] p-1">
            <button
              type="button"
              onClick={() => {
                setDirection('ru-es');
                setFlippedIds({});
              }}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                direction === 'ru-es' ? 'bg-white text-[#241138] shadow-xs' : 'text-[#634B7A]'
              }`}
            >
              RU → ES
            </button>
            <button
              type="button"
              onClick={() => {
                setDirection('es-ru');
                setFlippedIds({});
              }}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                direction === 'es-ru' ? 'bg-white text-[#241138] shadow-xs' : 'text-[#634B7A]'
              }`}
            >
              ES → RU
            </button>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `Все (${entries.length})` },
                { id: 'verb', label: `Глаголы (${verbs.length})` },
                { id: 'idiom', label: `Идиомы (${idioms.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCardFilter(tab.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  cardFilter === tab.id
                    ? 'bg-[#241138] text-[#FDE047]'
                    : 'border border-[#EADBF0] bg-white text-[#634B7A] hover:bg-[#FAF5FC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#634B7A]">
            <span className="font-mono-num text-[#241138]">
              Знаю: {knownCount} / {entries.length}
            </span>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#EADBF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Перемешать
            </button>
            <button
              type="button"
              onClick={handleResetCards}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#EADBF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#4F3966] hover:bg-[#FAF5FC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Сбросить
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {orderedCards.map((card) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            const isKnown = Boolean(knownIds[card.id]);
            const isVerb = card.kind === 'verb';
            const frontMain = direction === 'ru-es' ? card.ru : card.es;
            const backMain = direction === 'ru-es' ? card.es : card.ru;

            return (
              <div key={card.id} className="flip-scene min-h-[235px]">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleFlip(card.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleFlip(card.id);
                    }
                  }}
                  aria-pressed={isFlipped}
                  aria-label={`Карточка: ${frontMain}. Нажми, чтобы перевернуть.`}
                  className={`flip-card-inner relative h-full min-h-[235px] w-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777] ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  {/* Front */}
                  <div
                    className={`flip-face absolute inset-0 flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-shadow hover:shadow-md ${
                      isVerb
                        ? 'border-[#FDE047] bg-[#FEFCE8] text-[#241138]'
                        : 'border-[#F9A8D4] bg-[#FFF0F7] text-[#241138]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold ${
                          isVerb ? 'text-[#A16207]' : 'text-[#BE185D]'
                        }`}
                      >
                        {isVerb ? 'Глагол' : 'Идиома'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {isKnown && <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />}
                        {direction === 'es-ru' && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakPhrase(card.es);
                            }}
                            aria-label={`Прослушать: ${card.es}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/80 text-[#6D28D9] hover:bg-white"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p
                      className={`my-auto py-3 leading-snug ${
                        direction === 'es-ru'
                          ? 'font-display text-lg font-bold text-[#241138]'
                          : 'text-base font-bold text-[#241138]'
                      }`}
                    >
                      {frontMain}
                    </p>

                    <div
                      className={`flex items-center justify-between text-xs font-medium ${
                        isVerb ? 'text-[#856224]' : 'text-[#9D4E7B]'
                      }`}
                    >
                      <span>{direction === 'ru-es' ? 'Переведи на испанский' : 'Переведи на русский'}</span>
                      <RefreshCw className="h-3.5 w-3.5 opacity-70" />
                    </div>
                  </div>

                  {/* Back */}
                  <div className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#4C1D95] bg-[#241138] p-5 text-white shadow-md">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#F9A8D4]">
                        {direction === 'ru-es' ? 'Español' : 'Перевод'}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakPhrase(card.exampleEs);
                        }}
                        aria-label={`Прослушать пример: ${card.exampleEs}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#DB2777] text-white hover:bg-[#BE185D]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="my-auto py-2">
                      <p className="font-display text-lg font-bold leading-snug text-[#FDE047]">
                        {backMain}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#E9D5FF]">
                        {card.exampleEs}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleKnown(card.id);
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                          isKnown
                            ? 'bg-[#16A34A] text-white'
                            : 'bg-white/12 text-[#FEF08A] hover:bg-white/20'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {isKnown ? 'Знаю' : 'Отметить'}
                      </button>
                      <span className="text-xs text-[#C4B5FD]">назад ↻</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </CollapsibleExercises>
    </div>
  );
}
