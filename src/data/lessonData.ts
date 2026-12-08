import type { Region } from '../utils/audio';

export const IMAGES = {
  hero: '/src/assets/images/hero_spanish_clock_1796421636728.jpg',
  dinner: '/src/assets/images/story_dinner_eight_1796421636364.jpg',
  train: '/src/assets/images/story_train_station_1796421639916.jpg',
  audio: '/src/assets/images/audio_podcast_spanish_1796421638349.jpg',
  theoryDial: '/src/assets/images/theory_clock_dial_1796423554398.jpg',
  theoryCafe: '/src/assets/images/theory_cafe_meeting_1796423556494.jpg',
  theoryHourglass: '/src/assets/images/theory_hourglass_timeline_1796423555542.jpg',
  sitCafe: '/src/assets/images/situation_friends_cafe_es_1796426187176.jpg',
  sitGym: '/src/assets/images/situation_gym_training_1796426169156.jpg',
  sitDeadline: '/src/assets/images/situation_deadline_laptop_1796426170436.jpg',
  sitTerrace: '/src/assets/images/situation_terrace_visit_1796426170757.jpg',
  sitShop: '/src/assets/images/situation_shop_hours_1796426171857.jpg',
  placeTienda: '/src/assets/images/place_tienda_1796427284344.jpg',
  placeFloreria: '/src/assets/images/place_floreria_1796427284782.jpg',
  placeFarmacia: '/src/assets/images/place_farmacia_1796427285392.jpg',
  placeGimnasio: '/src/assets/images/place_gimnasio_clean_1796427302043.jpg',
  placeMuseo: '/src/assets/images/place_museo_1796427286524.jpg',
  routineWakeUp: '/src/assets/images/routine_wake_up_1796427854808.jpg',
  routineShower: '/src/assets/images/routine_shower_1796427855443.jpg',
  routineBreakfast: '/src/assets/images/routine_breakfast_1796427854419.jpg',
  routineCommute: '/src/assets/images/routine_commute_1796427858168.jpg',
  routineLunch: '/src/assets/images/routine_lunch_1796427857402.jpg',
  routineSleep: '/src/assets/images/routine_sleep_1796427858883.jpg',
  midnightWork: '/src/assets/images/midnight_work_laptop_1796428822018.jpg',
  noonHospital: '/src/assets/images/noon_walk_hospital_1796428823492.jpg',
  midnightTrain: '/src/assets/images/midnight_catch_train_1796428824055.jpg',
  noonLunchCafe: '/src/assets/images/noon_lunch_terrace_1796428824979.jpg',
  midnightFridge: '/src/assets/images/midnight_kitchen_fridge_1796428826462.jpg',
  noonDogPark: '/src/assets/images/noon_walk_dog_1796428826320.jpg',
  boundary0700: '/src/assets/images/boundary_0700_morning_1796732803962.jpg',
  boundary0900: '/src/assets/images/boundary_0900_workstart_1796732804849.jpg',
  boundary1200: '/src/assets/images/boundary_1200_midday_1796732806370.jpg',
  boundary1400: '/src/assets/images/boundary_1400_lunchtime_1796732805227.jpg',
  boundary1800: '/src/assets/images/boundary_1800_evening_1796732808474.jpg',
  boundary2200: '/src/assets/images/boundary_2200_night_clean_1796733234297.jpg',
  idiomTardar: '/src/assets/images/idiom_tardar_commute_1796736043117.jpg',
  idiomDurar: '/src/assets/images/idiom_durar_theater_1796736045091.jpg',
  idiomMatarTiempo: '/src/assets/images/idiom_matar_tiempo_1796736044609.jpg',
  idiomContraReloj: '/src/assets/images/idiom_contra_reloj_1796736045266.jpg',
  idiomSantiamen: '/src/assets/images/idiom_santiamen_cooking_1796736046871.jpg',
  idiomPuntual: '/src/assets/images/idiom_puntual_reloj_1796736046679.jpg',
  verbTardarHomework: '/src/assets/images/verb_tardar_homework_1796737288764.jpg',
  verbTardarMorning: '/src/assets/images/verb_tardar_morning_1796737290488.jpg',
  verbDurarClass: '/src/assets/images/verb_durar_class_1796737290698.jpg',
  verbDurarSeries: '/src/assets/images/verb_durar_series_1796737318178.jpg',
  verbLlevarSpanish: '/src/assets/images/verb_llevar_spanish_1796737290247.jpg',
  verbLlevarCity: '/src/assets/images/verb_llevar_city_1796737291443.jpg',
} as const;

export interface BoundaryTimeCardItem {
  id: string;
  image: string;
  imageAlt: string;
  beforeExampleEs: string;
  afterExampleEs: string;
}

export function getBoundaryTimeCards(region: Region): BoundaryTimeCardItem[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'bt-0700',
      image: IMAGES.boundary0700,
      imageAlt: 'Раннее утро в спальне, на прикроватных часах 07:00',
      beforeExampleEs: 'Antes de las siete todavía duermo o suena el despertador.',
      afterExampleEs: isLatam
        ? 'Después de las siete me baño y preparo el desayuno.'
        : 'Después de las siete me ducho y preparo el desayuno.',
    },
    {
      id: 'bt-0900',
      image: IMAGES.boundary0900,
      imageAlt: 'Рабочий стол с ноутбуком и кофе утром, на часах 09:00',
      beforeExampleEs: 'Antes de las nueve salgo de casa y tomo un café.',
      afterExampleEs: 'Después de las nueve empiezo a trabajar y reviso mis correos.',
    },
    {
      id: 'bt-1200',
      image: IMAGES.boundary1200,
      imageAlt: 'Солнечная городская площадь днём, на уличных часах 12:00',
      beforeExampleEs: 'Antes de las doce tengo reuniones y termino las tareas urgentes.',
      afterExampleEs: isLatam
        ? 'Después de las doce hago una pausa y pienso en el almuerzo.'
        : 'Después de las doce hago una pausa y salgo a dar un paseo corto.',
    },
    {
      id: 'bt-1400',
      image: IMAGES.boundary1400,
      imageAlt: 'Стол в кафе накрыт к обеду, на настенных часах 14:00',
      beforeExampleEs: 'Antes de las dos intento acabar todo lo importante de la mañana.',
      afterExampleEs: isLatam
        ? 'Después de las dos almuerzo tranquilo y descanso un rato.'
        : 'Después de las dos como tranquilo y descanso un rato.',
    },
    {
      id: 'bt-1800',
      image: IMAGES.boundary1800,
      imageAlt: 'Закат над городской улицей в конце рабочего дня, на часах 18:00',
      beforeExampleEs: 'Antes de las seis sigo en la oficina terminando el día.',
      afterExampleEs: isLatam
        ? 'Después de las seis voy al gimnasio o salgo con amigos.'
        : 'Después de las seis voy al gimnasio o quedo con amigos.',
    },
    {
      id: 'bt-2200',
      image: IMAGES.boundary2200,
      imageAlt: 'Уютная гостиная вечером при свете лампы и луны, на часах 22:00',
      beforeExampleEs: 'Antes de las diez ceno y recojo la cocina.',
      afterExampleEs: 'Después de las diez leo un libro o veo una serie antes de dormir.',
    },
  ];
}

export interface NoonMidnightCardItem {
  id: string;
  image: string;
  imageAlt: string;
  answerEs: string;
  altAnswerEs: string;
}

export function getNoonMidnightCards(region: Region): NoonMidnightCardItem[] {
  const isLatam = region === 'latam';
  return [
    {
      id: 'mn-work',
      image: IMAGES.midnightWork,
      imageAlt: 'Мужчина работает за ноутбуком ночью, на настольных часах 00:00',
      answerEs: 'Trabaja a medianoche.',
      altAnswerEs: isLatam
        ? 'Trabaja en la computadora a medianoche.'
        : 'Trabaja en el ordenador a medianoche.',
    },
    {
      id: 'nn-hospital',
      image: IMAGES.noonHospital,
      imageAlt: 'Мужчина идёт в больницу под ярким солнцем в зените, на уличных часах 12:00',
      answerEs: 'Va al hospital al mediodía.',
      altAnswerEs: 'Camina hacia el hospital al mediodía.',
    },
    {
      id: 'mn-train',
      image: IMAGES.midnightTrain,
      imageAlt: 'Женщина с чемоданом садится в ночной поезд, на часах перрона 00:00',
      answerEs: isLatam ? 'Toma el tren a medianoche.' : 'Coge el tren a medianoche.',
      altAnswerEs: 'Sube al tren a medianoche.',
    },
    {
      id: 'nn-lunch',
      image: IMAGES.noonLunchCafe,
      imageAlt: 'Двое друзей обедают на солнечной террасе кафе под солнцем в зените, на часах 12:00',
      answerEs: isLatam ? 'Almuerzan en el café al mediodía.' : 'Comen en el café al mediodía.',
      altAnswerEs: isLatam
        ? 'Almuerzan juntos en la terraza al mediodía.'
        : 'Comen en la terraza al mediodía.',
    },
    {
      id: 'mn-fridge',
      image: IMAGES.midnightFridge,
      imageAlt: 'Девушка открывает холодильник в тёмной кухне ночью, на настенных часах 00:00',
      answerEs: isLatam
        ? 'Abre el refrigerador a medianoche.'
        : 'Abre la nevera a medianoche.',
      altAnswerEs: 'Busca algo para comer a medianoche.',
    },
    {
      id: 'nn-dog',
      image: IMAGES.noonDogPark,
      imageAlt: 'Девушка выгуливает собаку в солнечном парке под солнцем в зените, на часах 12:00',
      answerEs: 'Pasea al perro al mediodía.',
      altAnswerEs: 'Camina por el parque con su perro al mediodía.',
    },
  ];
}

export interface DailyRoutineCardItem {
  id: string;
  labelEs: string;
  image: string;
  imageAlt: string;
}

export function getDailyRoutineCards(region: Region): DailyRoutineCardItem[] {
  const isLatam = region === 'latam';
  // Intentionally mixed order in the card tray so the teacher/student places them in real daily order
  return [
    {
      id: 'lunch',
      labelEs: isLatam ? 'Almorzar' : 'Comer',
      image: IMAGES.routineLunch,
      imageAlt: 'Обед за столом днём',
    },
    {
      id: 'wake',
      labelEs: 'Despertarse',
      image: IMAGES.routineWakeUp,
      imageAlt: 'Пробуждение утром в спальне с будильником',
    },
    {
      id: 'friends',
      labelEs: isLatam ? 'Salir con amigos' : 'Quedar con amigos',
      image: IMAGES.sitCafe,
      imageAlt: 'Встреча с друзьями в кафе',
    },
    {
      id: 'work',
      labelEs: 'Trabajar / Estudiar',
      image: IMAGES.sitDeadline,
      imageAlt: 'Работа или учёба за ноутбуком',
    },
    {
      id: 'sleep',
      labelEs: 'Acostarse',
      image: IMAGES.routineSleep,
      imageAlt: 'Сон ночью при лунном свете',
    },
    {
      id: 'breakfast',
      labelEs: 'Desayunar',
      image: IMAGES.routineBreakfast,
      imageAlt: 'Завтрак с кофе, круассаном и соком',
    },
    {
      id: 'gym',
      labelEs: isLatam ? 'Hacer ejercicio' : 'Hacer deporte',
      image: IMAGES.sitGym,
      imageAlt: 'Тренировка в спортзале',
    },
    {
      id: 'shower',
      labelEs: isLatam ? 'Bañarse' : 'Ducharse',
      image: IMAGES.routineShower,
      imageAlt: 'Утренний душ в ванной комнате',
    },
    {
      id: 'dinner',
      labelEs: 'Cenar',
      image: IMAGES.dinner,
      imageAlt: 'Вечерний ужин за накрытым столом',
    },
    {
      id: 'commute',
      labelEs: isLatam ? 'Ir al trabajo / a clases' : 'Ir al trabajo / a clase',
      image: IMAGES.routineCommute,
      imageAlt: 'Дорога на работу или учёбу на автобусе',
    },
  ];
}

export interface TheoryRow {
  es: string;
  ru: string;
  note?: string;
}

export interface TheoryGroup {
  id: 'dial' | 'prepositions' | 'relative' | 'pluscuamperfecto' | 'hace';
  label: string;
  lead: string;
  rows: TheoryRow[];
}

export const IRREGULAR_PARTICIPLES = [
  { inf: 'hacer', part: 'hecho', ru: 'сделать' },
  { inf: 'decir', part: 'dicho', ru: 'сказать' },
  { inf: 'volver', part: 'vuelto', ru: 'вернуться' },
  { inf: 'poner', part: 'puesto', ru: 'поставить' },
  { inf: 'ver', part: 'visto', ru: 'увидеть' },
  { inf: 'escribir', part: 'escrito', ru: 'написать' },
  { inf: 'abrir', part: 'abierto', ru: 'открыть' },
  { inf: 'romper', part: 'roto', ru: 'сломать' },
];

export interface ClockChallenge {
  id: string;
  prompt: string;
  audioText: string;
  targetHour24: number;
  targetMinute: number;
  hint: string;
  explanation: string;
}

