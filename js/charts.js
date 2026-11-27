/**
 * GRAFICO QUANTITATIVO INTERATTIVO (SVG puro, zero dipendenze)
 * Supporta Linea / Barre, linea di riferimento tratteggiata, tooltip touch/hover
 * e statistiche calcolate esclusivamente sui giorni registrati (escludendo i vuoti).
 */

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}

function formatShortDate(iso) {
    const [, m, d] = iso.split('-');
    return `${Number(d)}/${Number(m)}`;
}

function formatNumber(n) {
    if (!Number.isFinite(n)) return '—';
    return Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ',');
}

export function renderQuantitativeChart(container, { category, dateSeries, entriesMap, chartType = 'line' }) {
    if (!category) {
        container.innerHTML = `<div class="empty-state">Aggiungi una categoria Quantitativa dalle Impostazioni per vedere il grafico.</div>`;
        return;
    }

    const points = dateSeries.map((dateStr, idx) => {
        const entry = entriesMap.get(`${dateStr}::${category.id}`);
        const val = entry && entry.value_num !== null && entry.value_num !== undefined
            ? Number(entry.value_num)
            : null;
        return { dateStr, idx, value: Number.isFinite(val) ? val : null };
    });

    const recorded = points.filter(p => p.value !== null);
    const count = recorded.length;
    const values = recorded.map(p => p.value);
    const sum = values.reduce((a, b) => a + b, 0);
    const avg = count > 0 ? sum / count : NaN;
    const min = count > 0 ? Math.min(...values) : NaN;
    const max = count > 0 ? Math.max(...values) : NaN;

    if (count === 0) {
        container.innerHTML = `
            <div class="empty-state">
                Nessun valore registrato per <strong>${escapeHtml(category.name)}</strong> in questo periodo.
            </div>
        `;
        return;
    }

    const width = 620;
    const height = 220;
    const pad = { top: 20, right: 16, bottom: 32, left: 42 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const targetVal = category.target !== null && Number.isFinite(Number(category.target))
        ? Number(category.target)
        : null;

    const maxData = Math.max(...values, targetVal || 0, 1);
    const yMax = Math.ceil(maxData * 1.15);
    const xCount = points.length;

    const xFor = (i) => {
        if (xCount === 1) return pad.left + plotW / 2;
        return pad.left + (i / (xCount - 1)) * plotW;
    };
    const yFor = (v) => pad.top + plotH - (v / yMax) * plotH;

    // Griglia orizzontale (4 tacche)
    const gridLines = [0, 0.33, 0.66, 1].map(ratio => {
        const val = Math.round(yMax * ratio);
        const y = yFor(val);
        return `
            <line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}"
                  stroke="var(--border-subtle)" stroke-dasharray="${ratio === 0 ? '0' : '3 4'}"/>
            <text x="${pad.left - 8}" y="${y + 4}" text-anchor="end"
                  font-size="11" fill="var(--text-muted)">${val}</text>
        `;
    }).join('');

    // Etichette asse X diradate in modo intelligente
    const stepLbl = Math.max(1, Math.ceil(xCount / 6));
    const xLabels = points.map((p, i) => {
        if (i !== 0 && i !== xCount - 1 && i % stepLbl !== 0) return '';
        return `<text x="${xFor(i)}" y="${height - 8}" text-anchor="middle"
                      font-size="11" fill="var(--text-muted)">${formatShortDate(p.dateStr)}</text>`;
    }).join('');

    // Linea di riferimento opzionale tratteggiata
    const refLine = targetVal !== null ? `
        <line x1="${pad.left}" y1="${yFor(targetVal)}" x2="${width - pad.right}" y2="${yFor(targetVal)}"
              stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.85"/>
        <text x="${width - pad.right}" y="${yFor(targetVal) - 5}" text-anchor="end"
              font-size="10.5" font-weight="600" fill="var(--accent)">Rif. ${targetVal} ${escapeHtml(category.unit)}</text>
    ` : '';

    const accentColor = category.color || '#60A5FA';
    let seriesMarkup = '';

    if (chartType === 'bar') {
        const barW = Math.max(6, Math.min(28, (plotW / Math.max(xCount, 1)) * 0.62));
        seriesMarkup = points.map((p, i) => {
            if (p.value === null) return '';
            const cx = xFor(i);
            const y = yFor(p.value);
            const h = Math.max(3, pad.top + plotH - y);
            return `
                <rect class="chart-hit" data-idx="${i}"
                      x="${cx - barW / 2}" y="${y}" width="${barW}" height="${h}"
                      rx="${Math.min(6, barW / 2)}" fill="${accentColor}" opacity="0.88"/>
            `;
        }).join('');
    } else {
        // Linea continua tra i giorni registrati (ignora i vuoti senza scendere a 0)
        const linePath = recorded.map((p, idx) => {
            const cmd = idx === 0 ? 'M' : 'L';
            return `${cmd}${xFor(p.idx).toFixed(1)},${yFor(p.value).toFixed(1)}`;
        }).join(' ');

        const firstP = recorded[0];
        const lastP = recorded[recorded.length - 1];
        const areaPath = recorded.length > 1
            ? `${linePath} L${xFor(lastP.idx).toFixed(1)},${(pad.top + plotH).toFixed(1)} L${xFor(firstP.idx).toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`
            : '';

        const gradId = `grad_${category.id.replace(/[^a-zA-Z0-9]/g, '')}`;
        const dots = recorded.map(p => `
            <circle cx="${xFor(p.idx)}" cy="${yFor(p.value)}" r="4.8"
                    fill="var(--bg-card)" stroke="${accentColor}" stroke-width="2.6"/>
            <circle class="chart-hit" data-idx="${p.idx}" cx="${xFor(p.idx)}" cy="${yFor(p.value)}"
                    r="16" fill="transparent" style="cursor:pointer"/>
        `).join('');

        seriesMarkup = `
            <defs>
                <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.32"/>
                    <stop offset="100%" stop-color="${accentColor}" stop-opacity="0.0"/>
                </linearGradient>
            </defs>
            ${areaPath ? `<path d="${areaPath}" fill="url(#${gradId})"/>` : ''}
            ${recorded.length > 1 ? `<path d="${linePath}" fill="none" stroke="${accentColor}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
            ${dots}
        `;
    }

    container.innerHTML = `
        <div class="chart-wrap">
            <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafico ${escapeHtml(category.name)}">
                ${gridLines}
                ${refLine}
                ${seriesMarkup}
                ${xLabels}
            </svg>
            <div class="chart-tooltip hidden"></div>
        </div>
        <div class="chart-stats-grid">
            <div class="chart-stat">
                <div class="chart-stat-val">${formatNumber(avg)} <small>${escapeHtml(category.unit)}</small></div>
                <div class="chart-stat-lbl">Media (su ${count}g)</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${formatNumber(min)}</div>
                <div class="chart-stat-lbl">Minimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${formatNumber(max)}</div>
                <div class="chart-stat-lbl">Massimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${formatNumber(sum)}</div>
                <div class="chart-stat-lbl">Totale</div>
            </div>
        </div>
    `;

    // Tooltip interattivo su hover e tocco mobile
    const wrap = container.querySelector('.chart-wrap');
    const tooltip = container.querySelector('.chart-tooltip');
    const svg = container.querySelector('.chart-svg');

    const showTip = (idx) => {
        const pt = points[idx];
        if (!pt || pt.value === null) return;
        const rect = svg.getBoundingClientRect();
        const px = (xFor(idx) / width) * rect.width;
        const py = (yFor(pt.value) / height) * rect.height;

        tooltip.innerHTML = `<strong>${formatShortDate(pt.dateStr)}</strong> · ${formatNumber(pt.value)} ${escapeHtml(category.unit)}`;
        tooltip.style.left = `${Math.max(48, Math.min(rect.width - 48, px))}px`;
        tooltip.style.top = `${Math.max(28, py)}px`;
        tooltip.classList.remove('hidden');
    };

    wrap.querySelectorAll('.chart-hit').forEach(el => {
        const idx = Number(el.dataset.idx);
        el.addEventListener('mouseenter', () => showTip(idx));
        el.addEventListener('pointerdown', (ev) => {
            ev.stopPropagation();
            showTip(idx);
        });
    });

    wrap.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
}