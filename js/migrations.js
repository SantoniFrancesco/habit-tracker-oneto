/**
 * GESTIONE SCHEMA VERSION & MIGRAZIONI NON DISTRUTTIVE
 * Garantisce che futuri aggiornamenti dell'app non corrompano né perdano mai i dati.
 */

import { CONFIG } from './config.js';

export const CURRENT_SCHEMA_VERSION = CONFIG.SCHEMA_VERSION;
export const ARCHIVED_ICON_PREFIX = '__arch__:';

export const DEFAULT_SETTINGS = {
    schema_version: CURRENT_SCHEMA_VERSION,
    theme: 'light',
    sound_enabled: true,
    reminder_enabled: true,
    reminder_time: '21:30',
    reminder_personality: 'gentile',
    demo_active: false
};

/**
 * Calcola le soglie Giallo e Verde per una categoria a tempo/quantitativa.
 * Compatibile con lo schema Supabase esistente: target = soglia Verde, quick_chips = [sogliaGiallo, sogliaVerde].
 */
export function getNumericThresholds(cat) {
    const rawTarget = cat?.target !== null && cat?.target !== undefined && cat?.target !== '' && Number.isFinite(Number(cat.target)) && Number(cat.target) > 0
        ? Number(cat.target)
        : null;
    const chips = Array.isArray(cat?.quick_chips)
        ? cat.quick_chips.map(Number).filter(n => Number.isFinite(n) && n > 0)
        : [];

    let greenMin = rawTarget;
    let yellowMin = null;

    if (chips.length === 2 && chips[0] < chips[1]) {
        yellowMin = chips[0];
        if (greenMin === null) greenMin = chips[1];
    }

    if (greenMin === null) greenMin = 30;
    if (yellowMin === null || yellowMin >= greenMin) {
        yellowMin = Math.max(1, Math.round(greenMin * 0.5));
    }

    return { yellowMin, greenMin };
}

/**
 * Restituisce il colore del semaforo ('red' | 'yellow' | 'green' | null) per una categoria a tempo.
 */
export function getNumericSemaphoreColor(cat, valueNum) {
    if (valueNum === null || valueNum === undefined || valueNum === '') return null;
    const val = Number(valueNum);
    if (!Number.isFinite(val) || val <= 0) return null;
    const { yellowMin, greenMin } = getNumericThresholds(cat);
    if (val >= greenMin) return 'green';
    if (val >= yellowMin) return 'yellow';
    return 'red';
}

/**
 * Normalizza in sicurezza una categoria assicurando tipi e campi validi.
 */
export function normalizeCategory(cat, index = 0) {
    const type = cat.type === 'numeric' ? 'numeric' : 'semaphore';
    const frequency = cat.frequency === 'flexible' ? 'flexible' : 'daily';
    const step = type === 'numeric' ? 5 : 1;
    const { yellowMin, greenMin } = type === 'numeric'
        ? getNumericThresholds(cat)
        : { yellowMin: null, greenMin: null };

    const rawIcon = String(cat.icon || '').trim();
    const hasArchiveTag = rawIcon.startsWith(ARCHIVED_ICON_PREFIX);
    const cleanIcon = hasArchiveTag
        ? rawIcon.slice(ARCHIVED_ICON_PREFIX.length).trim()
        : rawIcon;
    const archived = typeof cat.archived === 'boolean' ? cat.archived : hasArchiveTag;

    return {
        id: String(cat.id || `cat_${Date.now()}_${index}`),
        name: String(cat.name || 'Nuova abitudine').trim(),
        icon: cleanIcon || (type === 'numeric' ? '📊' : '●'),
        type,
        frequency,
        unit: type === 'numeric' ? String(cat.unit || 'min').trim() : '',
        step,
        quick_chips: type === 'numeric' ? [yellowMin, greenMin] : [],
        target: type === 'numeric' ? greenMin : null,
        color: String(cat.color || '#60A5FA'),
        sort_order: Number.isFinite(Number(cat.sort_order)) ? Number(cat.sort_order) : index + 1,
        archived
    };
}

/**
 * Registro delle migrazioni incrementali non distruttive.
 */
const MIGRATIONS = {
    1: (state) => {
        state.settings = {
            ...DEFAULT_SETTINGS,
            ...(state.settings || {}),
            schema_version: 1
        };
        state.categories = (state.categories || [])
            .map((c, idx) => normalizeCategory(c, idx))
            .sort((a, b) => a.sort_order - b.sort_order);
        return state;
    },
    2: (state) => {
        // v2: aggiunge lo stato non distruttivo `archived: boolean` su ogni categoria
        state.categories = (state.categories || [])
            .map((c, idx) => normalizeCategory(c, idx))
            .sort((a, b) => a.sort_order - b.sort_order);
        state.settings = {
            ...DEFAULT_SETTINGS,
            ...(state.settings || {}),
            schema_version: 2
        };
        return state;
    }
};

/**
 * Applica in sequenza tutte le migrazioni necessarie sullo stato caricato da Supabase.
 */
export function migrateStateIfNeeded(rawState) {
    const state = {
        settings: { ...DEFAULT_SETTINGS, ...(rawState.settings || {}) },
        categories: Array.isArray(rawState.categories) ? [...rawState.categories] : [],
        entries: Array.isArray(rawState.entries) ? [...rawState.entries] : [],
        notes: Array.isArray(rawState.notes) ? [...rawState.notes] : []
    };

    const startVersion = Number(state.settings.schema_version) || 0;
    let version = startVersion;
    let migrated = false;

    while (version < CURRENT_SCHEMA_VERSION) {
        const nextVersion = version + 1;
        if (typeof MIGRATIONS[nextVersion] === 'function') {
            MIGRATIONS[nextVersion](state);
        }
        version = nextVersion;
        state.settings.schema_version = version;
        migrated = true;
    }

    // Normalizzazione difensiva sempre attiva
    state.categories = state.categories
        .map((c, idx) => normalizeCategory(c, idx))
        .sort((a, b) => a.sort_order - b.sort_order);

    return { state, migrated };
}

/**
 * Valida e aggiorna un payload JSON importato da Backup prima del ripristino su Supabase.
 */
export function migrateBackupPayload(payload) {
    if (!payload || typeof payload !== 'object') {
        throw new Error('File di backup non valido.');
    }

    const rawCategories = Array.isArray(payload.categories) ? payload.categories : [];
    const rawEntries = Array.isArray(payload.entries) ? payload.entries : [];
    const rawNotes = Array.isArray(payload.notes) ? payload.notes : [];

    const { state } = migrateStateIfNeeded({
        settings: {
            ...DEFAULT_SETTINGS,
            ...(payload.settings || {}),
            schema_version: Number(payload.schema_version || payload.settings?.schema_version || 1)
        },
        categories: rawCategories,
        entries: rawEntries
            .filter(e => e && e.entry_date && e.category_id)
            .map(e => ({
                entry_date: String(e.entry_date).slice(0, 10),
                category_id: String(e.category_id),
                value_color: ['red', 'yellow', 'green'].includes(e.value_color) ? e.value_color : null,
                value_num: e.value_num !== null && e.value_num !== undefined && e.value_num !== ''
                    ? Number(e.value_num)
                    : null,
                is_demo: Boolean(e.is_demo)
            })),
        notes: rawNotes
            .filter(n => n && n.entry_date && typeof n.note === 'string')
            .map(n => ({
                entry_date: String(n.entry_date).slice(0, 10),
                note: n.note,
                is_demo: Boolean(n.is_demo)
            }))
    });

    return state;
}