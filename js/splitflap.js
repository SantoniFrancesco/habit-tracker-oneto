/**
 * CARTELLONE SPLIT-FLAP "PENSIERO DEL GIORNO"
 * - Griglia fissa 3 righe x 22 colonne (altezza bloccata, zero layout shift).
 * - Word-wrap per parola (mai spezzare una parola a metà salvo parole > 22 caratteri).
 * - Input nativo tramite <textarea> trasparente collegato (autocorrect, backspace, selezione iOS/Android/PC).
 * - Animazione flip 1-shot (~135ms) GPU-only esclusivamente sulle celle modificate (mai sugli spazi).
 * - Cambio giorno con debounce anti-raffica + stagger breve (~18ms) + rispetto prefers-reduced-motion.
 */

export const SPLITFLAP_ROWS = 3;
export const SPLITFLAP_COLS = 22;

const ALLOWED_PUNCT = new Set(['.', ',', '!', '?', ':', ';', '-', '\'', '"', '(', ')', '/', '+', '&', '%', '·', '…']);

export function normalizeSplitFlapChar(ch) {
    if (!ch || ch === '\t' || ch === '\r') return ' ';
    if (ch === '’' || ch === '‘' || ch === '`') return '\'';
    if (ch === '“' || ch === '”') return '"';
    if (ch === '–' || ch === '—') return '-';
    const up = ch.toUpperCase();
    if (/^[A-Z0-9ÀÈÉÌÒÙÄÖÜÇÑ]$/.test(up) || ALLOWED_PUNCT.has(up)) return up;
    // Rimuove eventuali diacritici rari provando fallback base ASCII
    const ascii = up.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (/^[A-Z0-9]$/.test(ascii)) return ascii;
    return ' ';
}

/**
 * Impagina il testo sulla griglia fissa [rows x cols] rispettando il word-wrap per parola.
 * Calcola anche la cella corrispondente al cursore (selectionStart) del textarea.
 */
