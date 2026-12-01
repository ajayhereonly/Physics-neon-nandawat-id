import { useSyncExternalStore } from 'react';
import { BilingualText } from '../types/physics';

export type ExamCueType = 'correct' | 'wrong' | 'tick' | 'warning' | 'submit' | 'flip';

export interface AudioProfileMeta {
  kind: 'continuous' | 'event';
  label: BilingualText;
}

const STORAGE_AUDIO_KEY = 'physicalive_audio_v1';

export const AUDIO_CAPABLE_SIMS: Record<string, AudioProfileMeta> = {
  'organ-pipes-beats': {
    kind: 'continuous',
    label: { en: 'Pipe Harmonics + Beats', hi: 'पाइप संनादी व विस्पंद ध्वनि' },
  },
  'doppler-effect': {
    kind: 'continuous',
    label: { en: 'Live Doppler Siren', hi: 'सजीव डॉपलर सायरन' },
  },
  'wave-superposition': {
    kind: 'continuous',
    label: { en: 'Interference Beat Tone', hi: 'व्यतिकरण ध्वनि' },
  },
  'wave-speed-basic': {
    kind: 'continuous',
    label: { en: 'Wave Frequency Pitch', hi: 'तरंग आवृत्ति स्वर' },
  },
  'communication-systems': {
    kind: 'continuous',
    label: { en: 'AM Modulated Carrier', hi: 'AM मॉडुलित रेडियो ध्वनि' },
  },
  'ac-circuits': {
    kind: 'continuous',
    label: { en: 'LCR Resonance Hum', hi: 'LCR अनुनाद ध्वनि' },
  },
  emi: {
    kind: 'continuous',
    label: { en: 'AC Generator Hum', hi: 'AC जनित्र ध्वनि' },
  },
  transformer: {
    kind: 'continuous',
    label: { en: 'Transformer Core Hum', hi: 'ट्रांसफ़ॉर्मर कोर ध्वनि' },
  },
  nuclei: {
    kind: 'event',
    label: { en: 'Geiger-Müller Clicks', hi: 'गाइगर-म्यूलर क्लिक' },
  },
  'simple-pendulum': {
    kind: 'event',
    label: { en: 'Pendulum Period Tick', hi: 'लोलक आवर्तकाल टिक' },
  },
  'shm-spring': {
    kind: 'event',
    label: { en: 'SHM Equilibrium Tick', hi: 'SHM मध्य-बिंदु टिक' },
  },
  'linear-momentum': {
    kind: 'event',
    label: { en: 'Collision Impact Thud', hi: 'टक्कर आघात ध्वनि' },
  },
  'impulse-momentum': {
    kind: 'event',
    label: { en: 'Impulse Impact Thud', hi: 'आवेग आघात ध्वनि' },
  },
  atoms: {
    kind: 'event',
    label: { en: 'Photon Emission Chime', hi: 'फ़ोटॉन उत्सर्जन स्वर' },
  },
  'eye-defects': {
    kind: 'event',
    label: { en: 'Retina Focus Cue', hi: 'रेटिना फ़ोकस संकेत' },
  },
  'thin-lens': {
    kind: 'event',
    label: { en: 'Optical Focus Cue', hi: 'लेंस फ़ोकस संकेत' },
  },
  'snell-prism-tir': {
    kind: 'event',
    label: { en: 'TIR Critical Angle Cue', hi: 'पूर्ण आंतरिक परावर्तन संकेत' },
  },
  'microscope-telescope': {
    kind: 'event',
    label: { en: 'Optical Mode Cue', hi: 'प्रकाशिकी संकेत' },
  },
  // Extended full-lab offline sound profiles for all remaining simulations
  gravitation: {
    kind: 'continuous',
    label: { en: 'Orbital Field Resonance', hi: 'कक्षीय गुरुत्व अनुनाद' },
  },
  'escape-velocity': {
    kind: 'continuous',
    label: { en: 'Rocket Launch Thrust Tone', hi: 'प्रक्षेपण वेग ध्वनि' },
  },
  'keplers-laws': {
    kind: 'continuous',
    label: { en: 'Kepler Orbital Speed Pitch', hi: 'केप्लर कक्षीय स्वर' },
  },
  'gravity-variation': {
    kind: 'continuous',
    label: { en: 'Altitude Gravity Field Tone', hi: 'ऊँचाई गुरुत्व स्वर' },
  },
  'circular-motion': {
    kind: 'continuous',
    label: { en: 'Centripetal Spin Hum', hi: 'अभिकेंद्रीय घूर्णन स्वर' },
  },
  'angular-momentum': {
    kind: 'continuous',
    label: { en: 'Gyroscope Spin Pitch', hi: 'घूर्णन कोणीय वेग स्वर' },
  },
  'moment-of-inertia': {
    kind: 'continuous',
    label: { en: 'Rotational Inertia Hum', hi: 'जड़त्व आघूर्ण स्वर' },
  },
  projectile: {
    kind: 'event',
    label: { en: 'Launch & Impact Audio', hi: 'प्रक्षेपण व भूमि स्पर्श ध्वनि' },
  },
  'motion-1d': {
    kind: 'continuous',
    label: { en: 'Kinematics Velocity Pitch', hi: 'वेग अनुपाती स्वर' },
  },
  'speed-velocity': {
    kind: 'continuous',
    label: { en: 'Speed & Path Tone', hi: 'चाल गति ध्वनि' },
  },
  'newtons-force': {
    kind: 'continuous',
    label: { en: 'Acceleration Drive Tone', hi: 'त्वरण बल ध्वनि' },
  },
  'banking-roads': {
    kind: 'continuous',
    label: { en: 'Cornering Speed Hum', hi: 'बैंकिंग गति स्वर' },
  },
  'atwood-pulley': {
    kind: 'event',
    label: { en: 'Pulley Motion Ticks', hi: 'घिरनी गति टिक' },
  },
  'rolling-incline': {
    kind: 'continuous',
    label: { en: 'Rolling Acceleration Tone', hi: 'लोटनिक गति स्वर' },
  },
  'work-energy': {
    kind: 'continuous',
    label: { en: 'KE / PE Exchange Chime', hi: 'ऊर्जा रूपांतरण स्वर' },
  },
  'work-power-basic': {
    kind: 'continuous',
    label: { en: 'Mechanical Power Hum', hi: 'यांत्रिक शक्ति स्वर' },
  },
  fluids: {
    kind: 'continuous',
    label: { en: 'Bernoulli Flow Resonance', hi: 'बर्नौली प्रवाह ध्वनि' },
  },
  'density-buoyancy': {
    kind: 'event',
    label: { en: 'Buoyancy Bobbing Cue', hi: 'उत्प्लावन ध्वनि' },
  },
  thermodynamics: {
    kind: 'event',
    label: { en: 'Gas Thermal Collision Clicks', hi: 'ऊष्मीय अणु टक्कर ध्वनि' },
  },
  'carnot-engine': {
    kind: 'event',
    label: { en: 'Carnot Stroke Pulse', hi: 'कार्नो चक्र ध्वनि' },
  },
  'coulombs-law': {
    kind: 'continuous',
    label: { en: 'Electrostatic Field Tone', hi: 'विद्युत क्षेत्र स्वर' },
  },
  'gauss-dipole': {
    kind: 'continuous',
    label: { en: 'Electric Flux Field Hum', hi: 'विद्युत फ्लक्स स्वर' },
  },
  'electric-potential': {
    kind: 'continuous',
    label: { en: 'Potential Gradient Pitch', hi: 'विभव प्रवणता स्वर' },
  },
  capacitance: {
    kind: 'continuous',
    label: { en: 'Capacitor Charge Sweep', hi: 'संधारित्र आवेशन स्वर' },
  },
  'ohms-law': {
    kind: 'continuous',
    label: { en: 'Circuit Current Hum', hi: 'परिपथ धारा स्वर' },
  },
  'charge-current-power': {
    kind: 'continuous',
    label: { en: 'Electrical Power Hum', hi: 'विद्युत शक्ति स्वर' },
  },
  'wheatstone-bridge': {
    kind: 'event',
    label: { en: 'Bridge Balance Null Chime', hi: 'सेतु संतुलन ध्वनि' },
  },
  'solenoid-wires': {
    kind: 'continuous',
    label: { en: 'Solenoid Magnetic Hum', hi: 'परिनालिका चुंबकीय स्वर' },
  },
  'lorentz-force': {
    kind: 'continuous',
    label: { en: 'Cyclotron Helix Pitch', hi: 'साइक्लोट्रॉन हेलिक्स स्वर' },
  },
  'em-waves': {
    kind: 'continuous',
    label: { en: 'EM Wave Carrier Tone', hi: 'विद्युत-चुंबकीय तरंग स्वर' },
  },
  'wave-optics': {
    kind: 'continuous',
    label: { en: 'Interference Fringe Tone', hi: 'व्यतिकरण फ्रिंज स्वर' },
  },
  'diffraction-polarization': {
    kind: 'continuous',
    label: { en: 'Optical Intensity Tone', hi: 'प्रकाश तीव्रता स्वर' },
  },
  'dual-nature': {
    kind: 'event',
    label: { en: 'Photoelectron Emission Chimes', hi: 'प्रकाश-इलेक्ट्रॉन स्वर' },
  },
  'de-broglie': {
    kind: 'continuous',
    label: { en: 'Matter Wave Harmonic', hi: 'द्रव्य तरंग स्वर' },
  },
  'binding-energy': {
    kind: 'event',
    label: { en: 'Nuclear Stability Pulse', hi: 'नाभिकीय बंधन स्वर' },
  },
  'logic-gates': {
    kind: 'event',
    label: { en: 'Digital Gate Switch Click', hi: 'लॉजिक गेट स्विच ध्वनि' },
  },
};

