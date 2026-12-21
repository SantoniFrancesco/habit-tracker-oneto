/**
 * ENTRYPOINT APPLICATIVO — ONETO
 * Collega i moduli (Habitat, Storico, Impostazioni, Shell Marciapiede, Oneto World),
 * gestisce il bootstrap di sessione e la schermata di accesso multi-profilo.
 */

import { isSupabaseConfigured } from './config.js';
import {
    activateFirstAccess,
    checkInitialSession,
    loginProfile
} from './auth.js';
import { loadUserState } from './storage.js';
import { renderOnetoSVG } from './mascot.js';
import {
    appState,
    escapeHtml,
    getActiveCategories,
    rebuildDataIndexes
} from './state.js';
import {
    applyTheme,
    dom,
    generateAppleTouchIconPNG,
    initOverlayDismiss,
    showToast
} from './ui.js';
import {
    registerShellPanes,
    renderApp,
    teardownShellRuntime
} from './sidewalk-shell.js';
import {
    flushHabitatNoteSave,
    mountHabitatStage,
    teardownHabitatRuntime,
    updateHabitatStage
} from './habitat.js';
import {
    renderHistoryView,
    syncHistorySelectedDayUI
} from './history.js';
import {
    registerSettingsCallbacks,
    renderSettingsView
} from './settings.js';

// ============================================================================
// COLLEGAMENTO MODULI UI (ZERO DIPENDENZE CIRCOLARI)
// ============================================================================
registerShellPanes({
    mountHabitat: mountHabitatStage,
    updateHabitat: updateHabitatStage,
    teardownHabitat: teardownHabitatRuntime,
    flushHabitatNote: flushHabitatNoteSave,
    renderHistory: renderHistoryView,
    syncHistorySelectedDay: syncHistorySelectedDayUI,
    renderSettings: renderSettingsView
});

registerSettingsCallbacks({
    onReloadUserState: hydrateUserState,
    onSignedOut: () => renderLoginScreen()
});

initOverlayDismiss();

// ============================================================================
// BOOTSTRAP
// ============================================================================
function withBootTimeout(promise, ms = 12000, label = 'Timeout connessione a Supabase.') {
    let timer = null;
    return Promise.race([
        promise.finally(() => clearTimeout(timer)),
        new Promise((_, reject) => {
            timer = setTimeout(() => reject(new Error(label)), ms);
        })
    ]);
}

async function boot() {
    if (typeof window !== 'undefined') window.__onetoBooted = true;
    generateAppleTouchIconPNG();

    if (!isSupabaseConfigured()) {
        renderUnconfiguredScreen();
        return;
    }

    try {
        const res = await withBootTimeout(checkInitialSession(), 12000, 'Supabase non risponde. Controlla la connessione e riprova.');
        if (res.authenticated) {
            appState.authenticated = true;
            appState.user = res.user;
            appState.profile = res.profile;
            await withBootTimeout(hydrateUserState(), 12000, 'Caricamento dati troppo lento. Riprova.');
            renderApp();
        } else {
            appState.authenticated = false;
            appState.profiles = res.profiles;
            renderLoginScreen();
        }
    } catch (err) {
        console.error(err);
        document.body.classList.remove('mode-habitat');
        const rootEl = dom.rootEl;
        if (!rootEl) return;
        rootEl.classList.remove('has-shell');
        rootEl.innerHTML = `
            <div class="login-screen">
                <div class="login-hero">
                    ${renderOnetoSVG(92)}
                    <h1>Connessione interrotta</h1>
                    <p>${escapeHtml(err.message || 'Impossibile raggiungere Supabase.')}</p>
                </div>
                <button class="btn btn-primary btn-block" id="retry-boot-btn">Riprova</button>
            </div>
        `;
        document.getElementById('retry-boot-btn')?.addEventListener('click', boot);
    }
}

async function hydrateUserState() {
    const data = await loadUserState(appState.user.id);
    appState.settings = data.settings;
    appState.categories = data.categories;
    appState.entries = data.entries;
    appState.notes = data.notes;
    rebuildDataIndexes();

    applyTheme(appState.settings.theme);

    const activeCats = getActiveCategories();
    if (appState.activeCategoryIndex >= activeCats.length) {
        appState.activeCategoryIndex = Math.max(0, activeCats.length - 1);
    }

    const firstQuant = activeCats.find(c => c.type === 'numeric') || appState.categories.find(c => c.type === 'numeric');
    if (!appState.chartCategoryId || !appState.categories.some(c => c.id === appState.chartCategoryId)) {
        appState.chartCategoryId = firstQuant ? firstQuant.id : null;
    }
}

