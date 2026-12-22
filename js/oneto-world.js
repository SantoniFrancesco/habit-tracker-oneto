/**
 * ONETO L'OKAPI — MONDO CONTINUO SUL MARCIAPIEDE (ATTRAVERSA LE 3 SCHERMATE)
 * Gestisce posizionamento continuo, camminata organica, sbirciatine dal bordo,
 * reazioni al tocco sempre attive, evitamento vivo durante lo scroll verticale
 * (Storico & Impostazioni, coalesced in rAF senza calcoli pesanti) e micro-movimenti.
 */

import {
    ONETO_LOCAL_SPEED,
    ONETO_OFFSCREEN_BASE_SPEED,
    TAB_ORDER,
    appState,
    habitatRuntime,
    onetoWorld,
    shellRuntime
} from './state.js';
import { playSmoothAnim, prefersReducedMotion } from './ui.js';
import { playFeedback, playSound } from './audio.js';

const SCROLL_OBSTACLE_SELECTOR = [
    'button',
    'label.btn',
    'a',
    'input',
    'select',
    '.cat-manage-item',
    '.toggle-row',
    '.settings-account-row',
    '.settings-data-actions',
    '.settings-kicker',
    '.subview-title',
    '.hist-section-kicker',
    '.hist-month-nav',
    '.hist-matrix',
    '.chart-wrap',
    '.chart-stat',
    '.empty-state'
].join(', ');

const INTERACTIVE_OBSTACLE_RE = /^(BUTTON|A|INPUT|SELECT|LABEL)$/;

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
        const maxX = Math.max(0.47, 0.94 - wf);
        // Senza il palo del semaforo, Oneto può passeggiare liberamente su tutto il marciapiede dell'Habitat
        const minX = onetoWorld.chronoButtonActive
            ? Math.min(maxX, Math.max(0.66, (onetoWorld.chronoButtonX || 0.51) + 0.16))
            : 0.08;
        return { minX, maxX: Math.max(minX, maxX), wf };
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

function getOnetoEdgeWorldX(tabIdx, side) {
    const wf = Math.min(0.34, Math.max(0.14, onetoWorld.walkerW / Math.max(1, onetoWorld.stageW)));
    // Affaccio generoso (~48% visibile: orecchio, occhio curioso e bordo del muso)
    return side > 0
        ? (tabIdx + 1.0 - wf * 0.48)
        : (tabIdx - wf * 0.52);
}

function clearOnetoWalkPause() {
    clearTimeout(onetoWorld.walkPauseTimer);
    onetoWorld.walkPauseTimer = null;
    onetoWorld.walkPauseX = null;
    onetoWorld.walkPauseDone = false;
    onetoWorld.isWalkPaused = false;
}

function planOnetoMidWalkPause(startX, targetX) {
    clearOnetoWalkPause();
    const dist = Math.abs(targetX - startX);
    if (dist < 0.18 || prefersReducedMotion()) return;
    // Su camminate medie o lunghe, spesso fa una sosta spontanea con saltello o guardata curiosa
    const chance = dist >= 0.48 ? 0.72 : 0.45;
    if (Math.random() < chance) {
        onetoWorld.walkPauseX = startX + (targetX - startX) * randRange(0.32, 0.65);
        onetoWorld.walkPauseDone = false;
    }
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
    clearOnetoWalkPause();
}

// ============================================================================
// EVITAMENTO COLLISIONI DURING SCROLL VERTICALE (STORICO & IMPOSTAZIONI)
// Snapshot in coordinate di contenuto una sola volta -> zero reflow in scroll!
// ============================================================================
function getScrollablePaneForTab(tabName) {
    if (tabName === 'history') return shellRuntime.panes?.history || null;
    if (tabName === 'settings') return shellRuntime.panes?.settings || null;
    return null;
}

function snapshotPaneObstacles(pane) {
    if (!pane) return null;
    const paneRect = pane.getBoundingClientRect();
    if (!paneRect || paneRect.width <= 0 || paneRect.height <= 0) return null;

    const scrollTop = pane.scrollTop || 0;
    const nodes = pane.querySelectorAll(SCROLL_OBSTACLE_SELECTOR);
    const boxes = [];

    for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        const r = el.getBoundingClientRect();
        if (!r || r.width < 2 || r.height < 2) continue;
        boxes.push({
            x0: r.left - paneRect.left,
            x1: r.right - paneRect.left,
            y0: r.top - paneRect.top + scrollTop,
            y1: r.bottom - paneRect.top + scrollTop,
            interactive: INTERACTIVE_OBSTACLE_RE.test(el.tagName)
        });
    }

    const entry = {
        paneW: paneRect.width,
        paneH: paneRect.height,
        scrollHeight: pane.scrollHeight || 0,
        boxes
    };
    onetoWorld.obstacleCache.set(pane, entry);
    return entry;
}

function getCachedPaneObstacles(pane) {
    if (!pane) return null;
    const cached = onetoWorld.obstacleCache.get(pane);
    const curScrollH = pane.scrollHeight || 0;
    if (cached && cached.scrollHeight === curScrollH && cached.paneW > 0 && cached.paneH > 0) {
        return cached;
    }
    return snapshotPaneObstacles(pane);
}

function applyOnetoCrouch(active, side = 1) {
    const walker = onetoWorld.walker;
    const dodgeEl = onetoWorld.dodgeEl;
    if (!walker || !dodgeEl) return;

    const wasCrouch = walker.classList.contains('is-dodging-crouch');
    walker.classList.toggle('is-dodging-crouch', active);

    if (active) {
        walker.classList.remove('is-dodging-edge', 'dodge-left', 'dodge-right');
        // Si accuccia sul posto sulle zampe senza mai sprofondare sotto il marciapiede
        dodgeEl.style.setProperty('--dodge-sx', '1.04');
        dodgeEl.style.setProperty('--dodge-sy', '0.80');
        walker.style.setProperty('--dodge-rot', `${side * 2.6}deg`);
        if (!wasCrouch) {
            triggerOnetoEarFlick(side < 0 ? 'right' : 'left');
            setOnetoPose({ gazeX: -side * 1.1, gazeY: -1.6, headRot: side * 3.0, headTy: 5.5, holdMs: 0 });
        }
    } else {
        dodgeEl.style.setProperty('--dodge-sx', '1');
        dodgeEl.style.setProperty('--dodge-sy', '1');
        walker.style.setProperty('--dodge-rot', '0deg');
        if (wasCrouch && !onetoWorld.walking && !onetoWorld.isPeeking) {
            triggerOnetoEarFlick(side < 0 ? 'left' : 'right');
            setOnetoPose({ gazeX: 0, gazeY: 0, headRot: 0, headTy: 0, holdMs: 650 });
        }
    }
}

