/**
 * ONETO L'OKAPI & PARETE ARCHITETTONICA ASTRATTA (OTTIMIZZATO 60/120 FPS)
 * - Zero filtri SVG live per evitare rasterizzazione CPU.
 * - Pivot SVG in coordinate assolute esatte (zero bug transform-box su Safari/iOS).
 * - Gruppi puliti per microanimazioni organiche e fluide su GPU.
 */

// ============================================================================
// 1. ONETO L'OKAPI — 3D OPACO INTEGRATO CON LA LUCE & MATERIA DELL'HABITAT
// ============================================================================
function renderOnetoDefs(p) {
    return `
        <defs>
            <radialGradient id="${p}_head" cx="30%" cy="24%" r="76%">
                <stop offset="0%" stop-color="#9A5344"/>
                <stop offset="54%" stop-color="#7B3E33"/>
                <stop offset="100%" stop-color="#532821"/>
            </radialGradient>
            <linearGradient id="${p}_body" x1="18%" y1="4%" x2="86%" y2="96%">
                <stop offset="0%" stop-color="#7E4034"/>
                <stop offset="56%" stop-color="#643027"/>
                <stop offset="100%" stop-color="#48211B"/>
            </linearGradient>
            <linearGradient id="${p}_chest" x1="25%" y1="0%" x2="75%" y2="100%">
                <stop offset="0%" stop-color="#8F4C3E"/>
                <stop offset="100%" stop-color="#6B342A"/>
            </linearGradient>
            <linearGradient id="${p}_leg" x1="14%" y1="0%" x2="88%" y2="0%">
                <stop offset="0%" stop-color="#433D39"/>
                <stop offset="50%" stop-color="#302B28"/>
                <stop offset="100%" stop-color="#211D1B"/>
            </linearGradient>
            <radialGradient id="${p}_muzzle" cx="34%" cy="26%" r="74%">
                <stop offset="0%" stop-color="#F2E6DA"/>
                <stop offset="65%" stop-color="#E2CEBC"/>
                <stop offset="100%" stop-color="#C5AB97"/>
            </radialGradient>
            <linearGradient id="${p}_earIn" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stop-color="#D4AA99"/>
                <stop offset="100%" stop-color="#A67667"/>
            </linearGradient>
            <radialGradient id="${p}_tip" cx="35%" cy="30%" r="68%">
                <stop offset="0%" stop-color="#F5ECE2"/>
                <stop offset="100%" stop-color="#CFB7A3"/>
            </radialGradient>
            <radialGradient id="${p}_ground" cx="46%" cy="50%" r="54%">
                <stop offset="0%" stop-color="rgba(42,31,24,0.34)"/>
                <stop offset="58%" stop-color="rgba(42,31,24,0.16)"/>
                <stop offset="100%" stop-color="rgba(42,31,24,0)"/>
            </radialGradient>
        </defs>
    `;
}

