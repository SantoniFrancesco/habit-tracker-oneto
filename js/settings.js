/**
 * VISTA 3: IMPOSTAZIONI FRAMELESS SULLA PARETE, ARCHIVIAZIONE ABITUDINI,
 * RIORDINO DRAG-AND-DROP TATTILE (TOUCH + MOUSE) & EXPORT/IMPORT DATI — ONETO
 */

import { CONFIG } from './config.js';
import {
    MAX_CATEGORY_NAME_LEN,
    TIME_STEP,
    appState,
    escapeHtml,
    getActiveCategories,
    getArchivedCategories,
    getTodayStr
} from './state.js';
import {
    applyTheme,
    closeModal,
    dom,
    downloadFile,
    getShowTechMarks,
    openModal,
    setShowTechMarks,
    showToast
} from './ui.js';
import { playFeedback } from './audio.js';
import { loadProfilesList, logoutProfile } from './auth.js';
import {
    deleteCategory,
    restoreFromBackup,
    saveCategoriesOrder,
    saveSettings,
    upsertCategory
} from './storage.js';
import { getNumericThresholds, migrateBackupPayload } from './migrations.js';
import { renderCurrentView } from './sidewalk-shell.js';

const settingsCallbacks = {
    onReloadUserState: null,
    onSignedOut: null
};

let cleanupActiveDrag = null;

export function registerSettingsCallbacks(cbs) {
    Object.assign(settingsCallbacks, cbs);
}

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
    downloadFile(csv, `oneto-${appState.profile.slug}-${getTodayStr()}.csv`, 'text/csv;charset=utf-8');
    playFeedback('confirm');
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
        `oneto-backup-${appState.profile.slug}-${getTodayStr()}.json`,
        'application/json'
    );
    playFeedback('confirm');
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
        await settingsCallbacks.onReloadUserState?.();
        renderCurrentView();
        playFeedback('confirm');
        showToast('Backup ripristinato!');
    } catch (err) {
        playFeedback('warning');
        showToast(`Errore ripristino: ${err.message}`);
    } finally {
        ev.target.value = '';
    }
}

function formatCategoryMeta(c) {
    const th = c.type === 'numeric' ? getNumericThresholds(c) : null;
    const typeText = c.type === 'semaphore'
        ? 'Semaforo'
        : `A tempo (${escapeHtml(c.unit || 'min')} · G ${th.yellowMin} · V ${th.greenMin})`;
    return `${typeText} · ${c.frequency === 'daily' ? 'Quotidiana' : 'Flessibile'}`;
}

