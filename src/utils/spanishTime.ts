import type { Region } from './audio';

const HOUR_WORDS: Record<number, string> = {
  0: 'cero',
  1: 'una',
  2: 'dos',
  3: 'tres',
  4: 'cuatro',
  5: 'cinco',
  6: 'seis',
  7: 'siete',
  8: 'ocho',
  9: 'nueve',
  10: 'diez',
  11: 'once',
  12: 'doce',
};

const NUM_WORDS: Record<number, string> = {
  0: 'cero',
  1: 'uno',
  2: 'dos',
  3: 'tres',
  4: 'cuatro',
  5: 'cinco',
  6: 'seis',
  7: 'siete',
  8: 'ocho',
  9: 'nueve',
  10: 'diez',
  11: 'once',
  12: 'doce',
  13: 'trece',
  14: 'catorce',
  15: 'quince',
  16: 'dieciséis',
  17: 'diecisiete',
  18: 'dieciocho',
  19: 'diecinueve',
  20: 'veinte',
  21: 'veintiuno',
  22: 'veintidós',
  23: 'veintitrés',
  24: 'veinticuatro',
  25: 'veinticinco',
  26: 'veintiséis',
  27: 'veintisiete',
  28: 'veintiocho',
  29: 'veintinueve',
  30: 'treinta',
  35: 'treinta y cinco',
  40: 'cuarenta',
  45: 'cuarenta y cinco',
  50: 'cincuenta',
  55: 'cincuenta y cinco',
};

function numberToSpanish(n: number): string {
  if (NUM_WORDS[n]) return NUM_WORDS[n];
  const tens = Math.floor(n / 10) * 10;
  const ones = n % 10;
  const tensMap: Record<number, string> = {
    30: 'treinta',
    40: 'cuarenta',
    50: 'cincuenta',
  };
  if (tensMap[tens] && ones > 0) {
    return `${tensMap[tens]} y ${NUM_WORDS[ones]}`;
  }
  return String(n);
}

