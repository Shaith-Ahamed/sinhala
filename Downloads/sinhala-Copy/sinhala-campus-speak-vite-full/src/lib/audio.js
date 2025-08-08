// Enhanced audio system for native recordings with speed controls
export class AudioManager {
  constructor() {
    this.currentAudio = null;
    this.playbackRate = 1.0; // normal speed
  }

  async playNativeAudio(audioPath, speed = 1.0) {
    try {
      // Stop any currently playing audio
      this.stopCurrent();
      
      this.currentAudio = new Audio(audioPath);
      this.currentAudio.playbackRate = speed;
      
      await this.currentAudio.play();
      
      return new Promise((resolve) => {
        this.currentAudio.onended = () => {
          this.currentAudio = null;
          resolve();
        };
      });
    } catch (error) {
      console.warn('Native audio failed, falling back to TTS:', error);
      return null; // Will trigger TTS fallback
    }
  }

  stopCurrent() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
  }

  setPlaybackRate(rate) {
    this.playbackRate = rate;
    if (this.currentAudio) {
      this.currentAudio.playbackRate = rate;
    }
  }
}

export const audioManager = new AudioManager();

// Speed options
export const SPEED_OPTIONS = {
  SLOW: { value: 0.7, label: 'Slow' },
  NORMAL: { value: 1.0, label: 'Normal' },
  FAST: { value: 1.3, label: 'Fast' }
};

// Pronunciation tips for difficult Sinhala sounds
export const PRONUNCIATION_TIPS = {
  'ඥ': {
    sound: 'gna',
    tip: 'Like "gn" in Italian "gnocchi" - soft nasal sound',
    tamil_equivalent: 'ஞ்'
  },
  'ළ': {
    sound: 'ḷa',
    tip: 'Retroflex L - curl tongue back and touch roof of mouth',
    tamil_equivalent: 'ள்'
  },
  'ණ': {
    sound: 'ṇa',
    tip: 'Retroflex N - similar to Tamil ண',
    tamil_equivalent: 'ண்'
  },
  'ඹ': {
    sound: 'nda',
    tip: 'Prenasalized D - like "nd" in "hand"',
    tamil_equivalent: 'ந்த்'
  },
  'ඟ': {
    sound: 'nga',
    tip: 'Like "ng" in "finger" - nasal G sound',
    tamil_equivalent: 'ங்க்'
  }
};

export function getPronunciationTip(sinhalaText) {
  for (const [char, tip] of Object.entries(PRONUNCIATION_TIPS)) {
    if (sinhalaText.includes(char)) {
      return tip;
    }
  }
  return null;
} 