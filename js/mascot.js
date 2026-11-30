/**
 * ONETO L'OKAPI & SEMAFORO-HABITAT GEOMETRICO
 * Forme primarie piatte (zero 3D, zero scritte ora/meteo).
 * La luce del pannello, la posizione del disco solare/lunare e le geometrie
 * atmosferiche comunicano visivamente il progredire del giorno e il meteo.
 */

const EXPRESSIONS = {
    calm: {
        mouth: 'M82 104 Q92 109 102 104',
        eyes: `
            <g class="oneto-eye">
                <circle cx="71" cy="79" r="5" fill="#181212"/>
                <circle cx="69.5" cy="77.4" r="1.7" fill="#FAF7F1"/>
            </g>
            <g class="oneto-eye">
                <circle cx="113" cy="79" r="5" fill="#181212"/>
                <circle cx="111.5" cy="77.4" r="1.7" fill="#FAF7F1"/>
            </g>
        `,
        cheeks: 0.22
    },
    happy: {
        mouth: 'M79 102 Q92 114 105 102',
        eyes: `
            <g class="oneto-eye">
                <path d="M65 80 Q71 72 77 80" fill="none" stroke="#181212" stroke-width="3.6" stroke-linecap="round"/>
            </g>
            <g class="oneto-eye">
                <path d="M107 80 Q113 72 119 80" fill="none" stroke="#181212" stroke-width="3.6" stroke-linecap="round"/>
            </g>
        `,
        cheeks: 0.5
    },
    proud: {
        mouth: 'M78 101 Q92 115 106 101',
        eyes: `
            <g class="oneto-eye">
                <path d="M64 80 Q71 71 78 80" fill="none" stroke="#181212" stroke-width="3.8" stroke-linecap="round"/>
            </g>
            <g class="oneto-eye">
                <path d="M106 80 Q113 71 120 80" fill="none" stroke="#181212" stroke-width="3.8" stroke-linecap="round"/>
            </g>
        `,
        cheeks: 0.65
    },
    gentle: {
        mouth: 'M84 106 Q92 108 100 106',
        eyes: `
            <g class="oneto-eye">
                <ellipse cx="71" cy="80" rx="4.8" ry="4.2" fill="#181212"/>
                <circle cx="69.6" cy="78.6" r="1.5" fill="#FAF7F1"/>
            </g>
            <g class="oneto-eye">
                <ellipse cx="113" cy="80" rx="4.8" ry="4.2" fill="#181212"/>
                <circle cx="111.6" cy="78.6" r="1.5" fill="#FAF7F1"/>
            </g>
            <path d="M64 71 Q71 69 77 72" fill="none" stroke="#4D1E19" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M107 72 Q113 69 120 71" fill="none" stroke="#4D1E19" stroke-width="2.2" stroke-linecap="round"/>
        `,
        cheeks: 0.3
    }
};

