/**
 * APP CONTROLLER — SEMAFORO (Oneto Habit Tracker)
 * Gestisce stato UI, Semaforo-Habitat di Oneto (progressione giorno + meteo GPS/manuale),
 * viste Oggi / Storico / Impostazioni, export CSV/JSON e calendario .ics.
 */

import { CONFIG, isSupabaseConfigured } from './config.js?v=1';
import {
    activateFirstAccess,
    checkInitialSession,
    loadProfilesList,
    loginProfile,
    logoutProfile
} from './auth.js?v=1';
import {
    clearDemoData,
    deleteCategory,
    deleteEntry,
    insertDemoData,
    loadUserState,
    restoreFromBackup,
    saveCategoriesOrder,
    saveSettings,
    upsertCategory,
    upsertEntry,
    upsertNote
} from './storage.js?v=1';
import { migrateBackupPayload } from './migrations.js?v=1';
import {
    getOnetoMood,
    getRandomTapQuote,
    getReminderMessage,
    renderHabitatSVG,
    renderOnetoSVG,
    renderWeatherIconSVG
} from './mascot.js?v=2';
import { renderQuantitativeChart } from './charts.js?v=1';

// ============================================================================
// STATO GLOBALE APPLICATIVO
// ============================================================================
const appState = {
    authenticated: false,
    user: null,
    profile: null,
    profiles: [],
    selectedLoginSlug: null,

    activeTab: 'today',
    selectedDate: getTodayStr(),
    customOnetoQuote: null,
    celebratedDate: null,

    // Meteo habitat: mode = 'auto' | 'clear' | 'cloudy' | 'rain' | 'snow' | 'fog'
    weatherMode: loadSavedWeatherMode(),
    weatherCondition: loadCachedWeatherCondition(),

    settings: null,
    categories: [],
    entries: [],
    notes: [],

    historyPeriod: 14,
    chartCategoryId: null,
    chartType: 'line'
};

const rootEl = document.getElementById('app-root');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalBox = document.getElementById('modal-box');
const popoverBackdrop = document.getElementById('cell-popover-backdrop');
const popoverEl = document.getElementById('cell-popover');

// ============================================================================
// PROGRESSIONE GIORNATA & METEO (OPEN-METEO GPS + OVERRIDE MANUALE)
// ============================================================================
function getCurrentDayTelemetry() {
    const now = new Date();
    const hours = now.getHours() + now.getMinutes() / 60;

    let timePhase = 'night';
    if (hours >= 6 && hours < 12) timePhase = 'morning';
    else if (hours >= 12 && hours < 18) timePhase = 'afternoon';
    else if (hours >= 18 && hours < 21.5) timePhase = 'evening';

    // Progressione visiva continua della giornata (06:00 -> 00:00, o ciclo notturno)
    let dayProgress = 0.5;
    if (hours >= 6) {
        dayProgress = Math.min(1, (hours - 6) / 18);
    } else {
        dayProgress = 0.08 + (hours / 6) * 0.12;
    }

    return { timePhase, dayProgress };
}

function loadSavedWeatherMode() {
    try {
        const v = localStorage.getItem('oneto_weather_mode');
        if (['auto', 'clear', 'cloudy', 'rain', 'snow', 'fog'].includes(v)) return v;
    } catch (_) {}
    return 'clear';
}

function loadCachedWeatherCondition() {
    try {
        const mode = loadSavedWeatherMode();
        if (mode !== 'auto') return mode;
        const raw = localStorage.getItem('oneto_weather_cache');
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed?.condition) return parsed.condition;
        }
    } catch (_) {}
    return 'clear';
}

function mapWmoCodeToCondition(code) {
    const c = Number(code);
    if (c === 0 || c === 1) return 'clear';
    if (c === 2 || c === 3) return 'cloudy';
    if (c === 45 || c === 48) return 'fog';
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'snow';
    return 'rain';
}

async function syncAutoWeather(forceRefresh = false) {
    if (appState.weatherMode !== 'auto') return;

    // Usa cache locale se più recente di 30 minuti
    if (!forceRefresh) {
        try {
            const raw = localStorage.getItem('oneto_weather_cache');
            if (raw) {
                const cached = JSON.parse(raw);
                if (cached?.condition && Date.now() - cached.ts < 30 * 60 * 1000) {
                    appState.weatherCondition = cached.condition;
                    return;
                }
            }
        } catch (_) {}
    }

    if (!('geolocation' in navigator)) {
        showToast('Geolocalizzazione non disponibile: scegli il meteo manualmente.');
        return;
    }

    return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                try {
                    const { latitude, longitude } = pos.coords;
                    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude.toFixed(4)}&longitude=${longitude.toFixed(4)}&current=weather_code`;
                    const res = await fetch(url);
                    if (!res.ok) throw new Error('Meteo non raggiungibile');
                    const data = await res.json();
                    const condition = mapWmoCodeToCondition(data?.current?.weather_code);
                    appState.weatherCondition = condition;
                    try {
                        localStorage.setItem('oneto_weather_cache', JSON.stringify({ condition, ts: Date.now() }));
                    } catch (_) {}
                    if (appState.authenticated && appState.activeTab === 'today') {
                        renderCurrentView();
                    }
                    if (forceRefresh) showToast('Habitat allineato al meteo reale.');
                } catch (_) {
                    if (forceRefresh) showToast('Impossibile leggere il meteo ora.');
                }
                resolve();
            },
            () => {
                if (forceRefresh) {
                    showToast('Posizione non concessa: puoi scegliere il meteo a mano.');
                }
                resolve();
            },
            { timeout: 8000, maximumAge: 15 * 60 * 1000 }
        );
    });
}

function setWeatherMode(mode) {
    appState.weatherMode = mode;
    try { localStorage.setItem('oneto_weather_mode', mode); } catch (_) {}

    if (mode === 'auto') {
        syncAutoWeather(true);
    } else {
        appState.weatherCondition = mode;
    }
    renderCurrentView();
}

// ============================================================================
// UTILITÀ DATE LOCALI
// ============================================================================
function formatLocalDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function getTodayStr() { return formatLocalDate(new Date()); }

function parseLocalDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
}

function shiftDate(iso, deltaDays) {
    const d = parseLocalDate(iso);
    d.setDate(d.getDate() + deltaDays);
    return formatLocalDate(d);
}

function getDateSeriesEndingAt(endIso, count) {
    const arr = [];
    for (let i = count - 1; i >= 0; i--) {
        arr.push(shiftDate(endIso, -i));
    }
    return arr;
}

function formatReadableDate(iso) {
    const today = getTodayStr();
    if (iso === today) return 'Oggi';
    if (iso === shiftDate(today, -1)) return 'Ieri';
    const d = parseLocalDate(iso);
    return d.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' });
}

function formatTableDate(iso) {
    const d = parseLocalDate(iso);
    return d.toLocaleDateString('it-IT', { weekday: 'short', day: '2-digit', month: '2-digit' });
}

function formatDayInitial(iso) {
    return parseLocalDate(iso).toLocaleDateString('it-IT', { weekday: 'narrow' });
}

function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}

function buildEntriesMap() {
    const map = new Map();
    for (const e of appState.entries) {
        map.set(`${e.entry_date}::${e.category_id}`, e);
    }
    return map;
}

function buildNotesMap() {
    const map = new Map();
    for (const n of appState.notes) {
        map.set(n.entry_date, n);
    }
    return map;
}

// ============================================================================
// TEMA, ICONA APPLE PNG DINAMICA, AUDIO DISCRETO & CONFETTI
// ============================================================================
function applyTheme(theme) {
    const t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', t === 'light' ? '#F4F0E8' : '#121417');
    try { localStorage.setItem('oneto_theme', t); } catch (_) {}
}

function generateAppleTouchIconPNG() {
    try {
        const canvas = document.createElement('canvas');
        canvas.width = 180;
        canvas.height = 180;
        const ctx = canvas.getContext('2d');
        const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 184 184"><rect width="184" height="184" rx="40" fill="#171A1F"/>${renderOnetoSVG('happy', 184).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
        const img = new Image();
        img.onload = () => {
            ctx.drawImage(img, 0, 0, 180, 180);
            const link = document.getElementById('apple-touch-icon-link');
            if (link) link.href = canvas.toDataURL('image/png');
        };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
    } catch (_) {}
}

let audioCtx = null;
function playSound(kind = 'tap') {
    if (!appState.settings?.sound_enabled) return;
    try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtx) audioCtx = new AudioCtor();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const now = audioCtx.currentTime;
        const playTone = (freq, startOffset, duration, vol = 0.055) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + startOffset);
            gain.gain.setValueAtTime(0.0001, now + startOffset);
            gain.gain.exponentialRampToValueAtTime(vol, now + startOffset + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + startOffset);
            osc.stop(now + startOffset + duration + 0.02);
        };

        if (kind === 'clear') {
            playTone(320, 0, 0.1, 0.038);
        } else if (kind === 'complete') {
            playTone(523.25, 0, 0.2, 0.05);
            playTone(659.25, 0.09, 0.22, 0.05);
            playTone(783.99, 0.18, 0.3, 0.055);
        } else {
            playTone(587.33, 0, 0.11, 0.042);
        }
    } catch (_) {}
}

function launchSubtleConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const colors = ['#47A97C', '#DFAA3E', '#C87D55', '#E6CEBC', '#D65D57'];
    const particles = Array.from({ length: 32 }, () => ({
        x: window.innerWidth * (0.22 + Math.random() * 0.56),
        y: window.innerHeight * 0.26,
        vx: (Math.random() - 0.5) * 5.5,
        vy: -3 - Math.random() * 4.5,
        size: 4 + Math.random() * 3.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        rot: Math.random() * Math.PI
    }));

    let frame = 0;
    function tick() {
        frame++;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        let alive = false;
        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.18;
            p.life -= 0.017;
            p.rot += 0.09;
            if (p.life > 0) {
                alive = true;
                ctx.save();
                ctx.globalAlpha = Math.max(0, p.life);
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
                ctx.restore();
            }
        }
        if (alive && frame < 90) {
            requestAnimationFrame(tick);
        } else {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
    }
    requestAnimationFrame(tick);
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2600);
}

function showOnetoPushBanner({ title, body, expression }) {
    const banner = document.getElementById('oneto-push-banner');
    banner.innerHTML = `
        <div style="flex-shrink:0">${renderOnetoSVG(expression, 52)}</div>
        <div style="flex:1;min-width:0">
            <div style="font-weight:700;font-size:0.86rem;margin-bottom:2px">${escapeHtml(title)}</div>
            <div style="font-size:0.8rem;color:var(--text-secondary)">${escapeHtml(body)}</div>
        </div>
    `;
    banner.classList.remove('hidden');
    clearTimeout(banner._timer);
    banner._timer = setTimeout(() => banner.classList.add('hidden'), 5200);
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
async function boot() {
    generateAppleTouchIconPNG();

    if (!isSupabaseConfigured()) {
        renderUnconfiguredScreen();
        return;
    }

    try {
        const res = await checkInitialSession();
        if (res.authenticated) {
            appState.authenticated = true;
            appState.user = res.user;
            appState.profile = res.profile;
            await hydrateUserState();
            renderApp();
            if (appState.weatherMode === 'auto') syncAutoWeather(false);
        } else {
            appState.authenticated = false;
            appState.profiles = res.profiles;
            renderLoginScreen();
        }
    } catch (err) {
        console.error(err);
        rootEl.innerHTML = `
            <div class="login-screen">
                <div class="login-hero">
                    ${renderOnetoSVG('gentle', 92)}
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

    applyTheme(appState.settings.theme);

    const firstQuant = appState.categories.find(c => c.type === 'numeric');
    if (!appState.chartCategoryId || !appState.categories.some(c => c.id === appState.chartCategoryId)) {
        appState.chartCategoryId = firstQuant ? firstQuant.id : null;
    }
}