function settleOnetoAtEdgePeek(side = 1) {
    const walker = onetoWorld.walker;
    if (!walker) return;
    applyOnetoCrouch(false, side);
    onetoWorld.dodgeMode = 'edge';
    onetoWorld.dodgeSide = side;
    walker.classList.remove('lean-left', 'lean-right', 'dodge-left', 'dodge-right');
    walker.classList.add('is-dodging-edge', side < 0 ? 'dodge-left' : 'dodge-right');
    triggerOnetoEarFlick(side > 0 ? 'left' : 'right');
    setOnetoPose({ gazeX: -side * 2.2, gazeY: -0.45, headRot: -side * 4.8, headTy: 0, holdMs: 0 });
}

function clearOnetoEdgePeekVisual() {
    onetoWorld.walker?.classList.remove('is-dodging-edge', 'dodge-left', 'dodge-right');
}

function walkOnetoToDodgeEdge(tabIdx, side, { allowMidPause = true } = {}) {
    if (!onetoWorld.mounted || !onetoWorld.walker) return;

    applyOnetoCrouch(false, side);
    clearOnetoEdgePeekVisual();
    onetoWorld.dodgeMode = 'edge';
    onetoWorld.dodgeSide = side;

    const targetX = getOnetoEdgeWorldX(tabIdx, side);
    const dist = Math.abs(targetX - onetoWorld.x);

    if (dist < 0.015 || prefersReducedMotion()) {
        stopOnetoWalkTimers();
        clearOnetoPeekState();
        onetoWorld.dodgeGoal = null;
        onetoWorld.walking = false;
        onetoWorld.isTravel = false;
        onetoWorld.dir = 0;
        onetoWorld.x = targetX;
        onetoWorld.targetX = targetX;
        syncOnetoScreenPosition();
        settleOnetoAtEdgePeek(side);
        return;
    }

    stopOnetoWalkTimers();
    clearOnetoPeekState();
    onetoWorld.dodgeGoal = 'edge';
    onetoWorld.targetTab = tabIdx;
    onetoWorld.targetX = targetX;
    onetoWorld.dir = targetX >= onetoWorld.x ? 1 : -1;
    onetoWorld.isTravel = false;

    // Camminata standard lenta e rilassata (mai scivolata!)
    const speed = randRange(ONETO_LOCAL_SPEED * 0.80, ONETO_LOCAL_SPEED * 1.04);
    onetoWorld.visibleSpeed = speed;
    applyOnetoStrideTempo(speed);

    if (allowMidPause) {
        planOnetoMidWalkPause(onetoWorld.x, targetX);
    }

    onetoWorld.walking = true;
    onetoWorld.lastTs = performance.now();
    syncOnetoScreenPosition();
    ensureOnetoWalkDriver();
}

function walkOnetoBackFromEdge(tabIdx) {
    if (!onetoWorld.mounted || !onetoWorld.walker) return;

    const pane = getScrollablePaneForTab(TAB_ORDER[tabIdx]);
    const cached = pane ? getCachedPaneObstacles(pane) : null;
    const { minX, maxX } = getOnetoTabBounds(tabIdx);

    // Sceglie una posizione libera sul marciapiede per il rientro
    let targetX = getOnetoRestingWorldX(tabIdx);
    if (cached && cached.boxes.length > 0) {
        const curHit = measureOnetoOverlapAtWorldX(pane, cached, targetX, tabIdx);
        if (curHit.hitInteractive || curHit.maxOverlap > 0) {
            let foundClear = null;
            for (let attempt = 0; attempt < 5; attempt++) {
                const candidateRatio = pickFreshSpotRatio(onetoWorld.spotRatioByTab[tabIdx] ?? 0.5, 0.22);
                const candidateX = minX + candidateRatio * (maxX - minX);
                const hit = measureOnetoOverlapAtWorldX(pane, cached, candidateX, tabIdx);
                if (!hit.hitInteractive && hit.maxOverlap === 0) {
                    onetoWorld.spotRatioByTab[tabIdx] = candidateRatio;
                    foundClear = candidateX;
                    break;
                }
            }
            if (foundClear === null) return; // Tutto occupato: resta affacciato al lato
            targetX = foundClear;
        }
    }

    clearOnetoEdgePeekVisual();
    applyOnetoCrouch(false);
    onetoWorld.dodgeMode = 'none';
    onetoWorld.manualEdgeLock = false;

    const dist = Math.abs(targetX - onetoWorld.x);
    if (dist < 0.015 || prefersReducedMotion()) {
        stopOnetoWalkTimers();
        onetoWorld.dodgeGoal = null;
        onetoWorld.walking = false;
        onetoWorld.isTravel = false;
        onetoWorld.dir = 0;
        onetoWorld.x = targetX;
        onetoWorld.targetX = targetX;
        syncOnetoScreenPosition();
        setOnetoPose({ gazeX: 0, gazeY: 0, headRot: 0, headTy: 0, holdMs: 500 });
        return;
    }

    stopOnetoWalkTimers();
    clearOnetoPeekState();
    onetoWorld.dodgeGoal = 'reenter';
    onetoWorld.targetTab = tabIdx;
    onetoWorld.targetX = targetX;
    onetoWorld.dir = targetX >= onetoWorld.x ? 1 : -1;
    onetoWorld.isTravel = false;

    const speed = randRange(ONETO_LOCAL_SPEED * 0.80, ONETO_LOCAL_SPEED * 1.04);
    onetoWorld.visibleSpeed = speed;
    applyOnetoStrideTempo(speed);
    planOnetoMidWalkPause(onetoWorld.x, targetX);

    onetoWorld.walking = true;
    onetoWorld.lastTs = performance.now();
    syncOnetoScreenPosition();
    ensureOnetoWalkDriver();
}