export function getPhysicsAudioProfile(simId: string): AudioProfileMeta {
  return (
    AUDIO_CAPABLE_SIMS[simId] ?? {
      kind: 'continuous',
      label: { en: 'Live Physics Tone', hi: 'सजीव भौतिकी ध्वनि' },
    }
  );
}

export function hasPhysicsAudio(_simId: string): boolean {
  return true;
}

// ============================================================================
// REACTIVE CLASSROOM AUDIO STORE (PERSISTED VOLUME + SAFE MOBILE UNLOCK)
// ============================================================================
export interface AudioSettingsSnapshot {
  enabled: boolean;
  volume: number; // 0..1
  unlocked: boolean;
  contextState: string;
}

function loadSavedAudioSettings(): { enabled: boolean; volume: number } {
  if (typeof window === 'undefined') return { enabled: false, volume: 0.6 };
  try {
    const raw = localStorage.getItem(STORAGE_AUDIO_KEY);
    if (!raw) return { enabled: false, volume: 0.6 };
    const parsed = JSON.parse(raw);
    return {
      // Sound is always OFF by default on fresh app launch
      enabled: false,
      volume: typeof parsed?.volume === 'number' ? Math.max(0.05, Math.min(1, parsed.volume)) : 0.6,
    };
  } catch {
    return { enabled: false, volume: 0.6 };
  }
}

function saveAudioSettings(_enabled: boolean, volume: number) {
  try {
    // Persist volume preference only; sound starts OFF by default each session
    localStorage.setItem(STORAGE_AUDIO_KEY, JSON.stringify({ enabled: false, volume }));
  } catch {
    // Ignore private-mode storage errors
  }
}

