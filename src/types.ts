export type SectionId = 'misteri' | 'lapisan' | 'rancang' | 'kuis';
export type ViewId = 'beranda' | SectionId;

export interface SectionInfo {
  id: SectionId;
  order: string;
  title: string;
  subtitle: string;
  stemFocus: string;
  durationLabel: string;
  actionLabel: string;
}

export interface RiverSample {
  id: string;
  code: string;
  name: string;
  location: string;
  waterColorHex: string;
  turbidityNtu: number;
  ph: number;
  dissolvedOxygenMgL: number;
  odorLevel: string;
  statusLabel: 'Tercemar Berat' | 'Tercemar Sedang' | 'Air Bersih Standar';
  isPolluted: boolean;
  pollutantSource: string;
  particles: Array<{
    id: string;
    label: string;
    category: 'Fisika' | 'Kimia' | 'Biologi';
    sizeLabel: string;
    description: string;
  }>;
  scientificNote: string;
}

export interface PollutionIndicator {
  id: string;
  category: 'Fisika' | 'Kimia' | 'Biologi';
  parameter: string;
  riverValue: string;
  cleanStandard: string;
  explanation: string;
}

export type FilterMaterialId = 'kerikil' | 'pasir_kasar' | 'pasir_halus' | 'arang_aktif' | 'kapas';

export interface FilterMaterial {
  id: FilterMaterialId;
  name: string;
  shortName: string;
  costRp: number;
  poreSizeLabel: string;
  poreRank: number; // 1 = largest (top), 5 = smallest (bottom)
  mechanism: 'Filtrasi Mekanis' | 'Adsorpsi Kimiawi' | 'Penahan Serat Halus';
  roleSummary: string;
  detailedExplanation: string;
  trapsDescription: string;
  colorHex: string;
  patternAccentHex: string;
  turbidityReduction: number;
  odorReduction: number;
  flowImpact: string;
}

export interface SimulationResult {
  turbidityNtu: number;
  clarityPercent: number;
  odorScore: number; // 0 (tidak berbau) - 100 (bau menyengat)
  odorLabel: string;
  ph: number;
  flowRateLabel: 'Lancar' | 'Sedang' | 'Lambat / Tersumbat';
  totalCostRp: number;
  waterColorHex: string;
  isSuccess: boolean;
  headline: string;
  engineeringFeedback: string[];
  layerLogs: Array<{
    slotIndex: number;
    materialName: string;
    effectNote: string;
  }>;
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