function renderOnetoCharacterInner(p = 'on') {
    return `
        <!-- Corpo + zampe cilindriche ancorate (respirazione gestita su GPU dal wrapper HTML) -->
        <g class="oneto-body">
            <g>
                <rect x="56" y="114" width="72" height="53" rx="22" fill="url(#${p}_body)"/>
                <ellipse cx="92" cy="120" rx="28" ry="8" fill="rgba(26,11,8,0.30)"/>
                <rect x="82" y="128" width="20" height="27" rx="10" fill="url(#${p}_chest)"/>
            </g>

            <g class="oneto-leg-l">
                <rect x="61" y="131" width="20" height="39" rx="9" fill="url(#${p}_leg)"/>
                <path d="M62.5 141 Q71 142.8 79.5 141" fill="none" stroke="#F4ECE2" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M62.5 150 Q71 151.8 79.5 150" fill="none" stroke="#F4ECE2" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M62.5 159 Q71 160.8 79.5 159" fill="none" stroke="#EDE2D6" stroke-width="3.4" stroke-linecap="round"/>
            </g>
            <g class="oneto-leg-r">
                <rect x="103" y="131" width="20" height="39" rx="9" fill="url(#${p}_leg)"/>
                <path d="M104.5 141 Q113 142.8 121.5 141" fill="none" stroke="#F4ECE2" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M104.5 150 Q113 151.8 121.5 150" fill="none" stroke="#F4ECE2" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M104.5 159 Q113 160.8 121.5 159" fill="none" stroke="#EDE2D6" stroke-width="3.4" stroke-linecap="round"/>
            </g>
        </g>

        <!-- Testa, orecchie e occhi con pivot in coordinate esatte -->
        <g class="oneto-head-pivot">
            <g>
                <line x1="74" y1="46" x2="66" y2="24" stroke="#7E382E" stroke-width="7.6" stroke-linecap="round"/>
                <line x1="73" y1="45" x2="65.5" y2="24" stroke="rgba(255,236,220,0.22)" stroke-width="2" stroke-linecap="round"/>
                <circle cx="65" cy="22" r="4.9" fill="url(#${p}_tip)"/>

                <line x1="110" y1="46" x2="118" y2="24" stroke="#743228" stroke-width="7.6" stroke-linecap="round"/>
                <line x1="109" y1="45" x2="116.8" y2="24" stroke="rgba(255,236,220,0.16)" stroke-width="1.8" stroke-linecap="round"/>
                <circle cx="119" cy="22" r="4.9" fill="url(#${p}_tip)"/>
            </g>

            <g class="oneto-ear-left">
                <rect x="24" y="48" width="40" height="22" rx="11" transform="rotate(-22 44 59)" fill="url(#${p}_head)"/>
                <rect x="33" y="53" width="23" height="11" rx="5.5" transform="rotate(-22 44 59)" fill="url(#${p}_earIn)"/>
            </g>
            <g class="oneto-ear-right">
                <rect x="120" y="48" width="40" height="22" rx="11" transform="rotate(22 140 59)" fill="url(#${p}_body)"/>
                <rect x="128" y="53" width="23" height="11" rx="5.5" transform="rotate(22 140 59)" fill="url(#${p}_earIn)"/>
            </g>

            <rect x="50" y="42" width="84" height="78" rx="38" fill="url(#${p}_head)"/>
            <path d="M64 53 Q86 43 110 49" fill="none" stroke="rgba(246,236,224,0.16)" stroke-width="2.8" stroke-linecap="round"/>

            <ellipse class="oneto-cheek" cx="62" cy="90" rx="6" ry="3.8" fill="#BD7052"/>
            <ellipse class="oneto-cheek" cx="122" cy="90" rx="6" ry="3.8" fill="#BD7052"/>

            <!-- Occhi con sguardo mobile fluido e palpebre a pivot centrato esatto -->
            <g class="oneto-eye-lid oneto-eye-l">
                <g class="oneto-pupils">
                    <circle cx="71" cy="79" r="5" fill="#201A18"/>
                    <circle cx="69.4" cy="77.2" r="1.8" fill="#FAF5EE"/>
                    <circle cx="72.6" cy="80.6" r="0.8" fill="#FAF5EE" opacity="0.55"/>
                </g>
            </g>
            <g class="oneto-eye-lid oneto-eye-r">
                <g class="oneto-pupils">
                    <circle cx="113" cy="79" r="5" fill="#201A18"/>
                    <circle cx="111.4" cy="77.2" r="1.8" fill="#FAF5EE"/>
                    <circle cx="114.6" cy="80.6" r="0.8" fill="#FAF5EE" opacity="0.55"/>
                </g>
            </g>

            <!-- Muso 3D sabbia calda -->
            <ellipse cx="92" cy="117" rx="22" ry="4.5" fill="rgba(34,14,10,0.20)"/>
            <rect x="68" y="85" width="48" height="32" rx="16" fill="url(#${p}_muzzle)"/>
            <path d="M77 90 Q92 86.5 107 90" fill="none" stroke="rgba(255,252,248,0.45)" stroke-width="2" stroke-linecap="round"/>
            <circle cx="83" cy="95.5" r="2.1" fill="#5A2A23"/>
            <circle cx="101" cy="95.5" r="2.1" fill="#5A2A23"/>
            <path class="oneto-smile" d="M84 104 Q92 108.2 100 104" fill="none" stroke="#5A2A23" stroke-width="2.8" stroke-linecap="round"/>
        </g>
    `;
}

export function renderOnetoSVG(size = 82) {
    const p = `oa_${size}`;
    return `
    <svg class="oneto-svg" width="${size}" height="${size}" viewBox="0 0 184 184" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${renderOnetoDefs(p)}
        <circle cx="92" cy="94" r="78" fill="rgba(189,112,82,0.12)"/>
        ${renderOnetoCharacterInner(p)}
    </svg>`;
}

export function renderOnetoSpriteSVG() {
    const p = 'osp';
    return `
    <svg class="oneto-sprite-svg" viewBox="10 12 166 168" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${renderOnetoDefs(p)}
        <!-- Ombra morbida proiettata verso destra-basso (coerente con la luce del semaforo) + AO zoccoli -->
        <ellipse cx="101" cy="172.8" rx="48" ry="6.8" fill="url(#${p}_ground)"/>
        <ellipse cx="71" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        <ellipse cx="113" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        ${renderOnetoCharacterInner(p)}
    </svg>`;
}