const initialSaved = loadSavedAudioSettings();

let snapshot: AudioSettingsSnapshot = {
  enabled: initialSaved.enabled,
  volume: initialSaved.volume,
  unlocked: false,
  contextState: 'idle',
};

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((fn) => fn());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): AudioSettingsSnapshot {
  return snapshot;
}

export function usePhysicsAudio(): AudioSettingsSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

// ============================================================================
// WEB AUDIO SYNTHESIS ENGINE (100% PROCEDURAL — ZERO EXTERNAL ASSETS)
// ============================================================================
let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let unlockBound = false;
let lastSliderCueMs = 0;

interface ContinuousNodes {
  simId: string;
  osc1: OscillatorNode;
  osc2: OscillatorNode | null;
  lfo: OscillatorNode | null;
  lfoGain: GainNode | null;
  gain1: GainNode;
  gain2: GainNode | null;
  filter: BiquadFilterNode;
  outGain: GainNode;
}

let activeCont: ContinuousNodes | null = null;

// Event trigger memory so discrete sounds only fire once per crossing/change
const eventMem = {
  simId: '',
  lastSign: 0,
  lastPhaseBucket: -1,
  lastBoolFlag: -1,
  lastCollisionTime: -10,
  lastGeigerTime: -10,
  lastAtomCycle: -1,
};

function syncContextStateMeta() {
  const nextState = audioCtx ? (audioCtx.state as string) : 'idle';
  const nextUnlocked = nextState === 'running';
  if (snapshot.contextState !== nextState || snapshot.unlocked !== nextUnlocked) {
    snapshot = { ...snapshot, contextState: nextState, unlocked: nextUnlocked };
    emitChange();
  }
}

function ensureAudioContext(forceCreate = false): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  if (!audioCtx && (forceCreate || snapshot.enabled)) {
    audioCtx = new Ctor();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = snapshot.enabled ? snapshot.volume * 0.38 : 0;
    masterGain.connect(audioCtx.destination);
    audioCtx.onstatechange = () => {
      syncContextStateMeta();
    };
    syncContextStateMeta();
  }

  if (audioCtx) {
    const st = audioCtx.state as string;
    if ((st === 'suspended' || st === 'interrupted') && (forceCreate || snapshot.enabled)) {
      audioCtx
        .resume()
        .then(() => {
          syncContextStateMeta();
        })
        .catch(() => {
          syncContextStateMeta();
        });
    }
  }
  return audioCtx;
}

/**
 * Unlock Web Audio synchronously on first touch/click on mobile browsers
 * AND recover cleanly from Android/iOS 'interrupted'/'suspended' states after lock screen.
 */
export function unlockAudioOnGesture() {
  const ctx = ensureAudioContext(snapshot.enabled);
  if (!ctx) return;
  const st = ctx.state as string;
  if (st === 'suspended' || st === 'interrupted') {
    ctx
      .resume()
      .then(() => {
        // Play a 1-sample silent buffer to firmly unlock iOS/Android WebKit audio pipelines
        try {
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
        } catch {
          // Ignore silent buffer unlock error
        }
        if (masterGain && snapshot.enabled) {
          masterGain.gain.setTargetAtTime(snapshot.volume * 0.38, ctx.currentTime, 0.02);
        }
        syncContextStateMeta();
      })
      .catch(() => {});
  } else {
    syncContextStateMeta();
  }
}

export function installGlobalAudioUnlock() {
  if (unlockBound || typeof window === 'undefined') return;
  unlockBound = true;

  const onGesture = () => {
    if (snapshot.enabled || audioCtx) {
      unlockAudioOnGesture();
    }
  };

  window.addEventListener('pointerdown', onGesture, { passive: true });
  window.addEventListener('touchstart', onGesture, { passive: true });
  window.addEventListener('click', onGesture, { passive: true });
  window.addEventListener('keydown', onGesture, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && snapshot.enabled) {
      unlockAudioOnGesture();
    } else if (document.visibilityState === 'hidden') {
      stopPhysicsAudio();
    }
  });
}

function ensureNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const len = Math.floor(ctx.sampleRate * 0.08);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
  }
  noiseBuffer = buf;
  return buf;
}

export function setAudioEnabled(nextEnabled: boolean, playConfirm = true) {
  const changed = snapshot.enabled !== nextEnabled;
  snapshot = { ...snapshot, enabled: nextEnabled };
  saveAudioSettings(snapshot.enabled, snapshot.volume);
  emitChange();

  if (nextEnabled) {
    const ctx = ensureAudioContext(true);
    if (ctx && masterGain) {
      const st = ctx.state as string;
      if (st === 'suspended' || st === 'interrupted') {
        ctx
          .resume()
          .then(() => {
            syncContextStateMeta();
          })
          .catch(() => {});
      }
      masterGain.gain.setTargetAtTime(snapshot.volume * 0.38, ctx.currentTime, 0.025);
      if (changed && playConfirm) {
        triggerFocusCue(true);
      }
    }
  } else {
    stopPhysicsAudio();
    if (audioCtx && masterGain) {
      masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.025);
    }
  }
}

export function toggleAudio() {
  setAudioEnabled(!snapshot.enabled, true);
}

export function setAudioVolume(nextVol: number) {
  const clamped = Math.max(0, Math.min(1, nextVol));
  snapshot = { ...snapshot, volume: clamped };
  saveAudioSettings(snapshot.enabled, snapshot.volume);
  emitChange();
  if (audioCtx && masterGain && snapshot.enabled) {
    masterGain.gain.setTargetAtTime(clamped * 0.38, audioCtx.currentTime, 0.03);
  }
}

