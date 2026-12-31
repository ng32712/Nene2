/**
 * Subtle procedural Web Audio paper-rustle synthesizer so turning pages
 * feels tactile without loading external audio assets.
 */

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function playPaperFlipSound(kind: 'page' | 'cover' = 'page'): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const duration = kind === 'cover' ? 0.36 : 0.24;
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Pink-ish filtered noise burst for soft cotton paper fiber rustle
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < sampleCount; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      const env = Math.sin((i / sampleCount) * Math.PI);
      const shapedEnv = Math.pow(env, kind === 'cover' ? 0.9 : 1.35);
      data[i] = (b0 + b1 + b2 + white * 0.14) * shapedEnv * (kind === 'cover' ? 0.28 : 0.18);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(kind === 'cover' ? 680 : 1250, now);
    filter.frequency.exponentialRampToValueAtTime(kind === 'cover' ? 420 : 2100, now + duration * 0.7);
    filter.Q.setValueAtTime(kind === 'cover' ? 0.75 : 1.15, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(kind === 'cover' ? 0.26 : 0.17, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration + 0.02);

    if (kind === 'cover') {
      // Soft muffled clothbound settle thump
      const osc = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(92, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.28);
      thumpGain.gain.setValueAtTime(0.001, now + 0.11);
      thumpGain.gain.linearRampToValueAtTime(0.09, now + 0.14);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.31);
      osc.connect(thumpGain);
      thumpGain.connect(ctx.destination);
      osc.start(now + 0.11);
      osc.stop(now + 0.33);
    }
  } catch {
    // Gracefully ignore audio errors in restricted environments
  }
}
