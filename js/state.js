/**
 * STATO GLOBALE APPLICATIVO, RUNTIME PERSISTENTI & UTILITÀ DATE/DATI — ONETO
 */

export const TIME_STEP = 5;
export const MAX_CATEGORY_NAME_LEN = 22;
export const TAB_ORDER = ['today', 'history', 'settings'];
export const ONETO_LOCAL_SPEED = 0.185;          // velocità media passeggiata locale (schermi/s)
export const ONETO_VISIBLE_TRAVEL_SPEED = 0.235; // velocità media ingresso in schermata (schermi/s)
export const ONETO_OFFSCREEN_BASE_SPEED = 0.24;  // velocità base lungo il marciapiede fuori schermo

export const IT_WEEKDAYS_NARROW = ['D', 'L', 'M', 'M', 'G', 'V', 'S'];
export const IT_WEEKDAYS_SHORT = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
export const IT_MONTHS_SHORT = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
export const IT_MONTHS_UPPER = [
    'GENNAIO', 'FEBBRAIO', 'MARZO', 'APRILE', 'MAGGIO', 'GIUGNO',
    'LUGLIO', 'AGOSTO', 'SETTEMBRE', 'OTTOBRE', 'NOVEMBRE', 'DICEMBRE'
];

// ============================================================================
// UTILITÀ DATE LOCALI
// ============================================================================
export function formatLocalDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

export function getTodayStr() {
    return formatLocalDate(new Date());
}

export function parseLocalDate(iso) {
    return new Date(
        Number(iso.slice(0, 4)),
        Number(iso.slice(5, 7)) - 1,
        Number(iso.slice(8, 10))
    );
}

export function shiftDate(iso, deltaDays) {
    const d = parseLocalDate(iso);
    d.setDate(d.getDate() + deltaDays);
    return formatLocalDate(d);
}

export function getDateSeriesEndingAt(endIso, count) {
    const arr = [];
    for (let i = count - 1; i >= 0; i--) {
        arr.push(shiftDate(endIso, -i));
    }
    return arr;
}

export function formatReadableDate(iso) {
    const today = getTodayStr();
    if (iso === today) return 'Oggi';
    if (iso === shiftDate(today, -1)) return 'Ieri';
    const d = parseLocalDate(iso);
    return `${IT_WEEKDAYS_SHORT[d.getDay()]} ${d.getDate()} ${IT_MONTHS_SHORT[d.getMonth()]}`;
}

export function formatMonthYear(iso) {
    const m = Number(iso.slice(5, 7)) - 1;
    return `${IT_MONTHS_UPPER[m] || ''} ${iso.slice(0, 4)}`;
}

export function formatWeekdayInitial(iso) {
    return IT_WEEKDAYS_NARROW[parseLocalDate(iso).getDay()];
}

export function formatDayNumberOnly(iso) {
    return String(Number(iso.slice(8, 10)));
}

export function getMonthDaysList(year, month) {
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

export function isCurrentHistoryMonth(year, month) {
    const now = new Date();
    return year === now.getFullYear() && month === now.getMonth();
}

// ============================================================================
// STATO GLOBALE & RUNTIME PERSISTENTI
// ============================================================================

// Stato persistente dello shell unificato sul marciapiede continuo (3 pannelli + scorrimento live)
export const shellRuntime = {
    mounted: false,
    shellEl: null,
    trackEl: null,
    wallConcreteEl: null,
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
export const onetoWorld = {
    mounted: false,
    layerEl: null,
    walker: null,
    dodgeEl: null,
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
    lastSpontaneousKind: '',
    dodgeMode: 'none',
    dodgeSide: 1,
    dodgeGoal: null,
    manualEdgeLock: false,
    isUserScrolling: false,
    scrollCheckRafId: null,
    scrollIdleTimer: null,
    dodgeReenterTimer: null,
    walkPauseX: null,
    walkPauseDone: false,
    isWalkPaused: false,
    walkPauseTimer: null,
    scrollCleanupFns: [],
    obstacleCache: new WeakMap(),
    chronoButtonActive: false,
    chronoButtonX: 0.51,
    pendingAction: null
};

// Stato cronometro live per categorie "A tempo" (ancorato a Date.now() per zero drift)
export const chronoState = {
    running: false,
    categoryId: null,
    entryDate: null,
    baseSeconds: 0,
    startedAtMs: 0,
    lastRenderedSec: -1,
    lastSemColor: null,
    tickTimer: null,
    secondsByKey: new Map()
};

// Stato applicativo condiviso
export const appState = {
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
    chartCategoryId: null,
    chartType: 'line',
    showArchivedSettings: false
};

// Stato persistente della scena habitat (riferimenti DOM cachati + rAF + WAAPI per 120 FPS)
export const habitatRuntime = {
    mounted: false,
    stageEl: null,
    refs: null,
    splitflap: null,
    chronoSplitflap: null,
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

// ============================================================================
// UTILITÀ DATI & FORMATTAZIONE
// ============================================================================
export function stepHistoryMonth(delta) {
    const now = new Date();
    const maxTotal = now.getFullYear() * 12 + now.getMonth();
    const nextTotal = Math.min(maxTotal, appState.historyYear * 12 + appState.historyMonth + delta);
    const nextYear = Math.floor(nextTotal / 12);
    const nextMonth = nextTotal % 12;
    if (nextYear === appState.historyYear && nextMonth === appState.historyMonth) return false;
    appState.historyYear = nextYear;
    appState.historyMonth = nextMonth;
    return true;
}

export function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}

export function rebuildDataIndexes() {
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

export function getActiveCategories() {
    return appState.categories.filter(c => !c.archived);
}

export function getArchivedCategories() {
    return appState.categories.filter(c => Boolean(c.archived));
}

export function getEntry(dateStr, categoryId) {
    return appState.entriesMap.get(`${dateStr}::${categoryId}`);
}

export function getNote(dateStr) {
    return appState.notesMap.get(dateStr);
}

export function isEntryFilled(category, entry) {
    if (!entry) return false;
    if (category.type === 'semaphore') return Boolean(entry.value_color);
    return entry.value_num !== null && entry.value_num !== undefined && Number(entry.value_num) > 0;
}

export function syncTimeInputWidth(inputEl) {
    if (!inputEl) return;
    const text = inputEl.value !== '' ? inputEl.value : (inputEl.placeholder || '0');
    const chars = Math.max(1, Math.min(6, text.length));
    inputEl.style.width = `${(chars + 0.45).toFixed(2)}ch`;
}
