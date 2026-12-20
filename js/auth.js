/**
 * AUTENTICAZIONE MULTI-PROFILO SENZA EMAIL VISIBILE
 * Gestisce la lista profili, il primo accesso con creazione password e la sessione persistente.
 */

import { CONFIG } from './config.js?v=20';
import {
    activateProfileRPC,
    fetchOwnProfile,
    fetchPublicProfiles,
    getActiveSession,
    seedInitialUserData,
    signInAuth,
    signOutAuth,
    signUpAuth
} from './storage.js?v=20';

function buildInternalEmail(slug) {
    return `${String(slug).trim().toLowerCase()}@${CONFIG.INTERNAL_EMAIL_DOMAIN}`;
}

export async function checkInitialSession() {
    const session = await getActiveSession();
    if (!session || !session.user) {
        const profiles = await fetchPublicProfiles();
        return { authenticated: false, profiles };
    }

    let profile = await fetchOwnProfile(session.user.id);
    if (!profile) {
        // Fallback se il profilo non fosse stato recuperato
        const fallbackName = (session.user.email || 'Utente').split('@')[0];
        profile = {
            slug: fallbackName,
            display_name: fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1),
            avatar_color: '#D98A6C',
            activated: true
        };
    }

    return {
        authenticated: true,
        user: session.user,
        profile
    };
}

export async function loadProfilesList() {
    return fetchPublicProfiles();
}

export async function activateFirstAccess(slug, password, confirmPassword) {
    if (!password || password.length < 6) {
        throw new Error('La password deve avere almeno 6 caratteri.');
    }
    if (password !== confirmPassword) {
        throw new Error('Le due password non coincidono.');
    }

    const email = buildInternalEmail(slug);

    // 1. Registrazione su Supabase Auth (Confirm Email disattivato -> sessione attiva subito)
    let authData;
    try {
        authData = await signUpAuth(email, password);
    } catch (err) {
        if (err.message && err.message.toLowerCase().includes('already registered')) {
            // Recupero elegante nel caso di un tentativo precedente interrotto prima dell'RPC
            authData = await signInAuth(email, password);
        } else {
            throw new Error(translateAuthError(err));
        }
    }

    if (!authData?.user) {
        throw new Error('Sessione non creata. Verifica che "Confirm email" sia disattivato su Supabase.');
    }

    // 2. Collegamento profilo + activated = true tramite RPC sicura
    const profile = await activateProfileRPC(slug);

    // 3. Creazione impostazioni e categorie di default
    await seedInitialUserData(authData.user.id);

    return { user: authData.user, profile };
}

export async function loginProfile(slug, password) {
    if (!password) {
        throw new Error('Inserisci la tua password personale.');
    }

    const email = buildInternalEmail(slug);
    try {
        const authData = await signInAuth(email, password);
        const profile = await fetchOwnProfile(authData.user.id);
        return {
            user: authData.user,
            profile: profile || {
                slug,
                display_name: slug.charAt(0).toUpperCase() + slug.slice(1),
                avatar_color: '#D98A6C',
                activated: true
            }
        };
    } catch (err) {
        throw new Error(translateAuthError(err));
    }
}

export async function logoutProfile() {
    await signOutAuth();
}

function translateAuthError(err) {
    const msg = (err?.message || '').toLowerCase();
    if (msg.includes('invalid login credentials')) return 'Password non corretta. Riprova.';
    if (msg.includes('password should be at least')) return 'Usa almeno 6 caratteri per la password.';
    if (msg.includes('rate limit')) return 'Troppi tentativi ravvicinati: attendi un minuto.';
    return err?.message || 'Errore durante l\'accesso.';
}