// ============================================================================
// 3. PIEDISTALLO SEMAFORO 3D TORNITO & PASSERELLA PROSPETTICA 3D (120 FPS)
//    SVG puri con soli gradienti (zero filtri live) per resa scultorea nitida.
// ============================================================================
export function renderSemaphorePedestalSVG() {
    return `
    <svg class="semaphore-pedestal-svg" viewBox="0 0 80 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
            <linearGradient id="spMetal" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#221F1D"/>
                <stop offset="22%" stop-color="#3A3532"/>
                <stop offset="40%" stop-color="#56504C"/>
                <stop offset="58%" stop-color="#3E3936"/>
                <stop offset="84%" stop-color="#282422"/>
                <stop offset="100%" stop-color="#1D1A19"/>
            </linearGradient>
            <linearGradient id="spCollar" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#1E1B1A"/>
                <stop offset="26%" stop-color="#3C3734"/>
                <stop offset="46%" stop-color="#534D49"/>
                <stop offset="76%" stop-color="#2A2624"/>
                <stop offset="100%" stop-color="#1A1716"/>
            </linearGradient>
            <linearGradient id="spTopShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="rgba(12,10,9,0.72)"/>
                <stop offset="100%" stop-color="rgba(12,10,9,0)"/>
            </linearGradient>
            <linearGradient id="spPlateTop" x1="12%" y1="0%" x2="88%" y2="100%">
                <stop offset="0%" stop-color="#57514D"/>
                <stop offset="45%" stop-color="#3B3633"/>
                <stop offset="100%" stop-color="#24201E"/>
            </linearGradient>
            <radialGradient id="spFloorAO" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="rgba(34,24,18,0.44)"/>
                <stop offset="58%" stop-color="rgba(34,24,18,0.22)"/>
                <stop offset="100%" stop-color="rgba(34,24,18,0)"/>
            </radialGradient>
            <linearGradient id="spWallShadow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="rgba(42,31,24,0.20)"/>
                <stop offset="100%" stop-color="rgba(42,31,24,0)"/>
            </linearGradient>
        </defs>

        <!-- Ombra morbida del palo proiettata leggermente verso destra sulla parete -->
        <rect x="46" y="6" width="14" height="106" rx="5" fill="url(#spWallShadow)"/>

        <!-- Ombra di contatto ellittica sul pavimento sotto la base circolare -->
        <ellipse cx="42" cy="124.5" rx="34" ry="6.2" fill="url(#spFloorAO)"/>
        <ellipse cx="40" cy="123.4" rx="25" ry="3.8" fill="rgba(26,18,14,0.34)"/>

        <!-- Base circolare flangiata con spessore e smusso superiore -->
        <path d="M15 117.5 C15 123 65 123 65 117.5 L65 120.8 C65 126.2 15 126.2 15 120.8 Z" fill="#1F1C1A"/>
        <ellipse cx="40" cy="117.5" rx="25" ry="5.2" fill="url(#spPlateTop)" stroke="rgba(255,246,236,0.16)" stroke-width="0.7"/>
        <ellipse cx="40" cy="116.8" rx="18" ry="3.1" fill="rgba(20,17,15,0.45)"/>

        <!-- Campana svasata (raccordo tornito tra palo cilindrico e base) -->
        <path d="M31.2 98 C31.2 106 25.5 111 23 115.6 C23 118.2 57 118.2 57 115.6 C54.5 111 48.8 106 48.8 98 Z"
              fill="url(#spMetal)"/>
        <path d="M24.2 115.4 C29 117.6 51 117.6 55.8 115.4" fill="none" stroke="rgba(255,246,236,0.16)" stroke-width="0.8"/>

        <!-- Palo cilindrico centrale -->
        <rect x="31.2" y="10" width="17.6" height="90" fill="url(#spMetal)"/>
        <line x1="31.5" y1="10" x2="31.5" y2="100" stroke="rgba(255,246,236,0.10)" stroke-width="0.6"/>
        <line x1="48.5" y1="10" x2="48.5" y2="100" stroke="rgba(238,228,214,0.14)" stroke-width="0.7"/>

        <!-- Collare superiore tornito sotto la cassa del semaforo -->
        <path d="M24.5 0 H55.5 V8.5 C55.5 11.4 53 12.6 49.5 12.6 H30.5 C27 12.6 24.5 11.4 24.5 8.5 Z"
              fill="url(#spCollar)" stroke="rgba(255,246,236,0.12)" stroke-width="0.6"/>
        <!-- Ombra portata della cassa semaforo sul collare e sulla cima del palo -->
        <rect x="24.5" y="0" width="31" height="9" fill="url(#spTopShadow)"/>
        <rect x="31.2" y="12.4" width="17.6" height="10" fill="url(#spTopShadow)"/>
    </svg>`;
}

export function renderWallTechMarksSVG({ isLight = true }) {
    const stencilCol = isLight ? 'rgba(68,55,45,0.40)' : 'rgba(242,232,220,0.32)';

    return `
    <svg class="wall-tech-svg" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g stroke="${stencilCol}" stroke-width="0.9" opacity="0.6">
            <path d="M195 120 H205 M200 115 V125"/>
            <path d="M195 280 H205 M200 275 V285"/>
        </g>
        <g font-family="JetBrains Mono, monospace" fill="${stencilCol}">
            <text x="26" y="34" font-size="7" font-weight="600" letter-spacing="1.5">HAB-01</text>
            <text x="26" y="45" font-size="5.8" font-weight="500" letter-spacing="1.2" opacity="0.75">UNIT / OKAPI</text>
            <text x="378" y="124" text-anchor="end" font-size="6" letter-spacing="0.8" opacity="0.75">+1.20</text>
            <text x="378" y="284" text-anchor="end" font-size="6" letter-spacing="0.8" opacity="0.75">+0.40</text>
            <text x="378" y="406" text-anchor="end" font-size="6" letter-spacing="0.8" opacity="0.75">±0.00</text>
        </g>
    </svg>`;
}