export function layoutSplitFlapText(rawText, {
    rows = SPLITFLAP_ROWS,
    cols = SPLITFLAP_COLS,
    caretOffset = -1,
    focused = false
} = {}) {
    const text = String(rawText ?? '');
    const grid = Array.from({ length: rows }, () => Array(cols).fill(' '));
    const trimmed = text.trim();

    if (!trimmed) {
        if (!focused) {
            const placeholderWord = 'NOTA';
            const midRow = Math.floor(rows / 2);
            const startCol = Math.floor((cols - placeholderWord.length) / 2);
            for (let k = 0; k < placeholderWord.length; k++) {
                grid[midRow][startCol + k] = placeholderWord[k];
            }
            return {
                grid,
                isPlaceholder: true,
                overflow: false,
                caret: null
            };
        }
        return {
            grid,
            isPlaceholder: false,
            overflow: false,
            caret: { row: 0, col: 0 }
        };
    }

    let r = 0;
    let c = 0;
    let overflow = false;
    let caret = null;
    const wantCaret = focused && caretOffset >= 0;

    const recordCaretAt = (row, col) => {
        if (!wantCaret || caret !== null) return;
        const clampedR = Math.min(rows - 1, Math.max(0, row));
        const clampedC = Math.min(cols - 1, Math.max(0, col));
        caret = { row: clampedR, col: clampedC };
    };

    const len = text.length;
    let idx = 0;
    let pendingSpace = false;

    while (idx < len) {
        const ch = text[idx];

        if (ch === '\n') {
            if (wantCaret && caretOffset === idx) recordCaretAt(r, c);
            idx++;
            pendingSpace = false;
            r++;
            c = 0;
            if (r >= rows) {
                if (text.slice(idx).trim().length > 0) overflow = true;
                break;
            }
            continue;
        }

        if (ch === ' ' || ch === '\t' || ch === '\r') {
            const spaceStart = idx;
            while (idx < len && (text[idx] === ' ' || text[idx] === '\t' || text[idx] === '\r')) {
                if (wantCaret && caretOffset === idx) {
                    recordCaretAt(r, Math.min(cols - 1, c + (c > 0 ? 1 : 0)));
                }
                idx++;
            }
            if (c > 0 && idx > spaceStart) pendingSpace = true;
            continue;
        }

        // Leggi parola intera
        const wordStart = idx;
        while (idx < len && text[idx] !== ' ' && text[idx] !== '\n' && text[idx] !== '\t' && text[idx] !== '\r') {
            idx++;
        }
        const word = text.slice(wordStart, idx);
        const needSpace = pendingSpace && c > 0;
        const spaceGap = needSpace ? 1 : 0;

        // Word-wrap: se la parola entra in una riga intera ma non nello spazio rimanente, vai a capo
        if (c > 0 && word.length <= cols && c + spaceGap + word.length > cols) {
            r++;
            c = 0;
            pendingSpace = false;
            if (r >= rows) {
                overflow = true;
                break;
            }
        } else if (needSpace) {
            if (c + 1 < cols) {
                c += 1; // cella spazio vuota tra parole (non scritta né animata)
            } else {
                r++;
                c = 0;
                if (r >= rows) {
                    overflow = true;
                    break;
                }
            }
            pendingSpace = false;
        }

        for (let k = 0; k < word.length; k++) {
            const absPos = wordStart + k;
            if (c >= cols) {
                r++;
                c = 0;
                if (r >= rows) {
                    overflow = true;
                    break;
                }
            }
            if (wantCaret && caretOffset === absPos) recordCaretAt(r, c);
            grid[r][c] = normalizeSplitFlapChar(word[k]);
            c++;
        }

        if (wantCaret && caretOffset === idx) {
            if (c < cols) recordCaretAt(r, c);
            else if (r + 1 < rows) recordCaretAt(r + 1, 0);
            else recordCaretAt(rows - 1, cols - 1);
        }

        if (overflow) break;
    }

    if (wantCaret && caret === null) {
        if (r < rows) {
            if (pendingSpace && c >= cols - 1 && r + 1 < rows) {
                caret = { row: r + 1, col: 0 };
            } else {
                const targetC = Math.min(cols - 1, c + (pendingSpace && c > 0 && c < cols - 1 ? 1 : 0));
                caret = { row: r, col: targetC };
            }
        } else {
            caret = { row: rows - 1, col: cols - 1 };
        }
    }

    if (overflow) {
        grid[rows - 1][cols - 1] = '…';
    }

    return {
        grid,
        isPlaceholder: false,
        overflow,
        caret
    };
}

// ============================================================================
// MOTORE CONDIVISO DI FLIP MECCANICO 1-SHOT (POOLING DOM, ZERO ALLOCAZIONI)
// Usato sia dal cartellone Note sia dal display Cronometro dedicato.
// ============================================================================
function createCellStateEntry(el, initialCh = ' ') {
    return {
        el,
        topGlyph: el.querySelector('.sf-top .sf-glyph'),
        botGlyph: el.querySelector('.sf-bot .sf-glyph'),
        ch: initialCh,
        placeholder: false,
        animTop: null,
        animBot: null,
        leafTop: null,
        leafTopGlyph: null,
        leafBot: null,
        leafBotGlyph: null
    };
}

function ensureCellLeaves(cell) {
    if (cell.leafTop && cell.leafBot) return;
    const leafTop = document.createElement('span');
    leafTop.className = 'sf-leaf sf-leaf-top';
    const leafTopGlyph = document.createElement('span');
    leafTopGlyph.className = 'sf-glyph';
    leafTop.appendChild(leafTopGlyph);

    const leafBot = document.createElement('span');
    leafBot.className = 'sf-leaf sf-leaf-bot';
    const leafBotGlyph = document.createElement('span');
    leafBotGlyph.className = 'sf-glyph';
    leafBot.appendChild(leafBotGlyph);

    cell.el.appendChild(leafTop);
    cell.el.appendChild(leafBot);
    cell.leafTop = leafTop;
    cell.leafTopGlyph = leafTopGlyph;
    cell.leafBot = leafBot;
    cell.leafBotGlyph = leafBotGlyph;
}