export interface ClozeSegment {
  type: 'text' | 'blank';
  content?: string;
  id?: string;
  options?: string[];
  correct?: string;
  tip?: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface SentenceBuildItem {
  id: string;
  ruPrompt: string;
  clockHint: string;
  tiles: string[];
  correctOrder: string[];
}

export interface AudioChallenge {
  id: string;
  title: string;
  audioScript: string;
  ruTranslation: string;
  question: string;
  options: string[];
  correctIndex: number;
  dictationPrompt: string;
  dictationAnswer: string;
  acceptedAnswers: string[];
  note: string;
}

export interface QuizQuestion {
  id: string;
  multiSelect?: boolean;
  clock?: { hour24: number; minute: number };
  prompt: string;
  subPrompt?: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
}

export interface InlineDrill {
  id: string;
  ruCue: string;
  before: string;
  after: string;
  options: string[];
  correct: string;
  tip: string;
}

export interface ClockSayTimeItem {
  id: string;
  questionEs: string;
  registerLabel: string;
  registerTone: 'formal' | 'informal' | 'neutral';
  displayType: 'analog' | 'digital';
  hour24: number;
  minute: number;
  dayPartRu: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PrepositionFixItem {
  id: string;
  wrongSentence: string;
  wrongPart: string;
  ruMeaning: string;
  options: string[];
  correct: string;
  fixedSentence: string;
  tip: string;
}

export interface TimelinePairItem {
  id: string;
  timeEarlier: string;
  timeLater: string;
  ruContext: string;
  sentenceBefore: string;
  firstOptions: string[];
  firstCorrect: string;
  sentenceMiddle: string;
  secondOptions: string[];
  secondCorrect: string;
  sentenceAfter: string;
  tip: string;
}

export interface SituationCardItem {
  id: string;
  image: string;
  imageAlt: string;
  timeBadge: string;
  contextLabel: string;
  situationRu: string;
  grammarTag: string;
  answerEs: string;
  altAnswerEs?: string;
}

export interface TranslationCardItem {
  id: string;
  direction: 'es-ru' | 'ru-es';
  tag: string;
  es: string;
  ru: string;
}

export interface OpeningHoursCardItem {
  id: string;
  image: string;
  imageAlt: string;
  placeEs: string;
  hoursDigits: string;
  answerDeA: string;
  answerDesdeHasta: string;
}

export interface RegionalLessonContent {
  heroKicker: string;
  heroLead: string;
  heroCaption: string;
  pluscuamperfectoFormula: string;
  clockMinusLabel: string;
  theoryGroups: TheoryGroup[];
  clockSayTimeItems: ClockSayTimeItem[];
  clockChallenges: ClockChallenge[];
  prepositionSituations: SituationCardItem[];
  openingHoursCards: OpeningHoursCardItem[];
  prepositionDrills: InlineDrill[];
  prepositionFixItems: PrepositionFixItem[];
  relativeTimeDrills: InlineDrill[];
  haceDrills: InlineDrill[];
  translationCards: TranslationCardItem[];
  timelinePairItems: TimelinePairItem[];
  storyTitle: string;
  storySegments: ClozeSegment[];
  matchPairs: MatchPair[];
  matchSuccessNote: string;
  sentenceBuildItems: SentenceBuildItem[];
  audioChallenges: AudioChallenge[];
  finalQuiz: QuizQuestion[];
}

const SPAIN_CONTENT: RegionalLessonContent = {
  heroKicker: 'España · B1',
  heroLead: 'Вариант Испании: menos cuarto, dentro de, al cabo de и предпрошедшее время.',
  heroCaption: '«Para las ocho menos diez, ya había oscurecido en la plaza.»',
  pluscuamperfectoFormula: 'había / habías / había / habíamos / habíais / habían',
  clockMinusLabel: 'menos …',
  theoryGroups: [
    {
      id: 'dial',
      label: 'Циферблат',
      lead: 'Норма Испании: где ошибаются даже на B1.',
      rows: [
        {
          es: 'Es la una menos diez de la madrugada.',
          ru: '00:50 (без десяти час ночи)',
          note: 'С «una» всегда глагол Es.',
        },
        {
          es: 'Son las ocho menos cuarto de la tarde.',
          ru: '19:45 (без четверти восемь вечера)',
          note: 'Нельзя говорить «menos cuarenta y cinco».',
        },
        {
          es: 'Son las tres y pico / Son las tres pasadas.',
          ru: 'Три с небольшим / четвёртый час',
          note: 'pico = «клюв», «вершина горы» или «хвостик» сверху. pasadas (от pasar — проходить) = «прошедшие» (la semana pasada — прошлая неделя).',
        },
        {
          es: 'Son las nueve en punto / Son las nueve clavadas.',
          ru: 'Ровно девять / девять минута в минуту',
          note: 'punto = «точка» (punto final — точка в тексте). clavadas (от clavar — вбивать гвоздь) = «прибитые намертво», секунда в секунду.',
        },
        {
          es: 'Es mediodía · Es medianoche.',
          ru: 'Сейчас полдень (12:00) · Сейчас полночь (00:00)',
          note: 'Оба слова без артикля после глагола «es».',
        },
        {
          es: 'Es hora punta.',
          ru: 'Сейчас час пик.',
          note: '«En hora punta hay mucho tráfico.» (утром и вечером на дорогах и в транспорте).',
        },
        {
          es: 'Faltan cinco minutos para las seis.',
          ru: 'До шести осталось 5 минут.',
          note: 'В прошлом: «Faltaban cinco minutos…»',
        },
      ],
    },
    {
      id: 'prepositions',
      label: 'В · К · Около',
      lead: 'Предлог задаёт точность и подсказывает время глагола.',
      rows: [
        {
          es: 'A las ocho y cuarto',
          ru: 'В 8:15 (точное время)',
          note: 'Всегда с артиклем la / las.',
        },
        {
          es: 'Para las ocho menos diez',
          ru: 'К 7:50 (дедлайн в прошлом или будущем)',
          note: 'Прошлое: «Para las ocho ya había cenado.» Будущее: «Para las ocho ya habré terminado / estará listo.»',
        },
        {
          es: 'Sobre las nueve / Hacia las nueve',
          ru: 'Около девяти (примерно)',
        },
        {
          es: 'A eso de la una y media',
          ru: 'Где-то в районе половины второго',
          note: 'Более расплывчато, чем «sobre» и «hacia» — больший разброс по времени.',
        },
        {
          es: 'De ocho a diez / Desde las ocho hasta las diez',
          ru: 'С 8 до 10',
          note: 'В «de… a…» артикль обычно опускается.',
        },
        {
          es: 'Al mediodía · A medianoche',
          ru: 'В полдень (12:00) · В полночь (00:00)',
          note: '«Mediodía» мужского рода → a + el = al mediodía; «a medianoche» — обычно без артикля.',
        },
        {
          es: 'Antes de las ocho · Después de las ocho',
          ru: 'До восьми · После восьми',
          note: 'Всегда с «de» + артикль la / las: «Llámame antes de las ocho / después de la una.»',
        },
        {
          es: 'A tiempo · A deshoras',
          ru: 'Вовремя · В неурочный час (не вовремя, слишком поздно)',
          note: '«Llegamos justo a tiempo.» · «No me gusta cenar / llamar a deshoras.»',
        },
      ],
    },
    {
      id: 'relative',
      label: 'Через · За · Скоро',
      lead: 'Отсчёт от сейчас: через сколько, за сколько времени и скоро.',
      rows: [
        {
          es: 'Dentro de quince minutos / En un cuarto de hora · Dentro de media hora / En media hora',
          ru: 'Через 15 минут · Через полчаса (от сейчас)',
          note: '«Dentro de» работает только от настоящего момента! Артикли: «un cuarto de hora» и «una hora» — с артиклем, а «media hora» — без артикля («una media hora» = примерно полчаса).',
        },
        {
          es: 'En quince minutos · En media hora',
          ru: 'За 15 минут · За полчаса (главное значение «en»!)',
          note: 'Первое значение «en + время» — за какое время выполняется действие: «Terminé el informe en media hora.» (Я закончила отчёт за полчаса.) В значении «через» («Salgo en 15 minutos») тоже используется, но «за» — базовое.',
        },
        {
          es: 'Media hora antes · 15 minutos después',
          ru: 'На полчаса раньше (за полчаса до) · На 15 минут позже',
          note: 'Слова «antes / después» стоят ПОСЛЕ отрезка времени и без предлога «de»!',
        },
        {
          es: 'Dentro de poco / Dentro de un rato',
          ru: 'Скоро, через некоторое время',
          note: '«Dentro de poco / dentro de un rato nos vamos.»',
        },
      ],
    },
    {
      id: 'pluscuamperfecto',
      label: 'Pluscuamperfecto',
      lead: 'Действие, завершившееся ДО момента на часах.',
      rows: [
        {
          es: 'A las ocho, cuando llegué a casa, ya habían preparado la cena.',
          ru: 'В 8:00, когда я пришла домой, ужин уже приготовили.',
          note: '19:30 (habían preparado) → 20:00 (llegué).',
        },
        {
          es: 'Para las siete menos cuarto, el avión ya había despegado.',
          ru: 'К без четверти семь самолёт уже взлетел.',
          note: '«Para + час» в прошлом — классический маркер Pluscuamperfecto.',
        },
        {
          es: 'Cuando miré el reloj, el autobús ya se había ido hacía diez minutos.',
          ru: 'Когда я глянула на часы, автобус ушёл 10 минут назад.',
          note: 'Связка «ya + había + participio» держится вместе.',
        },
        {
          es: 'Para las ocho menos cuarto la cena ya estará lista y habremos puesto la mesa.',
          ru: 'К без четверти восемь ужин уже будет готов, и мы уже накроем на стол.',
          note: 'Будущий дедлайн с «para»: Futuro Simple (estará) или Futuro Compuesto (habré / habrás / habrá / habremos / habréis / habrán + participio).',
        },
      ],
    },
    {
      id: 'hace',
      label: 'Hace · Hacía · Al cabo de',
      lead: 'Сколько времени прошло назад, в рассказе о прошлом и «спустя…».',
      rows: [
        {
          es: 'Hace media hora · Hace diez minutos',
          ru: 'Полчаса назад · 10 минут назад (от сейчас)',
          note: '«El tren salió hace media hora.» — отсчёт назад от настоящего момента.',
        },
        {
          es: 'Hace poco · Hace un rato · Hace mucho tiempo',
          ru: 'Недавно · Некоторое время назад · Давно',
          note: '«Nos vimos hace poco / hace un rato.» · «Estuve en Sevilla hace mucho tiempo.»',
        },
        {
          es: 'Hace una hora que… / Desde hace una hora',
          ru: 'Уже час как… (действие длится сейчас)',
          note: '«Hace una hora que te espero.» = «Te espero desde hace una hora.»',
        },
        {
          es: 'Hacía media hora que…',
          ru: 'Уже полчаса как… (в прошлом)',
          note: '«Hacía media hora que el tren había salido.» (с Pluscuamperfecto или Imperfecto).',
        },
        {
          es: 'Hacía poco (que…) · Hacía un rato (que…) · Hacía mucho tiempo (que…)',
          ru: 'Незадолго до того · Некоторое время назад · Давно (в прошлом)',
          note: '«Hacía poco que vivía en Madrid.» · «No nos veíamos desde hacía mucho tiempo.»',
        },
        {
          es: 'Al cabo de quince minutos · Al cabo de media hora · Al cabo de un rato · Al poco rato',
          ru: 'Спустя 15 минут · Спустя полчаса · Спустя некоторое время · Вскоре (в прошлом)',
          note: 'В рассказе о прошлом вместо «dentro de» используем «al cabo de» (а вместо «dentro de poco» — «al poco rato»): «Entramos en el cine y, al cabo de quince minutos, se fue la luz.»',
        },
        {
          es: '¿Cuánto tiempo hace que…? · ¿Cuánto tiempo hacía que…?',
          ru: 'Как давно…? (сейчас) · Как давно…? (в прошлом)',
          note: '«¿Cuánto tiempo hace que estudias español?» · «¿Cuánto tiempo hacía que esperabas?»',
        },
      ],
    },
  ],
  clockSayTimeItems: [
    {
      id: 'es-cs1',
      questionEs: '¿Qué hora es?',
      registerLabel: 'нейтрально',
      registerTone: 'neutral',
      displayType: 'analog',
      hour24: 13,
      minute: 45,
      dayPartRu: 'день',
      options: [
        'Son las dos menos cuarto de la tarde.',
        'Es la una menos cuarto de la tarde.',
        'Son las dos menos cuarenta y cinco de la tarde.',
        'Son la una y cuarenta y cinco de la tarde.',
      ],
      correctIndex: 0,
      explanation: '13:45 = без четверти два → Son las dos menos cuarto de la tarde.',
    },
    {
      id: 'es-cs2',
      questionEs: 'Perdona, ¿tienes hora?',
      registerLabel: 'неформально · ты',
      registerTone: 'informal',
      displayType: 'digital',
      hour24: 0,
      minute: 50,
      dayPartRu: 'ночь',
      options: [
        'Son la una menos diez de la madrugada.',
        'Es la una menos diez de la madrugada.',
        'Son las doce menos diez de la madrugada.',
        'Es la una y cincuenta de la tarde.',
      ],
      correctIndex: 1,
      explanation: '00:50 = без десяти час ночи → Es la una menos diez de la madrugada.',
    },
    {
      id: 'es-cs3',
      questionEs: 'Perdone, ¿podría decirme qué hora es?',
      registerLabel: 'формально · Вы',
      registerTone: 'formal',
      displayType: 'analog',
      hour24: 19,
      minute: 35,
      dayPartRu: 'вечер',
      options: [
        'Son las siete menos veinticinco de la tarde.',
        'Son las ocho y veinticinco de la tarde.',
        'Son las ocho menos veinticinco de la tarde.',
        'Son las siete menos treinta y cinco de la tarde.',
      ],
      correctIndex: 2,
      explanation: '19:35 = без двадцати пяти восемь → Son las ocho menos veinticinco.',
    },
    {
      id: 'es-cs4',
      questionEs: 'Oye, ¿qué hora tienes?',
      registerLabel: 'разговорно · ты',
      registerTone: 'informal',
      displayType: 'digital',
      hour24: 9,
      minute: 15,
      dayPartRu: 'утро',
      options: [
        'Son las diez menos cuarenta y cinco de la mañana.',
        'Son las nueve y cuarto de la mañana.',
        'Es las nueve y cuarto de la mañana.',
        'Son las diez menos cuarto de la mañana.',
      ],
      correctIndex: 1,
      explanation: '09:15 = Son las nueve y cuarto (через menos до 35 минут не считают).',
    },
    {
      id: 'es-cs5',
      questionEs: 'Disculpe, ¿tiene usted hora?',
      registerLabel: 'формально · Вы',
      registerTone: 'formal',
      displayType: 'analog',
      hour24: 23,
      minute: 55,
      dayPartRu: 'ночь',
      options: [
        'Son las once menos cinco de la noche.',
        'Es la medianoche y cinco.',
        'Son las doce menos cinco de la noche.',
        'Son las doce y cinco de la madrugada.',
      ],
      correctIndex: 2,
      explanation: '23:55 = без пяти полночь → Son las doce menos cinco de la noche.',
    },
    {
      id: 'es-cs6',
      questionEs: '¿Me puedes decir qué hora es?',
      registerLabel: 'неформально · ты',
      registerTone: 'informal',
      displayType: 'digital',
      hour24: 12,
      minute: 40,
      dayPartRu: 'день',
      options: [
        'Es la una menos veinte de la tarde.',
        'Son la una menos veinte de la tarde.',
        'Son las doce menos veinte del mediodía.',
        'Es la una y veinte de la tarde.',
      ],
      correctIndex: 0,
      explanation: '12:40 = без двадцати час → с «la una» всегда Es.',
    },
    {
      id: 'es-cs7',
      questionEs: 'Buenos días, ¿sabe usted qué hora es?',
      registerLabel: 'вежливо · Вы',
      registerTone: 'formal',
      displayType: 'analog',
      hour24: 7,
      minute: 50,
      dayPartRu: 'утро',
      options: [
        'Son las siete menos diez de la mañana.',
        'Son las ocho menos diez de la mañana.',
        'Son las ocho menos cincuenta de la mañana.',
        'Es las ocho menos diez de la mañana.',
      ],
      correctIndex: 1,
      explanation: '07:50 = без десяти восемь → Son las ocho menos diez de la mañana.',
    },
    {
      id: 'es-cs8',
      questionEs: 'Buenas noches, ¿sería tan amable de decirme la hora?',
      registerLabel: 'официально · Вы',
      registerTone: 'formal',
      displayType: 'digital',
      hour24: 21,
      minute: 15,
      dayPartRu: 'вечер',
      options: [
        'Son las diez menos cuarenta y cinco de la noche.',
        'Son las diez menos cuarto de la noche.',
        'Es las nueve y cuarto de la noche.',
        'Son las nueve y cuarto de la noche.',
      ],
      correctIndex: 3,
      explanation: '21:15 = девять с четвертью вечера → Son las nueve y cuarto de la noche.',
    },
  ],
  clockChallenges: [
    {
      id: 'es-cc1',
      prompt: 'Поставь время: «Es la una menos cuarto de la madrugada».',
      audioText: 'Es la una menos cuarto de la madrugada.',
      targetHour24: 0,
      targetMinute: 45,
      hint: 'Madrugada — после полуночи; без четверти час = 00:45.',
      explanation: '00:45 — Es la una menos cuarto de la madrugada.',
    },
    {
      id: 'es-cc2',
      prompt: 'Поставь время: «Eran las cinco menos veinticinco de la tarde».',
      audioText: 'Eran las cinco menos veinticinco de la tarde.',
      targetHour24: 16,
      targetMinute: 35,
      hint: 'От пяти часов дня (17:00) отнимаем 25 минут.',
      explanation: '16:35 — Son las cinco menos veinticinco de la tarde.',
    },
    {
      id: 'es-cc3',
      prompt: 'Поезд ушёл в «las ocho menos diez», но ты пришла на 20 минут раньше. Во сколько ты пришла?',
      audioText: 'El tren salió a las ocho menos diez, pero llegaste veinte minutos antes.',
      targetHour24: 7,
      targetMinute: 30,
      hint: 'Las ocho menos diez = 07:50. Отними 20 минут.',
      explanation: '07:50 − 20 мин = 07:30 (a las siete y media de la mañana).',
    },
    {
      id: 'es-cc4',
      prompt: 'В 09:05 ты поняла, что потеряла мобильный полчаса назад («media hora antes»). Во сколько это случилось?',
      audioText: 'A las nueve y cinco te diste cuenta de que habías perdido el móvil media hora antes.',
      targetHour24: 8,
      targetMinute: 35,
      hint: '09:05 минус 30 минут.',
      explanation: '08:35 — A las nueve menos veinticinco ya habías perdido el móvil.',
    },
    {
      id: 'es-cc5',
      prompt: 'Поставь время: «Eran las doce menos cinco de la noche».',
      audioText: 'Eran las doce menos cinco de la noche.',
      targetHour24: 23,
      targetMinute: 55,
      hint: 'Без пяти полночь (00:00).',
      explanation: '23:55 — Son las doce menos cinco de la noche.',
    },
  ],
  storyTitle: 'El tren de las ocho menos cuarto',
  prepositionSituations: [
    {
      id: 'es-sit1',
      image: IMAGES.sitCafe,
      imageAlt: 'Две подруги за столиком в уличном кафе',
      timeBadge: '08:15',
      contextLabel: 'Точное время · подруге',
      situationRu: 'Ты хочешь встретиться с подругой в 8:15. Предложи ей увидеться в это время.',
      grammarTag: 'a las …',
      answerEs: '¿Quedamos a las ocho y cuarto?',
      altAnswerEs: '¿Nos vemos a las ocho y cuarto?',
    },
    {
      id: 'es-sit2',
      image: IMAGES.sitGym,
      imageAlt: 'Девушка приветствует тренера в зале',
      timeBadge: '~19:00',
      contextLabel: 'Приблизительно · тренеру',
      situationRu: 'Ты идёшь на тренировку около семи вечера. Предупреди тренера.',
      grammarTag: 'sobre / hacia las …',
      answerEs: 'Llegaré sobre las siete.',
      altAnswerEs: 'Voy hacia las siete de la tarde.',
    },
    {
      id: 'es-sit3',
      image: IMAGES.sitDeadline,
      imageAlt: 'Ноутбук, блокнот и часы на рабочем столе',
      timeBadge: 'к 17:50 · будущее',
      contextLabel: 'Дедлайн в будущем · коллеге',
      situationRu: 'Коллега ждёт отчёт к 17:50. Скажи, что к этому времени уже отправишь его.',
      grammarTag: 'para las … (будущее)',
      answerEs: 'Para las seis menos diez ya habré enviado el informe.',
      altAnswerEs: 'Lo tendré listo para las seis menos diez.',
    },
    {
      id: 'es-sit4',
      image: IMAGES.sitTerrace,
      imageAlt: 'Солнечная терраса с цветами и открытой дверью',
      timeBadge: '~13:30',
      contextLabel: 'Разговорное «в районе» · друзьям',
      situationRu: 'Друзья спрашивают, когда ты зайдёшь. Ответь: где-то в районе половины второго.',
      grammarTag: 'a eso de …',
      answerEs: 'Pasaré a eso de la una y media.',
      altAnswerEs: 'Llegaré a eso de la una y media.',
    },
    {
      id: 'es-sit5',
      image: IMAGES.sitShop,
      imageAlt: 'Уютная витрина книжной пекарни с полосатым тентом',
      timeBadge: '09:00 – 18:00',
      contextLabel: 'График работы · клиенту',
      situationRu: 'Клиент спрашивает часы работы. Скажи: мы открыты с девяти до шести.',
      grammarTag: 'de … a … / desde las … hasta las …',
      answerEs: 'Abrimos de nueve a seis.',
      altAnswerEs: 'Estamos abiertos desde las nueve hasta las seis.',
    },
    {
      id: 'es-sit6',
      image: IMAGES.dinner,
      imageAlt: 'Накрытый стол с готовым ужином',
      timeBadge: 'к 20:00 · вчера',
      contextLabel: 'Дедлайн в прошлом · рассказ',
      situationRu: 'Расскажи про вчера: к восьми вечера мы уже приготовили ужин.',
      grammarTag: 'para las … (прошлое)',
      answerEs: 'Para las ocho ya habíamos hecho la cena.',
      altAnswerEs: 'Para las ocho la cena ya estaba lista.',
    },
    {
      id: 'es-sit7',
      image: IMAGES.train,
      imageAlt: 'Вечерний вокзал и поезд перед отправлением',
      timeBadge: '20:00 · 00:00',
      contextLabel: 'Ужин и ночной поезд · другу',
      situationRu:
        'Вы договорились с другом поужинать в 20:00, но твой поезд уходит в 00:00. Предупреди его об этом.',
      grammarTag: 'a las … · a medianoche',
      answerEs: 'Cenamos a las ocho de la tarde, pero mi tren sale a medianoche.',
      altAnswerEs: 'Quedamos para cenar a las ocho, aunque el tren sale a medianoche.',
    },
  ],
  openingHoursCards: [
    {
      id: 'es-oh1',
      image: IMAGES.placeTienda,
      imageAlt: 'Вход в небольшой магазин одежды и керамики',
      placeEs: 'La tienda',
      hoursDigits: '11:00 – 22:00',
      answerDeA: 'La tienda abre de once a diez de la noche.',
      answerDesdeHasta: 'Está abierta desde las once hasta las diez de la noche.',
    },
    {
      id: 'es-oh2',
      image: IMAGES.placeFloreria,
      imageAlt: 'Вход в цветочный магазин с букетами',
      placeEs: 'La floristería',
      hoursDigits: '09:30 – 19:00',
      answerDeA: 'La floristería abre de nueve y media a siete.',
      answerDesdeHasta: 'Está abierta desde las nueve y media hasta las siete de la tarde.',
    },
    {
      id: 'es-oh3',
      image: IMAGES.placeFarmacia,
      imageAlt: 'Вход в аптеку с зелёным крестом',
      placeEs: 'La farmacia',
      hoursDigits: '08:00 – 21:30',
      answerDeA: 'La farmacia abre de ocho a nueve y media.',
      answerDesdeHasta: 'Está abierta desde las ocho hasta las nueve y media de la noche.',
    },
    {
      id: 'es-oh4',
      image: IMAGES.placeGimnasio,
      imageAlt: 'Стеклянные двери фитнес-зала',
      placeEs: 'El gimnasio',
      hoursDigits: '06:45 – 23:00',
      answerDeA: 'El gimnasio abre de siete menos cuarto a once.',
      answerDesdeHasta: 'Está abierto desde las siete menos cuarto hasta las once de la noche.',
    },
    {
      id: 'es-oh5',
      image: IMAGES.sitShop,
      imageAlt: 'Вход в районную пекарню',
      placeEs: 'La panadería',
      hoursDigits: '07:15 – 14:30',
      answerDeA: 'La panadería abre de siete y cuarto a dos y media.',
      answerDesdeHasta: 'Está abierta desde las siete y cuarto hasta las dos y media de la tarde.',
    },
    {
      id: 'es-oh6',
      image: IMAGES.placeMuseo,
      imageAlt: 'Вход в художественный музей с колоннами',
      placeEs: 'El museo',
      hoursDigits: '10:00 – 18:45',
      answerDeA: 'El museo abre de diez a siete menos cuarto.',
      answerDesdeHasta: 'Está abierto desde las diez hasta las siete menos cuarto de la tarde.',
    },
  ],
  prepositionDrills: [
    {
      id: 'es-pr1',
      ruCue: 'К без десяти восемь (дедлайн в прошлом)',
      before: '',
      after: ' las ocho menos diez, todos ya habían cenado.',
      options: ['Para', 'A', 'Desde'],
      correct: 'Para',
      tip: '«К такому-то часу» (дедлайн, часто с Pluscuamperfecto) — предлог «Para».',
    },
    {
      id: 'es-pr2',
      ruCue: 'Где-то в районе половины второго',
      before: 'Nos vimos ',
      after: ' la una y media en la plaza.',
      options: ['a eso de', 'para', 'en'],
      correct: 'a eso de',
      tip: 'Разговорное «где-то в районе» — «a eso de + артикль + час».',
    },
    {
      id: 'es-pr3',
      ruCue: 'Ровно в 08:15',
      before: 'La reunión empezó ',
      after: ' las ocho y cuarto en punto.',
      options: ['a', 'sobre', 'para'],
      correct: 'a',
      tip: 'Точное время начала действия — всегда «a las…».',
    },
    {
      id: 'es-pr4',
      ruCue: 'Около девяти вечера',
      before: 'Llegaremos ',
      after: ' las nueve, depende del tráfico.',
      options: ['sobre', 'de', 'desde'],
      correct: 'sobre',
      tip: 'Приблизительное время («около») в Испании — «sobre las…» или «hacia las…».',
    },
    {
      id: 'es-pr5',
      ruCue: 'С девяти до шести (без артиклей)',
      before: 'La tienda abre ',
      after: ' nueve a seis.',
      options: ['de', 'desde', 'a'],
      correct: 'de',
      tip: 'В связке «de … a …» артикль опускается (в отличие от «desde las … hasta las …»).',
    },
    {
      id: 'es-pr6',
      ruCue: 'К восьми вечера (дедлайн в будущем)',
      before: 'No te preocupes, ',
      after: ' las ocho ya habré terminado el informe.',
      options: ['para', 'a', 'desde'],
      correct: 'para',
      tip: 'Дедлайн в будущем («к восьми уже закончу») — тоже предлог «para» + Futuro / Futuro Compuesto.',
    },
    {
      id: 'es-pr7',
      ruCue: 'В полночь (00:00)',
      before: 'El vuelo nocturno sale ',
      after: ' medianoche.',
      options: ['a', 'al', 'en'],
      correct: 'a',
      tip: '«В полночь» — «a medianoche» (без артикля, в отличие от «al mediodía»).',
    },
    {
      id: 'es-pr8',
      ruCue: 'В полдень (12:00)',
      before: 'Comemos juntos ',
      after: ' mediodía.',
      options: ['al', 'a la', 'en'],
      correct: 'al',
      tip: '«Mediodía» — мужского рода (el mediodía), поэтому a + el = «al mediodía».',
    },
    {
      id: 'es-pr9',
      ruCue: 'До восьми вечера',
      before: 'Llámame ',
      after: ' las ocho, luego estaré en clase.',
      options: ['antes de', 'antes', 'para'],
      correct: 'antes de',
      tip: '«До восьми» — всегда «antes de + la / las» (предлог «de» обязателен!).',
    },
    {
      id: 'es-pr10',
      ruCue: 'После восьми',
      before: 'No suelo tomar café ',
      after: ' las ocho de la noche.',
      options: ['después de', 'después', 'desde'],
      correct: 'después de',
      tip: '«После восьми» — всегда «después de + la / las».',
    },
    {
      id: 'es-pr11',
      ruCue: 'Вовремя (без опоздания)',
      before: 'Por suerte llegamos ',
      after: ' para coger el tren.',
      options: ['a tiempo', 'en tiempo', 'a deshoras'],
      correct: 'a tiempo',
      tip: '«Вовремя» (успеть к началу) — «a tiempo».',
    },
    {
      id: 'es-pr12',
      ruCue: 'В неурочный час (не вовремя)',
      before: 'Con tanto trabajo siempre acabo comiendo ',
      after: '.',
      options: ['a deshoras', 'en deshoras', 'a tiempo'],
      correct: 'a deshoras',
      tip: '«В неурочный час» — устойчивое выражение «a deshoras» (с предлогом «a» и во мн. ч.).',
    },
  ],
  prepositionFixItems: [
    {
      id: 'es-pf1',
      wrongSentence: 'La película empieza en las ocho y media.',
      wrongPart: 'en las ocho',
      ruMeaning: 'Фильм начинается в 20:30.',
      options: ['a las ocho', 'de las ocho', 'para las ocho'],
      correct: 'a las ocho',
      fixedSentence: 'La película empieza a las ocho y media.',
      tip: 'Точное время начала — всегда «a», никогда не «en».',
    },
    {
      id: 'es-pf2',
      wrongSentence: 'Trabajo desde nueve hasta cinco.',
      wrongPart: 'desde nueve hasta cinco',
      ruMeaning: 'Я работаю с девяти до пяти.',
      options: ['desde las nueve hasta las cinco', 'de las nueve a cinco', 'desde nueve a las cinco'],
      correct: 'desde las nueve hasta las cinco',
      fixedSentence: 'Trabajo desde las nueve hasta las cinco.',
      tip: 'С «desde … hasta …» артикли las обязательны (без артиклей только «de nueve a cinco»).',
    },
    {
      id: 'es-pf3',
      wrongSentence: 'Nos vemos a eso de nueve menos cuarto.',
      wrongPart: 'a eso de nueve',
      ruMeaning: 'Увидимся где-то в районе без четверти девять.',
      options: ['a eso de las nueve', 'sobre nueve', 'en eso de las nueve'],
      correct: 'a eso de las nueve',
      fixedSentence: 'Nos vemos a eso de las nueve menos cuarto.',
      tip: 'После «a eso de» и «sobre» артикль las / la не пропадает.',
    },
    {
      id: 'es-pf4',
      wrongSentence: 'A las siete ya había terminado el informe.',
      wrongPart: 'A las siete',
      ruMeaning: 'К семи часам я уже закончила отчёт.',
      options: ['Para las siete', 'Desde las siete', 'De las siete'],
      correct: 'Para las siete',
      fixedSentence: 'Para las siete ya había terminado el informe.',
      tip: 'Значение «к такому-то часу» передаёт предлог «Para».',
    },
    {
      id: 'es-pf5',
      wrongSentence: 'En las ocho de la noche la cena ya estará lista.',
      wrongPart: 'En las ocho',
      ruMeaning: 'К восьми вечера ужин уже будет готов (будущее).',
      options: ['Para las ocho', 'Desde las ocho', 'Sobre ocho'],
      correct: 'Para las ocho',
      fixedSentence: 'Para las ocho de la noche la cena ya estará lista.',
      tip: 'Будущий дедлайн «к восьми» — «Para las ocho», никогда не «en las ocho».',
    },
    {
      id: 'es-pf6',
      wrongSentence: 'Quedamos a la mediodía para comer.',
      wrongPart: 'a la mediodía',
      ruMeaning: 'Мы встречаемся в полдень пообедать.',
      options: ['al mediodía', 'en el mediodía', 'para la mediodía'],
      correct: 'al mediodía',
      fixedSentence: 'Quedamos al mediodía para comer.',
      tip: '«Mediodía» — мужского рода (el mediodía), поэтому a + el = «al mediodía».',
    },
    {
      id: 'es-pf7',
      wrongSentence: 'Tienes que enviar el correo antes las ocho.',
      wrongPart: 'antes las ocho',
      ruMeaning: 'Тебе нужно отправить письмо до восьми.',
      options: ['antes de las ocho', 'antes a las ocho', 'antes en las ocho'],
      correct: 'antes de las ocho',
      fixedSentence: 'Tienes que enviar el correo antes de las ocho.',
      tip: 'После «antes» перед часом обязательно ставится «de»: «antes de las ocho».',
    },
    {
      id: 'es-pf8',
      wrongSentence: 'Cenamos siempre después las ocho.',
      wrongPart: 'después las ocho',
      ruMeaning: 'Мы всегда ужинаем после восьми.',
      options: ['después de las ocho', 'después a las ocho', 'después ocho'],
      correct: 'después de las ocho',
      fixedSentence: 'Cenamos siempre después de las ocho.',
      tip: 'После «después» нужен предлог «de» и артикль: «después de las ocho».',
    },
    {
      id: 'es-pf9',
      wrongSentence: 'Corrimos mucho y llegamos en tiempo al tren.',
      wrongPart: 'en tiempo',
      ruMeaning: 'Мы очень бежали и успели на поезд вовремя.',
      options: ['a tiempo', 'al tiempo', 'de tiempo'],
      correct: 'a tiempo',
      fixedSentence: 'Corrimos mucho y llegamos a tiempo al tren.',
      tip: '«Вовремя» (успеть) по-испански — «a tiempo», никогда не «en tiempo».',
    },
    {
      id: 'es-pf10',
      wrongSentence: 'Mi vecino suele llamar en deshora.',
      wrongPart: 'en deshora',
      ruMeaning: 'Мой сосед обычно звонит в неурочный час.',
      options: ['a deshoras', 'en las deshoras', 'de deshora'],
      correct: 'a deshoras',
      fixedSentence: 'Mi vecino suele llamar a deshoras.',
      tip: 'Устойчивое выражение — с предлогом «a» и во множественном числе: «a deshoras».',
    },
  ],
  relativeTimeDrills: [
    {
      id: 'es-rt1',
      ruCue: 'Через 15 минут (от настоящего момента)',
      before: 'Date prisa, el tren sale ',
      after: ' quince minutos.',
      options: ['dentro de', 'antes de', 'después de'],
      correct: 'dentro de',
      tip: 'От настоящего момента «через» — «dentro de» (или «en»).',
    },
    {
      id: 'es-rt2',
      ruCue: 'За полчаса (сколько времени заняло действие)',
      before: 'Terminé todo el informe ',
      after: ' media hora.',
      options: ['en', 'dentro de', 'a'],
      correct: 'en',
      tip: 'Первое и главное значение «en + время» — за какой срок выполнено действие.',
    },
    {
      id: 'es-rt3',
      ruCue: 'Через четверть часа (проверь артикль!)',
      before: 'Nos vemos en la plaza ',
      after: '.',
      options: ['dentro de un cuarto de hora', 'dentro de cuarto de hora', 'en una media hora'],
      correct: 'dentro de un cuarto de hora',
      tip: '«Un cuarto de hora» и «una hora» идут с артиклем, а «media hora» — без артикля.',
    },
    {
      id: 'es-rt4',
      ruCue: 'Скоро, через некоторое время (от сейчас)',
      before: 'No te vayas, ',
      after: ' empezamos a cenar.',
      options: ['dentro de poco', 'antes de poco', 'en poco de'],
      correct: 'dentro de poco',
      tip: '«Скоро / через некоторое время» от сейчас — «dentro de poco» или «dentro de un rato».',
    },
    {
      id: 'es-rt5',
      ruCue: 'На полчаса раньше (без предлога «de»)',
      before: 'Llegamos al aeropuerto ',
      after: ' para facturar sin prisas.',
      options: ['media hora antes', 'antes media hora', 'dentro de media hora'],
      correct: 'media hora antes',
      tip: 'После отрезка времени «antes / después» стоят в конце и без «de».',
    },
    {
      id: 'es-rt6',
      ruCue: 'Через полчаса поезд прибудет (будущее)',
      before: '',
      after: ' media hora llegará el tren y nos veremos en el andén.',
      options: ['Dentro de', 'Antes de', 'Después de'],
      correct: 'Dentro de',
      tip: 'В будущем плане от настоящего момента («через полчаса прибудет») — «Dentro de».',
    },
  ],
  haceDrills: [
    {
      id: 'es-hc1',
      ruCue: 'Полчаса назад (от сейчас)',
      before: 'Marta salió de casa ',
      after: ' media hora.',
      options: ['hace', 'hacía', 'al cabo de'],
      correct: 'hace',
      tip: 'Отсчёт назад от настоящего момента с завершённым действием — «hace + время».',
    },
    {
      id: 'es-hc2',
      ruCue: 'Уже полчаса как шёл дождь (в прошлом)',
      before: '',
      after: ' media hora que había empezado a llover.',
      options: ['Hacía', 'Hace', 'Al cabo de'],
      correct: 'Hacía',
      tip: 'В прошлом плане «уже [время] как…» требует имперфекта «Hacía … que».',
    },
    {
      id: 'es-hc3',
      ruCue: 'Спустя 15 минут (в рассказе о прошлом)',
      before: 'Entramos en el cine y, ',
      after: ' quince minutos, se fue la luz.',
      options: ['al cabo de', 'dentro de', 'hace'],
      correct: 'al cabo de',
      tip: 'В рассказе о прошлом вместо «dentro de» нужно «al cabo de».',
    },
    {
      id: 'es-hc4',
      ruCue: 'Недавно (от сейчас)',
      before: 'Empecé a trabajar en esta oficina ',
      after: ' y todavía estoy aprendiendo.',
      options: ['hace poco', 'hacía poco', 'al poco rato'],
      correct: 'hace poco',
      tip: '«Недавно» относительно настоящего момента — «hace poco».',
    },
    {
      id: 'es-hc5',
      ruCue: 'Уже час как я тебя жду (длится сейчас)',
      before: 'Te estoy esperando ',
      after: ' una hora delante del teatro.',
      options: ['desde hace', 'hace que', 'al cabo de'],
      correct: 'desde hace',
      tip: 'Когда действие продолжается сейчас, ставим «desde hace + время» (или «Hace una hora que…»).',
    },
    {
      id: 'es-hc6',
      ruCue: 'Некоторое время назад (от сейчас)',
      before: 'Me llamó tu hermana ',
      after: ' para confirmar la hora.',
      options: ['hace un rato', 'hacía un rato que', 'al cabo de un rato'],
      correct: 'hace un rato',
      tip: '«Некоторое время назад / недавно сегодня» — «hace un rato».',
    },
    {
      id: 'es-hc7',
      ruCue: 'Вскоре, спустя немного времени (в прошлом)',
      before: 'Empezó a nevar y, ',
      after: ', todas las calles estaban blancas.',
      options: ['al poco rato', 'dentro de poco', 'hace poco'],
      correct: 'al poco rato',
      tip: 'В рассказе о прошлом «вскоре / спустя немного времени» — «al poco rato» или «al cabo de un rato».',
    },
    {
      id: 'es-hc8',
      ruCue: 'Давно уже не виделись (в прошлом)',
      before: 'Cuando nos encontramos en Valencia, ',
      after: ' mucho tiempo que no hablábamos.',
      options: ['hacía', 'hace', 'al cabo de'],
      correct: 'hacía',
      tip: 'В рассказе о прошлом («давно уже не говорили») используем «hacía mucho tiempo que…».',
    },
  ],
  translationCards: [
    {
      id: 'es-tr1',
      direction: 'es-ru',
      tag: 'Es la una · madrugada',
      es: 'Es la una menos diez de la madrugada.',
      ru: 'Без десяти час ночи (00:50).',
    },
    {
      id: 'es-tr2',
      direction: 'ru-es',
      tag: 'menos cuarto',
      es: 'Son las ocho menos cuarto de la tarde.',
      ru: 'Сейчас без четверти восемь вечера (19:45).',
    },
    {
      id: 'es-tr3',
      direction: 'es-ru',
      tag: 'pasadas',
      es: 'Son las tres pasadas.',
      ru: 'Четвёртый час (чуть после трёх).',
    },
    {
      id: 'es-tr4',
      direction: 'ru-es',
      tag: 'y pico',
      es: 'Son las tres y pico.',
      ru: 'Сейчас три с небольшим.',
    },
    {
      id: 'es-tr5',
      direction: 'es-ru',
      tag: 'clavadas',
      es: 'Son las nueve clavadas.',
      ru: 'Ровно девять, минута в минуту (09:00).',
    },
    {
      id: 'es-tr6',
      direction: 'ru-es',
      tag: 'en punto · mediodía',
      es: 'Son las doce en punto (es mediodía).',
      ru: 'Сейчас ровно полдень (12:00).',
    },
    {
      id: 'es-tr7',
      direction: 'es-ru',
      tag: 'Es la una · menos cuarto',
      es: 'Es la una menos cuarto de la tarde.',
      ru: 'Без четверти час дня (12:45).',
    },
    {
      id: 'es-tr8',
      direction: 'ru-es',
      tag: 'medianoche',
      es: 'Es medianoche (son las doce de la noche).',
      ru: 'Сейчас полночь (00:00).',
    },
  ],
  timelinePairItems: [
    {
      id: 'es-tp1',
      timeEarlier: '19:30',
      timeLater: '20:00',
      ruContext: 'В 20:00 я пришла домой, а в 19:30 ужин уже приготовили.',
      sentenceBefore: 'A las ocho, cuando ',
      firstOptions: ['llegué', 'había llegado'],
      firstCorrect: 'llegué',
      sentenceMiddle: ' a casa, ya ',
      secondOptions: ['prepararon', 'habían preparado'],
      secondCorrect: 'habían preparado',
      sentenceAfter: ' la cena.',
      tip: '20:00 — Indefinido (llegué); 19:30 (раньше) — Pluscuamperfecto (habían preparado).',
    },
    {
      id: 'es-tp2',
      timeEarlier: '07:40',
      timeLater: '07:50',
      ruContext: 'В 7:50 мы прибежали на перрон, а в 7:40 поезд уже ушёл.',
      sentenceBefore: 'Cuando ',
      firstOptions: ['llegamos', 'habíamos llegado'],
      firstCorrect: 'llegamos',
      sentenceMiddle: ' a las ocho menos diez, el tren ya ',
      secondOptions: ['salió', 'había salido'],
      secondCorrect: 'había salido',
      sentenceAfter: '.',
      tip: 'Поезд ушёл на 10 минут раньше → había salido.',
    },
    {
      id: 'es-tp3',
      timeEarlier: '21:15',
      timeLater: '21:45',
      ruContext: 'В 21:45 Лусия открыла сумку и поняла, что в 21:15 забыла ключи.',
      sentenceBefore: 'A las diez menos cuarto ',
      firstOptions: ['vio', 'había visto'],
      firstCorrect: 'vio',
      sentenceMiddle: ' que ',
      secondOptions: ['olvidó', 'había olvidado'],
      secondCorrect: 'había olvidado',
      sentenceAfter: ' las llaves en la oficina.',
      tip: 'Сначала забыла (había olvidado), потом обнаружила (vio).',
    },
    {
      id: 'es-tp4',
      timeEarlier: '12:45',
      timeLater: '13:00',
      ruContext: 'К часу дня Марта уже написала письмо, а в 13:00 позвонила шефу.',
      sentenceBefore: 'Para la una ya ',
      firstOptions: ['escribió', 'había escrito'],
      firstCorrect: 'había escrito',
      sentenceMiddle: ' el correo y enseguida ',
      secondOptions: ['llamó', 'había llamado'],
      secondCorrect: 'llamó',
      sentenceAfter: ' a su jefe.',
      tip: 'С «para la una» — действие до часа (había escrito, нерегулярное причастие!).',
    },
    {
      id: 'es-tp5',
      timeEarlier: 'до 20:00',
      timeLater: '20:00 (сегодня)',
      ruContext: 'Сегодня к 20:00 я уже закончу отчёт, а потом сразу отправлю его.',
      sentenceBefore: 'Hoy para las ocho ya ',
      firstOptions: ['habré terminado', 'había terminado'],
      firstCorrect: 'habré terminado',
      sentenceMiddle: ' el informe y luego te lo ',
      secondOptions: ['enviaré', 'envié'],
      secondCorrect: 'enviaré',
      sentenceAfter: '.',
      tip: 'Контекст будущего («сегодня к восьми»): завершённость к дедлайну → Futuro Compuesto (habré terminado), далее Futuro Simple (enviaré).',
    },
    {
      id: 'es-tp6',
      timeEarlier: '19:45',
      timeLater: '20:00 (завтра)',
      ruContext: 'Завтра к 19:45 мы уже накроем на стол, и ровно в 20:00 начнётся ужин.',
      sentenceBefore: 'Mañana para las ocho menos cuarto ya ',
      firstOptions: ['habremos puesto', 'habíamos puesto'],
      firstCorrect: 'habremos puesto',
      sentenceMiddle: ' la mesa, y a las ocho en punto ',
      secondOptions: ['empezará', 'empezó'],
      secondCorrect: 'empezará',
      sentenceAfter: ' la cena.',
      tip: 'Будущий дедлайн «Mañana para las ocho menos cuarto» → Futuro Compuesto (habremos puesto) + Futuro Simple (empezará).',
    },
  ],
  storySegments: [
    { type: 'text', content: 'Ayer salí corriendo de casa ' },
    {
      type: 'blank',
      id: 'b1',
      options: ['a las siete menos veinte', 'para las siete menos veinte', 'en las siete menos veinte'],
      correct: 'a las siete menos veinte',
      tip: 'Точное время выхода — предлог «a».',
    },
    { type: 'text', content: ' (06:40). Creía que llegaría a tiempo, pero cuando entré en la estación ' },
    {
      type: 'blank',
      id: 'b2',
      options: ['al cabo de veinte minutos', 'dentro de veinte minutos', 'hace veinte minutos'],
      correct: 'al cabo de veinte minutos',
      tip: '«Спустя 20 минут» в рассказе о прошлом = al cabo de (не dentro de!).',
    },
    { type: 'text', content: ', el tren de Madrid ya ' },
    {
      type: 'blank',
      id: 'b3',
      options: ['había salido', 'salió', 'ha salido'],
      correct: 'había salido',
      tip: 'Поезд ушёл ещё ДО того, как я зашла на вокзал → Pluscuamperfecto.',
    },
    { type: 'text', content: '. ¡Qué desastre! Además, ' },
    {
      type: 'blank',
      id: 'b4',
      options: ['para las ocho menos cuarto', 'dentro de las ocho menos cuarto', 'desde las ocho menos cuarto'],
      correct: 'para las ocho menos cuarto',
      tip: '«К без четверти восемь» (07:45) — предлог «para».',
    },
    { type: 'text', content: ' la taquilla también ' },
    {
      type: 'blank',
      id: 'b5',
      options: ['había cerrado', 'cerraba', 'había cerrido'],
      correct: 'había cerrado',
      tip: 'К этому времени касса уже закрылась: había + cerrado.',
    },
    { type: 'text', content: ' y me di cuenta de que me ' },
    {
      type: 'blank',
      id: 'b6',
      options: ['había dejado', 'dejé', 'había dejido'],
      correct: 'había dejado',
      tip: 'Оставила билет дома раньше → me había dejado.',
    },
    { type: 'text', content: ' el billete en la mesa de la cocina.' },
  ],
  matchPairs: [
    { id: 'm1', left: '12:45 (Испания)', right: 'Es la una menos cuarto' },
    { id: 'm2', left: 'Через 15 минут (от сейчас)', right: 'Dentro de un cuarto de hora' },
    { id: 'm3', left: 'За полчаса (сделала дело)', right: 'Terminé el informe en media hora' },
    { id: 'm4', left: 'На полчаса раньше', right: 'Media hora antes' },
    { id: 'm5', left: 'Скоро, через некоторое время', right: 'Dentro de poco / dentro de un rato' },
    { id: 'm6', left: 'До шести осталось 5 минут', right: 'Faltan cinco minutos para las seis' },
  ],
  matchSuccessNote: 'Отлично! Все 6 пар для испанского варианта собраны без единой путаницы.',
  sentenceBuildItems: [
    {
      id: 'sb1',
      ruPrompt: 'В восемь, когда я пришла домой, ужин уже приготовили.',
      clockHint: '20:00',
      tiles: ['ya habían preparado', 'A las ocho,', 'la cena.', 'cuando llegué a casa,'],
      correctOrder: ['A las ocho,', 'cuando llegué a casa,', 'ya habían preparado', 'la cena.'],
    },
    {
      id: 'sb2',
      ruPrompt: 'К без четверти семь самолёт уже взлетел.',
      clockHint: '06:45',
      tiles: ['ya había despegado.', 'Para las siete', 'el avión', 'menos cuarto,'],
      correctOrder: ['Para las siete', 'menos cuarto,', 'el avión', 'ya había despegado.'],
    },
    {
      id: 'sb3',
      ruPrompt: 'Спустя полчаса она поняла, что забыла сказать правду.',
      clockHint: '+30 мин (в прошлом)',
      tiles: ['Al cabo de', 'que no había dicho', 'media hora', 'se dio cuenta de', 'la verdad.'],
      correctOrder: ['Al cabo de', 'media hora', 'se dio cuenta de', 'que no había dicho', 'la verdad.'],
    },
    {
      id: 'sb4',
      ruPrompt: 'В без десяти час ночи они уже написали все письма.',
      clockHint: '00:50',
      tiles: ['de la madrugada', 'A la una menos diez', 'todos los correos.', 'ya habían escrito'],
      correctOrder: ['A la una menos diez', 'de la madrugada', 'ya habían escrito', 'todos los correos.'],
    },
    {
      id: 'sb5',
      ruPrompt: 'Завтра к без четверти восемь я уже приготовлю ужин.',
      clockHint: '19:45 · будущее',
      tiles: ['ya habré hecho', 'Mañana para las ocho', 'la cena.', 'menos cuarto'],
      correctOrder: ['Mañana para las ocho', 'menos cuarto', 'ya habré hecho', 'la cena.'],
    },
  ],
  audioChallenges: [
    {
      id: 'au1',
      title: 'Трек 1 · Автобус в Мадриде',
      audioScript: 'Cuando miré el reloj eran las cuatro menos veinticinco, y el autobús ya había pasado hacía diez minutos.',
      ruTranslation: 'Когда я посмотрел(а) на часы, было 15:35, а автобус ушёл уже 10 минут назад (в 15:25).',
      question: 'Во сколько посмотрели на часы и во сколько ушёл автобус?',
      options: [
        'На часах 15:35 · автобус ушёл в 15:25',
        'На часах 16:25 · автобус ушёл в 16:15',
        'На часах 15:25 · автобус ушёл в 15:15',
        'На часах 15:35 · автобус придёт в 15:45',
      ],
      correctIndex: 0,
      dictationPrompt: 'Напиши или проговори ключевую фразу времени: «eran las cuatro ___»',
      dictationAnswer: 'menos veinticinco',
      acceptedAnswers: ['menos veinticinco', 'las cuatro menos veinticinco', 'eran las cuatro menos veinticinco'],
      note: '«Las cuatro menos veinticinco» = 3:35; «hacía diez minutos» сдвигает событие на 10 мин назад → 3:25.',
    },
    {
      id: 'au2',
      title: 'Трек 2 · Ужин в восемь',
      audioScript: 'Para las ocho en punto, cuando volví del trabajo, mi hermano ya había puesto la mesa y había hecho la cena.',
      ruTranslation: 'К ровно восьми, когда я вернулась с работы, брат уже накрыл на стол и приготовил ужин.',
      question: 'Что точно произошло РАНЬШЕ 20:00?',
      options: [
        'Я вернулась с работы',
        'Брат накрыл на стол и приготовил ужин',
        'Мы вместе поужинали в 20:00',
        'Брат начал готовить только после 20:00',
      ],
      correctIndex: 1,
      dictationPrompt: 'Какое нерегулярное причастие прозвучало от глагола poner?',
      dictationAnswer: 'puesto',
      acceptedAnswers: ['puesto', 'habia puesto', 'había puesto', 'ya había puesto', 'ya habia puesto'],
      note: 'poner → puesto, hacer → hecho. «Para las ocho» фиксирует момент, к которому действия уже завершились.',
    },
    {
      id: 'au3',
      title: 'Трек 3 · Ночной рейс',
      audioScript: 'El vuelo salía a la una menos cuarto de la madrugada, pero al cabo de media hora nos avisaron de que se había retrasado.',
      ruTranslation: 'Рейс должен был вылететь в 00:45 ночи, но спустя полчаса нам сообщили, что его задержали.',
      question: 'Во сколько был рейс и когда объявили о задержке?',
      options: [
        'Рейс в 01:15 · объявили в 01:45',
        'Рейс в 00:45 · объявили в 01:15',
        'Рейс в 00:15 · объявили в 00:45',
        'Рейс в 12:45 дня · объявили через полчаса',
      ],
      correctIndex: 1,
      dictationPrompt: 'Как прозвучало «спустя полчаса» (в прошлом)?',
      dictationAnswer: 'al cabo de media hora',
      acceptedAnswers: ['al cabo de media hora', 'al cabo de 30 minutos'],
      note: '«A la una menos cuarto de la madrugada» = 00:45. «Al cabo de media hora» = 30 минут спустя → 01:15.',
    },
    {
      id: 'au4',
      title: 'Трек 4 · Встреча на площади',
      audioScript: 'Quedamos sobre las nueve y pico, pero a eso de las nueve menos diez Marta ya había llegado y había pedido dos cafés.',
      ruTranslation: 'Мы договорились около девяти с небольшим, но уже где-то в 8:50 Марта пришла и заказала два кофе.',
      question: 'В чём контраст в этой фразе?',
      options: [
        'Договорились после 9:00, а Марта пришла в 8:50',
        'Договорились в 8:50, а Марта пришла после 9:00',
        'Договорились ровно в 9:00, а Марта опоздала на 10 минут',
        'Марта заказала кофе через 10 минут после встречи',
      ],
      correctIndex: 0,
      dictationPrompt: 'Какое выражение означало «где-то в районе 8:50»?',
      dictationAnswer: 'a eso de las nueve menos diez',
      acceptedAnswers: ['a eso de las nueve menos diez', 'a eso de', 'las nueve menos diez'],
      note: '«Las nueve y pico» = чуть после 9:00. «A eso de las nueve menos diez» = около 8:50.',
    },
    {
      id: 'au5',
      title: 'Трек 5 · Пекарня перед сиестой',
      audioScript: 'Son las dos menos cuarto y todavía no he comprado el pan; ayer para esta hora ya habían vendido todas las barras.',
      ruTranslation: 'Сейчас без четверти два (13:45), а я ещё не купила хлеб; вчера к этому времени уже раскупили все багеты.',
      question: 'Который сейчас час и что случилось вчера к этому времени?',
      options: [
        'Сейчас 14:15 · вчера хлеб ещё оставался',
        'Сейчас 13:45 · вчера багеты уже раскупили',
        'Сейчас 13:15 · вчера пекарня открылась в это время',
        'Сейчас 14:45 · вчера хлеб продавали до двух',
      ],
      correctIndex: 1,
      dictationPrompt: 'Как прозвучало «сейчас без четверти два» по-испански?',
      dictationAnswer: 'son las dos menos cuarto',
      acceptedAnswers: ['son las dos menos cuarto', 'las dos menos cuarto', 'dos menos cuarto'],
      note: 'В Испании 13:45 — «Son las dos menos cuarto».',
    },
  ],
  finalQuiz: [
    {
      id: 'es-q1',
      multiSelect: true,
      clock: { hour24: 13, minute: 45 },
      prompt: 'Как МОЖНО правильно назвать 13:45 в Испании?',
      subPrompt: 'Осторожно с ловушками «menos 45» и числом глагола. Выбери ВСЕ верные варианты.',
      options: [
        'Son las dos menos cuarto de la tarde.',
        'Es la una y cuarenta y cinco de la tarde.',
        'Son las dos menos cuarenta y cinco de la tarde.',
        'Son las dos menos quince de la tarde.',
        'Son la una y cuarenta y cinco de la tarde.',
      ],
      correctIndices: [0, 1],
      explanation:
        'В Испании 13:45 — «Son las dos menos cuarto» или «Es la una y cuarenta y cinco». «Menos cuarenta y cinco» — грубая ловушка, «menos quince» вместо «menos cuarto» не нормативно, а с «la una» нужен глагол Es.',
    },
    {
      id: 'es-q2',
      clock: { hour24: 0, minute: 50 },
      prompt: 'На часах 00:50. Какой единственный вариант грамматически БЕЗУПРЕЧЕН?',
      options: [
        'Son la una menos diez de la madrugada.',
        'Es la una menos diez de la madrugada.',
        'Son las doce menos diez de la madrugada.',
        'Es la una menos cincuenta de la noche.',
      ],
      correctIndices: [1],
      explanation: 'Для 00:50 до часа ночи остаётся 10 минут → единственное число «Es la una menos diez» + «de la madrugada».',
    },
    {
      id: 'es-q3',
      multiSelect: true,
      clock: { hour24: 9, minute: 15 },
      prompt: 'Выбери ВСЕ корректные способы назвать 09:15 (не попадись на минус 45!).',
      subPrompt: 'Несколько верных вариантов.',
      options: [
        'Son las nueve y cuarto de la mañana.',
        'Son las diez menos cuarenta y cinco de la mañana.',
        'Son las nueve y quince de la mañana.',
        'Son las diez menos cuarto de la mañana.',
        'Es las nueve y cuarto de la mañana.',
      ],
      correctIndices: [0, 2],
      explanation: 'Отсчёт назад через «menos» начинается только после 35 минут! «Menos cuarenta y cinco» так не говорят, а «las diez menos cuarto» = 09:45.',
    },
    {
      id: 'es-q4',
      clock: { hour24: 19, minute: 35 },
      prompt: 'Как в Испании назовут время 19:35?',
      options: [
        'Son las siete menos veinticinco de la tarde.',
        'Son las ocho menos veinticinco de la tarde.',
        'Son las ocho y veinticinco de la tarde.',
        'Son las siete menos treinta y cinco de la tarde.',
      ],
      correctIndices: [1],
      explanation: '19:35 = без двадцати пяти восемь → «Son las ocho menos veinticinco». Частая ловушка — назвать текущий час (siete) вместо следующего (ocho).',
    },
    {
      id: 'es-q5',
      prompt: '«Мы пришли в кафе в 18:00, а через 15 минут свет уже погас». Выбери верный перевод «через 15 минут» в рассказе о прошлом:',
      options: [
        'dentro de quince minutos',
        'al cabo de un cuarto de hora',
        'hace un cuarto de hora',
        'para quince minutos',
      ],
      correctIndices: [1],
      explanation: '«Dentro de» работает только от настоящего момента! В повествовании о прошлом «через / спустя» = «al cabo de» или «... después».',
    },
    {
      id: 'es-q6',
      prompt: '«К без десяти восемь ужин уже приготовили». Какая фраза точна по предлогу и глаголу?',
      options: [
        'Para las ocho menos diez ya habían hecho la cena.',
        'A las ocho menos diez ya han hecho la cena.',
        'Para las siete menos diez ya habían hacido la cena.',
        'Sobre las ocho y diez ya hubo hecho la cena.',
      ],
      correctIndices: [0],
      explanation: '«К 7:50» = «Para las ocho menos diez», а предшествующее действие — Pluscuamperfecto с нерегулярным причастием «hecho».',
    },
    {
      id: 'es-q7',
      prompt: '«Para la una y media de la madrugada, Sofía ya ___ a casa y ___ la ventana».',
      options: [
        'había volvido · había abrido',
        'había vuelto · había abierto',
        'ha vuelto · ha abierto',
        'volvió · abría',
      ],
      correctIndices: [1],
      explanation: 'Два нерегулярных причастия: volver → vuelto, abrir → abierto. Предлог «para» в прошлом требует Pluscuamperfecto.',
    },
    {
      id: 'es-q8',
      prompt: 'Как естественно сказать в Испании «в первом часу дня» / «в двенадцать с небольшим» (12:12)?',
      options: [
        'A la una pasada del mediodía.',
        'A las doce pasadas del mediodía.',
        'A las doce menos doce del mediodía.',
        'Para la una menos cuarenta y ocho.',
      ],
      correctIndices: [1],
      explanation: 'Русское «в первом часу» (12:12) = «a las doce pasadas» или «a las doce y pico». Не путай с «a la una pasada» (13:12)!',
    },
    {
      id: 'es-q9',
      clock: { hour24: 20, minute: 35 },
      prompt: 'В 21:05 Диего понял, что потерял очки полчаса назад. На часах — момент потери. Как сказать это целиком?',
      options: [
        'A las nueve y cinco vio que había perdido las gafas a las nueve menos veinticinco.',
        'A las nueve y cinco vio que perdió las gafas dentro de media hora.',
        'A las nueve menos cinco vio que había perdido las gafas a las ocho y media.',
        'A las nueve y cinco había visto que perdió las gafas hace media hora.',
      ],
      correctIndices: [0],
      explanation: '21:05 = «a las nueve y cinco»; полчаса раньше = 20:35 («a las nueve menos veinticinco»), и потеря произошла ДО осознания → «había perdido».',
    },
    {
      id: 'es-q10',
      prompt: '«Когда я пришла домой в восемь, он уже поужинал и ушёл». Выбери безупречную цепочку времён:',
      options: [
        'Cuando había llegado a casa a las ocho, ya cenó y se fue.',
        'Cuando llegué a casa a las ocho, ya había cenado y se había ido.',
        'Cuando llegaba a casa para las ocho, ya ha cenado y se fue.',
        'Cuando llegué a casa a las ocho, ya cenaba y se fue antes.',
      ],
      correctIndices: [1],
      explanation: 'Момент прихода в 20:00 — Indefinido (llegué), а оба действия, завершившиеся ДО восьми часов, — Pluscuamperfecto (había cenado, se había ido).',
    },
    {
      id: 'es-q11',
      prompt: '«Завтра к без четверти девять мы уже вернёмся домой». Выбери верный вариант будущего дедлайна:',
      options: [
        'Mañana para las nueve menos cuarto ya habremos vuelto a casa.',
        'Mañana para las nueve menos cuarto ya habíamos vuelto a casa.',
        'Mañana para las nueve menos cuarto ya habremos volvido a casa.',
        'Mañana a las ocho menos cuarto ya volveremos a casa.',
      ],
      correctIndices: [0],
      explanation: 'Будущий дедлайн «Mañana para las nueve menos cuarto» требует Futuro Compuesto с нерегулярным причастием: habremos vuelto.',
    },
    {
      id: 'es-q12',
      prompt: '«Через двадцать минут поезд отойдёт, а к девяти мы уже будем на месте». Как сказать точно?',
      options: [
        'Al cabo de veinte minutos saldrá el tren y a las nueve ya habremos llegado.',
        'Dentro de veinte minutos saldrá el tren y para las nueve ya estaremos allí.',
        'Dentro de veinte minutos salió el tren y para las nueve ya estábamos allí.',
        'Hace veinte minutos saldrá el tren y sobre las nueve ya habíamos estado allí.',
      ],
      correctIndices: [1],
      explanation: 'Будущее от сейчас — «Dentro de veinte minutos saldrá», а будущий дедлайн «к девяти» — «para las nueve ya estaremos».',
    },
  ],
};

const LATAM_CONTENT: RegionalLessonContent = {
  heroKicker: 'América Latina · B1',
  heroLead: 'Вариант Латинской Америки: falta … para, en, al cabo de и предпрошедшее время.',
  heroCaption: '«Para las siete y cincuenta, ya había anochecido en la plaza.»',
  pluscuamperfectoFormula: 'había / habías / había / habíamos / habían (ustedes)',
  clockMinusLabel: '… para',
  theoryGroups: [
    {
      id: 'dial',
      label: 'Циферблат',
      lead: 'Живая норма Латинской Америки: «para», «faltan» и прямой счёт.',
      rows: [
        {
          es: 'Faltan diez para la una de la madrugada / Son diez para la una.',
          ru: '00:50 (без десяти час ночи)',
          note: 'С числом > 1 глагол «faltan» во множественном числе, даже если дальше «la una»!',
        },
        {
          es: 'Falta un cuarto para las ocho / Son las siete y cuarenta y cinco.',
          ru: '19:45 (без четверти восемь вечера)',
          note: '«Falta un cuarto» — ед. ч.! А «de la noche» часто начинается уже с 19:00.',
        },
        {
          es: 'Son las tres y pico / Son pasadas las tres.',
          ru: 'Три с небольшим / четвёртый час',
          note: 'pico = «клюв», «вершина горы» или «хвостик» сверху. pasadas (от pasar — проходить) = «прошедшие» (la semana pasada — прошлая неделя).',
        },
        {
          es: 'Son las nueve en punto / Son las nueve exactas.',
          ru: 'Ровно девять / девять точно',
          note: 'punto = «точка» (punto de encuentro — точка встречи). exactas = «точные», без единой лишней минуты (в Испании также говорят clavadas — от clavar «вбить гвоздь»).',
        },
        {
          es: 'Es mediodía · Es medianoche.',
          ru: 'Сейчас полдень (12:00) · Сейчас полночь (00:00)',
          note: 'Оба слова без артикля после глагола «es».',
        },
        {
          es: 'Es hora pico / Es hora punta.',
          ru: 'Сейчас час пик.',
          note: 'В ЛатАм чаще говорят «hora pico» (в Испании — «hora punta»): «En hora pico hay mucho tráfico.»',
        },
        {
          es: 'Faltan cinco minutos para las seis. / Quedan cinco minutos.',
          ru: 'До шести осталось 5 минут.',
          note: 'В прошлом: «Faltaban cinco minutos para las seis…»',
        },
      ],
    },
    {
      id: 'prepositions',
      label: 'В · К · Около',
      lead: 'Предлоги времени в латиноамериканском узусе.',
      rows: [
        {
          es: 'A las ocho y cuarto / A quince para las ocho',
          ru: 'В 8:15 / В 7:45 (точное время)',
          note: 'С «quince para las…» предлог «a» звучит естественно и компактно.',
        },
        {
          es: 'Para las siete y cincuenta / Para las ocho',
          ru: 'К 7:50 / К 8:00 (дедлайн в прошлом или будущем)',
          note: 'Прошлое: «Para las ocho ya había cenado.» Будущее: «Para las ocho ya habré terminado / estará listo.»',
        },
        {
          es: 'Como a las nueve / Alrededor de las nueve',
          ru: 'Около девяти (примерно)',
          note: '«Como a las…» — самый частотный живой вариант в ЛатАм.',
        },
        {
          es: 'A eso de la una y media',
          ru: 'Где-то в районе половины второго',
          note: 'Более расплывчато, чем «como a» / «sobre» / «hacia» — больший разброс по времени.',
        },
        {
          es: 'De ocho a diez / Desde las ocho hasta las diez',
          ru: 'С 8 до 10',
          note: 'В «de… a…» артикль обычно опускают.',
        },
        {
          es: 'Al mediodía · A medianoche',
          ru: 'В полдень (12:00) · В полночь (00:00)',
          note: '«Mediodía» мужского рода → a + el = al mediodía; «a medianoche» — обычно без артикля.',
        },
        {
          es: 'Antes de las ocho · Después de las ocho',
          ru: 'До восьми · После восьми',
          note: 'Всегда с «de» + артикль la / las: «Llámame antes de las ocho / después de la una.»',
        },
        {
          es: 'A tiempo · A deshoras',
          ru: 'Вовремя · В неурочный час (не вовремя, слишком поздно)',
          note: '«Llegamos justo a tiempo.» · «No me gusta cenar / llamar a deshoras.»',
        },
      ],
    },
    {
      id: 'relative',
      label: 'Через · За · Скоро',
      lead: 'Отсчёт от сейчас: через сколько, за сколько времени и скоро.',
      rows: [
        {
          es: 'En quince minutos / En un cuarto de hora · En media hora / Dentro de media hora',
          ru: 'Через 15 минут · Через полчаса (от сейчас)',
          note: 'В ЛатАм «en + время» часто заменяет «dentro de» в значении «через». Артикли: «un cuarto de hora» и «una hora» — с артиклем, а «media hora» — без артикля («una media hora» = примерно полчаса).',
        },
        {
          es: 'En quince minutos · En media hora (за сколько времени)',
          ru: 'За 15 минут · За полчаса (первое значение «en»!)',
          note: 'Базовое, первое значение «en + время» — за какое время выполняется действие: «Terminé el reporte en media hora.» (Я закончила отчёт за полчаса.)',
        },
        {
          es: 'Media hora antes · 15 minutos después',
          ru: 'На полчаса раньше (за полчаса до) · На 15 минут позже',
          note: 'Слова «antes / después» стоят ПОСЛЕ отрезка времени и без предлога «de»!',
        },
        {
          es: 'Dentro de poco / Dentro de un rato (en un rato)',
          ru: 'Скоро, через некоторое время',
          note: '«Dentro de poco / dentro de un rato (en un rato) nos vamos.»',
        },
      ],
    },
    {
      id: 'pluscuamperfecto',
      label: 'Pluscuamperfecto',
      lead: 'Действие, завершившееся ДО точки на часах (без vosotros!).',
      rows: [
        {
          es: 'A las ocho, cuando llegué a casa, ya habían preparado la cena.',
          ru: 'В 8:00, когда я пришла домой, ужин уже приготовили.',
          note: '19:30 (habían preparado) → 20:00 (llegué).',
        },
        {
          es: 'Para las seis y cuarenta y cinco, el avión ya había despegado.',
          ru: 'К без четверти семь самолёт уже взлетел.',
          note: 'С предлогом «para» удобнее прямой счёт «las seis y cuarenta y cinco», чтобы не повторять «para».',
        },
        {
          es: 'Cuando miré el reloj, el bus ya había pasado hacía diez minutos.',
          ru: 'Когда я глянула на часы, автобус прошёл 10 минут назад.',
          note: 'В ЛатАм «ustedes habían» заменяет испанское «vosotros habíais».',
        },
        {
          es: 'Para las ocho en punto la cena ya estará lista y habremos puesto la mesa.',
          ru: 'К ровно восьми ужин уже будет готов, и мы уже накроем на стол.',
          note: 'Будущий дедлайн с «para»: Futuro Simple (estará) или Futuro Compuesto (habré / habrás / habrá / habremos / habrán + participio).',
        },
      ],
    },
    {
      id: 'hace',
      label: 'Hace · Hacía · Al cabo de',
      lead: 'Сколько времени прошло назад, в рассказе о прошлом и «спустя…».',
      rows: [
        {
          es: 'Hace media hora · Hace diez minutos',
          ru: 'Полчаса назад · 10 минут назад (от сейчас)',
          note: '«El bus salió hace media hora.» — отсчёт назад от настоящего момента.',
        },
        {
          es: 'Hace poco · Hace un rato · Hace mucho tiempo',
          ru: 'Недавно · Некоторое время назад · Давно',
          note: '«Nos vimos hace poco / hace un rato.» · «Estuve en Bogotá hace mucho tiempo.»',
        },
        {
          es: 'Hace una hora que… / Desde hace una hora',
          ru: 'Уже час как… (действие длится сейчас)',
          note: '«Hace una hora que te espero.» = «Te espero desde hace una hora.»',
        },
        {
          es: 'Hacía media hora que…',
          ru: 'Уже полчаса как… (в прошлом)',
          note: '«Hacía media hora que el bus había salido.» (с Pluscuamperfecto или Imperfecto).',
        },
        {
          es: 'Hacía poco (que…) · Hacía un rato (que…) · Hacía mucho tiempo (que…)',
          ru: 'Незадолго до того · Некоторое время назад · Давно (в прошлом)',
          note: '«Hacía poco que vivía en Lima.» · «No nos veíamos desde hacía mucho tiempo.»',
        },
        {
          es: 'Al cabo de quince minutos · Al cabo de media hora · Al cabo de un rato · Al poco rato',
          ru: 'Спустя 15 минут · Спустя полчаса · Спустя некоторое время · Вскоре (в прошлом)',
          note: 'В рассказе о прошлом вместо «en / dentro de» используем «al cabo de» (а вместо «dentro de poco» — «al poco rato»): «Entramos al cine y, al cabo de quince minutos, se fue la luz.»',
        },
        {
          es: '¿Hace cuánto tiempo que…? · ¿Cuánto tiempo hacía que…?',
          ru: 'Как давно…? (сейчас) · Как давно…? (в прошлом)',
          note: '«¿Hace cuánto tiempo que estudias español?» · «¿Cuánto tiempo hacía que esperabas?»',
        },
      ],
    },
  ],
  clockSayTimeItems: [
    {
      id: 'la-cs1',
      questionEs: '¿Qué hora es?',
      registerLabel: 'нейтрально',
      registerTone: 'neutral',
      displayType: 'analog',
      hour24: 13,
      minute: 45,
      dayPartRu: 'день',
      options: [
        'Falta un cuarto para las dos de la tarde.',
        'Faltan un cuarto para las dos de la tarde.',
        'Faltan cuarenta y cinco para las dos de la tarde.',
        'Son la una y cuarenta y cinco de la tarde.',
      ],
      correctIndex: 0,
      explanation: '13:45 = Falta un cuarto para las dos (с «un cuarto» глагол в ед. числе!).',
    },
    {
      id: 'la-cs2',
      questionEs: 'Disculpa, ¿tienes hora?',
      registerLabel: 'неформально · ты',
      registerTone: 'informal',
      displayType: 'digital',
      hour24: 0,
      minute: 50,
      dayPartRu: 'ночь',
      options: [
        'Falta diez para la una de la madrugada.',
        'Faltan diez para la una de la madrugada.',
        'Faltan diez para las doce de la madrugada.',
        'Es la una y cincuenta de la madrugada.',
      ],
      correctIndex: 1,
      explanation: '00:50 = Faltan diez para la una (десять минут → мн. ч. faltan!).',
    },
    {
      id: 'la-cs3',
      questionEs: 'Disculpe, ¿me podría decir qué hora es?',
      registerLabel: 'формально · Вы',
      registerTone: 'formal',
      displayType: 'analog',
      hour24: 19,
      minute: 35,
      dayPartRu: 'вечер',
      options: [
        'Faltan veinticinco para las siete de la noche.',
        'Falta veinticinco para las ocho de la noche.',
        'Faltan veinticinco para las ocho de la noche.',
        'Faltan treinta y cinco para las ocho de la noche.',
      ],
      correctIndex: 2,
      explanation: '19:35 = Faltan veinticinco para las ocho de la noche.',
    },
    {
      id: 'la-cs4',
      questionEs: 'Oye, ¿qué hora traes?',
      registerLabel: 'разговорно · ты',
      registerTone: 'informal',
      displayType: 'digital',
      hour24: 9,
      minute: 15,
      dayPartRu: 'утро',
      options: [
        'Faltan cuarenta y cinco para las diez de la mañana.',
        'Son las nueve y cuarto de la mañana.',
        'Es las nueve y cuarto de la mañana.',
        'Falta un cuarto para las diez de la mañana.',
      ],
      correctIndex: 1,
      explanation: '09:15 = Son las nueve y cuarto (через para считают только после 35 минут).',
    },
    {
      id: 'la-cs5',
      questionEs: 'Perdón, ¿tiene usted la hora?',
      registerLabel: 'формально · Вы',
      registerTone: 'formal',
      displayType: 'analog',
      hour24: 23,
      minute: 55,
      dayPartRu: 'ночь',
      options: [
        'Faltan cinco para las once de la noche.',
        'Falta cinco para las doce de la noche.',
        'Faltan cinco para las doce de la noche.',
        'Son las doce y cinco de la madrugada.',
      ],
      correctIndex: 2,
      explanation: '23:55 = Faltan cinco para las doce de la noche.',
    },
    {
      id: 'la-cs6',
      questionEs: '¿Me puedes decir qué hora es?',
      registerLabel: 'неформально · ты',
      registerTone: 'informal',
      displayType: 'digital',
      hour24: 12,
      minute: 40,
      dayPartRu: 'день',
      options: [
        'Faltan veinte para la una de la tarde.',
        'Falta veinte para la una de la tarde.',
        'Faltan veinte para las doce del mediodía.',
        'Son las doce y veinte de la tarde.',
      ],
      correctIndex: 0,
      explanation: '12:40 = Faltan veinte para la una de la tarde.',
    },
    {
      id: 'la-cs7',
      questionEs: 'Buenos días, ¿sabe usted qué hora es?',
      registerLabel: 'вежливо · Вы',
      registerTone: 'formal',
      displayType: 'analog',
      hour24: 7,
      minute: 50,
      dayPartRu: 'утро',
      options: [
        'Falta diez para las ocho de la mañana.',
        'Faltan diez para las ocho de la mañana.',
        'Faltan diez para las siete de la mañana.',
        'Son las ocho y diez de la mañana.',
      ],
      correctIndex: 1,
      explanation: '07:50 = Faltan diez para las ocho de la mañana.',
    },
    {
      id: 'la-cs8',
      questionEs: 'Buenas noches, ¿sería tan amable de darme la hora?',
      registerLabel: 'официально · Вы',
      registerTone: 'formal',
      displayType: 'digital',
      hour24: 21,
      minute: 15,
      dayPartRu: 'вечер',
      options: [
        'Faltan cuarenta y cinco para las diez de la noche.',
        'Falta un cuarto para las diez de la noche.',
        'Es las nueve y cuarto de la noche.',
        'Son las nueve y cuarto de la noche.',
      ],
      correctIndex: 3,
      explanation: '21:15 = Son las nueve y cuarto de la noche.',
    },
  ],
  clockChallenges: [
    {
      id: 'la-cc1',
      prompt: 'Поставь время: «Falta un cuarto para la una de la madrugada».',
      audioText: 'Falta un cuarto para la una de la madrugada.',
      targetHour24: 0,
      targetMinute: 45,
      hint: 'Madrugada — после полуночи; до часа остаётся четверть часа (00:45).',
      explanation: '00:45 — Falta un cuarto para la una de la madrugada.',
    },
    {
      id: 'la-cc2',
      prompt: 'Поставь время: «Faltaban veinticinco para las cinco de la tarde».',
      audioText: 'Faltaban veinticinco para las cinco de la tarde.',
      targetHour24: 16,
      targetMinute: 35,
      hint: 'До пяти часов дня (17:00) не хватает 25 минут.',
      explanation: '16:35 — Faltan veinticinco para las cinco de la tarde / Son las cuatro y treinta y cinco.',
    },
    {
      id: 'la-cc3',
      prompt: 'Автобус ушёл в «diez para las ocho», но ты пришла на 20 минут раньше. Во сколько ты пришла?',
      audioText: 'El bus salió a diez para las ocho, pero llegaste veinte minutos antes.',
      targetHour24: 7,
      targetMinute: 30,
      hint: 'Diez para las ocho = 07:50. Отними 20 минут.',
      explanation: '07:50 − 20 мин = 07:30 (a las siete y media de la mañana).',
    },
    {
      id: 'la-cc4',
      prompt: 'В 09:05 ты поняла, что потеряла телефон («el celular») полчаса назад. Во сколько это случилось?',
      audioText: 'A las nueve y cinco te diste cuenta de que habías perdido el celular media hora antes.',
      targetHour24: 8,
      targetMinute: 35,
      hint: '09:05 минус 30 минут.',
      explanation: '08:35 — A veinticinco para las nueve ya habías perdido el celular.',
    },
    {
      id: 'la-cc5',
      prompt: 'Поставь время: «Faltaban cinco minutos para la medianoche».',
      audioText: 'Faltaban cinco minutos para la medianoche.',
      targetHour24: 23,
      targetMinute: 55,
      hint: 'До полуночи (00:00) осталось 5 минут.',
      explanation: '23:55 — Faltan cinco para las doce de la noche.',
    },
  ],
  storyTitle: 'El tren de un cuarto para las ocho',
  prepositionSituations: [
    {
      id: 'la-sit1',
      image: IMAGES.sitCafe,
      imageAlt: 'Две подруги за столиком в уличном кафе',
      timeBadge: '08:15',
      contextLabel: 'Точное время · подруге',
      situationRu: 'Ты хочешь встретиться с подругой в 8:15. Предложи ей увидеться в это время.',
      grammarTag: 'a las …',
      answerEs: '¿Nos vemos a las ocho y cuarto?',
      altAnswerEs: '¿Nos juntamos a las ocho y cuarto?',
    },
    {
      id: 'la-sit2',
      image: IMAGES.sitGym,
      imageAlt: 'Девушка приветствует тренера в зале',
      timeBadge: '~19:00',
      contextLabel: 'Приблизительно · тренеру',
      situationRu: 'Ты идёшь на тренировку около семи вечера. Предупреди тренера.',
      grammarTag: 'como a las … / alrededor de …',
      answerEs: 'Llego como a las siete.',
      altAnswerEs: 'Llegaré alrededor de las siete de la noche.',
    },
    {
      id: 'la-sit3',
      image: IMAGES.sitDeadline,
      imageAlt: 'Ноутбук, блокнот и часы на рабочем столе',
      timeBadge: 'к 17:50 · будущее',
      contextLabel: 'Дедлайн в будущем · коллеге',
      situationRu: 'Коллега ждёт отчёт к 17:50. Скажи, что к этому времени уже отправишь его.',
      grammarTag: 'para las … (будущее)',
      answerEs: 'Para las cinco y cincuenta ya habré enviado el reporte.',
      altAnswerEs: 'Lo tendré listo para las cinco y cincuenta.',
    },
    {
      id: 'la-sit4',
      image: IMAGES.sitTerrace,
      imageAlt: 'Солнечная терраса с цветами и открытой дверью',
      timeBadge: '~13:30',
      contextLabel: 'Разговорное «в районе» · друзьям',
      situationRu: 'Друзья спрашивают, когда ты зайдёшь. Ответь: где-то в районе половины второго.',
      grammarTag: 'a eso de …',
      answerEs: 'Paso a eso de la una y media.',
      altAnswerEs: 'Llego a eso de la una y media.',
    },
    {
      id: 'la-sit5',
      image: IMAGES.sitShop,
      imageAlt: 'Уютная витрина книжной пекарни с полосатым тентом',
      timeBadge: '09:00 – 18:00',
      contextLabel: 'График работы · клиенту',
      situationRu: 'Клиент спрашивает часы работы. Скажи: мы открыты с девяти до шести.',
      grammarTag: 'de … a … / desde las … hasta las …',
      answerEs: 'Abrimos de nueve a seis.',
      altAnswerEs: 'Atendemos desde las nueve hasta las seis.',
    },
    {
      id: 'la-sit6',
      image: IMAGES.dinner,
      imageAlt: 'Накрытый стол с готовым ужином',
      timeBadge: 'к 20:00 · вчера',
      contextLabel: 'Дедлайн в прошлом · рассказ',
      situationRu: 'Расскажи про вчера: к восьми вечера мы уже приготовили ужин.',
      grammarTag: 'para las … (прошлое)',
      answerEs: 'Para las ocho ya habíamos hecho la cena.',
      altAnswerEs: 'Para las ocho la cena ya estaba lista.',
    },
    {
      id: 'la-sit7',
      image: IMAGES.train,
      imageAlt: 'Вечерний вокзал и поезд перед отправлением',
      timeBadge: '20:00 · 00:00',
      contextLabel: 'Ужин и ночной поезд · другу',
      situationRu:
        'Вы договорились с другом поужинать в 20:00, но твой поезд уходит в 00:00. Предупреди его об этом.',
      grammarTag: 'a las … · a medianoche',
      answerEs: 'Cenamos a las ocho de la noche, pero mi tren sale a medianoche.',
      altAnswerEs: 'Nos vemos para cenar a las ocho, aunque el tren sale a medianoche.',
    },
  ],
  openingHoursCards: [
    {
      id: 'la-oh1',
      image: IMAGES.placeTienda,
      imageAlt: 'Вход в небольшой магазин одежды и керамики',
      placeEs: 'La tienda',
      hoursDigits: '11:00 – 22:00',
      answerDeA: 'La tienda abre de once a diez de la noche.',
      answerDesdeHasta: 'Está abierta desde las once hasta las diez de la noche.',
    },
    {
      id: 'la-oh2',
      image: IMAGES.placeFloreria,
      imageAlt: 'Вход в цветочный магазин с букетами',
      placeEs: 'La florería',
      hoursDigits: '09:30 – 19:00',
      answerDeA: 'La florería abre de nueve y media a siete.',
      answerDesdeHasta: 'Está abierta desde las nueve y media hasta las siete de la noche.',
    },
    {
      id: 'la-oh3',
      image: IMAGES.placeFarmacia,
      imageAlt: 'Вход в аптеку с зелёным крестом',
      placeEs: 'La farmacia',
      hoursDigits: '08:00 – 21:30',
      answerDeA: 'La farmacia abre de ocho a nueve y media.',
      answerDesdeHasta: 'Está abierta desde las ocho hasta las nueve y media de la noche.',
    },
    {
      id: 'la-oh4',
      image: IMAGES.placeGimnasio,
      imageAlt: 'Стеклянные двери фитнес-зала',
      placeEs: 'El gimnasio',
      hoursDigits: '06:45 – 23:00',
      answerDeA: 'El gimnasio abre de seis y cuarenta y cinco a once.',
      answerDesdeHasta: 'Está abierto desde las seis y cuarenta y cinco hasta las once de la noche.',
    },
    {
      id: 'la-oh5',
      image: IMAGES.sitShop,
      imageAlt: 'Вход в районную пекарню',
      placeEs: 'La panadería',
      hoursDigits: '07:15 – 14:30',
      answerDeA: 'La panadería abre de siete y cuarto a dos y media.',
      answerDesdeHasta: 'Está abierta desde las siete y cuarto hasta las dos y media de la tarde.',
    },
    {
      id: 'la-oh6',
      image: IMAGES.placeMuseo,
      imageAlt: 'Вход в художественный музей с колоннами',
      placeEs: 'El museo',
      hoursDigits: '10:00 – 18:45',
      answerDeA: 'El museo abre de diez a seis y cuarenta y cinco.',
      answerDesdeHasta: 'Está abierto desde las diez hasta las seis y cuarenta y cinco de la tarde.',
    },
  ],
  prepositionDrills: [
    {
      id: 'la-pr1',
      ruCue: 'К 7:50 (дедлайн в прошлом)',
      before: '',
      after: ' las siete y cincuenta, todos ya habían cenado.',
      options: ['Para', 'A', 'Desde'],
      correct: 'Para',
      tip: '«К такому-то часу» (дедлайн с Pluscuamperfecto) — «Para» + прямой счёт.',
    },
    {
      id: 'la-pr2',
      ruCue: 'Около девяти (самый частый разговорный вариант ЛатАм)',
      before: 'Nos vemos ',
      after: ' las nueve en el café.',
      options: ['como a', 'para', 'en'],
      correct: 'como a',
      tip: 'В Латинской Америке «как раз около / примерно в» чаще всего звучит как «como a las…».',
    },
    {
      id: 'la-pr3',
      ruCue: 'Где-то в районе половины второго',
      before: 'Llegaron ',
      after: ' la una y media de la tarde.',
      options: ['a eso de', 'desde', 'en'],
      correct: 'a eso de',
      tip: '«Где-то в районе» — «a eso de + артикль + час».',
    },
    {
      id: 'la-pr4',
      ruCue: 'Ровно в 08:15',
      before: 'La junta empezó ',
      after: ' las ocho y cuarto en punto.',
      options: ['a', 'para', 'como a'],
      correct: 'a',
      tip: 'Точное время начала — всегда предлог «a».',
    },
    {
      id: 'la-pr5',
      ruCue: 'С девяти до шести (без артиклей)',
      before: 'La tienda abre ',
      after: ' nueve a seis.',
      options: ['de', 'desde', 'para'],
      correct: 'de',
      tip: 'В «de … a …» артикли опускаются, а в «desde las … hasta las …» — обязательны.',
    },
    {
      id: 'la-pr6',
      ruCue: 'К восьми вечера (дедлайн в будущем)',
      before: 'No te preocupes, ',
      after: ' las ocho ya habré terminado el reporte.',
      options: ['para', 'a', 'desde'],
      correct: 'para',
      tip: 'Дедлайн в будущем («к восьми уже закончу») — предлог «para» + Futuro / Futuro Compuesto.',
    },
    {
      id: 'la-pr7',
      ruCue: 'В полночь (00:00)',
      before: 'El vuelo nocturno sale ',
      after: ' medianoche.',
      options: ['a', 'al', 'en'],
      correct: 'a',
      tip: '«В полночь» — «a medianoche» (без артикля, в отличие от «al mediodía»).',
    },
    {
      id: 'la-pr8',
      ruCue: 'В полдень (12:00)',
      before: 'Almorzamos juntos ',
      after: ' mediodía.',
      options: ['al', 'a la', 'en'],
      correct: 'al',
      tip: '«Mediodía» — мужского рода (el mediodía), поэтому a + el = «al mediodía».',
    },
    {
      id: 'la-pr9',
      ruCue: 'До восьми вечера',
      before: 'Llámame ',
      after: ' las ocho, luego estaré en clase.',
      options: ['antes de', 'antes', 'para'],
      correct: 'antes de',
      tip: '«До восьми» — всегда «antes de + la / las» (предлог «de» обязателен!).',
    },
    {
      id: 'la-pr10',
      ruCue: 'После восьми',
      before: 'No suelo tomar café ',
      after: ' las ocho de la noche.',
      options: ['después de', 'después', 'desde'],
      correct: 'después de',
      tip: '«После восьми» — всегда «después de + la / las».',
    },
    {
      id: 'la-pr11',
      ruCue: 'Вовремя (без опоздания)',
      before: 'Por suerte llegamos ',
      after: ' para tomar el bus.',
      options: ['a tiempo', 'en tiempo', 'a deshoras'],
      correct: 'a tiempo',
      tip: '«Вовремя» (успеть к началу) — «a tiempo».',
    },
    {
      id: 'la-pr12',
      ruCue: 'В неурочный час (не вовремя)',
      before: 'Con tanto trabajo siempre termino almorzando ',
      after: '.',
      options: ['a deshoras', 'en deshoras', 'a tiempo'],
      correct: 'a deshoras',
      tip: '«В неурочный час» — устойчивое выражение «a deshoras» (с предлогом «a» и во мн. ч.).',
    },
  ],
  prepositionFixItems: [
    {
      id: 'la-pf1',
      wrongSentence: 'La película empieza en las ocho y media.',
      wrongPart: 'en las ocho',
      ruMeaning: 'Фильм начинается в 20:30.',
      options: ['a las ocho', 'de las ocho', 'para las ocho'],
      correct: 'a las ocho',
      fixedSentence: 'La película empieza a las ocho y media.',
      tip: 'Точное время начала — всегда «a», не «en».',
    },
    {
      id: 'la-pf2',
      wrongSentence: 'Trabajo desde nueve hasta cinco.',
      wrongPart: 'desde nueve hasta cinco',
      ruMeaning: 'Я работаю с девяти до пяти.',
      options: ['desde las nueve hasta las cinco', 'de las nueve a cinco', 'desde nueve a las cinco'],
      correct: 'desde las nueve hasta las cinco',
      fixedSentence: 'Trabajo desde las nueve hasta las cinco.',
      tip: 'С «desde … hasta …» артикли las обязательны.',
    },
    {
      id: 'la-pf3',
      wrongSentence: 'Nos vemos como las nueve en el café.',
      wrongPart: 'como las nueve',
      ruMeaning: 'Увидимся около девяти в кафе.',
      options: ['como a las nueve', 'como en las nueve', 'a como las nueve'],
      correct: 'como a las nueve',
      fixedSentence: 'Nos vemos como a las nueve en el café.',
      tip: 'В разговорном латиноамериканском обязательно «como a las…» (предлог «a» не теряется!).',
    },
    {
      id: 'la-pf4',
      wrongSentence: 'Para un cuarto para las ocho ya había cerrado.',
      wrongPart: 'Para un cuarto para las ocho',
      ruMeaning: 'К 7:45 уже закрылось.',
      options: ['Para las siete y cuarenta y cinco', 'En un cuarto para las ocho', 'Desde las siete y cuarenta y cinco'],
      correct: 'Para las siete y cuarenta y cinco',
      fixedSentence: 'Para las siete y cuarenta y cinco ya había cerrado.',
      tip: 'Чтобы не сталкивать два «para» подряд, берём прямой счёт: «Para las siete y cuarenta y cinco».',
    },
    {
      id: 'la-pf5',
      wrongSentence: 'En las ocho de la noche la cena ya estará lista.',
      wrongPart: 'En las ocho',
      ruMeaning: 'К восьми вечера ужин уже будет готов (будущее).',
      options: ['Para las ocho', 'Desde las ocho', 'Como ocho'],
      correct: 'Para las ocho',
      fixedSentence: 'Para las ocho de la noche la cena ya estará lista.',
      tip: 'Будущий дедлайн «к восьми» — «Para las ocho», никогда не «en las ocho».',
    },
    {
      id: 'la-pf6',
      wrongSentence: 'Nos vemos a la mediodía para almorzar.',
      wrongPart: 'a la mediodía',
      ruMeaning: 'Мы встречаемся в полдень пообедать.',
      options: ['al mediodía', 'en el mediodía', 'como la mediodía'],
      correct: 'al mediodía',
      fixedSentence: 'Nos vemos al mediodía para almorzar.',
      tip: '«Mediodía» — мужского рода (el mediodía), поэтому a + el = «al mediodía».',
    },
    {
      id: 'la-pf7',
      wrongSentence: 'Tienes que enviar el correo antes las ocho.',
      wrongPart: 'antes las ocho',
      ruMeaning: 'Тебе нужно отправить письмо до восьми.',
      options: ['antes de las ocho', 'antes a las ocho', 'antes en las ocho'],
      correct: 'antes de las ocho',
      fixedSentence: 'Tienes que enviar el correo antes de las ocho.',
      tip: 'После «antes» перед часом обязательно ставится «de»: «antes de las ocho».',
    },
    {
      id: 'la-pf8',
      wrongSentence: 'Cenamos siempre después las ocho.',
      wrongPart: 'después las ocho',
      ruMeaning: 'Мы всегда ужинаем после восьми.',
      options: ['después de las ocho', 'después a las ocho', 'después ocho'],
      correct: 'después de las ocho',
      fixedSentence: 'Cenamos siempre después de las ocho.',
      tip: 'После «después» нужен предлог «de» и артикль: «después de las ocho».',
    },
    {
      id: 'la-pf9',
      wrongSentence: 'Corrimos mucho y llegamos en tiempo al bus.',
      wrongPart: 'en tiempo',
      ruMeaning: 'Мы очень бежали и успели на автобус вовремя.',
      options: ['a tiempo', 'al tiempo', 'de tiempo'],
      correct: 'a tiempo',
      fixedSentence: 'Corrimos mucho y llegamos a tiempo al bus.',
      tip: '«Вовремя» (успеть) по-испански — «a tiempo», никогда не «en tiempo».',
    },
    {
      id: 'la-pf10',
      wrongSentence: 'Mi vecino suele llamar en deshora.',
      wrongPart: 'en deshora',
      ruMeaning: 'Мой сосед обычно звонит в неурочный час.',
      options: ['a deshoras', 'en las deshoras', 'de deshora'],
      correct: 'a deshoras',
      fixedSentence: 'Mi vecino suele llamar a deshoras.',
      tip: 'Устойчивое выражение — с предлогом «a» и во множественном числе: «a deshoras».',
    },
  ],
  relativeTimeDrills: [
    {
      id: 'la-rt1',
      ruCue: 'Через 15 минут (от настоящего момента)',
      before: 'Apúrate, el bus sale ',
      after: ' quince minutos.',
      options: ['en', 'antes de', 'después de'],
      correct: 'en',
      tip: 'В Латинской Америке для будущего от сейчас чаще всего используют «en + время» (или «dentro de»).',
    },
    {
      id: 'la-rt2',
      ruCue: 'За полчаса (сколько времени заняло действие)',
      before: 'Terminé todo el reporte ',
      after: ' media hora.',
      options: ['en', 'dentro de', 'a'],
      correct: 'en',
      tip: 'Первое и главное значение «en + время» — за какое время выполнено действие.',
    },
    {
      id: 'la-rt3',
      ruCue: 'Через четверть часа (проверь артикль!)',
      before: 'Nos vemos en la plaza ',
      after: '.',
      options: ['en un cuarto de hora', 'en cuarto de hora', 'en una media hora'],
      correct: 'en un cuarto de hora',
      tip: '«Un cuarto de hora» и «una hora» идут с артиклем, а «media hora» — без артикля.',
    },
    {
      id: 'la-rt4',
      ruCue: 'Скоро, через некоторое время (от сейчас)',
      before: 'No te vayas, ',
      after: ' empezamos a cenar.',
      options: ['dentro de un rato', 'antes de un rato', 'después de un rato'],
      correct: 'dentro de un rato',
      tip: '«Скоро / через некоторое время» от сейчас — «dentro de un rato» / «en un rato» / «dentro de poco».',
    },
    {
      id: 'la-rt5',
      ruCue: 'На полчаса раньше (без предлога «de»)',
      before: 'Llegamos al aeropuerto ',
      after: ' para pasar con calma.',
      options: ['media hora antes', 'antes media hora', 'en media hora'],
      correct: 'media hora antes',
      tip: 'После отрезка времени «antes / después» стоят в конце и без предлога «de».',
    },
    {
      id: 'la-rt6',
      ruCue: 'Через полчаса автобус приедет (будущее)',
      before: '',
      after: ' media hora llegará el bus y nos veremos en la terminal.',
      options: ['En', 'Antes de', 'Después de'],
      correct: 'En',
      tip: 'В будущем плане от сейчас («через полчаса приедет») в ЛатАм чаще всего говорят «En media hora».',
    },
  ],
  haceDrills: [
    {
      id: 'la-hc1',
      ruCue: 'Полчаса назад (от сейчас)',
      before: 'Camila salió de casa ',
      after: ' media hora.',
      options: ['hace', 'hacía', 'al cabo de'],
      correct: 'hace',
      tip: 'Отсчёт назад от настоящего момента с завершённым действием — «hace + время».',
    },
    {
      id: 'la-hc2',
      ruCue: 'Уже полчаса как шёл дождь (в прошлом)',
      before: '',
      after: ' media hora que había empezado a llover.',
      options: ['Hacía', 'Hace', 'Al cabo de'],
      correct: 'Hacía',
      tip: 'Для прошлого плана «уже [время] как…» нужен имперфект «Hacía … que».',
    },
    {
      id: 'la-hc3',
      ruCue: 'Спустя 15 минут (в рассказе о прошлом)',
      before: 'Entramos al cine y, ',
      after: ' quince minutos, se fue la luz.',
      options: ['al cabo de', 'en', 'hace'],
      correct: 'al cabo de',
      tip: 'В рассказе о прошлом «спустя» — «al cabo de» (не «en»!).',
    },
    {
      id: 'la-hc4',
      ruCue: 'Недавно (от сейчас)',
      before: 'Empecé a trabajar en esta oficina ',
      after: ' y todavía estoy aprendiendo.',
      options: ['hace poco', 'hacía poco', 'al poco rato'],
      correct: 'hace poco',
      tip: '«Недавно» относительно настоящего момента — «hace poco».',
    },
    {
      id: 'la-hc5',
      ruCue: 'Уже час как я тебя жду (длится сейчас)',
      before: 'Te estoy esperando ',
      after: ' una hora frente al teatro.',
      options: ['desde hace', 'hace que', 'al cabo de'],
      correct: 'desde hace',
      tip: 'Если действие длится прямо сейчас — «desde hace + время» (или «Hace una hora que…»).',
    },
    {
      id: 'la-hc6',
      ruCue: 'Некоторое время назад (от сейчас)',
      before: 'Me llamó tu hermana ',
      after: ' para confirmar la hora.',
      options: ['hace un rato', 'hacía un rato que', 'al cabo de un rato'],
      correct: 'hace un rato',
      tip: '«Некоторое время назад / недавно сегодня» — «hace un rato».',
    },
    {
      id: 'la-hc7',
      ruCue: 'Вскоре, спустя немного времени (в прошлом)',
      before: 'Empezó a llover fuerte y, ',
      after: ', todas las calles estaban llenas de agua.',
      options: ['al poco rato', 'dentro de poco', 'hace poco'],
      correct: 'al poco rato',
      tip: 'В рассказе о прошлом «вскоре / спустя немного времени» — «al poco rato» или «al cabo de un rato».',
    },
    {
      id: 'la-hc8',
      ruCue: 'Давно уже не виделись (в прошлом)',
      before: 'Cuando nos encontramos en Medellín, ',
      after: ' mucho tiempo que no hablábamos.',
      options: ['hacía', 'hace', 'al cabo de'],
      correct: 'hacía',
      tip: 'В рассказе о прошлом («давно уже не говорили») используем «hacía mucho tiempo que…».',
    },
  ],
  translationCards: [
    {
      id: 'la-tr1',
      direction: 'es-ru',
      tag: 'faltan · madrugada',
      es: 'Faltan diez para la una de la madrugada.',
      ru: 'Без десяти час ночи (00:50).',
    },
    {
      id: 'la-tr2',
      direction: 'ru-es',
      tag: 'falta un cuarto',
      es: 'Falta un cuarto para las ocho de la noche.',
      ru: 'Сейчас без четверти восемь вечера (19:45).',
    },
    {
      id: 'la-tr3',
      direction: 'es-ru',
      tag: 'pasadas',
      es: 'Son pasadas las tres.',
      ru: 'Четвёртый час (чуть после трёх).',
    },
    {
      id: 'la-tr4',
      direction: 'ru-es',
      tag: 'y pico',
      es: 'Son las tres y pico.',
      ru: 'Сейчас три с небольшим.',
    },
    {
      id: 'la-tr5',
      direction: 'es-ru',
      tag: 'exactas',
      es: 'Son las nueve exactas.',
      ru: 'Ровно девять, точно (09:00).',
    },
    {
      id: 'la-tr6',
      direction: 'ru-es',
      tag: 'en punto · mediodía',
      es: 'Son las doce en punto (es mediodía).',
      ru: 'Сейчас ровно полдень (12:00).',
    },
    {
      id: 'la-tr7',
      direction: 'es-ru',
      tag: 'прямой счёт',
      es: 'Son las siete y cuarenta y cinco de la noche.',
      ru: 'Семь сорок пять вечера (19:45).',
    },
    {
      id: 'la-tr8',
      direction: 'ru-es',
      tag: 'medianoche',
      es: 'Es medianoche (son las doce de la noche).',
      ru: 'Сейчас полночь (00:00).',
    },
  ],
  timelinePairItems: [
    {
      id: 'la-tp1',
      timeEarlier: '19:30',
      timeLater: '20:00',
      ruContext: 'В 20:00 я пришла домой, а в 19:30 ужин уже приготовили.',
      sentenceBefore: 'A las ocho, cuando ',
      firstOptions: ['llegué', 'había llegado'],
      firstCorrect: 'llegué',
      sentenceMiddle: ' a casa, ya ',
      secondOptions: ['prepararon', 'habían preparado'],
      secondCorrect: 'habían preparado',
      sentenceAfter: ' la cena.',
      tip: '20:00 — Indefinido (llegué); 19:30 (раньше) — Pluscuamperfecto (habían preparado).',
    },
    {
      id: 'la-tp2',
      timeEarlier: '07:40',
      timeLater: '07:50',
      ruContext: 'В 7:50 мы прибежали на вокзал, а в 7:40 автобус уже ушёл.',
      sentenceBefore: 'Cuando ',
      firstOptions: ['llegamos', 'habíamos llegado'],
      firstCorrect: 'llegamos',
      sentenceMiddle: ' a diez para las ocho, el bus ya ',
      secondOptions: ['salió', 'había salido'],
      secondCorrect: 'había salido',
      sentenceAfter: '.',
      tip: 'Автобус ушёл на 10 минут раньше → había salido.',
    },
    {
      id: 'la-tp3',
      timeEarlier: '21:15',
      timeLater: '21:45',
      ruContext: 'В 21:45 Камила открыла сумку и поняла, что в 21:15 забыла ключи.',
      sentenceBefore: 'A un cuarto para las diez ',
      firstOptions: ['vio', 'había visto'],
      firstCorrect: 'vio',
      sentenceMiddle: ' que ',
      secondOptions: ['olvidó', 'había olvidado'],
      secondCorrect: 'había olvidado',
      sentenceAfter: ' las llaves en la oficina.',
      tip: 'Сначала забыла (había olvidado), потом заметила (vio).',
    },
    {
      id: 'la-tp4',
      timeEarlier: '12:45',
      timeLater: '13:00',
      ruContext: 'К часу дня София уже написала письмо, а в 13:00 позвонила начальнику.',
      sentenceBefore: 'Para la una ya ',
      firstOptions: ['escribió', 'había escrito'],
      firstCorrect: 'había escrito',
      sentenceMiddle: ' el correo y enseguida ',
      secondOptions: ['llamó', 'había llamado'],
      secondCorrect: 'llamó',
      sentenceAfter: ' a su jefe.',
      tip: 'С «para la una» — действие до часа (había escrito, нерегулярное причастие!).',
    },
    {
      id: 'la-tp5',
      timeEarlier: 'до 20:00',
      timeLater: '20:00 (сегодня)',
      ruContext: 'Сегодня к 20:00 я уже закончу отчёт, а потом сразу отправлю его.',
      sentenceBefore: 'Hoy para las ocho ya ',
      firstOptions: ['habré terminado', 'había terminado'],
      firstCorrect: 'habré terminado',
      sentenceMiddle: ' el reporte y luego te lo ',
      secondOptions: ['enviaré', 'envié'],
      secondCorrect: 'enviaré',
      sentenceAfter: '.',
      tip: 'Контекст будущего («сегодня к восьми»): завершённость к дедлайну → Futuro Compuesto (habré terminado), далее Futuro Simple (enviaré).',
    },
    {
      id: 'la-tp6',
      timeEarlier: '19:45',
      timeLater: '20:00 (завтра)',
      ruContext: 'Завтра к 19:45 мы уже накроем на стол, и ровно в 20:00 начнётся ужин.',
      sentenceBefore: 'Mañana para las siete y cuarenta y cinco ya ',
      firstOptions: ['habremos puesto', 'habíamos puesto'],
      firstCorrect: 'habremos puesto',
      sentenceMiddle: ' la mesa, y a las ocho en punto ',
      secondOptions: ['empezará', 'empezó'],
      secondCorrect: 'empezará',
      sentenceAfter: ' la cena.',
      tip: 'Будущий дедлайн «Mañana para las siete y cuarenta y cinco» → Futuro Compuesto (habremos puesto) + Futuro Simple (empezará).',
    },
  ],
  storySegments: [
    { type: 'text', content: 'Ayer salí corriendo de casa ' },
    {
      type: 'blank',
      id: 'b1',
      options: ['a veinte para las siete', 'para veinte para las siete', 'en veinte para las siete'],
      correct: 'a veinte para las siete',
      tip: 'Точное время выхода — предлог «a» (06:40 = veinte para las siete).',
    },
    { type: 'text', content: ' (06:40). Creía que llegaría a tiempo, pero cuando entré a la estación ' },
    {
      type: 'blank',
      id: 'b2',
      options: ['al cabo de veinte minutos', 'en veinte minutos', 'hace veinte minutos'],
      correct: 'al cabo de veinte minutos',
      tip: '«Спустя 20 минут» в рассказе о прошлом = al cabo de / veinte minutos después (не «en»!).',
    },
    { type: 'text', content: ', el tren ya ' },
    {
      type: 'blank',
      id: 'b3',
      options: ['había salido', 'salió', 'ha salido'],
      correct: 'había salido',
      tip: 'Поезд ушёл ещё ДО того, как я зашла на станцию → Pluscuamperfecto.',
    },
    { type: 'text', content: '. ¡Qué desastre! Además, ' },
    {
      type: 'blank',
      id: 'b4',
      options: ['para las siete y cuarenta y cinco', 'en las siete y cuarenta y cinco', 'desde las siete y cuarenta y cinco'],
      correct: 'para las siete y cuarenta y cinco',
      tip: '«К 7:45» — предлог «para» + прямой счёт (чтобы не было двух «para» подряд!).',
    },
    { type: 'text', content: ' la boletería también ' },
    {
      type: 'blank',
      id: 'b5',
      options: ['había cerrado', 'cerraba', 'había cerrido'],
      correct: 'había cerrado',
      tip: 'К этому времени касса (la boletería) уже закрылась: había + cerrado.',
    },
    { type: 'text', content: ' y me di cuenta de que me ' },
    {
      type: 'blank',
      id: 'b6',
      options: ['había dejado', 'dejé', 'había dejido'],
      correct: 'había dejado',
      tip: 'Оставила билет (el boleto) дома раньше → me había dejado.',
    },
    { type: 'text', content: ' el boleto sobre la mesa de la cocina.' },
  ],
  matchPairs: [
    { id: 'm1', left: '12:45 (Латинская Америка)', right: 'Falta un cuarto para la una' },
    { id: 'm2', left: 'Через 15 минут (от сейчас)', right: 'En un cuarto de hora' },
    { id: 'm3', left: 'За полчаса (сделала дело)', right: 'Terminé el reporte en media hora' },
    { id: 'm4', left: 'На полчаса раньше', right: 'Media hora antes' },
    { id: 'm5', left: 'Скоро, через некоторое время', right: 'Dentro de poco / en un rato' },
    { id: 'm6', left: 'До шести осталось 5 минут', right: 'Faltan cinco minutos para las seis' },
  ],
  matchSuccessNote: 'Отлично! Все 6 пар для латиноамериканского варианта собраны чисто.',
  sentenceBuildItems: [
    {
      id: 'sb1',
      ruPrompt: 'В восемь, когда я пришла домой, ужин уже приготовили.',
      clockHint: '20:00',
      tiles: ['ya habían preparado', 'A las ocho,', 'la cena.', 'cuando llegué a casa,'],
      correctOrder: ['A las ocho,', 'cuando llegué a casa,', 'ya habían preparado', 'la cena.'],
    },
    {
      id: 'sb2',
      ruPrompt: 'К 6:45 самолёт уже взлетел.',
      clockHint: '06:45',
      tiles: ['ya había despegado.', 'Para las seis', 'el avión', 'y cuarenta y cinco,'],
      correctOrder: ['Para las seis', 'y cuarenta y cinco,', 'el avión', 'ya había despegado.'],
    },
    {
      id: 'sb3',
      ruPrompt: 'Спустя полчаса она поняла, что забыла сказать правду.',
      clockHint: '+30 мин (в прошлом)',
      tiles: ['Al cabo de', 'que no había dicho', 'media hora', 'se dio cuenta de', 'la verdad.'],
      correctOrder: ['Al cabo de', 'media hora', 'se dio cuenta de', 'que no había dicho', 'la verdad.'],
    },
    {
      id: 'sb4',
      ruPrompt: 'В без десяти час ночи они уже написали все письма.',
      clockHint: '00:50',
      tiles: ['de la madrugada', 'A diez para la una', 'todos los correos.', 'ya habían escrito'],
      correctOrder: ['A diez para la una', 'de la madrugada', 'ya habían escrito', 'todos los correos.'],
    },
    {
      id: 'sb5',
      ruPrompt: 'Завтра к 19:45 я уже приготовлю ужин.',
      clockHint: '19:45 · будущее',
      tiles: ['ya habré hecho', 'Mañana para las siete', 'la cena.', 'y cuarenta y cinco'],
      correctOrder: ['Mañana para las siete', 'y cuarenta y cinco', 'ya habré hecho', 'la cena.'],
    },
  ],
  audioChallenges: [
    {
      id: 'au1',
      title: 'Трек 1 · Автобус в Мехико',
      audioScript: 'Cuando miré el reloj faltaban veinticinco para las cuatro, y el bus ya había pasado hacía diez minutos.',
      ruTranslation: 'Когда я посмотрел(а) на часы, было 15:35, а автобус прошёл уже 10 минут назад (в 15:25).',
      question: 'Во сколько посмотрели на часы и во сколько ушёл автобус?',
      options: [
        'На часах 15:35 · автобус ушёл в 15:25',
        'На часах 16:25 · автобус ушёл в 16:15',
        'На часах 15:25 · автобус ушёл в 15:15',
        'На часах 15:35 · автобус придёт в 15:45',
      ],
      correctIndex: 0,
      dictationPrompt: 'Напиши или проговори ключевую фразу времени: «___ para las cuatro»',
      dictationAnswer: 'faltaban veinticinco',
      acceptedAnswers: ['faltaban veinticinco', 'veinticinco para las cuatro', 'faltaban veinticinco para las cuatro'],
      note: '«Faltaban veinticinco para las cuatro» = 3:35; «hacía diez minutos» сдвигает событие на 10 мин назад → 3:25.',
    },
    {
      id: 'au2',
      title: 'Трек 2 · Ужин в восемь',
      audioScript: 'Para las ocho en punto, cuando regresé del trabajo, mi hermano ya había puesto la mesa y había hecho la cena.',
      ruTranslation: 'К ровно восьми, когда я вернулась с работы, брат уже накрыл на стол и приготовил ужин.',
      question: 'Что точно произошло РАНЬШЕ 20:00?',
      options: [
        'Я вернулась с работы',
        'Брат накрыл на стол и приготовил ужин',
        'Мы вместе поужинали в 20:00',
        'Брат начал готовить только после 20:00',
      ],
      correctIndex: 1,
      dictationPrompt: 'Какое нерегулярное причастие прозвучало от глагола poner?',
      dictationAnswer: 'puesto',
      acceptedAnswers: ['puesto', 'habia puesto', 'había puesto', 'ya había puesto', 'ya habia puesto'],
      note: 'poner → puesto, hacer → hecho. В ЛатАм вместо «volver» очень часто звучит «regresar».',
    },
    {
      id: 'au3',
      title: 'Трек 3 · Ночной рейс',
      audioScript: 'El vuelo salía a un cuarto para la una de la madrugada, pero al cabo de media hora nos avisaron que se había demorado.',
      ruTranslation: 'Рейс должен был вылететь в 00:45 ночи, но спустя полчаса нам сообщили, что его задержали.',
      question: 'Во сколько был рейс и когда объявили о задержке?',
      options: [
        'Рейс в 01:15 · объявили в 01:45',
        'Рейс в 00:45 · объявили в 01:15',
        'Рейс в 00:15 · объявили в 00:45',
        'Рейс в 12:45 дня · объявили через полчаса',
      ],
      correctIndex: 1,
      dictationPrompt: 'Как прозвучало «в без четверти час»?',
      dictationAnswer: 'a un cuarto para la una',
      acceptedAnswers: ['a un cuarto para la una', 'un cuarto para la una'],
      note: '«A un cuarto para la una de la madrugada» = 00:45. «Demorarse» — типичный латиноамериканский синоним «retrasarse».',
    },
    {
      id: 'au4',
      title: 'Трек 4 · Встреча в кафе',
      audioScript: 'Quedamos como a las nueve y pico, pero a eso de diez para las nueve Camila ya había llegado y había pedido dos cafés.',
      ruTranslation: 'Мы договорились около девяти с небольшим, но уже где-то в 8:50 Камила пришла и заказала два кофе.',
      question: 'В чём контраст в этой фразе?',
      options: [
        'Договорились после 9:00, а Камила пришла в 8:50',
        'Договорились в 8:50, а Камила пришла после 9:00',
        'Договорились ровно в 9:00, а Камила опоздала на 10 минут',
        'Камила заказала кофе через 10 минут после встречи',
      ],
      correctIndex: 0,
      dictationPrompt: 'Какое выражение означало «около девяти с небольшим»?',
      dictationAnswer: 'como a las nueve y pico',
      acceptedAnswers: ['como a las nueve y pico', 'como a las nueve'],
      note: '«Como a las nueve y pico» = чуть после 9:00. «Diez para las nueve» = 8:50.',
    },
    {
      id: 'au5',
      title: 'Трек 5 · Закрытая пекарня',
      audioScript: 'Falta un cuarto para las dos y todavía no compré el pan; ayer para esta hora ya habían vendido todo.',
      ruTranslation: 'Сейчас без четверти два (13:45), а я ещё не купила хлеб; вчера к этому времени уже всё раскупили.',
      question: 'Который сейчас час и что случилось вчера к этому времени?',
      options: [
        'Сейчас 14:15 · вчера хлеб ещё оставался',
        'Сейчас 13:45 · вчера всё уже раскупили',
        'Сейчас 13:15 · вчера пекарня открылась в это время',
        'Сейчас 14:45 · вчера хлеб продавали до двух',
      ],
      correctIndex: 1,
      dictationPrompt: 'Как прозвучало латиноамериканское «без четверти два»?',
      dictationAnswer: 'falta un cuarto para las dos',
      acceptedAnswers: ['falta un cuarto para las dos', 'un cuarto para las dos'],
      note: '«Falta un cuarto para las dos» = 13:45 (и обрати внимание на Indefinido «todavía no compré» — норма ЛатАм!).',
    },
  ],
  finalQuiz: [
    {
      id: 'la-q1',
      multiSelect: true,
      clock: { hour24: 13, minute: 45 },
      prompt: 'Как МОЖНО правильно назвать 13:45 в Латинской Америке?',
      subPrompt: 'Осторожно с ловушками «45 para las dos» и числом глагола. Выбери ВСЕ верные варианты.',
      options: [
        'Falta un cuarto para las dos de la tarde.',
        'Es la una y cuarenta y cinco de la tarde.',
        'Faltan cuarenta y cinco para las dos de la tarde.',
        'Son quince para las dos de la tarde.',
        'Faltan un cuarto para las dos de la tarde.',
      ],
      correctIndices: [0, 1, 3],
      explanation:
        'В ЛатАм 13:45 — «Falta un cuarto para las dos» (ед. ч.!), «Son quince para las dos» или «Es la una y cuarenta y cinco». «Faltan un cuarto» — ошибка согласования, а «45 para las dos» = бессмыслица.',
    },
    {
      id: 'la-q2',
      clock: { hour24: 0, minute: 50 },
      prompt: 'На часах 00:50. Какой единственный вариант грамматически БЕЗУПРЕЧЕН?',
      options: [
        'Falta diez para la una de la madrugada.',
        'Faltan diez para la una de la madrugada.',
        'Faltan diez para las doce de la madrugada.',
        'Son la una menos cincuenta de la noche.',
      ],
      correctIndices: [1],
      explanation: 'Десять минут (множественное число!) → «Faltan diez para la una de la madrugada». Глагол согласуется с минутами, а не со словом «la una»!',
    },
    {
      id: 'la-q3',
      multiSelect: true,
      clock: { hour24: 9, minute: 15 },
      prompt: 'Выбери ВСЕ корректные способы назвать 09:15 (не попадись на «45 para»!).',
      subPrompt: 'Несколько верных вариантов.',
      options: [
        'Son las nueve y cuarto de la mañana.',
        'Faltan cuarenta y cinco para las diez de la mañana.',
        'Son las nueve y quince de la mañana.',
        'Falta un cuarto para las diez de la mañana.',
        'Es las nueve y cuarto de la mañana.',
      ],
      correctIndices: [0, 2],
      explanation: 'Отсчёт через «faltan … para» начинается только после 35 минут! «Faltan cuarenta y cinco para las diez» — ловушка, а «un cuarto para las diez» = 09:45.',
    },
    {
      id: 'la-q4',
      clock: { hour24: 19, minute: 35 },
      prompt: 'Как в Латинской Америке назовут время 19:35?',
      options: [
        'Faltan veinticinco para las siete de la noche.',
        'Faltan veinticinco para las ocho de la noche.',
        'Falta veinticinco para las ocho de la noche.',
        'Faltan treinta y cinco para las ocho de la noche.',
      ],
      correctIndices: [1],
      explanation: '19:35 = до восьми не хватает 25 минут → «Faltan veinticinco para las ocho de la noche». И число множественное (faltan), и час следующий (ocho)!',
    },
    {
      id: 'la-q5',
      prompt: '«Мы пришли в кафе в 18:00, а через 15 минут свет уже погас». Выбери верный перевод «через 15 минут» в рассказе о прошлом:',
      options: [
        'en quince minutos',
        'al cabo de un cuarto de hora',
        'hace un cuarto de hora',
        'para quince minutos',
      ],
      correctIndices: [1],
      explanation: '«En quince minutos» работает от настоящего момента! В рассказе о прошлом «через / спустя» = «al cabo de» или «quince minutos después».',
    },
    {
      id: 'la-q6',
      prompt: '«К 7:50 ужин уже приготовили». Какая фраза звучит грамотно (без двойного «para» и ошибок в причастии)?',
      options: [
        'Para las siete y cincuenta ya habían hecho la cena.',
        'Para diez para las ocho ya habían hacido la cena.',
        'A las siete y cincuenta ya han hecho la cena.',
        'Para las ocho y diez ya hubo hecho la cena.',
      ],
      correctIndices: [0],
      explanation: 'С предлогом «para» («к») берём прямой счёт «las siete y cincuenta», чтобы не сталкивать два «para», плюс неправильное причастие «hecho».',
    },
    {
      id: 'la-q7',
      prompt: '«Para la una y media de la madrugada, Sofía ya ___ a casa y ___ la ventana».',
      options: [
        'había volvido · había abrido',
        'había vuelto · había abierto',
        'ha vuelto · ha abierto',
        'volvió · abría',
      ],
      correctIndices: [1],
      explanation: 'Нерегулярные причастия общие для всего испанского мира: volver → vuelto, abrir → abierto.',
    },
    {
      id: 'la-q8',
      prompt: 'Как естественно сказать «около двенадцати с небольшим дня» (12:12)?',
      options: [
        'Como a la una pasada del mediodía.',
        'Como a las doce pasadas del mediodía.',
        'Faltan doce para las doce del mediodía.',
        'Para la una y doce del mediodía.',
      ],
      correctIndices: [1],
      explanation: '«В первом часу дня» (12:12) = «como a las doce pasadas» / «a las doce y pico». Не путай с «la una pasada» (13:12)!',
    },
    {
      id: 'la-q9',
      clock: { hour24: 20, minute: 35 },
      prompt: 'В 21:05 Диего понял, что потерял очки полчаса назад. На часах — момент потери. Как сказать это целиком?',
      options: [
        'A las nueve y cinco vio que había perdido los lentes a veinticinco para las nueve.',
        'A las nueve y cinco vio que perdió los lentes en media hora.',
        'A cinco para las nueve vio que había perdido los lentes a las ocho y media.',
        'A las nueve y cinco había visto que perdió los lentes hace media hora.',
      ],
      correctIndices: [0],
      explanation: '21:05 = «a las nueve y cinco»; полчаса раньше = 20:35 («a veinticinco para las nueve»), и потеря случилась ДО осознания → «había perdido».',
    },
    {
      id: 'la-q10',
      prompt: '«Когда я пришла домой в восемь, он уже поужинал и ушёл». Выбери безупречную цепочку времён:',
      options: [
        'Cuando había llegado a casa a las ocho, ya cenó y se fue.',
        'Cuando llegué a casa a las ocho, ya había cenado y se había ido.',
        'Cuando llegaba a casa para las ocho, ya ha cenado y se fue.',
        'Cuando llegué a casa a las ocho, ya cenaba y se fue antes.',
      ],
      correctIndices: [1],
      explanation: 'Момент прихода в 20:00 — Indefinido (llegué), а оба действия, завершившиеся ДО восьми часов, — Pluscuamperfecto (había cenado, se había ido).',
    },
    {
      id: 'la-q11',
      prompt: '«Завтра к 8:45 мы уже вернёмся домой». Выбери верный вариант будущего дедлайна (без двойного «para»):',
      options: [
        'Mañana para las ocho y cuarenta y cinco ya habremos vuelto a casa.',
        'Mañana para las ocho y cuarenta y cinco ya habíamos vuelto a casa.',
        'Mañana para un cuarto para las nueve ya habremos volvido a casa.',
        'Mañana a las ocho y cuarenta y cinco ya volveremos a casa.',
      ],
      correctIndices: [0],
      explanation: 'Будущий дедлайн «Mañana para las ocho y cuarenta y cinco» → прямой счёт после «para» + Futuro Compuesto (habremos vuelto).',
    },
    {
      id: 'la-q12',
      prompt: '«Через двадцать минут автобус отойдёт, а к девяти мы уже будем там». Как сказать точно?',
      options: [
        'Al cabo de veinte minutos saldrá el bus y a las nueve ya habremos llegado.',
        'En veinte minutos saldrá el bus y para las nueve ya estaremos allá.',
        'En veinte minutos salió el bus y para las nueve ya estábamos allá.',
        'Hace veinte minutos saldrá el bus y como a las nueve ya habíamos estado allá.',
      ],
      correctIndices: [1],
      explanation: 'Будущее от сейчас в ЛатАм — «En veinte minutos saldrá», а будущий дедлайн «к девяти» — «para las nueve ya estaremos».',
    },
  ],
};

export function getLessonContent(region: Region): RegionalLessonContent {
  return region === 'latam' ? LATAM_CONTENT : SPAIN_CONTENT;
}
