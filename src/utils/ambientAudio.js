// Engagement song player:
// 1) Automatically plays any custom audio file placed in src/assets/*.{mp3,m4a,ogg,wav}
// 2) Otherwise plays a lush 6/8 romantic instrumental tribute to "Hum Tere Pyar Mein Sara Aalam" (Web Audio API)

const customTracks = import.meta.glob('../assets/*.{mp3,m4a,ogg,wav}', {
  eager: true,
  query: '?url',
  import: 'default',
});
const customTrackUrl = Object.values(customTracks)[0] || null;

let htmlAudio = null;
let audioCtx = null;
let masterGain = null;
let dryBus = null;
let wetBus = null;
let loopTimer = null;
let isPlaying = false;
let stepIndex = 0;

// 6/8 classic Bollywood waltz feel (~325ms per eighth-note beat)
const STEP_MS = 325;

// Frequencies in E Major (matching "Hum Tere Pyar Mein Sara Aalam" melodic contour)
const N = {
  E3: 164.81, Fs3: 185.0, Gs3: 207.65, A3: 220.0, B3: 246.94, Cs4: 277.18, Ds4: 311.13,
  E4: 329.63, Fs4: 369.99, Gs4: 415.30, A4: 440.0, B4: 493.88, Cs5: 554.37, D5: 587.33, Ds5: 622.25,
  E5: 659.25, Fs5: 739.99, Gs5: 830.61, A5: 880.0, B5: 987.77, Cs6: 1108.73, D6: 1174.66, Ds6: 1244.51, E6: 1318.51, Fs6: 1479.98,
};

// 16 bars of 6/8 (96 steps total)
const CHORD_PROG = [
  // Bar 1-4: "Hum tere pyaar mein saara aalam..." (E -> E -> A -> B7)
  { bass: N.E3,  arp: [N.E4, N.Gs4, N.B4, N.E5, N.B4, N.Gs4],  pad: [N.E4, N.Gs4, N.B4] },
  { bass: N.E3,  arp: [N.E4, N.Gs4, N.B4, N.E5, N.B4, N.Gs4],  pad: [N.E4, N.Gs4, N.B4] },
  { bass: N.A3,  arp: [N.A4, N.Cs5, N.E5, N.Cs5, N.A4, N.E4],  pad: [N.A4, N.Cs5, N.E5] },
  { bass: N.B3,  arp: [N.B4, N.Ds5, N.Fs5, N.A5, N.Fs5, N.Ds5], pad: [N.B4, N.Ds5, N.Fs5, N.A5] },
  // Bar 5-8: "...Kho baithe hain, kho baithe" (A -> B7 -> E -> E)
  { bass: N.A3,  arp: [N.A4, N.Cs5, N.E5, N.A5, N.E5, N.Cs5],  pad: [N.A4, N.Cs5, N.E5] },
  { bass: N.B3,  arp: [N.B4, N.Ds5, N.Fs5, N.A5, N.Fs5, N.Ds5], pad: [N.B4, N.Ds5, N.Fs5] },
  { bass: N.E3,  arp: [N.E4, N.Gs4, N.B4, N.E5, N.B4, N.Gs4],  pad: [N.E4, N.Gs4, N.B4] },
  { bass: N.E3,  arp: [N.E4, N.Gs4, N.B4, N.E5, N.Gs5, N.B4],  pad: [N.E4, N.Gs4, N.B4] },
  // Bar 9-12: "Tum kehte ho ke aise pyaar ko..." (E -> C#m -> A -> B7)
  { bass: N.E3,  arp: [N.E4, N.Gs4, N.B4, N.E5, N.B4, N.Gs4],  pad: [N.E4, N.Gs4, N.B4] },
  { bass: N.Cs4, arp: [N.Cs4, N.E4, N.Gs4, N.Cs5, N.Gs4, N.E4], pad: [N.Cs4, N.E4, N.Gs4] },
  { bass: N.A3,  arp: [N.A4, N.Cs5, N.E5, N.A5, N.E5, N.Cs5],  pad: [N.A4, N.Cs5, N.E5] },
  { bass: N.B3,  arp: [N.B4, N.Ds5, N.Fs5, N.A5, N.Fs5, N.Ds5], pad: [N.B4, N.Ds5, N.Fs5] },
  // Bar 13-16: "...bhool jaao" & tender refrain back to E (A -> B7 -> E -> B7)
  { bass: N.A3,  arp: [N.A4, N.Cs5, N.E5, N.A5, N.E5, N.Cs5],  pad: [N.A4, N.Cs5, N.E5] },
  { bass: N.B3,  arp: [N.B4, N.Ds5, N.Fs5, N.A5, N.Fs5, N.Ds5], pad: [N.B4, N.Ds5, N.Fs5] },
  { bass: N.E3,  arp: [N.E4, N.Gs4, N.B4, N.E5, N.B4, N.Gs4],  pad: [N.E4, N.Gs4, N.B4] },
  { bass: N.B3,  arp: [N.B4, N.Ds5, N.Fs5, N.E5, N.Ds5, N.B4], pad: [N.B4, N.Ds5, N.Fs5] },
];