function renderUnconfiguredScreen() {
    rootEl.innerHTML = `
        <div class="login-screen">
            <div class="login-hero">
                ${renderOnetoSVG('calm', 100)}
                <h1>Semaforo</h1>
                <p>Oneto è pronto, manca solo il collegamento al tuo progetto Supabase.</p>
            </div>
            <div class="config-warning">
                <strong>Passaggio richiesto:</strong> apri <code>js/config.js</code> e inserisci la tua <code>SUPABASE_URL</code> e <code>SUPABASE_ANON_KEY</code>, poi ricarica la pagina.
            </div>
        </div>
    `;
}

// ============================================================================
// SCHERMATA 1: ACCESSO MULTI-PROFILO
// ============================================================================
function renderLoginScreen(errorMessage = '') {
    const selectedProfile = appState.profiles.find(p => p.slug === appState.selectedLoginSlug) || null;

    rootEl.innerHTML = `
        <div class="login-screen">
            <div class="login-hero">
                ${renderOnetoSVG(selectedProfile ? 'happy' : 'calm', 102)}
                <h1>Semaforo</h1>
                <p>Costanza gentile sul lungo periodo, senza pressioni. Scegli il tuo profilo per iniziare.</p>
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
                if (appState.weatherMode === 'auto') syncAutoWeather(false);
                showToast(`Bentornato, ${appState.profile.display_name}!`);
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

// ============================================================================
// SHELL PRINCIPALE APP
// ============================================================================
function renderApp() {
    const isDark = appState.settings.theme !== 'light';
    const soundOn = Boolean(appState.settings.sound_enabled);

    rootEl.innerHTML = `
        <div class="app-shell">
            <header class="top-bar">
                <button class="profile-pill" id="switch-profile-btn" title="Cambia profilo / Esci">
                    <span class="profile-dot" style="background:${escapeHtml(appState.profile.avatar_color || '#C87D55')}">
                        ${escapeHtml(appState.profile.display_name.charAt(0).toUpperCase())}
                    </span>
                    <span>${escapeHtml(appState.profile.display_name)}</span>
                </button>

                <div class="top-actions">
                    <button class="icon-btn" id="toggle-sound-btn" aria-label="Audio feedback" title="${soundOn ? 'Disattiva suoni' : 'Attiva suoni'}">
                        ${soundOn ? '🔊' : '🔇'}
                    </button>
                    <button class="icon-btn" id="toggle-theme-btn" aria-label="Cambia tema" title="Cambia tema">
                        ${isDark ? '☀️' : '🌙'}
                    </button>
                </div>
            </header>

            <main id="view-container"></main>
        </div>

        <nav class="bottom-nav" aria-label="Navigazione principale">
            <div class="bottom-nav-inner">
                <button class="nav-item ${appState.activeTab === 'today' ? 'active' : ''}" data-tab="today">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>
                    <span>Oggi</span>
                </button>
                <button class="nav-item ${appState.activeTab === 'history' ? 'active' : ''}" data-tab="history">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 5-6"/></svg>
                    <span>Storico</span>
                </button>
                <button class="nav-item ${appState.activeTab === 'settings' ? 'active' : ''}" data-tab="settings">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                    <span>Impostazioni</span>
                </button>
            </div>
        </nav>
    `;

    bindShellEvents();
    renderCurrentView();
}

function bindShellEvents() {
    document.getElementById('toggle-theme-btn')?.addEventListener('click', async () => {
        const next = appState.settings.theme === 'light' ? 'dark' : 'light';
        appState.settings.theme = next;
        applyTheme(next);
        renderApp();
        try { await saveSettings(appState.user.id, { theme: next }); } catch (_) {}
    });

    document.getElementById('toggle-sound-btn')?.addEventListener('click', async () => {
        const next = !appState.settings.sound_enabled;
        appState.settings.sound_enabled = next;
        if (next) playSound('tap');
        renderApp();
        try { await saveSettings(appState.user.id, { sound_enabled: next }); } catch (_) {}
    });

    document.getElementById('switch-profile-btn')?.addEventListener('click', () => {
        openConfirmModal({
            title: `Profilo ${appState.profile.display_name}`,
            message: 'Vuoi uscire e tornare alla scelta profilo?',
            confirmLabel: 'Esci / Cambia profilo',
            onConfirm: async () => {
                await logoutProfile();
                appState.authenticated = false;
                appState.user = null;
                appState.profile = null;
                appState.profiles = await loadProfilesList();
                renderLoginScreen();
            }
        });
    });

    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            appState.activeTab = btn.dataset.tab;
            closePopover();
            renderApp();
        });
    });
}

function renderCurrentView() {
    const container = document.getElementById('view-container');
    if (!container) return;

    if (appState.activeTab === 'today') {
        renderTodayView(container);
    } else if (appState.activeTab === 'history') {
        renderHistoryView(container);
    } else {
        renderSettingsView(container);
    }
}

// ============================================================================
// VISTA 1: OGGI (SEMAFORO-HABITAT + CHECK-IN RAPIDO)
// ============================================================================
function renderTodayView(container) {
    const dateStr = appState.selectedDate;
    const isToday = dateStr === getTodayStr();
    const entriesMap = buildEntriesMap();
    const notesMap = buildNotesMap();

    const dailyCats = appState.categories.filter(c => c.frequency === 'daily');
    const flexibleCats = appState.categories.filter(c => c.frequency === 'flexible');

    let dailyDone = 0;
    let hasRed = false;
    let hasGreen = false;
    const semCounts = { red: 0, yellow: 0, green: 0 };

    for (const c of appState.categories) {
        const e = entriesMap.get(`${dateStr}::${c.id}`);
        if (e?.value_color && semCounts[e.value_color] !== undefined) {
            semCounts[e.value_color]++;
        }
        if (c.frequency === 'daily' && isEntryFilled(c, e)) {
            dailyDone++;
            if (e.value_color === 'red') hasRed = true;
            if (e.value_color === 'green') hasGreen = true;
        }
    }

    const dailyTotal = dailyCats.length;
    const pct = dailyTotal > 0 ? Math.round((dailyDone / dailyTotal) * 100) : 0;
    const mood = getOnetoMood({ dailyDone, dailyTotal, hasRed, hasGreen, isToday });
    const displayQuote = appState.customOnetoQuote || mood.quote;

    const { timePhase, dayProgress } = getCurrentDayTelemetry();
    const isLight = appState.settings.theme === 'light';
    const last7 = getDateSeriesEndingAt(dateStr, 7);
    const currentNote = notesMap.get(dateStr)?.note || '';

    container.innerHTML = `
        <!-- Semaforo-Habitat geometrico (zero scritte ora/meteo) -->
        <section class="habitat-card">
            <div class="habitat-stage-wrap">
                <button id="oneto-mascot-btn" class="habitat-tap-area" aria-label="Tocca Oneto nell'habitat">
                    ${renderHabitatSVG({
                        expression: mood.expression,
                        timePhase,
                        dayProgress,
                        weather: appState.weatherCondition,
                        dailyDone,
                        dailyTotal,
                        semCounts,
                        isLight
                    })}
                </button>
                <button id="weather-trigger-btn" class="weather-icon-btn" aria-label="Imposta atmosfera meteo" title="Atmosfera meteo">
                    ${renderWeatherIconSVG(appState.weatherCondition, 17)}
                    ${appState.weatherMode === 'auto' ? '<span class="gps-dot" aria-hidden="true"></span>' : ''}
                </button>
            </div>
            <div class="habitat-footer">
                <p id="oneto-quote-text" class="mascot-quote">${escapeHtml(displayQuote)}</p>
            </div>
        </section>

        <!-- Navigazione Giorno -->
        <section class="date-bar">
            <button class="date-nav-btn" id="prev-day-btn" aria-label="Giorno precedente">‹</button>
            <div class="date-center">
                <span class="date-label">${escapeHtml(formatReadableDate(dateStr))}</span>
                ${!isToday ? `<button class="today-jump-btn" id="jump-today-btn">Torna a Oggi</button>` : ''}
            </div>
            <button class="date-nav-btn" id="next-day-btn" aria-label="Giorno successivo" ${isToday ? 'disabled' : ''}>›</button>
        </section>

        <!-- Barra avanzamento solo categorie Quotidiane -->
        <section class="progress-card">
            <div class="progress-header">
                <span>Quotidiane registrate</span>
                <strong>${dailyDone} / ${dailyTotal}</strong>
            </div>
            <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
            </div>
        </section>

        <!-- Abitudini Quotidiane -->
        <div class="section-header">
            <h2 class="section-title">Quotidiane</h2>
            <span class="section-hint">Contano nel progresso</span>
        </div>
        <div class="habit-list">
            ${dailyCats.length > 0
                ? dailyCats.map(c => renderHabitCard(c, dateStr, entriesMap, last7)).join('')
                : `<div class="empty-state">Nessuna categoria quotidiana. Creane una nelle Impostazioni.</div>`}
        </div>

        <!-- Abitudini Flessibili -->
        ${flexibleCats.length > 0 ? `
            <div class="section-header">
                <h2 class="section-title">Flessibili</h2>
                <span class="section-hint">Opzionali, senza vincoli</span>
            </div>
            <div class="habit-list">
                ${flexibleCats.map(c => renderHabitCard(c, dateStr, entriesMap, last7)).join('')}
            </div>
        ` : ''}

        <!-- Nota lampo serale -->
        <section class="note-card">
            <div class="note-header">
                <span>📝 Nota lampo serale (opzionale)</span>
                <span id="note-save-status" style="font-size:0.75rem;color:var(--text-muted)"></span>
            </div>
            <textarea id="daily-note-input" class="note-textarea"
                      placeholder="Un pensiero veloce su oggi…">${escapeHtml(currentNote)}</textarea>
        </section>
    `;

    bindTodayEvents(dailyCats);
}

function openWeatherPopover(anchorEl) {
    const options = [
        { id: 'auto', label: 'GPS Auto' },
        { id: 'clear', label: 'Sereno' },
        { id: 'cloudy', label: 'Nuvoloso' },
        { id: 'rain', label: 'Pioggia' },
        { id: 'snow', label: 'Neve' },
        { id: 'fog', label: 'Nebbia' }
    ];

    popoverEl.innerHTML = `
        <div class="popover-title">Atmosfera habitat</div>
        <div class="popover-date">Allinea con posizione o scegli a mano</div>
        <div class="weather-picker-grid">
            ${options.map(opt => `
                <button class="weather-choice-btn ${appState.weatherMode === opt.id ? 'active' : ''}" data-w-mode="${opt.id}">
                    ${renderWeatherIconSVG(opt.id, 18)}
                    <span>${opt.label}</span>
                </button>
            `).join('')}
        </div>
    `;

    popoverBackdrop.classList.remove('hidden');
    popoverEl.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const popRect = popoverEl.getBoundingClientRect();
    const left = Math.max(12, Math.min(window.innerWidth - popRect.width - 12, rect.right - popRect.width));
    const top = Math.min(window.innerHeight - popRect.height - 16, rect.bottom + 8);
    popoverEl.style.left = `${left}px`;
    popoverEl.style.top = `${top}px`;

    popoverEl.querySelectorAll('[data-w-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.wMode;
            closePopover();
            setWeatherMode(mode);
        });
    });
}

function isEntryFilled(category, entry) {
    if (!entry) return false;
    if (category.type === 'semaphore') return Boolean(entry.value_color);
    return entry.value_num !== null && entry.value_num !== undefined;
}

function renderHabitCard(cat, dateStr, entriesMap, last7) {
    const entry = entriesMap.get(`${dateStr}::${cat.id}`);
    const filled = isEntryFilled(cat, entry);

    const miniStrip = `
        <div class="mini-strip">
            <span class="mini-strip-label">Ultimi 7g</span>
            ${last7.map(d => {
                const e = entriesMap.get(`${d}::${cat.id}`);
                let dotClass = 'mini-dot';
                let dotStyle = '';
                if (cat.type === 'semaphore' && e?.value_color) {
                    dotClass += ` ${e.value_color}`;
                } else if (cat.type === 'numeric' && e && e.value_num !== null && e.value_num !== undefined) {
                    dotClass += ' num';
                    dotStyle = `background:${escapeHtml(cat.color)}`;
                }
                return `
                    <div class="mini-day ${d === dateStr ? 'is-current' : ''}">
                        <span class="${dotClass}" style="${dotStyle}"></span>
                        <span class="mini-day-lbl">${escapeHtml(formatDayInitial(d))}</span>
                    </div>
                `;
            }).join('')}
        </div>
    `;

    if (cat.type === 'semaphore') {
        const activeColor = entry?.value_color || null;
        return `
            <article class="habit-card ${filled ? 'is-filled' : ''}" data-cat-id="${escapeHtml(cat.id)}">
                <div class="habit-top">
                    <div class="habit-info">
                        <span class="habit-icon">${escapeHtml(cat.icon)}</span>
                        <div class="habit-name-wrap">
                            <div class="habit-name">${escapeHtml(cat.name)}</div>
                        </div>
                    </div>
                    <div class="semaphore-group" role="group" aria-label="${escapeHtml(cat.name)}">
                        <button class="sem-btn ${activeColor === 'red' ? 'active' : ''}"
                                data-action="sem" data-cat="${escapeHtml(cat.id)}" data-color="red"
                                aria-label="Rosso" aria-pressed="${activeColor === 'red'}"></button>
                        <button class="sem-btn ${activeColor === 'yellow' ? 'active' : ''}"
                                data-action="sem" data-cat="${escapeHtml(cat.id)}" data-color="yellow"
                                aria-label="Giallo" aria-pressed="${activeColor === 'yellow'}"></button>
                        <button class="sem-btn ${activeColor === 'green' ? 'active' : ''}"
                                data-action="sem" data-cat="${escapeHtml(cat.id)}" data-color="green"
                                aria-label="Verde" aria-pressed="${activeColor === 'green'}"></button>
                    </div>
                </div>
                ${miniStrip}
            </article>
        `;
    }

    const val = entry && entry.value_num !== null && entry.value_num !== undefined ? entry.value_num : '';
    const chips = Array.isArray(cat.quick_chips) && cat.quick_chips.length > 0
        ? cat.quick_chips
        : [cat.step, cat.step * 2, cat.step * 3, cat.step * 4];

    return `
        <article class="habit-card ${filled ? 'is-filled' : ''}" data-cat-id="${escapeHtml(cat.id)}">
            <div class="habit-top">
                <div class="habit-info">
                    <span class="habit-icon">${escapeHtml(cat.icon)}</span>
                    <div class="habit-name-wrap">
                        <div class="habit-name">${escapeHtml(cat.name)}</div>
                        ${cat.target ? `<div class="habit-meta">Rif. ${cat.target} ${escapeHtml(cat.unit)}</div>` : ''}
                    </div>
                </div>
            </div>

            <div class="quant-controls">
                <button class="step-btn" data-action="step" data-dir="-1" data-cat="${escapeHtml(cat.id)}" aria-label="Diminuisci">−</button>
                <div class="quant-input-wrap">
                    <input class="quant-input" type="number" inputmode="decimal" min="0" step="any"
                           placeholder="—" value="${val}" data-action="num-input" data-cat="${escapeHtml(cat.id)}"
                           aria-label="${escapeHtml(cat.name)}">
                    <span class="quant-unit">${escapeHtml(cat.unit)}</span>
                </div>
                <button class="step-btn" data-action="step" data-dir="1" data-cat="${escapeHtml(cat.id)}" aria-label="Aumenta">+</button>
                <button class="clear-btn" data-action="clear-num" data-cat="${escapeHtml(cat.id)}" aria-label="Svuota giorno" title="Svuota">×</button>
            </div>

            <div class="chip-row">
                ${chips.map(v => `
                    <button class="quick-chip" data-action="chip" data-cat="${escapeHtml(cat.id)}" data-add="${v}">
                        +${v} ${escapeHtml(cat.unit)}
                    </button>
                `).join('')}
            </div>

            ${miniStrip}
        </article>
    `;
}

function bindTodayEvents(dailyCats) {
    const mascotBtn = document.getElementById('oneto-mascot-btn');
    mascotBtn?.addEventListener('click', () => {
        mascotBtn.classList.remove('oneto-wiggle');
        void mascotBtn.offsetWidth;
        mascotBtn.classList.add('oneto-wiggle');
        appState.customOnetoQuote = getRandomTapQuote();
        const qEl = document.getElementById('oneto-quote-text');
        if (qEl) qEl.textContent = appState.customOnetoQuote;
        playSound('tap');
    });

    const weatherBtn = document.getElementById('weather-trigger-btn');
    weatherBtn?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openWeatherPopover(weatherBtn);
    });

    document.getElementById('prev-day-btn')?.addEventListener('click', () => {
        appState.selectedDate = shiftDate(appState.selectedDate, -1);
        appState.customOnetoQuote = null;
        renderCurrentView();
    });

    document.getElementById('next-day-btn')?.addEventListener('click', () => {
        const next = shiftDate(appState.selectedDate, 1);
        if (next <= getTodayStr()) {
            appState.selectedDate = next;
            appState.customOnetoQuote = null;
            renderCurrentView();
        }
    });

    document.getElementById('jump-today-btn')?.addEventListener('click', () => {
        appState.selectedDate = getTodayStr();
        appState.customOnetoQuote = null;
        renderCurrentView();
    });

    document.querySelectorAll('[data-action="sem"]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const catId = btn.dataset.cat;
            const color = btn.dataset.color;
            const existing = buildEntriesMap().get(`${appState.selectedDate}::${catId}`);
            const nextColor = existing?.value_color === color ? null : color;
            await saveCellValue(appState.selectedDate, catId, { value_color: nextColor, value_num: null }, dailyCats);
        });
    });

    document.querySelectorAll('[data-action="step"]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const catId = btn.dataset.cat;
            const dir = Number(btn.dataset.dir);
            const cat = appState.categories.find(c => c.id === catId);
            const existing = buildEntriesMap().get(`${appState.selectedDate}::${catId}`);
            const curr = existing?.value_num !== null && existing?.value_num !== undefined ? Number(existing.value_num) : 0;
            const nextVal = Math.max(0, Number((curr + dir * (cat?.step || 1)).toFixed(2)));
            await saveCellValue(appState.selectedDate, catId, { value_color: null, value_num: nextVal }, dailyCats);
        });
    });

    document.querySelectorAll('[data-action="chip"]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const catId = btn.dataset.cat;
            const add = Number(btn.dataset.add);
            const existing = buildEntriesMap().get(`${appState.selectedDate}::${catId}`);
            const curr = existing?.value_num !== null && existing?.value_num !== undefined ? Number(existing.value_num) : 0;
            const nextVal = Number((curr + add).toFixed(2));
            await saveCellValue(appState.selectedDate, catId, { value_color: null, value_num: nextVal }, dailyCats);
        });
    });

    document.querySelectorAll('[data-action="num-input"]').forEach(input => {
        input.addEventListener('change', async () => {
            const catId = input.dataset.cat;
            const raw = input.value.trim();
            if (raw === '') {
                await saveCellValue(appState.selectedDate, catId, { value_color: null, value_num: null }, dailyCats);
            } else {
                const parsed = Math.max(0, Number(raw));
                if (Number.isFinite(parsed)) {
                    await saveCellValue(appState.selectedDate, catId, { value_color: null, value_num: parsed }, dailyCats);
                }
            }
        });
    });

    document.querySelectorAll('[data-action="clear-num"]').forEach(btn => {
        btn.addEventListener('click', async () => {
            await saveCellValue(appState.selectedDate, btn.dataset.cat, { value_color: null, value_num: null }, dailyCats);
        });
    });

    const noteEl = document.getElementById('daily-note-input');
    const statusEl = document.getElementById('note-save-status');
    let noteTimer = null;
    noteEl?.addEventListener('input', () => {
        if (statusEl) statusEl.textContent = 'Salvataggio…';
        clearTimeout(noteTimer);
        noteTimer = setTimeout(async () => {
            try {
                const saved = await upsertNote(appState.user.id, appState.selectedDate, noteEl.value, false);
                appState.notes = appState.notes.filter(n => n.entry_date !== appState.selectedDate);
                if (saved) appState.notes.unshift(saved);
                if (statusEl) statusEl.textContent = 'Salvata';
            } catch (_) {
                if (statusEl) statusEl.textContent = 'Errore salvataggio';
                showToast('Impossibile salvare la nota.');
            }
        }, 550);
    });
}

async function saveCellValue(entryDate, categoryId, { value_color, value_num }, dailyCatsForCheck = null) {
    const isEmpty = value_color === null && (value_num === null || value_num === undefined);
    const prevWasComplete = dailyCatsForCheck ? checkAllDailyComplete(entryDate, dailyCatsForCheck) : false;

    const prevEntries = [...appState.entries];
    appState.entries = appState.entries.filter(e => !(e.entry_date === entryDate && e.category_id === categoryId));
    if (!isEmpty) {
        appState.entries.unshift({
            entry_date: entryDate,
            category_id: categoryId,
            value_color,
            value_num,
            is_demo: false
        });
    }

    appState.customOnetoQuote = null;
    const nowComplete = dailyCatsForCheck ? checkAllDailyComplete(entryDate, dailyCatsForCheck) : false;

    if (nowComplete && !prevWasComplete && appState.celebratedDate !== entryDate) {
        appState.celebratedDate = entryDate;
        playSound('complete');
        launchSubtleConfetti();
    } else {
        playSound(isEmpty ? 'clear' : 'tap');
    }

    renderCurrentView();

    try {
        if (isEmpty) {
            await deleteEntry(appState.user.id, entryDate, categoryId);
        } else {
            await upsertEntry(appState.user.id, {
                entry_date: entryDate,
                category_id: categoryId,
                value_color,
                value_num,
                is_demo: false
            });
        }
    } catch (_) {
        appState.entries = prevEntries;
        renderCurrentView();
        showToast('Errore di sincronizzazione con Supabase.');
    }
}

function checkAllDailyComplete(dateStr, dailyCats) {
    if (!dailyCats || dailyCats.length === 0) return false;
    const map = buildEntriesMap();
    return dailyCats.every(c => isEntryFilled(c, map.get(`${dateStr}::${c.id}`)));
}

// ============================================================================
// VISTA 2: STORICO & INSIGHTS
// ============================================================================
function getHistoryDateSeries() {
    const today = getTodayStr();
    if (appState.historyPeriod === 'all') {
        const allDates = appState.entries.map(e => e.entry_date);
        if (allDates.length === 0) return getDateSeriesEndingAt(today, 14);
        const minDate = allDates.reduce((a, b) => (a < b ? a : b), today);
        const diffDays = Math.min(180, Math.max(7, Math.round((parseLocalDate(today) - parseLocalDate(minDate)) / 86400000) + 1));
        return getDateSeriesEndingAt(today, diffDays);
    }
    return getDateSeriesEndingAt(today, Number(appState.historyPeriod));
}

function renderHistoryView(container) {
    const dateSeries = getHistoryDateSeries();
    const dateSet = new Set(dateSeries);
    const periodDays = dateSeries.length;
    const entriesMap = buildEntriesMap();
    const notesMap = buildNotesMap();

    const periodEntries = appState.entries.filter(e => dateSet.has(e.entry_date));
    const activeDaysCount = new Set(periodEntries.map(e => e.entry_date)).size;

    let cGreen = 0, cYellow = 0, cRed = 0;
    for (const e of periodEntries) {
        if (e.value_color === 'green') cGreen++;
        else if (e.value_color === 'yellow') cYellow++;
        else if (e.value_color === 'red') cRed++;
    }
    const totalColors = cGreen + cYellow + cRed;
    const pGreen = totalColors ? Math.round((cGreen / totalColors) * 100) : 0;
    const pYellow = totalColors ? Math.round((cYellow / totalColors) * 100) : 0;
    const pRed = totalColors ? Math.max(0, 100 - pGreen - pYellow) : 0;

    const rhythms = appState.categories.map(cat => {
        let count = 0;
        for (const d of dateSeries) {
            if (isEntryFilled(cat, entriesMap.get(`${d}::${cat.id}`))) count++;
        }
        return { cat, count, pct: Math.round((count / Math.max(1, periodDays)) * 100) };
    });

    const quantCats = appState.categories.filter(c => c.type === 'numeric');
    const selectedQuant = quantCats.find(c => c.id === appState.chartCategoryId) || quantCats[0] || null;
    if (selectedQuant) appState.chartCategoryId = selectedQuant.id;

    const hasDemo = appState.entries.some(e => e.is_demo) || appState.notes.some(n => n.is_demo);
    const reversedDates = [...dateSeries].reverse();

    container.innerHTML = `
        <div class="toolbar-row">
            <h2 style="margin:0;font-size:1.22rem">Storico & Insights</h2>
            <div class="segmented" role="tablist" aria-label="Periodo">
                ${[7, 14, 30, 'all'].map(p => `
                    <button class="seg-btn ${appState.historyPeriod === p ? 'active' : ''}" data-period="${p}">
                        ${p === 'all' ? 'Tutto' : `${p}g`}
                    </button>
                `).join('')}
            </div>
        </div>

        <section class="bento-grid">
            <div class="bento-card">
                <div class="bento-label">Presenza nel periodo</div>
                <div class="bento-value">${activeDaysCount} <span style="font-size:0.9rem;color:var(--text-muted);font-weight:600">/ ${periodDays}g</span></div>
                <div class="bento-sub">Giorni con almeno un segnale</div>
            </div>

            <div class="bento-card">
                <div class="bento-label">Equilibrio colori</div>
                ${totalColors > 0 ? `
                    <div class="dist-bar">
                        <div style="width:${pGreen}%;background:var(--sem-green)"></div>
                        <div style="width:${pYellow}%;background:var(--sem-yellow)"></div>
                        <div style="width:${pRed}%;background:var(--sem-red)"></div>
                    </div>
                    <div class="dist-legend">
                        <span><i class="dot-inline" style="background:var(--sem-green)"></i>${pGreen}%</span>
                        <span><i class="dot-inline" style="background:var(--sem-yellow)"></i>${pYellow}%</span>
                        <span><i class="dot-inline" style="background:var(--sem-red)"></i>${pRed}%</span>
                    </div>
                ` : `<div class="bento-sub" style="margin-top:10px">Nessun semaforo registrato</div>`}
            </div>

            <div class="bento-card span-2">
                <div class="bento-label">Ritmo per categoria</div>
                <div class="rhythm-list">
                    ${rhythms.map(r => `
                        <div class="rhythm-row">
                            <span class="rhythm-name">${escapeHtml(r.cat.icon)} ${escapeHtml(r.cat.name)}</span>
                            <div class="rhythm-bar-wrap">
                                <div class="rhythm-bar-fill" style="width:${r.pct}%;background:${escapeHtml(r.cat.color)}"></div>
                            </div>
                            <span class="rhythm-count">${r.count}/${periodDays}g</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <section class="chart-card">
            <div class="chart-controls">
                <select id="chart-cat-select" class="select" style="width:auto;min-width:170px;padding:7px 10px;font-size:0.84rem" ${quantCats.length === 0 ? 'disabled' : ''}>
                    ${quantCats.length > 0
                        ? quantCats.map(c => `<option value="${escapeHtml(c.id)}" ${c.id === selectedQuant?.id ? 'selected' : ''}>${escapeHtml(c.icon)} ${escapeHtml(c.name)}</option>`).join('')
                        : `<option>Nessuna quantitativa</option>`}
                </select>
                <div class="segmented">
                    <button class="seg-btn ${appState.chartType === 'line' ? 'active' : ''}" data-chart-type="line">Linea</button>
                    <button class="seg-btn ${appState.chartType === 'bar' ? 'active' : ''}" data-chart-type="bar">Barre</button>
                </div>
            </div>
            <div id="quant-chart-mount"></div>
        </section>

        <div class="section-header">
            <h3 class="section-title">Tabella storica (tocca una cella per modificare)</h3>
        </div>
        <section class="table-card">
            <div class="table-scroll">
                <table class="history-table">
                    <thead>
                        <tr>
                            <th class="sticky-col">Data</th>
                            ${appState.categories.map(c => `<th title="${escapeHtml(c.name)}">${escapeHtml(c.icon)} ${escapeHtml(c.name)}</th>`).join('')}
                            <th>Nota</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${reversedDates.map(d => {
                            const noteObj = notesMap.get(d);
                            const rowHasDemo = appState.categories.some(c => entriesMap.get(`${d}::${c.id}`)?.is_demo);
                            return `
                                <tr>
                                    <td class="sticky-col">
                                        ${escapeHtml(formatTableDate(d))}
                                        ${rowHasDemo ? '<span class="demo-pill">demo</span>' : ''}
                                    </td>
                                    ${appState.categories.map(c => {
                                        const e = entriesMap.get(`${d}::${c.id}`);
                                        let content = `<span class="table-dot empty"></span>`;
                                        if (c.type === 'semaphore' && e?.value_color) {
                                            content = `<span class="table-dot ${e.value_color}"></span>`;
                                        } else if (c.type === 'numeric' && e && e.value_num !== null && e.value_num !== undefined) {
                                            content = `<span class="table-num" style="color:${escapeHtml(c.color)}">${e.value_num}<small style="opacity:0.75"> ${escapeHtml(c.unit)}</small></span>`;
                                        }
                                        return `
                                            <td>
                                                <button class="cell-trigger" data-edit-date="${d}" data-edit-cat="${escapeHtml(c.id)}"
                                                        aria-label="Modifica ${escapeHtml(c.name)} del ${d}">
                                                    ${content}
                                                </button>
                                            </td>
                                        `;
                                    }).join('')}
                                    <td>${noteObj?.note ? `<span title="${escapeHtml(noteObj.note)}">📝</span>` : '<span style="opacity:0.25">—</span>'}</td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </section>

        <section class="settings-card">
            <h3>Dati & Portabilità</h3>
            <div class="actions-grid">
                <button id="demo-toggle-btn" class="btn ${hasDemo ? 'btn-danger' : 'btn-secondary'} btn-sm">
                    ${hasDemo ? '🧹 Rimuovi dati demo' : '✨ Carica 14 giorni demo'}
                </button>
                <button id="export-csv-btn" class="btn btn-secondary btn-sm">📄 Esporta CSV</button>
                <button id="export-json-btn" class="btn btn-secondary btn-sm">💾 Backup JSON</button>
                <label class="btn btn-secondary btn-sm" style="cursor:pointer">
                    📂 Ripristina JSON
                    <input id="import-json-input" type="file" accept="application/json" class="hidden">
                </label>
            </div>
        </section>
    `;

    const chartMount = document.getElementById('quant-chart-mount');
    renderQuantitativeChart(chartMount, {
        category: selectedQuant,
        dateSeries,
        entriesMap,
        chartType: appState.chartType
    });

    bindHistoryEvents(hasDemo);
}

function bindHistoryEvents(hasDemo) {
    document.querySelectorAll('[data-period]').forEach(btn => {
        btn.addEventListener('click', () => {
            const p = btn.dataset.period;
            appState.historyPeriod = p === 'all' ? 'all' : Number(p);
            renderCurrentView();
        });
    });

    document.getElementById('chart-cat-select')?.addEventListener('change', (ev) => {
        appState.chartCategoryId = ev.target.value;
        renderCurrentView();
    });

    document.querySelectorAll('[data-chart-type]').forEach(btn => {
        btn.addEventListener('click', () => {
            appState.chartType = btn.dataset.chartType;
            renderCurrentView();
        });
    });

    document.querySelectorAll('.cell-trigger').forEach(btn => {
        btn.addEventListener('click', () => {
            openCellPopover(btn, btn.dataset.editDate, btn.dataset.editCat);
        });
    });

    document.getElementById('demo-toggle-btn')?.addEventListener('click', async () => {
        if (hasDemo) {
            await clearDemoData(appState.user.id);
            await hydrateUserState();
            renderCurrentView();
            showToast('Dati demo rimossi in modo pulito.');
        } else {
            await loadDemo14Days();
        }
    });

    document.getElementById('export-csv-btn')?.addEventListener('click', exportCSV);
    document.getElementById('export-json-btn')?.addEventListener('click', exportBackupJSON);
    document.getElementById('import-json-input')?.addEventListener('change', handleImportBackupJSON);
}

function openCellPopover(anchorEl, dateStr, categoryId) {
    const cat = appState.categories.find(c => c.id === categoryId);
    if (!cat) return;
    const entry = buildEntriesMap().get(`${dateStr}::${categoryId}`);

    if (cat.type === 'semaphore') {
        const active = entry?.value_color || null;
        popoverEl.innerHTML = `
            <div class="popover-title">${escapeHtml(cat.icon)} ${escapeHtml(cat.name)}</div>
            <div class="popover-date">${escapeHtml(formatReadableDate(dateStr))} (${dateStr})</div>
            <div class="popover-sem-row">
                <button class="sem-btn ${active === 'red' ? 'active' : ''}" data-pop-color="red" data-color="red" aria-label="Rosso"></button>
                <button class="sem-btn ${active === 'yellow' ? 'active' : ''}" data-pop-color="yellow" data-color="yellow" aria-label="Giallo"></button>
                <button class="sem-btn ${active === 'green' ? 'active' : ''}" data-pop-color="green" data-color="green" aria-label="Verde"></button>
                <button class="clear-btn" id="pop-clear-btn" aria-label="Svuota">×</button>
            </div>
        `;
    } else {
        const val = entry && entry.value_num !== null && entry.value_num !== undefined ? entry.value_num : '';
        popoverEl.innerHTML = `
            <div class="popover-title">${escapeHtml(cat.icon)} ${escapeHtml(cat.name)}</div>
            <div class="popover-date">${escapeHtml(formatReadableDate(dateStr))} (${dateStr})</div>
            <div class="quant-controls" style="margin-top:0">
                <div class="quant-input-wrap">
                    <input id="pop-num-input" class="quant-input" type="number" inputmode="decimal" min="0" step="any" value="${val}" placeholder="0">
                    <span class="quant-unit">${escapeHtml(cat.unit)}</span>
                </div>
                <button class="clear-btn" id="pop-clear-btn" aria-label="Svuota">×</button>
            </div>
            <button id="pop-save-num" class="btn btn-primary btn-sm btn-block" style="margin-top:10px">Salva</button>
        `;
    }

    popoverBackdrop.classList.remove('hidden');
    popoverEl.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const popRect = popoverEl.getBoundingClientRect();
    const left = Math.max(12, Math.min(window.innerWidth - popRect.width - 12, rect.left + rect.width / 2 - popRect.width / 2));
    let top = rect.bottom + 8;
    if (top + popRect.height > window.innerHeight - 16) {
        top = Math.max(16, rect.top - popRect.height - 8);
    }
    popoverEl.style.left = `${left}px`;
    popoverEl.style.top = `${top}px`;

    popoverEl.querySelectorAll('[data-pop-color]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const c = btn.dataset.popColor;
            const next = entry?.value_color === c ? null : c;
            closePopover();
            await saveCellValue(dateStr, categoryId, { value_color: next, value_num: null });
        });
    });

    document.getElementById('pop-clear-btn')?.addEventListener('click', async () => {
        closePopover();
        await saveCellValue(dateStr, categoryId, { value_color: null, value_num: null });
    });

    document.getElementById('pop-save-num')?.addEventListener('click', async () => {
        const raw = document.getElementById('pop-num-input').value.trim();
        closePopover();
        const val = raw === '' ? null : Math.max(0, Number(raw));
        await saveCellValue(dateStr, categoryId, { value_color: null, value_num: Number.isFinite(val) ? val : null });
    });

    document.getElementById('pop-num-input')?.focus();
}

function closePopover() {
    popoverBackdrop.classList.add('hidden');
    popoverEl.classList.add('hidden');
}

popoverBackdrop.addEventListener('click', closePopover);

async function loadDemo14Days() {
    const today = getTodayStr();
    const dates = getDateSeriesEndingAt(shiftDate(today, -1), 14);
    const demoEntries = [];
    const demoNotes = [];
    const colors = ['green', 'green', 'green', 'yellow', 'yellow', 'red'];
    const sampleNotes = [
        'Buona energia dopo pranzo.',
        'Giornata intensa ma gestita con calma.',
        'Sera rilassante, letto qualche pagina prima di dormire.',
        'Pausa rigenerante all\'aria aperta.'
    ];

    dates.forEach((d, idx) => {
        if (idx === 4 || idx === 10) return;

        for (const cat of appState.categories) {
            const skipChance = cat.frequency === 'flexible' ? 0.52 : 0.12;
            if (Math.random() < skipChance) continue;

            if (cat.type === 'semaphore') {
                const picked = colors[Math.floor(Math.random() * colors.length)];
                demoEntries.push({ entry_date: d, category_id: cat.id, value_color: picked, value_num: null });
            } else {
                const base = cat.target || (cat.step * 2) || 30;
                const factor = 0.55 + Math.random() * 0.85;
                const step = cat.step || 5;
                const val = Math.max(step, Math.round((base * factor) / step) * step);
                demoEntries.push({ entry_date: d, category_id: cat.id, value_color: null, value_num: val });
            }
        }

        if (idx % 4 === 0) {
            demoNotes.push({ entry_date: d, note: sampleNotes[idx % sampleNotes.length] });
        }
    });

    await insertDemoData(appState.user.id, demoEntries, demoNotes);
    await hydrateUserState();
    renderCurrentView();
    showToast('14 giorni demo caricati (rimovibili con 1 clic).');
}

function exportCSV() {
    const entriesMap = buildEntriesMap();
    const notesMap = buildNotesMap();
    const allDates = [...new Set([
        ...appState.entries.map(e => e.entry_date),
        ...appState.notes.map(n => n.entry_date)
    ])].sort().reverse();

    const headers = ['Data', ...appState.categories.map(c => c.unit ? `${c.name} (${c.unit})` : c.name), 'Nota'];
    const rows = allDates.map(d => {
        const cols = appState.categories.map(c => {
            const e = entriesMap.get(`${d}::${c.id}`);
            if (!e) return '';
            return c.type === 'semaphore' ? (e.value_color || '') : (e.value_num ?? '');
        });
        const note = (notesMap.get(d)?.note || '').replace(/"/g, '""');
        return [d, ...cols, `"${note}"`].join(',');
    });

    const csv = '\uFEFF' + [headers.map(h => `"${h.replace(/"/g, '""')}"`).join(','), ...rows].join('\n');
    downloadFile(csv, `semaforo-${appState.profile.slug}-${getTodayStr()}.csv`, 'text/csv;charset=utf-8');
    showToast('CSV esportato.');
}

