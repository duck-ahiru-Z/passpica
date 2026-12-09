export type CourseLevel = 'B' | 'I' | 'A';
export type PublicationStatus = 'draft' | 'reviewed' | 'published';

export type CourseLesson = {
  id: string;
  slug: string;
  title: string;
  level: CourseLevel;
  chapterId: string;
  prerequisiteIds: string[];
  objective: string;
  visualizer: string;
  estimatedMinutes: number;
  extension: boolean;
  status: PublicationStatus;
};

export type LessonSection = { heading: string; paragraphs: string[] };
export type LessonExample = {
  code: string;
  input: string;
  expectedOutput: string[];
  expectedOutputRanges?: Array<{ min: number; max: number; maxInclusive: boolean }>;
  predictPrompt: string;
  tryPrompt: string;
  indexBase: 0 | 1;
  executionMode?: 'runnable' | 'read-only';
  executionNotice?: string;
  functionTrace?: Array<{ call: string; depth: number; arguments: string; localWork: string; returnValue: string }>;
  timeAxis?: { arrivalArray: string; startVariable: string; finishVariable: string; indexVariable: string; indexBase: 0 | 1; entityLabel: string; unit: string };
  testCases?: Array<Pick<LessonExample, 'code' | 'input' | 'expectedOutput' | 'indexBase'>>;
};
export type PublishedLessonContent = {
  lessonId: string;
  exampleId: string;
  sections: LessonSection[];
  example: LessonExample;
};
export type LessonQuestion = {
  id: string;
  lessonId: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type AssessmentQuestion = Pick<LessonQuestion, 'id' | 'prompt' | 'options' | 'answerIndex' | 'explanation'>;