function startOnetoMidWalkPause() {
    if (!onetoWorld.mounted || !onetoWorld.walker) return;
    if (onetoWorld.walkRafId) {
        cancelAnimationFrame(onetoWorld.walkRafId);
        onetoWorld.walkRafId = null;
    }
    onetoWorld.x = onetoWorld.walkPauseX;
    onetoWorld.walking = false;
    onetoWorld.isWalkPaused = true;
    onetoWorld.walkPauseDone = true;
    onetoWorld.lastTs = 0;
    syncOnetoScreenPosition();

    const roll = Math.random();
    let pauseMs;
    if (roll < 0.55) {
        // Breve sosta + saltello giocoso + riparte!
        triggerOnetoSingleHop();
        triggerOnetoEarFlick('both');
        onetoWorld.walker.classList.add('is-happy');
        clearTimeout(onetoWorld.happyTimer);
        onetoWorld.happyTimer = setTimeout(() => onetoWorld.walker?.classList.remove('is-happy'), 720);
        setOnetoPose({ gazeX: 0, gazeY: -0.9, headRot: randRange(-3.0, 3.0), headTy: 0, holdMs: 650 });
        pauseMs = Math.round(randRange(540, 860));
    } else if (roll < 0.80) {
        // Sosta curiosa con battito di palpebre e piccolo saltello prima di ripartire
        triggerOnetoBlink(true);
        triggerOnetoEarFlick(onetoWorld.dir > 0 ? 'right' : 'left');
        setOnetoPose({ gazeX: onetoWorld.dir * 1.6, gazeY: -1.1, headRot: onetoWorld.dir * 3.2, headTy: 0, holdMs: 750 });
        setTimeout(() => {
            if (onetoWorld.isWalkPaused && onetoWorld.mounted) triggerOnetoSingleHop();
        }, 280);
        pauseMs = Math.round(randRange(760, 1080));
    } else {
        // Pausa tranquilla guardandosi intorno
        triggerOnetoEarFlick('both');
        setOnetoPose({ gazeX: -onetoWorld.dir * 1.8, gazeY: -0.4, headRot: -onetoWorld.dir * 2.5, headTy: 0, holdMs: 650 });
        pauseMs = Math.round(randRange(620, 960));
    }

    clearTimeout(onetoWorld.walkPauseTimer);
    onetoWorld.walkPauseTimer = setTimeout(() => {
        onetoWorld.walkPauseTimer = null;
        if (!onetoWorld.mounted || !onetoWorld.isWalkPaused) return;
        onetoWorld.isWalkPaused = false;
        onetoWorld.walking = true;
        onetoWorld.lastTs = performance.now();
        syncOnetoScreenPosition();
        ensureOnetoWalkDriver();
    }, pauseMs);
}

function measureOnetoOverlapAtWorldX(pane, cached, worldX, tabIdx, extraPad = 0) {
    const sw = onetoWorld.stageW || cached.paneW || 390;
    const w = onetoWorld.walkerW || 88;
    const relX = worldX - tabIdx;
    if (relX < -0.5 || relX > 1.35) {
        return { inView: false, hitInteractive: false, maxOverlap: 0, bodyH: w * 0.86, nearestSide: 1 };
    }

    const baseLeft = relX * sw;
    const oX0 = baseLeft + w * 0.10 - 8 - extraPad;
    const oX1 = baseLeft + w * 0.90 + 8 + extraPad;
    const bodyH = Math.max(42, w * 0.86);
    const scrollTop = pane.scrollTop || 0;
    const cY0 = cached.paneH - bodyH - 14 - extraPad + scrollTop;
    const cY1 = cached.paneH + 6 + scrollTop;

    let hitInteractive = false;
    let maxOverlap = 0;

    const boxes = cached.boxes;
    for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];
        if (b.x1 <= oX0 || b.x0 >= oX1) continue;
        if (b.y1 <= cY0 || b.y0 >= cY1) continue;
        const overlap = Math.min(b.y1, cY1) - Math.max(b.y0, cY0);
        if (overlap > maxOverlap) maxOverlap = overlap;
        if (b.interactive) hitInteractive = true;
    }

    const centerPx = baseLeft + w * 0.5;
    const nearestSide = centerPx < sw * 0.5 ? -1 : 1;
    return { inView: true, hitInteractive, maxOverlap, bodyH, nearestSide };
}

