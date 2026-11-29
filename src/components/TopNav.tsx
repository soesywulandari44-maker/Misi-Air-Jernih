import { ArrowLeft, Check } from 'lucide-react';
import { SECTIONS } from '../data/mpiData';
import type { SectionId, ViewId } from '../types';

interface TopNavProps {
  activeView: ViewId;
  completedSections: Record<SectionId, boolean>;
  onNavigate: (view: ViewId) => void;
}

const SHORT_LABELS: Record<SectionId, string> = {
  misteri: '1. Misteri Air Keruh',
  lapisan: '2. Lapisan Filter',
  rancang: '3. Rancang Filter',
  kuis: '4. Kuis',
};

export function TopNav({ activeView, completedSections, onNavigate }: TopNavProps) {
  const nextIncomplete = SECTIONS.find((s) => !completedSections[s.id]);

  return (
    <header className="sticky top-0 z-30 bg-[#F6F9FC]/95 backdrop-blur-sm border-b border-slate-200/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="font-display text-lg font-bold tracking-tight text-[#0F2942] hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
        >
          Misi Air Jernih
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigasi bagian pembelajaran"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              activeView === 'beranda'
                ? 'border-sky-600 text-[#0F2942] font-semibold'
                : 'border-transparent text-slate-600 hover:text-[#0F2942]'
            }`}
          >
            Beranda
          </button>

          {SECTIONS.map((sec) => {
            const isActive = activeView === sec.id;
            const isDone = completedSections[sec.id];
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigate(sec.id)}
                className={`py-1 border-b-2 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isActive
                    ? 'border-sky-600 text-[#0F2942] font-semibold'
                    : 'border-transparent text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                <span>{SHORT_LABELS[sec.id]}</span>
                {isDone && (
                  <Check
                    className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          {activeView !== 'beranda' ? (
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0F2942] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[40px]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Kembali ke Beranda</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate(nextIncomplete ? nextIncomplete.id : 'misteri')}
              className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[40px]"
            >
              {nextIncomplete ? 'Lanjutkan Misi' : 'Ulangi dari Awal'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