function stopCellFlip(cell) {
    if (cell.animTop) {
        try { cell.animTop.cancel(); } catch (_) {}
        cell.animTop = null;
    }
    if (cell.animBot) {
        try { cell.animBot.cancel(); } catch (_) {}
        cell.animBot = null;
    }
    cell.el.classList.remove('is-flipping');
}

function applyCellImmediate(cell, nextCh, isPlaceholder = false) {
    stopCellFlip(cell);
    cell.ch = nextCh;
    cell.placeholder = isPlaceholder;
    cell.topGlyph.textContent = nextCh;
    cell.botGlyph.textContent = nextCh;
    cell.el.classList.toggle('is-empty', nextCh === ' ');
    cell.el.classList.toggle('is-placeholder', isPlaceholder && nextCh !== ' ');
}

function flipCellOnce(cell, prevCh, nextCh, isPlaceholder, prefersReducedMotion, halfDur = 68) {
    if (prefersReducedMotion() || nextCh === ' ' || typeof cell.el.animate !== 'function') {
        applyCellImmediate(cell, nextCh, isPlaceholder);
        return false;
    }

    stopCellFlip(cell);
    ensureCellLeaves(cell);
    cell.ch = nextCh;
    cell.placeholder = isPlaceholder;

    // Base superiore già sul nuovo carattere, base inferiore resta sul vecchio finché scende la paletta
    cell.topGlyph.textContent = nextCh;
    cell.botGlyph.textContent = prevCh;
    cell.leafTopGlyph.textContent = prevCh;
    cell.leafBotGlyph.textContent = nextCh;
    cell.el.classList.remove('is-empty');
    cell.el.classList.toggle('is-placeholder', isPlaceholder);
    cell.el.classList.add('is-flipping');

    const animTop = cell.leafTop.animate([
        { transform: 'perspective(220px) rotateX(0deg)', opacity: 1 },
        { transform: 'perspective(220px) rotateX(-90deg)', opacity: 0.78 }
    ], {
        duration: halfDur,
        easing: 'cubic-bezier(0.55, 0.05, 0.85, 0.45)',
        fill: 'forwards'
    });

    const animBot = cell.leafBot.animate([
        { transform: 'perspective(220px) rotateX(90deg)', opacity: 0.78 },
        { transform: 'perspective(220px) rotateX(0deg)', opacity: 1 }
    ], {
        delay: halfDur,
        duration: halfDur,
        easing: 'cubic-bezier(0.18, 0.72, 0.35, 1)',
        fill: 'forwards'
    });

    cell.animTop = animTop;
    cell.animBot = animBot;

    animBot.onfinish = () => {
        if (cell.animBot !== animBot) return;
        cell.botGlyph.textContent = nextCh;
        stopCellFlip(cell);
    };
    return true;
}

/**
 * Controller UI per il cartellone Split-Flap montato nella Home.
 */