// 96 steps (16 bars * 6 eighth notes), each entry is null or { f, d }
const MELODY = [
  // Bar 1-4: "Hum tere pyaar mein saara aalam..." (E F# E D# | E F# G# A B)
  { f: N.E5, d: 0.55 }, { f: N.Fs5, d: 0.55 }, { f: N.E5, d: 0.55 }, { f: N.Ds5, d: 0.7 }, { f: N.E5, d: 0.55 }, { f: N.Fs5, d: 0.55 },
  { f: N.Gs5, d: 0.85 }, null, { f: N.A5, d: 0.7 }, { f: N.B5, d: 1.4 }, null, null,
  // Bar 5-8: "...kho baithe hain, kho baithe" (A F# F# | B A A | G# F# F# | A G#)
  { f: N.A5, d: 0.6 }, { f: N.Fs5, d: 0.55 }, { f: N.Fs5, d: 0.85 }, { f: N.B5, d: 0.65 }, { f: N.A5, d: 0.55 }, { f: N.A5, d: 0.85 },
  { f: N.Gs5, d: 0.6 }, { f: N.Fs5, d: 0.55 }, { f: N.Fs5, d: 0.85 }, { f: N.A5, d: 0.65 }, { f: N.Gs5, d: 1.45 }, null,
  null, null, null, null, null, null,
  null, null, null, { f: N.Gs5, d: 0.55 }, { f: N.A5, d: 0.55 }, { f: N.B5, d: 0.6 },
  // Bar 9-12: "Tum kehte ho ke aise pyaar ko..." (G# A B D# E E | E F# E F# D C# B)
  { f: N.Ds6, d: 0.75 }, { f: N.E6, d: 1.1 }, null, { f: N.E6, d: 0.6 }, { f: N.Fs6, d: 0.6 }, { f: N.E6, d: 0.6 },
  { f: N.Fs6, d: 0.65 }, { f: N.D6, d: 0.6 }, { f: N.Cs6, d: 0.7 }, { f: N.B5, d: 1.2 }, null, null,
  // Bar 13-16: "...bhool jaao" & tender echo (B C# C# A A | G# F# E)
  { f: N.B5, d: 0.6 }, { f: N.Cs6, d: 0.6 }, { f: N.Cs6, d: 0.75 }, { f: N.A5, d: 0.65 }, { f: N.A5, d: 1.15 }, null,
  { f: N.Gs5, d: 0.65 }, { f: N.Fs5, d: 0.65 }, { f: N.E5, d: 1.5 }, null, null, null,
  null, null, null, null, null, null,
  null, null, null, null, null, null,
];

function createHallImpulse(ctx, duration = 2.2) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i += 1) {
      const decay = Math.pow(1 - i / length, 2.7);
      const white = Math.random() * 2 - 1;
      lp = lp * 0.72 + white * 0.28;
      data[i] = lp * decay * 0.5;
    }
  }
  return impulse;
}

function ensureAudioGraph() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 18;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.02;
    compressor.release.value = 0.25;

    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;

    dryBus = audioCtx.createGain();
    dryBus.gain.value = 0.75;

    wetBus = audioCtx.createGain();
    wetBus.gain.value = 0.5;

    const convolver = audioCtx.createConvolver();
    convolver.buffer = createHallImpulse(audioCtx, 2.2);

    dryBus.connect(masterGain);
    wetBus.connect(convolver);
    convolver.connect(masterGain);
    masterGain.connect(compressor);
    compressor.connect(audioCtx.destination);
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playPianoNote(freq, startOffset = 0, duration = 1.3, peak = 0.068) {
  const ctx = ensureAudioGraph();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(freq, now);

  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, now);

  const hGain = ctx.createGain();
  hGain.gain.setValueAtTime(0.2, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2100, now);
  filter.frequency.exponentialRampToValueAtTime(640, now + duration);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + 0.016);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc1.connect(filter);
  osc2.connect(hGain);
  hGain.connect(filter);
  filter.connect(gain);
  gain.connect(dryBus);
  gain.connect(wetBus);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration + 0.05);
  osc2.stop(now + duration + 0.05);
}

