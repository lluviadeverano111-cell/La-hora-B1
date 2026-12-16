/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeftRight } from 'lucide-react';
import { getLessonContent, IMAGES } from './data/lessonData';
import { stopSpanishSpeech, type Region } from './utils/audio';
import { IllustratedFrame } from './components/IllustratedFrame';
import { TheoryCard } from './components/TheoryCard';
import { CollapsibleExercises } from './components/CollapsibleExercises';
import { MicroDrillCard } from './components/MicroDrillCard';
import {
  ClockSayTimeExercise,
  ClockSetHandsExercise,
  ClockTheoryExplorer,
} from './components/InteractiveClockSection';
import { PrepositionFixCard, TimelinePairCard } from './components/BlockExtraExercises';
import { SituationFlipDeck } from './components/SituationFlipDeck';
import { OpeningHoursGrid } from './components/OpeningHoursGrid';
import { TranslationFlipDeck } from './components/TranslationFlipDeck';
import { DailyRoutineBoard } from './components/DailyRoutineBoard';
import { NoonMidnightGrid } from './components/NoonMidnightGrid';
import { AntesDespuesDayGrid } from './components/AntesDespuesDayGrid';
import { TimeEtiquetteGames } from './components/TimeEtiquetteGames';
import { RelativeArticlesDrill } from './components/RelativeArticlesDrill';
import { RelativeTimeStoryCloze } from './components/RelativeTimeStoryCloze';
import { AntesDespuesFocusSection } from './components/AntesDespuesFocusSection';
import { TimeIdiomsSection, TimeVerbsSection } from './components/TimeVerbsIdiomsSection';
import {
  MatchPairsActivity,
  SentenceBuilderActivity,
  StoryClozeActivity,
} from './components/ProfePracticeSection';
import { AudioListeningSection } from './components/AudioListeningSection';
import { FinalQuizSection } from './components/FinalQuizSection';
import { FlipCardsSection } from './components/FlipCardsSection';

function getInitialRegion(): Region {
  if (typeof window === 'undefined') return 'es';
  const params = new URLSearchParams(window.location.search);
  const pageParam = params.get('page')?.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (pageParam === 'latam' || hash === '#latam' || path.includes('latam')) {
    return 'latam';
  }
  return 'es';
}