export function createSplitFlapController(mountEl, {
    prefersReducedMotion = () => false,
    onInput = () => {},
    onFocusChange = () => {},
    onBlurFlush = () => {},
    onDayFlipSound = () => {},
    onOpenOverflow = () => {}
} = {}) {
    if (!mountEl) return null;

    const totalCells = SPLITFLAP_ROWS * SPLITFLAP_COLS;
    const cellsMarkup = Array.from({ length: totalCells }, (_, i) => {
        const r = Math.floor(i / SPLITFLAP_COLS);
        const c = i % SPLITFLAP_COLS;
        return `<span class="sf-cell is-empty" data-r="${r}" data-c="${c}"><span class="sf-half sf-top"><span class="sf-glyph"> </span></span><span class="sf-half sf-bot"><span class="sf-glyph"> </span></span></span>`;
    }).join('');

    mountEl.innerHTML = `
        <div class="splitflap-housing" id="splitflap-housing">
            <span class="sf-screw tl" aria-hidden="true"></span>
            <span class="sf-screw tr" aria-hidden="true"></span>
            <span class="sf-screw bl" aria-hidden="true"></span>
            <span class="sf-screw br" aria-hidden="true"></span>

            <div class="splitflap-grid" id="splitflap-grid" aria-hidden="true">${cellsMarkup}</div>

            <textarea id="splitflap-textarea"
                      class="sf-input-overlay"
                      rows="3"
                      spellcheck="true"
                      autocomplete="off"
                      autocapitalize="sentences"
                      aria-label="Pensiero del giorno"></textarea>

            <button type="button" class="sf-done-btn" id="sf-done-btn"
                    title="Chiudi tastiera" aria-label="Fine">Fine</button>

            <button type="button" class="sf-overflow-btn hidden" id="sf-overflow-btn"
                    title="Apri nota completa" aria-label="Apri nota completa">…</button>
        </div>
    `;

    const housingEl = mountEl.querySelector('#splitflap-housing');
    const textareaEl = mountEl.querySelector('#splitflap-textarea');
    const doneBtn = mountEl.querySelector('#sf-done-btn');
    const overflowBtn = mountEl.querySelector('#sf-overflow-btn');
    const cellEls = Array.from(mountEl.querySelectorAll('.sf-cell'));
    const cellState = cellEls.map(el => createCellStateEntry(el, ' '));

    let isFocused = false;
    let currentValue = '';
    let caretIndex = -1;
    let dayDebounceTimer = null;
    let staggerRafId = null;
    let staggerQueue = [];

    const clearPendingDayFlips = () => {
        clearTimeout(dayDebounceTimer);
        dayDebounceTimer = null;
        if (staggerRafId) {
            cancelAnimationFrame(staggerRafId);
            staggerRafId = null;
        }
        staggerQueue = [];
    };

    const doFlipCell = (cell, prevCh, nextCh, isPlaceholder) => {
        flipCellOnce(cell, prevCh, nextCh, isPlaceholder, prefersReducedMotion, 68);
    };

    const updateCaretVisual = (caret) => {
        const nextIdx = caret ? (caret.row * SPLITFLAP_COLS + caret.col) : -1;
        if (caretIndex === nextIdx) return;
        if (caretIndex >= 0 && cellState[caretIndex]) {
            cellState[caretIndex].el.classList.remove('is-caret');
        }
        caretIndex = nextIdx;
        if (caretIndex >= 0 && cellState[caretIndex]) {
            cellState[caretIndex].el.classList.add('is-caret');
        }
    };

    const renderGrid = (text, { mode = 'instant' } = {}) => {
        const offset = isFocused ? (textareaEl.selectionStart ?? text.length) : -1;
        const layout = layoutSplitFlapText(text, { caretOffset: offset, focused: isFocused });
        overflowBtn?.classList.toggle('hidden', !layout.overflow);
        updateCaretVisual(layout.caret);

        const changed = [];
        for (let r = 0; r < SPLITFLAP_ROWS; r++) {
            for (let c = 0; c < SPLITFLAP_COLS; c++) {
                const idx = r * SPLITFLAP_COLS + c;
                const cell = cellState[idx];
                const nextCh = layout.grid[r][c];
                if (cell.ch !== nextCh || cell.placeholder !== layout.isPlaceholder) {
                    changed.push({ cell, prevCh: cell.ch, nextCh, r, c });
                }
            }
        }

        if (changed.length === 0) return false;

        if (mode === 'instant' || prefersReducedMotion()) {
            for (const item of changed) {
                applyCellImmediate(item.cell, item.nextCh, layout.isPlaceholder);
            }
            if (mode === 'day' && prefersReducedMotion() && typeof housingEl.animate === 'function') {
                housingEl.animate([{ opacity: 0.72 }, { opacity: 1 }], { duration: 140, easing: 'ease-out' });
            }
            return true;
        }

        if (mode === 'type') {
            for (const item of changed) {
                // Non flippare spazi o celle che si svuotano durante la scrittura
                if (item.nextCh === ' ') {
                    applyCellImmediate(item.cell, ' ', layout.isPlaceholder);
                } else {
                    doFlipCell(item.cell, item.prevCh, item.nextCh, layout.isPlaceholder);
                }
            }
            return true;
        }

        if (mode === 'day') {
            const now = performance.now();
            const queue = [];
            for (const item of changed) {
                if (item.nextCh === ' ') {
                    applyCellImmediate(item.cell, ' ', layout.isPlaceholder);
                    continue;
                }
                // Stagger breve (~16-20ms a onda diagonale) eseguito in un unico loop rAF (zero timer jitter)
                const waveDelay = Math.min(220, Math.round((item.r * 2.2 + item.c * 0.65) * 15));
                queue.push({
                    cell: item.cell,
                    prevCh: item.prevCh,
                    nextCh: item.nextCh,
                    isPlaceholder: layout.isPlaceholder,
                    due: now + waveDelay
                });
            }

            if (queue.length > 0) {
                queue.sort((a, b) => a.due - b.due);
                staggerQueue = queue;
                onDayFlipSound();

                const stepWave = (ts) => {
                    while (staggerQueue.length > 0 && staggerQueue[0].due <= ts) {
                        const job = staggerQueue.shift();
                        doFlipCell(job.cell, job.prevCh, job.nextCh, job.isPlaceholder);
                    }
                    if (staggerQueue.length > 0) {
                        staggerRafId = requestAnimationFrame(stepWave);
                    } else {
                        staggerRafId = null;
                    }
                };
                staggerRafId = requestAnimationFrame(stepWave);
            }
            return true;
        }

        return false;
    };

    const syncCaretOnly = () => {
        if (!isFocused) return;
        const offset = textareaEl.selectionStart ?? textareaEl.value.length;
        const layout = layoutSplitFlapText(textareaEl.value, { caretOffset: offset, focused: true });
        updateCaretVisual(layout.caret);
    };

    const onTextareaInput = () => {
        clearPendingDayFlips();
        currentValue = textareaEl.value;
        renderGrid(currentValue, { mode: 'type' });
        onInput(currentValue);
    };

    const onTextareaFocus = () => {
        clearPendingDayFlips();
        isFocused = true;
        housingEl.classList.add('is-focused');
        renderGrid(textareaEl.value, { mode: 'instant' });
        onFocusChange(true);
    };

    const onTextareaBlur = () => {
        isFocused = false;
        housingEl.classList.remove('is-focused');
        renderGrid(textareaEl.value, { mode: 'instant' });
        onFocusChange(false);
        onBlurFlush(textareaEl.value);
    };

    const onTextareaKeydown = (ev) => {
        if (ev.key === 'Escape') {
            textareaEl.blur();
        }
    };

    const onDoneMouseDown = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        textareaEl.blur();
    };

    const onDoneClick = (ev) => {
        ev.stopPropagation();
        textareaEl.blur();
    };

    const onOverflowClick = (ev) => {
        ev.stopPropagation();
        textareaEl.blur();
        onOpenOverflow();
    };

    textareaEl.addEventListener('input', onTextareaInput);
    textareaEl.addEventListener('focus', onTextareaFocus);
    textareaEl.addEventListener('blur', onTextareaBlur);
    textareaEl.addEventListener('keydown', onTextareaKeydown);
    textareaEl.addEventListener('keyup', syncCaretOnly);
    textareaEl.addEventListener('click', syncCaretOnly);
    doneBtn?.addEventListener('mousedown', onDoneMouseDown);
    doneBtn?.addEventListener('click', onDoneClick);
    overflowBtn?.addEventListener('click', onOverflowClick);

    // Mostra subito il placeholder centrato "NOTA" al montaggio (stato vuoto iniziale)
    renderGrid('', { mode: 'instant' });

    return {
        setValue(nextText, { animateDay = false } = {}) {
            const clean = String(nextText ?? '');
            clearPendingDayFlips();
            currentValue = clean;

            if (document.activeElement !== textareaEl) {
                textareaEl.value = clean;
            }

            if (!animateDay) {
                renderGrid(clean, { mode: 'instant' });
                return;
            }

            // Debounce su swipe veloce: attende lo snap finale (~115ms) prima di lanciare lo stagger
            dayDebounceTimer = setTimeout(() => {
                dayDebounceTimer = null;
                renderGrid(currentValue, { mode: 'day' });
            }, 115);
        },

        focus() {
            textareaEl.focus();
            try {
                const end = textareaEl.value.length;
                textareaEl.setSelectionRange(end, end);
                syncCaretOnly();
            } catch (_) {}
        },

        blur() {
            textareaEl.blur();
        },

        isFocused() {
            return isFocused;
        },

        getValue() {
            return textareaEl.value;
        },

        setSaveIndicator(state) {
            housingEl.classList.toggle('is-saving', state === 'saving');
        },

        destroy() {
            clearPendingDayFlips();
            for (const cell of cellState) stopCellFlip(cell);
            textareaEl.removeEventListener('input', onTextareaInput);
            textareaEl.removeEventListener('focus', onTextareaFocus);
            textareaEl.removeEventListener('blur', onTextareaBlur);
            textareaEl.removeEventListener('keydown', onTextareaKeydown);
            textareaEl.removeEventListener('keyup', syncCaretOnly);
            textareaEl.removeEventListener('click', syncCaretOnly);
            doneBtn?.removeEventListener('mousedown', onDoneMouseDown);
            doneBtn?.removeEventListener('click', onDoneClick);
            overflowBtn?.removeEventListener('click', onOverflowClick);
        }
    };
}

