/**
 * VISTA 1: UNICO PANNELLO HABITAT INDUSTRIALE DI ONETO
 * - Timeline orizzontale (asse X) + Cartellone Split-Flap "Pensiero del giorno"
 * - Semaforo 3D fisso su palo tornito (manuale o automatico a target per categorie a tempo)
 * - Selettore cilindrico 3D verticale delle categorie (asse Y)
 */

import {
    TIME_STEP,
    appState,
    chronoState,
    escapeHtml,
    formatDayNumberOnly,
    formatMonthYear,
    formatReadableDate,
    formatWeekdayInitial,
    getActiveCategories,
    getEntry,
    getNote,
    getTodayStr,
    habitatRuntime,
    isEntryFilled,
    shellRuntime,
    shiftDate
} from './state.js';
import {
    closeModal,
    closePopover,
    dom,
    getShowTechMarks,
    openModal,
    playSmoothAnim,
    prefersReducedMotion,
    showToast
} from './ui.js';
import { playFeedback, playSound } from './audio.js';
import { deleteEntry, upsertEntry, upsertNote } from './storage.js';
import { getNumericSemaphoreColor, getNumericThresholds } from './migrations.js';
import { renderWallTechMarksSVG } from './mascot.js';
import { createChronoSplitFlapController, createSplitFlapController } from './splitflap.js';
import {
    requestOnetoPressChronoButton,
    scheduleOnetoSpontaneousAction,
    setOnetoChronoButtonState,
    setOnetoPose,
    syncOnetoWorldMetrics,
    triggerOnetoEarFlick
} from './oneto-world.js';
import {
    glideToTab,
    renderCurrentView,
    scheduleIdlePaneWarmup
} from './sidewalk-shell.js';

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
        playFeedback('warning');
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

export function flushHabitatNoteSave({ playAudio = true } = {}) {
    clearTimeout(habitatRuntime.noteSaveTimer);
    habitatRuntime.noteSaveTimer = null;
    if (habitatRuntime.pendingNoteDate === null) return;
    const targetDate = habitatRuntime.pendingNoteDate;
    const targetText = habitatRuntime.pendingNoteText;
    habitatRuntime.pendingNoteDate = null;
    habitatRuntime.pendingNoteText = null;
    persistDailyNote(targetDate, targetText, { playAudio });
}

// ============================================================================
// MOTORE CRONOMETRO LIVE (CATEGORIE "A TEMPO")
// Ancorato a Date.now() (zero drift), aggiorna solo cifre cambiate & soglie semaforo.
// ============================================================================
let chronoPressTimer = null;

function getChronoKey(dateStr, catId) {
    return `${dateStr}::${catId}`;
}

function isChronoRunningFor(dateStr, catId) {
    return Boolean(chronoState.running && chronoState.entryDate === dateStr && chronoState.categoryId === catId);
}

function getLiveChronoTotalSeconds(dateStr, catId) {
    if (isChronoRunningFor(dateStr, catId)) {
        const elapsed = Math.max(0, Math.floor((Date.now() - chronoState.startedAtMs) / 1000));
        return Math.max(0, chronoState.baseSeconds + elapsed);
    }
    const key = getChronoKey(dateStr, catId);
    const entry = getEntry(dateStr, catId);
    const savedMin = entry && entry.value_num !== null && entry.value_num !== undefined ? Number(entry.value_num) : 0;
    const savedSec = Math.max(0, Math.round(savedMin * 60));
    if (chronoState.secondsByKey.has(key)) {
        const cachedSec = chronoState.secondsByKey.get(key);
        // Mantieni i secondi precisi in sessione finché coerenti con il valore salvato in minuti
        if (Math.abs(cachedSec - savedSec) <= 1) return cachedSec;
    }
    return savedSec;
}

function secondsToSavedMinutes(totalSeconds) {
    const safe = Math.max(0, Math.round(Number(totalSeconds) || 0));
    if (safe <= 0) return null;
    return Math.max(0.02, Number((safe / 60).toFixed(2)));
}

function parseChronoInputToSeconds(rawValue) {
    const clean = String(rawValue ?? '').trim().replace(',', '.');
    if (!clean) return 0;
    if (clean.includes(':')) {
        const parts = clean.split(':').map(p => Number(p.trim()));
        if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1]) && parts[0] >= 0 && parts[1] >= 0) {
            return Math.min(359999, Math.round(parts[0] * 60 + parts[1]));
        }
        if (parts.length === 3 && parts.every(n => Number.isFinite(n) && n >= 0)) {
            return Math.min(359999, Math.round(parts[0] * 3600 + parts[1] * 60 + parts[2]));
        }
    }
    const mins = Number(clean);
    if (!Number.isFinite(mins) || mins <= 0) return 0;
    return Math.min(359999, Math.round(mins * 60));
}

function formatChronoEditableMinutes(totalSeconds) {
    if (totalSeconds <= 0) return '';
    const mins = Number((totalSeconds / 60).toFixed(2));
    return String(mins);
}

function applyThresholdScaleUI(refs, cat, activeColor) {
    if (!refs?.thresholdBands || !cat) return;
    const { yellowMin, greenMin } = getNumericThresholds(cat);
    const yellowMax = greenMin - 1;
    if (refs.thRedLabel) refs.thRedLabel.textContent = `<${yellowMin}`;
    if (refs.thYellowLabel) refs.thYellowLabel.textContent = yellowMax > yellowMin ? `${yellowMin}–${yellowMax}` : `${yellowMin}`;
    if (refs.thGreenLabel) refs.thGreenLabel.textContent = `≥${greenMin}`;

    for (const bandEl of refs.thresholdBands) {
        bandEl.classList.toggle('is-reached', bandEl.dataset.band === activeColor);
    }
}

// Stato leggero per il passaggio fluido della sfera di luce tra bollino categoria e lente semaforo
const beadFlightState = {
    lastCatIdx: -1,
    lastDate: '',
    lastSemColor: null,
    lastFlightMs: 0,
    igniteTimer: null,
    pendingIgniteCatIdx: -1,
    pendingIgniteColor: null,
    outHandoffTimer: null,
    inHandoffTimer: null,
    handoffEls: new Set()
};

function clearBeadHandoffs() {
    clearTimeout(beadFlightState.outHandoffTimer);
    clearTimeout(beadFlightState.inHandoffTimer);
    beadFlightState.outHandoffTimer = null;
    beadFlightState.inHandoffTimer = null;
    for (const el of beadFlightState.handoffEls) {
        el.classList.remove('is-handoff');
    }
    beadFlightState.handoffEls.clear();
}

function cancelLightBeadFlight({ hideBeads = true } = {}) {
    clearTimeout(beadFlightState.igniteTimer);
    beadFlightState.igniteTimer = null;
    beadFlightState.pendingIgniteCatIdx = -1;
    beadFlightState.pendingIgniteColor = null;
    clearBeadHandoffs();
    if (hideBeads && habitatRuntime.refs) {
        const { beadIn, beadOut } = habitatRuntime.refs;
        if (beadIn) {
            beadIn.classList.remove('is-active', 'red', 'yellow', 'green');
            beadIn.style.opacity = '0';
        }
        if (beadOut) {
            beadOut.classList.remove('is-active', 'red', 'yellow', 'green');
            beadOut.style.opacity = '0';
        }
    }
}

function getElementCenterInChamber(el, chamberRect) {
    if (!el || typeof el.getBoundingClientRect !== 'function') return null;
    const r = el.getBoundingClientRect();
    if (!r || (r.width === 0 && r.height === 0)) return null;
    return {
        x: (r.left - chamberRect.left) + r.width * 0.5,
        y: (r.top - chamberRect.top) + r.height * 0.5
    };
}

