import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/mpiData';
import type { ViewId } from '../types';

interface KuisAirJernihProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (view: ViewId) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function KuisAirJernih({
  isCompleted,
  onComplete,
  onNavigate,
}: KuisAirJernihProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[currentQuestion.id];
  const hasAnsweredCurrent = selectedOption !== undefined;
  const isCurrentCorrect = selectedOption === currentQuestion.correctIndex;

  const totalCorrect = QUIZ_QUESTIONS.reduce(
    (count, q) => (answers[q.id] === q.correctIndex ? count + 1 : count),
    0
  );
  const scorePercent = Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100);

  const handleChooseOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
      onComplete();
    }
  };

  const handleRestartQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const getPredicate = (score: number) => {
    if (score >= 85) return 'Sangat Baik · Peneliti Muda Air Jernih';
    if (score >= 70) return 'Baik · Siap Merancang Solusi Lingkungan';
    return 'Cukup · Tinjau Kembali Pembahasan Materi';
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Module Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 4 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Evaluasi Pemahaman STEM</span>
            <span aria-hidden="true">·</span>
            <span>{QUIZ_QUESTIONS.length} Soal Pilihan Ganda</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-1">
            04. Kuis Air Jernih
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Jawab seluruh pertanyaan evaluasi di bawah ini untuk menuntaskan rangkaian Misi Air
            Jernih.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isCompleted && (
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Bagian Selesai</span>
            </div>
          )}
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0F2942] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>

      {!showSummary ? (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Progress Header */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span className="font-mono-data font-semibold text-sky-700">
                Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
              </span>
              <span>Topik: {currentQuestion.topic}</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-600 transition-all duration-200"
                style={{
                  width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Question Text */}
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F2942] leading-snug">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((optionText, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let buttonStyle =
                'bg-[#F6F9FC] border-slate-200 text-[#0F2942] hover:border-sky-500';
              if (hasAnsweredCurrent) {
                if (isCorrectOption) {
                  buttonStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                } else if (isSelected && !isCorrectOption) {
                  buttonStyle = 'bg-red-50 border-red-400 text-red-950';
                } else {
                  buttonStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnsweredCurrent}
                  onClick={() => handleChooseOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border flex items-start justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[44px] ${buttonStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono-data text-xs font-bold w-6 h-6 rounded-md bg-white border border-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="text-sm sm:text-base leading-snug">{optionText}</span>
                  </div>

                  {hasAnsweredCurrent && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback & Scientific Explanation */}
          {hasAnsweredCurrent && (
            <div
              className={`p-5 rounded-xl border space-y-2 ${
                isCurrentCorrect
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-amber-50/70 border-amber-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {isCurrentCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
                )}
                <span className="font-display font-bold text-sm text-[#0F2942]">
                  {isCurrentCorrect ? 'Jawaban Benar!' : 'Kurang Tepat'}
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                <span className="font-semibold text-[#0F2942]">Pembahasan Ilmiah: </span>
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Action Row */}
          <div className="pt-2 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              {hasAnsweredCurrent
                ? 'Klik tombol di kanan untuk melanjutkan.'
                : 'Pilih salah satu jawaban di atas.'}
            </span>

            <button
              type="button"
              disabled={!hasAnsweredCurrent}
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 disabled:bg-slate-200 disabled:text-slate-400 transition-colors min-h-[44px]"
            >
              <span>
                {currentIndex < QUIZ_QUESTIONS.length - 1
                  ? 'Soal Berikutnya'
                  : 'Lihat Hasil Akhir'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      ) : (
        /* Quiz Summary View */
        <section className="space-y-6">
          <div className="bg-white border border-emerald-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>Evaluasi Selesai · Kuis Air Jernih Tuntas</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                Skor Akhir Kamu:{' '}
                <span className="font-mono-data text-sky-700">{scorePercent}/100</span>
              </h2>
              <p className="text-sm text-slate-600">
                Benar <span className="font-mono-data font-semibold">{totalCorrect}</span> dari{' '}
                <span className="font-mono-data font-semibold">{QUIZ_QUESTIONS.length}</span> soal ·{' '}
                <span className="font-semibold text-[#0F2942]">{getPredicate(scorePercent)}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F2942] bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Kuis</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('beranda')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 transition-colors min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>

          {/* Review All Answers */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#0F2942]">
              Ringkasan Jawaban &amp; Pembahasan
            </h3>
            <div className="divide-y divide-slate-100">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const userAns = answers[q.id];
                const correct = userAns === q.correctIndex;
                return (
                  <div key={q.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-semibold text-sm text-[#0F2942]">
                        {idx + 1}. {q.question}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                          correct ? 'text-emerald-700' : 'text-amber-800'
                        }`}
                      >
                        {correct ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-600" />
                        )}
                        <span>{correct ? 'Benar' : 'Perlu Tinjau'}</span>
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      Jawaban benar:{' '}
                      <span className="font-semibold text-[#0F2942]">
                        {OPTION_LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
                      </span>
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F2942] bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('rancang')}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors min-h-[44px]"
        >
          <span>Kembali ke Lab Rancang Filter</span>
        </button>
      </div>
    </main>
  );
}