export default function App() {
  const [region, setRegion] = useState<Region>(getInitialRegion);
  const content = getLessonContent(region);

  const dialTheory = content.theoryGroups.find((g) => g.id === 'dial')!;
  const prepTheory = content.theoryGroups.find((g) => g.id === 'prepositions')!;
  const relTheory = content.theoryGroups.find((g) => g.id === 'relative')!;
  const pluscTheory = content.theoryGroups.find((g) => g.id === 'pluscuamperfecto')!;
  const haceTheory = content.theoryGroups.find((g) => g.id === 'hace')!;

  useEffect(() => {
    document.title =
      region === 'latam'
        ? 'La Hora · Pluscuamperfecto — América Latina'
        : 'La Hora · Pluscuamperfecto — España';
  }, [region]);

  const switchRegion = (next: Region, scrollToTop = false) => {
    if (next === region) return;
    stopSpanishSpeech();
    setRegion(next);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('page', next === 'latam' ? 'latam' : 'espana');
      url.hash = '';
      window.history.replaceState(null, '', url.toString());
      if (scrollToTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF9FC] text-[#241138]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#EFE3F4] bg-gradient-to-b from-[#FDF2F8] via-[#FAF5FF] to-[#FDF9FC]">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div
              role="group"
              aria-label="Вариант испанского"
              className="mb-6 inline-flex items-center gap-1 rounded-xl border border-[#EADBF0] bg-white p-1"
            >
              <button
                type="button"
                aria-pressed={region === 'es'}
                onClick={() => switchRegion('es')}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777] ${
                  region === 'es'
                    ? 'bg-[#241138] text-[#FDE047]'
                    : 'text-[#634B7A] hover:bg-[#FAF5FC] hover:text-[#241138]'
                }`}
              >
                España
              </button>
              <button
                type="button"
                aria-pressed={region === 'latam'}
                onClick={() => switchRegion('latam')}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777] ${
                  region === 'latam'
                    ? 'bg-[#DB2777] text-white'
                    : 'text-[#634B7A] hover:bg-[#FAF5FC] hover:text-[#241138]'
                }`}
              >
                América Latina
              </button>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#241138] sm:text-5xl">
              La hora y el{' '}
              <span className="italic text-[#DB2777]">pluscuamperfecto</span>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#5B4275]">
              {content.heroLead}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#bloque-1"
                className="inline-flex items-center gap-2 rounded-xl bg-[#241138] px-6 py-3 text-sm font-bold text-[#FDE047] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777]"
              >
                Начать
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#test"
                className="text-sm font-semibold text-[#6D28D9] underline decoration-[#E9D5FF] underline-offset-4 hover:decoration-[#6D28D9]"
              >
                К тесту
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <IllustratedFrame
              src={IMAGES.hero}
              alt="Испанская площадь с часовой башней на закате"
              caption={content.heroCaption}
            />
          </div>
        </div>
      </section>

      <main key={region} className="divide-y divide-[#F0E4F5]">
        {/* 01 · Циферблат: Теория + разбор на циферблате -> 2 упражнения */}
        <section id="bloque-1" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
            01. Циферблат
          </h2>
          <div className="space-y-6">
            <TheoryCard region={region} group={dialTheory} />
            <ClockTheoryExplorer region={region} content={content} />
            <CollapsibleExercises count={2}>
              <ClockSayTimeExercise region={region} content={content} />
              <TranslationFlipDeck region={region} items={content.translationCards} />
            </CollapsibleExercises>
          </div>
        </section>

        {/* 02 · Предлоги: Теория -> 10 упражнений */}
        <section id="bloque-2" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
            02. В · К · Около · С … до
          </h2>
          <div className="space-y-6">
            <TheoryCard region={region} group={prepTheory} />
            <CollapsibleExercises count={10}>
              <DailyRoutineBoard region={region} />
              <SituationFlipDeck region={region} items={content.prepositionSituations} exerciseNumber={2} />
              <OpeningHoursGrid region={region} items={content.openingHoursCards} />
              <NoonMidnightGrid region={region} />
              <AntesDespuesDayGrid region={region} />
              <TimeEtiquetteGames region={region} />
              <MicroDrillCard
                region={region}
                exerciseNumber={9}
                title="Выбери предлог"
                drills={content.prepositionDrills}
              />
              <PrepositionFixCard region={region} items={content.prepositionFixItems} />
            </CollapsibleExercises>
          </div>
        </section>

        {/* 03 · Через · За · Скоро: Теория -> 4 упражнения */}
        <section id="bloque-3" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
            03. Через · За · Скоро
          </h2>
          <div className="space-y-6">
            <TheoryCard region={region} group={relTheory} />
            <CollapsibleExercises count={4}>
              <RelativeArticlesDrill region={region} />
              <RelativeTimeStoryCloze region={region} />
              <MicroDrillCard
                region={region}
                exerciseNumber={3}
                title="Через, за или скоро?"
                drills={content.relativeTimeDrills}
              />
              <MatchPairsActivity content={content} />
            </CollapsibleExercises>
          </div>
        </section>

        {/* 04 · Сравнение: antes / después vs antes de / después de */}
        <section id="bloque-4" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
            04. Antes / después · Antes de / después de
          </h2>
          <AntesDespuesFocusSection region={region} />
        </section>

        {/* 05 · Глаголы времени: tardar · durar · llevar */}
        <section id="bloque-5" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
            05. Глаголы времени: tardar · durar · llevar
          </h2>
          <TimeVerbsSection region={region} />
        </section>

        {/* 06 · Идиомы со временем */}
        <section id="bloque-6" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
            06. Идиомы со временем
          </h2>
          <TimeIdiomsSection region={region} />
        </section>

        {/* 07 · Pluscuamperfecto и будущее: Теория -> 3 упражнения */}
        <section id="bloque-7" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
            07. Pluscuamperfecto и будущее
          </h2>
          <div className="space-y-6">
            <TheoryCard
              region={region}
              group={pluscTheory}
              pluscuamperfectoFormula={content.pluscuamperfectoFormula}
            />
            <CollapsibleExercises count={3}>
              <TimelinePairCard region={region} items={content.timelinePairItems} />
              <StoryClozeActivity region={region} content={content} />
              <SentenceBuilderActivity region={region} content={content} />
            </CollapsibleExercises>
          </div>
        </section>

        {/* 08 · Hace · Hacía · Al cabo de: Теория -> упражнение */}
        <section id="bloque-8" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
            08. Hace · Hacía · Al cabo de
          </h2>
          <div className="space-y-6">
            <TheoryCard region={region} group={haceTheory} />
            <CollapsibleExercises count={1}>
              <MicroDrillCard
                region={region}
                exerciseNumber={1}
                title="Hace, Hacía или Al cabo de?"
                drills={content.haceDrills}
              />
            </CollapsibleExercises>
          </div>
        </section>

        {/* 09 */}
        <AudioListeningSection region={region} content={content} />

        {/* 10 */}
        <FinalQuizSection content={content} />

        {/* 11 */}
        <FlipCardsSection region={region} content={content} />

        {/* 12 · Домашнее задание */}
        <section id="tarea" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
            12. Домашнее задание
          </h2>
          <ClockSetHandsExercise region={region} content={content} />
        </section>
      </main>

      <footer className="border-t border-[#EFE3F4] bg-white py-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 text-xs text-[#7D6499] md:px-8">
          <span className="font-display text-sm font-semibold italic text-[#241138]">
            {region === 'es' ? 'España · B1' : 'América Latina · B1'}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => switchRegion(region === 'es' ? 'latam' : 'es', true)}
              className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#DB2777] hover:underline"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              {region === 'es' ? 'América Latina' : 'España'}
            </button>
            <a href="#bloque-1" className="font-medium text-[#6D28D9] hover:underline">
              Наверх ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
