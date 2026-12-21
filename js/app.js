/**
 * APP CONTROLLER — SEMAFORO (Oneto Industrial Habitat)
 * Unico pannello industriale minimale con semaforo ancorato:
 * - Scorrimento asse Y (touch / trackpad 2 dita / frecce): cambia abitudine
 * - Scorrimento asse X (touch / trackpad 2 dita / frecce): cambia giorno
 * - Oneto l'Okapi si muove sulla passerella e reagisce in modo minimo ed elegante.
 */

import { CONFIG, isSupabaseConfigured } from './config.js?v=20';
import {
    activateFirstAccess,
    checkInitialSession,
    loadProfilesList,
    loginProfile,
    logoutProfile
} from './auth.js?v=20';
import {
    deleteCategory,
    deleteEntry,
    loadUserState,
    restoreFromBackup,
    saveCategoriesOrder,
    saveSettings,
    upsertCategory,
    upsertEntry,
    upsertNote
} from './storage.js?v=20';
import {
    getNumericSemaphoreColor,
    getNumericThresholds,
    migrateBackupPayload
} from './migrations.js?v=20';
import {
    renderOnetoSpriteSVG,
    renderOnetoSVG,
    renderSemaphorePedestalSVG,
    renderWallTechMarksSVG
} from './mascot.js?v=29';
import { createSplitFlapController } from './splitflap.js?v=23';
import { renderQuantitativeChart } from './charts.js?v=31';

const TIME_STEP = 5;
const TAB_ORDER = ['today', 'history', 'settings'];
const ONETO_LOCAL_SPEED = 0.185;          // velocità media passeggiata locale (schermi/s)
const ONETO_VISIBLE_TRAVEL_SPEED = 0.235; // velocità media ingresso in schermata (schermi/s)
const ONETO_OFFSCREEN_BASE_SPEED = 0.24;  // velocità base lungo il marciapiede fuori schermo
const runningAnims = new WeakMap();

// Stato persistente dello shell unificato sul marciapiede continuo (3 pannelli + scorrimento live)
const shellRuntime = {
    mounted: false,
    shellEl: null,
    trackEl: null,
    wallSeamsEl: null,
    floorTrackEl: null,
    tilesEl: null,
    activeBarEl: null,
    tileBtns: [],
    panes: { today: null, history: null, settings: null },
    paneList: [],
    dirty: { history: true, settings: true },
    tileW: 120,
    lastActiveBtnIdx: -1,
    isGliding: false,
    tabPos: 0,
    tabTarget: 0,
    tabVel: 0,
    tabRafId: null,
    tabLastTs: 0,
    scrubRafId: null,
    scrubActive: false,
    suppressTileClick: false,
    idleWarmId: null,
    idleWarmIsRic: false,
    cleanupListeners: []
};

// Stato mondo continuo di Oneto sul marciapiede (worldX in larghezze schermo [0..3])
const onetoWorld = {
    mounted: false,
    layerEl: null,
    walker: null,
    leanEl: null,
    spriteBtn: null,
    headPivot: null,
    pupils: [],
    earLeft: null,
    earRight: null,
    stageW: 390,
    walkerW: 96,
    spotRatioByTab: [0.78, 0.72, 0.68],
    x: 0.65,
    targetX: 0.65,
    targetTab: 0,
    walking: false,
    isTravel: false,
    dir: 0,
    visibleSpeed: ONETO_VISIBLE_TRAVEL_SPEED,
    offscreenSpeed: ONETO_OFFSCREEN_BASE_SPEED,
    peekX: null,
    peekDone: false,
    isPeeking: false,
    lastTripPeeked: false,
    lastMood: '',
    lastTapKind: '',
    lastArrivalKind: '',
    lastTs: 0,
    walkRafId: null,
    wakeTimer: null,
    startTimer: null,
    peekTimer: null,
    peekBlinkTimer: null,
    tapStrollTimer: null,
    lookTimer: null,
    happyTimer: null,
    isOffscreen: false,
    visibleWalkActive: false,
    visibleWalkDir: 0,
    blinkTimer: null,
    blinkOffTimer: null,
    spontaneousTimer: null,
    gazeResetTimer: null,
    lastSpontaneousKind: ''
};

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
    activeCategoryIndex: 0,

    settings: null,
    categories: [],
    entries: [],
    notes: [],
    entriesMap: new Map(),
    notesMap: new Map(),

    historyView: '7d',
    historyYear: new Date().getFullYear(),
    historyMonth: new Date().getMonth(),
    historyScrollKey: null,
    historyScrollLeft: null,
    chartCategoryId: null,
    chartType: 'line'
};

// Stato persistente della scena habitat (riferimenti DOM cachati + rAF + WAAPI per 120 FPS)
const habitatRuntime = {
    mounted: false,
    stageEl: null,
    refs: null,
    splitflap: null,
    chamberW: 390,
    chamberH: 560,
    dialH: 200,
    stageW: 390,
    stageH: 720,
    lastMonthLabel: '',
    lastTimelineDate: '',
    lastTimelineToday: '',
    lastTimelineIsos: [],
    wheelPos: 0,
    wheelTarget: 0,
    wheelVel: 0,
    wheelRafId: null,
    wheelLastTs: 0,
    wheelDragRafId: null,
    pendingWheelRawPos: null,
    pendingWheelLiveSwitch: false,
    wheelSpinning: false,
    wheelItems: [],
    wheelListSig: '',
    wheelDragActive: false,
    suppressWheelClick: false,
    lastNoteDateRendered: null,
    noteSaveTimer: null,
    pendingNoteDate: null,
    pendingNoteText: null,
    dragRafId: null,
    pendingDragX: 0,
    pendingDragY: 0,
    currentDragX: 0,
    currentDragY: 0,
    cleanupListeners: []
};

function getShowTechMarks() {
    try { return localStorage.getItem('oneto_tech_marks') === '1'; } catch (_) { return false; }
}

function setShowTechMarks(enabled) {
    try { localStorage.setItem('oneto_tech_marks', enabled ? '1' : '0'); } catch (_) {}
    const techLayer = document.getElementById('hab-tech-layer');
    if (techLayer) {
        const isLight = appState.settings.theme === 'light';
        techLayer.innerHTML = enabled ? renderWallTechMarksSVG({ isLight }) : '';
    }
}

let cachedGrainDataUrl = null;
function getStaticGrainDataUrl() {
    if (cachedGrainDataUrl !== null) return cachedGrainDataUrl;
    try {
        const size = 128;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const img = ctx.createImageData(size, size);
        const data = img.data;
        // PRNG deterministico veloce per grana minerale fine e uniforme (zero bande)
        let seed = 1337;
        for (let i = 0; i < data.length; i += 4) {
            seed = (seed * 16807) % 2147483647;
            const v = (seed & 255);
            data[i] = v;
            data[i + 1] = v;
            data[i + 2] = v;
            data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
        // Micro-puntinatura architettonica a passo esatto 16px (128 = 8*16 -> zero artefatti di tiling)
        ctx.fillStyle = 'rgba(40, 32, 26, 0.55)';
        for (let y = 8; y < size; y += 16) {
            for (let x = 8; x < size; x += 16) {
                ctx.fillRect(x, y, 1, 1);
            }
        }
        cachedGrainDataUrl = canvas.toDataURL('image/png');
    } catch (_) {
        cachedGrainDataUrl = '';
    }
    return cachedGrainDataUrl;
}

function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

const rootEl = document.getElementById('app-root');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalBox = document.getElementById('modal-box');
const popoverBackdrop = document.getElementById('cell-popover-backdrop');
const popoverEl = document.getElementById('cell-popover');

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

const IT_WEEKDAYS_NARROW = ['D', 'L', 'M', 'M', 'G', 'V', 'S'];
const IT_WEEKDAYS_SHORT = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
const IT_MONTHS_SHORT = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const IT_MONTHS_UPPER = [
    'GENNAIO', 'FEBBRAIO', 'MARZO', 'APRILE', 'MAGGIO', 'GIUGNO',
    'LUGLIO', 'AGOSTO', 'SETTEMBRE', 'OTTOBRE', 'NOVEMBRE', 'DICEMBRE'
];

function parseLocalDate(iso) {
    return new Date(
        Number(iso.slice(0, 4)),
        Number(iso.slice(5, 7)) - 1,
        Number(iso.slice(8, 10))
    );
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
    return `${IT_WEEKDAYS_SHORT[d.getDay()]} ${d.getDate()} ${IT_MONTHS_SHORT[d.getMonth()]}`;
}

function formatMonthYear(iso) {
    const m = Number(iso.slice(5, 7)) - 1;
    return `${IT_MONTHS_UPPER[m] || ''} ${iso.slice(0, 4)}`;
}

function formatWeekdayInitial(iso) {
    return IT_WEEKDAYS_NARROW[parseLocalDate(iso).getDay()];
}

function formatDayNumberOnly(iso) {
    return String(Number(iso.slice(8, 10)));
}

function getMonthDaysList(year, month) {
    const todayStr = getTodayStr();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const ym = `${year}-${String(month + 1).padStart(2, '0')}`;
    const list = [];
    for (let day = 1; day <= daysInMonth; day++) {
        const iso = `${ym}-${String(day).padStart(2, '0')}`;
        const weekday = new Date(year, month, day).getDay();
        list.push({
            iso,
            day,
            weekday,
            isMonday: weekday === 1 && day > 1,
            isToday: iso === todayStr,
            isFuture: iso > todayStr
        });
    }
    return list;
}

function isCurrentHistoryMonth(year, month) {
    const now = new Date();
    return year === now.getFullYear() && month === now.getMonth();
}

function stepHistoryMonth(delta) {
    const now = new Date();
    const maxTotal = now.getFullYear() * 12 + now.getMonth();
    const nextTotal = Math.min(maxTotal, appState.historyYear * 12 + appState.historyMonth + delta);
    const nextYear = Math.floor(nextTotal / 12);
    const nextMonth = nextTotal % 12;
    if (nextYear === appState.historyYear && nextMonth === appState.historyMonth) return false;
    appState.historyYear = nextYear;
    appState.historyMonth = nextMonth;
    appState.historyScrollKey = null;
    appState.historyScrollLeft = null;
    return true;
}

function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}

function rebuildDataIndexes() {
    const eMap = new Map();
    for (const e of appState.entries) {
        eMap.set(`${e.entry_date}::${e.category_id}`, e);
    }
    appState.entriesMap = eMap;

    const nMap = new Map();
    for (const n of appState.notes) {
        nMap.set(n.entry_date, n);
    }
    appState.notesMap = nMap;
}

function getEntry(dateStr, categoryId) {
    return appState.entriesMap.get(`${dateStr}::${categoryId}`);
}

function getNote(dateStr) {
    return appState.notesMap.get(dateStr);
}

function isEntryFilled(category, entry) {
    if (!entry) return false;
    if (category.type === 'semaphore') return Boolean(entry.value_color);
    return entry.value_num !== null && entry.value_num !== undefined && Number(entry.value_num) > 0;
}

function syncTimeInputWidth(inputEl) {
    if (!inputEl) return;
    const text = inputEl.value !== '' ? inputEl.value : (inputEl.placeholder || '0');
    const chars = Math.max(1, Math.min(6, text.length));
    inputEl.style.width = `${(chars + 0.45).toFixed(2)}ch`;
}

// ============================================================================
// TEMA, ICONA APPLE PNG DINAMICA, AUDIO DISCRETO & TOAST
// ============================================================================
function applyTheme(theme) {
    const t = theme === 'light' ? 'light' : 'dark';
    const isLight = t === 'light';
    document.documentElement.setAttribute('data-theme', t);
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', isLight ? '#F2EBE0' : '#25211D');
    try { localStorage.setItem('oneto_theme', t); } catch (_) {}

    const techLayer = document.getElementById('hab-tech-layer');
    if (techLayer && getShowTechMarks()) {
        techLayer.innerHTML = renderWallTechMarksSVG({ isLight });
    }
}

function generateAppleTouchIconPNG() {
    try {
        const canvas = document.createElement('canvas');
        canvas.width = 180;
        canvas.height = 180;
        const ctx = canvas.getContext('2d');
        const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 184 184"><rect width="184" height="184" rx="40" fill="#EEE6DC"/>${renderOnetoSVG(184).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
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
let flapNoiseBuffer = null;
function playSound(kind = 'tap') {
    if (!appState.settings?.sound_enabled) return;
    try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtx) audioCtx = new AudioCtor();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const now = audioCtx.currentTime;

        if (kind === 'flap') {
            // Micro-ticchettio meccanico filtrato a volume molto basso (solo cambio giorno / salvataggio nota)
            if (!flapNoiseBuffer) {
                const length = Math.max(1, Math.floor(audioCtx.sampleRate * 0.022));
                flapNoiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
                const data = flapNoiseBuffer.getChannelData(0);
                for (let i = 0; i < length; i++) {
                    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.28));
                }
            }
            const src = audioCtx.createBufferSource();
            src.buffer = flapNoiseBuffer;
            const filter = audioCtx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1550, now);
            filter.Q.setValueAtTime(2.4, now);
            const gain = audioCtx.createGain();
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.022, now + 0.003);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
            src.connect(filter);
            filter.connect(gain);
            gain.connect(audioCtx.destination);
            src.start(now);
            src.stop(now + 0.026);
            return;
        }

        const playTone = (freq, duration, vol, offsetSec = 0) => {
            const startAt = now + offsetSec;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, startAt);
            gain.gain.setValueAtTime(0.0001, startAt);
            gain.gain.exponentialRampToValueAtTime(vol, startAt + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(startAt);
            osc.stop(startAt + duration + 0.02);
        };

        if (kind === 'tick') {
            playTone(440, 0.045, 0.02);
        } else if (kind === 'clear') {
            playTone(310, 0.09, 0.032);
        } else if (kind === 'happy') {
            playTone(523.25, 0.09, 0.024, 0);
            playTone(659.25, 0.13, 0.028, 0.075);
        } else {
            playTone(587.33, 0.095, 0.038);
        }
    } catch (_) {}
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2500);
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
        } else {
            appState.authenticated = false;
            appState.profiles = res.profiles;
            renderLoginScreen();
        }
    } catch (err) {
        console.error(err);
        document.body.classList.remove('mode-habitat');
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

    if (appState.activeCategoryIndex >= appState.categories.length) {
        appState.activeCategoryIndex = Math.max(0, appState.categories.length - 1);
    }

    const firstQuant = appState.categories.find(c => c.type === 'numeric');
    if (!appState.chartCategoryId || !appState.categories.some(c => c.id === appState.chartCategoryId)) {
        appState.chartCategoryId = firstQuant ? firstQuant.id : null;
    }
}

