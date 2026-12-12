/**
 * illustrations.js — Ilustrasi Kartun Bergaya Ligne Claire (Tema Petualangan Tintin)
 * Ringan, tajam di segala resolusi, dan menyatu rapi dengan kartu silabus & header.
 */

// Karakter dasar reporter berjambul (gaya ligne claire) dalam SVG
function reporterFace(cx = 36, cy = 34, expr = 'smile') {
    const mouth = expr === 'amazed'
        ? `<circle cx="${cx}" cy="${cy + 7}" r="2.2" fill="#0f172a"/>`
        : expr === 'think'
            ? `<path d="M ${cx - 3} ${cy + 6} Q ${cx} ${cy + 5} ${cx + 3} ${cy + 7}" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/>`
            : `<path d="M ${cx - 4} ${cy + 5} Q ${cx} ${cy + 9} ${cx + 4} ${cy + 5}" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/>`;

    return `
        <!-- Leher & Kerah -->
        <rect x="${cx - 4}" y="${cy + 10}" width="8" height="6" fill="#fed7aa" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Kepala -->
        <circle cx="${cx}" cy="${cy}" r="12" fill="#fed7aa" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Jambul Khas -->
        <path d="M ${cx - 10} ${cy - 6} Q ${cx - 8} ${cy - 18} ${cx + 3} ${cy - 16} Q ${cx + 12} ${cy - 14} ${cx + 11} ${cy - 5} Q ${cx + 4} ${cy - 11} ${cx - 3} ${cy - 9} Z"
              fill="#ea580c" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
        <!-- Mata -->
        <circle cx="${cx - 4}" cy="${cy - 1}" r="1.4" fill="#0f172a"/>
        <circle cx="${cx + 4}" cy="${cy - 1}" r="1.4" fill="#0f172a"/>
        <!-- Hidung kecil -->
        <path d="M ${cx} ${cy} L ${cx + 1.5} ${cy + 3} L ${cx - 0.5} ${cy + 3.5}" fill="none" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>
        ${mouth}
    `;
}

