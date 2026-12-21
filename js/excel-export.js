/**
 * ESPORTAZIONE NATIVA EXCEL (.xlsx / OOXML, ZERO DIPENDENZE ESTERNE) — ONETO
 * Genera una cartella di lavoro Excel standard con:
 * - Intestazione formattata, riga 1 bloccata (Freeze Panes) e AutoFilter su tutta la tabella
 * - Valori numerici reali (subito pronti per formule/grafici/pivot in Excel, Numbers, Google Sheets)
 * - Celle semaforo leggibili in italiano (Verde / Giallo / Rosso) con tinteggiatura discreta
 * - Larghezza colonne calcolata automaticamente e piena codifica UTF-8 (accenti intatti)
 */

const textEncoder = new TextEncoder();

// Tabella CRC-32 standard IEEE 802.3 per archivio ZIP OOXML
const CRC32_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) {
            c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        }
        table[i] = c >>> 0;
    }
    return table;
})();

function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
        c = CRC32_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    }
    return (c ^ 0xFFFFFFFF) >>> 0;
}

function escapeXml(str) {
    return String(str ?? '')
        .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function colIndexToLetters(colIdx) {
    let n = colIdx + 1;
    let out = '';
    while (n > 0) {
        const rem = (n - 1) % 26;
        out = String.fromCharCode(65 + rem) + out;
        n = Math.floor((n - 1) / 26);
    }
    return out;
}

function buildZipStore(files) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    // Timestamp DOS fisso valido (2026-01-01 00:00:00)
    const dosTime = 0;
    const dosDate = ((2026 - 1980) << 9) | (1 << 5) | 1;

    for (const file of files) {
        const nameBytes = textEncoder.encode(file.name);
        const dataBytes = typeof file.content === 'string'
            ? textEncoder.encode(file.content)
            : file.content;
        const crc = crc32(dataBytes);
        const size = dataBytes.length;

        // Local File Header (30 bytes + filename)
        const localHdr = new Uint8Array(30 + nameBytes.length);
        const lv = new DataView(localHdr.buffer);
        lv.setUint32(0, 0x04034B50, true);  // Signature
        lv.setUint16(4, 20, true);          // Version needed (2.0)
        lv.setUint16(6, 0x0800, true);      // UTF-8 filename flag
        lv.setUint16(8, 0, true);           // Compression: 0 (store)
        lv.setUint16(10, dosTime, true);
        lv.setUint16(12, dosDate, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, size, true);
        lv.setUint32(22, size, true);
        lv.setUint16(26, nameBytes.length, true);
        lv.setUint16(28, 0, true);
        localHdr.set(nameBytes, 30);

        localParts.push(localHdr, dataBytes);

        // Central Directory Header (46 bytes + filename)
        const cdHdr = new Uint8Array(46 + nameBytes.length);
        const cv = new DataView(cdHdr.buffer);
        cv.setUint32(0, 0x02014B50, true);  // Signature
        cv.setUint16(4, 20, true);          // Version made by
        cv.setUint16(6, 20, true);          // Version needed
        cv.setUint16(8, 0x0800, true);      // UTF-8 flag
        cv.setUint16(10, 0, true);          // Store
        cv.setUint16(12, dosTime, true);
        cv.setUint16(14, dosDate, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, size, true);
        cv.setUint32(24, size, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint16(30, 0, true);
        cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true);
        cv.setUint16(36, 0, true);
        cv.setUint32(38, 0, true);
        cv.setUint32(42, offset, true);     // Relative offset of local header
        cdHdr.set(nameBytes, 46);

        centralParts.push(cdHdr);
        offset += localHdr.length + dataBytes.length;
    }

    const centralOffset = offset;
    let centralSize = 0;
    for (const part of centralParts) centralSize += part.length;

    // End of Central Directory Record (22 bytes)
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054B50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, centralOffset, true);
    ev.setUint16(20, 0, true);

    const totalLen = centralOffset + centralSize + eocd.length;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const p of localParts) { out.set(p, pos); pos += p.length; }
    for (const p of centralParts) { out.set(p, pos); pos += p.length; }
    out.set(eocd, pos);
    return out;
}

