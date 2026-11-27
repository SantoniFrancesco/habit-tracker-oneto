/**
 * ONETO L'OKAPI — MASCOTTE SVG VETTORIALE & DIALOGHI GENTILI
 * 4 espressioni dinamiche (calm, happy, proud, gentle), ossiconi, orecchie mobili,
 * battito di ciglia e strisce bianche e nere sulle zampe. Zero tossicità, zero streak.
 */

const EXPRESSIONS = {
    calm: {
        mouth: 'M82 104 Q92 110 102 104',
        eyes: `
            <g class="oneto-eye">
                <circle cx="71" cy="79" r="5.5" fill="#181212"/>
                <circle cx="69.2" cy="77" r="2" fill="#FFFFFF"/>
            </g>
            <g class="oneto-eye">
                <circle cx="113" cy="79" r="5.5" fill="#181212"/>
                <circle cx="111.2" cy="77" r="2" fill="#FFFFFF"/>
            </g>
        `,
        cheeks: 0.25,
        sparkles: ''
    },
    happy: {
        mouth: 'M79 102 Q92 115 105 102',
        eyes: `
            <g class="oneto-eye">
                <path d="M65 80 Q71 72 77 80" fill="none" stroke="#181212" stroke-width="3.6" stroke-linecap="round"/>
            </g>
            <g class="oneto-eye">
                <path d="M107 80 Q113 72 119 80" fill="none" stroke="#181212" stroke-width="3.6" stroke-linecap="round"/>
            </g>
        `,
        cheeks: 0.55,
        sparkles: ''
    },
    proud: {
        mouth: 'M78 101 Q92 116 106 101',
        eyes: `
            <g class="oneto-eye">
                <path d="M64 80 Q71 71 78 80" fill="none" stroke="#181212" stroke-width="3.8" stroke-linecap="round"/>
            </g>
            <g class="oneto-eye">
                <path d="M106 80 Q113 71 120 80" fill="none" stroke="#181212" stroke-width="3.8" stroke-linecap="round"/>
            </g>
        `,
        cheeks: 0.7,
        sparkles: `
            <path d="M26 42 L29 48 L35 51 L29 54 L26 60 L23 54 L17 51 L23 48 Z" fill="#EAB348" opacity="0.9"/>
            <path d="M158 34 L160 39 L165 41 L160 43 L158 48 L156 43 L151 41 L156 39 Z" fill="#46B882" opacity="0.9"/>
        `
    },
    gentle: {
        mouth: 'M84 106 Q92 108 100 106',
        eyes: `
            <g class="oneto-eye">
                <ellipse cx="71" cy="80" rx="5.2" ry="4.5" fill="#181212"/>
                <circle cx="69.5" cy="78.5" r="1.8" fill="#FFFFFF"/>
            </g>
            <g class="oneto-eye">
                <ellipse cx="113" cy="80" rx="5.2" ry="4.5" fill="#181212"/>
                <circle cx="111.5" cy="78.5" r="1.8" fill="#FFFFFF"/>
            </g>
            <path d="M64 71 Q71 69 77 72" fill="none" stroke="#4D1E19" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M107 72 Q113 69 120 71" fill="none" stroke="#4D1E19" stroke-width="2.2" stroke-linecap="round"/>
        `,
        cheeks: 0.35,
        sparkles: ''
    }
};

export function renderOnetoSVG(expression = 'calm', size = 82) {
    const exp = EXPRESSIONS[expression] || EXPRESSIONS.calm;

    return `
    <svg class="oneto-svg" width="${size}" height="${size}" viewBox="0 0 184 184" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Aureola morbida -->
        <circle cx="92" cy="94" r="78" fill="rgba(217,138,108,0.10)"/>
        ${exp.sparkles}

        <!-- Corpo & zampe con strisce bianche e nere caratteristiche dell'okapi -->
        <g>
            <path d="M56 124 C56 108, 128 108, 128 124 L132 162 C132 168, 126 172, 118 172 L66 172 C58 172, 52 168, 52 162 Z" fill="#632721"/>
            <!-- Zampe anteriori stilizzate a strisce bianco/nero -->
            <rect x="60" y="132" width="22" height="36" rx="10" fill="#231F20"/>
            <rect x="102" y="132" width="22" height="36" rx="10" fill="#231F20"/>
            <!-- Strisce bianche nitide -->
            <path d="M62 140 H80 M61 149 H81 M62 158 H80" stroke="#F4EFEA" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M104 140 H122 M103 149 H123 M104 158 H122" stroke="#F4EFEA" stroke-width="4.2" stroke-linecap="round"/>
            <!-- Petto caldo -->
            <ellipse cx="92" cy="144" rx="14" ry="18" fill="#81382F"/>
        </g>

        <!-- Ossiconi (tipici dell'okapi, ricoperti di pelo) -->
        <g>
            <path d="M74 44 L66 24" stroke="#7A342C" stroke-width="8.5" stroke-linecap="round"/>
            <circle cx="65" cy="22" r="5" fill="#DFC1AD"/>
            <path d="M110 44 L118 24" stroke="#7A342C" stroke-width="8.5" stroke-linecap="round"/>
            <circle cx="119" cy="22" r="5" fill="#DFC1AD"/>
        </g>

        <!-- Orecchie grandi mobili al tocco -->
        <g class="oneto-ear-left">
            <ellipse cx="44" cy="60" rx="22" ry="12" transform="rotate(-24 44 60)" fill="#7A342C"/>
            <ellipse cx="46" cy="61" rx="13" ry="6.2" transform="rotate(-24 46 61)" fill="#C99687"/>
        </g>
        <g class="oneto-ear-right">
            <ellipse cx="140" cy="60" rx="22" ry="12" transform="rotate(24 140 60)" fill="#7A342C"/>
            <ellipse cx="138" cy="61" rx="13" ry="6.2" transform="rotate(24 138 61)" fill="#C99687"/>
        </g>

        <!-- Testa mogano -->
        <ellipse cx="92" cy="82" rx="44" ry="41" fill="#7A342C"/>
        <!-- Ciuffo leggero sulla fronte -->
        <path d="M84 42 Q92 34 100 42 Q92 48 84 42 Z" fill="#632721"/>

        <!-- Guance morbide -->
        <ellipse cx="62" cy="91" rx="8" ry="5" fill="#E07A5F" opacity="${exp.cheeks}"/>
        <ellipse cx="122" cy="91" rx="8" ry="5" fill="#E07A5F" opacity="${exp.cheeks}"/>

        <!-- Occhi dinamici -->
        ${exp.eyes}

        <!-- Muso chiaro -->
        <ellipse cx="92" cy="100" rx="25" ry="17" fill="#E5C9B6"/>
        <!-- Narici -->
        <circle cx="83" cy="94" r="2.2" fill="#5A2822"/>
        <circle cx="101" cy="94" r="2.2" fill="#5A2822"/>
        <!-- Bocca dinamica -->
        <path d="${exp.mouth}" fill="none" stroke="#5A2822" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`;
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
                ? 'Sera tranquilla: tocca i colori che raccontano la tua giornata, senza fretta.'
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