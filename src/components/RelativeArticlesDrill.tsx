import { useState } from 'react';
import { Check, Eye, RotateCcw, Volume2, X } from 'lucide-react';
import { playFeedbackTone, speakSpanish, type Region } from '../utils/audio';

interface RelativeArticlesDrillProps {
  region: Region;
}

interface ArticleItem {
  id: string;
  before: string;
  after: string;
  options: [string, string, string];
  correct: string;
  tip: string;
}

function getItems(region: Region): ArticleItem[] {
  const isLatam = region === 'latam';
  const prep = isLatam ? 'en' : 'dentro de';

  return [
    {
      id: 'ra1',
      before: `Son las ocho en punto y nuestro taxi pasa a las ocho y cuarto, así que salimos de casa ${prep} `,
      after: ' para llegar sin prisas.',
      options: ['un cuarto de hora', 'cuarto de hora', 'el cuarto de hora'],
      correct: 'un cuarto de hora',
      tip: '«Un cuarto de hora» всегда идёт с неопределённым артиклем «un».',
    },
    {
      id: 'ra2',
      before: isLatam
        ? 'En la pantalla dice que el bus sale a las siete en punto y son las seis y media exactas: sale en '
        : 'En la pantalla pone que el tren sale a las siete en punto y son las seis y media exactas: sale dentro de ',
      after: ', sin un minuto de retraso.',
      options: ['media hora', 'una media hora', 'la media hora'],
      correct: 'media hora',
      tip: 'Точно полчаса (6:30 → 7:00, без оттенка «примерно») — всегда без артикля: «media hora».',
    },
    {
      id: 'ra3',
      before: `Ahora son las ocho y la función empieza a las nueve, así que todavía nos queda tiempo: abren las puertas ${prep} `,
      after: '.',
      options: ['hora', 'una hora', 'un hora'],
      correct: 'una hora',
      tip: '«Hora» женского рода и требует неопределённого артикля: «una hora».',
    },
    {
      id: 'ra4',
      before: isLatam
        ? `No sé exactamente cuándo termina la reunión, pero calculo que puedo llamarte más o menos ${prep} `
        : `No sé exactamente cuándo acaba la reunión, pero calculo que puedo llamarte más o menos ${prep} `,
      after: ', si no se alarga demasiado.',
      options: ['una media hora', 'media hora', 'un media hora'],
      correct: 'una media hora',
      tip: 'Контекст приблизительности («no sé exactamente», «más o menos») → нужен артикль «una»: «una media hora».',
    },
    {
      id: 'ra5',
      before: isLatam
        ? 'Apúrate, falta un cuarto para las once y el restaurante cierra a las once: cierran la cocina en '
        : 'Date prisa, son las once menos cuarto y el restaurante cierra a las once: cierran la cocina dentro de ',
      after: '.',
      options: ['quince minutos', 'un quince minutos', 'cuarto de hora'],
      correct: 'quince minutos',
      tip: 'С числительным «quince minutos» артикль не ставится, а «cuarto de hora» без «un» — ошибка.',
    },
    {
      id: 'ra6',
      before: 'Si vas en metro, llegas al aeropuerto en ',
      after: ', ni un minuto más.',
      options: ['media hora', 'una media hora', 'cuarto de hora'],
      correct: 'media hora',
      tip: 'Здесь речь о точных получасе («ni un minuto más»), поэтому без артикля: «en media hora».',
    },
  ];
}

export function RelativeArticlesDrill({ region }: RelativeArticlesDrillProps) {
  const items = getItems(region);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = items.filter((it) => answers[it.id] === it.correct).length;

  const choose = (item: ArticleItem, opt: string) => {
    setAnswers((prev) => ({ ...prev, [item.id]: opt }));
    playFeedbackTone(opt === item.correct ? 'correct' : 'wrong');
  };

  const revealAll = () => {
    const solved: Record<string, string> = {};
    items.forEach((it) => {
      solved[it.id] = it.correct;
    });
    setAnswers(solved);
  };

  return (
    <div className="rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#241138]">
            <span className="mr-2 font-mono-num text-[#DB2777]">1.</span>Артикль нужен или нет? · Un cuarto de hora · Media hora · Una media hora
          </h3>
          <p className="mt-1 text-xs font-medium text-[#7D6499]">
            Выбери верную форму с артиклем или без — подсказка появится сразу
          </p>
        </div>
        {answeredCount > 0 && (
          <span className="font-mono-num text-sm font-bold tabular-nums text-[#DB2777]">
            {correctCount} / {items.length}
          </span>
        )}
      </div>

      <div className="divide-y divide-[#F3E8FA]">
        {items.map((item, idx) => {
          const picked = answers[item.id];
          const isCorrect = picked === item.correct;
          const fullSentence = `${item.before}${item.correct}${item.after}`;

          return (
            <div key={item.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <p className="text-base font-medium leading-relaxed text-[#241138]">
                  <span className="mr-2 font-mono-num text-xs font-bold text-[#886EA3]">{idx + 1}.</span>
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
                {picked && (
                  <button
                    type="button"
                    onClick={() => speakSpanish(fullSentence, { rate: 0.92, region })}
                    aria-label={`Прослушать: ${fullSentence}`}
                    className="mt-0.5 inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#6D28D9] hover:text-[#4C1D95]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Слушать
                  </button>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {item.options.map((opt) => {
                  const isPicked = picked === opt;
                  const optIsRight = opt === item.correct;

                  let cls =
                    'border-[#E2D0EC] bg-[#FDF9FC] text-[#241138] hover:border-[#6D28D9] hover:bg-[#FAF5FF]';
                  if (isPicked && optIsRight) {
                    cls = 'border-emerald-600 bg-emerald-600 text-white';
                  } else if (isPicked && !optIsRight) {
                    cls = 'border-rose-500 bg-rose-500 text-white';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => choose(item, opt)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] ${cls}`}
                    >
                      {isPicked && optIsRight && <Check className="h-3.5 w-3.5" />}
                      {isPicked && !optIsRight && <X className="h-3.5 w-3.5" />}
                      {opt}
                    </button>
                  );
                })}
              </div>

              {picked && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    isCorrect ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {isCorrect ? 'Верно · ' : 'Попробуй ещё · '}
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
          onClick={revealAll}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[#6D28D9] hover:text-[#4C1D95]"
        >
          <Eye className="h-3.5 w-3.5" />
          Ответы
        </button>
        <button
          type="button"
          onClick={() => setAnswers({})}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[#7D6499] hover:text-[#241138]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Сбросить
        </button>
      </div>
    </div>
  );
}
