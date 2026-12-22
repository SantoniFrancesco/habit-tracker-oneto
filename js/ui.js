/**
 * UTILITÀ UI, TEMA, GRANA PARETE, TOAST, MODALI & POPOVER — ONETO
 */

import { appState } from './state.js';
import { renderOnetoSVG, renderWallTechMarksSVG } from './mascot.js';

const runningAnims = new WeakMap();
let cachedGrainDataUrl = null;
let onModalCloseHook = null;

// Riferimenti DOM root risolti in modo sicuro (compatibile anche con ambienti di test senza DOM)
export const dom = {
    get rootEl() { return typeof document !== 'undefined' ? document.getElementById('app-root') : null; },
    get modalBackdrop() { return typeof document !== 'undefined' ? document.getElementById('modal-backdrop') : null; },
    get modalBox() { return typeof document !== 'undefined' ? document.getElementById('modal-box') : null; },
    get popoverBackdrop() { return typeof document !== 'undefined' ? document.getElementById('cell-popover-backdrop') : null; },
    get popoverEl() { return typeof document !== 'undefined' ? document.getElementById('cell-popover') : null; }
};

export function prefersReducedMotion() {
    return Boolean(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

export function playSmoothAnim(el, keyframes, options) {
    if (!el || typeof el.animate !== 'function' || prefersReducedMotion()) return null;
    const prev = runningAnims.get(el);
    if (prev) {
        try { prev.cancel(); } catch (_) {}
    }
    const anim = el.animate(keyframes, options);
    runningAnims.set(el, anim);
    return anim;
}

export function getShowTechMarks() {
    try { return localStorage.getItem('oneto_tech_marks') === '1'; } catch (_) { return false; }
}

export function setShowTechMarks(enabled) {
    try { localStorage.setItem('oneto_tech_marks', enabled ? '1' : '0'); } catch (_) {}
    const techLayer = document.getElementById('hab-tech-layer');
    if (techLayer) {
        const isLight = appState.settings.theme === 'light';
        techLayer.innerHTML = enabled ? renderWallTechMarksSVG({ isLight }) : '';
    }
}

function buildPeriodicNoiseGrid(periodX, periodY, seedStart) {
    const len = periodX * periodY;
    const grid = new Float32Array(len);
    let s = seedStart >>> 0;
    for (let i = 0; i < len; i++) {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        grid[i] = (s / 4294967296) * 2 - 1;
    }
    return grid;
}

function samplePeriodicNoise(grid, periodX, periodY, u, v) {
    let gx = (u - Math.floor(u)) * periodX;
    let gy = (v - Math.floor(v)) * periodY;
    const x0 = Math.floor(gx);
    const y0 = Math.floor(gy);
    const x1 = (x0 + 1) % periodX;
    const y1 = (y0 + 1) % periodY;
    const tx = gx - x0;
    const ty = gy - y0;
    // Curva quintica di Perlin: transizioni minerali fluide senza alcun artefatto a griglia
    const sx = tx * tx * tx * (tx * (tx * 6 - 15) + 10);
    const sy = ty * ty * ty * (ty * (ty * 6 - 15) + 10);
    const r0 = y0 * periodX;
    const r1 = y1 * periodX;
    const a = grid[r0 + x0] + (grid[r0 + x1] - grid[r0 + x0]) * sx;
    const b = grid[r1 + x0] + (grid[r1 + x1] - grid[r1 + x0]) * sx;
    return a + (b - a) * sy;
}

export function getStaticGrainDataUrl() {
    if (cachedGrainDataUrl !== null) return cachedGrainDataUrl;
    try {
        // Cemento architettonico levigato minimale 256x256 seamless (opaco, fine, zero macchie e zero polvere)
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const img = ctx.createImageData(size, size);
        const data = img.data;

        const gVeil = buildPeriodicNoiseGrid(2, 2, 13371);
        const gStone = buildPeriodicNoiseGrid(48, 48, 51827);
        const gTooth = buildPeriodicNoiseGrid(112, 112, 94117);

        for (let y = 0; y < size; y++) {
            const v = y / size;
            for (let x = 0; x < size; x++) {
                const u = x / size;
                const nVeil = samplePeriodicNoise(gVeil, 2, 2, u, v);
                const nStone = samplePeriodicNoise(gStone, 48, 48, u, v);
                const nTooth = samplePeriodicNoise(gTooth, 112, 112, u, v);

                // 80% grana lapidea fine e compatta + 20% velatura tonale impercettibile
                const raw = nVeil * 0.20 + nStone * 0.38 + nTooth * 0.42;
                const idx = (y * size + x) * 4;

                if (raw < 0) {
                    data[idx] = 44;
                    data[idx + 1] = 36;
                    data[idx + 2] = 30;
                    data[idx + 3] = Math.min(140, Math.round((-raw) * 195));
                } else {
                    data[idx] = 255;
                    data[idx + 1] = 251;
                    data[idx + 2] = 245;
                    data[idx + 3] = Math.min(115, Math.round(raw * 155));
                }
            }
        }
        ctx.putImageData(img, 0, 0);

        // Pochissimi micro-pori minerali radi (14 su 256x256) per autenticità senza sporcare
        let poreSeed = 88213;
        const nextRand = () => {
            poreSeed = (Math.imul(poreSeed, 1664525) + 1013904223) >>> 0;
            return poreSeed / 4294967296;
        };
        ctx.fillStyle = 'rgba(42, 34, 28, 0.26)';
        for (let p = 0; p < 14; p++) {
            const px = Math.round(nextRand() * (size - 4)) + 2;
            const py = Math.round(nextRand() * (size - 4)) + 2;
            ctx.fillRect(px, py, 1, 1);
        }

        cachedGrainDataUrl = canvas.toDataURL('image/png');
    } catch (_) {
        cachedGrainDataUrl = '';
    }
    return cachedGrainDataUrl;
}

export function applyTheme(theme) {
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

export function generateAppleTouchIconPNG() {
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

export function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2500);
}

export function openModal(onClose = null) {
    onModalCloseHook = onClose;
    dom.modalBackdrop?.classList.remove('hidden');
}

export function closeModal() {
    const hook = onModalCloseHook;
    onModalCloseHook = null;
    dom.modalBackdrop?.classList.add('hidden');
    if (typeof hook === 'function') hook();
}

export function closePopover() {
    dom.popoverBackdrop?.classList.add('hidden');
    dom.popoverEl?.classList.add('hidden');
}

export function initOverlayDismiss() {
    dom.popoverBackdrop?.addEventListener('click', closePopover);
    dom.modalBackdrop?.addEventListener('click', (ev) => {
        if (ev.target === dom.modalBackdrop) closeModal();
    });
}

export function downloadFile(content, filename, mimeType) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