function buildStraightVerticalBeadKeyframes(fromPt, toPt, { mode = 'in' } = {}) {
    // Traiettoria puramente verticale lungo l'asse del semaforo (Δx = 0) con allungamento fluido a goccia
    const x = toPt.x;
    const stops = [0, 0.16, 0.40, 0.65, 0.84, 0.94, 1];
    const inSx  = [1.0, 0.92, 0.86, 0.94, 1.42, 1.98, 2.28];
    const inSy  = [1.0, 1.18, 1.32, 1.24, 1.48, 2.02, 2.28];
    const inOp  = [0.98, 1.0, 1.0, 1.0, 0.96, 0.56, 0];
    const outSx = [2.02, 1.45, 0.90, 0.88, 0.96, 1.0, 0.95];
    const outSy = [2.02, 1.52, 1.28, 1.22, 1.08, 1.0, 0.95];
    const outOp = [0.30, 0.96, 1.0, 1.0, 0.96, 0.88, 0];

    return stops.map((t, idx) => {
        const y = fromPt.y + (toPt.y - fromPt.y) * t;
        const sx = mode === 'in' ? inSx[idx] : outSx[idx];
        const sy = mode === 'in' ? inSy[idx] : outSy[idx];
        const op = mode === 'in' ? inOp[idx] : outOp[idx];
        return {
            offset: t,
            transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sx.toFixed(2)}, ${sy.toFixed(2)})`,
            opacity: op
        };
    });
}

function launchBeadAnimation(beadEl, color, keyframes, duration) {
    if (!beadEl || typeof beadEl.animate !== 'function') return null;
    beadEl.classList.remove('red', 'yellow', 'green');
    beadEl.classList.add(color, 'is-active');
    const anim = playSmoothAnim(beadEl, keyframes, {
        duration,
        easing: 'cubic-bezier(0.35, 0.04, 0.22, 1)',
        fill: 'forwards'
    });
    if (anim) {
        anim.onfinish = () => {
            beadEl.classList.remove('is-active', 'red', 'yellow', 'green');
            beadEl.style.opacity = '0';
        };
    }
    return anim;
}

/**
 * Coreografia verticale pura lungo l'asse del semaforo (Δx = 0):
 * - I bollini stanno allineati dritti sopra il cappuccio (-1) e lungo il palo (+1) sull'asse centrale del semaforo.
 * - Quando selezioni una categoria, il bollino scende/sale DRITTO dentro il semaforo fino alla lente esatta
 *   (rosso in alto, giallo al centro, verde in basso) accendendola all'arrivo.
 * - Quando lasci una categoria, la luce esce dritta dalla sua lente e si posa nel bollino della categoria uscente.
 */
function runCategoryLightBeadTransfer({ refs, prevIdx, nextIdx, prevColor, nextColor, isNumeric, isRunningHere }) {
    if (prefersReducedMotion() || !refs?.chamber || typeof refs.chamber.getBoundingClientRect !== 'function') {
        return false;
    }
    if (!prevColor && !nextColor) return false;

    const chamberRect = refs.chamber.getBoundingClientRect();
    if (!chamberRect || chamberRect.width <= 0 || chamberRect.height <= 0) return false;

    const now = performance.now();
    if (now - beadFlightState.lastFlightMs < 85) {
        cancelLightBeadFlight({ hideBeads: true });
        return false;
    }
    beadFlightState.lastFlightMs = now;
    cancelLightBeadFlight({ hideBeads: true });

    const items = habitatRuntime.wheelItems || [];
    const railRect = refs.semDotRail?.getBoundingClientRect?.();
    const yellowCenter = getElementCenterInChamber(refs.lenses.yellow?.btn, chamberRect);
    const axisX = yellowCenter
        ? yellowCenter.x
        : (railRect && railRect.width > 0
            ? (railRect.left - chamberRect.left) + railRect.width * 0.5
            : chamberRect.width * 0.205);
    const railCenterY = railRect && railRect.height > 0
        ? (railRect.top - chamberRect.top) + railRect.height * 0.5
        : (yellowCenter ? yellowCenter.y : chamberRect.height * 0.475);

    const { radius, perspective, stepDeg } = getCategoryWheelMetrics();
    const stepDir = nextIdx > prevIdx ? 1 : -1;

    // 1. USCITA DRITTA (lente esatta -> bollino categoria uscente lungo l'asse del semaforo)
    if (prevColor && refs.beadOut) {
        const fromLens = getElementCenterInChamber(refs.lenses[prevColor]?.btn, chamberRect);
        const prevItem = items[prevIdx];
        if (fromLens && prevItem) {
            const deltaFinal = Math.max(-1, Math.min(1, prevIdx - nextIdx));
            const angleRad = (-deltaFinal * stepDeg * Math.PI) / 180;
            const z3d = radius * (Math.cos(angleRad) - 1);
            const projScale = perspective / (perspective - z3d);
            const dyFinal = -radius * Math.sin(angleRad) * projScale;

            const toDot = { x: fromLens.x, y: railCenterY + dyFinal };
            const outFrames = buildStraightVerticalBeadKeyframes(fromLens, toDot, { mode: 'out' });

            if (prevItem.dotEl && Math.abs(prevIdx - nextIdx) === 1) {
                prevItem.dotEl.classList.add('is-handoff');
                beadFlightState.handoffEls.add(prevItem.dotEl);
                beadFlightState.outHandoffTimer = setTimeout(() => {
                    beadFlightState.outHandoffTimer = null;
                    prevItem.dotEl.classList.remove('is-handoff');
                    beadFlightState.handoffEls.delete(prevItem.dotEl);
                }, 320);
            }
            launchBeadAnimation(refs.beadOut, prevColor, outFrames, 390);
        }
    }

    // 2. ENTRATA DRITTA (bollino sull'asse del semaforo -> lente esatta rosso/giallo/verde)
    if (nextColor && refs.beadIn) {
        const toLens = getElementCenterInChamber(refs.lenses[nextColor]?.btn, chamberRect);
        const nextItem = items[nextIdx];
        if (toLens) {
            const curDotPt = (nextItem && !nextItem.hidden)
                ? getElementCenterInChamber(nextItem.dotEl, chamberRect)
                : null;
            const fallbackRad = (stepDir * stepDeg * Math.PI) / 180;
            const fallbackScale = perspective / (perspective - radius * (Math.cos(fallbackRad) - 1));
            const fallbackY = railCenterY + radius * Math.sin(fallbackRad) * fallbackScale;
            const fromDot = {
                x: toLens.x,
                y: curDotPt ? curDotPt.y : fallbackY
            };

            if (nextItem?.dotEl) {
                nextItem.dotEl.classList.add('is-handoff');
                beadFlightState.handoffEls.add(nextItem.dotEl);
                beadFlightState.inHandoffTimer = setTimeout(() => {
                    beadFlightState.inHandoffTimer = null;
                    nextItem.dotEl.classList.remove('is-handoff');
                    beadFlightState.handoffEls.delete(nextItem.dotEl);
                }, 350);
            }

            // Spegne subito la lente precedente mentre la nuova sfera scende/sale dritta nel semaforo
            applySemaphoreVisuals(refs, null, { isNumeric, isChronoLive: isRunningHere });

            const inFrames = buildStraightVerticalBeadKeyframes(fromDot, toLens, { mode: 'in' });
            launchBeadAnimation(refs.beadIn, nextColor, inFrames, 360);

            const targetCatIdx = nextIdx;
            beadFlightState.pendingIgniteCatIdx = targetCatIdx;
            beadFlightState.pendingIgniteColor = nextColor;
            beadFlightState.igniteTimer = setTimeout(() => {
                beadFlightState.igniteTimer = null;
                beadFlightState.pendingIgniteCatIdx = -1;
                beadFlightState.pendingIgniteColor = null;
                if (!habitatRuntime.mounted || !habitatRuntime.refs) return;
                if (appState.activeCategoryIndex !== targetCatIdx) return;
                applySemaphoreVisuals(habitatRuntime.refs, nextColor, { isNumeric, isChronoLive: isRunningHere });
            }, 275);

            return true;
        }
    }

    return false;
}

function applySemaphoreVisuals(refs, activeSemColor, { isNumeric = false, isChronoLive = false } = {}) {
    refs.chassis?.classList.toggle('is-auto', isNumeric);
    refs.chassis?.classList.toggle('is-chrono-live', isChronoLive);
    refs.semCap?.classList.toggle('is-auto', isNumeric);
    refs.semCap?.classList.toggle('is-chrono-live', isChronoLive);
    refs.semCapBot?.classList.toggle('is-auto', isNumeric);
    refs.semCapBot?.classList.toggle('is-chrono-live', isChronoLive);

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
}

function syncActiveChronoTickUI({ animateFlip = true } = {}) {
    if (!chronoState.running || !habitatRuntime.mounted || !habitatRuntime.refs) return;
    const refs = habitatRuntime.refs;
    const activeCat = getActiveCategories()[appState.activeCategoryIndex];
    const viewingRunning = Boolean(
        activeCat &&
        activeCat.type === 'numeric' &&
        isChronoRunningFor(appState.selectedDate, activeCat.id)
    );
    if (!viewingRunning) return;

    const totalSec = getLiveChronoTotalSeconds(appState.selectedDate, activeCat.id);
    if (totalSec === chronoState.lastRenderedSec) return;
    chronoState.lastRenderedSec = totalSec;

    if (!habitatRuntime.chronoSplitflap?.isFocused()) {
        habitatRuntime.chronoSplitflap?.setSeconds(totalSec, { animate: animateFlip });
        habitatRuntime.chronoSplitflap?.setInputValue(formatChronoEditableMinutes(totalSec));
    }
    habitatRuntime.chronoSplitflap?.setRunning(true);

    const liveMin = totalSec / 60;
    const semColor = totalSec > 0 ? getNumericSemaphoreColor(activeCat, liveMin) : null;
    applySemaphoreVisuals(refs, semColor, { isNumeric: true, isChronoLive: true });
    applyThresholdScaleUI(refs, activeCat, semColor);

    if (refs.timeMinus) {
        refs.timeMinus.disabled = totalSec <= 0;
    }

    // Reazione discreta di Oneto + leggero segnale sonoro quando il cronometro supera una soglia!
    if (semColor !== chronoState.lastSemColor) {
        chronoState.lastSemColor = semColor;
        if (semColor) {
            playSound(`lens-${semColor}`);
            setOnetoPose({ gazeX: -2.2, gazeY: -0.6, headRot: -2.4, holdMs: 1100 });
            triggerOnetoEarFlick('left');
        }
    }
}

async function stopActiveChrono({ silent = false } = {}) {
    if (!chronoState.running) return null;

    const targetDate = chronoState.entryDate;
    const targetCatId = chronoState.categoryId;
    const elapsed = Math.max(0, Math.round((Date.now() - chronoState.startedAtMs) / 1000));
    const totalSec = Math.max(0, chronoState.baseSeconds + elapsed);

    clearInterval(chronoState.tickTimer);
    chronoState.tickTimer = null;
    chronoState.running = false;
    chronoState.categoryId = null;
    chronoState.entryDate = null;
    chronoState.startedAtMs = 0;
    chronoState.lastRenderedSec = -1;
    chronoState.lastSemColor = null;

    chronoState.secondsByKey.set(getChronoKey(targetDate, targetCatId), totalSec);
    const savedMin = secondsToSavedMinutes(totalSec);

    if (!silent) {
        playFeedback('chrono-stop');
    }

    await saveCellValue(targetDate, targetCatId, {
        value_color: null,
        value_num: savedMin,
        silentFeedback: true
    });
    return { totalSec, savedMin };
}

async function startChronoFor(dateStr, cat) {
    if (!cat || cat.type !== 'numeric') return;
    if (chronoState.running) {
        await stopActiveChrono({ silent: true });
    }

    const baseSec = getLiveChronoTotalSeconds(dateStr, cat.id);
    chronoState.running = true;
    chronoState.categoryId = cat.id;
    chronoState.entryDate = dateStr;
    chronoState.baseSeconds = baseSec;
    chronoState.startedAtMs = Date.now();
    chronoState.lastRenderedSec = -1;
    chronoState.lastSemColor = baseSec > 0 ? getNumericSemaphoreColor(cat, baseSec / 60) : null;

    clearInterval(chronoState.tickTimer);
    chronoState.tickTimer = setInterval(() => {
        syncActiveChronoTickUI({ animateFlip: true });
    }, 250);

    playFeedback('chrono-start');

    if (habitatRuntime.mounted) {
        updateHabitatStage({ syncWheel: false });
        syncActiveChronoTickUI({ animateFlip: false });
    }
}

function triggerPhysicalButtonStroke(btnEl = null) {
    const btn = btnEl || habitatRuntime.refs?.chronoFloorBtn;
    if (!btn) return;
    btn.classList.add('is-pressing');
    clearTimeout(chronoPressTimer);
    chronoPressTimer = setTimeout(() => {
        chronoPressTimer = null;
        btn.classList.remove('is-pressing');
    }, 180);
}

function handleChronoFloorButtonClick() {
    const activeCat = getActiveCategories()[appState.activeCategoryIndex];
    if (!activeCat || activeCat.type !== 'numeric') return;

    const targetDate = appState.selectedDate;
    const targetCat = activeCat;
    playFeedback('tick');

    requestOnetoPressChronoButton(() => {
        triggerPhysicalButtonStroke();
        if (isChronoRunningFor(targetDate, targetCat.id)) {
            stopActiveChrono({ silent: false });
        } else {
            startChronoFor(targetDate, targetCat);
        }
    });
}

export function teardownHabitatRuntime() {
    flushHabitatNoteSave({ playAudio: false });
    if (chronoState.running) {
        stopActiveChrono({ silent: true });
    }
    clearInterval(chronoState.tickTimer);
    chronoState.tickTimer = null;
    clearTimeout(chronoPressTimer);
    chronoPressTimer = null;
    cancelLightBeadFlight({ hideBeads: false });
    beadFlightState.lastCatIdx = -1;
    beadFlightState.lastDate = '';
    beadFlightState.lastSemColor = null;
    beadFlightState.lastFlightMs = 0;
    if (habitatRuntime.splitflap) {
        try { habitatRuntime.splitflap.destroy(); } catch (_) {}
        habitatRuntime.splitflap = null;
    }
    if (habitatRuntime.chronoSplitflap) {
        try { habitatRuntime.chronoSplitflap.destroy(); } catch (_) {}
        habitatRuntime.chronoSplitflap = null;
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

export function mountHabitatStage(container) {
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

                <!-- Sfere di luce GPU-only per ingresso/uscita dritta sull'asse del semaforo -->
                <div class="hab-light-bead" id="hab-bead-in" aria-hidden="true"></div>
                <div class="hab-light-bead" id="hab-bead-out" aria-hidden="true"></div>

                <!-- Binario verticale bollini allineato sull'asse centrale del semaforo -->
                <div class="sem-dot-rail" id="sem-dot-rail" aria-hidden="true">
                    <span class="sem-rail-guide top" aria-hidden="true"></span>
                    <span class="sem-rail-guide bot" aria-hidden="true"></span>
                </div>

                <!-- Cartellone Cronometro Split-Flap (unico display cliccabile e modificabile, centrato sopra il semaforo) -->
                <div class="hab-time-bar is-hidden" id="hab-time-bar" role="group" aria-label="Cronometro e soglie">
                    <div class="chrono-sf-mount" id="chrono-splitflap-mount"></div>
                    <div class="hab-time-thresholds" id="hab-time-thresholds" aria-label="Soglie semaforo">
                        <span class="chrono-th-band" data-band="red"><i class="chrono-th-dot red"></i><span id="th-red-label">&lt;15</span></span>
                        <span class="chrono-th-band" data-band="yellow"><i class="chrono-th-dot yellow"></i><span id="th-yellow-label">15–29</span></span>
                        <span class="chrono-th-band" data-band="green"><i class="chrono-th-dot green"></i><span id="th-green-label">≥30</span></span>
                    </div>
                </div>

                <!-- COLONNA SINISTRA: SEMAFORO 3D MONOLITICO A PARETE (PORTE SUPERIORE E INFERIORE SULL'ASSE) -->
                <div class="semaphore-tower-anchor" id="semaphore-tower-anchor">
                    <div class="semaphore-head-wrap">
                        <div class="semaphore-cap top" id="semaphore-cap" aria-hidden="true"></div>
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
                        <div class="semaphore-cap bot" id="semaphore-cap-bot" aria-hidden="true"></div>
                    </div>
                </div>

                <!-- COLONNA DESTRA: RUOTA INVISIBILE CATEGORIE (ELEMENTO COMPLETAMENTE TRASPARENTE) -->
                <div class="hab-right-panel" id="hab-right-panel">
                    <span class="cat-wheel-needle" aria-hidden="true"></span>
                    <div class="cat-wheel-dial" id="cat-wheel-dial" role="listbox" aria-label="Ruota categorie"></div>
                </div>

                <!-- PULSANTIERA INDUSTRIALE A 3 TASTI CHE EMERGE DAL MARCIAPIEDE (−5 | PLAY/PAUSA | +5) -->
                <div class="chrono-floor-dock is-retracted" id="chrono-floor-dock" role="group" aria-label="Comandi cronometro">
                    <div class="chrono-floor-mask">
                        <div class="chrono-floor-deck">
                            <span class="deck-rivet l" aria-hidden="true"></span>
                            <span class="deck-rivet r" aria-hidden="true"></span>

                            <button type="button" class="chrono-key chrono-key-step" id="hab-time-minus" aria-label="Diminuisci di 5 minuti">
                                <span class="chrono-key-cap">
                                    <span class="chrono-key-glyph">−5</span>
                                </span>
                            </button>

                            <button type="button" class="chrono-key chrono-key-play" id="chrono-floor-btn"
                                    aria-label="Avvia cronometro" aria-pressed="false">
                                <span class="chrono-key-cap">
                                    <span class="chrono-play-icon" aria-hidden="true"></span>
                                </span>
                            </button>

                            <button type="button" class="chrono-key chrono-key-step" id="hab-time-plus" aria-label="Aumenta di 5 minuti">
                                <span class="chrono-key-cap">
                                    <span class="chrono-key-glyph">+5</span>
                                </span>
                            </button>
                        </div>
                    </div>
                    <div class="chrono-floor-slot" aria-hidden="true"></div>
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
        rightPanel: document.getElementById('hab-right-panel'),
        semDotRail: document.getElementById('sem-dot-rail'),
        beadIn: document.getElementById('hab-bead-in'),
        beadOut: document.getElementById('hab-bead-out'),
        dayTrack: dayTrackEl,
        daySlots,
        catWheelDial: document.getElementById('cat-wheel-dial'),
        monthLabel: document.getElementById('timeline-month-label'),
        jumpTodayBtn: document.getElementById('day-jump-today'),
        semCap: document.getElementById('semaphore-cap'),
        semCapBot: document.getElementById('semaphore-cap-bot'),
        chassis: document.getElementById('semaphore-chassis'),
        timeBar: document.getElementById('hab-time-bar'),
        timeMinus: document.getElementById('hab-time-minus'),
        timePlus: document.getElementById('hab-time-plus'),
        thRedLabel: document.getElementById('th-red-label'),
        thYellowLabel: document.getElementById('th-yellow-label'),
        thGreenLabel: document.getElementById('th-green-label'),
        thresholdBands: Array.from(document.querySelectorAll('#hab-time-thresholds .chrono-th-band')),
        chronoFloorDock: document.getElementById('chrono-floor-dock'),
        chronoFloorBtn: document.getElementById('chrono-floor-btn'),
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
            playFeedback('flap');
        },
        onOpenOverflow: () => {
            flushHabitatNoteSave({ playAudio: false });
            playFeedback('action');
            openDailyNoteModal();
        }
    });

    habitatRuntime.chronoSplitflap = createChronoSplitFlapController(
        document.getElementById('chrono-splitflap-mount'),
        {
            prefersReducedMotion,
            onInputFocus: (inputEl) => {
                playFeedback('tick');
                const cat = getActiveCategories()[appState.activeCategoryIndex];
                if (!cat || cat.type !== 'numeric') return;
                const totalSec = getLiveChronoTotalSeconds(appState.selectedDate, cat.id);
                inputEl.value = formatChronoEditableMinutes(totalSec);
            },
            onInputPreview: (rawVal) => {
                const cat = getActiveCategories()[appState.activeCategoryIndex];
                if (!cat || cat.type !== 'numeric') return;
                const previewSec = parseChronoInputToSeconds(rawVal);
                habitatRuntime.chronoSplitflap?.setSeconds(previewSec, { animate: true });
                const semCol = previewSec > 0 ? getNumericSemaphoreColor(cat, previewSec / 60) : null;
                applySemaphoreVisuals(habitatRuntime.refs, semCol, {
                    isNumeric: true,
                    isChronoLive: isChronoRunningFor(appState.selectedDate, cat.id)
                });
                applyThresholdScaleUI(habitatRuntime.refs, cat, semCol);
            },
            onInputCancel: (inputEl) => {
                const cat = getActiveCategories()[appState.activeCategoryIndex];
                if (!cat || cat.type !== 'numeric') return;
                const prevSec = getLiveChronoTotalSeconds(appState.selectedDate, cat.id);
                inputEl.value = formatChronoEditableMinutes(prevSec);
                habitatRuntime.chronoSplitflap?.setSeconds(prevSec, { animate: false });
                updateHabitatStage({ syncWheel: false });
            },
            onInputCommit: async (rawVal) => {
                const cat = getActiveCategories()[appState.activeCategoryIndex];
                if (!cat || cat.type !== 'numeric') return;
                const prevSec = getLiveChronoTotalSeconds(appState.selectedDate, cat.id);
                const nextSec = parseChronoInputToSeconds(rawVal);
                const nextVal = secondsToSavedMinutes(nextSec);

                if (isChronoRunningFor(appState.selectedDate, cat.id)) {
                    chronoState.baseSeconds = nextSec;
                    chronoState.startedAtMs = Date.now();
                    chronoState.lastRenderedSec = -1;
                    playFeedback(nextSec === 0 ? 'clear' : (nextSec >= prevSec ? 'chrono-up' : 'chrono-down'));
                    syncActiveChronoTickUI({ animateFlip: true });
                    return;
                }

                if (nextSec === prevSec) {
                    updateHabitatStage({ syncWheel: false });
                    return;
                }

                chronoState.secondsByKey.set(getChronoKey(appState.selectedDate, cat.id), nextSec);
                await saveCellValue(appState.selectedDate, cat.id, {
                    value_color: null,
                    value_num: nextVal,
                    feedbackKind: nextVal === null ? 'clear' : (nextSec >= prevSec ? 'chrono-up' : 'chrono-down')
                });
            }
        }
    );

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
// SELETTORE CILINDRICO 3D VERTICALE DELLE CATEGORIE
// ============================================================================
function getCategoryWheelMetrics() {
    const chW = habitatRuntime.chamberW || 390;
    const chH = habitatRuntime.chamberH || 580;
    const isShort = (chW / Math.max(1, chH)) > 1.15;
    const dialH = habitatRuntime.dialH || (isShort ? Math.max(96, Math.min(176, chH * 0.58)) : Math.max(195, Math.min(512, chH * 0.72)));
    const radius = isShort ? Math.max(58, dialH * 0.54) : Math.max(118, dialH * 0.59);
    const perspective = radius * 2.2;
    const stepDeg = isShort ? 44 : 39;
    const maxAngleDeg = isShort ? 76 : 88;
    const stepRad = (stepDeg * Math.PI) / 180;
    const slotSpan = Math.max(54, Math.min(132, radius * stepRad * 0.82));
    return { chW, chH, dialH, isShort, radius, perspective, stepDeg, maxAngleDeg, slotSpan };
}

function setWheelSpinning(active) {
    const next = Boolean(active);
    if (habitatRuntime.wheelSpinning === next) return;
    habitatRuntime.wheelSpinning = next;
    habitatRuntime.refs?.catWheelDial?.classList.toggle('is-spinning', next);
    habitatRuntime.refs?.rightPanel?.classList.toggle('is-spinning', next);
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
    const fadeRange = maxAngleDeg > 80 ? 16 : 20;
    const fadeStart = maxAngleDeg - fadeRange;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const { el, metaEl, dotEl } = item;
        const delta = i - pos;
        const angleDeg = -delta * stepDeg;
        const absAngle = Math.abs(angleDeg);

        if (absAngle >= maxAngleDeg) {
            if (!item.hidden) {
                el.style.opacity = '0';
                el.style.visibility = 'hidden';
                el.style.pointerEvents = 'none';
                if (dotEl) {
                    dotEl.style.opacity = '0.000';
                    item.dotOpacityStr = '0.000';
                }
                item.hidden = true;
            }
            continue;
        }

        const rad = (angleDeg * Math.PI) / 180;
        const cosA = Math.max(0, Math.cos(rad));
        const sinA = Math.sin(rad);
        const absD = Math.abs(delta);
        const z3d = radius * (cosA - 1);
        const projScale = perspective / (perspective - z3d);
        const dyPx = -radius * sinA * projScale;

        // Attenuazione ottica cilindrica: centro pieno (1.0), adiacenti nitidi (±1), bordo curvo visibile (±2)
        const horizonFade = absAngle > fadeStart
            ? Math.max(0, (maxAngleDeg - absAngle) / fadeRange)
            : 1;
        const opacity = Math.pow(cosA, 1.25) * (0.55 + 0.45 * Math.pow(cosA, 5)) * horizonFade;
        const metaOpacity = Math.max(0, 1 - absD * 2.2);
        const zLayer = 10 - Math.min(9, Math.round(absD * 3));

        // Bollino sul binario del semaforo: sparisce esattamente al bordo del semaforo (absD ~0.62) e riappare pulito a ±1
        let dotOpacity = 0;
        if (item.dotColor) {
            if (absD > 0.62 && absD < 1.55) {
                if (absD < 0.84) {
                    dotOpacity = (absD - 0.62) / 0.22;
                } else if (absD <= 1.22) {
                    dotOpacity = 1;
                } else {
                    dotOpacity = (1.55 - absD) / 0.33;
                }
            }
        }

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
        if (dotEl) {
            const dotScale = Math.max(0.76, Math.min(1, projScale));
            dotEl.style.transform = `translate3d(-50%, calc(-50% + ${dyPx.toFixed(1)}px), 0) scale(${dotScale.toFixed(3)})`;
            const dotOpStr = dotOpacity.toFixed(3);
            if (item.dotOpacityStr !== dotOpStr) {
                dotEl.style.opacity = dotOpStr;
                item.dotOpacityStr = dotOpStr;
            }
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
    const maxIdx = Math.max(0, getActiveCategories().length - 1);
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

function isSideSingleStepZone(clientX) {
    const stageEl = habitatRuntime.stageEl;
    const rect = stageEl?.getBoundingClientRect?.();
    const width = rect && rect.width > 0 ? rect.width : (habitatRuntime.stageW || window.innerWidth || 390);
    const left = rect && rect.width > 0 ? rect.left : 0;
    const relX = (clientX - left) / Math.max(1, width);
    return relX < 0.25 || relX > 0.75;
}

function computeSingleStepDragPos(startIdx, rawDy, slotSpan) {
    const rawDelta = -(rawDy / slotSpan);
    const absD = Math.abs(rawDelta);
    const clampedDelta = absD > 0.75
        ? Math.sign(rawDelta) * (0.75 + Math.tanh((absD - 0.75) * 1.1) * 0.35)
        : rawDelta;
    return startIdx + clampedDelta;
}

function resolveSingleStepTarget(startIdx, rawDy, velY, slotSpan, maxIdx) {
    const distThresh = Math.max(22, slotSpan * 0.34);
    const isFlick = Math.abs(velY) > 0.26 && Math.abs(rawDy) >= 14;
    const moved = Math.abs(rawDy) >= distThresh || isFlick;
    const step = moved ? (rawDy < 0 ? 1 : -1) : 0;
    return Math.max(0, Math.min(maxIdx, startIdx + step));
}

function applyLiveWheelPos(rawPos, liveSwitch = true) {
    const maxIdx = Math.max(0, getActiveCategories().length - 1);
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
        playFeedback('wheel');
        updateHabitatStage({ reaction: dir > 0 ? 'cat-down' : 'cat-up', syncWheel: false, fastDrag: true });
    }
}

// ============================================================================
// EVENTI & GESTURE 2D DELL'HABITAT
// ============================================================================
function bindHabitatStaticEvents() {
    const refs = habitatRuntime.refs;

    refs.jumpTodayBtn?.addEventListener('click', () => {
        if (appState.selectedDate !== getTodayStr()) {
            flushHabitatNoteSave({ playAudio: false });
            habitatRuntime.splitflap?.blur();
            appState.selectedDate = getTodayStr();
            playFeedback('day');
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
            playFeedback('action');
            glideToTab('settings');
            return;
        }
        const itemBtn = ev.target.closest('[data-cat-idx]');
        if (!itemBtn) return;
        ev.stopPropagation();
        const idx = Number(itemBtn.dataset.catIdx);
        if (!Number.isFinite(idx)) return;
        if (idx === appState.activeCategoryIndex) {
            playFeedback('action');
            openHabitQuickPopover(itemBtn);
        } else {
            jumpToHabit(idx);
        }
    });

    // Drag con mouse direttamente sulla ruota invisibile (desktop: centro libero, lati ±1)
    let mDragActive = false;
    let mStartY = 0;
    let mStartPos = 0;
    let mStartIdx = 0;
    let mSingleStep = false;
    let mLastY = 0;
    let mLastTime = 0;
    let mVelY = 0;
    let mMoved = false;

    const onWheelMouseDown = (ev) => {
        if (ev.pointerType !== 'mouse' || ev.button !== 0 || getActiveCategories().length <= 1) return;
        mDragActive = true;
        mMoved = false;
        mStartY = ev.clientY;
        mLastY = ev.clientY;
        mLastTime = performance.now();
        mVelY = 0;
        mStartPos = habitatRuntime.wheelPos;
        mStartIdx = Math.round(habitatRuntime.wheelPos);
        mSingleStep = isSideSingleStepZone(ev.clientX);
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
        const nextPos = mSingleStep
            ? computeSingleStepDragPos(mStartIdx, dy, slotSpan)
            : mStartPos - (dy / slotSpan);
        scheduleWheelDragFrame(nextPos, true);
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
            const maxIdx = Math.max(0, getActiveCategories().length - 1);
            const dy = mLastY - mStartY;
            let target;
            if (mSingleStep) {
                target = resolveSingleStepTarget(mStartIdx, dy, mVelY, slotSpan, maxIdx);
            } else {
                const projected = Math.round(habitatRuntime.wheelPos + Math.max(-2.1, Math.min(2.1, velIdxPerSec * 0.17)));
                target = Math.max(0, Math.min(maxIdx, projected));
            }
            if (target !== appState.activeCategoryIndex) {
                const dir = target > appState.activeCategoryIndex ? 1 : -1;
                appState.activeCategoryIndex = target;
                playFeedback('wheel');
                updateHabitatStage({ reaction: dir > 0 ? 'cat-down' : 'cat-up', syncWheel: false });
            } else {
                updateHabitatStage({ syncWheel: false });
            }
            const velCap = mSingleStep ? 4.5 : 11;
            spinWheelTo(target, { initialVelocity: Math.max(-velCap, Math.min(velCap, velIdxPerSec)) });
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

    // Pulsante fisico del cronometro che emerge dal pavimento (Oneto si avvicina e lo preme!)
    refs.chronoFloorBtn?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        handleChronoFloorButtonClick();
    });

    const onVisibilityResume = () => {
        if (document.visibilityState === 'visible' && chronoState.running) {
            syncActiveChronoTickUI({ animateFlip: false });
        }
    };
    if (typeof document.addEventListener === 'function') {
        document.addEventListener('visibilitychange', onVisibilityResume);
        habitatRuntime.cleanupListeners.push(() => document.removeEventListener?.('visibilitychange', onVisibilityResume));
    }

    // Controlli permanenti per le categorie a tempo (sopra il semaforo: − / + di 5 in 5 + input diretto)
    const getActiveNumericCtx = () => {
        const cat = getActiveCategories()[appState.activeCategoryIndex];
        if (!cat || cat.type !== 'numeric') return null;
        const entry = getEntry(appState.selectedDate, cat.id);
        const curr = entry && entry.value_num !== null && entry.value_num !== undefined ? Number(entry.value_num) : 0;
        return { cat, curr };
    };

    refs.timeMinus?.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const ctx = getActiveNumericCtx();
        if (!ctx) return;
        if (isChronoRunningFor(appState.selectedDate, ctx.cat.id)) {
            const curSec = getLiveChronoTotalSeconds(appState.selectedDate, ctx.cat.id);
            if (curSec <= 0) return;
            triggerPhysicalButtonStroke(refs.timeMinus);
            const nextSec = Math.max(0, curSec - TIME_STEP * 60);
            chronoState.baseSeconds = nextSec;
            chronoState.startedAtMs = Date.now();
            chronoState.lastRenderedSec = -1;
            playFeedback(nextSec === 0 ? 'clear' : 'chrono-down');
            syncActiveChronoTickUI({ animateFlip: true });
            return;
        }
        if (ctx.curr <= 0) return;
        triggerPhysicalButtonStroke(refs.timeMinus);
        const rawNext = Number((ctx.curr - TIME_STEP).toFixed(2));
        const nextVal = rawNext <= 0 ? null : rawNext;
        chronoState.secondsByKey.set(getChronoKey(appState.selectedDate, ctx.cat.id), Math.max(0, Math.round((nextVal || 0) * 60)));
        await saveCellValue(appState.selectedDate, ctx.cat.id, {
            value_color: null,
            value_num: nextVal,
            feedbackKind: nextVal === null ? 'clear' : 'chrono-down'
        });
    });

    refs.timePlus?.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const ctx = getActiveNumericCtx();
        if (!ctx) return;
        triggerPhysicalButtonStroke(refs.timePlus);
        if (isChronoRunningFor(appState.selectedDate, ctx.cat.id)) {
            const curSec = getLiveChronoTotalSeconds(appState.selectedDate, ctx.cat.id);
            chronoState.baseSeconds = curSec + TIME_STEP * 60;
            chronoState.startedAtMs = Date.now();
            chronoState.lastRenderedSec = -1;
            playFeedback('chrono-up');
            syncActiveChronoTickUI({ animateFlip: true });
            return;
        }
        const nextVal = Number((ctx.curr + TIME_STEP).toFixed(2));
        chronoState.secondsByKey.set(getChronoKey(appState.selectedDate, ctx.cat.id), Math.round(nextVal * 60));
        await saveCellValue(appState.selectedDate, ctx.cat.id, {
            value_color: null,
            value_num: nextVal,
            feedbackKind: 'chrono-up'
        });
    });

    // Scorciatoie tastiera desktop (Frecce + 1/2/3 semaforo + +/-/Backspace quantitative)
    const onKeyDown = (ev) => {
        if (appState.activeTab !== 'today' || !appState.authenticated) return;
        if (!dom.modalBackdrop?.classList.contains('hidden') || !dom.popoverEl?.classList.contains('hidden')) return;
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
            if (ctx && (ctx.curr > 0 || isChronoRunningFor(appState.selectedDate, ctx.cat.id))) {
                if (isChronoRunningFor(appState.selectedDate, ctx.cat.id)) {
                    chronoState.baseSeconds = 0;
                    chronoState.startedAtMs = Date.now();
                    chronoState.lastRenderedSec = -1;
                    playFeedback('clear');
                    syncActiveChronoTickUI({ animateFlip: true });
                } else {
                    chronoState.secondsByKey.delete(getChronoKey(appState.selectedDate, ctx.cat.id));
                    saveCellValue(appState.selectedDate, ctx.cat.id, { value_color: null, value_num: null, feedbackKind: 'clear' });
                }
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
        !dom.modalBackdrop?.classList.contains('hidden') ||
        !dom.popoverEl?.classList.contains('hidden');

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

    // --- 1. TOUCH SWIPE (Smartphone: X = giorno, Y = centro ruota libera, lati scatto singolo ±1) ---
    let tStartX = 0;
    let tStartY = 0;
    let tStartTime = 0;
    let tLastY = 0;
    let tLastTime = 0;
    let tVelY = 0;
    let tWheelStartPos = 0;
    let tWheelStartIdx = 0;
    let tSingleStep = false;
    let tAxis = null;
    let tRawDx = 0;
    let tRawDy = 0;
    let tActive = false;
    let tDeadzone = 12;

    const onTouchStart = (ev) => {
        if (ev.touches.length !== 1 || isOverlayOpen() || isInputTarget(ev.target)) return;
        if (habitatRuntime.splitflap?.isFocused()) habitatRuntime.splitflap.blur();
        if (habitatRuntime.chronoSplitflap?.isFocused()) habitatRuntime.chronoSplitflap.blur();
        const touch = ev.touches[0];
        tStartX = touch.clientX;
        tStartY = touch.clientY;
        tLastY = touch.clientY;
        tStartTime = performance.now();
        tLastTime = tStartTime;
        tVelY = 0;
        tWheelStartPos = habitatRuntime.wheelPos;
        tWheelStartIdx = Math.round(habitatRuntime.wheelPos);
        tSingleStep = isSideSingleStepZone(touch.clientX);
        tAxis = null;
        tRawDx = 0;
        tRawDy = 0;
        const baseDim = Math.min(habitatRuntime.stageW, habitatRuntime.stageH) || 360;
        tDeadzone = ev.target?.closest?.('#semaphore-tower-anchor, #hab-time-bar, #chrono-floor-dock')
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
                tWheelStartIdx = Math.round(habitatRuntime.wheelPos);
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
            const nextPos = tSingleStep
                ? computeSingleStepDragPos(tWheelStartIdx, tRawDy, slotSpan)
                : tWheelStartPos - (tRawDy / slotSpan);
            scheduleWheelDragFrame(nextPos, true);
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
            const maxIdx = Math.max(0, getActiveCategories().length - 1);
            const velIdxPerSec = -(tVelY * 1000) / slotSpan;
            let target;
            if (tSingleStep) {
                target = resolveSingleStepTarget(tWheelStartIdx, tRawDy, tVelY, slotSpan, maxIdx);
            } else {
                const flickImpulse = Math.max(-2.1, Math.min(2.1, velIdxPerSec * 0.17));
                target = Math.round(habitatRuntime.wheelPos + flickImpulse);
                // Se gesto veloce breve non ha ancora superato metà scatto ma ha buona velocità
                if (target === Math.round(tWheelStartPos) && Math.abs(tVelY) > 0.32 && Math.abs(tRawDy) >= 14) {
                    target = Math.round(tWheelStartPos) + (tRawDy < 0 ? 1 : -1);
                }
                target = Math.max(0, Math.min(maxIdx, target));
            }

            if (target !== appState.activeCategoryIndex) {
                const dir = target > appState.activeCategoryIndex ? 1 : -1;
                appState.activeCategoryIndex = target;
                playFeedback('wheel');
                updateHabitatStage({ reaction: dir > 0 ? 'cat-down' : 'cat-up', syncWheel: false });
            } else {
                updateHabitatStage({ syncWheel: false });
            }
            const velCap = tSingleStep ? 4.5 : 11;
            spinWheelTo(target, { initialVelocity: Math.max(-velCap, Math.min(velCap, velIdxPerSec)) });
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
                if (nextIdx < 0 || nextIdx >= getActiveCategories().length) {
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
    const activeCats = getActiveCategories();
    if (activeCats.length <= 1) return;
    const nextIdx = appState.activeCategoryIndex + dir;
    if (nextIdx < 0 || nextIdx >= activeCats.length) return;
    appState.activeCategoryIndex = nextIdx;
    playFeedback('wheel');
    updateHabitatStage({ slideAxis: 'y', slideDir: dir, reaction: dir > 0 ? 'cat-down' : 'cat-up' });
}

function jumpToHabit(index) {
    const activeCats = getActiveCategories();
    if (index < 0 || index >= activeCats.length) return;
    if (index === appState.activeCategoryIndex) return;
    const dir = index > appState.activeCategoryIndex ? 1 : -1;
    appState.activeCategoryIndex = index;
    playFeedback('wheel');
    updateHabitatStage({ slideAxis: 'y', slideDir: dir, reaction: dir > 0 ? 'cat-down' : 'cat-up' });
}

function stepDay(dir) {
    const candidate = shiftDate(appState.selectedDate, dir);
    if (candidate > getTodayStr()) return;
    flushHabitatNoteSave({ playAudio: false });
    habitatRuntime.splitflap?.blur();
    appState.selectedDate = candidate;
    playFeedback('day');
    updateHabitatStage({ slideAxis: 'x', slideDir: dir, reaction: dir < 0 ? 'day-left' : 'day-right', animateNoteDay: true });
}

function jumpToDay(targetIso) {
    if (targetIso > getTodayStr() || targetIso === appState.selectedDate) return;
    flushHabitatNoteSave({ playAudio: false });
    habitatRuntime.splitflap?.blur();
    const dir = targetIso > appState.selectedDate ? 1 : -1;
    appState.selectedDate = targetIso;
    playFeedback('day');
    updateHabitatStage({ slideAxis: 'x', slideDir: dir, reaction: dir < 0 ? 'day-left' : 'day-right', animateNoteDay: true });
}

async function handleTowerLensClick(color) {
    const cat = getActiveCategories()[appState.activeCategoryIndex];
    if (!cat || cat.type !== 'semaphore') return;

    const existing = getEntry(appState.selectedDate, cat.id);
    const nextColor = existing?.value_color === color ? null : color;
    await saveCellValue(appState.selectedDate, cat.id, {
        value_color: nextColor,
        value_num: null,
        feedbackKind: nextColor ? `lens-${nextColor}` : 'clear'
    });
}

function animateSlideTransition(axis, dir) {
    const refs = habitatRuntime.refs;
    if (!refs || !dir || prefersReducedMotion()) return;

    const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
    if (axis === 'y') {
        const yFrom = dir > 0 ? '18%' : '-18%';
        if (refs.timeBar && !refs.timeBar.classList.contains('is-hidden')) {
            playSmoothAnim(refs.timeBar, [
                { opacity: 0.25, transform: `translate3d(-50%, ${yFrom}, 0)` },
                { opacity: 1,    transform: 'translate3d(-50%, 0, 0)' }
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
export function updateHabitatStage({ slideAxis = null, slideDir = 0, reaction = null, animateNoteDay = false, syncWheel = true, fastDrag = false } = {}) {
    const refs = habitatRuntime.refs;
    if (!habitatRuntime.mounted || !refs) return;

    const dateStr = appState.selectedDate;
    const cats = getActiveCategories();
    const allCats = appState.categories;
    if (appState.activeCategoryIndex >= cats.length) {
        appState.activeCategoryIndex = Math.max(0, cats.length - 1);
    }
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
                        for (let k = 0; k < allCats.length; k++) {
                            if (isEntryFilled(allCats[k], getEntry(iso, allCats[k].id))) {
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
            if (refs.semDotRail) {
                refs.semDotRail.innerHTML =
                    '<span class="sem-rail-guide top" aria-hidden="true"></span>' +
                    '<span class="sem-rail-guide bot" aria-hidden="true"></span>';
            }
        }
        refs.timeBar?.classList.add('is-hidden');
        refs.chronoFloorDock?.classList.add('is-retracted');
        setOnetoChronoButtonState(false);
        return;
    }

    const activeEntry = getEntry(dateStr, activeCat.id);

    // 3. SELETTORE CILINDRICO 3D CATEGORIE SULLA DESTRA + BINARIO BOLLINI CENTRALE AL SEMAFORO
    const listSig = cats.map(c => `${c.id}|${c.name}|${c.type}|${c.frequency}`).join(';;');
    const rebuiltWheel = listSig !== habitatRuntime.wheelListSig;
    if (rebuiltWheel && refs.catWheelDial) {
        habitatRuntime.wheelListSig = listSig;
        refs.catWheelDial.innerHTML = cats.map((c, idx) => {
            const trimmedName = (c.name || '').trim();
            const nameLen = trimmedName.length;
            const maxWordLen = trimmedName ? Math.max(...trimmedName.split(/\s+/).map(w => w.length)) : 0;
            const lenCls = (nameLen > 20 || maxWordLen >= 16)
                ? ' is-xlong'
                : ((nameLen > 11 || maxWordLen >= 12) ? ' is-long' : '');
            const modeLabel = c.type === 'numeric'
                ? 'A tempo'
                : (c.frequency === 'daily' ? 'Quotidiana' : 'Flessibile');
            return `
            <button type="button" class="cat-wheel-item" data-cat-idx="${idx}" role="option" aria-selected="false">
                <span class="cat-wheel-title-wrap">
                    <span class="cat-wheel-title${lenCls}">${escapeHtml(c.name)}</span>
                </span>
                <span class="cat-wheel-meta">
                    ${cats.length > 1 ? `<span class="cat-code">${idx + 1}/${cats.length}</span><span>·</span>` : ''}
                    <span class="${c.type === 'numeric' ? 'cat-mode-time' : ''}">${modeLabel}</span>
                </span>
            </button>
        `;
        }).join('');

        if (refs.semDotRail) {
            refs.semDotRail.innerHTML =
                '<span class="sem-rail-guide top" aria-hidden="true"></span>' +
                '<span class="sem-rail-guide bot" aria-hidden="true"></span>' +
                cats.map((_, idx) => `<span class="cat-wheel-status-dot" data-dot-idx="${idx}" aria-hidden="true"></span>`).join('');
        }
        const railDots = refs.semDotRail
            ? Array.from(refs.semDotRail.querySelectorAll('.cat-wheel-status-dot'))
            : [];

        habitatRuntime.wheelItems = Array.from(refs.catWheelDial.querySelectorAll('.cat-wheel-item')).map((el, idx) => ({
            el,
            metaEl: el.querySelector('.cat-wheel-meta'),
            dotEl: railDots[idx] || null,
            dotColor: '',
            dotOpacityStr: '',
            hidden: false,
            canTap: null,
            centered: null,
            selected: null,
            zLayer: null
        }));
    }

    // Aggiorna in-place il colore del pallino di stato giornaliero per ciascuna categoria sul cilindro
    if ((!fastDrag || rebuiltWheel) && habitatRuntime.wheelItems.length === cats.length) {
        for (let i = 0; i < cats.length; i++) {
            const c = cats[i];
            const item = habitatRuntime.wheelItems[i];
            const entry = getEntry(dateStr, c.id);
            let nextColor = '';
            if (c.type === 'semaphore' && entry?.value_color) {
                nextColor = entry.value_color;
            } else if (c.type === 'numeric' && isEntryFilled(c, entry)) {
                nextColor = getNumericSemaphoreColor(c, entry.value_num) || '';
            }
            if (item.dotColor !== nextColor) {
                item.dotColor = nextColor;
                if (item.dotEl) {
                    item.dotEl.className = nextColor ? `cat-wheel-status-dot ${nextColor}` : 'cat-wheel-status-dot';
                }
            }
        }
    }

    if (syncWheel) {
        spinWheelTo(appState.activeCategoryIndex, { immediate: rebuiltWheel });
    } else if (!fastDrag) {
        renderCategoryWheelFrame();
    }

    // 4. SEMAFORO 3D SEMPRE VISIBILE (MANUALE PER SEMAFORO, AUTOMATICO A TARGET PER CATEGORIE A TEMPO)
    const isNumeric = activeCat.type === 'numeric';
    const isRunningHere = isNumeric && isChronoRunningFor(dateStr, activeCat.id);
    const numVal = isNumeric && activeEntry && activeEntry.value_num !== null && activeEntry.value_num !== undefined && Number(activeEntry.value_num) > 0
        ? Number(activeEntry.value_num)
        : 0;
    const totalChronoSec = isNumeric ? getLiveChronoTotalSeconds(dateStr, activeCat.id) : 0;
    const liveMinutes = isRunningHere ? (totalChronoSec / 60) : numVal;

    const activeSemColor = isNumeric
        ? (liveMinutes > 0 ? getNumericSemaphoreColor(activeCat, liveMinutes) : null)
        : (activeEntry?.value_color || null);

    const prevCatIdx = beadFlightState.lastCatIdx;
    const prevDate = beadFlightState.lastDate;
    const prevSemColor = beadFlightState.lastSemColor;
    const nextCatIdx = appState.activeCategoryIndex;
    const didSwitchCategorySameDay = (
        !rebuiltWheel &&
        prevDate === dateStr &&
        prevCatIdx >= 0 &&
        prevCatIdx !== nextCatIdx
    );

    let deferredLensIgnite = false;
    if (didSwitchCategorySameDay) {
        deferredLensIgnite = runCategoryLightBeadTransfer({
            refs,
            prevIdx: prevCatIdx,
            nextIdx: nextCatIdx,
            prevColor: prevSemColor,
            nextColor: activeSemColor,
            isNumeric,
            isRunningHere
        });
    } else if (
        prevDate === dateStr &&
        beadFlightState.igniteTimer !== null &&
        beadFlightState.pendingIgniteCatIdx === nextCatIdx &&
        beadFlightState.pendingIgniteColor === activeSemColor
    ) {
        // Non interrompere la sfera in volo quando onTouchEnd rifinisce lo stesso cambio categoria appena avviato dal drag
        deferredLensIgnite = true;
    } else {
        cancelLightBeadFlight({ hideBeads: false });
    }

    beadFlightState.lastCatIdx = nextCatIdx;
    beadFlightState.lastDate = dateStr;
    beadFlightState.lastSemColor = activeSemColor;

    if (!deferredLensIgnite) {
        applySemaphoreVisuals(refs, activeSemColor, { isNumeric, isChronoLive: isRunningHere });
    }

    // Cartellone cronometro sopra il semaforo + pulsantiera 3 tasti dal pavimento (solo "A tempo")
    refs.timeBar?.classList.toggle('is-hidden', !isNumeric);
    refs.timeBar?.classList.toggle('is-running', isRunningHere);
    refs.chronoFloorDock?.classList.toggle('is-retracted', !isNumeric);
    refs.chronoFloorBtn?.classList.toggle('is-running', isRunningHere);
    refs.chronoFloorBtn?.setAttribute('aria-pressed', String(isRunningHere));
    refs.chronoFloorBtn?.setAttribute('aria-label', isRunningHere ? 'Metti in pausa cronometro' : 'Avvia cronometro');
    if (refs.chronoFloorBtn) refs.chronoFloorBtn.disabled = !isNumeric;
    if (refs.timePlus) refs.timePlus.disabled = !isNumeric;
    setOnetoChronoButtonState(isNumeric, 0.51);

    if (isNumeric) {
        if (!habitatRuntime.chronoSplitflap?.isFocused()) {
            habitatRuntime.chronoSplitflap?.setSeconds(totalChronoSec, { animate: !fastDrag });
            habitatRuntime.chronoSplitflap?.setInputValue(
                formatChronoEditableMinutes(totalChronoSec),
                `${activeCat.name} (${activeCat.unit || 'min'}) — tocca per modificare`
            );
        }
        habitatRuntime.chronoSplitflap?.setRunning(isRunningHere);
        applyThresholdScaleUI(refs, activeCat, activeSemColor);

        if (refs.timeMinus) {
            refs.timeMinus.disabled = isRunningHere ? totalChronoSec <= 0 : numVal <= 0;
        }
    } else if (habitatRuntime.chronoSplitflap?.isFocused()) {
        habitatRuntime.chronoSplitflap.blur();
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
    const popoverEl = dom.popoverEl;
    const popoverBackdrop = dom.popoverBackdrop;
    if (!popoverEl || !popoverBackdrop) return;

    const dateStr = appState.selectedDate;
    const activeCats = getActiveCategories();

    popoverEl.innerHTML = `
        <div class="popover-title">Categorie · ${escapeHtml(formatReadableDate(dateStr))}</div>
        <div class="popover-date">Seleziona per passare subito</div>
        <div class="cat-index-list">
            ${activeCats.map((c, idx) => {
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
    const modalBox = dom.modalBox;
    if (!modalBox) return;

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

async function saveCellValue(entryDate, categoryId, { value_color, value_num, feedbackKind = null, silentFeedback = false }) {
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
    if (!silentFeedback) {
        const resolvedFeedback = feedbackKind || (isEmpty ? 'clear' : (value_color ? `lens-${value_color}` : 'chrono-up'));
        playFeedback(resolvedFeedback);
    }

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
        playFeedback('warning');
        showToast('Errore di sincronizzazione con Supabase.');
    }
}
