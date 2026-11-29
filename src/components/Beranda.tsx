import { useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Droplets, RotateCcw } from 'lucide-react';
import { HERO_PROBLEM_STATEMENT, SECTIONS } from '../data/mpiData';
import type { SectionId } from '../types';

interface BerandaProps {
  completedSections: Record<SectionId, boolean>;
  onSelectSection: (section: SectionId) => void;
  onResetProgress: () => void;
}

export function Beranda({
  completedSections,
  onSelectSection,
  onResetProgress,
}: BerandaProps) {
  const [imageError, setImageError] = useState(false);

  const completedCount = SECTIONS.filter((s) => completedSections[s.id]).length;
  const allCompleted = completedCount === SECTIONS.length;
  const nextSection = SECTIONS.find((s) => !completedSections[s.id]) ?? SECTIONS[0];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Hero Section: Problem Statement + Contextual School River Visual */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>IPA SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Bab Pencemaran Air</span>
              <span aria-hidden="true">·</span>
              <span>Proyek Rekayasa STEM</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2942] leading-tight [text-wrap:balance]">
              {HERO_PROBLEM_STATEMENT}
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Air sungai yang tercemar limbah rumah tangga dan lumpur tidak dapat langsung
              dimanfaatkan. Selesaikan empat misi berurutan di bawah ini untuk menyelidiki penyebab
              pencemaran, mengenali bahan penyaring sederhana, dan menguji rancangan filter milikmu
              sendiri.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onSelectSection(nextSection.id)}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap min-h-[44px]"
            >
              <span>
                {allCompleted
                  ? 'Tinjau Ulang Bagian 1'
                  : completedCount === 0
                    ? 'Mulai Bagian 1: Misteri Air Keruh'
                    : `Lanjutkan: ${nextSection.title}`}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <div className="text-sm text-slate-600 tabular-nums">
              Progres misi:{' '}
              <span className="font-semibold text-[#0F2942]">
                {completedCount} dari {SECTIONS.length} bagian selesai
              </span>
            </div>
          </div>
        </div>

        {/* Visual Evidence Frame */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[280px] lg:min-h-full">
          {!imageError ? (
            <img
              src="/src/assets/images/hero_river_school_1795916694414.jpg"
              alt="Ilustrasi sungai keruh dan berbusa di belakang sekolah SMP"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-sky-50">
              <Droplets className="w-12 h-12 text-sky-600 mb-3" />
              <p className="font-display font-semibold text-[#0F2942]">
                Lokasi Observasi: Sungai Belakang Sekolah
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Air keruh kecokelatan, berbusa di tepian, dan berbau menyengat.
              </p>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/50 to-transparent p-5">
            <p className="text-xs font-medium text-sky-200">Catatan Lapangan Siswa</p>
            <p className="text-sm text-white font-medium mt-0.5 leading-snug">
              Sungai di balik tembok sekolah tampak keruh kecokelatan (185 NTU) dengan busa deterjen
              dari saluran kantin.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Sequential STEM Mission Cards */}
      <section aria-labelledby="daftar-misi-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="daftar-misi-heading"
              className="font-display text-2xl font-bold text-[#0F2942]"
            >
              Alur Pembelajaran Misi Air Jernih
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ikuti keempat bagian secara berurutan. Setiap bagian yang tuntas akan ditandai
              centang otomatis.
            </p>
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0F2942] py-1.5 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Atur Ulang Progres</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SECTIONS.map((section, idx) => {
            const isDone = completedSections[section.id];
            const isRecommendedNext = !isDone && nextSection.id === section.id;

            return (
              <div
                key={section.id}
                className={`flex flex-col justify-between rounded-2xl p-6 bg-white border transition-colors ${
                  isDone
                    ? 'border-emerald-200'
                    : isRecommendedNext
                      ? 'border-sky-300'
                      : 'border-slate-200'
                }`}
              >
                <div>
                  {/* Metadata Line & Completion Checkmark */}
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono-data font-semibold text-sky-700">
                        Bagian {idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{section.stemFocus}</span>
                      <span aria-hidden="true">·</span>
                      <span>{section.durationLabel}</span>
                    </div>

                    {isDone ? (
                      <div
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 shrink-0"
                        aria-label={`${section.title} selesai`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Selesai</span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 shrink-0">
                        <Circle className="w-4 h-4 shrink-0" />
                        <span>Belum</span>
                      </div>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0F2942] mt-4">
                    {section.order}. {section.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {section.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectSection(section.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap min-h-[40px] ${
                      isRecommendedNext
                        ? 'bg-sky-600 text-white hover:bg-sky-700'
                        : 'bg-slate-100 text-[#0F2942] hover:bg-slate-200'
                    }`}
                  >
                    <span>{isDone ? 'Buka Kembali' : section.actionLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  {isDone && (
                    <span className="text-xs text-emerald-700 font-medium">
                      Tercatat tuntas
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
        <span>Misi Air Jernih · Media Pembelajaran Interaktif IPA SMP Kelas VII</span>
        <span>Materi Pencemaran Air &amp; Rekayasa Teknologi Filtrasi Sederhana</span>
      </footer>
    </main>
  );
}
