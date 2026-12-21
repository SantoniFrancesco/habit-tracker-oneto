/**
 * FEEDBACK APTICO (HAPTICS BRIDGE) — ONETO
 * - Usa navigator.vibrate() nei browser supportati con pattern brevi e sobri.
 * - Predisposto per aggancio immediato a @capacitor/haptics (Android / iOS)
 *   sia via auto-rilevazione di window.Capacitor.Plugins.Haptics sia via
 *   registerHapticsBridge(adapter).
 * - Rispetta sempre il toggle "Suoni discreti" nelle Impostazioni.
 */

import { appState } from './state.js';

/**
 * Specifica dei pattern tattili semantici:
 * - web: durata (ms) o sequenza [vibrate, pause, vibrate] per navigator.vibrate
 * - native: mapping diretto verso @capacitor/haptics (ImpactStyle / NotificationType / selectionChanged)
 * - minGapMs: throttle anti-spam per gesture continue (cilindro 3D, drag-and-drop, marciapiede)
 */
export const HAPTIC_PATTERNS = {
    detent:  { web: 6,            native: { kind: 'selection' },                         minGapMs: 26 },
    tap:     { web: 8,            native: { kind: 'impact', style: 'LIGHT' },            minGapMs: 24 },
    toggle:  { web: 10,           native: { kind: 'impact', style: 'LIGHT' },            minGapMs: 30 },
    step:    { web: 9,            native: { kind: 'impact', style: 'LIGHT' },            minGapMs: 24 },
    lens:    { web: 14,           native: { kind: 'impact', style: 'MEDIUM' },           minGapMs: 36 },
    clear:   { web: 7,            native: { kind: 'impact', style: 'LIGHT' },            minGapMs: 30 },
    grab:    { web: 12,           native: { kind: 'impact', style: 'MEDIUM' },           minGapMs: 40 },
    drop:    { web: [7, 22, 9],   native: { kind: 'impact', style: 'LIGHT' },            minGapMs: 40 },
    flap:    { web: 5,            native: { kind: 'impact', style: 'LIGHT' },            minGapMs: 45 },
    happy:   { web: [8, 34, 11],  native: { kind: 'notification', type: 'SUCCESS' },     minGapMs: 70 },
    confirm: { web: [9, 28, 12],  native: { kind: 'notification', type: 'SUCCESS' },     minGapMs: 60 },
    warning: { web: [14, 36, 14], native: { kind: 'notification', type: 'WARNING' },     minGapMs: 70 }
};

let customBridge = null;
const lastTriggerByKind = new Map();

/**
 * Registra un bridge aptico nativo (es. Capacitor Haptics plugin o wrapper custom).
 * Passare null per ripristinare il comportamento predefinito (auto-detect Capacitor / Web).
 *
 * Esempio futuro con Capacitor:
 *   import { Haptics } from '@capacitor/haptics';
 *   registerHapticsBridge(Haptics);
 */
export function registerHapticsBridge(adapter) {
    customBridge = adapter || null;
}

function getCapacitorHapticsPlugin() {
    if (typeof window === 'undefined') return null;
    return window.Capacitor?.Plugins?.Haptics || null;
}

export function getHapticsDriver() {
    if (customBridge) return 'native';
    if (getCapacitorHapticsPlugin()) return 'capacitor';
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') return 'web';
    return 'none';
}

export function isHapticsEnabled() {
    return Boolean(appState.settings?.sound_enabled);
}

function invokeNativeAdapter(adapter, spec) {
    if (!adapter || !spec) return false;
    const { native, web } = spec;
    try {
        let res;
        if (native?.kind === 'selection' && typeof adapter.selectionChanged === 'function') {
            res = adapter.selectionChanged();
        } else if (native?.kind === 'notification' && typeof adapter.notification === 'function') {
            res = adapter.notification({ type: native.type || 'SUCCESS' });
        } else if (typeof adapter.impact === 'function') {
            res = adapter.impact({ style: native?.style || 'LIGHT' });
        } else if (typeof adapter.vibrate === 'function') {
            const ms = Array.isArray(web) ? web.reduce((a, b) => a + b, 0) : (Number(web) || 10);
            res = adapter.vibrate({ duration: ms });
        } else {
            return false;
        }
        if (res && typeof res.catch === 'function') {
            res.catch(() => {});
        }
        return true;
    } catch (_) {
        return false;
    }
}

/**
 * Esegue un impulso aptico sobrio se il toggle "Suoni discreti" è attivo.
 * Ritorna true se l'impulso è stato inviato al bridge nativo o al browser.
 */
export function triggerHaptic(kind = 'tap') {
    if (!isHapticsEnabled()) return false;
    const spec = HAPTIC_PATTERNS[kind] || HAPTIC_PATTERNS.tap;

    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const prevTs = lastTriggerByKind.get(kind) || 0;
    if (now - prevTs < (spec.minGapMs || 24)) return false;
    lastTriggerByKind.set(kind, now);

    const adapter = customBridge || getCapacitorHapticsPlugin();
    if (adapter && invokeNativeAdapter(adapter, spec)) {
        return true;
    }

    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try {
            navigator.vibrate(spec.web);
            return true;
        } catch (_) {
            return false;
        }
    }
    return false;
}