export function renderSettingsView(container) {
    if (cleanupActiveDrag) {
        cleanupActiveDrag();
        cleanupActiveDrag = null;
    }

    const s = appState.settings;
    const activeCats = getActiveCategories();
    const archivedCats = getArchivedCategories();
    const showArchived = Boolean(appState.showArchivedSettings) && archivedCats.length > 0;
    const ico = (d) => `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const gripSvg = `<svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true"><circle cx="3.2" cy="3" r="1.25"/><circle cx="8.8" cy="3" r="1.25"/><circle cx="3.2" cy="8" r="1.25"/><circle cx="8.8" cy="8" r="1.25"/><circle cx="3.2" cy="13" r="1.25"/><circle cx="8.8" cy="13" r="1.25"/></svg>`;
    const archiveIco = ico('<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>');
    const restoreIco = ico('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>');
    const editIco = ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>');
    const trashIco = ico('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>');

    container.innerHTML = `
        <div class="subview-header">
            <div class="subview-title-group">
                <span class="subview-kicker">Sistema</span>
                <h2 class="subview-title">Impostazioni</h2>
            </div>
            <button id="add-cat-btn" class="btn btn-primary btn-sm">+ Nuova</button>
        </div>

        <!-- SEZIONE 1: ABITUDINI ATTIVE (RIORDINO DRAG-AND-DROP) + ARCHIVIATE -->
        <section class="settings-section" aria-label="Gestione abitudini">
            <div class="settings-section-head">
                <h3 class="settings-kicker">Le tue abitudini (${activeCats.length})</h3>
                ${activeCats.length > 1 ? `<span class="settings-drag-hint">Trascina per ordinare</span>` : ''}
            </div>

            ${activeCats.length === 0 ? `
                <div class="empty-state" style="padding:16px 8px">
                    Nessuna abitudine attiva. Tocca <strong>+ Nuova</strong> o ripristina un'abitudine archiviata.
                </div>
            ` : `
                <div class="cat-manage-list" id="active-cats-list" role="list">
                    ${activeCats.map((c, idx) => `
                        <div class="cat-manage-item" data-cat-id="${escapeHtml(c.id)}" data-idx="${idx}" role="listitem">
                            ${activeCats.length > 1 ? `
                                <button type="button" class="cat-drag-handle"
                                        data-drag-handle="1"
                                        aria-label="Trascina ${escapeHtml(c.name)} per riordinare"
                                        title="Trascina per riordinare">${gripSvg}</button>
                            ` : ''}
                            <div class="cat-manage-info">
                                <div class="cat-manage-title">${escapeHtml(c.name)}</div>
                                <div class="cat-manage-sub">${formatCategoryMeta(c)}</div>
                            </div>
                            <div class="cat-manage-actions">
                                <button type="button" class="mini-icon-btn" data-edit-cat-id="${escapeHtml(c.id)}" title="Modifica" aria-label="Modifica ${escapeHtml(c.name)}">${editIco}</button>
                                <button type="button" class="mini-icon-btn" data-archive-cat-id="${escapeHtml(c.id)}" title="Archivia" aria-label="Archivia ${escapeHtml(c.name)}">${archiveIco}</button>
                                <button type="button" class="mini-icon-btn danger" data-del-cat-id="${escapeHtml(c.id)}" title="Elimina" aria-label="Elimina ${escapeHtml(c.name)}">${trashIco}</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `}

            ${archivedCats.length > 0 ? `
                <div class="archived-block">
                    <button type="button" id="toggle-archived-btn" class="archived-toggle-btn ${showArchived ? 'is-open' : ''}"
                            aria-expanded="${showArchived}">
                        <span>Archiviate (${archivedCats.length})</span>
                        <svg class="archived-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="6 9 12 15 18 9"/>
                        </svg>
                    </button>

                    ${showArchived ? `
                        <div class="archived-list" role="list">
                            ${archivedCats.map(c => `
                                <div class="cat-manage-item is-archived" role="listitem">
                                    <div class="cat-manage-info">
                                        <div class="cat-manage-title">${escapeHtml(c.name)}</div>
                                        <div class="cat-manage-sub">${formatCategoryMeta(c)}</div>
                                    </div>
                                    <div class="cat-manage-actions">
                                        <button type="button" class="restore-cat-btn" data-restore-cat-id="${escapeHtml(c.id)}" aria-label="Ripristina ${escapeHtml(c.name)}">
                                            ${restoreIco}
                                            <span>Ripristina</span>
                                        </button>
                                        <button type="button" class="mini-icon-btn danger" data-del-cat-id="${escapeHtml(c.id)}" title="Elimina definitivamente" aria-label="Elimina ${escapeHtml(c.name)}">${trashIco}</button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            ` : ''}
        </section>

        <!-- SEZIONE 2: PREFERENZE -->
        <section class="settings-section" aria-label="Preferenze">
            <h3 class="settings-kicker">Preferenze</h3>

            <div class="toggle-row">
                <div>
                    <div class="toggle-title">Tema scuro</div>
                    <div class="toggle-sub">Passa tra habitat chiaro e notturno</div>
                </div>
                <button id="set-theme-switch" class="switch ${s.theme !== 'light' ? 'on' : ''}" role="switch" aria-checked="${s.theme !== 'light'}"></button>
            </div>

            <div class="toggle-row">
                <div>
                    <div class="toggle-title">Suoni discreti</div>
                    <div class="toggle-sub">Suoni e vibrazioni leggere al tocco</div>
                </div>
                <button id="set-sound-switch" class="switch ${s.sound_enabled ? 'on' : ''}" role="switch" aria-checked="${s.sound_enabled}"></button>
            </div>

            <div class="toggle-row">
                <div>
                    <div class="toggle-title">Dettagli tecnici parete</div>
                    <div class="toggle-sub">Mostra codici e quote sull'habitat</div>
                </div>
                <button id="set-tech-marks-switch" class="switch ${getShowTechMarks() ? 'on' : ''}" role="switch" aria-checked="${getShowTechMarks()}"></button>
            </div>
        </section>

        <!-- SEZIONE 3: PROFILO & DATI -->
        <section class="settings-section" aria-label="Profilo e dati">
            <h3 class="settings-kicker">Profilo & Dati</h3>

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

            <div class="actions-grid settings-data-actions">
                <button id="export-csv-btn" class="btn btn-recessed btn-sm">Esporta CSV</button>
                <button id="export-json-btn" class="btn btn-recessed btn-sm">Backup JSON</button>
                <label class="btn btn-recessed btn-sm" style="cursor:pointer">
                    Ripristina JSON
                    <input id="import-json-input" type="file" accept="application/json" class="hidden">
                </label>
            </div>
        </section>
    `;

    bindSettingsEvents();
}

async function applyActiveCategoriesReorder(nextActiveList) {
    const prevActive = getActiveCategories();
    const currentSelectedId = prevActive[appState.activeCategoryIndex]?.id || null;
    const archivedCats = getArchivedCategories();
    const merged = [...nextActiveList, ...archivedCats].map((c, i) => ({ ...c, sort_order: i + 1 }));
    const prevCategories = appState.categories;

    appState.categories = merged;
    if (currentSelectedId) {
        const nextActiveIdx = nextActiveList.findIndex(c => c.id === currentSelectedId);
        if (nextActiveIdx >= 0) appState.activeCategoryIndex = nextActiveIdx;
    }

    renderCurrentView();
    try {
        await saveCategoriesOrder(appState.user.id, appState.categories);
    } catch (_) {
        appState.categories = prevCategories;
        renderCurrentView();
        playFeedback('warning');
        showToast('Impossibile salvare il nuovo ordine.');
    }
}

async function toggleCategoryArchived(catId, nextArchived) {
    const target = appState.categories.find(c => c.id === catId);
    if (!target || Boolean(target.archived) === nextArchived) return;

    const prevCategories = appState.categories;
    const prevActive = getActiveCategories();
    const currentSelectedId = prevActive[appState.activeCategoryIndex]?.id || null;

    const updatedCat = { ...target, archived: nextArchived };
    const nextActive = appState.categories
        .filter(c => c.id !== catId && !c.archived);
    const nextArchivedList = appState.categories
        .filter(c => c.id !== catId && Boolean(c.archived));

    if (nextArchived) {
        nextArchivedList.unshift(updatedCat);
    } else {
        nextActive.push(updatedCat);
    }

    const ordered = [...nextActive, ...nextArchivedList].map((c, i) => ({ ...c, sort_order: i + 1 }));
    appState.categories = ordered;

    if (currentSelectedId && currentSelectedId !== catId) {
        const idx = nextActive.findIndex(c => c.id === currentSelectedId);
        appState.activeCategoryIndex = idx >= 0 ? idx : Math.max(0, Math.min(appState.activeCategoryIndex, nextActive.length - 1));
    } else {
        appState.activeCategoryIndex = Math.max(0, Math.min(appState.activeCategoryIndex, nextActive.length - 1));
    }

    if (nextArchivedList.length === 0) {
        appState.showArchivedSettings = false;
    }

    playFeedback(nextArchived ? 'toggle-off' : 'confirm');
    renderCurrentView();

    try {
        const persistedTarget = ordered.find(c => c.id === catId) || updatedCat;
        await upsertCategory(appState.user.id, persistedTarget);
        await saveCategoriesOrder(appState.user.id, ordered);
        showToast(nextArchived
            ? `"${target.name}" archiviata. Lo storico resta intatto.`
            : `"${target.name}" ripristinata nell'Habitat.`);
    } catch (_) {
        appState.categories = prevCategories;
        renderCurrentView();
        playFeedback('warning');
        showToast('Errore di sincronizzazione con Supabase.');
    }
}

function bindCategoryDragAndDrop(listEl) {
    if (!listEl) return;
    const rows = Array.from(listEl.querySelectorAll('.cat-manage-item'));
    if (rows.length <= 1) return;

    // Riordino accessibile da tastiera (Su/Giù sulla maniglia)
    rows.forEach((row, idx) => {
        const handle = row.querySelector('[data-drag-handle]');
        handle?.addEventListener('keydown', async (ev) => {
            if (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown') return;
            ev.preventDefault();
            const dir = ev.key === 'ArrowUp' ? -1 : 1;
            const targetIdx = idx + dir;
            const active = getActiveCategories();
            if (targetIdx < 0 || targetIdx >= active.length) return;
            const next = [...active];
            [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
            playFeedback('drag-step');
            await applyActiveCategoriesReorder(next);
        });
    });

    // Drag-and-drop tattile unificato (touch + mouse via Pointer Events, 60/120 FPS su GPU)
    let activeDrag = null;

    const onPointerDown = (ev) => {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        const handle = ev.target.closest?.('[data-drag-handle]');
        if (!handle) return;
        const dragRow = handle.closest('.cat-manage-item');
        if (!dragRow) return;

        const currentRows = Array.from(listEl.querySelectorAll('.cat-manage-item'));
        const startIdx = currentRows.indexOf(dragRow);
        if (startIdx < 0 || currentRows.length <= 1) return;

        ev.preventDefault();
        try { handle.setPointerCapture?.(ev.pointerId); } catch (_) {}

        const rects = currentRows.map(el => el.getBoundingClientRect());
        const dragHeight = rects[startIdx].height || 54;
        const centers = rects.map(r => r.top + r.height / 2);
        const startY = ev.clientY;
        const minDy = rects[0].top - rects[startIdx].top - 8;
        const maxDy = rects[rects.length - 1].bottom - rects[startIdx].bottom + 8;

        listEl.classList.add('is-reordering');
        dragRow.classList.add('is-dragging');
        playFeedback('drag-grab');

        let targetIdx = startIdx;
        let pendingDy = 0;
        let rafId = null;

        const applyDragFrame = () => {
            rafId = null;
            if (!activeDrag) return;
            const clampedDy = Math.max(minDy, Math.min(maxDy, pendingDy));
            dragRow.style.transform = `translate3d(0, ${clampedDy.toFixed(1)}px, 0) scale(1.015)`;

            const dragCenter = centers[startIdx] + clampedDy;
            let nextIdx = startIdx;
            if (clampedDy < 0) {
                for (let i = startIdx - 1; i >= 0; i--) {
                    if (dragCenter < centers[i]) nextIdx = i;
                }
            } else if (clampedDy > 0) {
                for (let i = startIdx + 1; i < centers.length; i++) {
                    if (dragCenter > centers[i]) nextIdx = i;
                }
            }

            if (nextIdx !== targetIdx) {
                targetIdx = nextIdx;
                playFeedback('drag-step');
                for (let i = 0; i < currentRows.length; i++) {
                    if (i === startIdx) continue;
                    let shift = 0;
                    if (startIdx < targetIdx && i > startIdx && i <= targetIdx) {
                        shift = -dragHeight;
                    } else if (startIdx > targetIdx && i >= targetIdx && i < startIdx) {
                        shift = dragHeight;
                    }
                    currentRows[i].style.transform = shift ? `translate3d(0, ${shift.toFixed(1)}px, 0)` : '';
                }
            }
        };

        const onPointerMove = (moveEv) => {
            if (!activeDrag || moveEv.pointerId !== activeDrag.pointerId) return;
            moveEv.preventDefault();
            pendingDy = moveEv.clientY - startY;
            if (!rafId) rafId = requestAnimationFrame(applyDragFrame);
        };

        const finishDrag = async (cancelled = false) => {
            if (!activeDrag) return;
            const finalIdx = targetIdx;
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('pointercancel', onPointerCancel);
            try { handle.releasePointerCapture?.(activeDrag.pointerId); } catch (_) {}
            activeDrag = null;
            cleanupActiveDrag = null;

            listEl.classList.remove('is-reordering');
            dragRow.classList.remove('is-dragging');
            for (const r of currentRows) {
                r.style.transform = '';
            }

            if (!cancelled && finalIdx !== startIdx) {
                const active = getActiveCategories();
                if (startIdx < active.length && finalIdx < active.length) {
                    const next = [...active];
                    const [moved] = next.splice(startIdx, 1);
                    next.splice(finalIdx, 0, moved);
                    playFeedback('drag-drop');
                    await applyActiveCategoriesReorder(next);
                }
            }
        };

        const onPointerUp = (upEv) => {
            if (!activeDrag || upEv.pointerId !== activeDrag.pointerId) return;
            finishDrag(false);
        };

        const onPointerCancel = (cancelEv) => {
            if (!activeDrag || cancelEv.pointerId !== activeDrag.pointerId) return;
            finishDrag(true);
        };

        activeDrag = { pointerId: ev.pointerId };
        cleanupActiveDrag = () => finishDrag(true);
        window.addEventListener('pointermove', onPointerMove, { passive: false });
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('pointercancel', onPointerCancel);
    };

    listEl.addEventListener('pointerdown', onPointerDown);
}

function bindSettingsEvents() {
    document.getElementById('add-cat-btn')?.addEventListener('click', () => {
        playFeedback('action');
        openCategoryModal(null);
    });

    bindCategoryDragAndDrop(document.getElementById('active-cats-list'));

    document.querySelectorAll('#pane-settings [data-edit-cat-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = appState.categories.find(c => c.id === btn.dataset.editCatId);
            if (cat) {
                playFeedback('action');
                openCategoryModal(cat);
            }
        });
    });

    document.querySelectorAll('#pane-settings [data-archive-cat-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            toggleCategoryArchived(btn.dataset.archiveCatId, true);
        });
    });

    document.querySelectorAll('#pane-settings [data-restore-cat-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            toggleCategoryArchived(btn.dataset.restoreCatId, false);
        });
    });

    document.getElementById('toggle-archived-btn')?.addEventListener('click', () => {
        appState.showArchivedSettings = !appState.showArchivedSettings;
        playFeedback(appState.showArchivedSettings ? 'toggle-on' : 'toggle-off');
        renderCurrentView();
    });

    document.querySelectorAll('#pane-settings [data-del-cat-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = appState.categories.find(c => c.id === btn.dataset.delCatId);
            if (!cat) return;
            playFeedback('warning');
            openConfirmModal({
                title: `Elimina "${cat.name}"`,
                message: 'Cancellazione definitiva: verranno rimossi anche tutti i dati storici associati a questa abitudine.',
                confirmLabel: 'Elimina',
                danger: true,
                onConfirm: async () => {
                    playFeedback('clear');
                    await deleteCategory(appState.user.id, cat.id);
                    await settingsCallbacks.onReloadUserState?.();
                    renderCurrentView();
                    showToast('Abitudine eliminata.');
                }
            });
        });
    });

    const themeSwitch = document.getElementById('set-theme-switch');
    themeSwitch?.addEventListener('click', async () => {
        const next = appState.settings.theme === 'light' ? 'dark' : 'light';
        const isDark = next !== 'light';
        appState.settings.theme = next;
        applyTheme(next);
        themeSwitch.classList.toggle('on', isDark);
        themeSwitch.setAttribute('aria-checked', String(isDark));
        playFeedback(isDark ? 'toggle-on' : 'toggle-off');
        try { await saveSettings(appState.user.id, { theme: next }); } catch (_) {}
    });

    const soundSwitch = document.getElementById('set-sound-switch');
    soundSwitch?.addEventListener('click', async () => {
        const next = !appState.settings.sound_enabled;
        appState.settings.sound_enabled = next;
        soundSwitch.classList.toggle('on', next);
        soundSwitch.setAttribute('aria-checked', String(next));
        if (next) playFeedback('toggle-on');
        try { await saveSettings(appState.user.id, { sound_enabled: next }); } catch (_) {}
    });

    const techMarksSwitch = document.getElementById('set-tech-marks-switch');
    techMarksSwitch?.addEventListener('click', () => {
        const next = !getShowTechMarks();
        setShowTechMarks(next);
        techMarksSwitch.classList.toggle('on', next);
        techMarksSwitch.setAttribute('aria-checked', String(next));
        playFeedback(next ? 'toggle-on' : 'toggle-off');
    });

    document.getElementById('settings-logout-btn')?.addEventListener('click', async () => {
        playFeedback('action');
        await logoutProfile();
        appState.authenticated = false;
        appState.user = null;
        appState.profile = null;
        appState.profiles = await loadProfilesList();
        settingsCallbacks.onSignedOut?.();
    });

    document.getElementById('export-csv-btn')?.addEventListener('click', exportCSV);
    document.getElementById('export-json-btn')?.addEventListener('click', exportBackupJSON);
    document.getElementById('import-json-input')?.addEventListener('change', handleImportBackupJSON);
}

