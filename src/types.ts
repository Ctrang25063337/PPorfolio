export type PageRoute = 'cover' | 'home' | 'projects' | 'project-detail' | 'reflection';

export interface EvidenceLink {
  id: string;
  label: string;
  url: string;
}

export interface StepTable {
  headers: string[];
  rows: string[][];
}

export interface PracticeStep {
  id: string;
  number: string;
  title: string;
  /** Supports **bold** inline syntax for exact emphasis matching original handouts */
  description: string;
  evidenceImage?: string;
  evidenceCaption?: string;
  evidenceImages?: { src: string; caption?: string }[];
  links?: EvidenceLink[];
  table?: StepTable;
  tableNote?: string;
  references?: string[];
}

export interface AttachedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  dataUrl: string;
  addedAt: string;
}

export interface ProjectItem {
  id: string;
  week: number;
  code: string; // e.g., "1.4"
  zhLabel: string; // e.g., "第一周"
  title: string;
  shortNavTitle: string;
  subtitle: string;
  shortCategory: string;
  updatedDate: string;
  coverImage?: string;
  coverCaption?: string;
  hasCustomSvgPlate?: boolean;
  objectives: string[];
  steps: PracticeStep[];
  conclusion: string;
  toolsUsed: string[];
  attachedFiles?: AttachedFile[];
  submissionLinks?: EvidenceLink[];
}

export interface ProfileData {
  name: string;
  sealChar: string;
  studentId: string;
  major: string;
  universityShort: string;
  universityFull: string;
  courseCode: string;
  courseName: string;
  classCode: string;
  semester: string;
  email: string;
  portraitUrl: string;
  welcomeLead: string;
  aboutParagraph: string;
  learningGoalsIntro: string;
  learningGoals: string[];
  longTermDirection: string;
  portfolioPurposeParagraph: string;
}

export interface ReflectionData {
  experienceParagraphs: string[];
  favoriteHighlightTitle: string;
  favoriteHighlightBody: string;
  keySkills: {
    id: string;
    weekCode: string;
    skill: string;
    insight: string;
  }[];
  challenges: {
    id: string;
    challenge: string;
    solution: string;
  }[];
  futureDirection: string;
}

export interface PortfolioState {
  profile: ProfileData;
  projects: ProjectItem[];
  reflection: ReflectionData;
}