export function getAudioEngineStatus() {
  return {
    supported:
      typeof window !== 'undefined' &&
      Boolean(
        window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      ),
    enabled: snapshot.enabled,
    volume: snapshot.volume,
    state: audioCtx ? (audioCtx.state as string) : 'idle',
    sampleRate: audioCtx ? audioCtx.sampleRate : 0,
  };
}

/**
 * 1-tap offline test tone for the Offline Readiness Center.
 * Works completely offline, unlocks AudioContext synchronously, and plays a pleasant 3-note triad.
 */
export async function testOfflinePhysicsSound(): Promise<{
  ok: boolean;
  state: string;
  sampleRate: number;
}> {
  const ctx = ensureAudioContext(true);
  if (!ctx || !masterGain) {
    return { ok: false, state: 'unsupported', sampleRate: 0 };
  }
  try {
    if ((ctx.state as string) !== 'running') {
      await ctx.resume();
    }
    syncContextStateMeta();

    const now = ctx.currentTime;
    const testGain = ctx.createGain();
    testGain.gain.value = Math.max(0.22, snapshot.volume * 0.42);
    testGain.connect(ctx.destination);

    const freqs = [440, 554.37, 659.25]; // A major crisp physics chime
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.07);
      g.gain.setValueAtTime(0.001, now + idx * 0.07);
      g.gain.linearRampToValueAtTime(0.45, now + idx * 0.07 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.07 + 0.24);
      osc.connect(g);
      g.connect(testGain);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.26);
    });

    return { ok: true, state: ctx.state, sampleRate: ctx.sampleRate };
  } catch {
    return { ok: false, state: ctx.state, sampleRate: ctx.sampleRate };
  }
}

export function playSliderStepCue(normalizedVal: number) {
  if (!snapshot.enabled) return;
  const nowMs = performance.now();
  if (nowMs - lastSliderCueMs < 85) return;
  lastSliderCueMs = nowMs;
  const clamped = Math.max(0, Math.min(1, normalizedVal));
  triggerTick(320 + clamped * 440, 0.022, 0.16);
}

export function stopPhysicsAudio() {
  if (!activeCont) return;
  const nodes = activeCont;
  activeCont = null;
  try {
    const now = audioCtx ? audioCtx.currentTime : 0;
    nodes.outGain.gain.cancelScheduledValues(now);
    nodes.outGain.gain.setTargetAtTime(0.0001, now, 0.02);
    window.setTimeout(() => {
      try {
        nodes.osc1.stop();
        nodes.osc1.disconnect();
        if (nodes.osc2) {
          nodes.osc2.stop();
          nodes.osc2.disconnect();
        }
        if (nodes.lfo) {
          nodes.lfo.stop();
          nodes.lfo.disconnect();
        }
        if (nodes.lfoGain) nodes.lfoGain.disconnect();
        nodes.gain1.disconnect();
        if (nodes.gain2) nodes.gain2.disconnect();
        nodes.filter.disconnect();
        nodes.outGain.disconnect();
      } catch {
        // Already stopped
      }
    }, 90);
  } catch {
    // Ignore cleanup errors
  }
}

function startContinuousForSim(simId: string): ContinuousNodes | null {
  const ctx = ensureAudioContext();
  if (!ctx || !masterGain) return null;
  if ((ctx.state as string) !== 'running') {
    ctx.resume().catch(() => {});
  }

  if (activeCont && activeCont.simId === simId) {
    return activeCont;
  }
  stopPhysicsAudio();

  const outGain = ctx.createGain();
  outGain.gain.value = 0.0001;
  outGain.connect(masterGain);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1600;
  filter.connect(outGain);

  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  gain1.gain.value = 0.48;
  osc1.connect(gain1);
  gain1.connect(filter);

  let osc2: OscillatorNode | null = null;
  let gain2: GainNode | null = null;
  let lfo: OscillatorNode | null = null;
  let lfoGain: GainNode | null = null;

  if (
    simId === 'organ-pipes-beats' ||
    simId === 'wave-superposition' ||
    simId === 'wave-optics' ||
    simId === 'gravitation' ||
    simId === 'keplers-laws'
  ) {
    osc1.type = 'triangle';
    osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    gain2 = ctx.createGain();
    gain2.gain.value = 0.36;
    osc2.connect(gain2);
    gain2.connect(filter);
    osc2.start();
  } else if (simId === 'communication-systems' || simId === 'em-waves' || simId === 'fluids') {
    osc1.type = 'sine';
    lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.22;
    lfo.connect(lfoGain);
    lfoGain.connect(gain1.gain);
    lfo.start();
  } else if (simId === 'doppler-effect' || simId === 'escape-velocity') {
    osc1.type = 'sawtooth';
    filter.frequency.value = 980;
  } else if (
    simId === 'ac-circuits' ||
    simId === 'emi' ||
    simId === 'transformer' ||
    simId === 'ohms-law' ||
    simId === 'solenoid-wires' ||
    simId === 'charge-current-power'
  ) {
    osc1.type = 'triangle';
    filter.frequency.value = 540;
  } else {
    osc1.type = 'sine';
    filter.frequency.value = 1100;
  }

  osc1.start();

  activeCont = {
    simId,
    osc1,
    osc2,
    lfo,
    lfoGain,
    gain1,
    gain2,
    filter,
    outGain,
  };
  return activeCont;
}

// Discrete one-shot procedural physics sounds
function triggerTick(freq = 860, dur = 0.032, level = 0.45) {
  if (!snapshot.enabled) return;
  const ctx = ensureAudioContext();
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.45, now + dur);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(level, now + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
  osc.connect(g);
  g.connect(masterGain);
  osc.start(now);
  osc.stop(now + dur + 0.01);
}