export function formatDigital(hours24: number, minutes: number): string {
  const h = ((hours24 % 24) + 24) % 24;
  const m = ((minutes % 60) + 60) % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function getPeriodOfDay(hours24: number, region: Region = 'es'): {
  es: string;
  ru: string;
} {
  const h = ((hours24 % 24) + 24) % 24;
  if (h >= 0 && h < 6) {
    return { es: 'de la madrugada', ru: 'ночи (до рассвета)' };
  }
  if (h >= 6 && h < 12) {
    return { es: 'de la mañana', ru: 'утра' };
  }
  // In much of LATAM, "de la noche" begins around 19:00; in Spain around 20:00–21:00
  const eveningCut = region === 'latam' ? 19 : 20;
  if (h >= 12 && h < eveningCut) {
    return { es: 'de la tarde', ru: 'дня / вечера' };
  }
  return { es: 'de la noche', ru: 'вечера / ночи' };
}

export interface SpanishTimeBreakdown {
  digital: string;
  primaryLabel: string;
  primaryPhrase: string;
  secondaryLabel: string;
  secondaryPhrase: string;
  formalLabel: string;
  formalPhrase: string;
  withPrepositionA: string;
  withParaPluscuamperfecto: {
    es: string;
    ru: string;
  };
  inFifteenMinutes: string;
  trickyNote: string | null;
}

const PLUSCUAMPERFECTO_ENDINGS_ES = [
  { es: 'la cena ya estaba lista y todos habían llegado.', ru: 'ужин уже был готов, и все уже пришли.' },
  { es: 'el último tren ya había salido de la estación.', ru: 'последний поезд уже ушёл со станции.' },
  { es: 'ya habíamos terminado el informe y cerrado la oficina.', ru: 'мы уже закончили отчёт и закрыли офис.' },
  { es: 'Marta ya había vuelto a casa y se había acostado.', ru: 'Марта уже вернулась домой и легла спать.' },
  { es: 'el museo ya había cerrado sus puertas.', ru: 'музей уже закрыл свои двери.' },
];

const PLUSCUAMPERFECTO_ENDINGS_LATAM = [
  { es: 'la cena ya estaba lista y todos habían llegado.', ru: 'ужин уже был готов, и все уже пришли.' },
  { es: 'el último bus ya había salido de la terminal.', ru: 'последний автобус уже ушёл с вокзала.' },
  { es: 'ya habíamos terminado el reporte y cerrado la oficina.', ru: 'мы уже закончили отчёт и закрыли офис.' },
  { es: 'Camila ya había regresado a casa y se había acostado.', ru: 'Камила уже вернулась домой и легла спать.' },
  { es: 'la boletería ya había cerrado sus ventanillas.', ru: 'касса уже закрыла окошки.' },
];

export function describeSpanishTime(
  hours24: number,
  minutes: number,
  region: Region = 'es'
): SpanishTimeBreakdown {
  const h24 = ((hours24 % 24) + 24) % 24;
  const m = ((minutes % 60) + 60) % 60;
  const digital = formatDigital(h24, m);

  const period = getPeriodOfDay(h24, region);
  const current12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const next24 = (h24 + 1) % 24;
  const next12 = next24 % 12 === 0 ? 12 : next24 % 12;

  const isNextOne = next12 === 1;
  const isCurrentOne = current12 === 1;
  const currentArt = isCurrentOne ? 'la una' : `las ${HOUR_WORDS[current12]}`;
  const nextArt = isNextOne ? 'la una' : `las ${HOUR_WORDS[next12]}`;

  let periodLabel = period.es;
  if (h24 === 12 && m === 0) periodLabel = 'del mediodía';
  if (h24 === 0 && m === 0) periodLabel = 'de la noche';

  // Build Spain phrasing
  let coreSpain = '';
  let verbSpain = isCurrentOne ? 'Es' : 'Son';
  if (m === 0) {
    coreSpain = `${currentArt} en punto`;
  } else if (m === 15) {
    coreSpain = `${currentArt} y cuarto`;
  } else if (m === 30) {
    coreSpain = `${currentArt} y media`;
  } else if (m < 35) {
    coreSpain = `${currentArt} y ${numberToSpanish(m)}`;
  } else {
    const diff = 60 - m;
    verbSpain = isNextOne ? 'Es' : 'Son';
    coreSpain = diff === 15 ? `${nextArt} menos cuarto` : `${nextArt} menos ${numberToSpanish(diff)}`;
  }

  const spainFull =
    h24 === 12 && m === 0
      ? 'Son las doce en punto (es mediodía)'
      : h24 === 0 && m === 0
        ? 'Son las doce de la noche (es medianoche)'
        : `${verbSpain} ${coreSpain} ${periodLabel}`;

  // Build LATAM phrasings (both "faltan / cuarto para" and direct "siete y cuarenta y cinco")
  let latamPrimary = '';
  let latamAlt = '';
  let coreLatamPara = '';

  if (m === 0) {
    latamPrimary =
      h24 === 12
        ? 'Son las doce en punto (mediodía)'
        : h24 === 0
          ? 'Son las doce de la noche (medianoche)'
          : `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} en punto ${periodLabel}`;
    latamAlt = `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} exactas`;
    coreLatamPara = `${currentArt} en punto`;
  } else if (m === 15) {
    latamPrimary = `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} y cuarto ${periodLabel}`;
    latamAlt = `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} y quince ${periodLabel}`;
    coreLatamPara = `${currentArt} y cuarto`;
  } else if (m === 30) {
    latamPrimary = `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} y media ${periodLabel}`;
    latamAlt = `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} y treinta ${periodLabel}`;
    coreLatamPara = `${currentArt} y media`;
  } else if (m < 35) {
    latamPrimary = `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} y ${numberToSpanish(m)} ${periodLabel}`;
    latamAlt = `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} con ${numberToSpanish(m)} (разг.)`;
    coreLatamPara = `${currentArt} y ${numberToSpanish(m)}`;
  } else {
    const diff = 60 - m;
    if (diff === 15) {
      latamPrimary = `Falta un cuarto para ${nextArt} ${periodLabel}`;
      latamAlt = `Son quince para ${nextArt} / ${isCurrentOne ? 'Es' : 'Son'} ${currentArt} y cuarenta y cinco`;
      coreLatamPara = `un cuarto para ${nextArt}`;
    } else if (diff === 1) {
      latamPrimary = `Falta un minuto para ${nextArt} ${periodLabel}`;
      latamAlt = `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} y cincuenta y nueve`;
      coreLatamPara = `${currentArt} y cincuenta y nueve`;
    } else {
      latamPrimary = `Faltan ${numberToSpanish(diff)} para ${nextArt} ${periodLabel}`;
      latamAlt = `Son ${numberToSpanish(diff)} para ${nextArt} / ${isCurrentOne ? 'Es' : 'Son'} ${currentArt} y ${numberToSpanish(m)}`;
      coreLatamPara = `${numberToSpanish(diff)} para ${nextArt}`;
    }
  }

  // Official 24h style
  const formalHour = h24 === 1 ? 'La una' : `Las ${numberToSpanish(h24)}`;
  const formalMin = m === 0 ? 'cero cero' : m < 10 ? `cero ${numberToSpanish(m)}` : numberToSpanish(m);
  const formal24 = `${formalHour} y ${formalMin} (${digital} h)`;

  const endings = region === 'latam' ? PLUSCUAMPERFECTO_ENDINGS_LATAM : PLUSCUAMPERFECTO_ENDINGS_ES;
  const ending = endings[(h24 + Math.floor(m / 15)) % endings.length];

  const activeCore = region === 'latam' ? coreLatamPara : coreSpain;
  const withPrepositionA =
    region === 'latam' && m >= 35
      ? `a ${coreLatamPara} / a ${currentArt} y ${numberToSpanish(m)}`
      : `a ${coreSpain}`;

  const withParaPluscuamperfecto =
    region === 'latam' && m >= 35
      ? {
          es: `Para ${currentArt} y ${numberToSpanish(m)}, ${ending.es}`,
          ru: `К ${digital} ${ending.ru}`,
        }
      : {
          es: `Para ${activeCore}, ${ending.es}`,
          ru: `К ${digital} ${ending.ru}`,
        };

  // +15 minutes preview
  const plus15Total = (h24 * 60 + m + 15) % (24 * 60);
  const p15H = Math.floor(plus15Total / 60);
  const p15M = plus15Total % 60;
  const p15Cur12 = p15H % 12 === 0 ? 12 : p15H % 12;
  const p15Next12 = ((p15H + 1) % 12) === 0 ? 12 : (p15H + 1) % 12;
  const p15CurArt = p15Cur12 === 1 ? 'será la una' : `serán las ${HOUR_WORDS[p15Cur12]}`;
  const p15NextArt = p15Next12 === 1 ? 'la una' : `las ${HOUR_WORDS[p15Next12]}`;

  let p15Phrase = '';
  if (p15M === 0) {
    p15Phrase = `${p15CurArt} en punto`;
  } else if (p15M === 15) {
    p15Phrase = `${p15CurArt} y cuarto`;
  } else if (p15M === 30) {
    p15Phrase = `${p15CurArt} y media`;
  } else if (p15M < 35) {
    p15Phrase = `${p15CurArt} y ${numberToSpanish(p15M)}`;
  } else {
    const diff15 = 60 - p15M;
    if (region === 'latam') {
      p15Phrase =
        diff15 === 15
          ? `faltará un cuarto para ${p15NextArt}`
          : `faltarán ${numberToSpanish(diff15)} para ${p15NextArt}`;
    } else {
      const serNext = p15Next12 === 1 ? 'será la una' : `serán las ${HOUR_WORDS[p15Next12]}`;
      p15Phrase = diff15 === 15 ? `${serNext} menos cuarto` : `${serNext} menos ${numberToSpanish(diff15)}`;
    }
  }

  const inFifteenMinutes =
    region === 'latam'
      ? `En 15 minutos ${p15Phrase} (${formatDigital(p15H, p15M)}).`
      : `Dentro de 15 minutos ${p15Phrase} (${formatDigital(p15H, p15M)}).`;

  return {
    digital,
    primaryLabel: 'Вариант 1',
    primaryPhrase: region === 'latam' ? latamPrimary : spainFull,
    secondaryLabel: 'Вариант 2',
    secondaryPhrase:
      region === 'latam'
        ? latamAlt
        : m === 0
          ? `${verbSpain} ${currentArt} clavadas`
          : m === 15 || m === 30 || m >= 35
            ? `${isCurrentOne ? 'Es' : 'Son'} ${currentArt} y ${numberToSpanish(m)}`
            : formal24,
    formalLabel: '24ч',
    formalPhrase: formal24,
    withPrepositionA,
    withParaPluscuamperfecto,
    inFifteenMinutes,
    trickyNote: null,
  };
}
