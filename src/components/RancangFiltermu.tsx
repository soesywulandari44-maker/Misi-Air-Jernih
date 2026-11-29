import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Droplets,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  evaluateFilterDesign,
  FILTER_MATERIALS,
  MATERIAL_MAP,
} from '../data/mpiData';
import type { FilterMaterialId, SimulationResult, ViewId } from '../types';

interface RancangFiltermuProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (view: ViewId) => void;
}

const SLOT_POSITIONS = [
  'Lapisan 1 (Paling Atas · Air Masuk)',
  'Lapisan 2',
  'Lapisan 3',
  'Lapisan 4',
  'Lapisan 5 (Paling Bawah · Leher Botol)',
];

export function RancangFiltermu({
  isCompleted,
  onComplete,
  onNavigate,
}: RancangFiltermuProps) {
  const [slots, setSlots] = useState<Array<FilterMaterialId | null>>([
    null,
    null,
    null,
    null,
    null,
  ]);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simProgress, setSimProgress] = useState<number>(0); // 0 to 5 layers
  const [lastResult, setLastResult] = useState<SimulationResult | null>(null);

  const filledCount = slots.filter((s) => s !== null).length;
  const currentCost = slots.reduce(
    (sum, id) => sum + (id ? MATERIAL_MAP[id].costRp : 0),
    0
  );

  // Advance activeSlotIndex to next empty slot after adding a material
  const handlePickMaterial = (materialId: FilterMaterialId) => {
    setLastResult(null);
    setSlots((prev) => {
      const next = [...prev];
      const targetIndex =
        next[activeSlotIndex] === null
          ? activeSlotIndex
          : next.findIndex((item) => item === null);

      const finalIndex = targetIndex !== -1 ? targetIndex : activeSlotIndex;
      next[finalIndex] = materialId;

      const nextEmpty = next.findIndex((item) => item === null);
      if (nextEmpty !== -1) {
        setActiveSlotIndex(nextEmpty);
      }
      return next;
    });
  };

  const handleMoveSlot = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= slots.length) return;
    setLastResult(null);
    setSlots((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
    setActiveSlotIndex(target);
  };

  const handleClearSlot = (index: number) => {
    setLastResult(null);
    setSlots((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
    setActiveSlotIndex(index);
  };

  const handleResetAll = () => {
    setIsSimulating(false);
    setSimProgress(0);
    setLastResult(null);
    setSlots([null, null, null, null, null]);
    setActiveSlotIndex(0);
  };

  const handleRunTest = () => {
    if (isSimulating) return;
    setLastResult(null);
    setIsSimulating(true);
    setSimProgress(1);
  };

  useEffect(() => {
    if (!isSimulating) return;

    if (simProgress < 6) {
      const timer = window.setTimeout(() => {
        setSimProgress((p) => p + 1);
      }, 260);
      return () => window.clearTimeout(timer);
    }

    // Simulation finished
    const result = evaluateFilterDesign(slots);
    setLastResult(result);
    setIsSimulating(false);
    if (result.isSuccess && !isCompleted) {
      onComplete();
    }
  }, [isSimulating, simProgress, slots, isCompleted, onComplete]);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Module Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 3 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Rekayasa &amp; Matematika STEM</span>
            <span aria-hidden="true">·</span>
            <span>Target Anggaran: ≤ Rp 10.000</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-1">
            03. Rancang Filtermu
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
            Susun lapisan bahan dari atas ke bawah ke dalam botol bekas, lalu uji kemampuan filtermu
            menjernihkan air sungai keruh (185 NTU) dan berbau deterjen.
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

      {/* Main STEM Lab Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Bottle Cross-Section & Live Test Output */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-[#0F2942]">
              Purwarupa Botol Filter (1,5 L)
            </h2>
            <span className="font-mono-data text-xs font-semibold text-slate-600">
              {filledCount}/5 lapisan terisi
            </span>
          </div>

          {/* Interactive SVG Bottle & Beaker */}
          <div className="bg-[#F6F9FC] border border-slate-200 rounded-xl p-4 flex flex-col items-center">
            <svg
              viewBox="0 0 320 440"
              className="w-full max-w-[300px] h-auto"
              role="img"
              aria-label="Simulasi botol filter air bertingkat"
            >
              {/* Incoming Dirty River Water Stream */}
              <rect x="122" y="8" width="76" height="22" rx="4" fill="#8C6D46" opacity="0.25" />
              <text x="160" y="22" textAnchor="middle" fontSize="10" fill="#573B1A" fontWeight="600">
                Air Sungai Masuk
              </text>
              {isSimulating && (
                <line
                  x1="160"
                  y1="32"
                  x2="160"
                  y2="60"
                  stroke="#8C6D46"
                  strokeWidth="6"
                  strokeDasharray="6 6"
                  className="animate-flow-stream"
                />
              )}

              {/* Bottle Body Outline (Inverted 1.5L bottle) */}
              <path
                d="M72 48 L248 48 L248 258 L184 302 L184 322 L136 322 L136 302 L72 258 Z"
                fill="#FFFFFF"
                stroke="#475569"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              {/* 5 Interactive Layer Regions inside bottle */}
              {slots.map((matId, idx) => {
                const y = 62 + idx * 42;
                const height = 40;
                const isSelected = idx === activeSlotIndex;
                const mat = matId ? MATERIAL_MAP[matId] : null;
                const waterReached = isSimulating && simProgress > idx;

                return (
                  <g
                    key={idx}
                    onClick={() => setActiveSlotIndex(idx)}
                    className="cursor-pointer"
                  >
                    {/* Slot Background */}
                    <rect
                      x="78"
                      y={y}
                      width="164"
                      height={height}
                      rx="4"
                      fill={mat ? mat.colorHex : '#F8FAFC'}
                      opacity={mat ? 0.92 : 1}
                      stroke={isSelected ? '#0284C7' : '#CBD5E1'}
                      strokeWidth={isSelected ? '2.5' : '1'}
                      strokeDasharray={mat ? undefined : '4 3'}
                    />

                    {/* Subtle Material Texture Details */}
                    {mat?.id === 'kerikil' && (
                      <g fill="#475569" opacity="0.6">
                        <ellipse cx="100" cy={y + 20} rx="12" ry="8" />
                        <ellipse cx="136" cy={y + 18} rx="13" ry="9" />
                        <ellipse cx="174" cy={y + 22} rx="12" ry="8" />
                        <ellipse cx="214" cy={y + 19} rx="13" ry="8" />
                      </g>
                    )}

                    {mat?.id === 'pasir_kasar' && (
                      <g fill="#92400E" opacity="0.45">
                        {[92, 114, 136, 158, 180, 202, 224].map((cx) => (
                          <g key={cx}>
                            <circle cx={cx} cy={y + 13} r="3" />
                            <circle cx={cx + 6} cy={y + 27} r="3" />
                          </g>
                        ))}
                      </g>
                    )}

                    {mat?.id === 'pasir_halus' && (
                      <g fill="#A16207" opacity="0.4">
                        {[90, 108, 126, 144, 162, 180, 198, 216, 230].map((cx) => (
                          <g key={cx}>
                            <circle cx={cx} cy={y + 12} r="1.6" />
                            <circle cx={cx - 4} cy={y + 22} r="1.6" />
                            <circle cx={cx + 3} cy={y + 30} r="1.6" />
                          </g>
                        ))}
                      </g>
                    )}

                    {mat?.id === 'arang_aktif' && (
                      <g fill="#0F172A" opacity="0.75">
                        <rect x="92" y={y + 8} width="26" height="10" rx="2" />
                        <rect x="132" y={y + 20} width="32" height="10" rx="2" />
                        <rect x="180" y={y + 9} width="28" height="10" rx="2" />
                        <rect x="212" y={y + 22} width="20" height="10" rx="2" />
                      </g>
                    )}

                    {mat?.id === 'kapas' && (
                      <path
                        d={`M86 ${y + 18} Q115 ${y + 10} 145 ${y + 20} T205 ${y + 18} T235 ${y + 20}`}
                        fill="none"
                        stroke="#94A3B8"
                        strokeWidth="2"
                      />
                    )}

                    {/* Water Percolation Overlay during simulation */}
                    {waterReached && (
                      <rect
                        x="78"
                        y={y}
                        width="164"
                        height={height}
                        rx="4"
                        fill={idx < 2 ? '#8C6D46' : '#38BDF8'}
                        opacity="0.28"
                      />
                    )}

                    {/* Layer Label Pill-less Tag */}
                    <rect
                      x="104"
                      y={y + 10}
                      width="112"
                      height="20"
                      rx="4"
                      fill="#FFFFFF"
                      opacity="0.9"
                    />
                    <text
                      x="160"
                      y={y + 24}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="#0F2942"
                    >
                      {mat ? `${idx + 1}. ${mat.shortName}` : `${idx + 1}. Kosong`}
                    </text>
                  </g>
                );
              })}

              {/* Dripping Water into Beaker */}
              {(isSimulating && simProgress >= 5) && (
                <g>
                  <circle cx="160" cy="336" r="4.5" fill="#0284C7" className="animate-water-drip" />
                </g>
              )}

              {/* Bottom Beaker (Gelas Penampung) */}
              <path
                d="M104 342 L104 422 Q104 432 114 432 L206 432 Q216 432 216 422 L216 342"
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="2.5"
              />
              {/* Filtered Water Output Fill */}
              {(lastResult || (isSimulating && simProgress >= 5)) && (
                <path
                  d="M107 374 L107 421 Q107 429 115 429 L205 429 Q213 429 213 421 L213 374 Z"
                  fill={lastResult ? lastResult.waterColorHex : '#BAE6FD'}
                  opacity="0.9"
                />
              )}
              <text x="160" y="408" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F2942">
                {lastResult
                  ? `Hasil: ${lastResult.turbidityNtu} NTU`
                  : isSimulating
                    ? 'Menyaring...'
                    : 'Gelas Penampung'}
              </text>
            </svg>
          </div>

          {/* Primary Simulation Button */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRunTest}
              disabled={isSimulating || filledCount === 0}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 disabled:bg-slate-300 disabled:text-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[44px]"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>{isSimulating ? 'Mengalirkan Air...' : 'Uji Aliran Air Sungai'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors min-h-[44px]"
              aria-label="Kosongkan susunan filter"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulang</span>
            </button>
          </div>
        </div>

        {/* Right Zone: Layer Builder Controls + Budget + Evaluation Results */}
        <div className="lg:col-span-7 space-y-6">
          {/* Layer Slot Sequencer */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2942]">
                  Susunan Lapisan &amp; Rincian Biaya
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pilih posisi lapisan (1–5), lalu klik bahan murah yang ingin dipasang.
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-slate-500">Total Anggaran Bahan</p>
                <p
                  className={`font-mono-data text-lg font-bold ${
                    currentCost <= 10000 ? 'text-[#0F2942]' : 'text-amber-800'
                  }`}
                >
                  Rp {currentCost.toLocaleString('id-ID')}{' '}
                  <span className="text-xs font-normal text-slate-500">/ maks Rp 10.000</span>
                </p>
              </div>
            </div>

            {/* 5 Slots List */}
            <div className="space-y-2">
              {slots.map((matId, idx) => {
                const mat = matId ? MATERIAL_MAP[matId] : null;
                const isSelected = idx === activeSlotIndex;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveSlotIndex(idx)}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-sky-50/70 border-sky-600'
                        : 'bg-[#F6F9FC] border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">{SLOT_POSITIONS[idx]}</p>
                      <p className="font-display font-semibold text-sm text-[#0F2942] mt-0.5">
                        {mat ? (
                          <>
                            {mat.name}{' '}
                            <span className="font-mono-data text-xs font-normal text-slate-500">
                              · Rp {mat.costRp.toLocaleString('id-ID')}
                            </span>
                          </>
                        ) : (
                          <span className="text-slate-400 font-normal">
                            Belum diisi — klik salah satu bahan di bawah
                          </span>
                        )}
                      </p>
                    </div>

                    {mat && (
                      <div
                        className="flex items-center gap-1 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => handleMoveSlot(idx, 'up')}
                          disabled={idx === 0}
                          className="p-2 rounded-lg text-slate-600 hover:bg-white disabled:opacity-30 transition-colors"
                          aria-label={`Pindahkan ${mat.shortName} ke atas`}
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveSlot(idx, 'down')}
                          disabled={idx === slots.length - 1}
                          className="p-2 rounded-lg text-slate-600 hover:bg-white disabled:opacity-30 transition-colors"
                          aria-label={`Pindahkan ${mat.shortName} ke bawah`}
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleClearSlot(idx)}
                          className="p-2 rounded-lg text-slate-600 hover:text-red-700 hover:bg-white transition-colors"
                          aria-label={`Hapus ${mat.shortName}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Available Materials Palette */}
            <div className="pt-2 space-y-2.5">
              <p className="text-xs font-semibold text-slate-500">
                Tambah Bahan ke Slot Terpilih (Lapisan {activeSlotIndex + 1}):
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {FILTER_MATERIALS.map((mat) => (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => handlePickMaterial(mat.id)}
                    className="text-left p-3 rounded-xl border border-slate-200 bg-white hover:border-sky-600 hover:bg-sky-50/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[44px]"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-sm border border-slate-300 shrink-0"
                        style={{ backgroundColor: mat.colorHex }}
                      />
                      <span className="font-display font-semibold text-xs text-[#0F2942] truncate">
                        {mat.shortName}
                      </span>
                    </div>
                    <p className="font-mono-data text-xs text-slate-500 mt-1">
                      Rp {mat.costRp.toLocaleString('id-ID')}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Test Output & Engineering Feedback */}
          {lastResult ? (
            <div
              className={`bg-white border rounded-2xl p-6 space-y-5 ${
                lastResult.isSuccess ? 'border-emerald-300' : 'border-amber-300'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  {lastResult.isSuccess ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
                  )}
                  <div>
                    <p className="text-xs font-medium text-slate-500">Hasil Pengujian Laboratorium</p>
                    <h3 className="font-display text-lg font-bold text-[#0F2942]">
                      {lastResult.headline}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Numeric Telemetry Readouts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#F6F9FC] border border-slate-200">
                  <p className="text-xs text-slate-500">Kekeruhan Akhir</p>
                  <p className="font-mono-data text-lg font-bold text-[#0F2942] mt-0.5">
                    {lastResult.turbidityNtu} NTU
                  </p>
                  <p className="text-xs text-slate-500">Awal: 185 NTU</p>
                </div>

                <div className="p-3 rounded-xl bg-[#F6F9FC] border border-slate-200">
                  <p className="text-xs text-slate-500">Kejernihan</p>
                  <p className="font-mono-data text-lg font-bold text-[#0F2942] mt-0.5">
                    {lastResult.clarityPercent}%
                  </p>
                  <p className="text-xs text-slate-500">Target: ≥ 95%</p>
                </div>

                <div className="p-3 rounded-xl bg-[#F6F9FC] border border-slate-200">
                  <p className="text-xs text-slate-500">Aroma &amp; pH</p>
                  <p className="text-sm font-bold text-[#0F2942] mt-1 leading-tight">
                    {lastResult.odorLabel}
                  </p>
                  <p className="font-mono-data text-xs text-slate-500 mt-0.5">
                    pH {lastResult.ph.toFixed(1).replace('.', ',')}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#F6F9FC] border border-slate-200">
                  <p className="text-xs text-slate-500">Laju Aliran</p>
                  <p className="text-sm font-bold text-[#0F2942] mt-1 leading-tight">
                    {lastResult.flowRateLabel}
                  </p>
                  <p className="font-mono-data text-xs text-slate-500 mt-0.5">
                    Rp {lastResult.totalCostRp.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>

              {/* Engineering Feedback Notes */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500">
                  Evaluasi &amp; Saran Perbaikan Rekayasa:
                </p>
                <ul className="space-y-2">
                  {lastResult.engineeringFeedback.map((msg, i) => (
                    <li
                      key={i}
                      className="text-sm text-slate-700 leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-sky-600 font-bold mt-0.5">•</span>
                      <span>{msg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex items-start gap-4">
              <Droplets className="w-6 h-6 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-base font-bold text-[#0F2942]">
                  Siap Menguji Rancanganmu?
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Susun lapisan bahan di atas sesuai pemahamanmu dari Bagian 2 (mulai dari bahan
                  berpori besar di lapisan paling atas hingga penahan halus di dasar leher botol),
                  lalu tekan <span className="font-semibold text-[#0F2942]">Uji Aliran Air Sungai</span>.
                </p>
              </div>
            </div>
          )}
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
          onClick={() => onNavigate('kuis')}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 transition-colors min-h-[44px]"
        >
          <span>Lanjut ke Bagian 4: Kuis Air Jernih</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </main>
  );
}