function renderUnconfiguredScreen() {
    document.body.classList.remove('mode-habitat');
    rootEl.classList.remove('has-shell');
    rootEl.innerHTML = `
        <div class="login-screen">
            <div class="login-hero">
                ${renderOnetoSVG(100)}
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
    teardownShellRuntime();
    document.body.classList.remove('mode-habitat');
    rootEl.classList.remove('has-shell');

    const selectedProfile = appState.profiles.find(p => p.slug === appState.selectedLoginSlug) || null;

    rootEl.innerHTML = `
        <div class="login-screen">
            <div class="login-hero">
                ${renderOnetoSVG(96)}
                <h1>Semaforo</h1>
                <p>Habitat industriale di Oneto. Scegli il tuo profilo per entrare.</p>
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

// ============================================================================
// SHELL CHASSIS PRINCIPALE — PARETE E MARCIAPIEDE CONTINUO CON 3 MATTONELLE MENÙ
// Tutte e 3 le sezioni (Habitat, Storico, Impostazioni) giacciono sullo stesso
// marciapiede e scorrono orizzontalmente a 120 FPS strisciando sui menù in basso.
// ============================================================================
function setSidewalkGliding(active) {
    const next = Boolean(active);
    if (shellRuntime.isGliding === next) return;
    shellRuntime.isGliding = next;
    shellRuntime.shellEl?.classList.toggle('is-gliding', next);
}

function stopSidewalkSpring() {
    if (shellRuntime.tabRafId) {
        cancelAnimationFrame(shellRuntime.tabRafId);
        shellRuntime.tabRafId = null;
    }
    shellRuntime.tabLastTs = 0;
}

function cancelSidewalkScrubRaf() {
    if (shellRuntime.scrubRafId) {
        cancelAnimationFrame(shellRuntime.scrubRafId);
        shellRuntime.scrubRafId = null;
    }
}

function scheduleSidewalkScrubFrame() {
    if (shellRuntime.scrubRafId) return;
    shellRuntime.scrubRafId = requestAnimationFrame(() => {
        shellRuntime.scrubRafId = null;
        applySidewalkFrame();
    });
}

function cancelIdlePaneWarmup() {
    if (shellRuntime.idleWarmId === null) return;
    if (shellRuntime.idleWarmIsRic && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(shellRuntime.idleWarmId);
    } else {
        clearTimeout(shellRuntime.idleWarmId);
    }
    shellRuntime.idleWarmId = null;
    shellRuntime.idleWarmIsRic = false;
}

function scheduleIdlePaneWarmup() {
    if (!shellRuntime.mounted || shellRuntime.scrubActive) return;
    if (!shellRuntime.dirty.history && !shellRuntime.dirty.settings) return;
    cancelIdlePaneWarmup();

    const runSlice = () => {
        shellRuntime.idleWarmId = null;
        shellRuntime.idleWarmIsRic = false;
        if (!shellRuntime.mounted || shellRuntime.scrubActive || shellRuntime.tabRafId) return;
        if (shellRuntime.dirty.history) {
            ensurePaneRendered('history');
            if (shellRuntime.dirty.settings) scheduleIdlePaneWarmup();
            return;
        }
        if (shellRuntime.dirty.settings) {
            ensurePaneRendered('settings');
        }
    };

    if (typeof window.requestIdleCallback === 'function') {
        shellRuntime.idleWarmIsRic = true;
        shellRuntime.idleWarmId = window.requestIdleCallback(runSlice, { timeout: 1100 });
    } else {
        shellRuntime.idleWarmIsRic = false;
        shellRuntime.idleWarmId = setTimeout(runSlice, 220);
    }
}

function teardownShellRuntime() {
    stopSidewalkSpring();
    cancelSidewalkScrubRaf();
    cancelIdlePaneWarmup();
    setSidewalkGliding(false);
    teardownOnetoWorld();
    teardownHabitatRuntime();
    teardownHistoryRuntime();
    for (const fn of shellRuntime.cleanupListeners) {
        try { fn(); } catch (_) {}
    }
    shellRuntime.cleanupListeners = [];
    shellRuntime.mounted = false;
    shellRuntime.shellEl = null;
    shellRuntime.trackEl = null;
    shellRuntime.wallSeamsEl = null;
    shellRuntime.floorTrackEl = null;
    shellRuntime.tilesEl = null;
    shellRuntime.activeBarEl = null;
    shellRuntime.tileBtns = [];
    shellRuntime.panes = { today: null, history: null, settings: null };
    shellRuntime.paneList = [];
    shellRuntime.dirty = { history: true, settings: true };
    shellRuntime.tileW = 120;
    shellRuntime.lastActiveBtnIdx = -1;
    shellRuntime.isGliding = false;
    shellRuntime.scrubActive = false;
    shellRuntime.suppressTileClick = false;
}

function applySidewalkFrame() {
    if (!shellRuntime.mounted) return;
    const pos = shellRuntime.tabPos;

    if (shellRuntime.trackEl) {
        shellRuntime.trackEl.style.transform = `translate3d(${(-pos * 33.333333).toFixed(4)}%, 0, 0)`;
    }
    // 3 moduli parete (72%) + 3 lastre marciapiede (100% sul bordo anteriore) per schermata:
    // scala prospettica esatta 0.72 -> fughe parete e pavimento sempre saldate al pixel!
    if (shellRuntime.wallSeamsEl) {
        const u = ((pos * 3) % 1 + 1) % 1;
        shellRuntime.wallSeamsEl.style.transform = `translate3d(${(-u * 24).toFixed(3)}%, 0, 0)`;
    }
    if (shellRuntime.floorTrackEl) {
        shellRuntime.floorTrackEl.style.transform = `rotateX(60deg) translate3d(${(-pos * 20).toFixed(4)}%, 0, 0)`;
    }
    if (shellRuntime.activeBarEl) {
        shellRuntime.activeBarEl.style.transform = `translate3d(${(pos * 100).toFixed(2)}%, 0, 0)`;
    }

    // Nasconde i pannelli completamente fuori viewport per liberare VRAM GPU su smartphone
    const paneList = shellRuntime.paneList;
    for (let i = 0; i < paneList.length; i++) {
        const pane = paneList[i];
        if (!pane) continue;
        const nextVis = Math.abs(i - pos) < 0.999 ? 'visible' : 'hidden';
        if (pane.style.visibility !== nextVis) {
            pane.style.visibility = nextVis;
        }
    }

    // Aggiorna la posizione di Oneto nel mondo continuo mentre la camera scorre sul marciapiede
    if (onetoWorld.mounted) {
        if (onetoWorld.walking) advanceOnetoWorld(performance.now());
        syncOnetoScreenPosition();
        if (onetoWorld.walking && !onetoWorld.isOffscreen && !onetoWorld.walkRafId) {
            ensureOnetoWalkDriver();
        }
    }

    const activeIdx = Math.max(0, Math.min(2, Math.round(pos)));
    if (activeIdx !== shellRuntime.lastActiveBtnIdx) {
        shellRuntime.lastActiveBtnIdx = activeIdx;
        for (let i = 0; i < shellRuntime.tileBtns.length; i++) {
            shellRuntime.tileBtns[i].classList.toggle('active', i === activeIdx);
        }
    }
}

function ensurePaneRendered(tabName) {
    if (!shellRuntime.mounted) return;
    if (tabName === 'today') {
        const pane = shellRuntime.panes.today;
        if (!pane) return;
        if (!habitatRuntime.mounted) {
            mountHabitatStage(pane);
        } else {
            updateHabitatStage({});
        }
    } else if (tabName === 'history') {
        if (shellRuntime.dirty.history && shellRuntime.panes.history) {
            shellRuntime.dirty.history = false;
            renderHistoryView(shellRuntime.panes.history);
        } else if (shellRuntime.panes.history) {
            syncHistorySelectedDayUI(shellRuntime.panes.history);
        }
    } else if (tabName === 'settings') {
        if (shellRuntime.dirty.settings && shellRuntime.panes.settings) {
            shellRuntime.dirty.settings = false;
            renderSettingsView(shellRuntime.panes.settings);
        }
    }
}

function ensureAllSidewalkPanesReady() {
    cancelIdlePaneWarmup();
    ensurePaneRendered('today');
    ensurePaneRendered('history');
    ensurePaneRendered('settings');
}

function rubberBandTabPos(rawPos) {
    if (rawPos < 0) return rawPos * 0.22;
    if (rawPos > 2) return 2 + (rawPos - 2) * 0.22;
    return rawPos;
}

function glideToTab(tabNameOrIdx, { immediate = false, initialVelocity = null } = {}) {
    const idx = typeof tabNameOrIdx === 'number'
        ? Math.max(0, Math.min(2, tabNameOrIdx))
        : Math.max(0, TAB_ORDER.indexOf(tabNameOrIdx));
    const nextTab = TAB_ORDER[idx];
    const prevTab = appState.activeTab;

    closePopover();
    ensurePaneRendered(nextTab);
    if (Math.abs(idx - shellRuntime.tabPos) > 1.05) {
        ensurePaneRendered('history');
    }

    if (prevTab === 'today' && nextTab !== 'today') {
        flushHabitatNoteSave({ playAudio: false });
        habitatRuntime.splitflap?.blur();
    }

    appState.activeTab = nextTab;
    document.body.classList.toggle('mode-habitat', nextTab === 'today');

    if (nextTab === 'today' && habitatRuntime.mounted) {
        updateHabitatStage({});
    }

    // Oneto si accorge che hai cambiato sezione e cammina lungo il marciapiede per raggiungerti!
    scheduleOnetoTabFollow(idx);

    shellRuntime.tabTarget = idx;
    const initVel = initialVelocity !== null ? initialVelocity : shellRuntime.tabVel;

    if (
        immediate ||
        prefersReducedMotion() ||
        (!shellRuntime.tabRafId && Math.abs(idx - shellRuntime.tabPos) < 0.002 && Math.abs(initVel) < 0.015)
    ) {
        stopSidewalkSpring();
        cancelSidewalkScrubRaf();
        shellRuntime.tabPos = idx;
        shellRuntime.tabVel = 0;
        applySidewalkFrame();
        setSidewalkGliding(false);
        return;
    }

    if (initialVelocity !== null) {
        shellRuntime.tabVel = initialVelocity;
    }

    setSidewalkGliding(true);
    if (shellRuntime.tabRafId) return;
    shellRuntime.tabLastTs = 0;

    // Molla reattiva e veloce (~170ms settle, zero lag, 120 FPS puri su GPU)
    const step = (ts) => {
        if (!shellRuntime.mounted || shellRuntime.scrubActive) {
            shellRuntime.tabRafId = null;
            shellRuntime.tabLastTs = 0;
            return;
        }
        const dt = shellRuntime.tabLastTs
            ? Math.min(0.032, (ts - shellRuntime.tabLastTs) / 1000)
            : 0.016;
        shellRuntime.tabLastTs = ts;

        const diff = shellRuntime.tabTarget - shellRuntime.tabPos;
        const accel = diff * 340 - shellRuntime.tabVel * 35;
        shellRuntime.tabVel += accel * dt;
        shellRuntime.tabPos += shellRuntime.tabVel * dt;

        if (Math.abs(diff) < 0.002 && Math.abs(shellRuntime.tabVel) < 0.015) {
            shellRuntime.tabPos = shellRuntime.tabTarget;
            shellRuntime.tabVel = 0;
            shellRuntime.tabRafId = null;
            shellRuntime.tabLastTs = 0;
            applySidewalkFrame();
            setSidewalkGliding(false);
            return;
        }

        applySidewalkFrame();
        shellRuntime.tabRafId = requestAnimationFrame(step);
    };

    shellRuntime.tabRafId = requestAnimationFrame(step);
}

function bindSidewalkDockGestures() {
    const tilesEl = shellRuntime.tilesEl;
    if (!tilesEl) return;

    const syncTileWidth = () => {
        const w = tilesEl.clientWidth;
        if (w > 0) shellRuntime.tileW = Math.max(60, w / 3);
    };
    syncTileWidth();
    if (typeof ResizeObserver === 'function') {
        const dockRo = new ResizeObserver(syncTileWidth);
        dockRo.observe(tilesEl);
        shellRuntime.cleanupListeners.push(() => dockRo.disconnect());
    }

    // Click diretto su una delle 3 mattonelle del marciapiede
    shellRuntime.tileBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            if (shellRuntime.suppressTileClick) {
                shellRuntime.suppressTileClick = false;
                return;
            }
            if (idx === TAB_ORDER.indexOf(appState.activeTab) && Math.abs(shellRuntime.tabPos - idx) < 0.02) return;
            playSound('tick');
            glideToTab(idx);
        });
    });

    // --- 1. TOUCH SCRUB SULLE 3 MATTONELLE DEL MARCIAPIEDE (Smartphone, coalesced in rAF) ---
    let tActive = false;
    let tScrubbing = false;
    let tStartX = 0;
    let tStartY = 0;
    let tLastX = 0;
    let tLastTime = 0;
    let tVelX = 0;
    let tStartPos = 0;
    let tTileW = 120;
    let tLastCrossed = 0;

    const onDockTouchStart = (ev) => {
        if (ev.touches.length !== 1) return;
        const touch = ev.touches[0];
        tActive = true;
        tScrubbing = false;
        tStartX = touch.clientX;
        tStartY = touch.clientY;
        tLastX = touch.clientX;
        tLastTime = performance.now();
        tVelX = 0;
        tStartPos = shellRuntime.tabPos;
        tTileW = shellRuntime.tileW;
        tLastCrossed = Math.max(0, Math.min(2, Math.round(shellRuntime.tabPos)));
    };

    const onDockTouchMove = (ev) => {
        if (!tActive || ev.touches.length !== 1) return;
        const touch = ev.touches[0];
        const dx = touch.clientX - tStartX;
        const dy = touch.clientY - tStartY;

        if (!tScrubbing) {
            if (Math.hypot(dx, dy) < 6) return;
            if (Math.abs(dy) > Math.abs(dx) * 1.4) {
                tActive = false;
                return;
            }
            tScrubbing = true;
            shellRuntime.scrubActive = true;
            stopSidewalkSpring();
            ensureAllSidewalkPanesReady();
            setSidewalkGliding(true);
            closePopover();
            if (habitatRuntime.splitflap?.isFocused()) habitatRuntime.splitflap.blur();
        }

        ev.preventDefault();

        const now = performance.now();
        const dt = Math.max(1, now - tLastTime);
        tVelX = (touch.clientX - tLastX) / dt;
        tLastX = touch.clientX;
        tLastTime = now;

        // Scorrimento 1:1 col dito sulle 3 mattonelle del marciapiede (1 solo frame per vsync)
        shellRuntime.tabPos = rubberBandTabPos(tStartPos + (dx / tTileW));
        scheduleSidewalkScrubFrame();

        const crossed = Math.max(0, Math.min(2, Math.round(shellRuntime.tabPos)));
        if (crossed !== tLastCrossed) {
            tLastCrossed = crossed;
            playSound('tick');
        }
    };

    const onDockTouchEnd = () => {
        if (!tActive) return;
        tActive = false;
        if (!tScrubbing) return;

        tScrubbing = false;
        shellRuntime.scrubActive = false;
        cancelSidewalkScrubRaf();
        applySidewalkFrame();
        shellRuntime.suppressTileClick = true;
        setTimeout(() => { shellRuntime.suppressTileClick = false; }, 80);

        const velTabsPerSec = (tVelX * 1000) / tTileW;
        const impulse = Math.max(-0.55, Math.min(0.55, velTabsPerSec * 0.085));
        const target = Math.max(0, Math.min(2, Math.round(shellRuntime.tabPos + impulse)));
        glideToTab(target, { initialVelocity: Math.max(-10, Math.min(10, velTabsPerSec)) });
    };

    tilesEl.addEventListener('touchstart', onDockTouchStart, { passive: true });
    tilesEl.addEventListener('touchmove', onDockTouchMove, { passive: false });
    tilesEl.addEventListener('touchend', onDockTouchEnd, { passive: true });
    tilesEl.addEventListener('touchcancel', onDockTouchEnd, { passive: true });

    // --- 2. MOUSE DRAG SULLE 3 MATTONELLE (Desktop, coalesced in rAF) ---
    let mActive = false;
    let mMoved = false;
    let mStartX = 0;
    let mLastX = 0;
    let mLastTime = 0;
    let mVelX = 0;
    let mStartPos = 0;
    let mTileW = 120;
    let mLastCrossed = 0;

    const onDockMouseDown = (ev) => {
        if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
        mActive = true;
        mMoved = false;
        mStartX = ev.clientX;
        mLastX = ev.clientX;
        mLastTime = performance.now();
        mVelX = 0;
        mStartPos = shellRuntime.tabPos;
        mTileW = shellRuntime.tileW;
        mLastCrossed = Math.max(0, Math.min(2, Math.round(shellRuntime.tabPos)));
    };

    const onDockMouseMove = (ev) => {
        if (!mActive) return;
        const dx = ev.clientX - mStartX;
        if (!mMoved && Math.abs(dx) < 6) return;
        if (!mMoved) {
            mMoved = true;
            shellRuntime.scrubActive = true;
            stopSidewalkSpring();
            ensureAllSidewalkPanesReady();
            setSidewalkGliding(true);
            closePopover();
        }
        const now = performance.now();
        const dt = Math.max(1, now - mLastTime);
        mVelX = (ev.clientX - mLastX) / dt;
        mLastX = ev.clientX;
        mLastTime = now;

        shellRuntime.tabPos = rubberBandTabPos(mStartPos + (dx / mTileW));
        scheduleSidewalkScrubFrame();

        const crossed = Math.max(0, Math.min(2, Math.round(shellRuntime.tabPos)));
        if (crossed !== mLastCrossed) {
            mLastCrossed = crossed;
            playSound('tick');
        }
    };

    const onDockMouseUp = () => {
        if (!mActive) return;
        mActive = false;
        if (!mMoved) return;
        mMoved = false;
        shellRuntime.scrubActive = false;
        cancelSidewalkScrubRaf();
        applySidewalkFrame();
        shellRuntime.suppressTileClick = true;
        setTimeout(() => { shellRuntime.suppressTileClick = false; }, 80);

        const velTabsPerSec = (mVelX * 1000) / mTileW;
        const impulse = Math.max(-0.55, Math.min(0.55, velTabsPerSec * 0.085));
        const target = Math.max(0, Math.min(2, Math.round(shellRuntime.tabPos + impulse)));
        glideToTab(target, { initialVelocity: Math.max(-10, Math.min(10, velTabsPerSec)) });
    };

    tilesEl.addEventListener('pointerdown', onDockMouseDown);
    window.addEventListener('pointermove', onDockMouseMove);
    window.addEventListener('pointerup', onDockMouseUp);
    window.addEventListener('pointercancel', onDockMouseUp);

    // --- 3. TRACKPAD / WHEEL SULLE MATTONELLE DEL MARCIAPIEDE ---
    let dwAcc = 0;
    let dwLocked = false;
    let dwLastFire = 0;
    let dwResetTimer = null;

    const onDockWheel = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const delta = Math.abs(ev.deltaX) >= Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY;
        if (Math.abs(delta) < 1) return;

        clearTimeout(dwResetTimer);
        dwResetTimer = setTimeout(() => {
            dwAcc = 0;
            dwLocked = false;
            glideToTab(appState.activeTab);
        }, 140);

        if (dwLocked) {
            if (performance.now() - dwLastFire < 240) return;
            dwLocked = false;
        }

        ensureAllSidewalkPanesReady();
        setSidewalkGliding(true);
        dwAcc += delta;
        const thresh = 38;
        const curIdx = TAB_ORDER.indexOf(appState.activeTab);
        const preview = Math.max(-0.42, Math.min(0.42, (dwAcc / thresh) * 0.38));
        stopSidewalkSpring();
        shellRuntime.tabPos = rubberBandTabPos(curIdx + preview);
        scheduleSidewalkScrubFrame();

        if (Math.abs(dwAcc) >= thresh) {
            const dir = dwAcc > 0 ? 1 : -1;
            const nextIdx = Math.max(0, Math.min(2, curIdx + dir));
            dwAcc = 0;
            dwLocked = true;
            dwLastFire = performance.now();
            cancelSidewalkScrubRaf();
            if (nextIdx !== curIdx) playSound('tick');
            glideToTab(nextIdx);
        }
    };

    tilesEl.addEventListener('wheel', onDockWheel, { passive: false });

    shellRuntime.cleanupListeners.push(() => {
        clearTimeout(dwResetTimer);
        tilesEl.removeEventListener('touchstart', onDockTouchStart);
        tilesEl.removeEventListener('touchmove', onDockTouchMove);
        tilesEl.removeEventListener('touchend', onDockTouchEnd);
        tilesEl.removeEventListener('touchcancel', onDockTouchEnd);
        tilesEl.removeEventListener('pointerdown', onDockMouseDown);
        tilesEl.removeEventListener('wheel', onDockWheel);
        window.removeEventListener('pointermove', onDockMouseMove);
        window.removeEventListener('pointerup', onDockMouseUp);
        window.removeEventListener('pointercancel', onDockMouseUp);
    });
}

function renderApp() {
    teardownShellRuntime();
    rootEl.classList.add('has-shell');
    const initialIdx = Math.max(0, TAB_ORDER.indexOf(appState.activeTab));
    document.body.classList.toggle('mode-habitat', appState.activeTab === 'today');
    const grainUrl = getStaticGrainDataUrl();
    const grainStyle = grainUrl ? `background-image:url(${grainUrl})` : '';
    const sidewalkSlabsMarkup = '<span class="sidewalk-slab"></span>'.repeat(15);

    rootEl.innerHTML = `
        <div class="app-device-frame">
            <div class="app-stage-shell" id="app-stage-shell">
                <div class="ios-status-cap" aria-hidden="true"></div>
                <!-- 1. Parete modulare continua in cemento caldo (scorre saldata al pavimento) -->
                <div class="app-wall-backdrop" aria-hidden="true">
                    <div class="wall-v-seams" id="wall-v-seams">
                        <div class="wall-v-seam s0"></div>
                        <div class="wall-v-seam s1"></div>
                        <div class="wall-v-seam s2"></div>
                        <div class="wall-v-seam s3"></div>
                        <div class="wall-v-seam s4"></div>
                        <div class="wall-v-seam s5"></div>
                    </div>
                    <div class="app-wall-grain" style="${grainStyle}"></div>
                </div>

                <!-- 2. Piano calpestabile superiore del marciapiede 3D scorrevole (15 lastre in prospettiva esatta) -->
                <div class="sidewalk-ledge-layer" aria-hidden="true">
                    <div class="sidewalk-floor-track" id="sidewalk-floor-track">
                        ${sidewalkSlabsMarkup}
                        <div class="sidewalk-floor-grain" style="${grainStyle}"></div>
                    </div>
                    <div class="sidewalk-ledge-shade"></div>
                </div>

                <!-- 3. Pista orizzontale continua appoggiata sul marciapiede: [Habitat | Storico | Impostazioni] -->
                <div class="app-views-viewport">
                    <div class="app-views-track" id="app-views-track">
                        <main class="app-view-pane pane-habitat" id="pane-today"></main>
                        <section class="app-view-pane pane-scroll" id="pane-history" aria-label="Storico"></section>
                        <section class="app-view-pane pane-scroll" id="pane-settings" aria-label="Impostazioni"></section>
                    </div>
                </div>

                <!-- 4. Oneto nel mondo continuo del marciapiede (cammina da una schermata all'altra per raggiungerti) -->
                <div class="oneto-world-layer" id="oneto-world-layer">
                    <div class="oneto-walker" id="oneto-walker">
                        <div class="oneto-lean" id="oneto-lean">
                            <button class="oneto-sprite-btn" id="oneto-sprite-btn" aria-label="Oneto">
                                ${renderOnetoSpriteSVG()}
                            </button>
                        </div>
                    </div>
                </div>

                <!-- 5. Facciata frontale del marciapiede a 3 mattonelle uguali (i 3 menù al centro delle mattonelle) -->
                <nav class="sidewalk-dock" id="sidewalk-dock" aria-label="Navigazione principale">
                    <div class="sidewalk-face-bg" aria-hidden="true">
                        <div class="sidewalk-tile-seam t1"></div>
                        <div class="sidewalk-tile-seam t2"></div>
                        <div class="sidewalk-face-grain" style="${grainStyle}"></div>
                    </div>
                    <div class="sidewalk-active-bar" id="sidewalk-active-bar" aria-hidden="true">
                        <span></span>
                    </div>
                    <div class="sidewalk-tiles" id="sidewalk-tiles">
                        <button class="nav-tile ${initialIdx === 0 ? 'active' : ''}" data-tab="today">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="7" y="2.5" width="10" height="19" rx="5"/>
                                <circle cx="12" cy="7.5" r="1.5" fill="currentColor"/>
                                <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                                <circle cx="12" cy="16.5" r="1.5" fill="currentColor"/>
                            </svg>
                            <span>Habitat</span>
                        </button>
                        <button class="nav-tile ${initialIdx === 1 ? 'active' : ''}" data-tab="history">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 3v18h18"/>
                                <path d="M7 14l4-4 3 3 5-6"/>
                            </svg>
                            <span>Storico</span>
                        </button>
                        <button class="nav-tile ${initialIdx === 2 ? 'active' : ''}" data-tab="settings">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="3"/>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                        </svg>
                        <span>Impostazioni</span>
                    </button>
                    </div>
                </nav>
            </div>
        </div>
    `;

    shellRuntime.mounted = true;
    shellRuntime.shellEl = document.getElementById('app-stage-shell');
    shellRuntime.trackEl = document.getElementById('app-views-track');
    shellRuntime.wallSeamsEl = document.getElementById('wall-v-seams');
    shellRuntime.floorTrackEl = document.getElementById('sidewalk-floor-track');
    shellRuntime.tilesEl = document.getElementById('sidewalk-tiles');
    shellRuntime.activeBarEl = document.getElementById('sidewalk-active-bar');
    shellRuntime.tileBtns = Array.from(shellRuntime.tilesEl.querySelectorAll('.nav-tile'));
    const paneToday = document.getElementById('pane-today');
    const paneHistory = document.getElementById('pane-history');
    const paneSettings = document.getElementById('pane-settings');
    shellRuntime.panes = { today: paneToday, history: paneHistory, settings: paneSettings };
    shellRuntime.paneList = [paneToday, paneHistory, paneSettings];
    shellRuntime.dirty = { history: true, settings: true };
    shellRuntime.lastActiveBtnIdx = -1;
    shellRuntime.isGliding = false;
    shellRuntime.tabPos = initialIdx;
    shellRuntime.tabTarget = initialIdx;
    shellRuntime.tabVel = 0;

    bindSidewalkDockGestures();
    mountOnetoWorld(initialIdx);
    ensurePaneRendered('today');
    if (appState.activeTab !== 'today') {
        ensurePaneRendered(appState.activeTab);
    }
    applySidewalkFrame();
    scheduleIdlePaneWarmup();
}

function renderCurrentView() {
    if (!shellRuntime.mounted) return;
    shellRuntime.dirty.history = true;
    shellRuntime.dirty.settings = true;

    if (habitatRuntime.mounted) {
        updateHabitatStage({});
    }
    if (appState.activeTab === 'history') {
        ensurePaneRendered('history');
    } else if (appState.activeTab === 'settings') {
        ensurePaneRendered('settings');
    }
    scheduleIdlePaneWarmup();
}

// ============================================================================
// VISTA 1: UNICO PANNELLO HABITAT INDUSTRIALE DI ONETO
// ============================================================================
async function persistDailyNote(dateStr, rawText, { playAudio = false } = {}) {
    if (!appState.user || !dateStr) return;
    const trimmed = String(rawText ?? '').trim();
    const prevObj = getNote(dateStr);
    const prevText = (prevObj?.note || '').trim();

    if (trimmed === prevText) {
        habitatRuntime.splitflap?.setSaveIndicator('idle');
        return;
    }

    const prevNotes = appState.notes;
    const prevNoteObj = appState.notesMap.get(dateStr) || null;
    const nextNotes = prevNotes.filter(n => n.entry_date !== dateStr);
    if (trimmed) {
        const draft = { entry_date: dateStr, note: trimmed, is_demo: false };
        nextNotes.unshift(draft);
        appState.notesMap.set(dateStr, draft);
    } else {
        appState.notesMap.delete(dateStr);
    }
    appState.notes = nextNotes;
    shellRuntime.dirty.history = true;

    try {
        const saved = await upsertNote(appState.user.id, dateStr, trimmed, false);
        appState.notes = appState.notes.filter(n => n.entry_date !== dateStr);
        if (saved) {
            appState.notes.unshift(saved);
            appState.notesMap.set(dateStr, saved);
        } else {
            appState.notesMap.delete(dateStr);
        }
        habitatRuntime.splitflap?.setSaveIndicator('idle');
        if (playAudio) playSound('flap');
    } catch (_) {
        appState.notes = prevNotes;
        if (prevNoteObj) appState.notesMap.set(dateStr, prevNoteObj);
        else appState.notesMap.delete(dateStr);
        habitatRuntime.splitflap?.setSaveIndicator('idle');
        showToast('Impossibile salvare la nota.');
    }
}