function buildStylesXml() {
    // Stili cella:
    // 0: corpo testo normale
    // 1: intestazione tabella (sfondo sabbia #EFE8DD, grassetto #332821, bordo inferiore)
    // 2: testo centrato (data / giorno)
    // 3: numero (minuti / quantità)
    // 4: Verde  (sfondo #E2F2E9, testo #1F5E3F)
    // 5: Giallo (sfondo #FBF0D4, testo #7C5810)
    // 6: Rosso  (sfondo #F7E3DF, testo #86382E)
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="5">
    <font><sz val="11"/><color rgb="FF332821"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF332821"/><name val="Calibri"/></font>
    <font><sz val="11"/><color rgb="FF1F5E3F"/><name val="Calibri"/></font>
    <font><sz val="11"/><color rgb="FF7C5810"/><name val="Calibri"/></font>
    <font><sz val="11"/><color rgb="FF86382E"/><name val="Calibri"/></font>
  </fonts>
  <fills count="6">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFEFE8DD"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE2F2E9"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFBF0D4"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF7E3DF"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border><left/><right/><top/><bottom style="thin"><color rgb="FFB9ABA0"/></bottom><diagonal/></border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="7">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="5" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
  </cellXfs>
</styleSheet>`;
}

function buildSheetXml({ headers, rows }) {
    const colCount = Math.max(1, headers.length);
    const totalRows = rows.length + 1;
    const lastColLetter = colIndexToLetters(colCount - 1);
    const tableRef = `A1:${lastColLetter}${totalRows}`;

    // Calcola larghezze colonne leggibili e proporzionate ai contenuti
    const colWidths = headers.map((h, cIdx) => {
        let maxLen = String(h ?? '').length;
        for (let r = 0; r < rows.length; r++) {
            const cell = rows[r][cIdx];
            const valStr = cell && typeof cell === 'object' ? String(cell.v ?? '') : String(cell ?? '');
            const firstLineLen = valStr.split('\n')[0].length;
            if (firstLineLen > maxLen) maxLen = firstLineLen;
        }
        return Math.max(10, Math.min(44, maxLen + 4));
    });

    const colsXml = colWidths
        .map((w, idx) => `<col min="${idx + 1}" max="${idx + 1}" width="${w}" customWidth="1"/>`)
        .join('');

    const renderCell = (colIdx, rowNum, cell) => {
        const ref = `${colIndexToLetters(colIdx)}${rowNum}`;
        if (cell === null || cell === undefined || cell === '') return '';
        const isObj = typeof cell === 'object';
        const val = isObj ? cell.v : cell;
        if (val === null || val === undefined || val === '') return '';
        const styleId = isObj && Number.isInteger(cell.s) ? cell.s : 0;

        if (typeof val === 'number' && Number.isFinite(val)) {
            const numStyle = isObj && Number.isInteger(cell.s) ? cell.s : 3;
            return `<c r="${ref}" s="${numStyle}"><v>${val}</v></c>`;
        }
        const safeStr = escapeXml(String(val));
        const preserveAttr = /^\s|\s$|\n/.test(String(val)) ? ' xml:space="preserve"' : '';
        return `<c r="${ref}" t="inlineStr" s="${styleId}"><is><t${preserveAttr}>${safeStr}</t></is></c>`;
    };

    const headerCells = headers
        .map((h, cIdx) => renderCell(cIdx, 1, { v: String(h ?? ''), s: 1 }))
        .join('');

    const bodyRowsXml = rows.map((row, rIdx) => {
        const rowNum = rIdx + 2;
        const cellsXml = row.map((cell, cIdx) => renderCell(cIdx, rowNum, cell)).join('');
        return `<row r="${rowNum}">${cellsXml}</row>`;
    }).join('');

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="${tableRef}"/>
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols>${colsXml}</cols>
  <sheetData>
    <row r="1" ht="24" customHeight="1">${headerCells}</row>
    ${bodyRowsXml}
  </sheetData>
  <autoFilter ref="${tableRef}"/>
</worksheet>`;
}

/**
 * Costruisce i byte binari di un file Excel .xlsx standard e valido.
 */
export function buildExcelWorkbookBytes({ sheetName = 'Oneto', headers = [], rows = [] } = {}) {
    const cleanSheet = escapeXml(String(sheetName || 'Oneto').replace(/[:\\/?*[\]]/g, '').slice(0, 31) || 'Oneto');

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

    const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${cleanSheet}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;

    const workbookRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

    return buildZipStore([
        { name: '[Content_Types].xml', content: contentTypes },
        { name: '_rels/.rels', content: rootRels },
        { name: 'xl/workbook.xml', content: workbookXml },
        { name: 'xl/_rels/workbook.xml.rels', content: workbookRels },
        { name: 'xl/styles.xml', content: buildStylesXml() },
        { name: 'xl/worksheets/sheet1.xml', content: buildSheetXml({ headers, rows }) }
    ]);
}

export function buildExcelWorkbookBlob(opts) {
    const bytes = buildExcelWorkbookBytes(opts);
    return new Blob([bytes], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
}
