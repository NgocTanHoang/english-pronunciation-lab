export type AccentType = 'UK' | 'US';

export type PhonemeCategory = 'monophthong' | 'diphthong' | 'consonant';

export type VoicingType = 'voiced' | 'voiceless';

export type MannerOfArticulation =
  | 'plosive'
  | 'fricative'
  | 'affricate'
  | 'nasal'
  | 'approximant'
  | 'lateral-approximant';

export type PlaceOfArticulation =
  | 'bilabial'
  | 'labiodental'
  | 'dental'
  | 'alveolar'
  | 'postalveolar'
  | 'palatal'
  | 'velar'
  | 'glottal';

export type TongueHeight = 'high' | 'mid' | 'low';
export type TongueBackness = 'front' | 'central' | 'back';
export type LipShape = 'spread' | 'neutral' | 'rounded';

export interface WordExample {
  word: string;
  ipa_uk: string;
  ipa_us: string;
  spellingHighlight: string; // which letters represent the sound
  meaningVn: string;
}

export interface PhonemeData {
  id: string;
  symbol: string; // e.g. /iː/, /θ/, /tʃ/
  name: string; // e.g. "Close front unrounded vowel", "Voiceless dental fricative"
  vietnameseName: string; // e.g. "Nguyên âm đơn dài - i dài"
  category: PhonemeCategory;
  subcategory: string; // e.g. "Long vowel", "Short vowel", "Centring diphthong", "Plosive", "Fricative"
  voicing: VoicingType;
  place?: PlaceOfArticulation;
  manner?: MannerOfArticulation;
  tongueHeight?: TongueHeight;
  tongueBackness?: TongueBackness;
  lipShape?: LipShape;
  isLong?: boolean;
  isTrickyForVietnamese?: boolean;
  spellingPatterns?: { pattern: string; examples: string[]; note?: string }[];
  airflowDescription: string;
  mouthDescription: string;
  vietnamesePitfalls: string;
  practiceTip: string;
  examples: WordExample[];
  minimalPairsRefs?: string[];
  audioSampleWord: string;
}

export interface MinimalPair {
  id: string;
  soundA: string; // e.g. "/iː/"
  soundB: string; // e.g. "/ɪ/"
  wordA: string; // "sheep"
  wordB: string; // "ship"
  ipaA_UK: string;
  ipaA_US: string;
  ipaB_UK: string;
  ipaB_US: string;
  meaningA: string; // "con cừu"
  meaningB: string; // "con tàu"
  sentenceA: string; // "Look at that white sheep on the hill."
  sentenceB: string; // "The big ship sailed across the ocean."
  wordB_Sentence?: string;
  vietnameseNote: string; // "Người Việt thường phát âm cả 2 từ thành /i/ ngắn, dẫn đến hiểu nhầm."
}

export interface SyllableInfo {
  text: string;
  ipa: string;
  isStressed: boolean;
  isSecondaryStressed?: boolean;
  onset: string;
  nucleus: string;
  coda: string;
}

export interface WordPhonetics {
  id: string;
  word: string;
  ipa_uk: string;
  ipa_us: string;
  syllables: SyllableInfo[];
  stressPattern: string; // e.g. "de-VEL-op-ment (2nd syllable)"
  primaryStressIndex: number; // 0-based
  secondaryStressIndex?: number;
  weakVowels: string[];
  finalConsonants: string[];
  meaning: string;
  exampleSentence: string;
  commonMistakesVN?: string;
}

export interface QuizOption {
  id: string;
  text: string;
  ipa?: string;
  isCorrect: boolean;
  explanation?: string;
}

export type QuizType =
  | 'multiple-choice'
  | 'listening-discrimination'
  | 'ipa-matching'
  | 'word-to-ipa'
  | 'ipa-to-word'
  | 'identify-stress'
  | 'identify-final-sound'
  | 'minimal-pair-choice'
  | 'classify-ending'
  | 'true-false';

