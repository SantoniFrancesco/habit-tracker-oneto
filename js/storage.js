/**
 * STORAGE ADAPTER — UNICO MODULO CHE COMUNICA CON SUPABASE
 * Centralizza client, query, upsert sicuri e gestione errori.
 * Disaccoppiato dal resto della UI per facilitare eventuali wrapper nativi (Capacitor).
 */

import { CONFIG, DEFAULT_CATEGORIES, isSupabaseConfigured } from './config.js';
import {
    ARCHIVED_ICON_PREFIX,
    DEFAULT_SETTINGS,
    migrateStateIfNeeded,
    normalizeCategory
} from './migrations.js';

let supabaseClient = null;
// Rilevato automaticamente: se la tabella Supabase v1 non ha ancora la colonna `archived`,
// salva in modo non distruttivo tramite tag compatibile sul campo `icon` (invisibile in UI).
let categoriesHasArchivedCol = null;

function isMissingArchivedColumnError(error) {
    if (!error) return false;
    const msg = String(error.message || '').toLowerCase();
    return error.code === 'PGRST204' || (msg.includes('archived') && (msg.includes('column') || msg.includes('schema')));
}

function toDbCategoryRow(userId, cat, index, includeArchivedCol) {
    const clean = normalizeCategory(cat, index);
    if (includeArchivedCol) {
        return { user_id: userId, ...clean };
    }
    const { archived, ...legacyRow } = clean;
    return {
        user_id: userId,
        ...legacyRow,
        icon: archived ? `${ARCHIVED_ICON_PREFIX}${clean.icon}` : clean.icon
    };
}

async function upsertCategoryRowsSafe(sb, userId, cats, { single = false, ignoreDuplicates = false } = {}) {
    const tryWithArchived = categoriesHasArchivedCol !== false;
    const buildRows = (useArchived) => cats.map((c, idx) => toDbCategoryRow(userId, c, c.sort_order ?? idx, useArchived));

    const run = async (useArchived) => {
        const payload = single ? buildRows(useArchived)[0] : buildRows(useArchived);
        let q = sb.from('categories').upsert(payload, {
            onConflict: 'user_id,id',
            ...(ignoreDuplicates ? { ignoreDuplicates: true } : {})
        });
        if (single) q = q.select().single();
        return q;
    };

    let res = await run(tryWithArchived);
    if (res.error && tryWithArchived && isMissingArchivedColumnError(res.error)) {
        categoriesHasArchivedCol = false;
        res = await run(false);
    } else if (!res.error && tryWithArchived) {
        categoriesHasArchivedCol = true;
    }
    if (res.error) throw res.error;
    return res.data;
}

export function getSupabaseClient() {
    if (!isSupabaseConfigured()) {
        throw new Error('Supabase non configurato: imposta SUPABASE_URL e SUPABASE_ANON_KEY in js/config.js.');
    }
    if (!supabaseClient) {
        if (!window.supabase || typeof window.supabase.createClient !== 'function') {
            throw new Error('SDK Supabase non caricato. Verifica la connessione internet.');
        }
        supabaseClient = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY, {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: false
            }
        });
    }
    return supabaseClient;
}

// ============================================================================
// AUTENTICAZIONE & PROFILI
// ============================================================================

export async function fetchPublicProfiles() {
    const sb = getSupabaseClient();
    const { data, error } = await sb.rpc('get_public_profiles');
    if (error) throw error;
    return data || [];
}

export async function signUpAuth(email, password) {
    const sb = getSupabaseClient();
    const { data, error } = await sb.auth.signUp({ email, password });
    if (error) throw error;
    return data;
}

export async function signInAuth(email, password) {
    const sb = getSupabaseClient();
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
}

export async function activateProfileRPC(slug) {
    const sb = getSupabaseClient();
    const { data, error } = await sb.rpc('activate_profile', { p_slug: slug });
    if (error) throw error;
    return Array.isArray(data) ? data[0] : data;
}

export async function getActiveSession() {
    const sb = getSupabaseClient();
    const { data, error } = await sb.auth.getSession();
    if (error) throw error;
    return data.session;
}

export async function fetchOwnProfile(userId) {
    const sb = getSupabaseClient();
    const { data, error } = await sb
        .from('app_profiles')
        .select('slug, display_name, avatar_color, activated')
        .eq('user_id', userId)
        .maybeSingle();
    if (error) throw error;
    return data;
}

export async function signOutAuth() {
    const sb = getSupabaseClient();
    const { error } = await sb.auth.signOut();
    if (error) throw error;
}

// ============================================================================
// CARICAMENTO & SEED INIZIALE
// ============================================================================

export async function seedInitialUserData(userId) {
    const sb = getSupabaseClient();

    const { error: settingsErr } = await sb
        .from('user_settings')
        .upsert({ user_id: userId, ...DEFAULT_SETTINGS, updated_at: new Date().toISOString() }, {
            onConflict: 'user_id',
            ignoreDuplicates: true
        });
    if (settingsErr) throw settingsErr;

    const { count, error: countErr } = await sb
        .from('categories')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', userId);
    if (countErr) throw countErr;

    if (!count || count === 0) {
        await upsertCategoryRowsSafe(sb, userId, DEFAULT_CATEGORIES, { ignoreDuplicates: true });
    }
}