function triggerGeigerClick() {
  if (!snapshot.enabled) return;
  const ctx = ensureAudioContext();
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = ensureNoiseBuffer(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 2400 + Math.random() * 1400;
  bp.Q.value = 3.2;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.65, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.016);
  src.connect(bp);
  bp.connect(g);
  g.connect(masterGain);
  src.start(now);
  src.stop(now + 0.02);
}

function triggerImpactThud(intensity = 0.7) {
  if (!snapshot.enabled) return;
  const ctx = ensureAudioContext();
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;
  const lvl = Math.min(0.95, Math.max(0.2, intensity));
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(160 + lvl * 70, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(lvl, now + 0.006);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
  osc.connect(g);
  g.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.17);
}

function triggerPhotonChime(energyEv: number) {
  if (!snapshot.enabled) return;
  const ctx = ensureAudioContext();
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;
  const freq = Math.min(1320, Math.max(290, 320 + energyEv * 68));
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.45, now + 0.012);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
  osc.connect(g);
  g.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.3);
}

function triggerFocusCue(locked: boolean) {
  if (!snapshot.enabled) return;
  const ctx = ensureAudioContext();
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  if (locked) {
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.setValueAtTime(880, now + 0.065);
  } else {
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(349.23, now + 0.065);
  }
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.32, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
  osc.connect(g);
  g.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.24);
}