function evaluateOnetoScrollCollision({ allowReenter = true, immediateReenter = false } = {}) {
    if (!onetoWorld.mounted || !onetoWorld.walker || !onetoWorld.dodgeEl) return;

    const tab = appState.activeTab;
    if (tab !== 'history' && tab !== 'settings') {
        clearTimeout(onetoWorld.dodgeReenterTimer);
        onetoWorld.dodgeReenterTimer = null;
        onetoWorld.manualEdgeLock = false;
        onetoWorld.dodgeGoal = null;
        if (onetoWorld.dodgeMode !== 'none') {
            onetoWorld.dodgeMode = 'none';
            clearOnetoEdgePeekVisual();
            applyOnetoCrouch(false);
        }
        return;
    }

    const tabIdx = TAB_ORDER.indexOf(tab);
    const pane = getScrollablePaneForTab(tab);
    if (!pane) return;

    // Se Oneto è ancora in un'altra stanza (offscreen) o sta sbirciando o camminando verso il bordo, non interrompere
    if (onetoWorld.isOffscreen && onetoWorld.dodgeMode === 'none') return;
    if (onetoWorld.isPeeking) return;
    if (onetoWorld.dodgeGoal === 'edge' && (onetoWorld.walking || onetoWorld.isWalkPaused)) return;

    // Se l'utente ha toccato Oneto per spostarlo a un lato, resta lì con calma finché non si scorre altrove
    if (onetoWorld.manualEdgeLock && onetoWorld.dodgeMode === 'edge') {
        return;
    }

    const cached = getCachedPaneObstacles(pane);
    if (!cached || cached.boxes.length === 0) {
        if (allowReenter && !onetoWorld.isUserScrolling && onetoWorld.dodgeMode !== 'none') {
            if (onetoWorld.dodgeMode === 'crouch') {
                onetoWorld.dodgeMode = 'none';
                applyOnetoCrouch(false);
            } else {
                walkOnetoBackFromEdge(tabIdx);
            }
        }
        return;
    }

    // Valuta la collisione sulla posizione normale di Oneto (o dove si trova adesso se non è al bordo)
    const evalX = onetoWorld.dodgeMode === 'edge'
        ? getOnetoRestingWorldX(tabIdx)
        : onetoWorld.x;
    const hit = measureOnetoOverlapAtWorldX(pane, cached, evalX, tabIdx);
    if (!hit.inView) {
        if (onetoWorld.dodgeMode !== 'none') {
            onetoWorld.dodgeMode = 'none';
            clearOnetoEdgePeekVisual();
            applyOnetoCrouch(false);
        }
        return;
    }

    if (hit.hitInteractive || hit.maxOverlap > 0) {
        clearTimeout(onetoWorld.dodgeReenterTimer);
        onetoWorld.dodgeReenterTimer = null;

        // Se è già affacciato (o in cammino) verso un lato, non riavviare né cambiare lato
        if (onetoWorld.dodgeMode === 'edge') {
            return;
        }

        // Su controlli interattivi o sovrapposizione marcata: si avvia sempre con la sua camminata standard al lato
        if (hit.hitInteractive || hit.maxOverlap >= hit.bodyH * 0.55) {
            walkOnetoToDodgeEdge(tabIdx, hit.nearestSide, { allowMidPause: true });
            return;
        }

        // Se è già accucciato, resta accucciato finché non cambia qualcosa
        if (onetoWorld.dodgeMode === 'crouch') {
            return;
        }

        // Su sovrapposizione leggera di solo testo: di norma cammina con calma al lato, ogni tanto (~28%) si accuccia
        if (Math.random() < 0.28) {
            if (onetoWorld.walking && !onetoWorld.isTravel) {
                stopOnetoWalkTimers();
                onetoWorld.walking = false;
                onetoWorld.dir = 0;
                syncOnetoScreenPosition();
            }
            onetoWorld.dodgeMode = 'crouch';
            onetoWorld.dodgeSide = hit.nearestSide;
            applyOnetoCrouch(true, hit.nearestSide);
        } else {
            walkOnetoToDodgeEdge(tabIdx, hit.nearestSide, { allowMidPause: true });
        }
        return;
    }

    // Spazio libero! A scroll fermo, rientra con calma (rialzandosi o camminando piano dal bordo)
    if (allowReenter && !onetoWorld.isUserScrolling && onetoWorld.dodgeMode !== 'none') {
        if (immediateReenter || prefersReducedMotion()) {
            clearTimeout(onetoWorld.dodgeReenterTimer);
            onetoWorld.dodgeReenterTimer = null;
            if (onetoWorld.dodgeMode === 'crouch') {
                onetoWorld.dodgeMode = 'none';
                applyOnetoCrouch(false, hit.nearestSide);
            } else {
                walkOnetoBackFromEdge(tabIdx);
            }
            return;
        }
        if (!onetoWorld.dodgeReenterTimer) {
            const delay = Math.round(randRange(320, 520));
            onetoWorld.dodgeReenterTimer = setTimeout(() => {
                onetoWorld.dodgeReenterTimer = null;
                if (!onetoWorld.mounted || onetoWorld.isUserScrolling || onetoWorld.manualEdgeLock) return;
                evaluateOnetoScrollCollision({ allowReenter: true, immediateReenter: true });
            }, delay);
        }
    }
}

function scheduleOnetoScrollCheck({ fromScroll = false } = {}) {
    if (!onetoWorld.mounted) return;
    if (fromScroll) {
        onetoWorld.manualEdgeLock = false;
        onetoWorld.isUserScrolling = true;
        clearTimeout(onetoWorld.dodgeReenterTimer);
        onetoWorld.dodgeReenterTimer = null;
        clearTimeout(onetoWorld.scrollIdleTimer);
        onetoWorld.scrollIdleTimer = setTimeout(() => {
            onetoWorld.scrollIdleTimer = null;
            onetoWorld.isUserScrolling = false;
            scheduleOnetoScrollCheck({ fromScroll: false });
        }, 300);
    }
    if (onetoWorld.scrollCheckRafId) return;
    onetoWorld.scrollCheckRafId = requestAnimationFrame(() => {
        onetoWorld.scrollCheckRafId = null;
        evaluateOnetoScrollCollision({ allowReenter: !onetoWorld.isUserScrolling });
    });
}

export function refreshOnetoScrollAvoidance(tabName = null) {
    if (!onetoWorld.mounted) return;
    if (tabName) {
        const pane = getScrollablePaneForTab(tabName);
        if (pane) onetoWorld.obstacleCache.delete(pane);
    } else {
        onetoWorld.obstacleCache = new WeakMap();
    }
    if (!tabName || tabName === appState.activeTab) {
        scheduleOnetoScrollCheck({ fromScroll: false });
    }
}

function bindScrollablePaneListeners() {
    for (const fn of onetoWorld.scrollCleanupFns) {
        try { fn(); } catch (_) {}
    }
    onetoWorld.scrollCleanupFns = [];

    for (const tabName of ['history', 'settings']) {
        const pane = getScrollablePaneForTab(tabName);
        if (!pane) continue;
        const onScroll = () => {
            if (appState.activeTab !== tabName) return;
            scheduleOnetoScrollCheck({ fromScroll: true });
        };
        pane.addEventListener('scroll', onScroll, { passive: true });
        onetoWorld.scrollCleanupFns.push(() => pane.removeEventListener('scroll', onScroll));
    }
}