function playWaltzPad(chord) {
  const ctx = ensureAudioGraph();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = (STEP_MS * 6) / 1000 + 0.45;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(720, now);

  const padGain = ctx.createGain();
  padGain.gain.setValueAtTime(0.0001, now);
  padGain.gain.linearRampToValueAtTime(0.02, now + 0.65);
  padGain.gain.setValueAtTime(0.02, now + duration - 0.65);
  padGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  filter.connect(padGain);
  padGain.connect(dryBus);
  padGain.connect(wetBus);

  // Warm bass pulse on downbeat
  const bassOsc = ctx.createOscillator();
  const bassGain = ctx.createGain();
  bassOsc.type = 'sine';
  bassOsc.frequency.setValueAtTime(chord.bass, now);
  bassGain.gain.setValueAtTime(0.0001, now);
  bassGain.gain.linearRampToValueAtTime(0.072, now + 0.06);
  bassGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  bassOsc.connect(bassGain);
  bassGain.connect(dryBus);
  bassOsc.start(now);
  bassOsc.stop(now + duration + 0.05);

  chord.pad.forEach((freq) => {
    [-3.5, 3.5].forEach((detune) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(detune, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    });
  });
}

function playExpressiveLead(freq, duration = 0.7) {
  const ctx = ensureAudioGraph();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const vib = ctx.createOscillator();
  const vibGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq * 0.986, now);
  osc.frequency.exponentialRampToValueAtTime(freq, now + 0.055);

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, now);
  const oGain = ctx.createGain();
  oGain.gain.setValueAtTime(0.11, now);

  vib.frequency.setValueAtTime(5.3, now);
  vibGain.gain.setValueAtTime(0, now);
  vibGain.gain.linearRampToValueAtTime(3.4, now + 0.2);
  vib.connect(vibGain);
  vibGain.connect(osc.frequency);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2000, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.058, now + 0.09);
  gain.gain.setValueAtTime(0.048, now + duration * 0.62);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  overtone.connect(oGain);
  oGain.connect(filter);
  filter.connect(gain);
  gain.connect(dryBus);
  gain.connect(wetBus);

  osc.start(now);
  overtone.start(now);
  vib.start(now);
  osc.stop(now + duration + 0.05);
  overtone.stop(now + duration + 0.05);
  vib.stop(now + duration + 0.05);
}

/**
 * Celebratory harp arpeggio played when opening the invitation cover.
 */
export function playCelebrationChord() {
  const ctx = ensureAudioGraph();
  if (!ctx) return;
  if (masterGain && !isPlaying) {
    masterGain.gain.cancelScheduledValues(ctx.currentTime);
    masterGain.gain.setTargetAtTime(0.85, ctx.currentTime, 0.05);
  }
  [N.E4, N.Gs4, N.B4, N.E5, N.Gs5].forEach((freq, i) => playPianoNote(freq, i * 0.07, 1.9, 0.058));
}

function playSongStep() {
  if (!isPlaying) return;
  const bar = Math.floor(stepIndex / 6) % CHORD_PROG.length;
  const beat = stepIndex % 6;
  const chord = CHORD_PROG[bar];

  if (beat === 0) {
    playWaltzPad(chord);
  }

  // 6/8 waltz broken-chord accompaniment
  playPianoNote(chord.arp[beat], 0, 1.15, beat === 0 ? 0.064 : 0.042);

  // Nostalgic lead melody
  const note = MELODY[stepIndex % MELODY.length];
  if (note) {
    playExpressiveLead(note.f, note.d);
  }

  stepIndex = (stepIndex + 1) % MELODY.length;
}

export function startAmbientChime() {
  if (isPlaying) return true;

  if (customTrackUrl) {
    if (!htmlAudio) {
      htmlAudio = new Audio(customTrackUrl);
      htmlAudio.loop = true;
      htmlAudio.volume = 0.65;
    }
    htmlAudio.play().catch(() => {});
    isPlaying = true;
    return true;
  }

  const ctx = ensureAudioGraph();
  if (!ctx) return false;

  isPlaying = true;
  masterGain.gain.cancelScheduledValues(ctx.currentTime);
  masterGain.gain.setTargetAtTime(0.9, ctx.currentTime, 0.3);

  playSongStep();
  loopTimer = window.setInterval(playSongStep, STEP_MS);
  return true;
}

export function stopAmbientChime() {
  isPlaying = false;
  if (htmlAudio) {
    htmlAudio.pause();
  }
  if (loopTimer !== null) {
    window.clearInterval(loopTimer);
    loopTimer = null;
  }
  if (audioCtx && masterGain) {
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.18);
  }
}

export function isAmbientChimePlaying() {
  return isPlaying;
}
