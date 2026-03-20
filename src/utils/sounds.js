// Simple sound effects using Web Audio API
class SoundManager {
  constructor() {
    this.context = null;
    this.sounds = {};
  }

  // Create a beep sound
  createBeep(frequency = 800, duration = 0.1) {
    if (!this.context) {
      this.context = new (window.AudioContext || window.webkitAudioContext)();
    }

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    osc.connect(gain);
    gain.connect(this.context.destination);

    osc.frequency.value = frequency;
    osc.type = 'sine';

    gain.gain.setValueAtTime(0.3, this.context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + duration);

    osc.start(this.context.currentTime);
    osc.stop(this.context.currentTime + duration);
  }

  // Play flip sound - higher pitch
  flip() {
    this.createBeep(600, 0.08);
  }

  // Play match sound - two tones
  match() {
    this.createBeep(800, 0.15);
    setTimeout(() => this.createBeep(1000, 0.15), 100);
  }

  // Play win sound - ascending tones
  win() {
    this.createBeep(600, 0.15);
    setTimeout(() => this.createBeep(800, 0.15), 150);
    setTimeout(() => this.createBeep(1000, 0.15), 300);
  }
}

export const soundManager = new SoundManager();
