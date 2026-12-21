/**
 * VISTA 2: STORICO (GRIGLIA UNIFICATA DI PALLINI SENZA LINEE · 7G & MESE)
 * - Abitudini = Righe (altezza rigorosamente costante, fino a 2 righe per nomi composti)
 * - Giorni cliccabili = Colonne (apertura diretta del giorno nell'Habitat)
 * - Vista Mese: tutti i 28-31 giorni visibili in una sola schermata senza scroll orizzontale
 */

import {
    IT_MONTHS_SHORT,
    IT_MONTHS_UPPER,
    IT_WEEKDAYS_NARROW,
    appState,
    escapeHtml,
    getDateSeriesEndingAt,
    getMonthDaysList,
    getTodayStr,
    habitatRuntime,
    isCurrentHistoryMonth,
    isEntryFilled,
    parseLocalDate,
    stepHistoryMonth
} from './state.js';
import { playFeedback } from './audio.js';
import { getNumericSemaphoreColor } from './migrations.js';
import { renderQuantitativeChart } from './charts.js';
import { glideToTab, renderCurrentView } from './sidewalk-shell.js';
import { flushHabitatNoteSave } from './habitat.js';

function getCellSemaphoreColor(cat, entry) {
    if (!entry) return null;
    if (cat.type === 'semaphore') return entry.value_color || null;
    if (isEntryFilled(cat, entry)) return getNumericSemaphoreColor(cat, entry.value_num) || null;
    return null;
}

export function syncHistorySelectedDayUI(container) {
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
    playFeedback('day');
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
            isOdd: d.day % 2 === 1,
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
            isOdd: dt.getDate() % 2 === 1,
            isToday: iso === todayStr,
            isFuture: iso > todayStr,
            isSelected: iso === selDate,
            hasNote: Boolean(notesMap.get(iso)?.note?.trim())
        };
    });
}

function getHistoryVisibleCategories(dayItems, entriesMap) {
    return appState.categories.filter(c => {
        if (!c.archived) return true;
        // Categorie archiviate: restano visibili nei periodi in cui hanno registrazioni storiche
        return dayItems.some(d => !d.isFuture && isEntryFilled(c, entriesMap.get(`${d.iso}::${c.id}`)));
    });
}

function renderHistoryMatrixMarkup({ isMonth, dayItems, entriesMap }) {
    const cats = getHistoryVisibleCategories(dayItems, entriesMap);

    if (cats.length === 0) {
        return `<div class="empty-state">Aggiungi un'abitudine dalle Impostazioni per iniziare lo storico.</div>`;
    }

    const colStyle = isMonth ? `style="--m-days:${dayItems.length}"` : '';

    return `
        <div class="hist-matrix ${isMonth ? 'is-month' : 'is-7d'}" ${colStyle} role="region" aria-label="${isMonth ? 'Storico mensile' : 'Ultimi 7 giorni'}">
            <div class="hist-names-col">
                <div class="hist-corner-spacer" aria-hidden="true"></div>
                ${cats.map(c => `
                    <div class="hist-habit-name ${c.archived ? 'is-archived' : ''}" title="${escapeHtml(c.name)}${c.archived ? ' (archiviata)' : ''}">
                        <span class="hist-habit-text">${escapeHtml(c.name)}</span>
                    </div>
                `).join('')}
            </div>

            <div class="hist-days-area">
                <div class="hist-days-head">
                    ${dayItems.map(d => {
                        const cls = [
                            'hist-day-btn',
                            d.isToday ? 'is-today' : '',
                            d.isFuture ? 'is-future' : '',
                            d.isSelected ? 'is-selected' : '',
                            d.hasNote ? 'has-note' : '',
                            isMonth ? (d.isOdd ? 'is-odd' : 'is-even') : ''
                        ].filter(Boolean).join(' ');
                        return `
                            <button type="button"
                                    class="${cls}"
                                    data-open-day="${d.iso}"
                                    ${d.isFuture ? 'disabled' : ''}
                                    title="Apri ${d.day} ${IT_MONTHS_SHORT[d.month]} nell'Habitat"
                                    aria-label="Apri ${d.day} ${IT_MONTHS_SHORT[d.month]} nell'Habitat">
                                ${isMonth ? '' : `<span class="hist-day-wk">${d.wk}</span>`}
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
                                <span class="hist-dot-slot">
                                    <span class="hist-dot ${stateCls}" aria-hidden="true"></span>
                                </span>
                            `;
                        }).join('')}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

export function renderHistoryView(container) {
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

    const quantCats = appState.categories.filter(c => {
        if (c.type !== 'numeric') return false;
        if (!c.archived) return true;
        return chartSeries.some(iso => isEntryFilled(c, entriesMap.get(`${iso}::${c.id}`)));
    });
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
        <section class="hist-section ${isMonth ? 'is-month-section' : ''}" id="hist-section" aria-label="Recap abitudini">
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
                        ${quantCats.map(c => `<option value="${escapeHtml(c.id)}" ${c.id === selectedQuant?.id ? 'selected' : ''}>${escapeHtml(c.name)}${c.unit ? ` (${escapeHtml(c.unit)})` : ''}${c.archived ? ' · archiviata' : ''}</option>`).join('')}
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
            playFeedback('toggle-on');
            renderCurrentView();
        });
    });

    document.getElementById('hist-prev-month')?.addEventListener('click', () => {
        if (stepHistoryMonth(-1)) {
            playFeedback('tick');
            renderCurrentView();
        }
    });

    document.getElementById('hist-next-month')?.addEventListener('click', () => {
        if (stepHistoryMonth(1)) {
            playFeedback('tick');
            renderCurrentView();
        }
    });

    document.getElementById('hist-today-month')?.addEventListener('click', () => {
        const now = new Date();
        appState.historyYear = now.getFullYear();
        appState.historyMonth = now.getMonth();
        playFeedback('day');
        renderCurrentView();
    });

    // Swipe orizzontale su tutta l'area Mese per cambiare mese (zero scroll orizzontale interno)
    const histSection = isMonth ? document.getElementById('hist-section') : null;
    if (histSection) {
        let sx = 0;
        let sy = 0;
        histSection.addEventListener('touchstart', (ev) => {
            if (ev.touches.length !== 1) return;
            sx = ev.touches[0].clientX;
            sy = ev.touches[0].clientY;
        }, { passive: true });
        histSection.addEventListener('touchend', (ev) => {
            if (ev.changedTouches.length !== 1) return;
            const dx = ev.changedTouches[0].clientX - sx;
            const dy = ev.changedTouches[0].clientY - sy;
            if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.45) {
                const delta = dx > 0 ? -1 : 1;
                if (stepHistoryMonth(delta)) {
                    playFeedback('tick');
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

    document.getElementById('chart-cat-select')?.addEventListener('change', (ev) => {
        appState.chartCategoryId = ev.target.value;
        playFeedback('tick');
        renderCurrentView();
    });

    document.querySelectorAll('#pane-history [data-chart-type]').forEach(btn => {
        btn.addEventListener('click', () => {
            const nextType = btn.dataset.chartType;
            if (nextType === appState.chartType) return;
            appState.chartType = nextType;
            playFeedback('toggle-on');
            renderCurrentView();
        });
    });
}
