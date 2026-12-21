/**
 * AUDIO DISCRETO (WEB AUDIO API SINTETIZZATO, ZERO FILE ESTERNI)
 * E COORDINATORE FEEDBACK SONORO + TATTILE — ONETO
 *
 * Palette acustica sobria e materica (ispirata a interruttori, scatti meccanici
 * e cartelloni split-flap): volumi contenuti, inviluppi puliti senza click digitali,
 * zero toni giudicanti o da videogioco. Rispetta sempre "Suoni discreti".
 */

import { appState } from './state.js';
import { triggerHaptic } from './haptics.js';

let audioCtx = null;
let shortNoiseBuffer = null;
const lastSoundByKind = new Map();

// Mappa predefinita suono -> impulso aptico abbinato
export const FEEDBACK_HAPTIC_MAP = {
    wheel:        'detent',
    tick:         'detent',
    day:          'tap',
    tap:          'tap',
    action:       'tap',
    'lens-red':   'lens',
    'lens-yellow':'lens',
    'lens-green': 'lens',
    clear:        'clear',
    'chrono-up':    'step',
    'chrono-down':  'step',
    'chrono-start': 'lens',
    'chrono-stop':  'drop',
    'toggle-on':  'toggle',
    'toggle-off': 'toggle',
    'drag-grab':  'grab',
    'drag-step':  'detent',
    'drag-drop':  'drop',
    flap:         'flap',
    happy:        'happy',
    confirm:      'confirm',
    warning:      'warning'
};

// Throttle leggero per evitare raffiche durante gesture rapide
const SOUND_COOLDOWN_MS = {
    wheel: 28,
    tick: 24,
    'drag-step': 28,
    flap: 40
};

function getAudioContext() {
    const AudioCtor = typeof window !== 'undefined'
        ? (window.AudioContext || window.webkitAudioContext)
        : null;
    if (!AudioCtor) return null;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') {
        try { audioCtx.resume(); } catch (_) {}
    }
    return audioCtx;
}

function getNoiseBuffer(ctx) {
    if (shortNoiseBuffer && shortNoiseBuffer.sampleRate === ctx.sampleRate) {
        return shortNoiseBuffer;
    }
    const length = Math.max(1, Math.floor(ctx.sampleRate * 0.024));
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.26));
    }
    shortNoiseBuffer = buf;
    return buf;
}

function playFilteredClick(ctx, now, { freq = 1600, q = 2.4, duration = 0.018, vol = 0.018, offsetSec = 0 } = {}) {
    const startAt = now + offsetSec;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq, startAt);
    filter.Q.setValueAtTime(q, startAt);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(vol, startAt + 0.0025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(startAt);
    src.stop(startAt + duration + 0.008);
}

function playTone(ctx, now, {
    freq = 440,
    endFreq = null,
    duration = 0.06,
    vol = 0.022,
    type = 'sine',
    attack = 0.008,
    offsetSec = 0
} = {}) {
    const startAt = now + offsetSec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startAt);
    if (endFreq !== null && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startAt + duration);
    }
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(vol, startAt + Math.min(attack, duration * 0.45));
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startAt);
    osc.stop(startAt + duration + 0.015);
}