export function syncOnetoWorldMetrics() {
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

    if (!onetoWorld.walking && !onetoWorld.startTimer && !onetoWorld.isPeeking && !onetoWorld.isWalkPaused) {
        const resting = onetoWorld.dodgeMode === 'edge'
            ? getOnetoEdgeWorldX(onetoWorld.targetTab, onetoWorld.dodgeSide)
            : getOnetoRestingWorldX(onetoWorld.targetTab);
        onetoWorld.x = resting;
        onetoWorld.targetX = resting;
    } else if (onetoWorld.dodgeGoal === 'edge') {
        onetoWorld.targetX = getOnetoEdgeWorldX(onetoWorld.targetTab, onetoWorld.dodgeSide);
    } else {
        onetoWorld.targetX = getOnetoRestingWorldX(onetoWorld.targetTab);
    }
    onetoWorld.obstacleCache = new WeakMap();
    syncOnetoScreenPosition();
    scheduleOnetoScrollCheck({ fromScroll: false });
}

export function teardownOnetoWorld() {
    stopOnetoWalkTimers();
    clearOnetoPeekState();
    if (onetoWorld.scrollCheckRafId) {
        cancelAnimationFrame(onetoWorld.scrollCheckRafId);
        onetoWorld.scrollCheckRafId = null;
    }
    clearTimeout(onetoWorld.scrollIdleTimer);
    clearTimeout(onetoWorld.dodgeReenterTimer);
    onetoWorld.scrollIdleTimer = null;
    onetoWorld.dodgeReenterTimer = null;
    for (const fn of onetoWorld.scrollCleanupFns) {
        try { fn(); } catch (_) {}
    }
    onetoWorld.scrollCleanupFns = [];
    onetoWorld.obstacleCache = new WeakMap();
    onetoWorld.dodgeMode = 'none';
    onetoWorld.dodgeSide = 1;
    onetoWorld.dodgeGoal = null;
    onetoWorld.manualEdgeLock = false;
    onetoWorld.isUserScrolling = false;
    onetoWorld.chronoButtonActive = false;
    onetoWorld.pendingAction = null;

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
    onetoWorld.dodgeEl = null;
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

    // 1. Se lo tocchi mentre sta sbirciando curioso dal bordo tra una tab e l'altra, entra subito!
    if (onetoWorld.isPeeking) {
        triggerOnetoEarFlick('both');
        playFeedback('happy');
        resumeFromOnetoPeek({ boosted: true });
        return;
    }

    // 2. Se è già affacciato (o diretto) a un lato in Storico/Impostazioni, toccandolo cammina lentamente al lato opposto!
    const inScrollableTab = appState.activeTab === 'history' || appState.activeTab === 'settings';
    if (inScrollableTab && onetoWorld.dodgeMode === 'edge') {
        const tabIdx = TAB_ORDER.indexOf(appState.activeTab);
        const walker = onetoWorld.walker;
        const nextSide = onetoWorld.dodgeSide > 0 ? -1 : 1;
        onetoWorld.manualEdgeLock = true;
        onetoWorld.lastTapKind = 'edge-swap';
        walker.classList.add('is-happy');
        triggerOnetoEarFlick('both');
        triggerOnetoBlink(true);
        playFeedback('tap');
        clearTimeout(onetoWorld.happyTimer);
        onetoWorld.happyTimer = setTimeout(() => walker.classList.remove('is-happy'), 1100);
        walkOnetoToDodgeEdge(tabIdx, nextSide, { allowMidPause: true });
        return;
    }

    // 3. In Storico/Impostazioni, se è accucciato o ancora sopra/vicino a un menù, toccandolo cammina lentamente al lato!
    if (inScrollableTab) {
        const tabIdx = TAB_ORDER.indexOf(appState.activeTab);
        const pane = getScrollablePaneForTab(appState.activeTab);
        const cached = pane ? getCachedPaneObstacles(pane) : null;
        const hit = cached ? measureOnetoOverlapAtWorldX(pane, cached, onetoWorld.x, tabIdx, 24) : null;
        const coveringMenu = onetoWorld.dodgeMode === 'crouch' || Boolean(hit && (hit.hitInteractive || hit.maxOverlap > 0));

        if (coveringMenu) {
            const walker = onetoWorld.walker;
            const side = hit ? hit.nearestSide : (onetoWorld.dodgeSide || 1);
            onetoWorld.manualEdgeLock = true;
            onetoWorld.lastTapKind = 'tap-to-edge';
            walker.classList.add('is-happy');
            triggerOnetoEarFlick('both');
            playFeedback('tap');
            clearTimeout(onetoWorld.happyTimer);
            onetoWorld.happyTimer = setTimeout(() => walker.classList.remove('is-happy'), 1050);
            walkOnetoToDodgeEdge(tabIdx, side, { allowMidPause: true });
            return;
        }
    }

    // 4. Se lo tocchi durante una sosta a metà camminata, fa un saltello felice e riparte!
    if (onetoWorld.isWalkPaused) {
        const walker = onetoWorld.walker;
        clearTimeout(onetoWorld.walkPauseTimer);
        onetoWorld.walkPauseTimer = null;
        onetoWorld.isWalkPaused = false;
        walker.classList.add('is-happy');
        onetoWorld.lastTapKind = 'walk-hop';
        triggerOnetoSingleHop();
        triggerOnetoEarFlick('both');
        playFeedback('happy');
        clearTimeout(onetoWorld.happyTimer);
        onetoWorld.happyTimer = setTimeout(() => walker.classList.remove('is-happy'), 950);
        onetoWorld.walking = true;
        onetoWorld.lastTs = performance.now();
        syncOnetoScreenPosition();
        ensureOnetoWalkDriver();
        return;
    }

    // 4. Se lo tocchi mentre sta camminando, reagisce felice in movimento senza interrompere il passo!
    if (onetoWorld.walking) {
        const walker = onetoWorld.walker;
        walker.classList.add('is-happy');
        onetoWorld.lastTapKind = 'walk-hop';
        triggerOnetoSingleHop();
        triggerOnetoEarFlick('both');
        playFeedback('happy');
        clearTimeout(onetoWorld.happyTimer);
        onetoWorld.happyTimer = setTimeout(() => walker.classList.remove('is-happy'), 950);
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
        playFeedback('tap');
    } else if (picked === 'hop') {
        const walker = onetoWorld.walker;
        walker.classList.add('is-happy');
        clearTimeout(onetoWorld.happyTimer);
        onetoWorld.happyTimer = setTimeout(() => walker.classList.remove('is-happy'), 1050);
        triggerOnetoSingleHop();
        triggerOnetoEarFlick('both');
        setOnetoPose({ gazeX: 0, gazeY: -0.7, headRot: randRange(-2.4, 2.4), holdMs: 1000 });
        playFeedback('happy');
    } else if (picked === 'shy-tilt') {
        const dir = Math.random() < 0.5 ? -1 : 1;
        triggerOnetoBlink(true);
        triggerOnetoEarFlick(dir < 0 ? 'left' : 'right');
        setOnetoPose({ gazeX: dir * 1.1, gazeY: -0.4, headRot: dir * 4.0, holdMs: 1200 });
        playFeedback('tap');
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
        playFeedback('tap');
    }

    // Poche volte (~24%) quando lo schiacci decide di cambiare posizione sul marciapiede!
    const canRelocate = !onetoWorld.walking && !onetoWorld.startTimer && !onetoWorld.isTravel && !shellRuntime.isGliding && onetoWorld.dodgeMode === 'none';
    if (canRelocate && Math.random() < 0.24) {
        clearTimeout(onetoWorld.tapStrollTimer);
        onetoWorld.tapStrollTimer = setTimeout(() => {
            onetoWorld.tapStrollTimer = null;
            if (!onetoWorld.mounted || onetoWorld.walking || onetoWorld.isTravel || onetoWorld.isPeeking || onetoWorld.dodgeMode !== 'none') return;
            strollOnetoInCurrentTab();
        }, Math.round(randRange(240, 440)));
    }

    scheduleOnetoSpontaneousAction();
}

