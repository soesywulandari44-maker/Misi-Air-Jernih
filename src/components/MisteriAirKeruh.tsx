import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  FlaskConical,
  Microscope,
} from 'lucide-react';
import { POLLUTION_INDICATORS, RIVER_SAMPLES } from '../data/mpiData';
import type { ViewId } from '../types';

interface MisteriAirKeruhProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (view: ViewId) => void;
}

const DIAGNOSIS_OPTIONS = [
  {
    id: 'lumpur',
    label: 'Lumpur, daun, dan mikroplastik yang membuat kekeruhan tinggi (185 NTU)',
    correct: true,
  },
  {
    id: 'deterjen',
    label: 'Limbah deterjen kantin yang menyebabkan busa, bau menyengat, dan pH basa (8,9)',
    correct: true,
  },
  {
    id: 'organik',
    label: 'Pembusukan sampah organik oleh bakteri yang menurunkan oksigen terlarut (DO 2,4 mg/L)',
    correct: true,
  },
  {
    id: 'garam',
    label: 'Air laut pasang yang membuat air sungai terasa asin seperti samudra',
    correct: false,
  },
];

export function MisteriAirKeruh({
  isCompleted,
  onComplete,
  onNavigate,
}: MisteriAirKeruhProps) {
  const [selectedSampleId, setSelectedSampleId] = useState<string>(RIVER_SAMPLES[0].id);
  const [inspectedIds, setInspectedIds] = useState<string[]>([RIVER_SAMPLES[0].id]);
  const [selectedDiagnosis, setSelectedDiagnosis] = useState<string[]>(
    isCompleted ? ['lumpur', 'deterjen', 'organik'] : []
  );
  const [diagnosisChecked, setDiagnosisChecked] = useState<boolean>(isCompleted);
  const [diagnosisFeedback, setDiagnosisFeedback] = useState<string>(
    isCompleted
      ? 'Tepat! Kamu telah mengidentifikasi ketiga sumber pencemaran utama di sungai belakang sekolah.'
      : ''
  );

  const currentSample =
    RIVER_SAMPLES.find((s) => s.id === selectedSampleId) ?? RIVER_SAMPLES[0];

  const handleSelectSample = (sampleId: string) => {
    setSelectedSampleId(sampleId);
    if (!inspectedIds.includes(sampleId)) {
      setInspectedIds((prev) => [...prev, sampleId]);
    }
  };

  const toggleDiagnosis = (id: string) => {
    setDiagnosisChecked(false);
    setDiagnosisFeedback('');
    setSelectedDiagnosis((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleVerifyDiagnosis = () => {
    const correctIds = DIAGNOSIS_OPTIONS.filter((d) => d.correct).map((d) => d.id);
    const hasWrong = selectedDiagnosis.some(
      (id) => !DIAGNOSIS_OPTIONS.find((d) => d.id === id)?.correct
    );
    const hasAllCorrect = correctIds.every((id) => selectedDiagnosis.includes(id));

    setDiagnosisChecked(true);
    if (!hasWrong && hasAllCorrect) {
      setDiagnosisFeedback(
        'Tepat! Ketiga penyebab tersebut membuat air sungai keruh, berbau, dan kekurangan oksigen. Bagian 1 selesai.'
      );
      onComplete();
    } else if (hasWrong) {
      setDiagnosisFeedback(
        'Periksa kembali: sungai di belakang sekolah tercemar limbah darat (lumpur, deterjen, sampah organik), bukan air laut asin.'
      );
    } else {
      setDiagnosisFeedback(
        'Masih ada penyebab pencemaran yang belum dipilih. Periksa kembali Sampel A, B, dan C.'
      );
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Module Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 1 dari 4</span>
            <span aria-hidden="true">·</span>
            <span>Investigasi Sains</span>
            <span aria-hidden="true">·</span>
            <span>Sampel diperiksa: {inspectedIds.length}/4</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-1">
            01. Misteri Air Keruh
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
            Periksa empat sampel air di laboratorium sekolah untuk menemukan apa saja zat pencemar
            yang membuat sungai keruh dan berbau.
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

      {/* Sample Selector Tabs */}
      <section aria-label="Pemilih sampel air sungai" className="space-y-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {RIVER_SAMPLES.map((sample) => {
            const isSelected = sample.id === selectedSampleId;
            const isInspected = inspectedIds.includes(sample.id);
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectSample(sample.id)}
                className={`text-left p-4 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isSelected
                    ? 'bg-white border-sky-600 ring-1 ring-sky-600'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-data text-xs font-semibold text-sky-700">
                    {sample.code}
                  </span>
                  {isInspected && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Diperiksa</span>
                    </span>
                  )}
                </div>
                <p className="font-display font-semibold text-sm text-[#0F2942] mt-1.5 leading-snug">
                  {sample.name}
                </p>
                <p className="text-xs text-slate-500 mt-1 truncate">{sample.location}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Zone Inspection Stage */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Visual Lab Beaker & Microscopic View */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
              <FlaskConical className="w-4 h-4 text-sky-600" />
              <span>Pengamatan Gelas Uji &amp; Sensor</span>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                currentSample.isPolluted ? 'text-amber-800' : 'text-emerald-700'
              }`}
            >
              {currentSample.isPolluted ? (
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              <span>{currentSample.statusLabel}</span>
            </span>
          </div>

          {/* Interactive Lab Beaker SVG */}
          <div className="bg-[#F6F9FC] border border-slate-200 rounded-xl p-4 flex flex-col items-center">
            <svg
              viewBox="0 0 260 220"
              className="w-full max-w-[260px] h-auto"
              role="img"
              aria-label={`Visualisasi gelas uji ${currentSample.name}`}
            >
              {/* Lab Stand Base */}
              <rect x="30" y="198" width="200" height="8" rx="4" fill="#CBD5E1" />

              {/* Beaker Glass Outline */}
              <path
                d="M65 36 L65 184 Q65 196 77 196 L183 196 Q195 196 195 184 L195 36"
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="3"
              />
              {/* Beaker Lip */}
              <path
                d="M58 36 L65 36 M195 36 L202 36"
                stroke="#64748B"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Water Body */}
              <path
                d="M68 72 L68 183 Q68 193 78 193 L182 193 Q192 193 192 183 L192 72 Z"
                fill={currentSample.waterColorHex}
                opacity="0.88"
              />
              {/* Water Surface Meniscus */}
              <ellipse
                cx="130"
                cy="72"
                rx="62"
                ry="6"
                fill={currentSample.waterColorHex}
                stroke="#475569"
                strokeWidth="1"
                opacity="0.95"
              />

              {/* Visual Pollutant Particles based on Sample */}
              {currentSample.id === 'sampel-a' && (
                <g>
                  <circle cx="95" cy="110" r="4" fill="#451A03" opacity="0.65" />
                  <circle cx="145" cy="130" r="5" fill="#78350F" opacity="0.7" />
                  <circle cx="115" cy="155" r="3.5" fill="#451A03" opacity="0.6" />
                  <circle cx="165" cy="100" r="3" fill="#92400E" opacity="0.7" />
                  <rect x="85" y="170" width="14" height="5" rx="2" fill="#3F6212" opacity="0.7" />
                  <rect x="135" y="178" width="22" height="6" rx="3" fill="#451A03" opacity="0.55" />
                  <polygon points="160,145 170,149 164,157" fill="#E2E8F0" opacity="0.85" />
                </g>
              )}

              {currentSample.id === 'sampel-b' && (
                <g>
                  {/* Detergent Foam Bubbles on surface */}
                  <circle cx="88" cy="70" r="7" fill="#FFFFFF" opacity="0.9" />
                  <circle cx="102" cy="69" r="9" fill="#FFFFFF" opacity="0.9" />
                  <circle cx="120" cy="70" r="6" fill="#FFFFFF" opacity="0.85" />
                  <circle cx="148" cy="69" r="8" fill="#FFFFFF" opacity="0.9" />
                  <circle cx="168" cy="71" r="6" fill="#FFFFFF" opacity="0.85" />
                  {/* Dissolved chemical dots */}
                  <circle cx="105" cy="120" r="3" fill="#FEF08A" opacity="0.8" />
                  <circle cx="150" cy="145" r="3" fill="#FEF08A" opacity="0.8" />
                  <circle cx="125" cy="165" r="2.5" fill="#FEF08A" opacity="0.8" />
                </g>
              )}

              {currentSample.id === 'sampel-c' && (
                <g>
                  {/* Dark organic sediment + bacteria colonies */}
                  <ellipse cx="130" cy="186" rx="54" ry="5" fill="#292524" opacity="0.75" />
                  <circle cx="100" cy="115" r="2.5" fill="#84CC16" opacity="0.85" />
                  <circle cx="106" cy="118" r="2" fill="#84CC16" opacity="0.85" />
                  <circle cx="152" cy="135" r="2.5" fill="#84CC16" opacity="0.85" />
                  <circle cx="158" cy="131" r="2" fill="#84CC16" opacity="0.85" />
                  <circle cx="125" cy="155" r="3" fill="#D9F99D" opacity="0.7" />
                  {/* Gas bubbles rising */}
                  <circle cx="115" cy="95" r="3" fill="#E2E8F0" opacity="0.65" />
                  <circle cx="140" cy="105" r="2.5" fill="#E2E8F0" opacity="0.65" />
                </g>
              )}

              {currentSample.id === 'sampel-d' && (
                <g>
                  <path
                    d="M84 112 Q105 106 126 112 T168 112"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    opacity="0.55"
                  />
                  <path
                    d="M90 145 Q115 139 140 145 T174 145"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    opacity="0.45"
                  />
                </g>
              )}

              {/* Measurement Scale Ticks */}
              <line x1="72" y1="100" x2="84" y2="100" stroke="#334155" strokeWidth="1.5" />
              <line x1="72" y1="130" x2="88" y2="130" stroke="#334155" strokeWidth="1.5" />
              <line x1="72" y1="160" x2="84" y2="160" stroke="#334155" strokeWidth="1.5" />
              <text x="92" y="134" fontSize="10" fill="#1E293B" fontWeight="600">
                250 mL
              </text>
            </svg>

            <p className="text-xs text-slate-500 mt-2 text-center">
              Lokasi: {currentSample.location}
            </p>
          </div>

          {/* Sensor Metrics Table */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-[#F6F9FC] border border-slate-200">
              <p className="text-xs text-slate-500">Kekeruhan</p>
              <p className="font-mono-data text-lg font-bold text-[#0F2942] mt-0.5">
                {currentSample.turbidityNtu} NTU
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Standar bersih: ≤ 5 NTU</p>
            </div>

            <div className="p-3 rounded-xl bg-[#F6F9FC] border border-slate-200">
              <p className="text-xs text-slate-500">Derajat Keasaman (pH)</p>
              <p className="font-mono-data text-lg font-bold text-[#0F2942] mt-0.5">
                pH {currentSample.ph.toFixed(1).replace('.', ',')}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Standar netral: 6,5 – 7,5</p>
            </div>

            <div className="p-3 rounded-xl bg-[#F6F9FC] border border-slate-200">
              <p className="text-xs text-slate-500">Oksigen Terlarut (DO)</p>
              <p className="font-mono-data text-lg font-bold text-[#0F2942] mt-0.5">
                {currentSample.dissolvedOxygenMgL.toFixed(1).replace('.', ',')} mg/L
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Butuh ikan: ≥ 5,0 mg/L</p>
            </div>

            <div className="p-3 rounded-xl bg-[#F6F9FC] border border-slate-200">
              <p className="text-xs text-slate-500">Aroma / Bau</p>
              <p className="text-sm font-bold text-[#0F2942] mt-1 leading-snug">
                {currentSample.odorLevel}
              </p>
            </div>
          </div>
        </div>

        {/* Right Zone: Microscopic Findings & Scientific Context */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
              <Microscope className="w-4 h-4 text-sky-600" />
              <span>Temuan Mikroskopis &amp; Sumber Pencemar: {currentSample.code}</span>
            </div>

            <div className="p-4 rounded-xl bg-[#F6F9FC] border border-slate-200">
              <p className="text-xs font-semibold text-slate-500">Asal Pencemaran</p>
              <p className="text-sm text-[#0F2942] font-medium mt-1 leading-relaxed">
                {currentSample.pollutantSource}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#0F2942]">
                Partikel &amp; Zat yang Terdeteksi
              </h3>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {currentSample.particles.map((particle) => (
                  <div key={particle.id} className="p-4 bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-semibold text-sm text-[#0F2942]">
                        {particle.label}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        Indikator {particle.category} · Ukuran {particle.sizeLabel}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {particle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <p className="text-sm text-slate-700 leading-relaxed">
                <span className="font-semibold text-[#0F2942]">Catatan Ilmiah: </span>
                {currentSample.scientificNote}
              </p>
            </div>
          </div>

          {/* 3 Pollution Indicator Summary Table */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#0F2942]">
              Ringkasan 3 Indikator Pencemaran Air (IPA Kelas VII)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2.5 pr-4 font-semibold">Indikator</th>
                    <th className="py-2.5 pr-4 font-semibold">Kondisi Sungai</th>
                    <th className="py-2.5 font-semibold">Batas Air Bersih</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {POLLUTION_INDICATORS.map((ind) => (
                    <tr key={ind.id}>
                      <td className="py-3 pr-4 align-top">
                        <p className="font-semibold text-[#0F2942]">{ind.category}</p>
                        <p className="text-xs text-slate-500">{ind.parameter}</p>
                      </td>
                      <td className="py-3 pr-4 align-top font-mono-data text-xs text-amber-800">
                        {ind.riverValue}
                      </td>
                      <td className="py-3 align-top font-mono-data text-xs text-emerald-700">
                        {ind.cleanStandard}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Diagnosis Checkpoint to Complete Bagian 1 */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-[#0F2942]">
            Kesimpulan Investigasi: Mengapa Air Sungai Belakang Sekolah Keruh &amp; Berbau?
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Pilih seluruh pernyataan yang benar berdasarkan hasil pemeriksaan sampel di atas untuk
            menuntaskan Bagian 1.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {DIAGNOSIS_OPTIONS.map((opt) => {
            const checked = selectedDiagnosis.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleDiagnosis(opt.id)}
                className={`text-left p-4 rounded-xl border flex items-start gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  checked
                    ? 'bg-sky-50/70 border-sky-600 text-[#0F2942]'
                    : 'bg-[#F6F9FC] border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border shrink-0 text-xs font-bold ${
                    checked
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-white border-slate-300 text-transparent'
                  }`}
                >
                  ✓
                </span>
                <span className="text-sm leading-snug">{opt.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={handleVerifyDiagnosis}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 min-h-[44px]"
          >
            Periksa Kesimpulan Investigasi
          </button>

          {diagnosisChecked && diagnosisFeedback && (
            <p
              className={`text-sm font-medium ${
                isCompleted ? 'text-emerald-700' : 'text-amber-800'
              }`}
            >
              {diagnosisFeedback}
            </p>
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
          onClick={() => onNavigate('lapisan')}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 transition-colors min-h-[44px]"
        >
          <span>Lanjut ke Bagian 2: Kenali Lapisan Filter</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </main>
  );
}