function exportBackupJSON() {
    const payload = {
        app: CONFIG.APP_NAME,
        app_version: CONFIG.APP_VERSION,
        schema_version: CONFIG.SCHEMA_VERSION,
        exported_at: new Date().toISOString(),
        profile: appState.profile.display_name,
        settings: appState.settings,
        categories: appState.categories,
        entries: appState.entries,
        notes: appState.notes
    };
    downloadFile(
        JSON.stringify(payload, null, 2),
        `semaforo-backup-${appState.profile.slug}-${getTodayStr()}.json`,
        'application/json'
    );
    showToast('Backup JSON scaricato.');
}

async function handleImportBackupJSON(ev) {
    const file = ev.target.files?.[0];
    if (!file) return;
    try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const migratedState = migrateBackupPayload(parsed);
        await restoreFromBackup(appState.user.id, migratedState);
        await hydrateUserState();
        renderCurrentView();
        showToast('Backup ripristinato con successo!');
    } catch (err) {
        showToast(`Errore ripristino: ${err.message}`);
    } finally {
        ev.target.value = '';
    }
}

// ============================================================================
// VISTA 3: IMPOSTAZIONI & PROMEMORIA DI ONETO
// ============================================================================
function renderSettingsView(container) {
    const s = appState.settings;
    const preview = getReminderMessage(s.reminder_personality, appState.profile.display_name);

    container.innerHTML = `
        <h2 style="margin:0 0 14px;font-size:1.22rem">Impostazioni & Oneto</h2>

        <!-- Gestione Categorie -->
        <section class="settings-card">
            <h3>
                <span>Le tue categorie</span>
                <button id="add-cat-btn" class="btn btn-primary btn-sm">+ Nuova</button>
            </h3>

            <div>
                ${appState.categories.map((c, idx) => `
                    <div class="cat-manage-item">
                        <span class="habit-icon">${escapeHtml(c.icon)}</span>
                        <div class="cat-manage-info">
                            <div class="cat-manage-title">${escapeHtml(c.name)}</div>
                            <div class="cat-manage-sub">
                                ${c.type === 'semaphore' ? 'Semaforo' : `Quantitativa (${escapeHtml(c.unit)}, passo ${c.step})`}
                                · ${c.frequency === 'daily' ? 'Quotidiana' : 'Flessibile'}
                            </div>
                        </div>
                        <div class="cat-manage-actions">
                            <button class="mini-icon-btn" data-move="up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} aria-label="Sposta su">↑</button>
                            <button class="mini-icon-btn" data-move="down" data-idx="${idx}" ${idx === appState.categories.length - 1 ? 'disabled' : ''} aria-label="Sposta giù">↓</button>
                            <button class="mini-icon-btn" data-edit-cat-id="${escapeHtml(c.id)}" aria-label="Modifica">✎</button>
                            <button class="mini-icon-btn danger" data-del-cat-id="${escapeHtml(c.id)}" aria-label="Elimina">🗑</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>

        <!-- Promemoria serali in stile Duolingo con Oneto -->
        <section class="settings-card">
            <h3>Promemoria serali di Oneto</h3>

            <div class="field">
                <label>Personalità di Oneto</label>
                <div class="personality-grid">
                    ${[
                        { id: 'gentile', icon: '🌿', label: 'Gentile' },
                        { id: 'passivo-aggressivo', icon: '👀', label: 'Passivo-Agg.' },
                        { id: 'drammatico', icon: '🎭', label: 'Drammatico' }
                    ].map(p => `
                        <button class="personality-btn ${s.reminder_personality === p.id ? 'active' : ''}"
                                data-personality="${p.id}">
                            <span style="font-size:1.15rem">${p.icon}</span>
                            <span>${p.label}</span>
                        </button>
                    `).join('')}
                </div>
            </div>

            <div class="preview-bubble">
                <div style="flex-shrink:0">${renderOnetoSVG(preview.expression, 52)}</div>
                <div>
                    <div style="font-weight:700;font-size:0.84rem;margin-bottom:2px">${escapeHtml(preview.title)}</div>
                    <div style="color:var(--text-secondary);font-size:0.8rem">${escapeHtml(preview.body)}</div>
                </div>
            </div>

            <div class="field">
                <label for="reminder-time-input">Orario promemoria quotidiano</label>
                <input id="reminder-time-input" class="input" type="time" value="${escapeHtml(s.reminder_time || '21:30')}">
            </div>

            <div class="actions-grid">
                <button id="test-notif-btn" class="btn btn-primary btn-sm">🔔 Testa Notifica Ora</button>
                <button id="download-ics-btn" class="btn btn-secondary btn-sm">📅 Scarica Calendario (.ics)</button>
            </div>
            <p style="font-size:0.75rem;color:var(--text-muted);margin:10px 0 0">
                Il file <code>.ics</code> crea un promemoria giornaliero ricorrente compatibile con Calendario Apple (iOS) e Google Calendar (Android).
            </p>
        </section>

        <!-- Preferenze & Account -->
        <section class="settings-card">
            <h3>Preferenze & Account</h3>

            <div class="toggle-row">
                <div>
                    <div style="font-weight:650;font-size:0.9rem">Tema Scuro serale</div>
                    <div style="font-size:0.75rem;color:var(--text-muted)">Disattiva per passare alla Light Mode</div>
                </div>
                <button id="set-theme-switch" class="switch ${s.theme !== 'light' ? 'on' : ''}" role="switch" aria-checked="${s.theme !== 'light'}"></button>
            </div>

            <div class="toggle-row">
                <div>
                    <div style="font-weight:650;font-size:0.9rem">Suoni discreti</div>
                    <div style="font-size:0.75rem;color:var(--text-muted)">Feedback acustico leggero al tocco</div>
                </div>
                <button id="set-sound-switch" class="switch ${s.sound_enabled ? 'on' : ''}" role="switch" aria-checked="${s.sound_enabled}"></button>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px">
                <span style="font-size:0.76rem;color:var(--text-muted);font-family:var(--font-mono)">v${CONFIG.APP_VERSION} · schema ${CONFIG.SCHEMA_VERSION}</span>
                <button id="settings-logout-btn" class="btn btn-danger btn-sm">Esci</button>
            </div>
        </section>
    `;

    bindSettingsEvents();
}

function bindSettingsEvents() {
    document.getElementById('add-cat-btn')?.addEventListener('click', () => openCategoryModal(null));

    document.querySelectorAll('[data-edit-cat-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = appState.categories.find(c => c.id === btn.dataset.editCatId);
            if (cat) openCategoryModal(cat);
        });
    });

    document.querySelectorAll('[data-del-cat-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = appState.categories.find(c => c.id === btn.dataset.delCatId);
            if (!cat) return;
            openConfirmModal({
                title: `Elimina "${cat.name}"`,
                message: 'Verranno rimossi anche i valori storici associati a questa categoria.',
                confirmLabel: 'Elimina',
                danger: true,
                onConfirm: async () => {
                    await deleteCategory(appState.user.id, cat.id);
                    await hydrateUserState();
                    renderCurrentView();
                    showToast('Categoria eliminata.');
                }
            });
        });
    });

    document.querySelectorAll('[data-move]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const idx = Number(btn.dataset.idx);
            const dir = btn.dataset.move === 'up' ? -1 : 1;
            const targetIdx = idx + dir;
            if (targetIdx < 0 || targetIdx >= appState.categories.length) return;

            const list = [...appState.categories];
            [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
            appState.categories = list.map((c, i) => ({ ...c, sort_order: i + 1 }));
            renderCurrentView();
            await saveCategoriesOrder(appState.user.id, appState.categories);
        });
    });

    document.querySelectorAll('[data-personality]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const p = btn.dataset.personality;
            appState.settings.reminder_personality = p;
            renderCurrentView();
            await saveSettings(appState.user.id, { reminder_personality: p });
        });
    });

    document.getElementById('reminder-time-input')?.addEventListener('change', async (ev) => {
        const val = ev.target.value || '21:30';
        appState.settings.reminder_time = val;
        await saveSettings(appState.user.id, { reminder_time: val });
        showToast(`Orario salvato: ${val}`);
    });

    document.getElementById('test-notif-btn')?.addEventListener('click', async () => {
        const msg = getReminderMessage(appState.settings.reminder_personality, appState.profile.display_name);
        playSound('complete');
        showOnetoPushBanner(msg);

        if ('Notification' in window) {
            try {
                let perm = Notification.permission;
                if (perm === 'default') perm = await Notification.requestPermission();
                if (perm === 'granted') {
                    new Notification(msg.title, { body: msg.body });
                }
            } catch (_) {}
        }
    });

    document.getElementById('download-ics-btn')?.addEventListener('click', downloadReminderICS);

    document.getElementById('set-theme-switch')?.addEventListener('click', async () => {
        const next = appState.settings.theme === 'light' ? 'dark' : 'light';
        appState.settings.theme = next;
        applyTheme(next);
        renderApp();
        await saveSettings(appState.user.id, { theme: next });
    });

    document.getElementById('set-sound-switch')?.addEventListener('click', async () => {
        const next = !appState.settings.sound_enabled;
        appState.settings.sound_enabled = next;
        if (next) playSound('tap');
        renderApp();
        await saveSettings(appState.user.id, { sound_enabled: next });
    });

    document.getElementById('settings-logout-btn')?.addEventListener('click', async () => {
        await logoutProfile();
        appState.authenticated = false;
        appState.user = null;
        appState.profile = null;
        appState.profiles = await loadProfilesList();
        renderLoginScreen();
    });
}

function downloadReminderICS() {
    const [hh, mm] = (appState.settings.reminder_time || '21:30').split(':').map(n => String(Number(n) || 0).padStart(2, '0'));
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const dtStamp = `${y}${m}${d}T${hh}${mm}00`;
    const msg = getReminderMessage(appState.settings.reminder_personality, appState.profile.display_name);

    const safeText = (t) => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

    const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Semaforo Oneto Habit Tracker//IT',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        `UID:oneto-reminder-${appState.profile.slug}@oneto.local`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART:${dtStamp}`,
        'DURATION:PT5M',
        'RRULE:FREQ=DAILY',
        `SUMMARY:${safeText(msg.title)}`,
        `DESCRIPTION:${safeText(msg.body)}`,
        'BEGIN:VALARM',
        'TRIGGER:PT0M',
        'ACTION:DISPLAY',
        `DESCRIPTION:${safeText(msg.body)}`,
        'END:VALARM',
        'END:VEVENT',
        'END:VCALENDAR'
    ].join('\r\n');

    downloadFile(ics, `oneto-promemoria-${appState.profile.slug}.ics`, 'text/calendar;charset=utf-8');
    showToast('File calendario .ics scaricato! Aprilo per aggiungerlo.');
}