function scheduleHabitatNoteSave(dateStr, rawText) {
    habitatRuntime.pendingNoteDate = dateStr;
    habitatRuntime.pendingNoteText = rawText;
    habitatRuntime.splitflap?.setSaveIndicator('saving');
    clearTimeout(habitatRuntime.noteSaveTimer);
    habitatRuntime.noteSaveTimer = setTimeout(() => {
        const targetDate = habitatRuntime.pendingNoteDate;
        const targetText = habitatRuntime.pendingNoteText;
        habitatRuntime.noteSaveTimer = null;
        habitatRuntime.pendingNoteDate = null;
        habitatRuntime.pendingNoteText = null;
        if (targetDate !== null) persistDailyNote(targetDate, targetText, { playAudio: true });
    }, 550);
}

function flushHabitatNoteSave({ playAudio = true } = {}) {
    clearTimeout(habitatRuntime.noteSaveTimer);
    habitatRuntime.noteSaveTimer = null;
    if (habitatRuntime.pendingNoteDate === null) return;
    const targetDate = habitatRuntime.pendingNoteDate;
    const targetText = habitatRuntime.pendingNoteText;
    habitatRuntime.pendingNoteDate = null;
    habitatRuntime.pendingNoteText = null;
    persistDailyNote(targetDate, targetText, { playAudio });
}

function teardownHabitatRuntime() {
    flushHabitatNoteSave({ playAudio: false });
    if (habitatRuntime.splitflap) {
        try { habitatRuntime.splitflap.destroy(); } catch (_) {}
        habitatRuntime.splitflap = null;
    }
    if (habitatRuntime.dragRafId) cancelAnimationFrame(habitatRuntime.dragRafId);
    if (habitatRuntime.wheelRafId) cancelAnimationFrame(habitatRuntime.wheelRafId);
    if (habitatRuntime.wheelDragRafId) cancelAnimationFrame(habitatRuntime.wheelDragRafId);
    habitatRuntime.dragRafId = null;
    habitatRuntime.wheelRafId = null;
    habitatRuntime.wheelDragRafId = null;
    habitatRuntime.pendingWheelRawPos = null;
    habitatRuntime.pendingWheelLiveSwitch = false;
    habitatRuntime.wheelSpinning = false;
    habitatRuntime.wheelLastTs = 0;
    habitatRuntime.wheelVel = 0;
    habitatRuntime.wheelItems = [];
    habitatRuntime.wheelListSig = '';
    habitatRuntime.wheelDragActive = false;
    habitatRuntime.suppressWheelClick = false;
    for (const fn of habitatRuntime.cleanupListeners) {
        try { fn(); } catch (_) {}
    }
    habitatRuntime.cleanupListeners = [];
    habitatRuntime.mounted = false;
    habitatRuntime.stageEl = null;
    habitatRuntime.refs = null;
    habitatRuntime.lastMonthLabel = '';
    habitatRuntime.lastTimelineDate = '';
    habitatRuntime.lastTimelineToday = '';
    habitatRuntime.lastTimelineIsos = [];
    habitatRuntime.lastNoteDateRendered = null;
}

function mountHabitatStage(container) {
    const isLight = appState.settings.theme === 'light';
    const showTech = getShowTechMarks();

    // 7 slot fissi per la timeline (aggiornati in-place senza mai ricostruire innerHTML)
    const daySlotsMarkup = Array.from({ length: 7 }, (_, idx) => `
        <button class="day-slot" data-slot-idx="${idx}" data-jump-day="">
            <span class="day-slot-frame">
                <span class="day-slot-wk"></span>
                <span class="day-slot-num"></span>
            </span>
            <span class="day-slot-dot" aria-hidden="true"></span>
        </button>
    `).join('');

    container.innerHTML = `
        <section class="habitat-stage" id="habitat-stage">
            <!-- 1. INTESTAZIONE MENSILE + TIMELINE ORIZZONTALE DIRETTAMENTE SULLA PARETE -->
            <div class="timeline-zone">
                <div class="timeline-month-row">
                    <span class="timeline-month-label" id="timeline-month-label"></span>
                    <button class="day-jump-today hidden" id="day-jump-today">Oggi</button>
                </div>
                <div class="timeline-viewport">
                    <div class="day-ruler-track" id="day-ruler-track">${daySlotsMarkup}</div>
                </div>
            </div>

            <!-- 2. CARTELLONE SPLIT-FLAP "PENSIERO DEL GIORNO" MONTATO SULLA PARETE -->
            <div class="splitflap-zone" id="splitflap-zone"></div>

            <!-- 3. CAMERA HABITAT: SEMAFORO 3D FISSO SX + SELETTORE CATEGORIE & ONETO DX -->
            <div class="hab-chamber" id="hab-chamber">
                <!-- Marchi tecnici opzionali (attivi solo se abilitati in Impostazioni) -->
                <div class="hab-tech-layer" id="hab-tech-layer" aria-hidden="true">
                    ${showTech ? renderWallTechMarksSVG({ isLight }) : ''}
                </div>

                <!-- Bagliore GPU-only (3 layer statici crossfaded solo con opacity) -->
                <div class="hab-light-wash" aria-hidden="true">
                    <div class="hab-wash-layer wash-red" id="wash-red"></div>
                    <div class="hab-wash-layer wash-yellow" id="wash-yellow"></div>
                    <div class="hab-wash-layer wash-green" id="wash-green"></div>
                </div>

                <!-- Controllo tempo per categorie a tempo (sopra il semaforo + tasti - / + di 5 in 5 a destra) -->
                <div class="hab-time-bar is-hidden" id="hab-time-bar" role="group" aria-label="Tempo registrato">
                    <label class="hab-time-readout" for="hab-time-input" title="Tocca per inserire il tempo">
                        <input id="hab-time-input" class="hab-time-input" type="number" inputmode="decimal"
                               min="0" step="any" placeholder="0" aria-label="Tempo trascorso">
                        <span class="hab-time-unit" id="hab-time-unit">min</span>
                    </label>
                    <div class="hab-time-steppers">
                        <button type="button" class="hab-time-btn" id="hab-time-minus" aria-label="Diminuisci di 5">−</button>
                        <button type="button" class="hab-time-btn" id="hab-time-plus" aria-label="Aumenta di 5">+</button>
                    </div>
                </div>

                <!-- COLONNA SINISTRA: SEMAFORO 3D SEMPRE VISIBILE SU PALO TORNITO CON BASE A PAVIMENTO -->
                <div class="semaphore-tower-anchor" id="semaphore-tower-anchor">
                    <div class="semaphore-head-wrap">
                        <div class="semaphore-cap" aria-hidden="true"></div>
                        <div class="semaphore-chassis" id="semaphore-chassis" role="group" aria-label="Semaforo giornaliero">
                            <span class="chassis-rivet tl" aria-hidden="true"></span>
                            <span class="chassis-rivet tr" aria-hidden="true"></span>
                            <span class="chassis-rivet bl" aria-hidden="true"></span>
                            <span class="chassis-rivet br" aria-hidden="true"></span>

                            <div class="chassis-lenses">
                                <div class="tower-lens-unit" id="unit-red">
                                    <div class="lens-bloom bloom-red" aria-hidden="true"></div>
                                    <div class="tower-lens-well">
                                        <button class="tower-lens" id="lens-red" data-color="red" aria-label="Luce rossa">
                                            <span class="lens-lit" aria-hidden="true"></span>
                                        </button>
                                    </div>
                                </div>
                                <div class="tower-lens-unit" id="unit-yellow">
                                    <div class="lens-bloom bloom-yellow" aria-hidden="true"></div>
                                    <div class="tower-lens-well">
                                        <button class="tower-lens" id="lens-yellow" data-color="yellow" aria-label="Luce gialla">
                                            <span class="lens-lit" aria-hidden="true"></span>
                                        </button>
                                    </div>
                                </div>
                                <div class="tower-lens-unit" id="unit-green">
                                    <div class="lens-bloom bloom-green" aria-hidden="true"></div>
                                    <div class="tower-lens-well">
                                        <button class="tower-lens" id="lens-green" data-color="green" aria-label="Luce verde">
                                            <span class="lens-lit" aria-hidden="true"></span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        ${renderSemaphorePedestalSVG()}
                    </div>
                </div>

                <!-- COLONNA DESTRA: RUOTA INVISIBILE CATEGORIE (ELEMENTO COMPLETAMENTE TRASPARENTE) -->
                <div class="hab-right-panel" id="hab-right-panel">
                    <div class="cat-wheel-dial" id="cat-wheel-dial" role="listbox" aria-label="Ruota categorie"></div>
                </div>
            </div>
        </section>
    `;

    habitatRuntime.mounted = true;
    habitatRuntime.stageEl = document.getElementById('habitat-stage');
    habitatRuntime.lastMonthLabel = '';
    habitatRuntime.wheelListSig = '';
    habitatRuntime.wheelItems = [];
    habitatRuntime.wheelPos = appState.activeCategoryIndex;
    habitatRuntime.wheelTarget = appState.activeCategoryIndex;
    habitatRuntime.wheelVel = 0;
    habitatRuntime.lastNoteDateRendered = null;

    const dayTrackEl = document.getElementById('day-ruler-track');
    const daySlots = dayTrackEl
        ? Array.from(dayTrackEl.querySelectorAll('.day-slot')).map(btn => ({
            btn,
            wk: btn.querySelector('.day-slot-wk'),
            num: btn.querySelector('.day-slot-num'),
            dot: btn.querySelector('.day-slot-dot')
        }))
        : [];

    habitatRuntime.refs = {
        chamber: document.getElementById('hab-chamber'),
        dayTrack: dayTrackEl,
        daySlots,
        catWheelDial: document.getElementById('cat-wheel-dial'),
        monthLabel: document.getElementById('timeline-month-label'),
        jumpTodayBtn: document.getElementById('day-jump-today'),
        chassis: document.getElementById('semaphore-chassis'),
        timeBar: document.getElementById('hab-time-bar'),
        timeInput: document.getElementById('hab-time-input'),
        timeUnit: document.getElementById('hab-time-unit'),
        timeMinus: document.getElementById('hab-time-minus'),
        timePlus: document.getElementById('hab-time-plus'),
        lenses: {
            red: {
                unit: document.getElementById('unit-red'),
                btn: document.getElementById('lens-red'),
                wash: document.getElementById('wash-red')
            },
            yellow: {
                unit: document.getElementById('unit-yellow'),
                btn: document.getElementById('lens-yellow'),
                wash: document.getElementById('wash-yellow')
            },
            green: {
                unit: document.getElementById('unit-green'),
                btn: document.getElementById('lens-green'),
                wash: document.getElementById('wash-green')
            }
        }
    };

    habitatRuntime.splitflap = createSplitFlapController(document.getElementById('splitflap-zone'), {
        prefersReducedMotion,
        onInput: (val) => {
            scheduleHabitatNoteSave(appState.selectedDate, val);
        },
        onBlurFlush: () => {
            flushHabitatNoteSave({ playAudio: true });
        },
        onDayFlipSound: () => {
            playSound('flap');
        },
        onOpenOverflow: () => {
            flushHabitatNoteSave({ playAudio: false });
            openDailyNoteModal();
        }
    });

    bindHabitatStaticEvents();
    bindHabitat2DGestures(habitatRuntime.stageEl);

    requestAnimationFrame(() => {
        syncHabitatMetrics();
        renderCategoryWheelFrame();
    });

    updateHabitatStage({});
}

function syncHabitatMetrics() {
    const refs = habitatRuntime.refs;
    if (refs?.chamber) {
        const cw = refs.chamber.clientWidth;
        const ch = refs.chamber.clientHeight;
        if (cw > 0) habitatRuntime.chamberW = cw;
        if (ch > 0) habitatRuntime.chamberH = ch;
    }
    if (refs?.catWheelDial) {
        const dh = refs.catWheelDial.clientHeight;
        if (dh > 0) habitatRuntime.dialH = dh;
    }
    if (habitatRuntime.stageEl) {
        const sw = habitatRuntime.stageEl.clientWidth;
        const sh = habitatRuntime.stageEl.clientHeight;
        if (sw > 0) habitatRuntime.stageW = sw;
        if (sh > 0) habitatRuntime.stageH = sh;
    }
    syncOnetoWorldMetrics();
}

// ============================================================================
// ONETO L'OKAPI — MONDO CONTINUO SUL MARCIAPIEDE (ATTRAVERSA LE 3 SCHERMATE)
// ============================================================================
function playSmoothAnim(el, keyframes, options) {
    if (!el || typeof el.animate !== 'function' || prefersReducedMotion()) return null;
    const prev = runningAnims.get(el);
    if (prev) {
        try { prev.cancel(); } catch (_) {}
    }
    const anim = el.animate(keyframes, options);
    runningAnims.set(el, anim);
    return anim;
}

function syncOnetoWorldMetrics() {
    if (!onetoWorld.mounted) return;
    const sw = shellRuntime.shellEl?.clientWidth || habitatRuntime.stageW || 390;
    if (sw > 0) onetoWorld.stageW = sw;

    // Mantiene la dimensione di Oneto identica alle proporzioni esatte della camera Habitat
    if (habitatRuntime.chamberW > 0 && habitatRuntime.chamberH > 0 && onetoWorld.layerEl) {
        const exactSize = Math.min(habitatRuntime.chamberW * 0.225, habitatRuntime.chamberH * 0.192);
        if (exactSize > 24) {
            onetoWorld.layerEl.style.setProperty('--oneto-world-size', `${exactSize.toFixed(2)}px`);
            onetoWorld.walkerW = exactSize;
        }
    } else if (onetoWorld.walker) {
        const ww = onetoWorld.walker.clientWidth;
        if (ww > 0) onetoWorld.walkerW = ww;
    }

    if (!onetoWorld.walking && !onetoWorld.startTimer && !onetoWorld.isPeeking) {
        const resting = getOnetoRestingWorldX(onetoWorld.targetTab);
        onetoWorld.x = resting;
        onetoWorld.targetX = resting;
    } else {
        onetoWorld.targetX = getOnetoRestingWorldX(onetoWorld.targetTab);
    }
    syncOnetoScreenPosition();
}

function randRange(min, max) {
    return min + Math.random() * (max - min);
}

function pickFreshSpotRatio(prevRatio, minDelta = 0.24) {
    for (let attempt = 0; attempt < 7; attempt++) {
        const candidate = randRange(0.05, 0.95);
        if (Math.abs(candidate - prevRatio) >= minDelta) return candidate;
    }
    return prevRatio > 0.5 ? randRange(0.06, 0.34) : randRange(0.66, 0.94);
}

function getOnetoTabBounds(tabIdx) {
    const wf = Math.min(0.34, Math.max(0.14, onetoWorld.walkerW / Math.max(1, onetoWorld.stageW)));
    if (tabIdx === 0) {
        const minX = 0.43;
        const maxX = Math.max(minX + 0.04, 0.94 - wf);
        return { minX, maxX, wf };
    }
    const minX = tabIdx + 0.06;
    const maxX = tabIdx + Math.max(0.54, 0.94 - wf);
    return { minX, maxX, wf };
}

function getOnetoRestingWorldX(tabIdx) {
    const { minX, maxX } = getOnetoTabBounds(tabIdx);
    const ratio = onetoWorld.spotRatioByTab[tabIdx] ?? 0.72;
    return minX + Math.max(0, Math.min(1, ratio)) * (maxX - minX);
}

function applyOnetoStrideTempo(speed) {
    if (!onetoWorld.walker) return;
    const ms = Math.round(Math.max(295, Math.min(485, 88 / Math.max(0.14, speed))));
    onetoWorld.walker.style.setProperty('--oneto-stride-ms', `${ms}ms`);
}

function clearOnetoPeekState() {
    clearTimeout(onetoWorld.peekTimer);
    clearTimeout(onetoWorld.peekBlinkTimer);
    onetoWorld.peekTimer = null;
    onetoWorld.peekBlinkTimer = null;
    onetoWorld.peekX = null;
    onetoWorld.peekDone = false;
    if (onetoWorld.isPeeking) {
        onetoWorld.isPeeking = false;
        onetoWorld.walker?.classList.remove('is-peeking', 'lean-left', 'lean-right');
    }
}

function stopOnetoWalkTimers() {
    if (onetoWorld.walkRafId) {
        cancelAnimationFrame(onetoWorld.walkRafId);
        onetoWorld.walkRafId = null;
    }
    clearTimeout(onetoWorld.wakeTimer);
    onetoWorld.wakeTimer = null;
    clearTimeout(onetoWorld.startTimer);
    onetoWorld.startTimer = null;
    clearTimeout(onetoWorld.tapStrollTimer);
    onetoWorld.tapStrollTimer = null;
}

function teardownOnetoWorld() {
    stopOnetoWalkTimers();
    clearOnetoPeekState();
    clearTimeout(onetoWorld.happyTimer);
    clearTimeout(onetoWorld.lookTimer);
    clearTimeout(onetoWorld.blinkTimer);
    clearTimeout(onetoWorld.blinkOffTimer);
    clearTimeout(onetoWorld.spontaneousTimer);
    clearTimeout(onetoWorld.gazeResetTimer);
    onetoWorld.happyTimer = null;
    onetoWorld.lookTimer = null;
    onetoWorld.blinkTimer = null;
    onetoWorld.blinkOffTimer = null;
    onetoWorld.spontaneousTimer = null;
    onetoWorld.gazeResetTimer = null;
    onetoWorld.mounted = false;
    onetoWorld.layerEl = null;
    onetoWorld.walker = null;
    onetoWorld.leanEl = null;
    onetoWorld.spriteBtn = null;
    onetoWorld.headPivot = null;
    onetoWorld.pupils = [];
    onetoWorld.earLeft = null;
    onetoWorld.earRight = null;
    onetoWorld.walking = false;
    onetoWorld.isTravel = false;
    onetoWorld.dir = 0;
    onetoWorld.lastTs = 0;
    onetoWorld.isOffscreen = false;
    onetoWorld.visibleWalkActive = false;
    onetoWorld.visibleWalkDir = 0;
}

function handleOnetoTap() {
    if (!onetoWorld.mounted || !onetoWorld.walker) return;

    // Se lo tocchi mentre sta sbirciando curioso dal bordo, si anima ed entra subito!
    if (onetoWorld.isPeeking) {
        triggerOnetoEarFlick('both');
        playSound('happy');
        resumeFromOnetoPeek({ boosted: true });
        return;
    }

    const reactions = ['ears', 'hop', 'shy-tilt', 'look-around'];
    let picked = reactions[Math.floor(Math.random() * reactions.length)];
    if (picked === onetoWorld.lastTapKind) {
        picked = reactions[(reactions.indexOf(picked) + 1) % reactions.length];
    }
    onetoWorld.lastTapKind = picked;

    if (picked === 'ears') {
        const tilt = (Math.random() < 0.5 ? -1 : 1) * randRange(1.8, 3.2);
        triggerOnetoEarFlick('both');
        setOnetoPose({ gazeX: randRange(-0.9, 0.9), gazeY: -0.9, headRot: tilt, holdMs: 950 });
        playSound('tap');
    } else if (picked === 'hop') {
        const walker = onetoWorld.walker;
        walker.classList.add('is-happy');
        clearTimeout(onetoWorld.happyTimer);
        onetoWorld.happyTimer = setTimeout(() => walker.classList.remove('is-happy'), 1050);
        triggerOnetoSingleHop();
        triggerOnetoEarFlick('both');
        setOnetoPose({ gazeX: 0, gazeY: -0.7, headRot: randRange(-2.4, 2.4), holdMs: 1000 });
        playSound('happy');
    } else if (picked === 'shy-tilt') {
        const dir = Math.random() < 0.5 ? -1 : 1;
        triggerOnetoBlink(true);
        triggerOnetoEarFlick(dir < 0 ? 'left' : 'right');
        setOnetoPose({ gazeX: dir * 1.1, gazeY: -0.4, headRot: dir * 4.0, holdMs: 1200 });
        playSound('tap');
    } else {
        const firstDir = Math.random() < 0.5 ? -1 : 1;
        triggerOnetoEarFlick(firstDir < 0 ? 'left' : 'right');
        setOnetoPose({ gazeX: firstDir * 2.1, gazeY: -0.2, headRot: firstDir * 2.2, holdMs: 0 });
        clearTimeout(onetoWorld.lookTimer);
        onetoWorld.lookTimer = setTimeout(() => {
            onetoWorld.lookTimer = null;
            if (!onetoWorld.mounted || onetoWorld.walking) return;
            setOnetoPose({ gazeX: -firstDir * 1.8, gazeY: -0.3, headRot: -firstDir * 1.8, holdMs: 650 });
        }, 360);
        playSound('tap');
    }

    // Poche volte (~24%) quando lo schiacci decide di cambiare posizione sul marciapiede!
    const canRelocate = !onetoWorld.walking && !onetoWorld.startTimer && !onetoWorld.isTravel && !shellRuntime.isGliding;
    if (canRelocate && Math.random() < 0.24) {
        clearTimeout(onetoWorld.tapStrollTimer);
        onetoWorld.tapStrollTimer = setTimeout(() => {
            onetoWorld.tapStrollTimer = null;
            if (!onetoWorld.mounted || onetoWorld.walking || onetoWorld.isTravel || onetoWorld.isPeeking) return;
            strollOnetoInCurrentTab();
        }, Math.round(randRange(240, 440)));
    }

    scheduleOnetoSpontaneousAction();
}

