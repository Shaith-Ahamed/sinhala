// Learning progress and spaced repetition system
const STORAGE_KEY = 'sinhala_learning_progress';

export class ProgressTracker {
  constructor() {
    this.progress = this.loadProgress();
  }

  loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {
        phrases: {}, // phraseId -> progress data
        topics: {}, // topic -> completion stats
        dailyStreak: 0,
        lastStudyDate: null,
        totalScore: 0,
        sessionsCompleted: 0
      };
    } catch {
      return {
        phrases: {},
        topics: {},
        dailyStreak: 0,
        lastStudyDate: null,
        totalScore: 0,
        sessionsCompleted: 0
      };
    }
  }

  saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
  }

  // Record a practice attempt
  recordAttempt(phraseId, topicCode, score, difficulty = 1) {
    const now = Date.now();
    const today = new Date().toDateString();
    
    // Initialize phrase progress if not exists
    if (!this.progress.phrases[phraseId]) {
      this.progress.phrases[phraseId] = {
        attempts: 0,
        bestScore: 0,
        averageScore: 0,
        totalScore: 0,
        lastAttempt: null,
        nextReview: now,
        interval: 1, // days
        easeFactor: 2.5,
        difficulty: difficulty,
        masteryLevel: 0 // 0-5 scale
      };
    }

    const phrase = this.progress.phrases[phraseId];
    phrase.attempts++;
    phrase.totalScore += score;
    phrase.averageScore = phrase.totalScore / phrase.attempts;
    phrase.bestScore = Math.max(phrase.bestScore, score);
    phrase.lastAttempt = now;

    // Update spaced repetition algorithm (SM-2 based)
    this.updateSpacedRepetition(phrase, score);

    // Update topic progress
    this.updateTopicProgress(topicCode, score);

    // Update daily streak
    this.updateDailyStreak(today);

    this.saveProgress();
  }

  updateSpacedRepetition(phrase, score) {
    // SM-2 algorithm adaptation
    let quality = 0;
    if (score >= 90) quality = 5; // Perfect
    else if (score >= 80) quality = 4; // Good  
    else if (score >= 70) quality = 3; // Fair
    else if (score >= 60) quality = 2; // Poor
    else if (score >= 50) quality = 1; // Very poor
    else quality = 0; // Fail

    if (quality >= 3) {
      // Successful recall
      if (phrase.attempts === 1) {
        phrase.interval = 1;
      } else if (phrase.attempts === 2) {
        phrase.interval = 6;
      } else {
        phrase.interval = Math.round(phrase.interval * phrase.easeFactor);
      }
      phrase.easeFactor = Math.max(1.3, phrase.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
    } else {
      // Failed recall - reset interval
      phrase.interval = 1;
      phrase.easeFactor = Math.max(1.3, phrase.easeFactor - 0.2);
    }

    // Set next review date
    phrase.nextReview = Date.now() + (phrase.interval * 24 * 60 * 60 * 1000);

    // Update mastery level
    phrase.masteryLevel = Math.min(5, Math.floor(phrase.averageScore / 20));
  }

  updateTopicProgress(topicCode, score) {
    if (!this.progress.topics[topicCode]) {
      this.progress.topics[topicCode] = {
        totalAttempts: 0,
        totalScore: 0,
        averageScore: 0,
        phrasesCompleted: new Set(),
        lastStudied: null
      };
    }

    const topic = this.progress.topics[topicCode];
    topic.totalAttempts++;
    topic.totalScore += score;
    topic.averageScore = topic.totalScore / topic.totalAttempts;
    topic.lastStudied = Date.now();
  }

  updateDailyStreak(today) {
    const lastStudy = this.progress.lastStudyDate;
    if (!lastStudy) {
      this.progress.dailyStreak = 1;
    } else if (lastStudy === today) {
      // Same day, don't increment
      return;
    } else {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastStudy === yesterday.toDateString()) {
        this.progress.dailyStreak++;
      } else {
        this.progress.dailyStreak = 1;
      }
    }
    this.progress.lastStudyDate = today;
  }

  // Get phrases due for review
  getPhrasesForReview(topicCode = null, limit = 10) {
    const now = Date.now();
    const due = [];

    for (const [phraseId, data] of Object.entries(this.progress.phrases)) {
      if (data.nextReview <= now) {
        due.push({
          phraseId: parseInt(phraseId),
          priority: this.getReviewPriority(data),
          ...data
        });
      }
    }

    // Sort by priority (lower mastery = higher priority)
    due.sort((a, b) => b.priority - a.priority);
    
    return due.slice(0, limit);
  }

  getReviewPriority(phraseData) {
    const overdue = Math.max(0, Date.now() - phraseData.nextReview) / (24 * 60 * 60 * 1000);
    const masteryBonus = (5 - phraseData.masteryLevel) * 0.2;
    return overdue + masteryBonus;
  }

  getTopicStats(topicCode) {
    return this.progress.topics[topicCode] || {
      totalAttempts: 0,
      averageScore: 0,
      phrasesCompleted: new Set(),
      lastStudied: null
    };
  }

  getOverallStats() {
    const totalPhrases = Object.keys(this.progress.phrases).length;
    const masteredPhrases = Object.values(this.progress.phrases).filter(p => p.masteryLevel >= 4).length;
    
    return {
      totalPhrases,
      masteredPhrases,
      dailyStreak: this.progress.dailyStreak,
      averageScore: this.calculateOverallAverage(),
      studyDays: this.getStudyDays()
    };
  }

  calculateOverallAverage() {
    const phrases = Object.values(this.progress.phrases);
    if (phrases.length === 0) return 0;
    
    const total = phrases.reduce((sum, p) => sum + p.averageScore, 0);
    return Math.round(total / phrases.length);
  }

  getStudyDays() {
    const dates = new Set();
    Object.values(this.progress.phrases).forEach(p => {
      if (p.lastAttempt) {
        dates.add(new Date(p.lastAttempt).toDateString());
      }
    });
    return dates.size;
  }
}

export const progressTracker = new ProgressTracker(); 