export interface QuizQuestion {
  id: string;
  type: QuizType;
  difficulty: number; // 1 - 5
  targetSound?: string;
  prompt: string;
  promptVn: string;
  audioWord?: string;
  audioItem?: {
    word: string;
    sentence?: string;
    ipa?: string;
  };
  options: QuizOption[];
  correctExplanation: string;
  categoryTag: string; // e.g. "vowels", "final-t-d", "s-es", "ed", "word-stress", "connected-speech"
}

export interface LessonSection {
  id: string;
  title: string;
  type: 'explanation' | 'diagram' | 'examples' | 'minimal-pairs' | 'rule-breakdown' | 'interactive-drill' | 'audio-comparison';
  contentMarkdown: string;
  keyPoints?: string[];
  highlightIpa?: string[];
  wordExamples?: WordExample[];
  minimalPairs?: MinimalPair[];
  audioSamples?: { label: string; text: string; ipa: string; note?: string }[];
  accentNotes?: { uk: string; us: string };
}

export interface Lesson {
  id: string;
  level: number; // 0 - 10
  levelTitle: string;
  title: string;
  titleVn: string;
  description: string;
  descriptionVn: string;
  durationMin: number;
  category: 'foundations' | 'vowels' | 'consonants' | 'minimal-pairs' | 'final-sounds' | 'rules' | 'stress' | 'connected-speech' | 'intonation';
  tags: string[];
  objectives: string[];
  sections: LessonSection[];
  quiz: QuizQuestion[];
}

export interface ErrorRecord {
  soundOrTopic: string; // e.g. "/θ/", "final /t/", "-ed endings"
  category: string;
  correctCount: number;
  incorrectCount: number;
  lastTested: string;
  weaknessScore: number; // calculated ratio
}

export type SRSStage = 'new' | 'learning' | 'review' | 'mastered';

export interface SRSItem {
  id: string;
  type: 'phoneme' | 'word' | 'minimal-pair' | 'rule';
  title: string;
  subtitle: string;
  ipa: string;
  meaningVn?: string;
  sampleAudioText: string;
  stage: SRSStage;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string;
  lastReviewedDate?: string;
  notes?: string;
}

export interface UserProgress {
  accent: AccentType;
  level: 'beginner' | 'intermediate' | 'advanced';
  goal: 'ielts' | 'conversation' | 'accent-reduction' | 'foundation';
  diagnosticCompleted: boolean;
  diagnosticScore?: number;
  completedLessons: Record<string, { completedAt: string; score: number; attempts: number }>;
  quizScores: Record<string, number>;
  errorProfile: Record<string, ErrorRecord>;
  srsDeck: SRSItem[];
  streakDays: number;
  lastActiveDate: string;
  xp: number;
  totalPracticeSeconds: number;
  dailyGoalMinutes: number;
  todayPracticeSeconds: number;
}

export interface SpeechAnalysisResult {
  accuracyScore: number;
  transcript: string;
  detectedStrengths: string[];
  areasForImprovement: string[];
  vietnamesePhoneticFeedback: string;
  phonemeChecklist: {
    phoneme: string;
    status: 'good' | 'needs_work' | 'review';
    note: string;
  }[];
}

export interface WeakFormItem {
  word: string;
  partOfSpeech: string;
  strongIPA: string;
  weakIPA: string;
  strongAudioExample: string;
  weakAudioExample: string;
  explanationVn: string;
}

export interface ConnectedSpeechExample {
  id: string;
  type: 'c-v-linking' | 'v-v-linking' | 'intrusive-r' | 'assimilation' | 'elision' | 'glottal-stop';
  title: string;
  titleVn: string;
  phrase: string;
  citationIPA: string;
  connectedIPA: string;
  ruleExplanation: string;
  vietnameseTip: string;
}

export interface IntonationPattern {
  id: string;
  name: string;
  nameVn: string;
  contour: 'falling' | 'rising' | 'fall-rise' | 'rise-fall';
  description: string;
  examples: {
    sentence: string;
    ipa: string;
    context: string;
    pitchPoints: number[]; // e.g. [60, 80, 40]
  }[];
}
