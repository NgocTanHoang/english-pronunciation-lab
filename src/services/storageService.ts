import { UserProgress, ErrorRecord, SRSItem, AccentType } from '../types';
import { PHONEMES_DATA } from '../data/phonemes';
import { MINIMAL_PAIRS_DATA } from '../data/minimalPairs';

const STORAGE_KEY = 'phonocraft_user_progress_v2';

const DEFAULT_PROGRESS: UserProgress = {
  accent: 'UK',
  level: 'beginner',
  goal: 'accent-reduction',
  diagnosticCompleted: false,
  diagnosticScore: undefined,
  completedLessons: {},
  quizScores: {},
  errorProfile: {},
  srsDeck: [],
  streakDays: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  xp: 120,
  totalPracticeSeconds: 420,
  dailyGoalMinutes: 10,
  todayPracticeSeconds: 180,
};

class StorageService {
  public getProgress(): UserProgress {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data) as UserProgress;
        this.checkAndUpdateStreak(parsed);
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to load user progress from localStorage:', e);
    }
    const initial = this.initializeDefaultDeck({ ...DEFAULT_PROGRESS });
    this.saveProgress(initial);
    return initial;
  }

  public saveProgress(progress: UserProgress): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to save progress to localStorage:', e);
    }
  }

  public getAccent(): AccentType {
    return this.getProgress().accent || 'UK';
  }

  public setAccent(accent: AccentType): void {
    const progress = this.getProgress();
    progress.accent = accent;
    this.saveProgress(progress);
  }

  public markLessonComplete(lessonId: string, score: number): UserProgress {
    const progress = this.getProgress();
    const existing = progress.completedLessons[lessonId];
    progress.completedLessons[lessonId] = {
      completedAt: new Date().toISOString(),
      score: Math.max(existing?.score || 0, score),
      attempts: (existing?.attempts || 0) + 1,
    };
    progress.xp += Math.round(score * 1.5);
    this.saveProgress(progress);
    return progress;
  }

  public recordPracticeTime(seconds: number): void {
    const progress = this.getProgress();
    progress.totalPracticeSeconds += seconds;
    progress.todayPracticeSeconds += seconds;
    progress.xp += Math.max(1, Math.round(seconds / 15));
    this.saveProgress(progress);
  }

  // Update Personal Error Profile on every quiz or speaking exercise
  public logErrorRecord(soundOrTopic: string, category: string, isCorrect: boolean): void {
    const progress = this.getProgress();
    const existing: ErrorRecord = progress.errorProfile[soundOrTopic] || {
      soundOrTopic,
      category,
      correctCount: 0,
      incorrectCount: 0,
      lastTested: new Date().toISOString(),
      weaknessScore: 0,
    };

    if (isCorrect) {
      existing.correctCount += 1;
    } else {
      existing.incorrectCount += 1;
    }

    const total = existing.correctCount + existing.incorrectCount;
    // weakness score: 0 (perfect) to 100 (high error rate)
    existing.weaknessScore = total > 0 ? Math.round((existing.incorrectCount / total) * 100) : 0;
    existing.lastTested = new Date().toISOString();

    progress.errorProfile[soundOrTopic] = existing;

    // Automatically add to SRS review queue if high failure rate
    if (!isCorrect) {
      this.ensureSRSItemExists(progress, soundOrTopic, category);
    }

    this.saveProgress(progress);
  }

  // Spaced Repetition SuperMemo SM-2 calculation
  public reviewSRSItem(itemId: string, qualityRating: 0 | 1 | 2 | 3 | 4 | 5): SRSItem[] {
    const progress = this.getProgress();
    const itemIndex = progress.srsDeck.findIndex((i) => i.id === itemId);
    if (itemIndex === -1) return progress.srsDeck;

    const item = progress.srsDeck[itemIndex];
    item.lastReviewedDate = new Date().toISOString();
    item.repetitions = (item.repetitions || 0) + 1;

    // SM-2 Ease Factor calculation
    let ef = item.easeFactor || 2.5;
    ef = ef + (0.1 - (5 - qualityRating) * (0.08 + (5 - qualityRating) * 0.02));
    if (ef < 1.3) ef = 1.3;
    item.easeFactor = ef;

    if (qualityRating < 3) {
      // Failed review: reset interval
      item.intervalDays = 1;
      item.stage = 'learning';
    } else {
      // Success review: compute next interval
      if (item.repetitions === 1) {
        item.intervalDays = 1;
      } else if (item.repetitions === 2) {
        item.intervalDays = 3;
      } else {
        item.intervalDays = Math.round(item.intervalDays * ef);
      }

      if (item.intervalDays >= 14) {
        item.stage = 'mastered';
      } else if (item.intervalDays >= 4) {
        item.stage = 'review';
      } else {
        item.stage = 'learning';
      }
    }

    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + item.intervalDays);
    item.nextReviewDate = nextDate.toISOString().split('T')[0];

    progress.srsDeck[itemIndex] = item;
    progress.xp += qualityRating >= 3 ? 15 : 5;
    this.saveProgress(progress);
    return progress.srsDeck;
  }

  public completeDiagnostic(score: number, weakAreas: string[]): void {
    const progress = this.getProgress();
    progress.diagnosticCompleted = true;
    progress.diagnosticScore = score;
    progress.xp += 100;

    weakAreas.forEach((area) => {
      this.logErrorRecord(area, 'diagnostic', false);
    });

    this.saveProgress(progress);
  }

  private checkAndUpdateStreak(progress: UserProgress): void {
    const today = new Date().toISOString().split('T')[0];
    if (progress.lastActiveDate !== today) {
      const last = new Date(progress.lastActiveDate);
      const cur = new Date(today);
      const diffDays = Math.round((cur.getTime() - last.getTime()) / (1000 * 3600 * 24));

      if (diffDays === 1) {
        progress.streakDays += 1;
      } else if (diffDays > 1) {
        progress.streakDays = 1;
      }
      progress.lastActiveDate = today;
      progress.todayPracticeSeconds = 0;
    }
  }

  private initializeDefaultDeck(progress: UserProgress): UserProgress {
    if (progress.srsDeck.length === 0) {
      // Seed initial high-priority tricky items for Vietnamese learners
      const initialItems: SRSItem[] = [
        {
          id: 'srs-theta',
          type: 'phoneme',
          title: '/θ/ sound',
          subtitle: 'Voiceless dental fricative',
          ipa: '/θ/',
          meaningVn: 'Âm cắn lưỡi thổi hơi (think, thank, month)',
          sampleAudioText: 'think',
          stage: 'learning',
          intervalDays: 1,
          easeFactor: 2.5,
          repetitions: 0,
          nextReviewDate: new Date().toISOString().split('T')[0],
          notes: 'Đặt đầu lưỡi giữa 2 hàm răng, thổi luồng hơi mát.',
        },
        {
          id: 'srs-eth',
          type: 'phoneme',
          title: '/ð/ sound',
          subtitle: 'Voiced dental fricative',
          ipa: '/ð/',
          meaningVn: 'Âm cắn lưỡi rung họng (this, that, mother)',
          sampleAudioText: 'this',
          stage: 'learning',
          intervalDays: 1,
          easeFactor: 2.5,
          repetitions: 0,
          nextReviewDate: new Date().toISOString().split('T')[0],
          notes: 'Đầu lưỡi giữa 2 răng, rung thanh quản mạnh.',
        },
        {
          id: 'srs-ship-sheep',
          type: 'minimal-pair',
          title: 'ship vs sheep',
          subtitle: '/ɪ/ vs /iː/ contrast',
          ipa: '/ʃɪp/ vs /ʃiːp/',
          meaningVn: 'con tàu vs con cừu',
          sampleAudioText: 'ship sheep',
          stage: 'learning',
          intervalDays: 1,
          easeFactor: 2.5,
          repetitions: 0,
          nextReviewDate: new Date().toISOString().split('T')[0],
          notes: 'sheep căng khóe miệng cười và dài gấp đôi.',
        },
        {
          id: 'srs-final-t',
          type: 'rule',
          title: 'Final /t/ release',
          subtitle: 'Stop dropping final /t/',
          ipa: '/kæt/ (cat)',
          meaningVn: 'Bật dứt khoát âm /t/ cuối từ',
          sampleAudioText: 'cat what meet',
          stage: 'new',
          intervalDays: 1,
          easeFactor: 2.5,
          repetitions: 0,
          nextReviewDate: new Date().toISOString().split('T')[0],
          notes: 'Không nuốt âm cuối /t/.',
        },
      ];
      progress.srsDeck = initialItems;
    }
    return progress;
  }

  private ensureSRSItemExists(progress: UserProgress, soundOrTopic: string, category: string): void {
    const existing = progress.srsDeck.find((item) => item.title.includes(soundOrTopic) || item.ipa.includes(soundOrTopic));
    if (!existing) {
      const phonemeMatch = PHONEMES_DATA.find((p) => p.symbol === soundOrTopic || p.id === soundOrTopic);
      const minimalPairMatch = MINIMAL_PAIRS_DATA.find((m) => m.soundA === soundOrTopic || m.soundB === soundOrTopic);

      const newItem: SRSItem = {
        id: `srs-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        type: phonemeMatch ? 'phoneme' : minimalPairMatch ? 'minimal-pair' : 'rule',
        title: phonemeMatch ? phonemeMatch.name : minimalPairMatch ? `${minimalPairMatch.wordA} vs ${minimalPairMatch.wordB}` : soundOrTopic,
        subtitle: category,
        ipa: phonemeMatch ? phonemeMatch.symbol : soundOrTopic,
        meaningVn: phonemeMatch?.vietnameseName || minimalPairMatch?.vietnameseNote || 'Bài luyện tập cần củng cố',
        sampleAudioText: phonemeMatch?.audioSampleWord || minimalPairMatch?.wordA || soundOrTopic,
        stage: 'learning',
        intervalDays: 1,
        easeFactor: 2.3,
        repetitions: 0,
        nextReviewDate: new Date().toISOString().split('T')[0],
        notes: phonemeMatch?.practiceTip || 'Tập trung khẩu hình miệng và phân biệt rõ âm.',
      };

      progress.srsDeck.unshift(newItem);
    }
  }
}

export const storageService = new StorageService();