function mountOnetoWorld(initialTabIdx = 0) {
    const layerEl = document.getElementById('oneto-world-layer');
    const walkerEl = document.getElementById('oneto-walker');
    if (!layerEl || !walkerEl) return;

    onetoWorld.mounted = true;
    onetoWorld.layerEl = layerEl;
    onetoWorld.walker = walkerEl;
    onetoWorld.leanEl = document.getElementById('oneto-lean');
    onetoWorld.spriteBtn = document.getElementById('oneto-sprite-btn');
    onetoWorld.headPivot = walkerEl.querySelector('.oneto-head-pivot') || null;
    onetoWorld.pupils = Array.from(walkerEl.querySelectorAll('.oneto-pupils'));
    onetoWorld.earLeft = walkerEl.querySelector('.oneto-ear-left') || null;
    onetoWorld.earRight = walkerEl.querySelector('.oneto-ear-right') || null;
    onetoWorld.targetTab = initialTabIdx;
    onetoWorld.spotRatioByTab = [
        randRange(0.28, 0.88),
        randRange(0.18, 0.88),
        randRange(0.18, 0.88)
    ];
    onetoWorld.walking = false;
    onetoWorld.isTravel = false;
    onetoWorld.isOffscreen = false;
    onetoWorld.isPeeking = false;
    onetoWorld.peekX = null;
    onetoWorld.peekDone = false;
    onetoWorld.visibleWalkActive = false;
    onetoWorld.visibleWalkDir = 0;

    // Tocco su Oneto in qualsiasi schermata (Habitat, Storico, Impostazioni)
    onetoWorld.spriteBtn?.addEventListener('click', handleOnetoTap);

    if (typeof ResizeObserver === 'function' && shellRuntime.shellEl) {
        const worldRo = new ResizeObserver(syncOnetoWorldMetrics);
        worldRo.observe(shellRuntime.shellEl);
        shellRuntime.cleanupListeners.push(() => worldRo.disconnect());
    }

    requestAnimationFrame(() => {
        if (!onetoWorld.mounted) return;
        syncOnetoWorldMetrics();
        const startX = getOnetoRestingWorldX(initialTabIdx);
        onetoWorld.x = startX;
        onetoWorld.targetX = startX;
        syncOnetoScreenPosition();
        startOnetoOrganicLife();
    });
}

function startOnetoEdgePeek() {
    if (!onetoWorld.mounted || !onetoWorld.walker) return;
    if (onetoWorld.walkRafId) {
        cancelAnimationFrame(onetoWorld.walkRafId);
        onetoWorld.walkRafId = null;
    }
    onetoWorld.x = onetoWorld.peekX;
    onetoWorld.walking = false;
    onetoWorld.isPeeking = true;
    onetoWorld.peekDone = true;
    onetoWorld.lastTs = 0;
    syncOnetoScreenPosition();

    const dir = onetoWorld.dir || 1;
    const walker = onetoWorld.walker;
    walker.classList.remove('lean-left', 'lean-right', 'is-traveling', 'is-walking');
    walker.classList.add('is-peeking', dir > 0 ? 'lean-right' : 'lean-left');

    // Testa inclinata curiosa che sbircia da dietro il bordo + movimento orecchio visibile
    setOnetoPose({
        gazeX: dir * 2.4,
        gazeY: -0.55,
        headRot: dir * 6.4,
        holdMs: 0
    });
    triggerOnetoEarFlick(dir > 0 ? 'right' : 'left');

    clearTimeout(onetoWorld.peekBlinkTimer);
    onetoWorld.peekBlinkTimer = setTimeout(() => {
        onetoWorld.peekBlinkTimer = null;
        if (onetoWorld.isPeeking) triggerOnetoBlink(Math.random() < 0.35);
    }, Math.round(randRange(260, 480)));

    clearTimeout(onetoWorld.peekTimer);
    onetoWorld.peekTimer = setTimeout(() => {
        onetoWorld.peekTimer = null;
        if (onetoWorld.isPeeking) resumeFromOnetoPeek();
    }, Math.round(randRange(780, 1420)));
}

function resumeFromOnetoPeek({ boosted = false } = {}) {
    if (!onetoWorld.mounted || !onetoWorld.isPeeking) return;
    clearTimeout(onetoWorld.peekTimer);
    clearTimeout(onetoWorld.peekBlinkTimer);
    onetoWorld.peekTimer = null;
    onetoWorld.peekBlinkTimer = null;
    onetoWorld.isPeeking = false;
    onetoWorld.walker?.classList.remove('is-peeking', 'lean-left', 'lean-right');

    const boostFactor = boosted ? 1.24 : 1.12;
    onetoWorld.visibleSpeed = Math.min(0.32, onetoWorld.visibleSpeed * boostFactor);
    applyOnetoStrideTempo(onetoWorld.visibleSpeed);

    if (onetoWorld.walker && Math.round(shellRuntime.tabPos) === onetoWorld.targetTab) {
        onetoWorld.walker.classList.add('is-happy');
    }

    onetoWorld.walking = true;
    onetoWorld.lastTs = performance.now();
    syncOnetoScreenPosition();
    ensureOnetoWalkDriver();
}

function advanceOnetoWorld(now) {
    if (!onetoWorld.walking || !onetoWorld.mounted) return;
    if (!onetoWorld.lastTs) {
        onetoWorld.lastTs = now;
        return;
    }
    const dt = Math.min(15, Math.max(0, (now - onetoWorld.lastTs) / 1000));
    onetoWorld.lastTs = now;
    if (dt <= 0) return;

    const remaining = onetoWorld.targetX - onetoWorld.x;
    const absRem = Math.abs(remaining);
    if (absRem < 0.002) {
        completeOnetoWalk();
        return;
    }

    const speed = onetoWorld.isTravel
        ? (onetoWorld.isOffscreen ? onetoWorld.offscreenSpeed : onetoWorld.visibleSpeed)
        : onetoWorld.visibleSpeed;
    const step = speed * dt;
    const moveDir = Math.sign(remaining);

    // Se previsto per questo ingresso, si affaccia prima dal bordo curioso e poi entra!
    if (
        onetoWorld.peekX !== null &&
        !onetoWorld.peekDone &&
        Math.round(shellRuntime.tabPos) === onetoWorld.targetTab
    ) {
        const distToPeek = (onetoWorld.peekX - onetoWorld.x) * moveDir;
        if (distToPeek >= -0.02 && step >= Math.max(0, distToPeek)) {
            startOnetoEdgePeek();
            return;
        }
    }

    if (step >= absRem) {
        completeOnetoWalk();
    } else {
        onetoWorld.x += moveDir * step;
    }
}

function syncOnetoScreenPosition() {
    if (!onetoWorld.mounted || !onetoWorld.walker) return;
    const rel = onetoWorld.x - shellRuntime.tabPos;
    const wf = onetoWorld.walkerW / Math.max(1, onetoWorld.stageW);
    const visible = rel > -(wf + 0.04) && rel < 1.04;

    if (visible !== !onetoWorld.isOffscreen) {
        onetoWorld.isOffscreen = !visible;
        onetoWorld.walker.classList.toggle('is-offscreen', !visible);
    }

    if (visible) {
        const px = rel * onetoWorld.stageW;
        onetoWorld.walker.style.transform = `translate3d(${px.toFixed(1)}px, 0, 0)`;
    }

    // Attiva le zampe SVG animate SOLO quando Oneto cammina ED è visibile sullo schermo
    const shouldAnimateLegs = onetoWorld.walking && visible;
    if (shouldAnimateLegs !== onetoWorld.visibleWalkActive || (shouldAnimateLegs && onetoWorld.visibleWalkDir !== onetoWorld.dir)) {
        onetoWorld.visibleWalkActive = shouldAnimateLegs;
        onetoWorld.visibleWalkDir = shouldAnimateLegs ? onetoWorld.dir : 0;
        onetoWorld.walker.classList.toggle('is-walking', shouldAnimateLegs);
        if (shouldAnimateLegs) {
            const leanCls = onetoWorld.dir < 0 ? 'lean-left' : 'lean-right';
            onetoWorld.walker.classList.remove('lean-left', 'lean-right', 'is-peeking');
            onetoWorld.walker.classList.add(leanCls);
            onetoWorld.walker.classList.toggle('is-traveling', onetoWorld.isTravel);
            setOnetoPose({
                gazeX: onetoWorld.dir < 0 ? -1.9 : 1.9,
                gazeY: onetoWorld.isTravel ? -0.35 : 0.2,
                headRot: onetoWorld.dir < 0 ? -2.0 : 2.0,
                holdMs: 0
            });
            // Se non deve sbirciare prima (o ha già sbirciato), sorride mentre entra nella nuova schermata
            const pendingPeek = onetoWorld.peekX !== null && !onetoWorld.peekDone;
            if (onetoWorld.isTravel && !pendingPeek && Math.round(shellRuntime.tabPos) === onetoWorld.targetTab) {
                onetoWorld.walker.classList.add('is-happy');
            }
        } else {
            if (!onetoWorld.isPeeking) {
                onetoWorld.walker.classList.remove('lean-left', 'lean-right', 'is-traveling');
            }
            if (!visible && onetoWorld.walking) {
                onetoWorld.walker.classList.remove('is-happy');
            }
        }
    }
}

function ensureOnetoWalkDriver() {
    if (!onetoWorld.mounted || !onetoWorld.walking) return;

    const wf = onetoWorld.walkerW / Math.max(1, onetoWorld.stageW);
    const rel = onetoWorld.x - shellRuntime.tabPos;
    const visible = rel > -(wf + 0.04) && rel < 1.04;

    if (visible) {
        clearTimeout(onetoWorld.wakeTimer);
        onetoWorld.wakeTimer = null;
        if (onetoWorld.walkRafId) return;
        const tick = (ts) => {
            onetoWorld.walkRafId = null;
            if (!onetoWorld.mounted || !onetoWorld.walking) return;
            advanceOnetoWorld(ts);
            syncOnetoScreenPosition();
            if (onetoWorld.walking) ensureOnetoWalkDriver();
        };
        onetoWorld.walkRafId = requestAnimationFrame(tick);
    } else {
        // Fuori schermo: zero rAF sprecati! Timer esatto fino all'istante in cui spunta dal bordo
        if (onetoWorld.walkRafId) {
            cancelAnimationFrame(onetoWorld.walkRafId);
            onetoWorld.walkRafId = null;
        }
        if (onetoWorld.wakeTimer) return;

        const speed = onetoWorld.isTravel ? onetoWorld.offscreenSpeed : onetoWorld.visibleSpeed;
        let distToWake = Math.abs(onetoWorld.targetX - onetoWorld.x);
        if (onetoWorld.dir > 0) {
            const leftEntryX = shellRuntime.tabPos - wf - 0.03;
            if (onetoWorld.x < leftEntryX) {
                distToWake = Math.min(distToWake, leftEntryX - onetoWorld.x);
            }
        } else if (onetoWorld.dir < 0) {
            const rightEntryX = shellRuntime.tabPos + 1.03;
            if (onetoWorld.x > rightEntryX) {
                distToWake = Math.min(distToWake, onetoWorld.x - rightEntryX);
            }
        }
        const delayMs = Math.max(24, Math.min(12000, Math.round((distToWake / Math.max(0.05, speed)) * 1000)));
        onetoWorld.wakeTimer = setTimeout(() => {
            onetoWorld.wakeTimer = null;
            if (!onetoWorld.mounted || !onetoWorld.walking) return;
            advanceOnetoWorld(performance.now());
            syncOnetoScreenPosition();
            if (onetoWorld.walking) ensureOnetoWalkDriver();
        }, delayMs);
    }
}