// ============================================================================
// MODALI (CATEGORIA & CONFERMA)
// ============================================================================
function openCategoryModal(existingCat) {
    const isEdit = Boolean(existingCat);
    const cat = existingCat || {
        id: `cat_${Date.now()}`,
        name: '',
        icon: '✨',
        type: 'semaphore',
        frequency: 'daily',
        unit: 'min',
        step: 15,
        quick_chips: [15, 30, 45, 60],
        target: '',
        color: '#60A5FA',
        sort_order: appState.categories.length + 1
    };

    modalBox.innerHTML = `
        <div class="modal-header">
            <h3>${isEdit ? 'Modifica categoria' : 'Nuova categoria'}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>

        <form id="cat-form">
            <div class="field-row">
                <div class="field">
                    <label for="cat-name">Nome</label>
                    <input id="cat-name" class="input" required maxlength="40" value="${escapeHtml(cat.name)}" placeholder="Es. Lettura">
                </div>
                <div class="field">
                    <label for="cat-icon">Icona (emoji)</label>
                    <input id="cat-icon" class="input" maxlength="4" value="${escapeHtml(cat.icon)}">
                </div>
            </div>

            <div class="field-row">
                <div class="field">
                    <label for="cat-type">Tipo</label>
                    <select id="cat-type" class="select">
                        <option value="semaphore" ${cat.type === 'semaphore' ? 'selected' : ''}>Semaforo (3 colori)</option>
                        <option value="numeric" ${cat.type === 'numeric' ? 'selected' : ''}>Quantitativa (numeri)</option>
                    </select>
                </div>
                <div class="field">
                    <label for="cat-freq">Frequenza</label>
                    <select id="cat-freq" class="select">
                        <option value="daily" ${cat.frequency === 'daily' ? 'selected' : ''}>Quotidiana</option>
                        <option value="flexible" ${cat.frequency === 'flexible' ? 'selected' : ''}>Flessibile</option>
                    </select>
                </div>
            </div>

            <div id="quant-extra-fields" class="${cat.type === 'numeric' ? '' : 'hidden'}">
                <div class="field-row">
                    <div class="field">
                        <label for="cat-unit">Unità di misura</label>
                        <input id="cat-unit" class="input" value="${escapeHtml(cat.unit || 'min')}" placeholder="min, km, pag">
                    </div>
                    <div class="field">
                        <label for="cat-step">Passo − / +</label>
                        <input id="cat-step" class="input" type="number" min="0.1" step="any" value="${cat.step || 15}">
                    </div>
                </div>

                <div class="field-row">
                    <div class="field">
                        <label for="cat-target">Riferimento grafico (opz.)</label>
                        <input id="cat-target" class="input" type="number" min="0" step="any" value="${cat.target ?? ''}" placeholder="Es. 30">
                    </div>
                    <div class="field">
                        <label for="cat-color">Colore grafico</label>
                        <input id="cat-color" class="input" type="color" style="height:42px;padding:4px" value="${escapeHtml(cat.color || '#60A5FA')}">
                    </div>
                </div>

                <div class="field">
                    <label for="cat-chips">Chip rapidi (separati da virgola)</label>
                    <input id="cat-chips" class="input" value="${escapeHtml((cat.quick_chips || [15, 30, 45, 60]).join(', '))}" placeholder="15, 30, 45, 60">
                </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:16px">
                <button type="button" id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
                <button type="submit" class="btn btn-primary" style="flex:1">Salva</button>
            </div>
        </form>
    `;

    openModal();

    const typeSel = document.getElementById('cat-type');
    const extraBox = document.getElementById('quant-extra-fields');
    typeSel.addEventListener('change', () => {
        extraBox.classList.toggle('hidden', typeSel.value !== 'numeric');
    });

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-cancel-btn').addEventListener('click', closeModal);

    document.getElementById('cat-form').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const chipsRaw = document.getElementById('cat-chips').value
            .split(',')
            .map(s => Number(s.trim()))
            .filter(n => Number.isFinite(n) && n > 0);

        const targetRaw = document.getElementById('cat-target').value.trim();

        const payload = {
            id: cat.id,
            name: document.getElementById('cat-name').value.trim(),
            icon: document.getElementById('cat-icon').value.trim() || '●',
            type: typeSel.value,
            frequency: document.getElementById('cat-freq').value,
            unit: document.getElementById('cat-unit').value.trim() || 'min',
            step: Number(document.getElementById('cat-step').value) || 15,
            target: targetRaw === '' ? null : Number(targetRaw),
            color: document.getElementById('cat-color').value || '#60A5FA',
            quick_chips: chipsRaw,
            sort_order: cat.sort_order
        };

        closeModal();
        await upsertCategory(appState.user.id, payload);
        await hydrateUserState();
        renderCurrentView();
        showToast(isEdit ? 'Categoria aggiornata.' : 'Categoria aggiunta.');
    });
}

function openConfirmModal({ title, message, confirmLabel = 'Conferma', danger = false, onConfirm }) {
    modalBox.innerHTML = `
        <div class="modal-header">
            <h3>${escapeHtml(title)}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.9rem">${escapeHtml(message)}</p>
        <div style="display:flex;gap:8px">
            <button id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
            <button id="modal-confirm-btn" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" style="flex:1">${escapeHtml(confirmLabel)}</button>
        </div>
    `;
    openModal();

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-cancel-btn').addEventListener('click', closeModal);
    document.getElementById('modal-confirm-btn').addEventListener('click', async () => {
        closeModal();
        await onConfirm();
    });
}

function openModal() { modalBackdrop.classList.remove('hidden'); }
function closeModal() { modalBackdrop.classList.add('hidden'); }

modalBackdrop.addEventListener('click', (ev) => {
    if (ev.target === modalBackdrop) closeModal();
});

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Avvio applicazione
boot();
