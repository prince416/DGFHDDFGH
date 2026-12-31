/* =====================================================================
   Animated SVG Chart Engine — ITH, ITL & IFVG Setup Masterclass
   Zero opaque blocking zones (clean translucent fill-opacity everywhere)
   Dual Bullish & Bearish side-by-side visuals + 8-step entry sequencers
   ===================================================================== */

window.ITHCharts = (function () {
  const C = {
    blue: '#4285F4',
    red: '#EA4335',
    yellow: '#E37400',
    gold: '#FBBC05',
    green: '#34A853',
    grid: 'rgba(32,33,36,0.075)',
    text: '#202124',
    muted: '#5F6368'
  };

  function grid(w, h, cols = 6, rows = 4) {
    let s = '';
    for (let i = 1; i < cols; i++) s += `<line x1="${(w/cols)*i}" y1="0" x2="${(w/cols)*i}" y2="${h}" stroke="${C.grid}"/>`;
    for (let j = 1; j < rows; j++) s += `<line x1="0" y1="${(h/rows)*j}" x2="${w}" y2="${(h/rows)*j}" stroke="${C.grid}"/>`;
    return s;
  }

  function hdr(title, color = C.blue, x = 20, y = 22) {
    return `
      <circle cx="${x}" cy="${y}" r="4" fill="${color}" class="anim-blink"/>
      <text x="${x + 11}" y="${y + 4}" fill="${color}" font-size="11.5" font-weight="800" font-family="JetBrains Mono">${title}</text>`;
  }

  function candle(x, w, o, c, hi, lo, cls = '') {
    const bull = c <= o;
    const col = bull ? C.green : C.red;
    const top = Math.min(o, c);
    const bodyH = Math.max(Math.abs(c - o), 3);
    const cx = x + w / 2;
    return `
      <g class="${cls}">
        <line x1="${cx}" y1="${hi}" x2="${cx}" y2="${lo}" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="${x}" y="${top}" width="${w}" height="${bodyH}" rx="2.5" fill="${col}"/>
      </g>`;
  }

  function pulse(cx, cy, color, r = 5.5) {
    return `
      <circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="${color}" stroke-width="2" class="anim-pulse"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;
  }

  // Slide 3: Dual Bullish & Bearish FVG
  function fvgRecap() {
    return `
      <svg viewBox="0 0 680 265" preserveAspectRatio="xMidYMid meet">
        <!-- Bullish FVG -->
        <g transform="translate(10,12)">
          <rect width="322" height="240" rx="12" fill="#FFFFFF" stroke="rgba(52,168,83,0.35)" stroke-width="1.5"/>
          <text x="16" y="26" fill="${C.green}" font-size="12" font-weight="800" font-family="JetBrains Mono">BULLISH FVG (Gap Between C1 &amp; C3)</text>
          ${candle(40, 28, 194, 162, 148, 206, 'anim-candle d1')}
          <text x="54" y="222" fill="${C.muted}" font-size="10.5" text-anchor="middle">C1</text>
          ${candle(94, 30, 162, 82, 74, 168, 'anim-candle d3')}
          <text x="109" y="222" fill="${C.green}" font-size="10.5" font-weight="700" text-anchor="middle">C2</text>
          ${candle(150, 28, 82, 62, 50, 102, 'anim-candle d5')}
          <text x="164" y="222" fill="${C.muted}" font-size="10.5" text-anchor="middle">C3</text>
          <rect x="68" y="102" width="234" height="46" rx="4" fill="${C.green}" fill-opacity="0.14" stroke="${C.green}" stroke-width="1.5" stroke-dasharray="4 3" class="anim-zone d6"/>
          <text x="242" y="129" fill="${C.green}" font-size="11" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">BULL FVG</text>
        </g>
        <!-- Bearish FVG -->
        <g transform="translate(348,12)">
          <rect width="322" height="240" rx="12" fill="#FFFFFF" stroke="rgba(234,67,53,0.35)" stroke-width="1.5"/>
          <text x="16" y="26" fill="${C.red}" font-size="12" font-weight="800" font-family="JetBrains Mono">BEARISH FVG (Gap Between C1 &amp; C3)</text>
          ${candle(40, 28, 56, 86, 46, 98, 'anim-candle d1')}
          <text x="54" y="222" fill="${C.muted}" font-size="10.5" text-anchor="middle">C1</text>
          ${candle(94, 30, 86, 166, 80, 174, 'anim-candle d3')}
          <text x="109" y="222" fill="${C.red}" font-size="10.5" font-weight="700" text-anchor="middle">C2</text>
          ${candle(150, 28, 166, 186, 146, 198, 'anim-candle d5')}
          <text x="164" y="222" fill="${C.muted}" font-size="10.5" text-anchor="middle">C3</text>
          <rect x="68" y="98" width="234" height="48" rx="4" fill="${C.red}" fill-opacity="0.14" stroke="${C.red}" stroke-width="1.5" stroke-dasharray="4 3" class="anim-zone d6"/>
          <text x="242" y="126" fill="${C.red}" font-size="11" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">BEAR FVG</text>
        </g>
      </svg>`;
  }

  // Slide 4: Swing High & Swing Low 3-Candle Anatomy
  function swingRecap() {
    return `
      <svg viewBox="0 0 680 265" preserveAspectRatio="xMidYMid meet">
        <!-- Swing High -->
        <g transform="translate(10,12)">
          <rect width="322" height="240" rx="12" fill="#FFFFFF" stroke="rgba(234,67,53,0.35)" stroke-width="1.5"/>
          <text x="16" y="26" fill="${C.red}" font-size="12" font-weight="800" font-family="JetBrains Mono">SWING HIGH (3-Candle Peak)</text>
          ${candle(74, 34, 176, 134, 118, 188, 'anim-candle d1')}
          ${candle(138, 34, 142, 92, 68, 152, 'anim-candle d3')}
          ${candle(202, 34, 108, 162, 100, 178, 'anim-candle d5')}
          <g class="anim-pop d7">
            ${pulse(155, 68, C.red, 5.5)}
            <text x="155" y="50" fill="${C.red}" font-size="11" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">HIGHEST WICK</text>
          </g>
          <text x="161" y="216" fill="${C.muted}" font-size="10.5" text-anchor="middle">Middle candle high &gt; Left &amp; Right candles</text>
        </g>
        <!-- Swing Low -->
        <g transform="translate(348,12)">
          <rect width="322" height="240" rx="12" fill="#FFFFFF" stroke="rgba(52,168,83,0.35)" stroke-width="1.5"/>
          <text x="16" y="26" fill="${C.green}" font-size="12" font-weight="800" font-family="JetBrains Mono">SWING LOW (3-Candle Trough)</text>
          ${candle(74, 34, 82, 128, 72, 140, 'anim-candle d1')}
          ${candle(138, 34, 124, 162, 112, 186, 'anim-candle d3')}
          ${candle(202, 34, 156, 98, 88, 166, 'anim-candle d5')}
          <g class="anim-pop d7">
            ${pulse(155, 186, C.green, 5.5)}
            <text x="155" y="206" fill="${C.green}" font-size="11" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">LOWEST WICK</text>
          </g>
          <text x="161" y="226" fill="${C.muted}" font-size="10.5" text-anchor="middle">Middle candle low &lt; Left &amp; Right candles</text>
        </g>
      </svg>`;
  }

  // Slide 5: ITH — Swing High INSIDE a Bearish FVG
  function ithDiagram() {
    return `
      <svg viewBox="0 0 640 275" preserveAspectRatio="xMidYMid meet">
        ${grid(640, 275, 7, 4)}
        ${hdr('ITH = SWING HIGH FORMED INSIDE A BEARISH FVG', C.red)}
        <!-- Bearish FVG formation (C1, C2, C3) -->
        ${candle(58, 26, 62, 92, 52, 102, 'anim-candle d1')}
        ${candle(100, 28, 92, 198, 86, 206, 'anim-candle d2')}
        ${candle(144, 26, 198, 224, 174, 236, 'anim-candle d3')}
        <!-- Translucent Bearish FVG Zone -->
        <rect x="84" y="102" width="490" height="72" rx="6" fill="${C.red}" fill-opacity="0.12" stroke="${C.red}" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="6 4" class="anim-zone d4"/>
        <text x="562" y="122" fill="${C.red}" font-size="11" font-weight="800" text-anchor="end" font-family="JetBrains Mono">BEARISH FVG ZONE</text>
        <!-- Pullback up INTO the FVG -->
        ${candle(218, 24, 222, 182, 176, 228, 'anim-candle d5')}
        ${candle(258, 24, 182, 146, 138, 188, 'anim-candle d6')}
        <!-- Swing High Candle peaking INSIDE the FVG (y=124 inside 102..174!) -->
        ${candle(298, 26, 148, 136, 122, 156, 'anim-candle d7')}
        <!-- Drop down confirming Swing High -->
        ${candle(340, 24, 138, 184, 134, 194, 'anim-candle d8')}
        ${candle(380, 24, 184, 234, 178, 242, 'anim-candle d9')}
        <!-- Highlight ITH badge inside FVG -->
        <g class="anim-pop d9">
          ${pulse(311, 122, C.yellow, 6.5)}
          <rect x="271" y="70" width="80" height="24" rx="6" fill="${C.gold}" fill-opacity="0.22" stroke="${C.yellow}" stroke-width="1.6"/>
          <text x="311" y="86" fill="${C.yellow}" font-size="12" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">ITH ★</text>
          <line x1="311" y1="94" x2="311" y2="115" stroke="${C.yellow}" stroke-width="1.6" stroke-dasharray="3 2"/>
        </g>
        <text x="452" y="218" fill="${C.muted}" font-size="11" font-weight="600" font-family="Inter">↓ Confirmed Drop After ITH</text>
      </svg>`;
  }

  // Slide 6: ITL — Swing Low INSIDE a Bullish FVG
  function itlDiagram() {
    return `
      <svg viewBox="0 0 640 275" preserveAspectRatio="xMidYMid meet">
        ${grid(640, 275, 7, 4)}
        ${hdr('ITL = SWING LOW FORMED INSIDE A BULLISH FVG', C.green)}
        <!-- Bullish FVG formation (C1, C2, C3) -->
        ${candle(58, 26, 224, 192, 178, 236, 'anim-candle d1')}
        ${candle(100, 28, 192, 86, 78, 198, 'anim-candle d2')}
        ${candle(144, 26, 86, 62, 50, 106, 'anim-candle d3')}
        <!-- Translucent Bullish FVG Zone -->
        <rect x="84" y="106" width="490" height="72" rx="6" fill="${C.green}" fill-opacity="0.12" stroke="${C.green}" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="6 4" class="anim-zone d4"/>
        <text x="562" y="166" fill="${C.green}" font-size="11" font-weight="800" text-anchor="end" font-family="JetBrains Mono">BULLISH FVG ZONE</text>
        <!-- Pullback down INTO the FVG -->
        ${candle(218, 24, 66, 106, 60, 114, 'anim-candle d5')}
        ${candle(258, 24, 106, 138, 100, 146, 'anim-candle d6')}
        <!-- Swing Low Candle dipping INSIDE the FVG (y=158 inside 106..178!) -->
        ${candle(298, 26, 134, 144, 126, 160, 'anim-candle d7')}
        <!-- Push up confirming Swing Low -->
        ${candle(340, 24, 144, 98, 92, 150, 'anim-candle d8')}
        ${candle(380, 24, 98, 56, 48, 104, 'anim-candle d9')}
        <!-- Highlight ITL badge inside FVG -->
        <g class="anim-pop d9">
          ${pulse(311, 160, C.yellow, 6.5)}
          <rect x="271" y="190" width="80" height="24" rx="6" fill="${C.gold}" fill-opacity="0.22" stroke="${C.yellow}" stroke-width="1.6"/>
          <text x="311" y="206" fill="${C.yellow}" font-size="12" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">ITL ★</text>
          <line x1="311" y1="167" x2="311" y2="190" stroke="${C.yellow}" stroke-width="1.6" stroke-dasharray="3 2"/>
        </g>
        <text x="444" y="76" fill="${C.muted}" font-size="11" font-weight="600" font-family="Inter">↑ Confirmed Rally After ITL</text>
      </svg>`;
  }

  // Slide 7: Dual ITH vs ITL Side-by-Side
  function ithVsItl() {
    return `
      <svg viewBox="0 0 680 235" preserveAspectRatio="xMidYMid meet">
        <!-- ITH Side -->
        <g transform="translate(10,10)">
          <rect width="322" height="215" rx="12" fill="#FFFFFF" stroke="rgba(234,67,53,0.35)" stroke-width="1.5"/>
          <text x="16" y="26" fill="${C.red}" font-size="12" font-weight="800" font-family="JetBrains Mono">ITH — BEARISH BIAS (SELL ↓)</text>
          <rect x="24" y="78" width="274" height="58" rx="4" fill="${C.red}" fill-opacity="0.11" stroke="${C.red}" stroke-dasharray="4 3" class="anim-zone d2"/>
          <text x="290" y="96" fill="${C.red}" font-size="9.5" font-weight="700" text-anchor="end">Bear FVG</text>
          <path d="M 30 48 L 88 164 L 164 102 L 242 192" fill="none" stroke="${C.red}" stroke-width="3.2" stroke-linejoin="round" class="anim-draw d3"/>
          <g class="anim-pop d7">${pulse(164, 102, C.yellow, 5.5)}<text x="164" y="64" fill="${C.yellow}" font-size="11" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">ITH (Inside FVG)</text></g>
        </g>
        <!-- ITL Side -->
        <g transform="translate(348,10)">
          <rect width="322" height="215" rx="12" fill="#FFFFFF" stroke="rgba(52,168,83,0.35)" stroke-width="1.5"/>
          <text x="16" y="26" fill="${C.green}" font-size="12" font-weight="800" font-family="JetBrains Mono">ITL — BULLISH BIAS (BUY ↑)</text>
          <rect x="24" y="78" width="274" height="58" rx="4" fill="${C.green}" fill-opacity="0.11" stroke="${C.green}" stroke-dasharray="4 3" class="anim-zone d2"/>
          <text x="290" y="128" fill="${C.green}" font-size="9.5" font-weight="700" text-anchor="end">Bull FVG</text>
          <path d="M 30 186 L 88 68 L 164 126 L 242 42" fill="none" stroke="${C.green}" stroke-width="3.2" stroke-linejoin="round" class="anim-draw d3"/>
          <g class="anim-pop d7">${pulse(164, 126, C.yellow, 5.5)}<text x="164" y="168" fill="${C.yellow}" font-size="11" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">ITL (Inside FVG)</text></g>
        </g>
      </svg>`;
  }

  // Slide 8: Dual Bullish & Bearish IFVG (Inverse FVG Flip)
  function ifvgDual() {
    return `
      <svg viewBox="0 0 680 265" preserveAspectRatio="xMidYMid meet">
        <!-- Bullish IFVG -->
        <g transform="translate(10,12)">
          <rect width="322" height="240" rx="12" fill="#FFFFFF" stroke="rgba(52,168,83,0.35)" stroke-width="1.5"/>
          <text x="16" y="26" fill="${C.green}" font-size="11.5" font-weight="800" font-family="JetBrains Mono">BULLISH IFVG (Bear FVG Broken ↑)</text>
          <!-- Original Bear FVG broken upward -->
          <rect x="28" y="102" width="124" height="44" rx="3" fill="${C.red}" fill-opacity="0.13" stroke="${C.red}" stroke-dasharray="4 3" class="anim-zone d1"/>
          <text x="90" y="96" fill="${C.red}" font-size="9.5" font-weight="700" text-anchor="middle">Old Bear FVG</text>
          <!-- Strong green body break closing ABOVE -->
          ${candle(138, 22, 166, 72, 64, 174, 'anim-candle d4')}
          <!-- Flipped zone = Support IFVG -->
          <rect x="152" y="102" width="148" height="44" rx="3" fill="${C.green}" fill-opacity="0.15" stroke="${C.green}" stroke-width="1.6" class="anim-zone d6"/>
          <text x="226" y="128" fill="${C.green}" font-size="10.5" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">BULL IFVG</text>
          <!-- Retest bounce -->
          <path d="M 164 76 L 204 108 L 284 44" fill="none" stroke="${C.blue}" stroke-width="3" stroke-linejoin="round" class="anim-draw d7"/>
          <g class="anim-pop d9">${pulse(204, 108, C.green, 5)}<text x="210" y="168" fill="${C.green}" font-size="10.5" font-weight="800" text-anchor="middle">BUY RETEST ↑</text></g>
        </g>
        <!-- Bearish IFVG -->
        <g transform="translate(348,12)">
          <rect width="322" height="240" rx="12" fill="#FFFFFF" stroke="rgba(234,67,53,0.35)" stroke-width="1.5"/>
          <text x="16" y="26" fill="${C.red}" font-size="11.5" font-weight="800" font-family="JetBrains Mono">BEARISH IFVG (Bull FVG Broken ↓)</text>
          <rect x="28" y="102" width="124" height="44" rx="3" fill="${C.green}" fill-opacity="0.13" stroke="${C.green}" stroke-dasharray="4 3" class="anim-zone d1"/>
          <text x="90" y="162" fill="${C.green}" font-size="9.5" font-weight="700" text-anchor="middle">Old Bull FVG</text>
          <!-- Strong red body break closing BELOW -->
          ${candle(138, 22, 82, 176, 74, 184, 'anim-candle d4')}
          <!-- Flipped zone = Resistance IFVG -->
          <rect x="152" y="102" width="148" height="44" rx="3" fill="${C.red}" fill-opacity="0.15" stroke="${C.red}" stroke-width="1.6" class="anim-zone d6"/>
          <text x="226" y="128" fill="${C.red}" font-size="10.5" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">BEAR IFVG</text>
          <path d="M 164 174 L 204 140 L 284 204" fill="none" stroke="${C.blue}" stroke-width="3" stroke-linejoin="round" class="anim-draw d7"/>
          <g class="anim-pop d9">${pulse(204, 140, C.red, 5)}<text x="210" y="88" fill="${C.red}" font-size="10.5" font-weight="800" text-anchor="middle">SELL RETEST ↓</text></g>
        </g>
      </svg>`;
  }

  // Slide 10: 8-Step BULLISH Entry — ITL → Bullish IFVG
  function bullishItlIfvgSetup() {
    return `
      <svg viewBox="0 0 680 335" preserveAspectRatio="xMidYMid meet">
        ${grid(680, 335, 8, 5)}
        ${hdr('BULLISH MODEL: ITL → DISPLACEMENT → BULLISH IFVG ENTRY', C.green)}

        <!-- Step 1: Initial Bullish Impulse Candles -->
        <g class="svg-el on" data-step="1">
          ${candle(36, 19, 256, 222, 210, 266, 'step-candle')}
          ${candle(66, 19, 222, 148, 138, 230, 'step-candle d1')}
          ${candle(96, 19, 148, 118, 108, 166, 'step-candle d2')}
        </g>

        <!-- Step 2: Bullish FVG Zone -->
        <g class="svg-el" data-step="2">
          <rect x="56" y="166" width="232" height="44" rx="4" fill="${C.green}" fill-opacity="0.13" stroke="${C.green}" stroke-opacity="0.55" stroke-dasharray="5 3" class="step-zone"/>
          <text x="148" y="203" fill="${C.green}" font-size="10" font-weight="800" text-anchor="middle" font-family="JetBrains Mono" class="step-pop">HTF BULLISH FVG</text>
        </g>

        <!-- Step 3: Pullback creates ITL INSIDE Bullish FVG -->
        <g class="svg-el" data-step="3">
          ${candle(142, 19, 122, 162, 116, 168, 'step-candle')}
          ${candle(172, 19, 162, 184, 154, 196, 'step-candle d1')}
          ${candle(202, 19, 184, 158, 150, 190, 'step-candle d2')}
          <circle cx="181" cy="196" r="11" fill="none" stroke="${C.yellow}" stroke-width="2.2" class="anim-pulse"/>
          <text x="181" y="226" fill="${C.yellow}" font-size="11" font-weight="800" text-anchor="middle" font-family="JetBrains Mono" class="step-pop">ITL ★</text>
        </g>

        <!-- Step 4: Opposing Bearish FVG on the pullback leg -->
        <g class="svg-el" data-step="4">
          <rect x="150" y="138" width="128" height="28" rx="3" fill="${C.red}" fill-opacity="0.14" stroke="${C.red}" stroke-dasharray="4 3" class="step-zone"/>
          <text x="214" y="132" fill="${C.red}" font-size="9.5" font-weight="800" text-anchor="middle" font-family="JetBrains Mono" class="step-pop">Opposing Bear FVG</text>
        </g>

        <!-- Step 5: Displacement Candle CLOSES ABOVE Bear FVG = IFVG! -->
        <g class="svg-el" data-step="5">
          ${candle(250, 22, 162, 102, 94, 166, 'step-candle')}
          <rect x="278" y="138" width="218" height="28" rx="3" fill="${C.green}" fill-opacity="0.18" stroke="${C.green}" stroke-width="1.6" class="step-zone"/>
          <text x="412" y="156" fill="${C.green}" font-size="10.5" font-weight="800" text-anchor="middle" font-family="JetBrains Mono" class="step-pop">BULLISH IFVG (Flipped!)</text>
        </g>

        <!-- Step 6: Retest Entry Arrow -->
        <g class="svg-el" data-step="6">
          <path d="M 272 106 L 316 144" fill="none" stroke="${C.blue}" stroke-width="2.4" stroke-dasharray="4 3" class="step-draw"/>
          <g class="anim-float-up">
            <polygon points="316,152 307,168 325,168" fill="${C.green}"/>
          </g>
          <line x1="306" y1="138" x2="646" y2="138" stroke="${C.green}" stroke-width="2" class="step-draw"/>
          <text x="644" y="131" fill="${C.green}" font-size="10.5" font-weight="800" text-anchor="end" font-family="JetBrains Mono" class="step-pop">BUY ENTRY</text>
        </g>

        <!-- Step 7: Dotted SL & TP -->
        <g class="svg-el" data-step="7">
          <line x1="306" y1="204" x2="646" y2="204" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 4" class="step-draw"/>
          <text x="644" y="220" fill="${C.red}" font-size="10.5" font-weight="800" text-anchor="end" font-family="JetBrains Mono" class="step-pop">SL (Below ITL)</text>
          <line x1="306" y1="54" x2="646" y2="54" stroke="${C.green}" stroke-width="2" stroke-dasharray="6 4" class="step-draw"/>
          <text x="644" y="46" fill="${C.green}" font-size="10.5" font-weight="800" text-anchor="end" font-family="JetBrains Mono" class="step-pop">TP (Opposing High / 1:2+)</text>
        </g>

        <!-- Step 8: Complete RR Boxes + Price Run -->
        <g class="svg-el" data-step="8">
          <rect x="316" y="54" width="206" height="84" fill="${C.green}" fill-opacity="0.11" stroke="${C.green}" stroke-opacity="0.28" class="step-zone"/>
          <rect x="316" y="138" width="206" height="66" fill="${C.red}" fill-opacity="0.11" stroke="${C.red}" stroke-opacity="0.28" class="step-zone"/>
          <path d="M 316 144 L 368 112 L 408 122 L 480 68 L 522 54" fill="none" stroke="${C.green}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" class="step-draw"/>
          ${pulse(522, 54, C.green, 5.5)}
          <text x="536" y="76" fill="${C.green}" font-size="11.5" font-weight="800" font-family="JetBrains Mono" class="step-pop">TP HIT ✓</text>
        </g>
      </svg>`;
  }

  // Slide 11: 8-Step BEARISH Entry — ITH → Bearish IFVG
  function bearishIthIfvgSetup() {
    return `
      <svg viewBox="0 0 680 335" preserveAspectRatio="xMidYMid meet">
        ${grid(680, 335, 8, 5)}
        ${hdr('BEARISH MODEL: ITH → DISPLACEMENT → BEARISH IFVG ENTRY', C.red)}

        <!-- Step 1: Initial Bearish Impulse Candles -->
        <g class="svg-el on" data-step="1">
          ${candle(36, 19, 64, 96, 54, 108, 'step-candle')}
          ${candle(66, 19, 96, 174, 88, 184, 'step-candle d1')}
          ${candle(96, 19, 174, 206, 158, 218, 'step-candle d2')}
        </g>

        <!-- Step 2: Bearish FVG Zone -->
        <g class="svg-el" data-step="2">
          <rect x="56" y="108" width="232" height="48" rx="4" fill="${C.red}" fill-opacity="0.13" stroke="${C.red}" stroke-opacity="0.55" stroke-dasharray="5 3" class="step-zone"/>
          <text x="148" y="124" fill="${C.red}" font-size="10" font-weight="800" text-anchor="middle" font-family="JetBrains Mono" class="step-pop">HTF BEARISH FVG</text>
        </g>

        <!-- Step 3: Pullback creates ITH INSIDE Bearish FVG -->
        <g class="svg-el" data-step="3">
          ${candle(142, 19, 202, 160, 154, 208, 'step-candle')}
          ${candle(172, 19, 160, 134, 122, 166, 'step-candle d1')}
          ${candle(202, 19, 134, 166, 128, 174, 'step-candle d2')}
          <circle cx="181" cy="122" r="11" fill="none" stroke="${C.yellow}" stroke-width="2.2" class="anim-pulse"/>
          <text x="181" y="96" fill="${C.yellow}" font-size="11" font-weight="800" text-anchor="middle" font-family="JetBrains Mono" class="step-pop">ITH ★</text>
        </g>

        <!-- Step 4: Opposing Bullish FVG on pullback leg -->
        <g class="svg-el" data-step="4">
          <rect x="150" y="156" width="128" height="28" rx="3" fill="${C.green}" fill-opacity="0.14" stroke="${C.green}" stroke-dasharray="4 3" class="step-zone"/>
          <text x="214" y="198" fill="${C.green}" font-size="9.5" font-weight="800" text-anchor="middle" font-family="JetBrains Mono" class="step-pop">Opposing Bull FVG</text>
        </g>

        <!-- Step 5: Displacement Candle CLOSES BELOW Bull FVG = BEARISH IFVG! -->
        <g class="svg-el" data-step="5">
          ${candle(250, 22, 156, 218, 150, 228, 'step-candle')}
          <rect x="278" y="156" width="218" height="28" rx="3" fill="${C.red}" fill-opacity="0.16" stroke="${C.red}" stroke-width="1.6" class="step-zone"/>
          <text x="412" y="174" fill="${C.red}" font-size="10.5" font-weight="800" text-anchor="middle" font-family="JetBrains Mono" class="step-pop">BEARISH IFVG (Flipped!)</text>
        </g>

        <!-- Step 6: Retest Sell Entry Arrow -->
        <g class="svg-el" data-step="6">
          <path d="M 272 214 L 316 178" fill="none" stroke="${C.blue}" stroke-width="2.4" stroke-dasharray="4 3" class="step-draw"/>
          <g class="anim-float-down">
            <polygon points="316,170 307,154 325,154" fill="${C.red}"/>
          </g>
          <line x1="306" y1="184" x2="646" y2="184" stroke="${C.red}" stroke-width="2" class="step-draw"/>
          <text x="644" y="177" fill="${C.red}" font-size="10.5" font-weight="800" text-anchor="end" font-family="JetBrains Mono" class="step-pop">SELL ENTRY</text>
        </g>

        <!-- Step 7: Dotted SL & TP -->
        <g class="svg-el" data-step="7">
          <line x1="306" y1="112" x2="646" y2="112" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 4" class="step-draw"/>
          <text x="644" y="104" fill="${C.red}" font-size="10.5" font-weight="800" text-anchor="end" font-family="JetBrains Mono" class="step-pop">SL (Above ITH)</text>
          <line x1="306" y1="268" x2="646" y2="268" stroke="${C.green}" stroke-width="2" stroke-dasharray="6 4" class="step-draw"/>
          <text x="644" y="284" fill="${C.green}" font-size="10.5" font-weight="800" text-anchor="end" font-family="JetBrains Mono" class="step-pop">TP (Opposing Low / 1:2+)</text>
        </g>

        <!-- Step 8: Complete RR Boxes + Price Run -->
        <g class="svg-el" data-step="8">
          <rect x="316" y="112" width="206" height="72" fill="${C.red}" fill-opacity="0.11" stroke="${C.red}" stroke-opacity="0.28" class="step-zone"/>
          <rect x="316" y="184" width="206" height="84" fill="${C.green}" fill-opacity="0.11" stroke="${C.green}" stroke-opacity="0.28" class="step-zone"/>
          <path d="M 316 178 L 368 212 L 408 198 L 480 254 L 522 268" fill="none" stroke="${C.green}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" class="step-draw"/>
          ${pulse(522, 268, C.green, 5.5)}
          <text x="536" y="256" fill="${C.green}" font-size="11.5" font-weight="800" font-family="JetBrains Mono" class="step-pop">TP HIT ✓</text>
        </g>
      </svg>`;
  }

  return {
    fvgRecap,
    swingRecap,
    ithDiagram,
    itlDiagram,
    ithVsItl,
    ifvgDual,
    bullishItlIfvgSetup,
    bearishIthIfvgSetup
  };
})();