// ============================================================================
// SECONDO SPLIT-FLAP DEDICATO AL CRONOMETRO (MM:SS -> HH:MM:SS, POOL DOM FISSO)
// Non tocca mai il cartellone Note: aggiorna esclusivamente le cifre che cambiano.
// ============================================================================
export function formatChronoDisplay(totalSeconds) {
    const safeSec = Math.max(0, Math.min(359999, Math.floor(Number(totalSeconds) || 0)));
    const hrs = Math.floor(safeSec / 3600);
    const mins = Math.floor((safeSec % 3600) / 60);
    const secs = safeSec % 60;
    const hh = String(hrs).padStart(2, '0');
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    const showHours = hrs > 0;
    return {
        showHours,
        digits: [hh[0], hh[1], mm[0], mm[1], ss[0], ss[1]],
        text: showHours ? `${hh}:${mm}:${ss}` : `${mm}:${ss}`
    };
}

export function createChronoSplitFlapController(mountEl, {
    prefersReducedMotion = () => false,
    onInputFocus = () => {},
    onInputPreview = () => {},
    onInputCommit = () => {},
    onInputCancel = () => {}
} = {}) {
    if (!mountEl) return null;

    const digitMarkup = (idx, isHour = false) => `
        <span class="sf-cell chrono-sf-cell${isHour ? ' is-hour-slot' : ''}" data-chrono-digit="${idx}">
            <span class="sf-half sf-top"><span class="sf-glyph">0</span></span>
            <span class="sf-half sf-bot"><span class="sf-glyph">0</span></span>
        </span>
    `;

    mountEl.innerHTML = `
        <div class="chrono-sf-housing" id="chrono-sf-housing" role="timer" aria-live="off" aria-label="Cronometro 00:00">
            <span class="sf-screw tl" aria-hidden="true"></span>
            <span class="sf-screw tr" aria-hidden="true"></span>
            <span class="sf-screw bl" aria-hidden="true"></span>
            <span class="sf-screw br" aria-hidden="true"></span>
            <span class="chrono-sf-led" aria-hidden="true"></span>

            <div class="chrono-sf-digits" aria-hidden="true">
                ${digitMarkup(0, true)}
                ${digitMarkup(1, true)}
                <span class="chrono-sf-colon is-hour-slot">:</span>
                ${digitMarkup(2)}
                ${digitMarkup(3)}
                <span class="chrono-sf-colon">:</span>
                ${digitMarkup(4)}
                ${digitMarkup(5)}
            </div>

            <input id="hab-time-input"
                   class="chrono-sf-input-overlay"
                   type="text"
                   inputmode="decimal"
                   autocomplete="off"
                   aria-label="Tocca per modificare i minuti">
        </div>
    `;

    const housingEl = mountEl.querySelector('#chrono-sf-housing');
    const inputEl = mountEl.querySelector('#hab-time-input');
    const digitEls = Array.from(mountEl.querySelectorAll('.chrono-sf-cell'));
    const cells = digitEls.map(el => createCellStateEntry(el, '0'));
    let lastSeconds = 0;
    let lastFormatted = '00:00';
    let lastChangedCount = 0;
    let showHoursActive = false;
    let isFocused = false;
    let dirtyWhileFocused = false;

    const onFocus = () => {
        isFocused = true;
        dirtyWhileFocused = false;
        housingEl.classList.add('is-focused');
        onInputFocus(inputEl);
        try { inputEl.select(); } catch (_) {}
    };

    const onInput = () => {
        dirtyWhileFocused = true;
        onInputPreview(inputEl.value);
    };

    const onKeydown = (ev) => {
        if (ev.key === 'Enter') {
            ev.preventDefault();
            inputEl.blur();
        } else if (ev.key === 'Escape') {
            ev.preventDefault();
            dirtyWhileFocused = false;
            onInputCancel(inputEl);
            inputEl.blur();
        }
    };

    const onBlur = () => {
        isFocused = false;
        housingEl.classList.remove('is-focused');
        if (dirtyWhileFocused) {
            dirtyWhileFocused = false;
            onInputCommit(inputEl.value);
        }
    };

    const onChange = () => {
        if (!isFocused && dirtyWhileFocused) {
            dirtyWhileFocused = false;
            onInputCommit(inputEl.value);
        } else if (isFocused) {
            dirtyWhileFocused = false;
            onInputCommit(inputEl.value);
        }
    };

    inputEl?.addEventListener('focus', onFocus);
    inputEl?.addEventListener('input', onInput);
    inputEl?.addEventListener('keydown', onKeydown);
    inputEl?.addEventListener('blur', onBlur);
    inputEl?.addEventListener('change', onChange);

    return {
        setSeconds(totalSeconds, { animate = true } = {}) {
            const safeSec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
            const fmt = formatChronoDisplay(safeSec);
            lastSeconds = safeSec;
            lastFormatted = fmt.text;

            if (fmt.showHours !== showHoursActive) {
                showHoursActive = fmt.showHours;
                housingEl.classList.toggle('is-hours', showHoursActive);
            }

            let changed = 0;
            const startIdx = fmt.showHours ? 0 : 2;
            for (let i = 0; i < 6; i++) {
                const cell = cells[i];
                const nextDigit = fmt.digits[i];
                if (cell.ch === nextDigit) continue;
                changed++;
                if (animate && i >= startIdx) {
                    flipCellOnce(cell, cell.ch, nextDigit, false, prefersReducedMotion, 62);
                } else {
                    applyCellImmediate(cell, nextDigit, false);
                }
            }
            lastChangedCount = changed;
            if (changed > 0) {
                housingEl.setAttribute('aria-label', `Cronometro ${fmt.text}`);
            }
            return changed;
        },

        setInputValue(val, ariaLabel = null) {
            if (!inputEl) return;
            if (!isFocused) {
                inputEl.value = String(val ?? '');
            }
            if (ariaLabel) {
                inputEl.setAttribute('aria-label', ariaLabel);
            }
        },

        setRunning(isRunning) {
            housingEl.classList.toggle('is-running', Boolean(isRunning));
        },

        isFocused() {
            return isFocused;
        },

        blur() {
            inputEl?.blur();
        },

        getInputEl() {
            return inputEl;
        },

        getSeconds() {
            return lastSeconds;
        },

        getFormattedText() {
            return lastFormatted;
        },

        getLastChangedCount() {
            return lastChangedCount;
        },

        destroy() {
            for (const cell of cells) stopCellFlip(cell);
            inputEl?.removeEventListener('focus', onFocus);
            inputEl?.removeEventListener('input', onInput);
            inputEl?.removeEventListener('keydown', onKeydown);
            inputEl?.removeEventListener('blur', onBlur);
            inputEl?.removeEventListener('change', onChange);
        }
    };
}