function renderOnetoCharacterInner(expression = 'calm') {
    const exp = EXPRESSIONS[expression] || EXPRESSIONS.calm;

    return `
        <!-- Corpo & zampe geometriche a strisce bianco/nero -->
        <g>
            <rect x="56" y="114" width="72" height="56" rx="22" fill="#632721"/>
            <rect x="61" y="132" width="20" height="38" rx="9" fill="#201D1E"/>
            <rect x="103" y="132" width="20" height="38" rx="9" fill="#201D1E"/>
            <!-- Strisce orizzontali nette -->
            <line x1="63" y1="141" x2="79" y2="141" stroke="#F4EFEA" stroke-width="3.8" stroke-linecap="round"/>
            <line x1="63" y1="150" x2="79" y2="150" stroke="#F4EFEA" stroke-width="3.8" stroke-linecap="round"/>
            <line x1="63" y1="159" x2="79" y2="159" stroke="#F4EFEA" stroke-width="3.8" stroke-linecap="round"/>
            <line x1="105" y1="141" x2="121" y2="141" stroke="#F4EFEA" stroke-width="3.8" stroke-linecap="round"/>
            <line x1="105" y1="150" x2="121" y2="150" stroke="#F4EFEA" stroke-width="3.8" stroke-linecap="round"/>
            <line x1="105" y1="159" x2="121" y2="159" stroke="#F4EFEA" stroke-width="3.8" stroke-linecap="round"/>
            <rect x="82" y="128" width="20" height="30" rx="10" fill="#7F372E"/>
        </g>

        <!-- Ossiconi geometrici -->
        <g>
            <line x1="74" y1="45" x2="66" y2="24" stroke="#7A342C" stroke-width="8" stroke-linecap="round"/>
            <circle cx="65" cy="22" r="4.8" fill="#E6CEBC"/>
            <line x1="110" y1="45" x2="118" y2="24" stroke="#7A342C" stroke-width="8" stroke-linecap="round"/>
            <circle cx="119" cy="22" r="4.8" fill="#E6CEBC"/>
        </g>

        <!-- Orecchie piatte mobili al tocco -->
        <g class="oneto-ear-left">
            <rect x="24" y="48" width="40" height="22" rx="11" transform="rotate(-22 44 59)" fill="#7A342C"/>
            <rect x="33" y="53" width="23" height="11" rx="5.5" transform="rotate(-22 44 59)" fill="#C99687"/>
        </g>
        <g class="oneto-ear-right">
            <rect x="120" y="48" width="40" height="22" rx="11" transform="rotate(22 140 59)" fill="#7A342C"/>
            <rect x="128" y="53" width="23" height="11" rx="5.5" transform="rotate(22 140 59)" fill="#C99687"/>
        </g>

        <!-- Testa mogano -->
        <rect x="50" y="42" width="84" height="78" rx="38" fill="#7A342C"/>
        <ellipse cx="62" cy="90" rx="7" ry="4.5" fill="#D97A5C" opacity="${exp.cheeks}"/>
        <ellipse cx="122" cy="90" rx="7" ry="4.5" fill="#D97A5C" opacity="${exp.cheeks}"/>

        <!-- Occhi dinamici -->
        ${exp.eyes}

        <!-- Muso chiaro geometrico -->
        <rect x="68" y="85" width="48" height="32" rx="16" fill="#E6CEBC"/>
        <circle cx="83" cy="95" r="2.1" fill="#5A2822"/>
        <circle cx="101" cy="95" r="2.1" fill="#5A2822"/>
        <path d="${exp.mouth}" fill="none" stroke="#5A2822" stroke-width="3" stroke-linecap="round"/>
    `;
}

/**
 * Avatar compatto di Oneto (usato in Login, Banner Push, Impostazioni e Icona PWA).
 */
export function renderOnetoSVG(expression = 'calm', size = 82) {
    return `
    <svg class="oneto-svg" width="${size}" height="${size}" viewBox="0 0 184 184" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="92" cy="94" r="78" fill="rgba(200,125,85,0.10)"/>
        ${renderOnetoCharacterInner(expression)}
    </svg>`;
}

/**
 * Palette dell'habitat in base alla fascia oraria e al tema (Dark/Light).
 */
function getHabitatPalette(timePhase, weather, isLight) {
    const palettes = isLight ? {
        morning:   { skyTop: '#F3DFC8', skyBot: '#EAE2D3', ground: '#DFD6C5', orb: '#DFAA3E', grid: 'rgba(29,33,39,0.06)', accent: '#C87D55' },
        afternoon: { skyTop: '#DCE6EC', skyBot: '#EAE6DC', ground: '#DDD7CB', groundLine: '#C6BFAF', orb: '#E2A63B', grid: 'rgba(29,33,39,0.06)', accent: '#5D8AA8' },
        evening:   { skyTop: '#D9C2B4', skyBot: '#C9BBAE', ground: '#B9AA9D', orb: '#C86D4B', grid: 'rgba(29,33,39,0.07)', accent: '#B25E3B' },
        night:     { skyTop: '#242934', skyBot: '#1B1F27', ground: '#14171D', orb: '#E6CEBC', grid: 'rgba(241,236,228,0.07)', accent: '#C87D55' }
    } : {
        morning:   { skyTop: '#2B2420', skyBot: '#1F1E22', ground: '#16171B', orb: '#E5B254', grid: 'rgba(241,236,228,0.05)', accent: '#D89660' },
        afternoon: { skyTop: '#1F2833', skyBot: '#181E26', ground: '#13171D', orb: '#E6C267', grid: 'rgba(241,236,228,0.05)', accent: '#79A7C7' },
        evening:   { skyTop: '#2A1F21', skyBot: '#1B1A21', ground: '#131419', orb: '#D67B54', grid: 'rgba(241,236,228,0.05)', accent: '#C87D55' },
        night:     { skyTop: '#141820', skyBot: '#111419', ground: '#0C0E12', orb: '#E6CEBC', grid: 'rgba(241,236,228,0.045)', accent: '#C87D55' }
    };

    const p = { ...(palettes[timePhase] || palettes.night) };

    // Lieve desaturazione atmosferica con pioggia/nebbia/nuvoloso
    if (weather === 'rain' || weather === 'fog') {
        p.orb = isLight && timePhase !== 'night' ? '#9AA5AE' : '#7D8B99';
    }
    return p;
}