// ============================================================================
// MODALI (CATEGORIA & CONFERMA)
// ============================================================================
function openCategoryModal(existingCat) {
    const modalBox = dom.modalBox;
    if (!modalBox) return;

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
        sort_order: getActiveCategories().length + 1,
        archived: false
    };
    const { yellowMin, greenMin } = getNumericThresholds(cat);

    modalBox.innerHTML = `
        <div class="modal-header">
            <h3>${isEdit ? 'Modifica abitudine' : 'Nuova abitudine'}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>

        <form id="cat-form">
            <div class="field">
                <label for="cat-name">Nome (max ${MAX_CATEGORY_NAME_LEN} caratteri)</label>
                <input id="cat-name" class="input" required maxlength="${MAX_CATEGORY_NAME_LEN}" value="${escapeHtml(cat.name)}" placeholder="Es. Lettura">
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
        playFeedback('tick');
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
            name: document.getElementById('cat-name').value.trim().slice(0, MAX_CATEGORY_NAME_LEN),
            icon: cat.icon || '●',
            type: typeSel.value,
            frequency: document.getElementById('cat-freq').value,
            unit: isNum ? (unitInput.value.trim() || 'min') : '',
            step: isNum ? TIME_STEP : 1,
            target: isNum ? safeGreen : null,
            color: document.getElementById('cat-color').value || '#BD7052',
            quick_chips: isNum ? [safeYellow, safeGreen] : [],
            sort_order: cat.sort_order,
            archived: Boolean(cat.archived)
        };

        closeModal();
        playFeedback('confirm');
        await upsertCategory(appState.user.id, payload);
        await settingsCallbacks.onReloadUserState?.();
        renderCurrentView();
        showToast(isEdit ? 'Abitudine aggiornata.' : 'Abitudine aggiunta.');
    });
}

function openConfirmModal({ title, message, confirmLabel = 'Conferma', danger = false, onConfirm }) {
    const modalBox = dom.modalBox;
    if (!modalBox) return;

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