// ============================================================================
// FRAME-SYNCHRONIZED PHYSICS AUDIO DRIVER (CALLED FROM 2D & 3D LOOPS)
// ============================================================================
export function syncPhysicsAudioFrame(
  simId: string,
  t: number,
  dt: number,
  params: Record<string, number>,
  isPlaying: boolean,
  simSpeed: number
) {
  if (!snapshot.enabled) {
    if (activeCont) stopPhysicsAudio();
    return;
  }

  const profile = getPhysicsAudioProfile(simId);

  // Reset per-sim event trackers when switching simulations
  if (eventMem.simId !== simId) {
    eventMem.simId = simId;
    eventMem.lastSign = 0;
    eventMem.lastPhaseBucket = -1;
    eventMem.lastBoolFlag = -1;
    eventMem.lastCollisionTime = -10;
    eventMem.lastGeigerTime = -10;
    eventMem.lastAtomCycle = -1;
  }

  // State-change cues that work even while paused when toggling sliders
  if (simId === 'eye-defects') {
    if (activeCont) stopPhysicsAudio();
    const corrected = Math.round(params.corrected ?? 1);
    const defect = Math.round(params.defect ?? 0);
    const key = defect * 10 + corrected;
    if (eventMem.lastBoolFlag !== -1 && eventMem.lastBoolFlag !== key) {
      triggerFocusCue(corrected === 1);
    }
    eventMem.lastBoolFlag = key;
    return;
  }

  if (simId === 'snell-prism-tir') {
    if (activeCont) stopPhysicsAudio();
    const n1 = params.n1 ?? 1.5;
    const n2 = params.n2 ?? 1.0;
    const iDeg = params.iDeg ?? 35;
    const isTir = n1 > n2 && Math.sin((iDeg * Math.PI) / 180) >= n2 / n1 ? 1 : 0;
    if (eventMem.lastBoolFlag !== -1 && eventMem.lastBoolFlag !== isTir) {
      triggerFocusCue(isTir === 1);
    }
    eventMem.lastBoolFlag = isTir;
    return;
  }

  if (simId === 'thin-lens') {
    if (activeCont) stopPhysicsAudio();
    const f = params.f ?? 15;
    const uAbs = params.uAbs ?? 30;
    const isVirtual = f < 0 || uAbs < f ? 0 : 1;
    if (eventMem.lastBoolFlag !== -1 && eventMem.lastBoolFlag !== isVirtual) {
      triggerFocusCue(isVirtual === 1);
    }
    eventMem.lastBoolFlag = isVirtual;
    return;
  }

  if (simId === 'microscope-telescope') {
    if (activeCont) stopPhysicsAudio();
    const mode = Math.round(params.mode ?? 0);
    if (eventMem.lastBoolFlag !== -1 && eventMem.lastBoolFlag !== mode) {
      triggerFocusCue(true);
    }
    eventMem.lastBoolFlag = mode;
    return;
  }

  if (simId === 'logic-gates') {
    if (activeCont) stopPhysicsAudio();
    const gate = Math.round(params.gate ?? 0);
    const A = Math.round(params.A ?? 1);
    const B = Math.round(params.B ?? 1);
    const key = gate * 100 + A * 10 + B;
    if (eventMem.lastBoolFlag !== -1 && eventMem.lastBoolFlag !== key) {
      triggerTick(A && B ? 940 : 620, 0.03, 0.35);
    }
    eventMem.lastBoolFlag = key;
    return;
  }

  if (simId === 'wheatstone-bridge') {
    if (activeCont) stopPhysicsAudio();
    const R1 = params.R1 ?? 20;
    const R2 = params.R2 ?? 40;
    const R3 = params.R3 ?? 30;
    const R4 = params.R4 ?? 60;
    const balanced = Math.abs(R1 * R4 - R2 * R3) < 40 ? 1 : 0;
    if (eventMem.lastBoolFlag !== -1 && eventMem.lastBoolFlag !== balanced) {
      triggerFocusCue(balanced === 1);
    }
    eventMem.lastBoolFlag = balanced;
    return;
  }

  // All time-evolving physics sounds silence cleanly when paused
  if (!isPlaying) {
    if (activeCont) stopPhysicsAudio();
    return;
  }

  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (profile.kind === 'continuous') {
    const nodes = startContinuousForSim(simId);
    if (!nodes) return;

    if (simId === 'organ-pipes-beats') {
      const isOpen = (params.pipeType ?? 1) >= 0.5;
      const mode = Math.max(1, Math.round(params.mode ?? 1));
      const L = Math.max(0.2, params.L ?? 0.85);
      const df = params.df ?? 4;
      const vSound = 340;
      const fFund = isOpen ? vSound / (2 * L) : vSound / (4 * L);
      const harmonicNum = isOpen ? mode : 2 * mode - 1;
      const fPipe = Math.min(1400, Math.max(85, fFund * harmonicNum));

      nodes.osc1.type = isOpen ? 'triangle' : 'square';
      nodes.filter.frequency.setTargetAtTime(isOpen ? 2200 : 950, now, 0.04);
      nodes.osc1.frequency.setTargetAtTime(fPipe, now, 0.03);
      nodes.gain1.gain.setTargetAtTime(0.42, now, 0.03);

      if (nodes.osc2 && nodes.gain2) {
        nodes.osc2.frequency.setTargetAtTime(fPipe + df, now, 0.03);
        nodes.gain2.gain.setTargetAtTime(df > 0 ? 0.42 : 0.0001, now, 0.03);
      }
      nodes.outGain.gain.setTargetAtTime(0.48, now, 0.04);
      return;
    }

    if (simId === 'doppler-effect') {
      const f0 = params.f0 ?? 500;
      const vs = params.vs ?? 80;
      const vo = params.vo ?? 0;
      const v = params.v ?? 340;
      const cycle = (t * 0.22) % 1;
      const approaching = cycle < 0.5;
      const effVs = approaching ? vs : -vs;
      const effVo = approaching ? vo : -vo;
      const denom = Math.max(25, v - effVs);
      const fObs = Math.min(1500, Math.max(140, f0 * ((v + effVo) / denom)));
      const proximity = 1 - Math.abs(cycle - 0.5) * 1.45;
      const level = Math.max(0.14, Math.min(0.52, 0.18 + proximity * 0.34));

      nodes.osc1.frequency.setTargetAtTime(fObs, now, 0.045);
      nodes.outGain.gain.setTargetAtTime(level, now, 0.05);
      return;
    }

    if (simId === 'wave-superposition') {
      const f = params.f ?? 1.5;
      const A = params.A ?? 0.9;
      const phaseDeg = params.phase ?? 0;
      const baseFreq = 180 + f * 95;
      const resultantFactor = Math.abs(Math.cos(((phaseDeg * Math.PI) / 180) / 2));
      nodes.osc1.frequency.setTargetAtTime(baseFreq, now, 0.03);
      if (nodes.osc2 && nodes.gain2) {
        nodes.osc2.frequency.setTargetAtTime(baseFreq * 1.003, now, 0.03);
        nodes.gain2.gain.setTargetAtTime(0.35 * resultantFactor, now, 0.04);
      }
      nodes.outGain.gain.setTargetAtTime(
        Math.max(0.01, (A / 1.5) * 0.45 * resultantFactor),
        now,
        0.04
      );
      return;
    }

    if (simId === 'wave-speed-basic') {
      const f = params.f ?? 2;
      const amp = params.amp ?? 1.5;
      const freq = 160 + f * 85;
      nodes.osc1.frequency.setTargetAtTime(freq, now, 0.03);
      nodes.outGain.gain.setTargetAtTime(0.14 + (amp / 3) * 0.28, now, 0.04);
      return;
    }

    if (simId === 'communication-systems') {
      const ma = params.ma ?? 0.6;
      const fm = params.fm ?? 5;
      const modHz = Math.min(18, Math.max(1.5, fm * 0.85));
      const overMod = ma > 1.0;
      nodes.osc1.type = overMod ? 'sawtooth' : 'sine';
      nodes.osc1.frequency.setTargetAtTime(overMod ? 520 : 440, now, 0.04);
      nodes.filter.frequency.setTargetAtTime(overMod ? 2100 : 1200, now, 0.04);
      if (nodes.lfo && nodes.lfoGain) {
        nodes.lfo.frequency.setTargetAtTime(modHz, now, 0.04);
        nodes.lfoGain.gain.setTargetAtTime(Math.min(0.45, ma * 0.35), now, 0.04);
      }
      nodes.gain1.gain.setTargetAtTime(0.5, now, 0.04);
      nodes.outGain.gain.setTargetAtTime(0.36, now, 0.04);
      return;
    }

    if (simId === 'ac-circuits') {
      const f = params.f ?? 80;
      const R = params.R ?? 30;
      const L = (params.L ?? 100) * 1e-3;
      const C = (params.C ?? 40) * 1e-6;
      const w = 2 * Math.PI * f;
      const XL = w * L;
      const XC = 1 / Math.max(1e-9, w * C);
      const Z = Math.sqrt(R * R + (XL - XC) * (XL - XC));
      const resFactor = Math.min(1, R / Math.max(1, Z));
      nodes.osc1.frequency.setTargetAtTime(60 + f * 1.15, now, 0.04);
      nodes.outGain.gain.setTargetAtTime(0.12 + resFactor * 0.36, now, 0.05);
      return;
    }

    if (simId === 'emi') {
      const omega = params.omega ?? 2.5;
      const B = params.B ?? 0.8;
      const emfMag = Math.abs(Math.sin(omega * t));
      nodes.osc1.frequency.setTargetAtTime(90 + omega * 26, now, 0.03);
      nodes.outGain.gain.setTargetAtTime(0.1 + (B / 2) * emfMag * 0.32, now, 0.04);
      return;
    }

    if (simId === 'transformer') {
      const Vp = params.Vp ?? 220;
      const Np = Math.max(1, params.Np ?? 400);
      const Ns = params.Ns ?? 800;
      const Vs = (Vp * Ns) / Np;
      const stepFactor = Math.min(1.4, Math.max(0.3, Vs / 220));
      nodes.osc1.frequency.setTargetAtTime(100 + stepFactor * 45, now, 0.04);
      nodes.outGain.gain.setTargetAtTime(0.16 + Math.min(0.28, stepFactor * 0.18), now, 0.04);
      return;
    }

    // Extended procedural continuous audio for all remaining physics labs
    if (simId === 'gravitation' || simId === 'keplers-laws' || simId === 'gravity-variation') {
      const M = params.M ?? 6;
      const r = Math.max(1, params.r ?? params.a ?? params.h ?? 10);
      const baseFreq = Math.min(360, Math.max(95, 110 + (M / Math.sqrt(r)) * 34));
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.1);
      nodes.osc1.frequency.setTargetAtTime(baseFreq, now, 0.06);
      if (nodes.osc2 && nodes.gain2) {
        nodes.osc2.frequency.setTargetAtTime(baseFreq * 1.5, now, 0.06);
        nodes.gain2.gain.setTargetAtTime(0.18 + pulse * 0.14, now, 0.06);
      }
      nodes.outGain.gain.setTargetAtTime(0.22 + pulse * 0.08, now, 0.06);
      return;
    }

    if (simId === 'escape-velocity') {
      const vLaunch = params.vLaunch ?? 11.2;
      const phase = (t * 0.32) % 1;
      const freq = Math.min(540, Math.max(85, 90 + vLaunch * 18 + phase * 110));
      nodes.osc1.frequency.setTargetAtTime(freq, now, 0.05);
      nodes.outGain.gain.setTargetAtTime(0.18 + (1 - phase * 0.5) * 0.16, now, 0.05);
      return;
    }

    if (simId === 'circular-motion' || simId === 'angular-momentum' || simId === 'moment-of-inertia') {
      const omega = Math.abs(params.v ?? params.L ?? params.omega ?? 6);
      const r = Math.max(0.3, params.r ?? 1.4);
      const spinRate = Math.min(20, omega / r);
      const freq = Math.min(580, Math.max(110, 125 + spinRate * 26));
      const mod = 0.78 + 0.22 * Math.sin(t * Math.max(2, spinRate));
      nodes.osc1.frequency.setTargetAtTime(freq, now, 0.04);
      nodes.outGain.gain.setTargetAtTime(0.24 * mod, now, 0.04);
      return;
    }

    if (
      simId === 'ohms-law' ||
      simId === 'charge-current-power' ||
      simId === 'solenoid-wires' ||
      simId === 'capacitance' ||
      simId === 'coulombs-law' ||
      simId === 'gauss-dipole' ||
      simId === 'electric-potential' ||
      simId === 'lorentz-force'
    ) {
      const vals = Object.values(params);
      const mag = vals.length > 0 ? Math.abs(vals[0]) : 6;
      const freq = Math.min(480, Math.max(100, 115 + (mag % 30) * 10));
      const shimmer = 0.8 + 0.2 * Math.sin(t * 3.2);
      nodes.osc1.frequency.setTargetAtTime(freq, now, 0.05);
      nodes.outGain.gain.setTargetAtTime(0.24 * shimmer, now, 0.05);
      return;
    }

    if (simId === 'fluids') {
      const v1 = params.v1 ?? params.v ?? 4;
      const freq = Math.min(520, Math.max(130, 145 + v1 * 28));
      if (nodes.lfo && nodes.lfoGain) {
        nodes.lfo.frequency.setTargetAtTime(2.5 + v1 * 0.5, now, 0.05);
        nodes.lfoGain.gain.setTargetAtTime(0.18, now, 0.05);
      }
      nodes.osc1.frequency.setTargetAtTime(freq, now, 0.05);
      nodes.outGain.gain.setTargetAtTime(0.24, now, 0.05);
      return;
    }

    // Universal procedural physics tone for kinematics, optics waves, de Broglie, custom labs, etc.
    const vals = Object.values(params);
    const primary = vals.length > 0 ? Math.abs(vals[0]) : 5;
    const secondary = vals.length > 1 ? Math.abs(vals[1]) : 2;
    const normalized = (Math.log10(1 + primary) * 0.55 + Math.log10(1 + secondary) * 0.45) % 2;
    const freq = Math.min(620, Math.max(150, 170 + normalized * 180 + Math.sin(t * 2.4) * 18));
    nodes.osc1.frequency.setTargetAtTime(freq, now, 0.05);
    if (nodes.osc2 && nodes.gain2) {
      nodes.osc2.frequency.setTargetAtTime(freq * 1.25, now, 0.05);
      nodes.gain2.gain.setTargetAtTime(0.18, now, 0.05);
    }
    nodes.outGain.gain.setTargetAtTime(0.2, now, 0.05);
    return;
  }

  // Event-driven physics audio (stop any leftover continuous node)
  if (activeCont) stopPhysicsAudio();

  if (simId === 'nuclei' || simId === 'thermodynamics' || simId === 'dual-nature') {
    const rateBase =
      simId === 'nuclei'
        ? (() => {
            const N0 = params.N0 ?? 100;
            const T_half = Math.max(1, params.halfLife ?? 3);
            const tCycle = t % (T_half * 5);
            const N_rem = N0 * Math.pow(0.5, tCycle / T_half);
            return Math.min(26, (N_rem / 12) * Math.max(0.5, simSpeed));
          })()
        : simId === 'thermodynamics'
          ? Math.min(18, Math.max(3, ((params.T ?? 300) / 80) * Math.max(0.5, simSpeed)))
          : Math.min(12, Math.max(2, ((params.intensity ?? 5) * 1.4) * Math.max(0.5, simSpeed)));

    const prob = rateBase * Math.max(0.008, dt);
    if (Math.random() < prob && t - eventMem.lastGeigerTime > 0.05) {
      eventMem.lastGeigerTime = t;
      if (simId === 'dual-nature') {
        triggerPhotonChime(params.f ?? 6);
      } else {
        triggerGeigerClick();
      }
    }
    return;
  }

  if (simId === 'simple-pendulum') {
    const L = Math.max(0.4, params.L ?? 1);
    const g = Math.max(1.6, params.g ?? 9.8);
    const omega = Math.sqrt(g / L);
    const val = Math.cos(omega * t);
    const sign = val >= 0 ? 1 : -1;
    if (eventMem.lastSign !== 0 && sign !== eventMem.lastSign) {
      triggerTick(sign > 0 ? 920 : 760, 0.032, 0.48);
    }
    eventMem.lastSign = sign;
    return;
  }

  if (simId === 'shm-spring' || simId === 'density-buoyancy') {
    const k = params.k ?? 35;
    const m = Math.max(0.5, params.m ?? params.rhoObj ?? 2);
    const omega = Math.sqrt(k / m);
    const val = Math.cos(omega * t);
    const sign = val >= 0 ? 1 : -1;
    if (eventMem.lastSign !== 0 && sign !== eventMem.lastSign) {
      triggerTick(sign > 0 ? 840 : 680, 0.03, 0.42);
    }
    eventMem.lastSign = sign;
    return;
  }

  if (simId === 'projectile') {
    const u = params.u ?? 25;
    const thetaDeg = params.theta ?? 45;
    const g = params.g ?? 9.8;
    const flightT = Math.max(0.8, (2 * u * Math.sin((thetaDeg * Math.PI) / 180)) / Math.max(1, g));
    const phase = (t % (flightT + 0.5)) / (flightT + 0.5);
    const bucket = phase < 0.08 ? 0 : phase > 0.86 ? 2 : 1;
    if (bucket !== eventMem.lastPhaseBucket && eventMem.lastPhaseBucket !== -1) {
      if (bucket === 0) triggerTick(640, 0.05, 0.35); // Launch
      if (bucket === 2) triggerImpactThud(Math.min(0.85, u / 40)); // Landing
    }
    eventMem.lastPhaseBucket = bucket;
    return;
  }

  if (simId === 'linear-momentum' || simId === 'impulse-momentum') {
    const cycle = t % 3.2;
    const bucket = cycle >= 1.25 && cycle < 1.55 ? 1 : 0;
    if (bucket === 1 && eventMem.lastPhaseBucket === 0 && t - eventMem.lastCollisionTime > 0.6) {
      eventMem.lastCollisionTime = t;
      const intensity =
        simId === 'impulse-momentum'
          ? Math.min(1, ((params.m ?? 0.5) * (params.u ?? 20)) / 30)
          : Math.min(1, ((params.m1 ?? 4) * Math.abs((params.u1 ?? 6) - (params.u2 ?? 0))) / 45);
      triggerImpactThud(0.35 + intensity * 0.6);
    }
    eventMem.lastPhaseBucket = bucket;
    return;
  }

  if (simId === 'atwood-pulley' || simId === 'carnot-engine' || simId === 'binding-energy') {
    const bucket = Math.floor(t * 2.2) % 4;
    if (eventMem.lastPhaseBucket !== -1 && bucket !== eventMem.lastPhaseBucket) {
      triggerTick(560 + bucket * 95, 0.028, 0.28);
    }
    eventMem.lastPhaseBucket = bucket;
    return;
  }

  if (simId === 'atoms') {
    const nInit = Math.round(params.nInit ?? 3);
    const nFinal = Math.min(nInit - 1, Math.round(params.nFinal ?? 2));
    const Z = Math.round(params.Z ?? 1);
    const dE = Math.abs((-13.6 * Z * Z) / (nInit * nInit) - (-13.6 * Z * Z) / (nFinal * nFinal));
    const cycle = (t * 0.45) % 1;
    const emitted = cycle >= 0.58 ? 1 : 0;
    if (emitted === 1 && eventMem.lastAtomCycle === 0) {
      triggerPhotonChime(dE);
    }
    eventMem.lastAtomCycle = emitted;
  }
}