export function mountOnetoWorld(initialTabIdx = 0) {
    const layerEl = document.getElementById('oneto-world-layer');
    const walkerEl = document.getElementById('oneto-walker');
    if (!layerEl || !walkerEl) return;

    onetoWorld.mounted = true;
    onetoWorld.layerEl = layerEl;
    onetoWorld.walker = walkerEl;
    onetoWorld.dodgeEl = document.getElementById('oneto-dodge');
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
    onetoWorld.dodgeMode = 'none';
    onetoWorld.dodgeSide = 1;
    onetoWorld.dodgeGoal = null;
    onetoWorld.manualEdgeLock = false;
    onetoWorld.isUserScrolling = false;
    clearOnetoWalkPause();
    onetoWorld.chronoButtonActive = false;
    onetoWorld.pendingAction = null;
    onetoWorld.obstacleCache = new WeakMap();

    // Tocco su Oneto in qualsiasi schermata (Habitat, Storico, Impostazioni)
    onetoWorld.spriteBtn?.addEventListener('click', handleOnetoTap);
    bindScrollablePaneListeners();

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
        scheduleOnetoScrollCheck({ fromScroll: false });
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

export function advanceOnetoWorld(now) {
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

    // Se prevista una sosta spontanea a metà camminata (con saltello o guardata), si ferma un attimo e poi riparte!
    if (
        onetoWorld.walkPauseX !== null &&
        !onetoWorld.walkPauseDone &&
        !onetoWorld.isOffscreen &&
        !onetoWorld.pendingAction
    ) {
        const distToPause = (onetoWorld.walkPauseX - onetoWorld.x) * moveDir;
        if (distToPause >= -0.02 && step >= Math.max(0, distToPause)) {
            startOnetoMidWalkPause();
            return;
        }
    }

    if (step >= absRem) {
        completeOnetoWalk();
    } else {
        onetoWorld.x += moveDir * step;
    }
}

export function syncOnetoScreenPosition() {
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

export function ensureOnetoWalkDriver() {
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

function triggerOnetoButtonPress(leanDir = -1) {
    if (!onetoWorld.mounted || !onetoWorld.walker) return;
    const walker = onetoWorld.walker;
    walker.classList.add('is-happy');
    clearTimeout(onetoWorld.happyTimer);
    onetoWorld.happyTimer = setTimeout(() => walker.classList.remove('is-happy'), 850);

    triggerOnetoEarFlick('both');
    setOnetoPose({ gazeX: leanDir * 2.1, gazeY: 1.4, headRot: leanDir * 4.6, holdMs: 420 });

    if (onetoWorld.leanEl && !prefersReducedMotion()) {
        playSmoothAnim(onetoWorld.leanEl, [
            { transform: 'translate3d(0, 0, 0) scaleY(1) rotate(0deg)' },
            { transform: `translate3d(${leanDir * 1.5}px, -4px, 0) scaleY(1.03) rotate(${leanDir * 2}deg)`, offset: 0.24 },
            { transform: `translate3d(${leanDir * 4.5}px, 4px, 0) scaleY(0.91) rotate(${leanDir * 6.5}deg)`, offset: 0.56 },
            { transform: 'translate3d(0, 0, 0) scaleY(1) rotate(0deg)' }
        ], { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }
}

export function setOnetoChronoButtonState(active, buttonCenterX = 0.51) {
    const nextActive = Boolean(active);
    onetoWorld.chronoButtonX = buttonCenterX;
    if (onetoWorld.chronoButtonActive === nextActive) return;
    onetoWorld.chronoButtonActive = nextActive;

    if (
        !nextActive ||
        !onetoWorld.mounted ||
        appState.activeTab !== 'today' ||
        onetoWorld.walking ||
        onetoWorld.isTravel ||
        onetoWorld.isPeeking ||
        onetoWorld.pendingAction
    ) {
        return;
    }

    // Se Oneto era fermo dove emerge la pulsantiera a pavimento, fa un passetto ordinato a destra
    const { minX, maxX } = getOnetoTabBounds(0);
    if (onetoWorld.x < minX - 0.01) {
        const safeTarget = Math.min(maxX, minX + randRange(0.01, Math.max(0.02, maxX - minX)));
        onetoWorld.spotRatioByTab[0] = (safeTarget - minX) / Math.max(0.01, maxX - minX);
        if (prefersReducedMotion()) {
            onetoWorld.x = safeTarget;
            onetoWorld.targetX = safeTarget;
            syncOnetoScreenPosition();
            return;
        }
        stopOnetoWalkTimers();
        onetoWorld.targetTab = 0;
        onetoWorld.targetX = safeTarget;
        onetoWorld.dir = 1;
        onetoWorld.isTravel = false;
        onetoWorld.visibleSpeed = 0.34;
        applyOnetoStrideTempo(0.34);
        onetoWorld.walking = true;
        onetoWorld.lastTs = performance.now();
        syncOnetoScreenPosition();
        ensureOnetoWalkDriver();
    }
}

/**
 * Fa avvicinare Oneto al pulsante centrale Play/Pausa sul pavimento e lo fa premere.
 * Se Oneto è lontano (fuori schermo) o con movimento ridotto, esegue subito senza latenza.
 */
export function requestOnetoPressChronoButton(onPress) {
    const fireNow = () => {
        if (typeof onPress === 'function') onPress();
    };

    // Se c'era già una corsa verso il pulsante in corso (doppio tap rapido), completa subito
    if (onetoWorld.pendingAction) {
        const prev = onetoWorld.pendingAction;
        onetoWorld.pendingAction = null;
        stopOnetoWalkTimers();
        onetoWorld.walking = false;
        onetoWorld.dir = 0;
        syncOnetoScreenPosition();
        triggerOnetoButtonPress(-1);
        if (typeof prev.onPress === 'function') prev.onPress();
        return;
    }

    const inHabitatNow =
        onetoWorld.mounted &&
        !onetoWorld.isOffscreen &&
        appState.activeTab === 'today' &&
        Math.floor(Math.max(0, Math.min(2.99, onetoWorld.x))) === 0;

    if (!inHabitatNow || prefersReducedMotion()) {
        if (inHabitatNow) triggerOnetoButtonPress(-1);
        fireNow();
        return;
    }

    const btnX = onetoWorld.chronoButtonX || 0.51;
    const { minX, maxX, wf } = getOnetoTabBounds(0);
    const pressSpotX = Math.max(0.42, Math.min(maxX, btnX - wf * 0.14));
    const retreatX = Math.max(minX, Math.min(maxX, btnX + 0.18));
    const dist = Math.abs(pressSpotX - onetoWorld.x);

    const executePressAndSettle = () => {
        const leanDir = onetoWorld.x >= btnX - wf * 0.35 ? -1 : 1;
        triggerOnetoButtonPress(leanDir);
        fireNow();

        // Dopo aver premuto il pulsante, lascia scoperto il cappuccio spostandosi leggermente di lato
        if (Math.abs(retreatX - onetoWorld.x) > 0.04) {
            clearTimeout(onetoWorld.tapStrollTimer);
            onetoWorld.tapStrollTimer = setTimeout(() => {
                onetoWorld.tapStrollTimer = null;
                if (!onetoWorld.mounted || onetoWorld.walking || onetoWorld.pendingAction || appState.activeTab !== 'today') return;
                onetoWorld.targetTab = 0;
                onetoWorld.targetX = retreatX;
                onetoWorld.dir = retreatX >= onetoWorld.x ? 1 : -1;
                onetoWorld.isTravel = false;
                onetoWorld.visibleSpeed = 0.28;
                applyOnetoStrideTempo(0.28);
                onetoWorld.walking = true;
                onetoWorld.lastTs = performance.now();
                syncOnetoScreenPosition();
                ensureOnetoWalkDriver();
            }, 340);
        }
    };

    // Già vicinissimo al pulsante: si china e lo preme quasi subito!
    if (dist < 0.04) {
        executePressAndSettle();
        return;
    }

    // Trotta veloce fino al pulsante fisico e lo preme all'arrivo (~150-380ms)
    stopOnetoWalkTimers();
    clearOnetoPeekState();
    onetoWorld.pendingAction = {
        type: 'chrono-press',
        onPress: executePressAndSettle
    };
    onetoWorld.targetTab = 0;
    onetoWorld.targetX = pressSpotX;
    onetoWorld.dir = pressSpotX >= onetoWorld.x ? 1 : -1;
    onetoWorld.isTravel = false;
    onetoWorld.visibleSpeed = 0.68;
    applyOnetoStrideTempo(0.68);
    onetoWorld.walking = true;
    onetoWorld.lastTs = performance.now();
    syncOnetoScreenPosition();
    ensureOnetoWalkDriver();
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
    const pendingAction = onetoWorld.pendingAction;
    const finishedDodgeGoal = onetoWorld.dodgeGoal;
    onetoWorld.pendingAction = null;
    onetoWorld.dodgeGoal = null;

    stopOnetoWalkTimers();
    clearOnetoPeekState();
    onetoWorld.x = onetoWorld.targetX;
    onetoWorld.walking = false;
    onetoWorld.isTravel = false;
    onetoWorld.dir = 0;
    onetoWorld.lastTs = 0;
    syncOnetoScreenPosition();

    if (pendingAction && typeof pendingAction.onPress === 'function') {
        pendingAction.onPress();
        scheduleOnetoSpontaneousAction();
        return;
    }

    // Arrivato con calma al bordo laterale: si affaccia curioso verso lo schermo!
    if (finishedDodgeGoal === 'edge') {
        settleOnetoAtEdgePeek(onetoWorld.dodgeSide);
        scheduleOnetoSpontaneousAction();
        // Se durante la camminata lo spazio era già tornato libero, dopo un breve affaccio rientra con calma
        if (!onetoWorld.manualEdgeLock && !onetoWorld.isUserScrolling) {
            clearTimeout(onetoWorld.dodgeReenterTimer);
            onetoWorld.dodgeReenterTimer = setTimeout(() => {
                onetoWorld.dodgeReenterTimer = null;
                if (onetoWorld.mounted && !onetoWorld.manualEdgeLock && !onetoWorld.isUserScrolling) {
                    scheduleOnetoScrollCheck({ fromScroll: false });
                }
            }, 650);
        }
        return;
    }

    // Verifica subito se nella nuova posizione di arrivo copre pulsanti o testo
    evaluateOnetoScrollCollision({ allowReenter: true });

    if (wasTravel && arrivedVisible && onetoWorld.dodgeMode === 'none') {
        triggerOnetoHappyArrival();
    } else if (onetoWorld.walker && onetoWorld.dodgeMode === 'none') {
        onetoWorld.walker.classList.remove('is-happy');
        setOnetoPose({ gazeX: 0, gazeY: 0, headRot: 0, headTy: 0, holdMs: 0 });
    }
    scheduleOnetoSpontaneousAction();
}

export function scheduleOnetoTabFollow(tabIdx) {
    if (!onetoWorld.mounted) return;
    const clampedTab = Math.max(0, Math.min(2, tabIdx));
    const prevTargetTab = onetoWorld.targetTab;

    // Se l'utente cambia schermata mentre Oneto correva verso il pulsante, esegue subito l'azione
    if (onetoWorld.pendingAction) {
        const pending = onetoWorld.pendingAction;
        onetoWorld.pendingAction = null;
        if (typeof pending.onPress === 'function') pending.onPress();
    }

    // Resetta eventuali stati di schivata della schermata precedente e pianifica il controllo sulla nuova
    clearTimeout(onetoWorld.dodgeReenterTimer);
    clearTimeout(onetoWorld.scrollIdleTimer);
    onetoWorld.dodgeReenterTimer = null;
    onetoWorld.scrollIdleTimer = null;
    onetoWorld.dodgeGoal = null;
    onetoWorld.manualEdgeLock = false;
    onetoWorld.isUserScrolling = false;
    clearOnetoWalkPause();
    if (onetoWorld.dodgeMode !== 'none') {
        onetoWorld.dodgeMode = 'none';
        clearOnetoEdgePeekVisual();
        applyOnetoCrouch(false);
    }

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
        scheduleOnetoScrollCheck({ fromScroll: false });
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
        scheduleOnetoScrollCheck({ fromScroll: false });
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

export function setOnetoPose({ gazeX = 0, gazeY = 0, headRot = 0, headTy = 0, holdMs = 0 } = {}) {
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
            if (!onetoWorld.mounted || onetoWorld.walking || onetoWorld.isPeeking || onetoWorld.dodgeMode !== 'none') return;
            if (onetoWorld.headPivot) onetoWorld.headPivot.style.transform = 'rotate(0deg) translateY(0px)';
            for (const p of onetoWorld.pupils) p.style.transform = 'translate(0px, 0px)';
        }, holdMs);
    }
}

export function triggerOnetoBlink(doubleBlink = false) {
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

export function triggerOnetoEarFlick(side = 'both') {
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

export function scheduleOnetoSpontaneousAction() {
    clearTimeout(onetoWorld.spontaneousTimer);
    if (!onetoWorld.mounted || prefersReducedMotion()) return;

    // Alterna momenti vivaci e momenti di calma naturale (mai un loop regolare)
    const delay = Math.random() < 0.32 ? randRange(2500, 4200) : randRange(4800, 9200);
    onetoWorld.spontaneousTimer = setTimeout(() => {
        if (!onetoWorld.mounted) return;

        if (
            onetoWorld.walking ||
            onetoWorld.isPeeking ||
            onetoWorld.isWalkPaused ||
            onetoWorld.startTimer ||
            onetoWorld.isOffscreen ||
            shellRuntime.isGliding ||
            onetoWorld.dodgeMode !== 'none'
        ) {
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
                if (!onetoWorld.mounted || onetoWorld.walking || onetoWorld.isPeeking || onetoWorld.dodgeMode !== 'none') return;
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
    if (!onetoWorld.mounted || onetoWorld.isTravel || onetoWorld.isPeeking || onetoWorld.dodgeMode !== 'none') return;
    const activeIdx = Math.max(0, TAB_ORDER.indexOf(appState.activeTab));
    const currentRoom = Math.floor(Math.max(0, Math.min(2.99, onetoWorld.x)));
    if (currentRoom !== activeIdx) return;

    const { minX, maxX } = getOnetoTabBounds(activeIdx);
    const scrollablePane = getScrollablePaneForTab(appState.activeTab);
    const cached = scrollablePane ? getCachedPaneObstacles(scrollablePane) : null;
    let nextRatio = null;
    for (let attempt = 0; attempt < 5; attempt++) {
        const candidateRatio = pickFreshSpotRatio(onetoWorld.spotRatioByTab[activeIdx] ?? 0.5, 0.24);
        const candidateX = minX + candidateRatio * (maxX - minX);
        if (!cached || cached.boxes.length === 0) {
            nextRatio = candidateRatio;
            break;
        }
        const hit = measureOnetoOverlapAtWorldX(scrollablePane, cached, candidateX, activeIdx);
        if (!hit.hitInteractive && hit.maxOverlap === 0) {
            nextRatio = candidateRatio;
            break;
        }
    }
    if (nextRatio === null) return;
    onetoWorld.spotRatioByTab[activeIdx] = nextRatio;
    const targetX = getOnetoRestingWorldX(activeIdx);
    if (Math.abs(targetX - onetoWorld.x) < 0.025) return;

    if (prefersReducedMotion()) {
        onetoWorld.x = targetX;
        onetoWorld.targetX = targetX;
        syncOnetoScreenPosition();
        evaluateOnetoScrollCollision({ allowReenter: true });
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