/**
 * Elementi atmosferici puramente geometrici (zero testo).
 */
function renderWeatherGeometry(weather, timePhase, orbX, orbY, orbColor, isLight) {
    const isNight = timePhase === 'night';
    const cloudFill = isLight && !isNight ? 'rgba(255,255,255,0.62)' : 'rgba(218,194,162,0.14)';
    const precipColor = isLight && !isNight ? 'rgba(65,98,125,0.45)' : 'rgba(148,184,214,0.42)';

    // Disco solare o lunare
    let celestial = '';
    if (isNight) {
        celestial = `
            <circle cx="${orbX}" cy="${orbY}" r="11" fill="${orbColor}"/>
            <circle cx="${orbX + 5}" cy="${orbY - 3}" r="9.5" fill="url(#habSkyGrad)"/>
        `;
    } else {
        celestial = `
            <circle cx="${orbX}" cy="${orbY}" r="16" fill="${orbColor}" opacity="0.16"/>
            <circle cx="${orbX}" cy="${orbY}" r="10.5" fill="${orbColor}"/>
        `;
    }

    // Puntini stellari fissi notturni se sereno
    const stars = (isNight && weather === 'clear') ? `
        <circle cx="112" cy="28" r="1.3" fill="#E6CEBC" opacity="0.6"/>
        <circle cx="152" cy="22" r="1.1" fill="#E6CEBC" opacity="0.45"/>
        <circle cx="242" cy="24" r="1.4" fill="#E6CEBC" opacity="0.55"/>
        <circle cx="292" cy="36" r="1.2" fill="#E6CEBC" opacity="0.5"/>
        <circle cx="318" cy="22" r="1.1" fill="#E6CEBC" opacity="0.4"/>
    ` : '';

    if (weather === 'cloudy') {
        return `
            ${celestial}
            <rect x="98" y="32" width="54" height="14" rx="7" fill="${cloudFill}"/>
            <rect x="112" y="25" width="32" height="12" rx="6" fill="${cloudFill}"/>
            <rect x="242" y="38" width="66" height="14" rx="7" fill="${cloudFill}"/>
            <rect x="256" y="30" width="38" height="12" rx="6" fill="${cloudFill}"/>
        `;
    }

    if (weather === 'rain') {
        return `
            <rect x="96" y="24" width="64" height="13" rx="6.5" fill="${cloudFill}"/>
            <rect x="236" y="28" width="70" height="13" rx="6.5" fill="${cloudFill}"/>
            <g stroke="${precipColor}" stroke-width="1.6" stroke-linecap="round">
                <line x1="112" y1="44" x2="108" y2="58"/>
                <line x1="130" y1="48" x2="126" y2="64"/>
                <line x1="148" y1="43" x2="144" y2="57"/>
                <line x1="252" y1="48" x2="248" y2="62"/>
                <line x1="272" y1="52" x2="268" y2="68"/>
                <line x1="292" y1="47" x2="288" y2="61"/>
            </g>
        `;
    }

    if (weather === 'snow') {
        const snowCol = isLight && !isNight ? 'rgba(90,110,130,0.45)' : 'rgba(241,236,228,0.55)';
        return `
            <rect x="104" y="24" width="58" height="12" rx="6" fill="${cloudFill}"/>
            <rect x="244" y="28" width="60" height="12" rx="6" fill="${cloudFill}"/>
            <g fill="${snowCol}">
                <circle cx="114" cy="48" r="2"/>
                <circle cx="136" cy="58" r="2.2"/>
                <circle cx="152" cy="46" r="1.8"/>
                <circle cx="256" cy="52" r="2"/>
                <circle cx="276" cy="64" r="2.2"/>
                <circle cx="294" cy="49" r="1.8"/>
                <circle cx="196" cy="34" r="1.8"/>
            </g>
        `;
    }

    if (weather === 'fog') {
        return `
            ${celestial}
            <rect x="86" y="92" width="256" height="8" rx="4" fill="${cloudFill}"/>
            <rect x="104" y="106" width="224" height="7" rx="3.5" fill="${cloudFill}"/>
            <rect x="92" y="118" width="244" height="6" rx="3" fill="${cloudFill}"/>
        `;
    }

    return `${stars}${celestial}`;
}

