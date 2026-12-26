// Lightweight Web Audio API procedural sound effects + relaxing marimba background music

class SoundEngine {
  private ctx: AudioContext | null = null;
  private soundOn = true;
  private musicOn = true;
  private hapticsOn = true;
  private musicTimer: number | null = null;
  private musicStep = 0;

  private ensureCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public configure(opts: { soundOn: boolean; musicOn: boolean; hapticsOn: boolean }) {
    this.soundOn = opts.soundOn;
    this.musicOn = opts.musicOn;
    this.hapticsOn = opts.hapticsOn;
    if (!this.musicOn) {
      this.stopMusic();
    }
  }

  public unlock() {
    this.ensureCtx();
    if (this.musicOn && !this.musicTimer) {
      this.startMusic();
    }
  }

  public vibrate(pattern: number | number[]) {
    if (!this.hapticsOn) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // ignore unsupported vibration
      }
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0,
    slideTo?: number
  ) {
    if (!this.soundOn) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick() {
    this.playTone(540, 0.06, 'triangle', 0.09, 0, 680);
    this.vibrate(8);
  }

  public playPop() {
    this.playTone(360, 0.09, 'sine', 0.13, 0, 690);
    this.vibrate(12);
  }

  public playCorrect() {
    this.playTone(523.25, 0.13, 'triangle', 0.13, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.13, 0.08);
    this.playTone(783.99, 0.22, 'triangle', 0.14, 0.16);
    this.vibrate([15, 25, 15]);
  }

  public playWrong() {
    // Funny rubbery wobble boing
    this.playTone(235, 0.18, 'sawtooth', 0.08, 0, 145);
    this.playTone(175, 0.24, 'triangle', 0.11, 0.11, 118);
    this.vibrate([35, 30, 35]);
  }

  public playSnip() {
    // Crisp scissor snip
    this.playTone(1400, 0.055, 'square', 0.06, 0, 420);
    this.playTone(900, 0.07, 'triangle', 0.08, 0.03, 240);
    this.vibrate(20);
  }

  public playDrop() {
    this.playTone(380, 0.14, 'sine', 0.11, 0, 130);
  }

  public playHint() {
    this.playTone(660, 0.16, 'sine', 0.11, 0);
    this.playTone(987.77, 0.28, 'sine', 0.12, 0.1);
    this.playTone(1318.5, 0.34, 'triangle', 0.07, 0.19);
  }

  public playFlip() {
    this.playTone(420, 0.07, 'sine', 0.08, 0, 620);
  }

  public playCoin() {
    this.playTone(987.77, 0.1, 'sine', 0.1, 0);
    this.playTone(1318.51, 0.18, 'sine', 0.1, 0.07);
  }

  public playStar(index: number) {
    const notes = [587.33, 739.99, 880];
    this.playTone(notes[index % 3], 0.22, 'triangle', 0.13);
  }

  public playUnlock() {
    this.playTone(440, 0.1, 'triangle', 0.1, 0);
    this.playTone(554.37, 0.1, 'triangle', 0.1, 0.08);
    this.playTone(659.25, 0.12, 'triangle', 0.11, 0.16);
    this.playTone(880, 0.24, 'triangle', 0.12, 0.24);
  }

  public playVictory() {
    const melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.09, 0.18, 0.27, 0.42, 0.52];
    const durs = [0.12, 0.12, 0.12, 0.2, 0.12, 0.36];
    melody.forEach((f, i) => {
      this.playTone(f, durs[i], 'triangle', 0.13, times[i]);
    });
    this.vibrate([25, 40, 25, 40, 60]);
  }

  public playGameOver() {
    // Comical descending wah-wah
    const notes = [349.23, 329.63, 311.13, 277.18];
    notes.forEach((f, i) => {
      this.playTone(f, i === 3 ? 0.42 : 0.2, 'triangle', 0.1, i * 0.2, i === 3 ? 250 : undefined);
    });
    this.vibrate([50, 50, 90]);
  }

  public startMusic() {
    if (!this.musicOn || this.musicTimer !== null) return;
    // Gentle sunlit pentatonic kalimba loop (C major pentatonic)
    const pattern = [
      261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0,
      261.63, 329.63, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66,
      220.0, 261.63, 329.63, 392.0, 329.63, 261.63, 293.66, 349.23,
      392.0, 329.63, 293.66, 261.63, 329.63, 293.66, 261.63, 0,
    ];
    this.musicTimer = window.setInterval(() => {
      if (!this.musicOn) {
        this.stopMusic();
        return;
      }
      const ctx = this.ctx;
      if (!ctx || ctx.state !== 'running') return;
      const freq = pattern[this.musicStep % pattern.length];
      this.musicStep++;
      if (!freq) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.022, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.52);
    }, 460);
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
