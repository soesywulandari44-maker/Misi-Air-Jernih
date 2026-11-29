import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { FILTER_MATERIALS } from '../data/mpiData';
import type { FilterMaterialId, ViewId } from '../types';

interface KenaliLapisanFilterProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (view: ViewId) => void;
}

export function KenaliLapisanFilter({
  isCompleted,
  onComplete,
  onNavigate,
}: KenaliLapisanFilterProps) {
  const [selectedId, setSelectedId] = useState<FilterMaterialId>('kerikil');
  const [exploredIds, setExploredIds] = useState<FilterMaterialId[]>(
    isCompleted ? FILTER_MATERIALS.map((m) => m.id) : ['kerikil']
  );
  const [orderPreview, setOrderPreview] = useState<'benar' | 'terbalik'>('benar');

  const activeMaterial =
    FILTER_MATERIALS.find((m) => m.id === selectedId) ?? FILTER_MATERIALS[0];

  const handleSelectMaterial = (id: FilterMaterialId) => {
    setSelectedId(id);
    const nextExplored = exploredIds.includes(id) ? exploredIds : [...exploredIds, id];
    setExploredIds(nextExplored);
    if (nextExplored.length === FILTER_MATERIALS.length && !isCompleted) {
      onComplete();
    }
  };

  const handleMarkAllAndContinue = () => {
    if (!isCompleted) {
      onComplete();
    }
    onNavigate('rancang');
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Module Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 2 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Teknologi &amp; Sifat Bahan</span>
            <span aria-hidden="true">·</span>
            <span>Bahan dipelajari: {exploredIds.length}/5</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-1">
            02. Kenali Lapisan Filter
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
            Klik kelima bahan murah di bawah ini untuk mengamati ukuran pori, harga satuan, dan
            peran ilmiahnya dalam menjernihkan air.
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

      {/* Main Split Explorer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Material Stack & Micro-Pore Diagram */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
              <Layers className="w-4 h-4 text-sky-600" />
              <span>Pilih Bahan Penyaring (Atas ke Bawah)</span>
            </div>
            <span className="font-mono-data text-xs text-slate-500">
              {exploredIds.length}/5 selesai
            </span>
          </div>

          <div className="space-y-2.5">
            {FILTER_MATERIALS.map((mat, index) => {
              const isSelected = mat.id === selectedId;
              const isExplored = exploredIds.includes(mat.id);
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => handleSelectMaterial(mat.id)}
                  className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isSelected
                      ? 'bg-sky-50/70 border-sky-600 ring-1 ring-sky-600'
                      : 'bg-[#F6F9FC] border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded-lg border border-slate-300 shrink-0 flex items-center justify-center font-mono-data text-xs font-bold"
                      style={{
                        backgroundColor: mat.colorHex,
                        color: mat.id === 'kapas' ? '#0F2942' : '#FFFFFF',
                      }}
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm text-[#0F2942] truncate">
                        {mat.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {mat.mechanism} ·{' '}
                        <span className="font-mono-data">
                          Rp {mat.costRp.toLocaleString('id-ID')}
                        </span>
                      </p>
                    </div>
                  </div>

                  {isExplored && (
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 shrink-0"
                      aria-label="Sudah dipelajari"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Micro-Pore SVG Visualization */}
          <div className="bg-[#F6F9FC] border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#0F2942]">
                Penampang Mikroskopis: {activeMaterial.shortName}
              </span>
              <span className="font-mono-data text-slate-500">
                {activeMaterial.poreSizeLabel}
              </span>
            </div>

            <svg
              viewBox="0 0 320 140"
              className="w-full h-auto"
              role="img"
              aria-label={`Simulasi celah pori ${activeMaterial.name}`}
            >
              <rect x="0" y="0" width="320" height="140" rx="10" fill="#FFFFFF" />
              {/* Incoming Murky Water Zone */}
              <rect x="0" y="0" width="320" height="34" rx="10" fill="#A89070" opacity="0.35" />
              <text x="12" y="21" fontSize="10" fill="#475569" fontWeight="600">
                Air Keruh Masuk ↓
              </text>

              {/* Material Granules Pattern */}
              {activeMaterial.id === 'kerikil' && (
                <g fill="#64748B" stroke="#475569" strokeWidth="1.5">
                  <ellipse cx="45" cy="70" rx="26" ry="18" />
                  <ellipse cx="115" cy="68" rx="28" ry="19" />
                  <ellipse cx="192" cy="72" rx="25" ry="17" />
                  <ellipse cx="268" cy="69" rx="27" ry="18" />
                  {/* Trapped leaf/trash */}
                  <rect x="68" y="42" width="24" height="6" rx="3" fill="#65A30D" stroke="none" />
                  <circle cx="155" cy="48" r="5" fill="#78350F" stroke="none" />
                </g>
              )}

              {activeMaterial.id === 'pasir_kasar' && (
                <g fill="#D97706" stroke="#B45309" strokeWidth="1">
                  {[28, 60, 92, 124, 156, 188, 220, 252, 284].map((cx, i) => (
                    <g key={cx}>
                      <circle cx={cx} cy={58 + (i % 2) * 8} r="10" />
                      <circle cx={cx + 12} cy={82 + (i % 2) * 6} r="9" />
                    </g>
                  ))}
                  <circle cx="108" cy="46" r="4" fill="#78350F" stroke="none" />
                  <circle cx="204" cy="48" r="3.5" fill="#78350F" stroke="none" />
                </g>
              )}

              {activeMaterial.id === 'pasir_halus' && (
                <g fill="#EAB308" stroke="#CA8A04" strokeWidth="0.6">
                  {Array.from({ length: 16 }).map((_, col) =>
                    Array.from({ length: 3 }).map((__, row) => (
                      <circle
                        key={`${col}-${row}`}
                        cx={18 + col * 19 + (row % 2) * 6}
                        cy={54 + row * 16}
                        r="5.5"
                      />
                    ))
                  )}
                  <circle cx="90" cy="42" r="2.5" fill="#78350F" stroke="none" />
                  <circle cx="160" cy="44" r="2.5" fill="#78350F" stroke="none" />
                  <circle cx="230" cy="41" r="2.5" fill="#78350F" stroke="none" />
                </g>
              )}

              {activeMaterial.id === 'arang_aktif' && (
                <g>
                  {/* Porous carbon blocks with adsorbed odor molecules */}
                  {[45, 118, 195, 270].map((cx) => (
                    <g key={cx}>
                      <rect
                        x={cx - 28}
                        y="50"
                        width="56"
                        height="42"
                        rx="6"
                        fill="#1E293B"
                      />
                      <circle cx={cx - 12} cy="64" r="4" fill="#0F172A" />
                      <circle cx={cx + 10} cy="76" r="5" fill="#0F172A" />
                      {/* Adsorbed yellow odor/detergent molecules sticking to carbon */}
                      <circle cx={cx - 12} cy="64" r="2.5" fill="#FACC15" />
                      <circle cx={cx + 10} cy="76" r="2.5" fill="#FACC15" />
                      <circle cx={cx + 14} cy="56" r="2.5" fill="#FACC15" />
                    </g>
                  ))}
                </g>
              )}

              {activeMaterial.id === 'kapas' && (
                <g>
                  <rect x="16" y="50" width="288" height="44" rx="8" fill="#F1F5F9" stroke="#CBD5E1" />
                  <path
                    d="M24 62 Q60 54 96 64 T168 62 T240 64 T296 60"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2"
                  />
                  <path
                    d="M24 76 Q64 84 104 74 T184 76 T264 74 T296 78"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="2"
                  />
                  <circle cx="110" cy="52" r="2.5" fill="#1E293B" />
                  <circle cx="215" cy="53" r="2.5" fill="#1E293B" />
                </g>
              )}

              {/* Outgoing Water */}
              <rect x="0" y="106" width="320" height="34" rx="10" fill="#BAE6FD" opacity="0.55" />
              <text x="12" y="127" fontSize="10" fill="#0369A1" fontWeight="600">
                {activeMaterial.id === 'arang_aktif'
                  ? 'Molekul bau & deterjen menempel di pori arang (Adsorpsi) ↓'
                  : 'Partikel lebih besar dari celah tertahan di atas ↓'}
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Detailed Concept Card & Graded Order Experiment */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <p className="text-xs font-semibold text-sky-700">
                  Mekanisme: {activeMaterial.mechanism}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0F2942] mt-1">
                  {activeMaterial.name}
                </h2>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Perkiraan Harga Bahan</p>
                <p className="font-mono-data text-lg font-bold text-[#0F2942]">
                  Rp {activeMaterial.costRp.toLocaleString('id-ID')}
                </p>
              </div>
            </div>

            <p className="text-base text-slate-700 leading-relaxed">
              {activeMaterial.detailedExplanation}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#F6F9FC] border border-slate-200">
                <p className="text-xs font-semibold text-slate-500">Zat yang Disaring</p>
                <p className="text-sm font-medium text-[#0F2942] mt-1 leading-relaxed">
                  {activeMaterial.trapsDescription}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F6F9FC] border border-slate-200">
                <p className="text-xs font-semibold text-slate-500">Pengaruh pada Aliran Air</p>
                <p className="text-sm font-medium text-[#0F2942] mt-1 leading-relaxed">
                  {activeMaterial.flowImpact}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Comparison: Prinsip Urutan Bertingkat */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0F2942]">
                  Mengapa Urutan Lapisan Tidak Boleh Terbalik?
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Bandingkan susunan pori besar ke kecil dengan susunan terbalik.
                </p>
              </div>

              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setOrderPreview('benar')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    orderPreview === 'benar'
                      ? 'bg-white text-[#0F2942] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F2942]'
                  }`}
                >
                  Urutan Bertingkat (Benar)
                </button>
                <button
                  type="button"
                  onClick={() => setOrderPreview('terbalik')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    orderPreview === 'terbalik'
                      ? 'bg-white text-[#0F2942] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F2942]'
                  }`}
                >
                  Urutan Terbalik (Salah)
                </button>
              </div>
            </div>

            {orderPreview === 'benar' ? (
              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                <p className="text-sm font-semibold text-emerald-900">
                  Pori Besar di Atas → Pori Halus &amp; Adsorben di Bawah
                </p>
                <p className="text-sm text-emerald-800 leading-relaxed">
                  Kerikil menahan sampah besar terlebih dahulu, pasir menyaring lumpur bertahap,
                  arang aktif menyerap bau dan deterjen, lalu kapas di leher botol menahan serbuk
                  halus agar tidak bocor. Aliran tetap lancar dan air jernih maksimal.
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
                <p className="text-sm font-semibold text-amber-900">
                  Pori Rapat (Kapas/Pasir Halus) di Atas → Cepat Tersumbat!
                </p>
                <p className="text-sm text-amber-900 leading-relaxed">
                  Daun, lumut, dan lumpur kasar langsung menutupi permukaan kapas atau pasir halus
                  pada detik-detik awal. Akibatnya pori langsung mampat, air menggenang, dan butiran
                  arang atau pasir di bawah ikut hanyut ke penampung.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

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
          onClick={handleMarkAllAndContinue}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 transition-colors min-h-[44px]"
        >
          <span>Lanjut ke Bagian 3: Rancang Filtermu</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </main>
  );
}