/**
 * Semaforo-Habitat completo per la vista "Oggi":
 * - Colonna sinistra: torre semaforo verticale geometrica (3 lenti + tacche quotidiane)
 * - Camera destra: habitat minimale di Oneto con progressione luce/giorno e meteo visivo
 */
export function renderHabitatSVG({
    expression = 'calm',
    timePhase = 'night',
    dayProgress = 0.75,
    weather = 'clear',
    dailyDone = 0,
    dailyTotal = 0,
    semCounts = { red: 0, yellow: 0, green: 0 },
    isLight = false
}) {
    const pal = getHabitatPalette(timePhase, weather, isLight);
    const frameBg = isLight ? '#EFEAE0' : '#13161B';
    const frameStroke = isLight ? 'rgba(29,33,39,0.12)' : 'rgba(218,194,162,0.16)';

    // Posizione orizzontale del sole/luna lungo la fascia alta dell'habitat (x: 108 -> 318)
    const clampedProg = Math.max(0.04, Math.min(0.96, dayProgress));
    const orbX = Number((108 + clampedProg * 210).toFixed(1));
    // Leggera curva a parabola piatta (più alto a metà giornata)
    const arcLift = Math.sin(clampedProg * Math.PI) * 16;
    const orbY = Number((46 - arcLift).toFixed(1));

    // Posizione della micro-tacca di avanzamento giorno sulla linea base
    const tickX = Number((88 + clampedProg * 248).toFixed(1));

    // Lenti del semaforo verticale sinistro (si illuminano in base ai segnali registrati oggi)
    const redOn = semCounts.red > 0;
    const yellowOn = semCounts.yellow > 0;
    const greenOn = semCounts.green > 0;

    // Micro-tacche quadrate sotto le 3 lenti per il progresso delle abitudini quotidiane
    const maxPips = Math.min(Math.max(dailyTotal, 1), 6);
    const pipW = 5;
    const pipGap = 3;
    const totalPipW = maxPips * pipW + (maxPips - 1) * pipGap;
    const pipStartX = 36 - totalPipW / 2;
    const pips = Array.from({ length: maxPips }, (_, i) => {
        const filled = i < dailyDone;
        return `<rect x="${(pipStartX + i * (pipW + pipGap)).toFixed(1)}" y="130" width="${pipW}" height="${pipW}" rx="1.2"
                      fill="${filled ? '#47A97C' : frameStroke}"/>`;
    }).join('');

    return `
    <svg class="habitat-svg" viewBox="0 0 360 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Habitat di Oneto">
        <defs>
            <linearGradient id="habSkyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${pal.skyTop}"/>
                <stop offset="100%" stop-color="${pal.skyBot}"/>
            </linearGradient>
            <pattern id="habDotGrid" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.9" fill="${pal.grid}"/>
            </pattern>
            <clipPath id="habClip">
                <rect x="74" y="10" width="276" height="136" rx="10"/>
            </clipPath>
        </defs>

        <!-- Base telaio industriale -->
        <rect x="0" y="0" width="360" height="156" fill="${frameBg}"/>

        <!-- COLONNA SINISTRA: TORRE SEMAFORO VERTICALE -->
        <rect x="10" y="10" width="52" height="136" rx="10" fill="${isLight ? '#E7E1D5' : '#0E1014'}" stroke="${frameStroke}" stroke-width="1"/>

        <!-- 3 Alloggiamenti Circolari Semaforo -->
        <circle cx="36" cy="34" r="12" fill="${isLight ? '#DDD6C7' : '#171A20'}" stroke="${frameStroke}" stroke-width="1"/>
        <circle cx="36" cy="34" r="7.5" fill="#D65D57" opacity="${redOn ? '1' : '0.22'}"/>
        ${redOn ? `<circle cx="36" cy="34" r="11" fill="#D65D57" opacity="0.22"/>` : ''}

        <circle cx="36" cy="68" r="12" fill="${isLight ? '#DDD6C7' : '#171A20'}" stroke="${frameStroke}" stroke-width="1"/>
        <circle cx="36" cy="68" r="7.5" fill="#DFAA3E" opacity="${yellowOn ? '1' : '0.22'}"/>
        ${yellowOn ? `<circle cx="36" cy="68" r="11" fill="#DFAA3E" opacity="0.22"/>` : ''}

        <circle cx="36" cy="102" r="12" fill="${isLight ? '#DDD6C7' : '#171A20'}" stroke="${frameStroke}" stroke-width="1"/>
        <circle cx="36" cy="102" r="7.5" fill="#47A97C" opacity="${greenOn ? '1' : '0.22'}"/>
        ${greenOn ? `<circle cx="36" cy="102" r="11" fill="#47A97C" opacity="0.22"/>` : ''}

        <!-- Tacche progresso quotidiane -->
        ${pips}

        <!-- CAMERA DESTRA: HABITAT GEOMETRICO DI ONETO -->
        <g clip-path="url(#habClip)">
            <rect x="74" y="10" width="276" height="136" fill="url(#habSkyGrad)"/>
            <rect x="74" y="10" width="276" height="136" fill="url(#habDotGrid)"/>

            <!-- Arco/binario sottile del percorso del giorno -->
            <path d="M 96 48 Q 212 20 328 48" fill="none" stroke="${frameStroke}" stroke-width="1" stroke-dasharray="2 4"/>

            <!-- Geometrie meteo & astro -->
            ${renderWeatherGeometry(weather, timePhase, orbX, orbY, pal.orb, isLight)}

            <!-- Forme geometriche minimali di sfondo (colline/alberi a blocchi piatti) -->
            <rect x="88" y="96" width="38" height="28" rx="6" fill="${pal.ground}" opacity="0.55"/>
            <rect x="294" y="88" width="44" height="36" rx="8" fill="${pal.ground}" opacity="0.55"/>
            <circle cx="107" cy="96" r="12" fill="${pal.accent}" opacity="0.16"/>
            <circle cx="316" cy="88" r="15" fill="${pal.accent}" opacity="0.14"/>

            <!-- Piano d'appoggio (terreno piatto) -->
            <rect x="74" y="122" width="276" height="24" fill="${pal.ground}"/>
            <line x1="74" y1="122" x2="350" y2="122" stroke="${frameStroke}" stroke-width="1"/>

            <!-- Oneto posizionato dentro l'habitat -->
            <g transform="translate(158, 33) scale(0.58)">
                ${renderOnetoCharacterInner(expression)}
            </g>

            <!-- Barra minimalissima avanzamento giorno (solo geometria, zero testo) -->
            <line x1="88" y1="136" x2="336" y2="136" stroke="${frameStroke}" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="88" y1="136" x2="${tickX}" y2="136" stroke="${pal.accent}" stroke-width="1.8" stroke-linecap="round"/>
            <circle cx="${tickX}" cy="136" r="2.8" fill="${pal.accent}"/>
        </g>

        <!-- Bordo pulito della camera habitat -->
        <rect x="74" y="10" width="276" height="136" rx="10" fill="none" stroke="${frameStroke}" stroke-width="1"/>
    </svg>`;
}

