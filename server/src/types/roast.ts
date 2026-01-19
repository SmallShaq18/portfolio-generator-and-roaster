// shared/types/roast.ts (use in both frontend and backend)

export type RoastMode = "normal" | "meme";
export type RoastIntensity = "polite" | "medium" | "savage";

export interface RoastInput {
  code: string;
  language?: string;
  context?: string;
  mode?: RoastMode;
  intensity?: RoastIntensity;
}

export interface RoastIssue {
  id: string;
  severity: "low" | "medium" | "high";
  text: string;
  lineStart?: number;
  lineEnd?: number;
}

export interface RoastResponse {
  summary: string;
  cringeScore: number;
  positives: string[];
  issues: RoastIssue[];
  priorities: string[];
  detectedLanguage?: string;
  timestamp: number;
}

export interface RoastHistory {
  id: string;
  input: RoastInput;
  response: RoastResponse;
  timestamp: number;
}