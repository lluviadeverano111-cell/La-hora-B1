import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Square,
  CheckCircle2,
  XCircle,
  Mic,
  Eye,
  EyeOff,
  ChevronRight,
} from 'lucide-react';
import { IMAGES, type RegionalLessonContent } from '../data/lessonData';
import {
  isSpeechRecognitionSupported,
  listenSpanishOnce,
  playFeedbackTone,
  speakSpanish,
  stopSpanishSpeech,
  type Region,
} from '../utils/audio';
import { IllustratedFrame } from './IllustratedFrame';

function normalizeSpanish(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,!?¿¡]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

interface AudioListeningSectionProps {
  region: Region;
  content: RegionalLessonContent;
}

export function AudioListeningSection({ region, content }: AudioListeningSectionProps) {
  const tracks = content.audioChallenges;
  const [trackIdx, setTrackIdx] = useState(0);
  const [rate, setRate] = useState(0.95);
  const [isPlaying, setIsPlaying] = useState(false);

  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [optionChecked, setOptionChecked] = useState(false);

  const [dictation, setDictation] = useState('');
  const [dictationStatus, setDictationStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [completedTracks, setCompletedTracks] = useState<string[]>([]);

  const stopMicRef = useRef<(() => void) | null>(null);
  const micSupported = isSpeechRecognitionSupported();
  const track = tracks[trackIdx];

  useEffect(() => {
    return () => {
      stopSpanishSpeech();
      stopMicRef.current?.();
    };
  }, []);

  const switchTrack = (nextIdx: number) => {
    stopSpanishSpeech();
    stopMicRef.current?.();
    setIsPlaying(false);
    setIsListeningMic(false);
    setTrackIdx(nextIdx);
    setPickedOption(null);
    setOptionChecked(false);
    setDictation('');
    setDictationStatus('idle');
    setShowTranscript(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopSpanishSpeech();
      setIsPlaying(false);
      return;
    }
    speakSpanish(track.audioScript, {
      rate,
      region,
      onStart: () => setIsPlaying(true),
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  };

  const handleOptionPick = (i: number) => {
    setPickedOption(i);
    setOptionChecked(true);
    const ok = i === track.correctIndex;
    playFeedbackTone(ok ? 'correct' : 'wrong');
    if (ok && !completedTracks.includes(track.id)) {
      setCompletedTracks((prev) => [...prev, track.id]);
    }
  };

  const checkDictationValue = (val: string) => {
    const clean = normalizeSpanish(val);
    const matched = track.acceptedAnswers.some((ans) => {
      const target = normalizeSpanish(ans);
      return clean === target || clean.includes(target);
    });
    setDictationStatus(matched ? 'correct' : 'wrong');
    playFeedbackTone(matched ? 'correct' : 'wrong');
  };

  const handleMicRepeat = () => {
    if (isListeningMic) {
      stopMicRef.current?.();
      setIsListeningMic(false);
      return;
    }
    stopSpanishSpeech();
    setIsPlaying(false);
    setIsListeningMic(true);
    stopMicRef.current = listenSpanishOnce({
      region,
      onResult: (heard) => {
        setDictation(heard);
        checkDictationValue(heard);
      },
      onEnd: () => setIsListeningMic(false),
      onError: () => setIsListeningMic(false),
    });
  };

  return (
    <section id="audio" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#241138] md:text-4xl">
          09. Что вы услышали?
        </h2>

        <div className="flex flex-wrap gap-1.5">
          {tracks.map((item, i) => {
            const done = completedTracks.includes(item.id);
            const active = i === trackIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTrack(i)}
                className={`h-9 min-w-[38px] cursor-pointer rounded-lg px-2.5 font-mono-num text-sm font-bold transition-colors ${
                  active
                    ? 'bg-[#DB2777] text-white'
                    : done
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#F4EAF8] text-[#634B7A] hover:bg-[#EADBF8]'
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid items-stretch gap-8 rounded-2xl border border-[#EADBF0] bg-white p-6 md:p-8 lg:grid-cols-12">
        {/* Left: Illustrated Audio Player */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <IllustratedFrame
            src={IMAGES.audio}
            alt="Наушники и карманные часы для аудирования по-испански"
            aspectClass="aspect-[4/3]"
          />

          <div className="rounded-xl bg-[#241138] p-5 text-white">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#E9D5FF]">{track.title}</p>
              <div className="flex items-center gap-1">
                {[0.8, 0.95, 1.12].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRate(r)}
                    className={`cursor-pointer rounded px-2 py-0.5 font-mono-num text-xs font-semibold transition-colors ${
                      rate === r
                        ? 'bg-[#FDE047] text-[#241138]'
                        : 'text-[#D8B4FE] hover:bg-white/10'
                    }`}
                  >
                    {r === 0.8 ? '0.8×' : r === 0.95 ? '1.0×' : '1.15×'}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Остановить аудио' : 'Воспроизвести испанскую фразу'}
                className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#EC4899] text-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047]"
              >
                {isPlaying ? <Square className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
              </button>

              <div className="flex h-9 flex-1 items-end gap-1.5" aria-hidden="true">
                {[0.45, 0.9, 0.6, 1, 0.75, 0.4, 0.85, 0.65, 0.95, 0.5, 0.7, 0.4].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${Math.round(h * 100)}%` }}
                    className={`w-1.5 origin-bottom rounded-full ${
                      isPlaying
                        ? i % 3 === 0
                          ? 'animate-eq-1 bg-[#FDE047]'
                          : i % 3 === 1
                            ? 'animate-eq-2 bg-[#F472B6]'
                            : 'animate-eq-3 bg-[#C084FC]'
                        : 'bg-white/25'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#E9D5FF] hover:text-white"
            >
              {showTranscript ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showTranscript ? 'Скрыть расшифровку' : 'Показать расшифровку'}
            </button>

            {showTranscript && (
              <div className="mt-3 border-t border-white/15 pt-3 text-sm">
                <p className="font-display italic text-[#FEF08A]">«{track.audioScript}»</p>
                <p className="mt-1 text-xs text-[#E9D5FF]">{track.ruTranslation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Comprehension + Repeat/Dictation */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div>
            <p className="text-base font-bold text-[#241138]">{track.question}</p>

            <div className="mt-3.5 space-y-2.5">
              {track.options.map((opt, i) => {
                const isSelected = pickedOption === i;
                const isCorrect = i === track.correctIndex;
                let style = 'border-[#EADBF0] bg-[#FDFBFE] text-[#241138] hover:border-[#C084FC]';

                if (optionChecked) {
                  if (isCorrect) {
                    style = 'border-[#16A34A] bg-[#F0FDF4] text-[#14532D]';
                  } else if (isSelected && !isCorrect) {
                    style = 'border-[#E11D48] bg-[#FFF1F2] text-[#881337]';
                  } else {
                    style = 'border-[#F0E4F5] bg-white text-[#886EA3] opacity-70';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleOptionPick(i)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${style}`}
                  >
                    <span>{opt}</span>
                    {optionChecked && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
                    )}
                    {optionChecked && isSelected && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-[#E11D48]" />
                    )}
                  </button>
                );
              })}
            </div>

            {optionChecked && (
              <p className="mt-3 rounded-xl bg-[#FAF5FC] px-4 py-2.5 text-xs font-medium text-[#5B3E78]">
                {track.note}
              </p>
            )}
          </div>

          <div className="rounded-xl bg-[#FEFCE8] p-4">
            <p className="text-xs font-bold text-[#713F12]">Напиши или повтори</p>
            <p className="mt-1 text-sm text-[#422006]">{track.dictationPrompt}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              <input
                type="text"
                value={dictation}
                onChange={(e) => {
                  setDictation(e.target.value);
                  setDictationStatus('idle');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && dictation.trim()) {
                    checkDictationValue(dictation);
                  }
                }}
                placeholder="Введи по-испански…"
                aria-label="Ввести услышанную фразу по-испански"
                className="min-w-[180px] flex-1 rounded-lg border border-[#E5D58E] bg-white px-3.5 py-2 text-sm text-[#241138] placeholder:text-[#A18CA8] focus:border-[#7C3AED] focus:outline-none"
              />

              <button
                type="button"
                onClick={() => checkDictationValue(dictation)}
                disabled={!dictation.trim()}
                className="cursor-pointer rounded-lg bg-[#241138] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3B1E5C] disabled:opacity-40"
              >
                Проверить
              </button>

              {micSupported && (
                <button
                  type="button"
                  onClick={handleMicRepeat}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isListeningMic
                      ? 'bg-[#E11D48] text-white'
                      : 'bg-white text-[#7C3AED] hover:bg-[#F5EEFC]'
                  }`}
                >
                  <Mic className="h-4 w-4" />
                  {isListeningMic ? 'Слушаю…' : 'Вслух'}
                </button>
              )}
            </div>

            {dictationStatus === 'correct' && (
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                <CheckCircle2 className="h-4 w-4" />
                Отлично поймано: «{track.dictationAnswer}»
              </p>
            )}
            {dictationStatus === 'wrong' && (
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE123C]">
                <XCircle className="h-4 w-4" />
                Не совсем. Подсказка: «{track.dictationAnswer}»
              </p>
            )}
          </div>

          {trackIdx < tracks.length - 1 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => switchTrack(trackIdx + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B21B6]"
              >
                Следующий трек
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