/**
 * Icone meteo puramente geometriche (usate sul tasto discreto in alto a destra e nel selettore).
 */
export function renderWeatherIconSVG(weather = 'clear', size = 18) {
    const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;

    if (weather === 'cloudy') {
        return `<svg ${common}><path d="M6.5 17h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 6.7 8.5 3.8 3.8 0 0 0 6.5 17z"/></svg>`;
    }
    if (weather === 'rain') {
        return `<svg ${common}><path d="M6.5 14h10a3.5 3.5 0 0 0 .7-6.9A5 5 0 0 0 7.4 6.5 3.3 3.3 0 0 0 6.5 14z"/><line x1="8" y1="17" x2="7" y2="20"/><line x1="12" y1="17" x2="11" y2="20"/><line x1="16" y1="17" x2="15" y2="20"/></svg>`;
    }
    if (weather === 'snow') {
        return `<svg ${common}><path d="M6.5 14h10a3.5 3.5 0 0 0 .7-6.9A5 5 0 0 0 7.4 6.5 3.3 3.3 0 0 0 6.5 14z"/><circle cx="8.5" cy="18.5" r="0.8" fill="currentColor"/><circle cx="12" cy="19.5" r="0.8" fill="currentColor"/><circle cx="15.5" cy="18.5" r="0.8" fill="currentColor"/></svg>`;
    }
    if (weather === 'fog') {
        return `<svg ${common}><line x1="4" y1="9" x2="20" y2="9"/><line x1="6" y1="13" x2="18" y2="13"/><line x1="4" y1="17" x2="16" y2="17"/></svg>`;
    }
    if (weather === 'auto') {
        return `<svg ${common}><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`;
    }
    // clear
    return `<svg ${common}><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M4.5 12h-2M21.5 12h-2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/></svg>`;
}