// ============================================================================
// SUBTLE CLASSROOM EXAM, QUIZ & FLASHCARD AUDIO CUES
// ============================================================================
export function playExamCue(type: ExamCueType) {
  if (!snapshot.enabled) return;
  const ctx = ensureAudioContext();
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;

  const playNote = (
    freq: number,
    startOffset: number,
    dur: number,
    wave: OscillatorType,
    level: number
  ) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    g.gain.setValueAtTime(0.0008, now + startOffset);
    g.gain.linearRampToValueAtTime(level, now + startOffset + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, now + startOffset + dur);
    osc.connect(g);
    g.connect(masterGain!);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + dur + 0.015);
  };

  switch (type) {
    case 'correct':
      playNote(587.33, 0, 0.11, 'sine', 0.36);
      playNote(880.0, 0.085, 0.18, 'sine', 0.4);
      break;
    case 'wrong':
      playNote(260, 0, 0.1, 'triangle', 0.32);
      playNote(215, 0.095, 0.14, 'triangle', 0.28);
      break;
    case 'tick':
      playNote(980, 0, 0.028, 'triangle', 0.22);
      break;
    case 'warning':
      playNote(660, 0, 0.12, 'sine', 0.34);
      playNote(660, 0.16, 0.14, 'sine', 0.34);
      break;
    case 'submit':
      playNote(523.25, 0, 0.14, 'sine', 0.32);
      playNote(659.25, 0.08, 0.16, 'sine', 0.32);
      playNote(783.99, 0.16, 0.24, 'sine', 0.36);
      break;
    case 'flip':
      playNote(620, 0, 0.025, 'sine', 0.18);
      break;
  }
}
