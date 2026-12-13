export type AnatomyCategory =
  | 'bone'
  | 'foramen'
  | 'process'
  | 'suture'
  | 'fossa'
  | 'muscle'
  | 'triangle'
  | 'meninges'
  | 'sinus';

export type AnatomySubgroup =
  | 'Neurocranium'
  | 'Viscerocranium'
  | 'Accessory & Cervical'
  | 'Anterior Cranial Fossa'
  | 'Middle Cranial Fossa'
  | 'Posterior Cranial Fossa'
  | 'External Base & Face'
  | 'Sutures & Craniometry'
  | 'Processes & Ridges'
  | 'Scalp & Facial Expression'
  | 'Mastication'
  | 'Suprahyoid & Infrahyoid'
  | 'Lateral & Posterior Neck'
  | 'Neck Triangles & Fascia'
  | 'Cranial Meninges & Dural Folds'
  | 'Dural Venous Sinuses';

export type CameraPresetId =
  | 'anterior'
  | 'lateral'
  | 'superior'
  | 'posterior'
  | 'inferior'
  | 'internal'
  | 'meninges'
  | 'neck';

export type RenderMaterialMode = 'ivory' | 'colored' | 'xray';

export interface ForamenContent {
  structure: string;
  type: 'CN' | 'Artery' | 'Vein' | 'Other';
  note?: string;
}

export interface MuscleDetails {
  origin: string;
  insertion: string;
  action: string;
  innervation: string;
  bloodSupply: string;
  layerOrTriangle?: string;
}

export interface AnatomyItem {
  id: string;
  name: string;
  latinName?: string;
  category: AnatomyCategory;
  subgroup: AnatomySubgroup;
  boneId?: string;
  highYield: boolean;
  summary: string;
  identificationTip: string;
  clinicalPearl: string;
  articulations?: string[];
  partsAndFeatures?: string[];
  contents?: ForamenContent[];
  muscleDetails?: MuscleDetails;
  pinPosition: [number, number, number];
  pinNormal?: [number, number, number];
  recommendedView: CameraPresetId;
  requiresCutaway?: boolean;
  requiresHideMandible?: boolean;
  requiresHideSpine?: boolean;
  muscleGroup?: 'scalp' | 'mastication' | 'neck';
  colorHex?: string;
}

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  latinView: string;
  position: [number, number, number];
  target: [number, number, number];
  suggestCutaway?: boolean;
  suggestHideMandible?: boolean;
  suggestHideSpine?: boolean;
  suggestMeninges?: boolean;
}

export interface QuizQuestion {
  id: string;
  targetItem: AnatomyItem;
  promptType:
    | 'identify_pin'
    | 'foramen_contents'
    | 'muscle_innervation'
    | 'triangle_anatomy'
    | 'meninges_clinical'
    | 'clinical_vignette';
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface StudyProgress {
  masteredIds: string[];
  flaggedIds: string[];
  quizTotalAnswered: number;
  quizCorrect: number;
  bestStreak: number;
  missedIds: string[];
}