const TAP_QUOTES = [
    'Un passo alla volta batte sempre la perfezione.',
    'Le giornate vuote fanno parte del ritmo, non sono errori.',
    'Stai costruendo qualcosa che dura mesi, non un solo giorno.',
    'Basta osservare la giornata con sincerità, senza giudizio.',
    'Anche un piccolo gesto oggi sposta la media sul lungo periodo.',
    'Nella foresta vince chi cammina con calma ogni settimana.'
];

export function getRandomTapQuote() {
    return TAP_QUOTES[Math.floor(Math.random() * TAP_QUOTES.length)];
}

export function getOnetoMood({ dailyDone, dailyTotal, hasRed, hasGreen, isToday }) {
    if (dailyTotal > 0 && dailyDone >= dailyTotal) {
        return {
            expression: 'proud',
            quote: isToday
                ? 'Tutte le abitudini quotidiane sono registrate. Puoi chiudere la giornata in pace.'
                : 'Giornata completa e archiviata con cura.'
        };
    }

    if (dailyDone === 0) {
        return {
            expression: 'calm',
            quote: isToday
                ? 'Tocca i colori che raccontano la tua giornata, senza fretta.'
                : 'Nessun dato per questo giorno. Puoi aggiornarlo se vuoi, o lasciarlo libero.'
        };
    }

    if (hasRed && !hasGreen) {
        return {
            expression: 'gentle',
            quote: 'Giornata faticosa? Registrarlo con onestà vale già tantissimo. Domani è un nuovo foglio.'
        };
    }

    return {
        expression: 'happy',
        quote: 'Ottimo passo. Ogni piccolo segnale aiuta a capire il tuo ritmo nel tempo.'
    };
}

export function getReminderMessage(personality, userName = 'amico') {
    const map = {
        gentile: {
            title: 'Oneto ti aspetta per il check-in 🌿',
            body: `Ciao ${userName}, due secondi per i tuoi semafori di oggi. Senza pressione, solo costanza.`,
            expression: 'calm'
        },
        'passivo-aggressivo': {
            title: 'Oneto sta fissando i semafori spenti… 👀',
            body: `Nessun problema ${userName}, faccio finta di non vedere quei pallini ancora vuoti. Fai pure con comodo.`,
            expression: 'gentle'
        },
        drammatico: {
            title: 'EMERGENZA NELLA FORESTA DI ONETO! 🎭',
            body: `${userName}!! Senza il tuo check-in serale i miei ossiconi perderanno il loro splendore! Salvami con 3 tocchi!`,
            expression: 'proud'
        }
    };
    return map[personality] || map.gentile;
}
