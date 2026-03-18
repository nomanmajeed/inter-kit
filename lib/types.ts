export type Difficulty = "Core" | "Advanced" | "Systems";

export type PracticeMode = "Read" | "Flashcards" | "Mock Interview" | "Quiz";

export type InterviewQuestion = {
  id: string;
  roleSlug: string;
  topic: string;
  question: string;
  shortAnswer: string;
  idealAnswer: string[];
  followUps: string[];
  tags: string[];
  difficulty: Difficulty;
};

export type InterviewRole = {
  slug: string;
  name: string;
  summary: string;
  targetCompanies: string[];
  focusAreas: string[];
  questions: InterviewQuestion[];
};