function triggerOnetoHappyHop() {
    if (!onetoWorld.leanEl || prefersReducedMotion()) return;
    playSmoothAnim(onetoWorld.leanEl, [
        { transform: 'translate3d(0, 0, 0) scaleY(1)' },
        { transform: 'translate3d(0, -7px, 0) scaleY(1.045)', offset: 0.26 },
        { transform: 'translate3d(0, 0, 0) scaleY(0.955)', offset: 0.50 },
        { transform: 'translate3d(0, -3.5px, 0) scaleY(1.025)', offset: 0.74 },
        { transform: 'translate3d(0, 0, 0) scaleY(1)' }
    ], { duration: 540, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
}

function triggerOnetoSingleHop() {
    if (!onetoWorld.leanEl || prefersReducedMotion()) return;
    playSmoothAnim(onetoWorld.leanEl, [
        { transform: 'translate3d(0, 0, 0) scaleY(1)' },
        { transform: 'translate3d(0, -5.5px, 0) scaleY(1.04)', offset: 0.38 },
        { transform: 'translate3d(0, 0, 0) scaleY(0.965)', offset: 0.72 },
        { transform: 'translate3d(0, 0, 0) scaleY(1)' }
    ], { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
}

function triggerOnetoHappyArrival() {
    if (!onetoWorld.mounted || !onetoWorld.walker) return;
    const walker = onetoWorld.walker;
    walker.classList.add('is-happy');
    clearTimeout(onetoWorld.happyTimer);
    onetoWorld.happyTimer = setTimeout(() => {
        walker.classList.remove('is-happy');
    }, Math.round(randRange(1450, 2100)));

    const styles = ['double-hop', 'soft-hop', 'warm-greet'];
    let style = styles[Math.floor(Math.random() * styles.length)];
    if (style === onetoWorld.lastArrivalKind) {
        style = styles[(styles.indexOf(style) + 1) % styles.length];
    }
    onetoWorld.lastArrivalKind = style;

    if (!prefersReducedMotion()) {
        const tilt = (Math.random() < 0.5 ? -1 : 1) * randRange(1.8, 3.2);
        if (style === 'double-hop') {
            triggerOnetoHappyHop();
            triggerOnetoEarFlick('both');
            setOnetoPose({ gazeX: 0, gazeY: -0.75, headRot: tilt, holdMs: 1550 });
        } else if (style === 'soft-hop') {
            triggerOnetoSingleHop();
            triggerOnetoEarFlick(Math.random() < 0.5 ? 'left' : 'right');
            setOnetoPose({ gazeX: randRange(-0.8, 0.8), gazeY: -0.85, headRot: tilt * 1.15, holdMs: 1450 });
        } else {
            triggerOnetoEarFlick('both');
            triggerOnetoBlink(true);
            setOnetoPose({ gazeX: 0, gazeY: -0.6, headRot: tilt, holdMs: 1650 });
        }
    }
    if (style !== 'warm-greet') playSound('happy');
}

function completeOnetoWalk() {
    const wasTravel = onetoWorld.isTravel;
    const arrivedVisible = !onetoWorld.isOffscreen;
    stopOnetoWalkTimers();
    clearOnetoPeekState();
    onetoWorld.x = onetoWorld.targetX;
    onetoWorld.walking = false;
    onetoWorld.isTravel = false;
    onetoWorld.dir = 0;
    onetoWorld.lastTs = 0;
    syncOnetoScreenPosition();

    if (wasTravel && arrivedVisible) {
        triggerOnetoHappyArrival();
    } else if (onetoWorld.walker) {
        onetoWorld.walker.classList.remove('is-happy');
        setOnetoPose({ gazeX: 0, gazeY: 0, headRot: 0, holdMs: 0 });
    }
    scheduleOnetoSpontaneousAction();
}

function scheduleOnetoTabFollow(tabIdx) {
    if (!onetoWorld.mounted) return;
    const clampedTab = Math.max(0, Math.min(2, tabIdx));
    const prevTargetTab = onetoWorld.targetTab;

    const now = performance.now();
    if (onetoWorld.walking) {
        advanceOnetoWorld(now);
    }

    const currentRoom = Math.floor(Math.max(0, Math.min(2.99, onetoWorld.x)));
    const switchingRoom = clampedTab !== prevTargetTab || currentRoom !== clampedTab;

    // Quando cambi schermata sceglie una posizione sempre nuova lungo il marciapiede!
    if (switchingRoom) {
        onetoWorld.spotRatioByTab[clampedTab] = pickFreshSpotRatio(onetoWorld.spotRatioByTab[clampedTab], 0.26);
    }

    const targetX = getOnetoRestingWorldX(clampedTab);
    onetoWorld.targetTab = clampedTab;

    const dist = Math.abs(targetX - onetoWorld.x);
    if (dist < 0.015) {
        clearOnetoPeekState();
        onetoWorld.x = targetX;
        onetoWorld.targetX = targetX;
        syncOnetoScreenPosition();
        return;
    }

    if (prefersReducedMotion()) {
        stopOnetoWalkTimers();
        clearOnetoPeekState();
        onetoWorld.walking = false;
        onetoWorld.isTravel = false;
        onetoWorld.x = targetX;
        onetoWorld.targetX = targetX;
        syncOnetoScreenPosition();
        return;
    }

    const alreadyTraveling = (onetoWorld.walking && onetoWorld.isTravel) || onetoWorld.isPeeking;
    const wasOnTargetTab = currentRoom === clampedTab;

    clearOnetoPeekState();
    onetoWorld.targetX = targetX;
    onetoWorld.dir = targetX >= onetoWorld.x ? 1 : -1;
    onetoWorld.isTravel = alreadyTraveling || !wasOnTargetTab || dist > 0.45;

    // Umore e ritmo organico variabile: a volte parte subito, a volte dopo qualche secondo!
    const moods = ['eager', 'eager', 'casual', 'casual', 'dreamy'];
    let mood = moods[Math.floor(Math.random() * moods.length)];
    if (mood === onetoWorld.lastMood) {
        mood = mood === 'eager' ? 'casual' : (mood === 'dreamy' ? 'eager' : 'dreamy');
    }
    onetoWorld.lastMood = mood;

    let reactDelayMs;
    let visibleSpeed;
    if (mood === 'eager') {
        reactDelayMs = Math.round(randRange(120, 440));
        visibleSpeed = randRange(0.255, 0.295);
    } else if (mood === 'casual') {
        reactDelayMs = Math.round(randRange(1150, 2650));
        visibleSpeed = randRange(0.215, 0.250);
    } else {
        reactDelayMs = Math.round(randRange(3000, 4800));
        visibleSpeed = randRange(0.185, 0.222);
    }
    onetoWorld.visibleSpeed = visibleSpeed;
    applyOnetoStrideTempo(visibleSpeed);

    const { wf } = getOnetoTabBounds(clampedTab);
    let distToEdge = 0;
    if (onetoWorld.dir > 0) {
        distToEdge = Math.max(0, (clampedTab - wf) - onetoWorld.x);
    } else {
        distToEdge = Math.max(0, onetoWorld.x - (clampedTab + 1.0));
    }
    const organicOffMult = randRange(1.02, 1.28);
    const farBoost = distToEdge > 1.3 ? distToEdge / randRange(4.1, 5.1) : 0;
    onetoWorld.offscreenSpeed = Math.max(ONETO_OFFSCREEN_BASE_SPEED * 0.9, Math.min(0.39, Math.max(visibleSpeed * organicOffMult, farBoost)));

    // Ogni tanto (~40%) prima di entrare nella nuova schermata si affaccia curioso dal bordo!
    if (!wasOnTargetTab) {
        const peekChance = onetoWorld.lastTripPeeked ? 0.26 : 0.46;
        if (Math.random() < peekChance) {
            const candidatePeek = onetoWorld.dir > 0
                ? clampedTab - wf * randRange(0.48, 0.60)
                : clampedTab + 1.0 - wf * randRange(0.38, 0.50);
            const hasRunwayBefore = (candidatePeek - onetoWorld.x) * onetoWorld.dir > 0.08;
            const hasRunwayAfter = (targetX - candidatePeek) * onetoWorld.dir > wf * 0.42;
            if (hasRunwayBefore && hasRunwayAfter) {
                onetoWorld.peekX = candidatePeek;
                onetoWorld.peekDone = false;
                onetoWorld.lastTripPeeked = true;
            } else {
                onetoWorld.lastTripPeeked = false;
            }
        } else {
            onetoWorld.lastTripPeeked = false;
        }
    }

    clearTimeout(onetoWorld.wakeTimer);
    onetoWorld.wakeTimer = null;

    if (alreadyTraveling) {
        onetoWorld.walking = true;
        onetoWorld.lastTs = now;
        syncOnetoScreenPosition();
        ensureOnetoWalkDriver();
        return;
    }

    // Ritardo variabile organico prima di mettersi in cammino sul marciapiede
    stopOnetoWalkTimers();
    onetoWorld.walking = false;
    syncOnetoScreenPosition();
    onetoWorld.startTimer = setTimeout(() => {
        onetoWorld.startTimer = null;
        if (!onetoWorld.mounted) return;
        onetoWorld.walking = true;
        onetoWorld.lastTs = performance.now();
        syncOnetoScreenPosition();
        ensureOnetoWalkDriver();
    }, reactDelayMs);
}

function setOnetoPose({ gazeX = 0, gazeY = 0, headRot = 0, headTy = 0, holdMs = 0 } = {}) {
    if (!onetoWorld.mounted || prefersReducedMotion()) return;

    if (onetoWorld.headPivot) {
        onetoWorld.headPivot.style.transform = `rotate(${headRot.toFixed(2)}deg) translateY(${headTy.toFixed(2)}px)`;
    }
    for (const p of onetoWorld.pupils) {
        p.style.transform = `translate(${gazeX.toFixed(2)}px, ${gazeY.toFixed(2)}px)`;
    }

    clearTimeout(onetoWorld.gazeResetTimer);
    if (holdMs > 0) {
        onetoWorld.gazeResetTimer = setTimeout(() => {
            if (!onetoWorld.mounted || onetoWorld.walking || onetoWorld.isPeeking) return;
            if (onetoWorld.headPivot) onetoWorld.headPivot.style.transform = 'rotate(0deg) translateY(0px)';
            for (const p of onetoWorld.pupils) p.style.transform = 'translate(0px, 0px)';
        }, holdMs);
    }
}

function triggerOnetoBlink(doubleBlink = false) {
    const walker = onetoWorld.walker;
    if (!walker || onetoWorld.isOffscreen || prefersReducedMotion()) return;

    walker.classList.add('is-blinking');
    clearTimeout(onetoWorld.blinkOffTimer);
    onetoWorld.blinkOffTimer = setTimeout(() => {
        walker.classList.remove('is-blinking');
        if (doubleBlink) {
            onetoWorld.blinkOffTimer = setTimeout(() => {
                walker.classList.add('is-blinking');
                onetoWorld.blinkOffTimer = setTimeout(() => {
                    walker.classList.remove('is-blinking');
                }, 95);
            }, 140);
        }
    }, 105);
}

function triggerOnetoEarFlick(side = 'both') {
    if (!onetoWorld.mounted || onetoWorld.isOffscreen || prefersReducedMotion()) return;

    const opts = { duration: 460, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' };
    if ((side === 'left' || side === 'both') && onetoWorld.earLeft) {
        playSmoothAnim(onetoWorld.earLeft, [
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(-8.5deg)', offset: 0.36 },
            { transform: 'rotate(2.2deg)', offset: 0.72 },
            { transform: 'rotate(0deg)' }
        ], opts);
    }
    if ((side === 'right' || side === 'both') && onetoWorld.earRight) {
        playSmoothAnim(onetoWorld.earRight, [
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(8.5deg)', offset: 0.36 },
            { transform: 'rotate(-2.2deg)', offset: 0.72 },
            { transform: 'rotate(0deg)' }
        ], opts);
    }
}

function startOnetoOrganicLife() {
    if (prefersReducedMotion()) return;
    scheduleOnetoBlink();
    scheduleOnetoSpontaneousAction();
}

function scheduleOnetoBlink() {
    clearTimeout(onetoWorld.blinkTimer);
    if (!onetoWorld.mounted || prefersReducedMotion()) return;

    const delay = randRange(2400, 7200);
    onetoWorld.blinkTimer = setTimeout(() => {
        if (!onetoWorld.mounted) return;
        if (!onetoWorld.isOffscreen && !onetoWorld.isPeeking) {
            triggerOnetoBlink(Math.random() < 0.17);
        }
        scheduleOnetoBlink();
    }, delay);
}

function scheduleOnetoSpontaneousAction() {
    clearTimeout(onetoWorld.spontaneousTimer);
    if (!onetoWorld.mounted || prefersReducedMotion()) return;

    // Alterna momenti vivaci e momenti di calma naturale (mai un loop regolare)
    const delay = Math.random() < 0.32 ? randRange(2500, 4200) : randRange(4800, 9200);
    onetoWorld.spontaneousTimer = setTimeout(() => {
        if (!onetoWorld.mounted) return;

        if (onetoWorld.walking || onetoWorld.isPeeking || onetoWorld.startTimer || onetoWorld.isOffscreen || shellRuntime.isGliding) {
            scheduleOnetoSpontaneousAction();
            return;
        }

        const walker = onetoWorld.walker;
        if (!walker) return;

        const inHabitat = appState.activeTab === 'today' && Math.floor(onetoWorld.x) === 0;
        const pool = inHabitat
            ? ['still', 'still', 'ear-l', 'ear-r', 'ears-both', 'glance-sem', 'glance-up', 'look-around', 'head-tilt', 'posture', 'stroll', 'stroll']
            : ['still', 'still', 'still', 'ear-l', 'ear-r', 'glance-up', 'look-around', 'head-tilt', 'posture', 'stroll'];

        let picked = pool[Math.floor(Math.random() * pool.length)];
        if (picked === onetoWorld.lastSpontaneousKind && picked !== 'still') {
            picked = 'still';
        }
        onetoWorld.lastSpontaneousKind = picked;

        if (picked === 'ear-l') {
            triggerOnetoEarFlick('left');
        } else if (picked === 'ear-r') {
            triggerOnetoEarFlick('right');
        } else if (picked === 'ears-both') {
            triggerOnetoEarFlick('both');
        } else if (picked === 'glance-sem') {
            setOnetoPose({ gazeX: -1.9, gazeY: -0.5, headRot: -1.9, holdMs: Math.round(randRange(1400, 2200)) });
        } else if (picked === 'glance-up') {
            const gx = randRange(-1.4, 1.4);
            setOnetoPose({ gazeX: gx, gazeY: -1.35, headRot: gx * 0.9, holdMs: Math.round(randRange(1500, 2300)) });
        } else if (picked === 'look-around') {
            const dir = Math.random() < 0.5 ? -1 : 1;
            setOnetoPose({ gazeX: dir * 2.0, gazeY: -0.2, headRot: dir * 1.9, holdMs: 0 });
            clearTimeout(onetoWorld.lookTimer);
            onetoWorld.lookTimer = setTimeout(() => {
                onetoWorld.lookTimer = null;
                if (!onetoWorld.mounted || onetoWorld.walking || onetoWorld.isPeeking) return;
                setOnetoPose({ gazeX: -dir * 1.8, gazeY: -0.3, headRot: -dir * 1.6, holdMs: 950 });
            }, Math.round(randRange(520, 820)));
        } else if (picked === 'head-tilt') {
            const dir = Math.random() < 0.5 ? -1 : 1;
            setOnetoPose({ gazeX: dir * 0.8, gazeY: 0.2, headRot: dir * randRange(2.4, 3.8), holdMs: Math.round(randRange(1800, 2600)) });
        } else if (picked === 'posture') {
            walker.classList.add('posture-shift');
            setTimeout(() => walker.classList.remove('posture-shift'), Math.round(randRange(1800, 2600)));
        } else if (picked === 'stroll') {
            strollOnetoInCurrentTab();
        }

        scheduleOnetoSpontaneousAction();
    }, delay);
}

function strollOnetoInCurrentTab() {
    if (!onetoWorld.mounted || onetoWorld.isTravel || onetoWorld.isPeeking) return;
    const activeIdx = Math.max(0, TAB_ORDER.indexOf(appState.activeTab));
    const currentRoom = Math.floor(Math.max(0, Math.min(2.99, onetoWorld.x)));
    if (currentRoom !== activeIdx) return;

    const nextRatio = pickFreshSpotRatio(onetoWorld.spotRatioByTab[activeIdx] ?? 0.5, 0.24);
    onetoWorld.spotRatioByTab[activeIdx] = nextRatio;
    const targetX = getOnetoRestingWorldX(activeIdx);
    if (Math.abs(targetX - onetoWorld.x) < 0.025) return;

    if (prefersReducedMotion()) {
        onetoWorld.x = targetX;
        onetoWorld.targetX = targetX;
        syncOnetoScreenPosition();
        return;
    }

    stopOnetoWalkTimers();
    clearOnetoPeekState();
    onetoWorld.targetTab = activeIdx;
    onetoWorld.targetX = targetX;
    onetoWorld.dir = targetX >= onetoWorld.x ? 1 : -1;
    onetoWorld.isTravel = false;
    onetoWorld.visibleSpeed = randRange(ONETO_LOCAL_SPEED * 0.82, ONETO_LOCAL_SPEED * 1.18);
    applyOnetoStrideTempo(onetoWorld.visibleSpeed);
    onetoWorld.walking = true;
    onetoWorld.lastTs = performance.now();
    syncOnetoScreenPosition();
    ensureOnetoWalkDriver();
}

function getCategoryWheelMetrics() {
    const chW = habitatRuntime.chamberW || 390;
    const chH = habitatRuntime.chamberH || 560;
    const isShort = (chW / Math.max(1, chH)) > 1.15;
    const dialH = habitatRuntime.dialH || (isShort ? Math.max(76, chH * 0.48) : Math.max(132, Math.min(224, chH * 0.39)));
    const radius = isShort ? Math.max(52, dialH * 0.64) : Math.max(82, dialH * 0.64);
    const perspective = radius * 1.95;
    const stepDeg = isShort ? 48 : 40;
    const maxAngleDeg = isShort ? 72 : 76;
    const stepRad = (stepDeg * Math.PI) / 180;
    const slotSpan = Math.max(44, Math.min(76, radius * stepRad * 0.88));
    return { chW, chH, dialH, isShort, radius, perspective, stepDeg, maxAngleDeg, slotSpan };
}

function setWheelSpinning(active) {
    const next = Boolean(active);
    if (habitatRuntime.wheelSpinning === next) return;
    habitatRuntime.wheelSpinning = next;
    habitatRuntime.refs?.catWheelDial?.classList.toggle('is-spinning', next);
}

/**
 * Selettore cilindrico 3D verticale (asse orizzontale X):
 * - Categoria attiva: frontale a 0° (z = 0), massima nitidezza e pieno contrasto.
 * - Categorie sopra/sotto: ruotano realmente sulla superficie del cilindro di raggio R
 *   con prospettiva 3D (rotateX + translateZ), riducendo progressivamente dimensione, contrasto e opacità
 *   fino a scomparire naturalmente oltre l'orizzonte (±86°) all'interno della finestra delimitata.
 */
function renderCategoryWheelFrame() {
    const items = habitatRuntime.wheelItems;
    if (!items || items.length === 0) return;

    const { radius, perspective, stepDeg, maxAngleDeg } = getCategoryWheelMetrics();
    const pos = habitatRuntime.wheelPos;
    const activeIdx = appState.activeCategoryIndex;
    const pStr = perspective.toFixed(1);
    const rStr = radius.toFixed(1);
    const fadeStart = maxAngleDeg - 22;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const { el, metaEl } = item;
        const delta = i - pos;
        const angleDeg = -delta * stepDeg;
        const absAngle = Math.abs(angleDeg);

        if (absAngle >= maxAngleDeg) {
            if (!item.hidden) {
                el.style.opacity = '0';
                el.style.visibility = 'hidden';
                el.style.pointerEvents = 'none';
                item.hidden = true;
            }
            continue;
        }

        const rad = (angleDeg * Math.PI) / 180;
        const cosA = Math.max(0, Math.cos(rad));
        const absD = Math.abs(delta);

        // Attenuazione ottica cilindrica simmetrica: massima nitidezza a 0°, svanisce pulita prima dell'orizzonte
        const horizonFade = absAngle > fadeStart
            ? Math.max(0, (maxAngleDeg - absAngle) / 22)
            : 1;
        const opacity = Math.pow(cosA, 1.9) * (0.64 + 0.36 * Math.pow(cosA, 4)) * horizonFade;
        const metaOpacity = Math.max(0, 1 - absD * 2.2);
        const zLayer = 10 - Math.min(9, Math.round(absD * 3));

        if (item.hidden) {
            el.style.visibility = 'visible';
            item.hidden = false;
        }
        el.style.opacity = opacity.toFixed(3);
        if (item.zLayer !== zLayer) {
            el.style.zIndex = String(zLayer);
            item.zLayer = zLayer;
        }
        const canTap = opacity > 0.12;
        if (item.canTap !== canTap) {
            el.style.pointerEvents = canTap ? 'auto' : 'none';
            item.canTap = canTap;
        }
        el.style.transform = `translate3d(0, -50%, 0) perspective(${pStr}px) translateZ(-${rStr}px) rotateX(${angleDeg.toFixed(2)}deg) translateZ(${rStr}px)`;

        const isCentered = absD < 0.32;
        if (item.centered !== isCentered) {
            el.classList.toggle('is-centered', isCentered);
            item.centered = isCentered;
        }
        const isSelected = i === activeIdx;
        if (item.selected !== isSelected) {
            el.setAttribute('aria-selected', String(isSelected));
            item.selected = isSelected;
        }

        if (metaEl) {
            metaEl.style.opacity = metaOpacity.toFixed(3);
        }
    }
}

function stopWheelSpring() {
    if (habitatRuntime.wheelRafId) {
        cancelAnimationFrame(habitatRuntime.wheelRafId);
        habitatRuntime.wheelRafId = null;
    }
    habitatRuntime.wheelLastTs = 0;
}

function cancelWheelDragRaf() {
    if (habitatRuntime.wheelDragRafId) {
        cancelAnimationFrame(habitatRuntime.wheelDragRafId);
        habitatRuntime.wheelDragRafId = null;
    }
    habitatRuntime.pendingWheelRawPos = null;
}

function flushWheelDragFrame() {
    if (habitatRuntime.wheelDragRafId) {
        cancelAnimationFrame(habitatRuntime.wheelDragRafId);
        habitatRuntime.wheelDragRafId = null;
    }
    if (habitatRuntime.pendingWheelRawPos === null) return;
    const rawPos = habitatRuntime.pendingWheelRawPos;
    const liveSwitch = habitatRuntime.pendingWheelLiveSwitch;
    habitatRuntime.pendingWheelRawPos = null;
    applyLiveWheelPos(rawPos, liveSwitch);
}

function scheduleWheelDragFrame(rawPos, liveSwitch = true) {
    habitatRuntime.pendingWheelRawPos = rawPos;
    habitatRuntime.pendingWheelLiveSwitch = liveSwitch;
    if (habitatRuntime.wheelDragRafId) return;
    habitatRuntime.wheelDragRafId = requestAnimationFrame(() => {
        habitatRuntime.wheelDragRafId = null;
        if (habitatRuntime.pendingWheelRawPos === null) return;
        const pos = habitatRuntime.pendingWheelRawPos;
        const sw = habitatRuntime.pendingWheelLiveSwitch;
        habitatRuntime.pendingWheelRawPos = null;
        applyLiveWheelPos(pos, sw);
    });
}

function spinWheelTo(targetIndex, { immediate = false, initialVelocity = null } = {}) {
    const maxIdx = Math.max(0, appState.categories.length - 1);
    const clamped = Math.max(0, Math.min(maxIdx, targetIndex));
    habitatRuntime.wheelTarget = clamped;
    const initVel = initialVelocity !== null ? initialVelocity : habitatRuntime.wheelVel;

    if (
        immediate ||
        prefersReducedMotion() ||
        (!habitatRuntime.wheelRafId && Math.abs(clamped - habitatRuntime.wheelPos) < 0.002 && Math.abs(initVel) < 0.015)
    ) {
        stopWheelSpring();
        cancelWheelDragRaf();
        habitatRuntime.wheelPos = clamped;
        habitatRuntime.wheelVel = 0;
        renderCategoryWheelFrame();
        setWheelSpinning(false);
        return;
    }

    if (initialVelocity !== null) {
        habitatRuntime.wheelVel = initialVelocity;
    }

    setWheelSpinning(true);
    if (habitatRuntime.wheelRafId) return;
    habitatRuntime.wheelLastTs = 0;

    const step = (ts) => {
        if (!habitatRuntime.mounted || habitatRuntime.wheelDragActive) {
            habitatRuntime.wheelRafId = null;
            habitatRuntime.wheelLastTs = 0;
            return;
        }
        const dt = habitatRuntime.wheelLastTs
            ? Math.min(0.032, (ts - habitatRuntime.wheelLastTs) / 1000)
            : 0.016;
        habitatRuntime.wheelLastTs = ts;

        const diff = habitatRuntime.wheelTarget - habitatRuntime.wheelPos;
        const accel = diff * 205 - habitatRuntime.wheelVel * 26;
        habitatRuntime.wheelVel += accel * dt;
        habitatRuntime.wheelPos += habitatRuntime.wheelVel * dt;

        if (Math.abs(diff) < 0.002 && Math.abs(habitatRuntime.wheelVel) < 0.015) {
            habitatRuntime.wheelPos = habitatRuntime.wheelTarget;
            habitatRuntime.wheelVel = 0;
            habitatRuntime.wheelRafId = null;
            habitatRuntime.wheelLastTs = 0;
            renderCategoryWheelFrame();
            setWheelSpinning(false);
            return;
        }

        renderCategoryWheelFrame();
        habitatRuntime.wheelRafId = requestAnimationFrame(step);
    };

    habitatRuntime.wheelRafId = requestAnimationFrame(step);
}

function rubberBandWheelPos(rawPos, maxIdx) {
    if (rawPos < 0) return rawPos * 0.28;
    if (rawPos > maxIdx) return maxIdx + (rawPos - maxIdx) * 0.28;
    return rawPos;
}

function applyLiveWheelPos(rawPos, liveSwitch = true) {
    const maxIdx = Math.max(0, appState.categories.length - 1);
    stopWheelSpring();
    setWheelSpinning(true);
    habitatRuntime.wheelVel = 0;
    habitatRuntime.wheelPos = rubberBandWheelPos(rawPos, maxIdx);
    renderCategoryWheelFrame();

    if (!liveSwitch) return;

    // Anteprima reattiva live veloce (aggiorna solo semaforo e Oneto; la timeline si allinea al rilascio)
    const nearest = Math.max(0, Math.min(maxIdx, Math.round(habitatRuntime.wheelPos)));
    if (nearest !== appState.activeCategoryIndex) {
        const dir = nearest > appState.activeCategoryIndex ? 1 : -1;
        appState.activeCategoryIndex = nearest;
        playSound('tick');
        updateHabitatStage({ reaction: dir > 0 ? 'cat-down' : 'cat-up', syncWheel: false, fastDrag: true });
    }
}

function bindHabitatStaticEvents() {
    const refs = habitatRuntime.refs;

    refs.jumpTodayBtn?.addEventListener('click', () => {
        if (appState.selectedDate !== getTodayStr()) {
            flushHabitatNoteSave({ playAudio: false });
            habitatRuntime.splitflap?.blur();
            appState.selectedDate = getTodayStr();
            playSound('tick');
            updateHabitatStage({ slideAxis: 'x', slideDir: 1, reaction: 'day-right', animateNoteDay: true });
        }
    });

    // Interazione diretta sulla ruota invisibile categorie (click su sopra/sotto gira la ruota, click su centro apre lista)
    refs.catWheelDial?.addEventListener('click', (ev) => {
        if (habitatRuntime.suppressWheelClick) {
            habitatRuntime.suppressWheelClick = false;
            return;
        }
        const emptyBtn = ev.target.closest('[data-wheel-empty]');
        if (emptyBtn) {
            glideToTab('settings');
            return;
        }
        const itemBtn = ev.target.closest('[data-cat-idx]');
        if (!itemBtn) return;
        ev.stopPropagation();
        const idx = Number(itemBtn.dataset.catIdx);
        if (!Number.isFinite(idx)) return;
        if (idx === appState.activeCategoryIndex) {
            openHabitQuickPopover(itemBtn);
        } else {
            jumpToHabit(idx);
        }
    });

    // Drag con mouse direttamente sulla ruota invisibile (desktop)
    let mDragActive = false;
    let mStartY = 0;
    let mStartPos = 0;
    let mLastY = 0;
    let mLastTime = 0;
    let mVelY = 0;
    let mMoved = false;

    const onWheelMouseDown = (ev) => {
        if (ev.pointerType !== 'mouse' || ev.button !== 0 || appState.categories.length <= 1) return;
        mDragActive = true;
        mMoved = false;
        mStartY = ev.clientY;
        mLastY = ev.clientY;
        mLastTime = performance.now();
        mVelY = 0;
        mStartPos = habitatRuntime.wheelPos;
        habitatRuntime.wheelDragActive = true;
        stopWheelSpring();
    };

    const onWheelMouseMove = (ev) => {
        if (!mDragActive) return;
        const dy = ev.clientY - mStartY;
        if (!mMoved && Math.abs(dy) < 6) return;
        mMoved = true;
        const now = performance.now();
        const dt = Math.max(1, now - mLastTime);
        const instVel = (ev.clientY - mLastY) / dt;
        mVelY = mVelY * 0.42 + instVel * 0.58;
        mLastY = ev.clientY;
        mLastTime = now;
        const { slotSpan } = getCategoryWheelMetrics();
        scheduleWheelDragFrame(mStartPos - (dy / slotSpan), true);
    };

    const onWheelMouseUp = () => {
        if (!mDragActive) return;
        mDragActive = false;
        habitatRuntime.wheelDragActive = false;
        flushWheelDragFrame();
        if (mMoved) {
            habitatRuntime.suppressWheelClick = true;
            setTimeout(() => { habitatRuntime.suppressWheelClick = false; }, 60);
            const { slotSpan } = getCategoryWheelMetrics();
            const velIdxPerSec = -(mVelY * 1000) / slotSpan;
            const maxIdx = Math.max(0, appState.categories.length - 1);
            const projected = Math.round(habitatRuntime.wheelPos + Math.max(-2.1, Math.min(2.1, velIdxPerSec * 0.17)));
            const target = Math.max(0, Math.min(maxIdx, projected));
            if (target !== appState.activeCategoryIndex) {
                const dir = target > appState.activeCategoryIndex ? 1 : -1;
                appState.activeCategoryIndex = target;
                playSound('tick');
                updateHabitatStage({ reaction: dir > 0 ? 'cat-down' : 'cat-up', syncWheel: false });
            } else {
                updateHabitatStage({ syncWheel: false });
            }
            spinWheelTo(target, { initialVelocity: Math.max(-11, Math.min(11, velIdxPerSec)) });
        } else {
            spinWheelTo(appState.activeCategoryIndex);
        }
    };

    refs.catWheelDial?.addEventListener('pointerdown', onWheelMouseDown);
    window.addEventListener('pointermove', onWheelMouseMove);
    window.addEventListener('pointerup', onWheelMouseUp);
    window.addEventListener('pointercancel', onWheelMouseUp);
    habitatRuntime.cleanupListeners.push(() => {
        window.removeEventListener('pointermove', onWheelMouseMove);
        window.removeEventListener('pointerup', onWheelMouseUp);
        window.removeEventListener('pointercancel', onWheelMouseUp);
    });

    // Delegazione unica sulla timeline orizzontale
    refs.dayTrack?.addEventListener('click', (ev) => {
        const btn = ev.target.closest('[data-jump-day]');
        if (btn && !btn.disabled && btn.dataset.jumpDay) jumpToDay(btn.dataset.jumpDay);
    });

    // Tocco diretto sulle 3 lenti del Semaforo FISSO
    ['red', 'yellow', 'green'].forEach(color => {
        refs.lenses[color]?.btn?.addEventListener('click', () => {
            handleTowerLensClick(color);
        });
    });

    // Controlli permanenti per le categorie a tempo (sopra il semaforo: − / + di 5 in 5 + input diretto)
    const getActiveNumericCtx = () => {
        const cat = appState.categories[appState.activeCategoryIndex];
        if (!cat || cat.type !== 'numeric') return null;
        const entry = getEntry(appState.selectedDate, cat.id);
        const curr = entry && entry.value_num !== null && entry.value_num !== undefined ? Number(entry.value_num) : 0;
        return { cat, curr };
    };

    refs.timeMinus?.addEventListener('click', async () => {
        const ctx = getActiveNumericCtx();
        if (!ctx || ctx.curr <= 0) return;
        const rawNext = Number((ctx.curr - TIME_STEP).toFixed(2));
        const nextVal = rawNext <= 0 ? null : rawNext;
        await saveCellValue(appState.selectedDate, ctx.cat.id, { value_color: null, value_num: nextVal });
    });

    refs.timePlus?.addEventListener('click', async () => {
        const ctx = getActiveNumericCtx();
        if (!ctx) return;
        const nextVal = Number((ctx.curr + TIME_STEP).toFixed(2));
        await saveCellValue(appState.selectedDate, ctx.cat.id, { value_color: null, value_num: nextVal });
    });

    const timeInputEl = refs.timeInput;
    timeInputEl?.addEventListener('focus', () => {
        try { timeInputEl.select(); } catch (_) {}
    });
    timeInputEl?.addEventListener('input', () => {
        syncTimeInputWidth(timeInputEl);
    });
    timeInputEl?.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
            timeInputEl.blur();
        } else if (ev.key === 'Escape') {
            const ctx = getActiveNumericCtx();
            timeInputEl.value = ctx && ctx.curr > 0 ? String(ctx.curr) : '';
            syncTimeInputWidth(timeInputEl);
            timeInputEl.blur();
        }
    });
    timeInputEl?.addEventListener('change', async () => {
        const ctx = getActiveNumericCtx();
        if (!ctx) return;
        const raw = timeInputEl.value.trim().replace(',', '.');
        const parsed = raw === '' ? NaN : Number(raw);
        const nextVal = Number.isFinite(parsed) && parsed > 0 ? Number(parsed.toFixed(2)) : null;
        if ((nextVal ?? 0) === ctx.curr) {
            timeInputEl.value = ctx.curr > 0 ? String(ctx.curr) : '';
            syncTimeInputWidth(timeInputEl);
            return;
        }
        await saveCellValue(appState.selectedDate, ctx.cat.id, { value_color: null, value_num: nextVal });
    });

    // Scorciatoie tastiera desktop (Frecce + 1/2/3 semaforo + +/-/Backspace quantitative)
    const onKeyDown = (ev) => {
        if (appState.activeTab !== 'today' || !appState.authenticated) return;
        if (!modalBackdrop.classList.contains('hidden') || !popoverEl.classList.contains('hidden')) return;
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if (ev.key === 'ArrowDown') {
            ev.preventDefault();
            stepHabit(1);
        } else if (ev.key === 'ArrowUp') {
            ev.preventDefault();
            stepHabit(-1);
        } else if (ev.key === 'ArrowLeft') {
            ev.preventDefault();
            stepDay(-1);
        } else if (ev.key === 'ArrowRight') {
            ev.preventDefault();
            stepDay(1);
        } else if (ev.key === '1') {
            handleTowerLensClick('red');
        } else if (ev.key === '2') {
            handleTowerLensClick('yellow');
        } else if (ev.key === '3') {
            handleTowerLensClick('green');
        } else if (ev.key === '+' || ev.key === '=') {
            refs.timePlus?.click();
        } else if (ev.key === '-') {
            refs.timeMinus?.click();
        } else if (ev.key === 'Backspace' || ev.key === 'Delete') {
            const ctx = getActiveNumericCtx();
            if (ctx && ctx.curr > 0) {
                saveCellValue(appState.selectedDate, ctx.cat.id, { value_color: null, value_num: null });
            }
        }
    };
    window.addEventListener('keydown', onKeyDown);
    habitatRuntime.cleanupListeners.push(() => window.removeEventListener('keydown', onKeyDown));

    const onResize = () => {
        if (!habitatRuntime.mounted) return;
        syncHabitatMetrics();
        renderCategoryWheelFrame();
    };
    window.addEventListener('resize', onResize);
    habitatRuntime.cleanupListeners.push(() => window.removeEventListener('resize', onResize));

    if (typeof ResizeObserver === 'function' && refs.chamber) {
        const ro = new ResizeObserver(onResize);
        ro.observe(refs.chamber);
        habitatRuntime.cleanupListeners.push(() => ro.disconnect());
    }
}

/**
 * Gestione fisica dello scorrimento 2D:
 * - Touch su smartphone (X = giorno, Y = abitudine)
 * - Trackpad 2 dita su Mac/PC via evento wheel (deltaX = giorno, deltaY = abitudine)
 * Durante il trascinamento lo sfondo e i pannelli scorrono dal vivo, mentre il Semaforo resta fermo.
 */
function bindHabitat2DGestures(stageEl) {
    if (!stageEl) return;

    const isOverlayOpen = () =>
        !modalBackdrop.classList.contains('hidden') ||
        !popoverEl.classList.contains('hidden');

    const isInputTarget = (el) => Boolean(el?.closest?.('input, textarea, select'));

    // Applicazione transform asse X (giorni) in 1 singolo requestAnimationFrame
    const applyDragTransformsNow = (dx) => {
        const refs = habitatRuntime.refs;
        if (!refs) return;
        habitatRuntime.currentDragX = dx;
        const tx = dx === 0 ? '' : `translate3d(${dx.toFixed(1)}px, 0, 0)`;
        if (refs.dayTrack) refs.dayTrack.style.transform = tx;
    };

    const scheduleLiveDragX = (dx) => {
        habitatRuntime.pendingDragX = dx;
        if (habitatRuntime.dragRafId) return;
        habitatRuntime.dragRafId = requestAnimationFrame(() => {
            habitatRuntime.dragRafId = null;
            applyDragTransformsNow(habitatRuntime.pendingDragX);
        });
    };

    const clearLiveDragImmediate = () => {
        if (habitatRuntime.dragRafId) {
            cancelAnimationFrame(habitatRuntime.dragRafId);
            habitatRuntime.dragRafId = null;
        }
        habitatRuntime.pendingDragX = 0;
        habitatRuntime.pendingDragY = 0;
        applyDragTransformsNow(0);
    };

    // Ritorno elastico morbido per asse X se il gesto viene rilasciato sotto soglia
    const springBackDragX = () => {
        const dx = habitatRuntime.currentDragX;
        const refs = habitatRuntime.refs;
        clearLiveDragImmediate();
        if (!refs || prefersReducedMotion()) return;

        if (Math.abs(dx) > 1) {
            playSmoothAnim(
                refs.dayTrack,
                [{ transform: `translate3d(${dx}px,0,0)` }, { transform: 'translate3d(0,0,0)' }],
                { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
        }
    };

    // --- 1. TOUCH SWIPE (Smartphone: X = giorno, Y = rotazione continua ruota invisibile) ---
    let tStartX = 0;
    let tStartY = 0;
    let tStartTime = 0;
    let tLastY = 0;
    let tLastTime = 0;
    let tVelY = 0;
    let tWheelStartPos = 0;
    let tAxis = null;
    let tRawDx = 0;
    let tRawDy = 0;
    let tActive = false;
    let tDeadzone = 12;

    const onTouchStart = (ev) => {
        if (ev.touches.length !== 1 || isOverlayOpen() || isInputTarget(ev.target)) return;
        if (habitatRuntime.splitflap?.isFocused()) habitatRuntime.splitflap.blur();
        const touch = ev.touches[0];
        tStartX = touch.clientX;
        tStartY = touch.clientY;
        tLastY = touch.clientY;
        tStartTime = performance.now();
        tLastTime = tStartTime;
        tVelY = 0;
        tWheelStartPos = habitatRuntime.wheelPos;
        tAxis = null;
        tRawDx = 0;
        tRawDy = 0;
        const baseDim = Math.min(habitatRuntime.stageW, habitatRuntime.stageH) || 360;
        tDeadzone = ev.target?.closest?.('#semaphore-tower-anchor, #hab-time-bar')
            ? Math.max(12, baseDim * 0.045)
            : Math.max(8, baseDim * 0.03);
        tActive = true;
    };

    const onTouchMove = (ev) => {
        if (!tActive || ev.touches.length !== 1) return;
        const touch = ev.touches[0];
        tRawDx = touch.clientX - tStartX;
        tRawDy = touch.clientY - tStartY;

        if (!tAxis) {
            if (Math.hypot(tRawDx, tRawDy) < tDeadzone) return;
            tAxis = Math.abs(tRawDx) > Math.abs(tRawDy) * 1.12 ? 'x' : 'y';
            if (tAxis === 'y') {
                habitatRuntime.wheelDragActive = true;
                tWheelStartPos = habitatRuntime.wheelPos;
                stopWheelSpring();
                setWheelSpinning(true);
            }
        }

        ev.preventDefault();

        if (tAxis === 'x') {
            const atTodayBlocked = appState.selectedDate >= getTodayStr() && tRawDx < 0;
            const damp = atTodayBlocked ? 0.14 : 0.42;
            const maxX = Math.max(24, habitatRuntime.stageW * 0.115);
            const clamped = Math.max(-maxX, Math.min(maxX, tRawDx * damp));
            scheduleLiveDragX(clamped);
        } else {
            const now = performance.now();
            const dt = Math.max(1, now - tLastTime);
            const instVel = (touch.clientY - tLastY) / dt;
            tVelY = tVelY * 0.42 + instVel * 0.58;
            tLastY = touch.clientY;
            tLastTime = now;
            const { slotSpan } = getCategoryWheelMetrics();
            scheduleWheelDragFrame(tWheelStartPos - (tRawDy / slotSpan), true);
        }
    };

    const onTouchEnd = () => {
        if (!tActive) return;
        tActive = false;

        if (!tAxis) {
            clearLiveDragImmediate();
            return;
        }

        const dt = Math.max(1, performance.now() - tStartTime);

        if (tAxis === 'x') {
            let fired = false;
            const vel = Math.abs(tRawDx) / dt;
            const distThresh = Math.max(24, habitatRuntime.stageW * 0.095);
            const flickMin = Math.max(14, habitatRuntime.stageW * 0.05);
            if (Math.abs(tRawDx) >= distThresh || (vel > 0.34 && Math.abs(tRawDx) >= flickMin)) {
                const dir = tRawDx > 0 ? -1 : 1;
                if (!(dir > 0 && appState.selectedDate >= getTodayStr())) {
                    clearLiveDragImmediate();
                    stepDay(dir);
                    fired = true;
                }
            }
            if (!fired) springBackDragX();
        } else {
            habitatRuntime.wheelDragActive = false;
            flushWheelDragFrame();
            const { slotSpan } = getCategoryWheelMetrics();
            const maxIdx = Math.max(0, appState.categories.length - 1);
            const velIdxPerSec = -(tVelY * 1000) / slotSpan;
            const flickImpulse = Math.max(-2.1, Math.min(2.1, velIdxPerSec * 0.17));
            let target = Math.round(habitatRuntime.wheelPos + flickImpulse);
            // Se gesto veloce breve non ha ancora superato metà scatto ma ha buona velocità
            if (target === Math.round(tWheelStartPos) && Math.abs(tVelY) > 0.32 && Math.abs(tRawDy) >= 14) {
                target = Math.round(tWheelStartPos) + (tRawDy < 0 ? 1 : -1);
            }
            target = Math.max(0, Math.min(maxIdx, target));

            if (target !== appState.activeCategoryIndex) {
                const dir = target > appState.activeCategoryIndex ? 1 : -1;
                appState.activeCategoryIndex = target;
                playSound('tick');
                updateHabitatStage({ reaction: dir > 0 ? 'cat-down' : 'cat-up', syncWheel: false });
            } else {
                updateHabitatStage({ syncWheel: false });
            }
            spinWheelTo(target, { initialVelocity: Math.max(-11, Math.min(11, velIdxPerSec)) });
        }

        tAxis = null;
    };

    stageEl.addEventListener('touchstart', onTouchStart, { passive: true });
    stageEl.addEventListener('touchmove', onTouchMove, { passive: false });
    stageEl.addEventListener('touchend', onTouchEnd, { passive: true });
    stageEl.addEventListener('touchcancel', onTouchEnd, { passive: true });

    // --- 2. TRACKPAD 2 DITA / WHEEL (Mac & Desktop, rotazione ruota live + anti-inerzia) ---
    let wAxis = null;
    let wAccX = 0;
    let wAccY = 0;
    let wLocked = false;
    let wLastFireTime = 0;
    let wPrevMag = 0;
    let wResetTimer = null;

    const onWheel = (ev) => {
        if (isOverlayOpen() || isInputTarget(ev.target)) return;
        ev.preventDefault();

        clearTimeout(wResetTimer);
        wResetTimer = setTimeout(() => {
            const hadUnfiredX = !wLocked && Math.abs(habitatRuntime.currentDragX) > 1;
            const hadUnfiredY = !wLocked && Math.abs(wAccY) > 1;
            wAxis = null;
            wAccX = 0;
            wAccY = 0;
            wLocked = false;
            wPrevMag = 0;
            if (hadUnfiredX) springBackDragX();
            else clearLiveDragImmediate();
            if (hadUnfiredY) {
                cancelWheelDragRaf();
                spinWheelTo(appState.activeCategoryIndex);
            }
        }, 145);

        const absX = Math.abs(ev.deltaX);
        const absY = Math.abs(ev.deltaY);
        const mag = Math.max(absX, absY);
        if (mag < 1) return;

        if (wLocked) {
            const elapsed = performance.now() - wLastFireTime;
            if (elapsed > 260 && mag > wPrevMag * 1.65 + 6) {
                wLocked = false;
                wAxis = null;
                wAccX = 0;
                wAccY = 0;
            } else {
                wPrevMag = mag;
                return;
            }
        }
        wPrevMag = mag;

        if (!wAxis) {
            wAxis = absX > absY * 1.15 ? 'x' : 'y';
        }

        const threshold = Math.max(32, Math.min(54, (habitatRuntime.stageW || 380) * 0.11));
        if (wAxis === 'x') {
            wAccX += ev.deltaX;
            const atTodayBlocked = appState.selectedDate >= getTodayStr() && wAccX > 0;
            const damp = atTodayBlocked ? 0.14 : 0.42;
            const maxX = Math.max(20, habitatRuntime.stageW * 0.09);
            scheduleLiveDragX(Math.max(-maxX, Math.min(maxX, -wAccX * damp)));

            if (Math.abs(wAccX) >= threshold) {
                const dir = wAccX > 0 ? 1 : -1;
                wLocked = true;
                wLastFireTime = performance.now();
                wAccX = 0;
                if (dir > 0 && appState.selectedDate >= getTodayStr()) {
                    springBackDragX();
                } else {
                    clearLiveDragImmediate();
                    stepDay(dir);
                }
            }
        } else {
            wAccY += ev.deltaY;
            const previewDelta = Math.max(-0.45, Math.min(0.45, (wAccY / threshold) * 0.42));
            scheduleWheelDragFrame(appState.activeCategoryIndex + previewDelta, false);

            if (Math.abs(wAccY) >= threshold) {
                const dir = wAccY > 0 ? 1 : -1;
                wLocked = true;
                wLastFireTime = performance.now();
                wAccY = 0;
                cancelWheelDragRaf();
                const nextIdx = appState.activeCategoryIndex + dir;
                if (nextIdx < 0 || nextIdx >= appState.categories.length) {
                    spinWheelTo(appState.activeCategoryIndex);
                } else {
                    stepHabit(dir);
                }
            }
        }
    };

    stageEl.addEventListener('wheel', onWheel, { passive: false });

    habitatRuntime.cleanupListeners.push(() => {
        clearTimeout(wResetTimer);
        clearLiveDragImmediate();
        cancelWheelDragRaf();
        stopWheelSpring();
        setWheelSpinning(false);
        stageEl.removeEventListener('touchstart', onTouchStart);
        stageEl.removeEventListener('touchmove', onTouchMove);
        stageEl.removeEventListener('touchend', onTouchEnd);
        stageEl.removeEventListener('touchcancel', onTouchEnd);
        stageEl.removeEventListener('wheel', onWheel);
    });
}

function stepHabit(dir) {
    if (appState.categories.length <= 1) return;
    const nextIdx = appState.activeCategoryIndex + dir;
    if (nextIdx < 0 || nextIdx >= appState.categories.length) return;
    appState.activeCategoryIndex = nextIdx;
    playSound('tick');
    updateHabitatStage({ slideAxis: 'y', slideDir: dir, reaction: dir > 0 ? 'cat-down' : 'cat-up' });
}

function jumpToHabit(index) {
    if (index < 0 || index >= appState.categories.length) return;
    if (index === appState.activeCategoryIndex) return;
    const dir = index > appState.activeCategoryIndex ? 1 : -1;
    appState.activeCategoryIndex = index;
    playSound('tick');
    updateHabitatStage({ slideAxis: 'y', slideDir: dir, reaction: dir > 0 ? 'cat-down' : 'cat-up' });
}

function stepDay(dir) {
    const candidate = shiftDate(appState.selectedDate, dir);
    if (candidate > getTodayStr()) return;
    flushHabitatNoteSave({ playAudio: false });
    habitatRuntime.splitflap?.blur();
    appState.selectedDate = candidate;
    playSound('tick');
    updateHabitatStage({ slideAxis: 'x', slideDir: dir, reaction: dir < 0 ? 'day-left' : 'day-right', animateNoteDay: true });
}

function jumpToDay(targetIso) {
    if (targetIso > getTodayStr() || targetIso === appState.selectedDate) return;
    flushHabitatNoteSave({ playAudio: false });
    habitatRuntime.splitflap?.blur();
    const dir = targetIso > appState.selectedDate ? 1 : -1;
    appState.selectedDate = targetIso;
    playSound('tick');
    updateHabitatStage({ slideAxis: 'x', slideDir: dir, reaction: dir < 0 ? 'day-left' : 'day-right', animateNoteDay: true });
}

async function handleTowerLensClick(color) {
    const cat = appState.categories[appState.activeCategoryIndex];
    if (!cat || cat.type !== 'semaphore') return;

    const existing = getEntry(appState.selectedDate, cat.id);
    const nextColor = existing?.value_color === color ? null : color;
    await saveCellValue(appState.selectedDate, cat.id, { value_color: nextColor, value_num: null });
}

function animateSlideTransition(axis, dir) {
    const refs = habitatRuntime.refs;
    if (!refs || !dir || prefersReducedMotion()) return;

    const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
    if (axis === 'y') {
        const yFrom = dir > 0 ? '18%' : '-18%';
        if (refs.timeBar && !refs.timeBar.classList.contains('is-hidden')) {
            playSmoothAnim(refs.timeBar, [
                { opacity: 0.25, transform: `translate3d(0, ${yFrom}, 0)` },
                { opacity: 1,    transform: 'translate3d(0, 0, 0)' }
            ], { duration: 240, easing: ease });
        }
    } else if (axis === 'x') {
        const xFrom = dir > 0 ? '6%' : '-6%';
        playSmoothAnim(refs.dayTrack, [
            { opacity: 0.65, transform: `translate3d(${xFrom}, 0, 0)` },
            { opacity: 1,    transform: 'translate3d(0, 0, 0)' }
        ], { duration: 280, easing: ease });
    }
}

/**
 * Aggiorna chirurgicamente tutti gli elementi dinamici dell'habitat
 * lasciando il Semaforo completamente immobile e preservando lo stato fisico di Oneto.
 */
function updateHabitatStage({ slideAxis = null, slideDir = 0, reaction = null, animateNoteDay = false, syncWheel = true, fastDrag = false } = {}) {
    const refs = habitatRuntime.refs;
    if (!habitatRuntime.mounted || !refs) return;

    const dateStr = appState.selectedDate;
    const cats = appState.categories;
    const activeCat = cats[appState.activeCategoryIndex] || null;

    if (!fastDrag) {
        const todayStr = getTodayStr();
        const isToday = dateStr === todayStr;

        // 1. INTESTAZIONE MENSILE + TIMELINE ORIZZONTALE (AGGIORNAMENTO DIFFERENZIALE IN-PLACE)
        const monthStr = formatMonthYear(dateStr);
        if (refs.monthLabel && monthStr !== habitatRuntime.lastMonthLabel) {
            habitatRuntime.lastMonthLabel = monthStr;
            refs.monthLabel.textContent = monthStr;
        }

        if (refs.daySlots && refs.daySlots.length === 7) {
            const dateChanged =
                dateStr !== habitatRuntime.lastTimelineDate ||
                todayStr !== habitatRuntime.lastTimelineToday ||
                habitatRuntime.lastTimelineIsos.length !== 7;

            if (dateChanged) {
                habitatRuntime.lastTimelineDate = dateStr;
                habitatRuntime.lastTimelineToday = todayStr;
                habitatRuntime.lastTimelineIsos = new Array(7);
            }

            for (let i = 0; i < 7; i++) {
                const iso = dateChanged ? shiftDate(dateStr, i - 3) : habitatRuntime.lastTimelineIsos[i];
                if (dateChanged) habitatRuntime.lastTimelineIsos[i] = iso;
                const slot = refs.daySlots[i];
                const isFuture = iso > todayStr;

                if (dateChanged) {
                    const isActive = iso === dateStr;
                    slot.btn.dataset.jumpDay = iso;
                    slot.btn.disabled = isFuture;
                    slot.btn.classList.toggle('is-active', isActive);
                    slot.btn.classList.toggle('is-future', isFuture);
                    slot.wk.textContent = formatWeekdayInitial(iso);
                    slot.num.textContent = formatDayNumberOnly(iso);
                }

                let dotClass = '';
                if (!isFuture) {
                    if (activeCat) {
                        const activeDayEntry = getEntry(iso, activeCat.id);
                        if (activeCat.type === 'semaphore' && activeDayEntry?.value_color) {
                            dotClass = activeDayEntry.value_color;
                        } else if (activeCat.type === 'numeric' && isEntryFilled(activeCat, activeDayEntry)) {
                            dotClass = getNumericSemaphoreColor(activeCat, activeDayEntry.value_num) || '';
                        }
                    }
                    if (!dotClass) {
                        for (let k = 0; k < cats.length; k++) {
                            if (isEntryFilled(cats[k], getEntry(iso, cats[k].id))) {
                                dotClass = 'other';
                                break;
                            }
                        }
                    }
                }

                const nextDotCls = dotClass ? `day-slot-dot ${dotClass}` : 'day-slot-dot';
                if (slot.dot.className !== nextDotCls) {
                    slot.dot.className = nextDotCls;
                }
            }
        }

        refs.jumpTodayBtn?.classList.toggle('hidden', isToday);

        // 2. CARTELLONE SPLIT-FLAP "PENSIERO DEL GIORNO"
        const noteText = habitatRuntime.pendingNoteDate === dateStr
            ? habitatRuntime.pendingNoteText
            : (getNote(dateStr)?.note || '');
        if (habitatRuntime.splitflap && (animateNoteDay || habitatRuntime.lastNoteDateRendered !== dateStr || !habitatRuntime.splitflap.isFocused())) {
            const shouldAnimate = animateNoteDay && habitatRuntime.lastNoteDateRendered !== null && habitatRuntime.lastNoteDateRendered !== dateStr;
            habitatRuntime.lastNoteDateRendered = dateStr;
            habitatRuntime.splitflap.setValue(noteText, { animateDay: shouldAnimate });
        }
    }

    if (!activeCat) {
        if (refs.catWheelDial && habitatRuntime.wheelListSig !== '__empty__') {
            habitatRuntime.wheelListSig = '__empty__';
            habitatRuntime.wheelItems = [];
            refs.catWheelDial.innerHTML = `
                <button type="button" class="cat-wheel-item is-centered" data-wheel-empty="1" style="transform:translate3d(0,-50%,0)">
                    <span class="cat-wheel-title">Nessuna categoria</span>
                    <span class="cat-wheel-meta">Tocca per aggiungere</span>
                </button>
            `;
        }
        refs.timeBar?.classList.add('is-hidden');
        return;
    }

    const activeEntry = getEntry(dateStr, activeCat.id);

    // 3. SELETTORE CILINDRICO 3D CATEGORIE SULLA DESTRA (DOM COSTRUITO SOLO SE CAMBIA LA LISTA)
    const listSig = cats.map(c => `${c.id}|${c.name}|${c.frequency}`).join(';;');
    const rebuiltWheel = listSig !== habitatRuntime.wheelListSig;
    if (rebuiltWheel && refs.catWheelDial) {
        habitatRuntime.wheelListSig = listSig;
        refs.catWheelDial.innerHTML = cats.map((c, idx) => {
            const nameLen = (c.name || '').trim().length;
            const lenCls = nameLen > 22 ? ' is-xlong' : (nameLen > 13 ? ' is-long' : '');
            return `
            <button type="button" class="cat-wheel-item" data-cat-idx="${idx}" role="option" aria-selected="false">
                <span class="cat-wheel-title${lenCls}">${escapeHtml(c.name)}</span>
                <span class="cat-wheel-meta">
                    ${cats.length > 1 ? `<span class="cat-code">${idx + 1}/${cats.length}</span><span>·</span>` : ''}
                    <span>${c.frequency === 'daily' ? 'Quotidiana' : 'Flessibile'}</span>
                </span>
            </button>
        `;
        }).join('');
        habitatRuntime.wheelItems = Array.from(refs.catWheelDial.querySelectorAll('.cat-wheel-item')).map(el => ({
            el,
            metaEl: el.querySelector('.cat-wheel-meta'),
            hidden: false,
            canTap: null,
            centered: null,
            selected: null,
            zLayer: null
        }));
    }

    if (syncWheel) {
        spinWheelTo(appState.activeCategoryIndex, { immediate: rebuiltWheel });
    } else if (!fastDrag) {
        renderCategoryWheelFrame();
    }

    // 4. SEMAFORO 3D SEMPRE VISIBILE (MANUALE PER SEMAFORO, AUTOMATICO A TARGET PER CATEGORIE A TEMPO)
    const isNumeric = activeCat.type === 'numeric';
    const numVal = isNumeric && activeEntry && activeEntry.value_num !== null && activeEntry.value_num !== undefined && Number(activeEntry.value_num) > 0
        ? Number(activeEntry.value_num)
        : 0;

    const activeSemColor = isNumeric
        ? getNumericSemaphoreColor(activeCat, numVal)
        : (activeEntry?.value_color || null);

    refs.chassis?.classList.toggle('is-auto', isNumeric);

    ['red', 'yellow', 'green'].forEach(color => {
        const slot = refs.lenses[color];
        if (!slot) return;
        const isActive = activeSemColor === color;
        slot.btn?.classList.toggle('active', isActive);
        slot.btn?.setAttribute('aria-pressed', String(isActive));
        slot.btn?.setAttribute('aria-disabled', String(isNumeric));
        slot.unit?.classList.toggle('is-lit', isActive);
        slot.wash?.classList.toggle('is-on', isActive);
    });

    // Barra tempo sopra il semaforo (visibile solo per categorie a tempo)
    refs.timeBar?.classList.toggle('is-hidden', !isNumeric);
    if (isNumeric) {
        if (refs.timeInput && document.activeElement !== refs.timeInput) {
            refs.timeInput.value = numVal > 0 ? String(numVal) : '';
            refs.timeInput.setAttribute('aria-label', `${activeCat.name} (${activeCat.unit || 'min'})`);
            syncTimeInputWidth(refs.timeInput);
        }
        if (refs.timeUnit) {
            refs.timeUnit.textContent = activeCat.unit || 'min';
        }
        if (refs.timeMinus) {
            refs.timeMinus.disabled = numVal <= 0;
        }
    } else if (refs.timeInput && document.activeElement === refs.timeInput) {
        refs.timeInput.blur();
    }

    // 5. TRANSIZIONI FLUIDE WAAPI (ZERO FORCED REFLOW, SEMAFORO FISSO)
    if (slideAxis && slideDir !== 0) {
        animateSlideTransition(slideAxis, slideDir);
    }

    // 6. REAZIONI DISCRETE E NON GIUDICANTI DI ONETO (SGUARDO & ORIENTAMENTO TESTA)
    if (reaction) {
        if (reaction === 'signal') {
            setOnetoPose({ gazeX: -2.2, gazeY: -0.6, headRot: -2.4, holdMs: 1150 });
            triggerOnetoEarFlick('left');
        } else if (reaction === 'cleared') {
            setOnetoPose({ gazeX: -1.4, gazeY: 0, headRot: -1.2, holdMs: 700 });
        } else if (reaction === 'cat-down') {
            setOnetoPose({ gazeX: 0, gazeY: 1.5, headRot: 2.0, holdMs: 680 });
        } else if (reaction === 'cat-up') {
            setOnetoPose({ gazeX: 0, gazeY: -1.5, headRot: -2.0, holdMs: 680 });
        } else if (reaction === 'day-left') {
            setOnetoPose({ gazeX: -2.2, gazeY: 0, headRot: -1.2, holdMs: 620 });
        } else if (reaction === 'day-right') {
            setOnetoPose({ gazeX: 2.2, gazeY: 0, headRot: 1.2, holdMs: 620 });
        }
        scheduleOnetoSpontaneousAction();
    }
}

function openHabitQuickPopover(anchorEl) {
    const dateStr = appState.selectedDate;

    popoverEl.innerHTML = `
        <div class="popover-title">Categorie · ${escapeHtml(formatReadableDate(dateStr))}</div>
        <div class="popover-date">Seleziona per passare subito</div>
        <div class="cat-index-list">
            ${appState.categories.map((c, idx) => {
                const e = getEntry(dateStr, c.id);
                let badge = '—';
                if (c.type === 'semaphore' && e?.value_color) {
                    badge = `<span class="table-dot ${e.value_color}" style="width:11px;height:11px"></span>`;
                } else if (c.type === 'numeric' && isEntryFilled(c, e)) {
                    const col = getNumericSemaphoreColor(c, e.value_num);
                    badge = `<span style="display:inline-flex;align-items:center;gap:6px"><span class="table-dot ${col}" style="width:10px;height:10px"></span><span>${e.value_num} ${escapeHtml(c.unit)}</span></span>`;
                }
                return `
                    <button class="cat-index-item ${idx === appState.activeCategoryIndex ? 'active' : ''}" data-pick-idx="${idx}">
                        <span class="cat-index-left">
                            <span class="cat-index-name">${escapeHtml(c.name)}</span>
                        </span>
                        <span class="cat-index-val">${badge}</span>
                    </button>
                `;
            }).join('')}
        </div>
    `;

    popoverBackdrop.classList.remove('hidden');
    popoverEl.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const popRect = popoverEl.getBoundingClientRect();
    const edgeX = Math.max(8, window.innerWidth * 0.03);
    const edgeY = Math.max(10, window.innerHeight * 0.02);
    const gap = Math.max(6, window.innerHeight * 0.01);
    const left = Math.max(edgeX, Math.min(window.innerWidth - popRect.width - edgeX, rect.left));
    let top = rect.bottom + gap;
    if (top + popRect.height > window.innerHeight - edgeY) {
        top = Math.max(edgeY, rect.top - popRect.height - gap);
    }
    popoverEl.style.left = `${(left / Math.max(1, window.innerWidth) * 100).toFixed(2)}%`;
    popoverEl.style.top = `${(top / Math.max(1, window.innerHeight) * 100).toFixed(2)}%`;

    popoverEl.querySelectorAll('[data-pick-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.pickIdx);
            closePopover();
            jumpToHabit(idx);
        });
    });
}

