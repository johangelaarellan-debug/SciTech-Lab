export type ModuleId = 'knowledge' | 'method' | 'ecohouse' | 'business' | 'games';

export type BadgeId =
  | 'epistemic_explorer'
  | 'method_architect'
  | 'eco_engineer'
  | 'ethical_strategist'
  | 'playful_master';

export interface BadgeDefinition {
  id: BadgeId;
  title: string;
  subtitle: string;
  module: ModuleId;
  requirement: string;
  accentColor: 'cyan' | 'emerald' | 'amber' | 'slate';
}

export interface KnowledgeQuiz {
  question: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface KnowledgeCardItem {
  id: 'cotidiano' | 'religioso' | 'filosofico' | 'cientifico';
  title: string;
  tagline: string;
  summary: string;
  characteristics: string[];
  realExamples: string[];
  accent: 'amber' | 'slate' | 'cyan' | 'emerald';
  quiz: KnowledgeQuiz;
}

export interface TimelineEra {
  id: string;
  period: string;
  title: string;
  keyFigures: string;
  scienceFocus: string;
  researchFocus: string;
  techOutput: string;
  impactSummary: string;
}

export interface ComparisonRow {
  criterion: string;
  leftTitle: string;
  leftDetail: string;
  rightTitle: string;
  rightDetail: string;
}

export type ResearchTypeId = 'cualitativa' | 'cuantitativa' | 'mixta';

export interface ProjectScenario {
  id: string;
  title: string;
  context: string;
  observationClues: string[];
  problemOptions: {
    id: string;
    label: string;
    isWellDefined: boolean;
    feedback: string;
  }[];
  objectiveOptions: {
    id: string;
    label: string;
    isMeasurable: boolean;
    feedback: string;
  }[];
  hypothesisOptions: {
    id: string;
    label: string;
    isTestable: boolean;
    feedback: string;
  }[];
  researchTypes: Record<
    ResearchTypeId,
    {
      name: string;
      method: string;
      insight: string;
      sampleData: { label: string; value: number }[];
      unit: string;
    }
  >;
  conclusionOptions: {
    id: string;
    label: string;
    isValid: boolean;
    feedback: string;
  }[];
}

export interface EthicsCriterion {
  id: string;
  title: string;
  description: string;
  riskIfMissing: string;
}

export interface BusinessOption {
  id: string;
  title: string;
  techCategory: string;
  cost: number;
  description: string;
  kpiDelta: {
    organization: number;
    timeSaved: number;
    customerSatisfaction: number;
    ethicalRisk: number;
  };
  consequence: string;
  isBalanced: boolean;
}

export interface BusinessRound {
  id: string;
  area: string;
  crisisSymptom: string;
  prompt: string;
  options: BusinessOption[];
}

export type BlitzCategory = 'cotidiano' | 'religioso' | 'filosofico' | 'cientifico' | 'riesgo';

export interface BlitzQuestion {
  id: string;
  scenario: string;
  correctCategory: BlitzCategory;
  explanation: string;
}

export interface WordSearchEntry {
  word: string;
  topic: string;
  definition: string;
  row: number;
  col: number;
  dir: 'H' | 'V';
}

export interface MemoryPairItem {
  id: string;
  concept: string;
  application: string;
  lesson: string;
}
