/* 14 Slides — ITH, ITL & IFVG Entry Setup | Simple Hinglish | Zero Logos */
window.ITH_SLIDES = [
  {
    id: 1, section: 'COVER', trans: 'fade', type: 'cover',
    title: 'ITH, ITL & IFVG ENTRY MODEL',
    subtitle: 'Intermediate Term High (ITH) • Intermediate Term Low (ITL) • Inverse Fair Value Gap (IFVG) — Step-by-Step Institutional Entry Setup',
    badges: [
      { cls: 'b-red', text: 'ITH (Sell Bias)' },
      { cls: 'b-green', text: 'ITL (Buy Bias)' },
      { cls: 'b-yellow', text: 'IFVG Entry Trigger' }
    ],
    caption: 'SMC MASTERCLASS',
    notes: 'Aaj hum seekhenge ek super clean institutional setup: ITH, ITL aur IFVG entry model. Simple aur practical — koi unnecessary indicator nahi!'
  },
  {
    id: 2, section: 'CORE RULES', trans: 'fade',
    title: "The Two Core Rules",
    subtitle: 'Poora setup sirf in do crystal-clear rules par based hai.',
    quotes: [
      { cls: '', text: 'RULE 1: "A swing high inside any Fair Value Gap is your Intermediate High (ITH), and any swing low inside any Fair Value Gap is your Intermediate Low (ITL)."' },
      { cls: 'green', text: 'RULE 2: "After formation of ITH or ITL, we look for an IFVG (Inverse Fair Value Gap) setup for entry."' }
    ],
    cards: [
      { cls: 'red', label: 'BEARISH', title: 'Swing High Inside FVG = ITH', text: 'Bearish FVG ke andar swing high → selling bias → Bearish IFVG dhoondho.' },
      { cls: 'green', label: 'BULLISH', title: 'Swing Low Inside FVG = ITL', text: 'Bullish FVG ke andar swing low → buying bias → Bullish IFVG dhoondho.' }
    ],
    notes: 'Pehle rule ko yaad rakho: har swing high ITH nahi hota! Sirf wahi swing high jo kisi Fair Value Gap ke andar bane.'
  },
  {
    id: 3, section: 'BASICS', trans: 'morph',
    title: 'Quick Recap: Fair Value Gap (FVG)',
    subtitle: '3-candle price imbalance — C1 aur C3 ke wicks ke beech jo empty gap bachta hai.',
    chart: () => window.ITHCharts.fvgRecap(),
    caption: 'FVG',
    notes: 'Jab Candle 2 fast displacement move karti hai aur Candle 1 aur Candle 3 ke wicks touch nahi karte, us gap ko FVG kehte hain.'
  },
  {
    id: 4, section: 'BASICS', trans: 'morph',
    title: 'Quick Recap: Swing High & Swing Low',
    subtitle: '3-candle structure jisme middle candle sabse upar ya sabse neeche ho.',
    chart: () => window.ITHCharts.swingRecap(),
    notes: 'Swing High: middle candle ka high dono side wali candles se upar. Swing Low: middle candle ka low dono side wali candles se neeche.'
  },
  {
    id: 5, section: 'ITH CONCEPT', trans: 'zoom',
    title: 'What Is ITH (Intermediate Term High)?',
    subtitle: 'Jab price Bearish FVG ke andar wapas aaye aur wahan ek Swing High banaye.',
    chart: () => window.ITHCharts.ithDiagram(),
    caption: 'ITH ★',
    notes: 'Agar swing high FVG ke bahar bana, woh normal swing high hai. Jab woh Bearish FVG ke andar banta hai — tab woh high-probability ITH hai!'
  },
  {
    id: 6, section: 'ITL CONCEPT', trans: 'zoom',
    title: 'What Is ITL (Intermediate Term Low)?',
    subtitle: 'Jab price Bullish FVG ke andar retrace kare aur wahan ek Swing Low banaye.',
    chart: () => window.ITHCharts.itlDiagram(),
    caption: 'ITL ★',
    notes: 'Bullish FVG mein jab price dip karke andar hi Swing Low form kare aur upar push kare, woh ban jaata hai confirmed ITL.'
  },
  {
    id: 7, section: 'COMPARISON', trans: 'morph',
    title: 'ITH vs ITL — Side-by-Side',
    subtitle: 'Ek hi glance mein dono ka bias aur zone difference samjho.',
    chart: () => window.ITHCharts.ithVsItl(),
    table: {
      headers: ['Feature', 'ITH (Intermediate High)', 'ITL (Intermediate Low)'],
      rows: [
        ['Forms Inside', 'Bearish FVG', 'Bullish FVG'],
        ['Structure', '3-candle Swing High inside FVG', '3-candle Swing Low inside FVG'],
        ['Market Bias', 'Bearish (Look for Sells ↓)', 'Bullish (Look for Buys ↑)'],
        ['Entry Trigger', 'Bearish IFVG below ITH', 'Bullish IFVG above ITL']
      ]
    },
    notes: 'Simple memory trick: ITH = High inside Bearish FVG (Sell). ITL = Low inside Bullish FVG (Buy).'
  },
  {
    id: 8, section: 'IFVG CONCEPT', trans: 'morph',
    title: 'What Is IFVG (Inverse Fair Value Gap)?',
    subtitle: 'Jab koi FVG strong candle body close ke saath toot jaaye, toh woh flip ho jaata hai!',
    chart: () => window.ITHCharts.ifvgDual(),
    caption: 'IFVG',
    notes: 'Old Bearish FVG upar toot jaaye → ab Support (Bullish IFVG). Old Bullish FVG neeche toot jaaye → ab Resistance (Bearish IFVG).'
  },
  {
    id: 9, section: 'WHY IT WORKS', trans: 'fade',
    title: 'Why Wait for ITH / ITL Before IFVG?',
    subtitle: 'Har IFVG trade nahi karna — sirf high-probability context wale IFVG.',
    cards: [
      { cls: 'red', label: 'LOW PROBABILITY ✕', title: 'Random IFVG (No HTF Context)', text: 'Beeche market mein kahin bhi FVG flip ho jaaye toh chop & fakeouts zyada milte hain.' },
      { cls: 'green', label: 'HIGH PROBABILITY ✓', title: 'ITH / ITL + IFVG Confluence', text: 'ITH/ITL confirm karta hai ki institutions ne HTF FVG respect kiya hai — IFVG exact entry trigger deta hai.' }
    ],
    quotes: [
      { cls: 'green', text: 'Formula:  HTF FVG Context (ITH / ITL)  +  LTF Entry Trigger (IFVG)  =  Clean Sniper Setup' }
    ],
    notes: 'ITH/ITL batata hai ki reaction kahan se start hua. IFVG batata hai ki kab safely enter karna hai.'
  },
  {
    id: 10, section: 'BULLISH SETUP', trans: 'zoom',
    title: 'Bullish Entry: ITL → Bullish IFVG',
    subtitle: 'Step-by-step animated execution sequence (Steps 1 → 8).',
    strategySteps: 8,
    stepLabels: [
      '',
      '1/8 Clean Bullish Impulse Candles',
      '2/8 HTF Bullish FVG Marked',
      '3/8 Pullback Forms ITL Inside FVG ★',
      '4/8 Opposing Bearish FVG Created',
      '5/8 Body Close Above → BULLISH IFVG!',
      '6/8 Retest Buy Entry Arrow ↑',
      '7/8 Dotted SL (Below ITL) & TP (High)',
      '8/8 Complete 1:2+ RR Run → TP HIT ✓'
    ],
    chart: () => window.ITHCharts.bullishItlIfvgSetup(),
    caption: 'BUY MODEL',
    notes: 'Step by step dekho: Bullish FVG mark karo → ITL banne do → opposing Bearish FVG ke upar strong body close hone do → IFVG retest par Buy entry!'
  },
  {
    id: 11, section: 'BEARISH SETUP', trans: 'zoom',
    title: 'Bearish Entry: ITH → Bearish IFVG',
    subtitle: 'Step-by-step animated execution sequence (Steps 1 → 8).',
    strategySteps: 8,
    stepLabels: [
      '',
      '1/8 Clean Bearish Impulse Candles',
      '2/8 HTF Bearish FVG Marked',
      '3/8 Pullback Forms ITH Inside FVG ★',
      '4/8 Opposing Bullish FVG Created',
      '5/8 Body Close Below → BEARISH IFVG!',
      '6/8 Retest Sell Entry Arrow ↓',
      '7/8 Dotted SL (Above ITH) & TP (Low)',
      '8/8 Complete 1:2+ RR Run → TP HIT ✓'
    ],
    chart: () => window.ITHCharts.bearishIthIfvgSetup(),
    caption: 'SELL MODEL',
    notes: 'Exact mirror image! Bearish FVG mark karo → andar ITH banne do → opposing Bullish FVG ke neeche strong body close → IFVG retest par Sell entry!'
  },
  {
    id: 12, section: 'EXECUTION RULES', trans: 'fade',
    title: 'Stop-Loss, Target & Validation Rules',
    subtitle: 'Ye 4 execution rules fake entries aur unnecessary SL hits bachate hain.',
    cards: [
      { cls: 'blue', label: 'CONFIRMATION', title: 'Body Close Mandatory', text: 'Sirf wick pierce hone se IFVG confirm nahi hota — full candle BODY close chahiye.' },
      { cls: 'red', label: 'STOP-LOSS', title: 'Logical Invalidation', text: 'Conservative SL ITH/ITL ke bahar rakho; tight SL IFVG candle extreme ke bahar.' },
      { cls: 'green', label: 'TAKE-PROFIT', title: 'Opposing Liquidity', text: 'Previous swing high/low, equal highs/lows ya minimum 1:2 Risk-to-Reward target karo.' }
    ],
    quotes: [
      { cls: 'red', text: 'Avoid Trap: Agar price ITH/ITL ko bina reaction ke tod de, toh bias invalid hai — trade skip karo!' }
    ],
    notes: 'Body close sabse important rule hai. Agar candle sirf wick maarke wapas aa jaye, toh wait karo!'
  },
  {
    id: 13, section: 'CHECKLIST', trans: 'fade',
    title: '5-Step Pre-Entry Checklist',
    subtitle: 'Buy ya Sell dabane se pehle har point par YES tick hona chahiye.',
    bullets: [
      ['1. Clear HTF FVG', 'Kya chart par clean unfilled Bullish ya Bearish FVG visible hai?'],
      ['2. Swing Inside FVG', 'Kya price ne us FVG ke ANDAR proper 3-candle Swing High (ITH) ya Low (ITL) banaya?'],
      ['3. Opposing FVG Broken', 'Kya candle BODY ne opposing FVG ke bahar strong close diya (confirmed IFVG)?'],
      ['4. Clean Retest', 'Kya entry IFVG zone retest par mil rahi hai (no chasing)?'],
      ['5. 1% Risk & 1:2+ RR', 'Kya SL logical invalidation par aur reward minimum 2R hai?']
    ],
    notes: 'Ek bhi checkbox "No" ho toh trade skip karna hi pro trading hai.'
  },
  {
    id: 14, section: 'SUMMARY', trans: 'fade', type: 'final',
    title: 'MASTER THE ITH • ITL • IFVG FLOW',
    subtitle: 'Wait for price to form a Swing High/Low inside a Fair Value Gap — then let the Inverse FVG confirm your exact entry.',
    flow: [
      { cls: 'b-blue', text: '1. HTF FVG' },
      { cls: 'b-yellow', text: '2. ITH / ITL Inside' },
      { cls: 'b-green', text: '3. Body Close Flip (IFVG)' },
      { cls: 'b-blue', text: '4. Retest Entry' },
      { cls: 'b-red', text: '5. SL & 1:2+ TP' }
    ],
    caption: 'SETUP COMPLETE',
    notes: 'Is workflow ko 30 backtest charts par practice karo — ITH/ITL + IFVG aapko crystal-clear sniper entries dene lagega!'
  }
];