function openDailyNoteModal() {
    const dateStr = appState.selectedDate;
    const currentNote = getNote(dateStr)?.note || '';

    modalBox.innerHTML = `
        <div class="modal-header">
            <h3>Nota serale · ${escapeHtml(formatReadableDate(dateStr))}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <div class="field" style="margin-bottom:8px">
            <label for="daily-note-modal-input">Appunto veloce del giorno (salvataggio automatico)</label>
            <textarea id="daily-note-modal-input" class="note-textarea"
                      placeholder="Un pensiero veloce su questa giornata…">${escapeHtml(currentNote)}</textarea>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
            <span id="note-save-status" style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted)">
                ${currentNote ? 'Salvata' : 'Pronta'}
            </span>
            <button id="note-done-btn" class="btn btn-primary btn-sm">Chiudi</button>
        </div>
    `;

    let noteTimer = null;
    const textarea = document.getElementById('daily-note-modal-input');
    const statusEl = document.getElementById('note-save-status');

    const flushSave = async () => {
        clearTimeout(noteTimer);
        noteTimer = null;
        try {
            const saved = await upsertNote(appState.user.id, dateStr, textarea.value, false);
            appState.notes = appState.notes.filter(n => n.entry_date !== dateStr);
            if (saved) {
                appState.notes.unshift(saved);
                appState.notesMap.set(dateStr, saved);
            } else {
                appState.notesMap.delete(dateStr);
            }
            if (statusEl) statusEl.textContent = 'Salvata';
            shellRuntime.dirty.history = true;
            if (appState.activeTab === 'today') updateHabitatStage({});
        } catch (_) {
            if (statusEl) statusEl.textContent = 'Errore salvataggio';
            showToast('Impossibile salvare la nota.');
        }
    };

    openModal(() => {
        if (noteTimer) flushSave();
    });

    textarea?.addEventListener('input', () => {
        if (statusEl) statusEl.textContent = 'Salvataggio…';
        clearTimeout(noteTimer);
        noteTimer = setTimeout(flushSave, 480);
    });

    document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
    document.getElementById('note-done-btn')?.addEventListener('click', closeModal);
    textarea?.focus();
}

