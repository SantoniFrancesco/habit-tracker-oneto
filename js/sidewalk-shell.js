/**
 * SHELL CHASSIS PRINCIPALE — PARETE E MARCIAPIEDE CONTINUO CON 3 MATTONELLE MENÙ
 * Tutte e 3 le sezioni (Habitat, Storico, Impostazioni) giacciono sullo stesso
 * marciapiede e scorrono orizzontalmente a 120 FPS strisciando sui menù in basso.
 */

import {
    TAB_ORDER,
    appState,
    habitatRuntime,
    onetoWorld,
    shellRuntime
} from './state.js';
import {
    closePopover,
    dom,
    getStaticGrainDataUrl,
    prefersReducedMotion
} from './ui.js';
import { playFeedback } from './audio.js';
import { renderOnetoSpriteSVG } from './mascot.js';
import {
    advanceOnetoWorld,
    ensureOnetoWalkDriver,
    mountOnetoWorld,
    refreshOnetoScrollAvoidance,
    scheduleOnetoTabFollow,
    syncOnetoScreenPosition,
    teardownOnetoWorld
} from './oneto-world.js';

const paneHooks = {
    mountHabitat: null,
    updateHabitat: null,
    teardownHabitat: null,
    flushHabitatNote: null,
    renderHistory: null,
    syncHistorySelectedDay: null,
    renderSettings: null
};

export function registerShellPanes(hooks) {
    Object.assign(paneHooks, hooks);
}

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

export function scheduleIdlePaneWarmup() {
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

export function teardownShellRuntime() {
    stopSidewalkSpring();
    cancelSidewalkScrubRaf();
    cancelIdlePaneWarmup();
    setSidewalkGliding(false);
    teardownOnetoWorld();
    paneHooks.teardownHabitat?.();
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
            paneHooks.mountHabitat?.(pane);
        } else {
            paneHooks.updateHabitat?.({});
        }
    } else if (tabName === 'history') {
        if (shellRuntime.dirty.history && shellRuntime.panes.history) {
            shellRuntime.dirty.history = false;
            paneHooks.renderHistory?.(shellRuntime.panes.history);
            refreshOnetoScrollAvoidance('history');
        } else if (shellRuntime.panes.history) {
            paneHooks.syncHistorySelectedDay?.(shellRuntime.panes.history);
        }
    } else if (tabName === 'settings') {
        if (shellRuntime.dirty.settings && shellRuntime.panes.settings) {
            shellRuntime.dirty.settings = false;
            paneHooks.renderSettings?.(shellRuntime.panes.settings);
            refreshOnetoScrollAvoidance('settings');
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

export function glideToTab(tabNameOrIdx, { immediate = false, initialVelocity = null } = {}) {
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
        paneHooks.flushHabitatNote?.({ playAudio: false });
        habitatRuntime.splitflap?.blur();
    }

    appState.activeTab = nextTab;
    document.body.classList.toggle('mode-habitat', nextTab === 'today');

    if (nextTab === 'today' && habitatRuntime.mounted) {
        paneHooks.updateHabitat?.({});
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
            playFeedback('tick');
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
            playFeedback('tick');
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
            playFeedback('tick');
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
            if (nextIdx !== curIdx) playFeedback('tick');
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

export function renderApp() {
    teardownShellRuntime();
    const rootEl = dom.rootEl;
    if (!rootEl) return;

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
                        <div class="oneto-dodge" id="oneto-dodge">
                            <div class="oneto-lean" id="oneto-lean">
                                <button class="oneto-sprite-btn" id="oneto-sprite-btn" aria-label="Oneto">
                                    ${renderOnetoSpriteSVG()}
                                </button>
                            </div>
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

export function renderCurrentView() {
    if (!shellRuntime.mounted) return;
    shellRuntime.dirty.history = true;
    shellRuntime.dirty.settings = true;

    if (habitatRuntime.mounted) {
        paneHooks.updateHabitat?.({});
    }
    if (appState.activeTab === 'history') {
        ensurePaneRendered('history');
    } else if (appState.activeTab === 'settings') {
        ensurePaneRendered('settings');
    }
    scheduleIdlePaneWarmup();
}
