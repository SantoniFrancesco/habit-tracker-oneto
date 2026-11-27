/**
 * CONFIGURAZIONE CENTRALE — SEMAFORO (Oneto Habit Tracker)
 * Inserisci qui i dati del tuo progetto Supabase prima del deploy su GitHub Pages.
 */

export const CONFIG = {
    APP_NAME: 'Semaforo — Oneto Habit Tracker',
    APP_VERSION: '1.0.0',
    SCHEMA_VERSION: 1,

    // =========================================================================
    // SOSTITUISCI QUESTI DUE VALORI CON LE TUE CHIAVI PUBBLICHE SUPABASE
    // (Project Settings -> API -> Project URL & anon public key)
    // =========================================================================
    SUPABASE_URL: '[https://orgkaqcxqgrxmcvvatxc.supabase.co](https://orgkaqcxqgrxmcvvatxc.supabase.co)',
    SUPABASE_ANON_KEY: 'sb_publishable_Ad1CNnUot_AwzUQan6dvbw_f1P4mXoO',

    // Dominio sintetico invisibile all'utente per gestire Supabase Auth per nome
    INTERNAL_EMAIL_DOMAIN: 'oneto.local'
};

export function isSupabaseConfigured() {
    return (
        typeof CONFIG.SUPABASE_URL === 'string' &&
        CONFIG.SUPABASE_URL.startsWith('https://') &&
        !CONFIG.SUPABASE_URL.includes('INSERISCI_QUI') &&
        typeof CONFIG.SUPABASE_ANON_KEY === 'string' &&
        CONFIG.SUPABASE_ANON_KEY.length > 20 &&
        !CONFIG.SUPABASE_ANON_KEY.includes('INSERISCI_QUI')
    );
}

/**
 * Categorie iniziali popolate automaticamente al primo accesso di ogni profilo.
 * Completamente modificabili o eliminabili dalle Impostazioni.
 */
export const DEFAULT_CATEGORIES = [
    {
        id: 'cat_sonno',
        name: 'Sonno & Riposo',
        icon: '🌙',
        type: 'semaphore',
        frequency: 'daily',
        unit: '',
        step: 1,
        quick_chips: [],
        target: null,
        color: '#818CF8',
        sort_order: 1
    },
    {
        id: 'cat_energia',
        name: 'Energia & Focus',
        icon: '⚡',
        type: 'semaphore',
        frequency: 'daily',
        unit: '',
        step: 1,
        quick_chips: [],
        target: null,
        color: '#F59E0B',
        sort_order: 2
    },
    {
        id: 'cat_alimentazione',
        name: 'Alimentazione',
        icon: '🥗',
        type: 'semaphore',
        frequency: 'daily',
        unit: '',
        step: 1,
        quick_chips: [],
        target: null,
        color: '#34D399',
        sort_order: 3
    },
    {
        id: 'cat_lettura',
        name: 'Lettura / Studio',
        icon: '📖',
        type: 'numeric',
        frequency: 'daily',
        unit: 'min',
        step: 15,
        quick_chips: [15, 30, 45, 60],
        target: 30,
        color: '#60A5FA',
        sort_order: 4
    },
    {
        id: 'cat_sport',
        name: 'Sport / Movimento',
        icon: '🏃',
        type: 'numeric',
        frequency: 'flexible',
        unit: 'min',
        step: 15,
        quick_chips: [20, 30, 45, 60],
        target: 45,
        color: '#46B882',
        sort_order: 5
    },
    {
        id: 'cat_tempo_me',
        name: 'Tempo per me',
        icon: '🌿',
        type: 'semaphore',
        frequency: 'flexible',
        unit: '',
        step: 1,
        quick_chips: [],
        target: null,
        color: '#D98A6C',
        sort_order: 6
    }
];