async function saveCellValue(entryDate, categoryId, { value_color, value_num }) {
    const isEmpty = value_color === null && (value_num === null || value_num === undefined);
    const entryKey = `${entryDate}::${categoryId}`;
    const prevEntries = appState.entries;
    const prevEntry = appState.entriesMap.get(entryKey) || null;

    const nextEntries = prevEntries.filter(e => !(e.entry_date === entryDate && e.category_id === categoryId));
    if (!isEmpty) {
        const nextEntry = {
            entry_date: entryDate,
            category_id: categoryId,
            value_color,
            value_num,
            is_demo: false
        };
        nextEntries.unshift(nextEntry);
        appState.entriesMap.set(entryKey, nextEntry);
    } else {
        appState.entriesMap.delete(entryKey);
    }
    appState.entries = nextEntries;

    const reaction = isEmpty ? 'cleared' : 'signal';
    playSound(isEmpty ? 'clear' : 'tap');

    if (appState.activeTab === 'today' && habitatRuntime.mounted) {
        shellRuntime.dirty.history = true;
        updateHabitatStage({ reaction });
        scheduleIdlePaneWarmup();
    } else {
        renderCurrentView();
    }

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
        if (prevEntry) appState.entriesMap.set(entryKey, prevEntry);
        else appState.entriesMap.delete(entryKey);
        if (appState.activeTab === 'today' && habitatRuntime.mounted) {
            shellRuntime.dirty.history = true;
            updateHabitatStage({});
            scheduleIdlePaneWarmup();
        } else {
            renderCurrentView();
        }
        showToast('Errore di sincronizzazione con Supabase.');
    }
}

// ============================================================================
// VISTA 2: STORICO (GRIGLIA UNIFICATA DI PALLINI SENZA LINEE · 7G & MESE)
// Abitudini = Righe | Giorni cliccabili = Colonne -> apertura diretta in Habitat
// ============================================================================
const historyRuntime = {
    scrollRafId: null,
    resizeObserver: null
};

function teardownHistoryRuntime() {
    if (historyRuntime.scrollRafId) {
        cancelAnimationFrame(historyRuntime.scrollRafId);
        historyRuntime.scrollRafId = null;
    }
    if (historyRuntime.resizeObserver) {
        try { historyRuntime.resizeObserver.disconnect(); } catch (_) {}
        historyRuntime.resizeObserver = null;
    }
}

function getCellSemaphoreColor(cat, entry) {
    if (!entry) return null;
    if (cat.type === 'semaphore') return entry.value_color || null;
    if (isEntryFilled(cat, entry)) return getNumericSemaphoreColor(cat, entry.value_num) || null;
    return null;
}

function syncHistorySelectedDayUI(container) {
    if (!container) return;
    const sel = appState.selectedDate;
    container.querySelectorAll('[data-open-day]').forEach(btn => {
        btn.classList.toggle('is-selected', btn.dataset.openDay === sel);
    });
}

function openDayInHabitat(iso) {
    if (!iso || iso > getTodayStr()) return;
    flushHabitatNoteSave({ playAudio: false });
    habitatRuntime.splitflap?.blur();
    appState.selectedDate = iso;
    playSound('tick');
    glideToTab('today');
}

function buildHistoryDayItems(isMonth, last7Days, monthDays) {
    const todayStr = getTodayStr();
    const selDate = appState.selectedDate;
    const notesMap = appState.notesMap;

    if (isMonth) {
        return monthDays.map(d => ({
            iso: d.iso,
            day: d.day,
            month: appState.historyMonth,
            wk: IT_WEEKDAYS_NARROW[d.weekday],
            isMonday: d.isMonday,
            isToday: d.isToday,
            isFuture: d.isFuture,
            isSelected: d.iso === selDate,
            hasNote: Boolean(notesMap.get(d.iso)?.note?.trim())
        }));
    }

    return last7Days.map(iso => {
        const dt = parseLocalDate(iso);
        return {
            iso,
            day: dt.getDate(),
            month: dt.getMonth(),
            wk: IT_WEEKDAYS_NARROW[dt.getDay()],
            isMonday: false,
            isToday: iso === todayStr,
            isFuture: iso > todayStr,
            isSelected: iso === selDate,
            hasNote: Boolean(notesMap.get(iso)?.note?.trim())
        };
    });
}