function renderUnconfiguredScreen() {
    document.body.classList.remove('mode-habitat');
    const rootEl = dom.rootEl;
    if (!rootEl) return;
    rootEl.classList.remove('has-shell');
    rootEl.innerHTML = `
        <div class="login-screen">
            <div class="login-hero">
                ${renderOnetoSVG(100)}
                <h1>Oneto</h1>
                <p>Oneto è pronto, manca solo il collegamento al tuo progetto Supabase.</p>
            </div>
            <div class="config-warning">
                <strong>Passaggio richiesto:</strong> apri <code>js/config.js</code> e inserisci la tua <code>SUPABASE_URL</code> e <code>SUPABASE_ANON_KEY</code>, poi ricarica la pagina.
            </div>
        </div>
    `;
}

// ============================================================================
// SCHERMATA DI ACCESSO MULTI-PROFILO
// ============================================================================
function renderLoginScreen(errorMessage = '') {
    teardownShellRuntime();
    document.body.classList.remove('mode-habitat');
    const rootEl = dom.rootEl;
    if (!rootEl) return;
    rootEl.classList.remove('has-shell');

    const selectedProfile = appState.profiles.find(p => p.slug === appState.selectedLoginSlug) || null;

    rootEl.innerHTML = `
        <div class="login-screen">
            <div class="login-hero">
                ${renderOnetoSVG(96)}
                <h1>Oneto</h1>
                <p>Habitat industriale. Scegli il tuo profilo per entrare.</p>
            </div>

            <div class="profiles-grid">
                ${appState.profiles.map(p => `
                    <button class="profile-card ${p.slug === appState.selectedLoginSlug ? 'selected' : ''}"
                            data-slug="${escapeHtml(p.slug)}">
                        <div class="profile-avatar-lg" style="background:${escapeHtml(p.avatar_color)}">
                            ${escapeHtml(p.display_name.charAt(0).toUpperCase())}
                        </div>
                        <div class="profile-card-name">${escapeHtml(p.display_name)}</div>
                        <span class="status-badge ${p.activated ? '' : 'new'}">
                            ${p.activated ? 'Accedi' : 'Primo accesso'}
                        </span>
                    </button>
                `).join('')}
            </div>

            ${selectedProfile ? renderAuthFormPanel(selectedProfile, errorMessage) : ''}
        </div>
    `;

    rootEl.querySelectorAll('.profile-card').forEach(btn => {
        btn.addEventListener('click', () => {
            appState.selectedLoginSlug = btn.dataset.slug;
            renderLoginScreen();
            setTimeout(() => document.getElementById('auth-password')?.focus(), 50);
        });
    });

    const form = document.getElementById('auth-form');
    if (form && selectedProfile) {
        form.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const submitBtn = document.getElementById('auth-submit-btn');
            const password = document.getElementById('auth-password').value;
            const confirm = document.getElementById('auth-confirm')?.value || '';

            submitBtn.disabled = true;
            submitBtn.textContent = 'Accesso in corso…';

            try {
                const res = selectedProfile.activated
                    ? await loginProfile(selectedProfile.slug, password)
                    : await activateFirstAccess(selectedProfile.slug, password, confirm);

                appState.authenticated = true;
                appState.user = res.user;
                appState.profile = res.profile;
                appState.selectedLoginSlug = null;
                await hydrateUserState();
                renderApp();
                showToast(`Bentornato, ${appState.profile.display_name}`);
            } catch (err) {
                renderLoginScreen(err.message);
            }
        });
    }
}

function renderAuthFormPanel(profile, errorMessage) {
    const isFirst = !profile.activated;
    return `
        <form id="auth-form" class="auth-panel">
            <h2>${isFirst ? `Ciao ${escapeHtml(profile.display_name)}` : `Bentornato, ${escapeHtml(profile.display_name)}`}</h2>
            <p class="auth-subtitle">
                ${isFirst
                    ? 'Primo accesso: crea la tua password personale per proteggere il tuo spazio.'
                    : 'Inserisci la tua password personale. Resterai connesso fino al logout.'}
            </p>

            <div class="field">
                <label for="auth-password">${isFirst ? 'Crea password (min. 6 caratteri)' : 'Password'}</label>
                <input id="auth-password" class="input" type="password" required minlength="6"
                       autocomplete="${isFirst ? 'new-password' : 'current-password'}" placeholder="••••••••">
            </div>

            ${isFirst ? `
                <div class="field">
                    <label for="auth-confirm">Conferma password</label>
                    <input id="auth-confirm" class="input" type="password" required minlength="6"
                           autocomplete="new-password" placeholder="Ripeti la password">
                </div>
            ` : ''}

            ${errorMessage ? `<div class="error-text">${escapeHtml(errorMessage)}</div>` : ''}

            <button id="auth-submit-btn" type="submit" class="btn btn-primary btn-block">
                ${isFirst ? 'Attiva profilo ed entra' : 'Entra'}
            </button>
        </form>
    `;
}

// Avvio applicazione
boot();