// Anjing putih kecil pendamping
function snowyDog(x = 68, y = 62) {
    return `
        <g transform="translate(${x}, ${y})">
            <ellipse cx="0" cy="6" rx="9" ry="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
            <circle cx="-6" cy="-1" r="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
            <path d="M -9 -5 L -12 -10 L -6 -6 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
            <path d="M -3 -5 L -1 -10 L 1 -5 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
            <circle cx="-8" cy="-1.5" r="1" fill="#0f172a"/>
            <circle cx="-11.5" cy="0" r="1.3" fill="#0f172a"/>
            <path d="M 8 4 Q 12 0 11 -4" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round"/>
        </g>
    `;
}

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <!-- Sweter Biru & Kemeja Putih -->
            <path d="M 14 52 C 14 40 42 40 42 52 Z" fill="#0284c7" stroke="#0f172a" stroke-width="1.7"/>
            <path d="M 23 41 L 28 46 L 33 41" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
            ${reporterFace(28, 26, 'smile')}
            <!-- Kaca Pembesar Kecil -->
            <circle cx="43" cy="34" r="6" fill="#bae6fd" fill-opacity="0.7" stroke="#0f172a" stroke-width="1.6"/>
            <line x1="47" y1="38" x2="51" y2="43" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        // 1. Time Value of Money: Jam pasir & tumpukan koin tumbuh
        'stage-1-tvm': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <!-- Koin bertumbuh -->
                <ellipse cx="82" cy="74" rx="11" ry="4" fill="#fbbf24" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="82" cy="68" rx="11" ry="4" fill="#fcd34d" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="74" rx="11" ry="4" fill="#fbbf24" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="68" rx="11" ry="4" fill="#fcd34d" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="62" rx="11" ry="4" fill="#fbbf24" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="56" rx="11" ry="4" fill="#fde68a" stroke="#0f172a" stroke-width="1.4"/>
                <!-- Jam Pasir -->
                <path d="M 68 20 L 82 20 L 75 31 L 82 42 L 68 42 L 75 31 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="1.5"/>
                <!-- Karakter Reporter -->
                <path d="M 18 86 C 18 60 52 60 52 86 Z" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>
                ${reporterFace(35, 42, 'smile')}
            </svg>
        `,
        // 2. Probabilitas: Dadu & Koin + Anjing Putih
        'stage-2-prob': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <!-- Dadu melayang -->
                <rect x="76" y="16" width="22" height="22" rx="4" transform="rotate(-12 87 27)" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
                <circle cx="82" cy="23" r="1.8" fill="#e11d48"/>
                <circle cx="92" cy="31" r="1.8" fill="#e11d48"/>
                <circle cx="87" cy="27" r="1.8" fill="#e11d48"/>
                <!-- Karakter -->
                <path d="M 16 86 C 16 60 48 60 48 86 Z" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>
                ${reporterFace(32, 42, 'amazed')}
                ${snowyDog(86, 68)}
            </svg>
        `,
        // 3. Statistik & CAPM: Kaca pembesar & grafik saham
        'stage-3-stats': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <!-- Papan Grafik -->
                <rect x="64" y="16" width="44" height="34" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                <polyline points="69,43 78,34 86,38 96,24 103,26" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round"/>
                <!-- Karakter dengan kaca pembesar -->
                <path d="M 16 86 C 16 60 50 60 50 86 Z" fill="#b45309" stroke="#0f172a" stroke-width="1.8"/>
                ${reporterFace(33, 42, 'think')}
                <circle cx="66" cy="52" r="10" fill="#bae6fd" fill-opacity="0.55" stroke="#0f172a" stroke-width="2"/>
                <line x1="59" y1="59" x2="50" y2="68" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
            </svg>
        `,
        // 4. Portofolio: Timbangan dua keranjang (Diversifikasi)
        'stage-4-portfolio': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <!-- Timbangan -->
                <line x1="86" y1="22" x2="86" y2="72" stroke="#0f172a" stroke-width="2"/>
                <line x1="64" y1="30" x2="108" y2="26" stroke="#0f172a" stroke-width="2"/>
                <path d="M 56 48 Q 64 56 72 48 Z" fill="#fbbf24" stroke="#0f172a" stroke-width="1.4"/>
                <path d="M 100 44 Q 108 52 116 44 Z" fill="#34d399" stroke="#0f172a" stroke-width="1.4"/>
                <line x1="64" y1="30" x2="58" y2="48" stroke="#475569" stroke-width="1.2"/>
                <line x1="64" y1="30" x2="70" y2="48" stroke="#475569" stroke-width="1.2"/>
                <line x1="108" y1="26" x2="102" y2="44" stroke="#475569" stroke-width="1.2"/>
                <line x1="108" y1="26" x2="114" y2="44" stroke="#475569" stroke-width="1.2"/>
                <!-- Karakter -->
                <path d="M 16 86 C 16 60 48 60 48 86 Z" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>
                ${reporterFace(32, 42, 'smile')}
            </svg>
        `,
        // 5. Time Series: Jejak gelombang waktu & teropong
        'stage-5-timeseries': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <!-- Gelombang Waktu -->
                <path d="M 56 62 Q 66 40 76 58 T 96 42 T 112 30" fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="4 3"/>
                <circle cx="110" cy="30" r="3.5" fill="#e11d48"/>
                <!-- Teropong -->
                <polygon points="48,40 66,34 68,42 49,45" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
                <!-- Karakter -->
                <path d="M 16 86 C 16 60 48 60 48 86 Z" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>
                ${reporterFace(32, 42, 'think')}
            </svg>
        `,
        // 6. Derivatif & Opsi: Tiket kontrak & cabang pohon Binomial
        'stage-6-derivatives': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <!-- Pohon Binomial -->
                <line x1="66" y1="45" x2="88" y2="28" stroke="#0f172a" stroke-width="1.8"/>
                <line x1="66" y1="45" x2="88" y2="62" stroke="#0f172a" stroke-width="1.8"/>
                <circle cx="66" cy="45" r="4" fill="#0284c7" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="88" cy="28" r="4.5" fill="#10b981" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="88" cy="62" r="4.5" fill="#f43f5e" stroke="#0f172a" stroke-width="1.4"/>
                <!-- Tiket -->
                <rect x="96" y="34" width="16" height="22" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
                <line x1="99" y1="41" x2="109" y2="41" stroke="#0f172a" stroke-width="1.3"/>
                <line x1="99" y1="47" x2="107" y2="47" stroke="#0f172a" stroke-width="1.3"/>
                <!-- Karakter -->
                <path d="M 16 86 C 16 60 48 60 48 86 Z" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>
                ${reporterFace(32, 42, 'smile')}
            </svg>
        `,
        // 7. Kalkulus Stokastik & Black-Scholes: Roket kotak-kotak merah-putih ikonik!
        'stage-7-stochastic': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <!-- Roket Kotak-kotak Merah Putih -->
                <g transform="translate(88, 44) rotate(12)">
                    <path d="M 0 -28 Q 10 -12 8 16 L -8 16 Q -10 -12 0 -28 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
                    <path d="M 0 -28 Q 5 -18 5 -10 L -5 -10 Q -5 -18 0 -28 Z" fill="#e11d48" stroke="#0f172a" stroke-width="1.3"/>
                    <rect x="-7" y="-2" width="7" height="7" fill="#e11d48"/>
                    <rect x="0" y="5" width="7" height="7" fill="#e11d48"/>
                    <path d="M -8 10 L -15 22 L -6 16 Z" fill="#e11d48" stroke="#0f172a" stroke-width="1.4"/>
                    <path d="M 8 10 L 15 22 L 6 16 Z" fill="#e11d48" stroke="#0f172a" stroke-width="1.4"/>
                </g>
                <!-- Karakter -->
                <path d="M 16 86 C 16 60 48 60 48 86 Z" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>
                ${reporterFace(32, 42, 'amazed')}
            </svg>
        `,
        // 8. Monte Carlo & Quant Modern: Banyak jalur simulasi di layar radar
        'stage-8-montecarlo': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#be123c" stroke-width="2"/>
                <!-- Layar Simulasi -->
                <rect x="60" y="16" width="50" height="36" rx="5" fill="#0f172a" stroke="#475569" stroke-width="1.6"/>
                <polyline points="64,34 74,28 84,32 94,21 106,22" fill="none" stroke="#34d399" stroke-width="1.6"/>
                <polyline points="64,34 74,36 84,31 94,35 106,29" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
                <polyline points="64,34 74,42 84,39 94,45 106,41" fill="none" stroke="#fb7185" stroke-width="1.6"/>
                <!-- Karakter & Anjing -->
                <path d="M 14 86 C 14 60 46 60 46 86 Z" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>
                ${reporterFace(30, 42, 'smile')}
                ${snowyDog(85, 70)}
            </svg>
        `
    };
    return panels[stageId] || '';
}