export function playSound(kind = 'tap') {
    if (!appState.settings?.sound_enabled) return false;

    const minGap = SOUND_COOLDOWN_MS[kind] || 0;
    if (minGap > 0) {
        const ts = typeof performance !== 'undefined' ? performance.now() : Date.now();
        const prev = lastSoundByKind.get(kind) || 0;
        if (ts - prev < minGap) return false;
        lastSoundByKind.set(kind, ts);
    }

    try {
        const ctx = getAudioContext();
        if (!ctx) return false;
        const now = ctx.currentTime;

        switch (kind) {
            case 'flap':
                // Micro-ticchettio meccanico del cartellone split-flap
                playFilteredClick(ctx, now, { freq: 1550, q: 2.4, duration: 0.022, vol: 0.022 });
                break;

            case 'wheel':
                // Scatto secco e caldo del cilindro 3D (tipo ghiera meccanica)
                playFilteredClick(ctx, now, { freq: 2150, q: 3.1, duration: 0.013, vol: 0.014 });
                playTone(ctx, now, { freq: 310, endFreq: 235, duration: 0.028, vol: 0.017, attack: 0.004 });
                break;

            case 'lens-red':
                // Pressione lente semaforo: interruttore relè caldo, neutro e mai punitivo (G4)
                playFilteredClick(ctx, now, { freq: 1120, q: 2.0, duration: 0.015, vol: 0.016 });
                playTone(ctx, now, { freq: 392.0, endFreq: 384.0, duration: 0.072, vol: 0.026, attack: 0.007 });
                break;

            case 'lens-yellow':
                // Pressione lente gialla: interruttore relè centrale (A4)
                playFilteredClick(ctx, now, { freq: 1220, q: 2.1, duration: 0.015, vol: 0.016 });
                playTone(ctx, now, { freq: 440.0, endFreq: 432.0, duration: 0.072, vol: 0.026, attack: 0.007 });
                break;

            case 'lens-green':
                // Pressione lente verde: interruttore relè aperto (C5)
                playFilteredClick(ctx, now, { freq: 1320, q: 2.2, duration: 0.015, vol: 0.016 });
                playTone(ctx, now, { freq: 523.25, endFreq: 516.0, duration: 0.076, vol: 0.026, attack: 0.007 });
                break;

            case 'clear':
                // Rilascio morbido (spegnimento lente / azzeramento)
                playFilteredClick(ctx, now, { freq: 920, q: 1.8, duration: 0.013, vol: 0.011 });
                playTone(ctx, now, { freq: 335, endFreq: 255, duration: 0.068, vol: 0.022, attack: 0.006 });
                break;

            case 'chrono-up':
                // Pulsante cronometro +5 (scatto preciso ascendente)
                playFilteredClick(ctx, now, { freq: 2450, q: 3.4, duration: 0.011, vol: 0.013 });
                playTone(ctx, now, { freq: 590, endFreq: 640, duration: 0.042, vol: 0.020, attack: 0.005 });
                break;

            case 'chrono-down':
                // Pulsante cronometro -5 (scatto preciso discendente)
                playFilteredClick(ctx, now, { freq: 2150, q: 3.2, duration: 0.011, vol: 0.013 });
                playTone(ctx, now, { freq: 500, endFreq: 450, duration: 0.042, vol: 0.019, attack: 0.005 });
                break;

            case 'chrono-start':
                // Pressione fisica del pulsante cronometro a terra (aggancio meccanico + avvio)
                playFilteredClick(ctx, now, { freq: 1380, q: 2.3, duration: 0.016, vol: 0.017 });
                playTone(ctx, now, { freq: 440, endFreq: 554.37, duration: 0.058, vol: 0.023, attack: 0.006 });
                break;

            case 'chrono-stop':
                // Rilascio/arresto del pulsante cronometro a terra (scatto di arresto + conferma)
                playFilteredClick(ctx, now, { freq: 1120, q: 2.1, duration: 0.016, vol: 0.016 });
                playTone(ctx, now, { freq: 493.88, endFreq: 392.0, duration: 0.068, vol: 0.023, attack: 0.006 });
                break;

            case 'day':
                // Tap su un giorno (Storico o timeline Habitat)
                playFilteredClick(ctx, now, { freq: 1750, q: 2.6, duration: 0.012, vol: 0.011 });
                playTone(ctx, now, { freq: 515, endFreq: 475, duration: 0.044, vol: 0.019, attack: 0.005 });
                break;

            case 'toggle-on':
                // Switch acceso / selezione vista
                playFilteredClick(ctx, now, { freq: 1850, q: 2.6, duration: 0.011, vol: 0.012 });
                playTone(ctx, now, { freq: 390, endFreq: 530, duration: 0.044, vol: 0.021, attack: 0.005 });
                break;

            case 'toggle-off':
                // Switch spento / archiviazione
                playFilteredClick(ctx, now, { freq: 1350, q: 2.2, duration: 0.011, vol: 0.011 });
                playTone(ctx, now, { freq: 455, endFreq: 335, duration: 0.044, vol: 0.019, attack: 0.005 });
                break;

            case 'drag-grab':
                // Presa tattile di una riga durante drag-and-drop
                playFilteredClick(ctx, now, { freq: 1200, q: 2.0, duration: 0.014, vol: 0.014 });
                playTone(ctx, now, { freq: 270, endFreq: 345, duration: 0.042, vol: 0.020, attack: 0.005 });
                break;

            case 'drag-step':
                // Scatto di scambio posizione durante drag-and-drop
                playFilteredClick(ctx, now, { freq: 1950, q: 3.0, duration: 0.012, vol: 0.012 });
                playTone(ctx, now, { freq: 375, endFreq: 340, duration: 0.026, vol: 0.016, attack: 0.004 });
                break;

            case 'drag-drop':
                // Posa morbida della riga riordinata
                playFilteredClick(ctx, now, { freq: 1050, q: 1.9, duration: 0.015, vol: 0.014 });
                playTone(ctx, now, { freq: 330, endFreq: 245, duration: 0.052, vol: 0.022, attack: 0.006 });
                break;

            case 'action':
                // Azione pulsante secondaria/modale in Impostazioni
                playTone(ctx, now, { freq: 485, endFreq: 515, duration: 0.048, vol: 0.020, attack: 0.006 });
                break;

            case 'confirm':
                // Conferma sobria (salvataggio, ripristino, export)
                playTone(ctx, now, { freq: 466.16, duration: 0.055, vol: 0.018, attack: 0.006, offsetSec: 0 });
                playTone(ctx, now, { freq: 587.33, duration: 0.085, vol: 0.021, attack: 0.007, offsetSec: 0.055 });
                break;

            case 'warning':
                // Avviso discreto (conferma eliminazione o rollback rete)
                playTone(ctx, now, { freq: 280, duration: 0.052, vol: 0.019, attack: 0.006, offsetSec: 0 });
                playTone(ctx, now, { freq: 250, duration: 0.062, vol: 0.018, attack: 0.006, offsetSec: 0.068 });
                break;

            case 'tick':
                // Micro-scatto leggero (marciapiede, cambio mese, selettori)
                playFilteredClick(ctx, now, { freq: 1900, q: 2.8, duration: 0.011, vol: 0.010 });
                playTone(ctx, now, { freq: 440, duration: 0.036, vol: 0.017, attack: 0.005 });
                break;

            case 'happy':
                // Saluto caldo di Oneto
                playTone(ctx, now, { freq: 523.25, duration: 0.085, vol: 0.021, attack: 0.009, offsetSec: 0 });
                playTone(ctx, now, { freq: 659.25, duration: 0.12, vol: 0.024, attack: 0.010, offsetSec: 0.072 });
                break;

            case 'tap':
            default:
                // Tocco leggero generico
                playTone(ctx, now, { freq: 560, duration: 0.068, vol: 0.024, attack: 0.007 });
                break;
        }
        return true;
    } catch (_) {
        return false;
    }
}

/**
 * Attiva in modo coordinato suono sintetizzato + feedback aptico coerente.
 * Entrambi rispettano automaticamente il toggle "Suoni discreti" nelle Impostazioni.
 */
export function playFeedback(kind = 'tap', { haptic = true, sound = true } = {}) {
    if (!appState.settings?.sound_enabled) return;
    if (sound) playSound(kind);
    if (haptic) {
        const hapticKind = typeof haptic === 'string'
            ? haptic
            : (FEEDBACK_HAPTIC_MAP[kind] || 'tap');
        triggerHaptic(hapticKind);
    }
}