export async function loadUserState(userId) {
    const sb = getSupabaseClient();

    const [settingsRes, categoriesRes, entriesRes, notesRes] = await Promise.all([
        sb.from('user_settings').select('*').eq('user_id', userId).maybeSingle(),
        sb.from('categories').select('*').eq('user_id', userId).order('sort_order', { ascending: true }),
        sb.from('daily_entries').select('*').eq('user_id', userId).order('entry_date', { ascending: false }),
        sb.from('daily_notes').select('*').eq('user_id', userId).order('entry_date', { ascending: false })
    ]);

    if (settingsRes.error) throw settingsRes.error;
    if (categoriesRes.error) throw categoriesRes.error;
    if (entriesRes.error) throw entriesRes.error;
    if (notesRes.error) throw notesRes.error;

    // Se l'utente non ha ancora impostazioni o categorie (es. interruzione al primo setup), popola in modo sicuro
    if (!settingsRes.data) {
        await seedInitialUserData(userId);
        return loadUserState(userId);
    }

    if (Array.isArray(categoriesRes.data) && categoriesRes.data.length > 0) {
        categoriesHasArchivedCol = Object.prototype.hasOwnProperty.call(categoriesRes.data[0], 'archived');
    }

    const { state, migrated } = migrateStateIfNeeded({
        settings: settingsRes.data,
        categories: categoriesRes.data || [],
        entries: entriesRes.data || [],
        notes: notesRes.data || []
    });

    if (migrated) {
        try {
            await saveSettings(userId, { schema_version: state.settings.schema_version });
        } catch (err) {
            console.warn('Aggiornamento schema_version rimandato:', err);
        }
    }

    return state;
}

// ============================================================================
// SCRITTURA IMPOSTAZIONI, CATEGORIE, REGISTRAZIONI & NOTE
// ============================================================================

export async function saveSettings(userId, patch) {
    const sb = getSupabaseClient();
    const { data, error } = await sb
        .from('user_settings')
        .upsert({
            user_id: userId,
            ...patch,
            updated_at: new Date().toISOString()
        }, { onConflict: 'user_id' })
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function upsertCategory(userId, category) {
    const sb = getSupabaseClient();
    const data = await upsertCategoryRowsSafe(sb, userId, [category], { single: true });
    return normalizeCategory(data, data.sort_order);
}

export async function saveCategoriesOrder(userId, categories) {
    const sb = getSupabaseClient();
    const ordered = categories.map((cat, idx) => ({ ...cat, sort_order: idx + 1 }));
    await upsertCategoryRowsSafe(sb, userId, ordered);
}

export async function deleteCategory(userId, categoryId) {
    const sb = getSupabaseClient();
    const { error } = await sb
        .from('categories')
        .delete()
        .eq('user_id', userId)
        .eq('id', categoryId);
    if (error) throw error;
}

export async function upsertEntry(userId, { entry_date, category_id, value_color = null, value_num = null, is_demo = false }) {
    const sb = getSupabaseClient();
    const { data, error } = await sb
        .from('daily_entries')
        .upsert({
            user_id: userId,
            entry_date,
            category_id,
            value_color,
            value_num,
            is_demo,
            updated_at: new Date().toISOString()
        }, { onConflict: 'user_id,entry_date,category_id' })
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function deleteEntry(userId, entryDate, categoryId) {
    const sb = getSupabaseClient();
    const { error } = await sb
        .from('daily_entries')
        .delete()
        .eq('user_id', userId)
        .eq('entry_date', entryDate)
        .eq('category_id', categoryId);
    if (error) throw error;
}

export async function upsertNote(userId, entryDate, note, isDemo = false) {
    const sb = getSupabaseClient();
    const trimmed = note.trim();
    if (!trimmed) {
        const { error } = await sb
            .from('daily_notes')
            .delete()
            .eq('user_id', userId)
            .eq('entry_date', entryDate);
        if (error) throw error;
        return null;
    }

    const { data, error } = await sb
        .from('daily_notes')
        .upsert({
            user_id: userId,
            entry_date: entryDate,
            note: trimmed,
            is_demo: isDemo,
            updated_at: new Date().toISOString()
        }, { onConflict: 'user_id,entry_date' })
        .select()
        .single();
    if (error) throw error;
    return data;
}

// ============================================================================
// RIPRISTINO BACKUP
// ============================================================================

export async function restoreFromBackup(userId, state) {
    const sb = getSupabaseClient();

    await saveSettings(userId, state.settings);

    if (state.categories.length > 0) {
        await upsertCategoryRowsSafe(sb, userId, state.categories);
    }

    const validCategoryIds = new Set(state.categories.map(c => c.id));
    const safeEntries = state.entries.filter(e => validCategoryIds.has(e.category_id));
    if (safeEntries.length > 0) {
        const entryRows = safeEntries.map(e => ({
            user_id: userId,
            entry_date: e.entry_date,
            category_id: e.category_id,
            value_color: e.value_color,
            value_num: e.value_num,
            is_demo: Boolean(e.is_demo),
            updated_at: new Date().toISOString()
        }));
        const { error } = await sb
            .from('daily_entries')
            .upsert(entryRows, { onConflict: 'user_id,entry_date,category_id' });
        if (error) throw error;
    }

    if (state.notes.length > 0) {
        const noteRows = state.notes.map(n => ({
            user_id: userId,
            entry_date: n.entry_date,
            note: n.note,
            is_demo: Boolean(n.is_demo),
            updated_at: new Date().toISOString()
        }));
        const { error } = await sb
            .from('daily_notes')
            .upsert(noteRows, { onConflict: 'user_id,entry_date' });
        if (error) throw error;
    }
}