function renderHistoryMatrixMarkup({ isMonth, dayItems, entriesMap }) {
    const cats = appState.categories;

    if (cats.length === 0) {
        return `<div class="empty-state">Aggiungi un'abitudine dalle Impostazioni per iniziare lo storico.</div>`;
    }

    return `
        <div class="hist-matrix ${isMonth ? 'is-month' : 'is-7d'}" role="region" aria-label="${isMonth ? 'Storico mensile' : 'Ultimi 7 giorni'}">
            <div class="hist-names-col">
                <div class="hist-corner-spacer" aria-hidden="true"></div>
                ${cats.map(c => `
                    <div class="hist-habit-name" title="${escapeHtml(c.name)}">${escapeHtml(c.name)}</div>
                `).join('')}
            </div>

            <div class="hist-days-scroll" id="hist-days-scroll">
                <div class="hist-days-inner">
                    <div class="hist-days-head">
                        ${dayItems.map(d => {
                            const cls = [
                                'hist-day-btn',
                                d.isToday ? 'is-today' : '',
                                d.isFuture ? 'is-future' : '',
                                d.isSelected ? 'is-selected' : '',
                                d.hasNote ? 'has-note' : '',
                                isMonth && d.isMonday ? 'is-wk-start' : ''
                            ].filter(Boolean).join(' ');
                            return `
                                <button type="button"
                                        class="${cls}"
                                        data-open-day="${d.iso}"
                                        ${d.isFuture ? 'disabled' : ''}
                                        title="Apri ${d.day} ${IT_MONTHS_SHORT[d.month]} nell'Habitat"
                                        aria-label="Apri ${d.day} ${IT_MONTHS_SHORT[d.month]} nell'Habitat">
                                    <span class="hist-day-wk">${d.wk}</span>
                                    <span class="hist-day-num">${d.day}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>

                    ${cats.map(c => `
                        <div class="hist-dot-row" aria-label="${escapeHtml(c.name)}">
                            ${dayItems.map(d => {
                                const e = d.isFuture ? null : entriesMap.get(`${d.iso}::${c.id}`);
                                const col = d.isFuture ? null : getCellSemaphoreColor(c, e);
                                const stateCls = d.isFuture ? 'is-future' : (col || 'empty');
                                return `
                                    <span class="hist-dot-slot ${isMonth && d.isMonday ? 'is-wk-start' : ''}">
                                        <span class="hist-dot ${stateCls}" aria-hidden="true"></span>
                                    </span>
                                `;
                            }).join('')}
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
        ${isMonth ? `
            <div class="hist-scroll-rail is-hidden" id="hist-scroll-rail" aria-hidden="true">
                <span class="hist-scroll-thumb" id="hist-scroll-thumb"></span>
            </div>
        ` : ''}
    `;
}

function renderHistoryView(container) {
    teardownHistoryRuntime();

    const entriesMap = appState.entriesMap;
    const isMonth = appState.historyView === 'month';
    const todayStr = getTodayStr();
    const last7Days = getDateSeriesEndingAt(todayStr, 7);
    const monthDays = isMonth ? getMonthDaysList(appState.historyYear, appState.historyMonth) : [];
    const isCurrMonth = isMonth && isCurrentHistoryMonth(appState.historyYear, appState.historyMonth);
    const dayItems = buildHistoryDayItems(isMonth, last7Days, monthDays);

    // Serie date per il grafico a tempo coerente con la vista attiva (7g oppure mese selezionato)
    const chartSeries = isMonth
        ? monthDays.filter(d => !d.isFuture).map(d => d.iso)
        : last7Days;

    const quantCats = appState.categories.filter(c => c.type === 'numeric');
    const selectedQuant = quantCats.find(c => c.id === appState.chartCategoryId) || quantCats[0] || null;
    if (selectedQuant) appState.chartCategoryId = selectedQuant.id;

    container.innerHTML = `
        <div class="subview-header">
            <div class="subview-title-group">
                <span class="subview-kicker">Archivio</span>
                <h2 class="subview-title">Storico</h2>
            </div>
            <div class="segmented" role="tablist" aria-label="Vista storico">
                <button class="seg-btn ${!isMonth ? 'active' : ''}" data-hist-view="7d" role="tab" aria-selected="${!isMonth}">7g</button>
                <button class="seg-btn ${isMonth ? 'active' : ''}" data-hist-view="month" role="tab" aria-selected="${isMonth}">Mese</button>
            </div>
        </div>

        <!-- SEZIONE 1: GRIGLIA DI PALLINI SENZA LINEE DIRETTAMENTE SULLA PARETE -->
        <section class="hist-section" aria-label="Recap abitudini">
            ${isMonth ? `
                <div class="hist-month-nav" id="hist-month-nav">
                    <button type="button" class="hist-month-arrow" id="hist-prev-month" aria-label="Mese precedente">‹</button>
                    <div class="hist-month-center">
                        <span class="hist-month-title">${IT_MONTHS_UPPER[appState.historyMonth]} ${appState.historyYear}</span>
                        ${!isCurrMonth ? `<button type="button" class="hist-month-today" id="hist-today-month">Oggi</button>` : ''}
                    </div>
                    <button type="button" class="hist-month-arrow" id="hist-next-month" aria-label="Mese successivo" ${isCurrMonth ? 'disabled' : ''}>›</button>
                </div>
            ` : ''}

            ${renderHistoryMatrixMarkup({ isMonth, dayItems, entriesMap })}
        </section>

        ${quantCats.length > 0 ? `
            <!-- SEZIONE 2: ANDAMENTO CATEGORIE A TEMPO (INTEGRATO SULLA PARETE) -->
            <section class="chart-section" aria-label="Andamento categorie a tempo">
                <span class="hist-section-kicker">Andamento tempo</span>
                <div class="chart-controls">
                    <select id="chart-cat-select" class="select chart-select">
                        ${quantCats.map(c => `<option value="${escapeHtml(c.id)}" ${c.id === selectedQuant?.id ? 'selected' : ''}>${escapeHtml(c.name)}${c.unit ? ` (${escapeHtml(c.unit)})` : ''}</option>`).join('')}
                    </select>
                    <div class="segmented">
                        <button class="seg-btn ${appState.chartType === 'line' ? 'active' : ''}" data-chart-type="line">Linea</button>
                        <button class="seg-btn ${appState.chartType === 'bar' ? 'active' : ''}" data-chart-type="bar">Barre</button>
                    </div>
                </div>
                <div id="quant-chart-mount"></div>
            </section>
        ` : ''}
    `;

    if (quantCats.length > 0) {
        const chartMount = document.getElementById('quant-chart-mount');
        renderQuantitativeChart(chartMount, {
            category: selectedQuant,
            dateSeries: chartSeries.length > 0 ? chartSeries : last7Days,
            entriesMap,
            chartType: appState.chartType
        });
    }

    bindHistoryEvents(isMonth);
}

function bindHistoryEvents(isMonth) {
    document.querySelectorAll('#pane-history [data-hist-view]').forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.histView;
            if (view === appState.historyView) return;
            appState.historyView = view;
            playSound('tick');
            renderCurrentView();
        });
    });

    document.getElementById('hist-prev-month')?.addEventListener('click', () => {
        if (stepHistoryMonth(-1)) {
            playSound('tick');
            renderCurrentView();
        }
    });

    document.getElementById('hist-next-month')?.addEventListener('click', () => {
        if (stepHistoryMonth(1)) {
            playSound('tick');
            renderCurrentView();
        }
    });

    document.getElementById('hist-today-month')?.addEventListener('click', () => {
        const now = new Date();
        appState.historyYear = now.getFullYear();
        appState.historyMonth = now.getMonth();
        appState.historyScrollKey = null;
        appState.historyScrollLeft = null;
        playSound('tick');
        renderCurrentView();
    });

    // Swipe orizzontale rapido sulla barra mese per scorrere tra i mesi
    const monthNav = document.getElementById('hist-month-nav');
    if (monthNav) {
        let sx = 0;
        let sy = 0;
        monthNav.addEventListener('touchstart', (ev) => {
            if (ev.touches.length !== 1) return;
            sx = ev.touches[0].clientX;
            sy = ev.touches[0].clientY;
        }, { passive: true });
        monthNav.addEventListener('touchend', (ev) => {
            if (ev.changedTouches.length !== 1) return;
            const dx = ev.changedTouches[0].clientX - sx;
            const dy = ev.changedTouches[0].clientY - sy;
            if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.35) {
                const delta = dx > 0 ? -1 : 1;
                if (stepHistoryMonth(delta)) {
                    playSound('tick');
                    renderCurrentView();
                }
            }
        }, { passive: true });
    }

    // Click sul giorno (7g o Mese) -> passa direttamente all'Habitat su quel giorno
    document.querySelectorAll('#pane-history [data-open-day]').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;
            openDayInHabitat(btn.dataset.openDay);
        });
    });

    // Posizionamento intelligente + barra posizione sottilissima per lo scorrimento mensile
    if (isMonth) {
        const scrollEl = document.getElementById('hist-days-scroll');
        const railEl = document.getElementById('hist-scroll-rail');
        const thumbEl = document.getElementById('hist-scroll-thumb');

        if (scrollEl) {
            const ymKey = `${appState.historyYear}-${appState.historyMonth}`;

            const updateScrollRail = () => {
                if (!railEl || !thumbEl) return;
                const sw = scrollEl.scrollWidth;
                const cw = scrollEl.clientWidth;
                const maxScroll = sw - cw;
                if (maxScroll <= 2 || sw <= 0) {
                    railEl.classList.add('is-hidden');
                    return;
                }
                railEl.classList.remove('is-hidden');
                const railW = railEl.clientWidth || cw;
                const thumbW = Math.max(24, (cw / sw) * railW);
                const ratio = Math.max(0, Math.min(1, scrollEl.scrollLeft / maxScroll));
                const travel = Math.max(0, railW - thumbW);
                thumbEl.style.width = `${thumbW.toFixed(1)}px`;
                thumbEl.style.transform = `translate3d(${(ratio * travel).toFixed(1)}px, 0, 0)`;
            };

            const positionInitialScroll = () => {
                const maxScroll = Math.max(0, scrollEl.scrollWidth - scrollEl.clientWidth);
                if (maxScroll <= 2) {
                    updateScrollRail();
                    return;
                }
                if (appState.historyScrollKey === ymKey && appState.historyScrollLeft !== null) {
                    scrollEl.scrollLeft = Math.max(0, Math.min(maxScroll, appState.historyScrollLeft));
                } else if (isCurrentHistoryMonth(appState.historyYear, appState.historyMonth)) {
                    const todayBtn = scrollEl.querySelector('.hist-day-btn.is-today');
                    if (todayBtn) {
                        const targetLeft = todayBtn.offsetLeft + todayBtn.offsetWidth - scrollEl.clientWidth * 0.82;
                        scrollEl.scrollLeft = Math.max(0, Math.min(maxScroll, targetLeft));
                    }
                } else {
                    scrollEl.scrollLeft = 0;
                }
                appState.historyScrollKey = ymKey;
                appState.historyScrollLeft = scrollEl.scrollLeft;
                updateScrollRail();
            };

            scrollEl.addEventListener('scroll', () => {
                appState.historyScrollKey = ymKey;
                appState.historyScrollLeft = scrollEl.scrollLeft;
                if (historyRuntime.scrollRafId) return;
                historyRuntime.scrollRafId = requestAnimationFrame(() => {
                    historyRuntime.scrollRafId = null;
                    updateScrollRail();
                });
            }, { passive: true });

            if (typeof ResizeObserver === 'function') {
                historyRuntime.resizeObserver = new ResizeObserver(updateScrollRail);
                historyRuntime.resizeObserver.observe(scrollEl);
            }

            requestAnimationFrame(positionInitialScroll);
        }
    }

    document.getElementById('chart-cat-select')?.addEventListener('change', (ev) => {
        appState.chartCategoryId = ev.target.value;
        renderCurrentView();
    });

    document.querySelectorAll('#pane-history [data-chart-type]').forEach(btn => {
        btn.addEventListener('click', () => {
            appState.chartType = btn.dataset.chartType;
            renderCurrentView();
        });
    });
}

function closePopover() {
    popoverBackdrop.classList.add('hidden');
    popoverEl.classList.add('hidden');
}

popoverBackdrop.addEventListener('click', closePopover);

function exportCSV() {
    const entriesMap = appState.entriesMap;
    const notesMap = appState.notesMap;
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
        showToast('Backup ripristinato!');
    } catch (err) {
        showToast(`Errore ripristino: ${err.message}`);
    } finally {
        ev.target.value = '';
    }
}

// ============================================================================
// VISTA 3: IMPOSTAZIONI
// ============================================================================
function renderSettingsView(container) {
    const s = appState.settings;
    const ico = (d) => `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

    container.innerHTML = `
        <div class="subview-header">
            <div class="subview-title-group">
                <span class="subview-kicker">Sistema</span>
                <h2 class="subview-title">Impostazioni</h2>
            </div>
            <button id="add-cat-btn" class="btn btn-primary btn-sm">+ Nuova</button>
        </div>

        <section class="settings-card">
            <h3>Le tue abitudini (${appState.categories.length})</h3>
            <div>
                ${appState.categories.map((c, idx) => {
                    const th = c.type === 'numeric' ? getNumericThresholds(c) : null;
                    return `
                    <div class="cat-manage-item">
                        <div class="cat-manage-info">
                            <div class="cat-manage-title">${escapeHtml(c.name)}</div>
                            <div class="cat-manage-sub">
                                ${c.type === 'semaphore'
                                    ? 'Semaforo'
                                    : `A tempo (${escapeHtml(c.unit || 'min')} · G ${th.yellowMin} · V ${th.greenMin})`}
                                · ${c.frequency === 'daily' ? 'Quotidiana' : 'Flessibile'}
                            </div>
                        </div>
                        <div class="cat-manage-actions">
                            <button class="mini-icon-btn" data-move="up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} aria-label="Sposta su">${ico('<polyline points="18 15 12 9 6 15"/>')}</button>
                            <button class="mini-icon-btn" data-move="down" data-idx="${idx}" ${idx === appState.categories.length - 1 ? 'disabled' : ''} aria-label="Sposta giù">${ico('<polyline points="6 9 12 15 18 9"/>')}</button>
                            <button class="mini-icon-btn" data-edit-cat-id="${escapeHtml(c.id)}" aria-label="Modifica">${ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>')}</button>
                            <button class="mini-icon-btn danger" data-del-cat-id="${escapeHtml(c.id)}" aria-label="Elimina">${ico('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>')}</button>
                        </div>
                    </div>
                `;
                }).join('')}
            </div>
        </section>

        <section class="settings-card">
            <h3>Promemoria serale</h3>
            <div class="reminder-row">
                <div class="field" style="margin-bottom:0;flex:1">
                    <label for="reminder-time-input">Orario quotidiano</label>
                    <input id="reminder-time-input" class="input" type="time" value="${escapeHtml(s.reminder_time || '21:30')}">
                </div>
                <button id="download-ics-btn" class="btn btn-secondary btn-sm">Calendario (.ics)</button>
            </div>
            <p class="settings-hint">
                Crea un promemoria giornaliero ricorrente <code>.ics</code> per Apple Calendar o Google Calendar.
            </p>
        </section>

        <section class="settings-card">
            <h3>Preferenze & Account</h3>

            <div class="toggle-row">
                <div>
                    <div style="font-weight:650;font-size:0.88rem">Tema scuro</div>
                    <div style="font-size:0.74rem;color:var(--text-muted)">Passa tra habitat chiaro e notturno</div>
                </div>
                <button id="set-theme-switch" class="switch ${s.theme !== 'light' ? 'on' : ''}" role="switch" aria-checked="${s.theme !== 'light'}"></button>
            </div>

            <div class="toggle-row">
                <div>
                    <div style="font-weight:650;font-size:0.88rem">Suoni discreti</div>
                    <div style="font-size:0.74rem;color:var(--text-muted)">Feedback acustico leggero al tocco</div>
                </div>
                <button id="set-sound-switch" class="switch ${s.sound_enabled ? 'on' : ''}" role="switch" aria-checked="${s.sound_enabled}"></button>
            </div>

            <div class="toggle-row">
                <div>
                    <div style="font-weight:650;font-size:0.88rem">Dettagli tecnici parete</div>
                    <div style="font-size:0.74rem;color:var(--text-muted)">Mostra codici e quote sull'habitat</div>
                </div>
                <button id="set-tech-marks-switch" class="switch ${getShowTechMarks() ? 'on' : ''}" role="switch" aria-checked="${getShowTechMarks()}"></button>
            </div>

            <div class="settings-account-row">
                <div class="settings-account-info">
                    <span class="profile-dot" style="background:${escapeHtml(appState.profile.avatar_color || '#BD7052')}">
                        ${escapeHtml(appState.profile.display_name.charAt(0).toUpperCase())}
                    </span>
                    <div>
                        <div class="settings-account-name">${escapeHtml(appState.profile.display_name)}</div>
                        <div class="settings-account-ver">v${CONFIG.APP_VERSION} · schema ${CONFIG.SCHEMA_VERSION}</div>
                    </div>
                </div>
                <button id="settings-logout-btn" class="btn btn-danger btn-sm">Cambia profilo</button>
            </div>
        </section>

        <section class="settings-card">
            <h3>Dati & Backup</h3>
            <div class="actions-grid">
                <button id="export-csv-btn" class="btn btn-secondary btn-sm">Esporta CSV</button>
                <button id="export-json-btn" class="btn btn-secondary btn-sm">Backup JSON</button>
                <label class="btn btn-secondary btn-sm" style="cursor:pointer">
                    Ripristina JSON
                    <input id="import-json-input" type="file" accept="application/json" class="hidden">
                </label>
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
                message: 'Verranno rimossi anche i valori storici associati a questa abitudine.',
                confirmLabel: 'Elimina',
                danger: true,
                onConfirm: async () => {
                    await deleteCategory(appState.user.id, cat.id);
                    await hydrateUserState();
                    renderCurrentView();
                    showToast('Abitudine eliminata.');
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

    document.getElementById('reminder-time-input')?.addEventListener('change', async (ev) => {
        const val = ev.target.value || '21:30';
        appState.settings.reminder_time = val;
        await saveSettings(appState.user.id, { reminder_time: val });
        showToast(`Orario salvato: ${val}`);
    });

    document.getElementById('download-ics-btn')?.addEventListener('click', downloadReminderICS);

    const themeSwitch = document.getElementById('set-theme-switch');
    themeSwitch?.addEventListener('click', async () => {
        const next = appState.settings.theme === 'light' ? 'dark' : 'light';
        const isDark = next !== 'light';
        appState.settings.theme = next;
        applyTheme(next);
        themeSwitch.classList.toggle('on', isDark);
        themeSwitch.setAttribute('aria-checked', String(isDark));
        try { await saveSettings(appState.user.id, { theme: next }); } catch (_) {}
    });

    const soundSwitch = document.getElementById('set-sound-switch');
    soundSwitch?.addEventListener('click', async () => {
        const next = !appState.settings.sound_enabled;
        appState.settings.sound_enabled = next;
        soundSwitch.classList.toggle('on', next);
        soundSwitch.setAttribute('aria-checked', String(next));
        if (next) playSound('tap');
        try { await saveSettings(appState.user.id, { sound_enabled: next }); } catch (_) {}
    });

    const techMarksSwitch = document.getElementById('set-tech-marks-switch');
    techMarksSwitch?.addEventListener('click', () => {
        const next = !getShowTechMarks();
        setShowTechMarks(next);
        techMarksSwitch.classList.toggle('on', next);
        techMarksSwitch.setAttribute('aria-checked', String(next));
    });

    document.getElementById('settings-logout-btn')?.addEventListener('click', async () => {
        await logoutProfile();
        appState.authenticated = false;
        appState.user = null;
        appState.profile = null;
        appState.profiles = await loadProfilesList();
        renderLoginScreen();
    });

    document.getElementById('export-csv-btn')?.addEventListener('click', exportCSV);
    document.getElementById('export-json-btn')?.addEventListener('click', exportBackupJSON);
    document.getElementById('import-json-input')?.addEventListener('change', handleImportBackupJSON);
}

function downloadReminderICS() {
    const [hh, mm] = (appState.settings.reminder_time || '21:30').split(':').map(n => String(Number(n) || 0).padStart(2, '0'));
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const dtStamp = `${y}${m}${d}T${hh}${mm}00`;

    const summary = 'Semaforo — Check-in serale';
    const description = 'Registra la tua giornata su Semaforo.';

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
        `SUMMARY:${summary}`,
        `DESCRIPTION:${description}`,
        'BEGIN:VALARM',
        'TRIGGER:PT0M',
        'ACTION:DISPLAY',
        `DESCRIPTION:${description}`,
        'END:VALARM',
        'END:VEVENT',
        'END:VCALENDAR'
    ].join('\r\n');

    downloadFile(ics, `oneto-promemoria-${appState.profile.slug}.ics`, 'text/calendar;charset=utf-8');
    showToast('File calendario .ics scaricato.');
}

// ============================================================================
// MODALI (CATEGORIA & CONFERMA)
// ============================================================================
function openCategoryModal(existingCat) {
    const isEdit = Boolean(existingCat);
    const cat = existingCat || {
        id: `cat_${Date.now()}`,
        name: '',
        icon: '●',
        type: 'semaphore',
        frequency: 'daily',
        unit: 'min',
        step: TIME_STEP,
        quick_chips: [15, 30],
        target: 30,
        color: '#BD7052',
        sort_order: appState.categories.length + 1
    };
    const { yellowMin, greenMin } = getNumericThresholds(cat);

    modalBox.innerHTML = `
        <div class="modal-header">
            <h3>${isEdit ? 'Modifica abitudine' : 'Nuova abitudine'}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>

        <form id="cat-form">
            <div class="field">
                <label for="cat-name">Nome</label>
                <input id="cat-name" class="input" required maxlength="40" value="${escapeHtml(cat.name)}" placeholder="Es. Lettura">
            </div>

            <div class="field-row">
                <div class="field">
                    <label for="cat-type">Tipo</label>
                    <select id="cat-type" class="select">
                        <option value="semaphore" ${cat.type === 'semaphore' ? 'selected' : ''}>Semaforo (3 colori)</option>
                        <option value="numeric" ${cat.type === 'numeric' ? 'selected' : ''}>A tempo (target semaforo)</option>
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
                        <label for="cat-target-yellow">Target Giallo (da)</label>
                        <input id="cat-target-yellow" class="input" type="number" min="1" step="any" value="${yellowMin}" placeholder="15">
                    </div>
                    <div class="field">
                        <label for="cat-target-green">Target Verde (da)</label>
                        <input id="cat-target-green" class="input" type="number" min="2" step="any" value="${greenMin}" placeholder="30">
                    </div>
                </div>

                <div class="target-preview" id="cat-target-preview"></div>

                <div class="field-row">
                    <div class="field">
                        <label for="cat-unit">Unità di misura</label>
                        <input id="cat-unit" class="input" value="${escapeHtml(cat.unit || 'min')}" placeholder="min, ore, pag">
                    </div>
                    <div class="field">
                        <label for="cat-color">Colore grafico</label>
                        <input id="cat-color" class="input" type="color" style="height:42px;padding:4px" value="${escapeHtml(cat.color || '#BD7052')}">
                    </div>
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
    const yellowInput = document.getElementById('cat-target-yellow');
    const greenInput = document.getElementById('cat-target-green');
    const unitInput = document.getElementById('cat-unit');
    const previewEl = document.getElementById('cat-target-preview');

    const updateTargetPreview = () => {
        if (!previewEl) return;
        const yVal = Math.max(1, Number(yellowInput?.value) || 15);
        const gVal = Math.max(yVal + 1, Number(greenInput?.value) || (yVal * 2));
        const unit = escapeHtml((unitInput?.value || 'min').trim() || 'min');
        previewEl.innerHTML = `
            <span class="target-band"><i class="target-dot red"></i>&lt; ${yVal} ${unit}</span>
            <span class="target-band"><i class="target-dot yellow"></i>${yVal}–${gVal - 1} ${unit}</span>
            <span class="target-band"><i class="target-dot green"></i>≥ ${gVal} ${unit}</span>
        `;
    };
    updateTargetPreview();

    typeSel.addEventListener('change', () => {
        extraBox.classList.toggle('hidden', typeSel.value !== 'numeric');
    });
    yellowInput?.addEventListener('input', updateTargetPreview);
    greenInput?.addEventListener('input', updateTargetPreview);
    unitInput?.addEventListener('input', updateTargetPreview);

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-cancel-btn').addEventListener('click', closeModal);

    document.getElementById('cat-form').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const isNum = typeSel.value === 'numeric';
        const rawY = Number(yellowInput.value);
        const rawG = Number(greenInput.value);
        const safeYellow = Number.isFinite(rawY) && rawY >= 1 ? rawY : 15;
        const safeGreen = Number.isFinite(rawG) && rawG > safeYellow ? rawG : safeYellow + TIME_STEP;

        const payload = {
            id: cat.id,
            name: document.getElementById('cat-name').value.trim(),
            icon: cat.icon || '●',
            type: typeSel.value,
            frequency: document.getElementById('cat-freq').value,
            unit: isNum ? (unitInput.value.trim() || 'min') : '',
            step: isNum ? TIME_STEP : 1,
            target: isNum ? safeGreen : null,
            color: document.getElementById('cat-color').value || '#BD7052',
            quick_chips: isNum ? [safeYellow, safeGreen] : [],
            sort_order: cat.sort_order
        };

        closeModal();
        await upsertCategory(appState.user.id, payload);
        await hydrateUserState();
        renderCurrentView();
        showToast(isEdit ? 'Abitudine aggiornata.' : 'Abitudine aggiunta.');
    });
}

function openConfirmModal({ title, message, confirmLabel = 'Conferma', danger = false, onConfirm }) {
    modalBox.innerHTML = `
        <div class="modal-header">
            <h3>${escapeHtml(title)}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.88rem">${escapeHtml(message)}</p>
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

let onModalCloseHook = null;
function openModal(onClose = null) {
    onModalCloseHook = onClose;
    modalBackdrop.classList.remove('hidden');
}
function closeModal() {
    const hook = onModalCloseHook;
    onModalCloseHook = null;
    modalBackdrop.classList.add('hidden');
    if (typeof hook === 'function') hook();
}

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
