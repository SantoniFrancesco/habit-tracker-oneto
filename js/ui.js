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

export function getStaticGrainDataUrl() {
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
