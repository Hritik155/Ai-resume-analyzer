export interface ResumeAnalysis {
  atsScore: number;
  skillGaps: string[];
  matchedSkills: string[];
  suggestions: string[];
  fileName: string;
}

export interface AnalysisError {
  message: string;
  retryCount: number;
}
