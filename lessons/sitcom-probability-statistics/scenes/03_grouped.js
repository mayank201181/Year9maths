/* Scene 3: Grouped data averages, quartiles & stem-and-leaf diagrams.
   Runners discovery (20 <= t < 30 -> midpoint 25) -> Modal class vs Median class ->
   Estimated mean formula ∑fx / ∑f & sanity check ->
   SHOWPIECE 1: Animated grouped frequency table (40 students -> 920 / 40 = 23 min) ->
   Unequal class widths alert (20 <= x < 50 -> mid 35) ->
   Quartiles & IQR vs Range ribbon -> Stem-and-leaf rules + mandatory Key ->
   SHOWPIECE 2: Animated ordered stem-and-leaf (n = 11 -> Med 24, LQ 18, UQ 31, IQR 13). */
scene('grouped', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Discovery: 10 runners inside 20 <= t < 30 -> midpoint 25
  const discG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -150, 'WHY IS GROUPED MEAN ONLY AN ESTIMATE?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -290, y: -102, width: 580, height: 112, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: YM9.sky, 'stroke-width': 3 }, discG);
  T(discG, 0, -72, '10 runners inside  20 ≤ t < 30  (exact times lost!)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(discG, -270, 0, '20 min', { size: 18, weight: 800, fill: '#94A3B8' });
  T(discG, 270, 0, '30 min', { size: 18, weight: 800, anchor: 'end', fill: '#94A3B8' });
  // 10 runner dots scattered across the bar
  const rxPts = [-235, -188, -142, -96, -48, 22, 74, 126, 178, 226];
  const rDots = rxPts.map(x => E('circle', { cx: x, cy: -34, r: 9, fill: YM9.sky, stroke: '#0F172A', 'stroke-width': 2 }, discG));
  // Midpoint marker
  const midPin = G(discG);
  E('line', { x1: 0, y1: -54, x2: 0, y2: 14, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, midPin);
  E('circle', { cx: 0, cy: -34, r: 14, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, midPin);
  E('rect', { x: -290, y: 38, width: 580, height: 120, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, midPin);
  T(midPin, 0, 78, 'BEST SINGLE REPRESENTATIVE = CLASS MIDPOINT', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(midPin, 0, 124, '(20 + 30) ÷ 2   =   25 minutes ✓', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Modal class vs Median class
  const cMod = ym9Compare(d.fg,
    { title: 'MODAL CLASS', col: YM9.gold, body: '• Interval with **highest frequency**\n• Write the **WHOLE interval**:\n  **20 ≤ t < 30**  ✓\n• NEVER write just **16**  ✗' },
    { title: 'MEDIAN CLASS', col: YM9.sky, body: '• Middle position: **(N + 1) ÷ 2**\n• Accumulate frequencies: **4, 14, 30, 40**\n• **20.5th** value crosses at **30**\n• Class: **20 ≤ t < 30**  ✓' },
    { w: 720 });

  // 3. Estimated mean formula & sanity check
  const cMean = ym9Card(d.fg,
    '**ESTIMATED MEAN = ∑fx ÷ ∑f**\n1.  Add column **Midpoint (x) = (lower + upper) ÷ 2**\n2.  Multiply **f × x** for each row, then sum (**∑fx**)\n3.  Divide by **TOTAL FREQUENCY ∑f** — NEVER rows!\n**Sanity check:** mean MUST lie inside the data range!',
    { w: 710, size: 25, stroke: YM9.good, tab: 'GROUPED MEAN RULE', tabCol: '#0F766E', boldFill: '#FFE45C' });

  // 4. SHOWPIECE 1: Animated grouped frequency table (40 students -> 920 / 40 = 23 min)
  const tblG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -160, 'WORKED TABLE:  40 STUDENTS’ TIMES (MINUTES)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const colsX = [-232, -55, 85, 232];
  const hdrs = ['Interval', 'Mid (x)', 'Freq (f)', 'f × x'];
  const hCols = ['#FFFFFF', YM9.sky, '#FFFFFF', YM9.good];
  E('rect', { x: -326, y: -134, width: 652, height: 44, rx: 10, fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 2 }, tblG);
  hdrs.forEach((h, i) => T(tblG, colsX[i], -104, h, { size: 21, weight: 800, anchor: 'middle', fill: hCols[i] }));
  const gRows = [
    ['0 ≤ t < 10', '5', '4', '20', false],
    ['10 ≤ t < 20', '15', '10', '150', false],
    ['20 ≤ t < 30', '25', '16', '400', true],
    ['30 ≤ t < 40', '35', '10', '350', false],
  ];
  const rowMids = [], rowFxs = [];
  gRows.forEach((r, idx) => {
    const y = -80 + idx * 46;
    E('rect', { x: -326, y, width: 652, height: 42, rx: 8,
      fill: r[4] ? 'rgba(245,183,49,0.16)' : 'rgba(30,41,59,0.85)',
      stroke: r[4] ? YM9.gold : '#334155', 'stroke-width': r[4] ? 2.5 : 1.4 }, tblG);
    T(tblG, colsX[0], y + 29, r[0], { size: 20, weight: 800, anchor: 'middle', fill: r[4] ? '#FFE45C' : '#E2E8F0' });
    rowMids.push(T(tblG, colsX[1], y + 29, r[1], { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky }));
    T(tblG, colsX[2], y + 29, r[2], { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    rowFxs.push(T(tblG, colsX[3], y + 29, r[3], { size: 22, weight: 800, anchor: 'middle', fill: YM9.good }));
  });
  const totRow = G(tblG);
  E('line', { x1: -326, y1: 112, x2: 326, y2: 112, stroke: '#94A3B8', 'stroke-width': 2.5 }, totRow);
  T(totRow, colsX[0], 144, 'TOTALS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(totRow, colsX[2], 144, '∑f = 40', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(totRow, colsX[3], 144, '∑fx = 920', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(totRow, 0, 182, 'Est. Mean = 920 ÷ 40 = 23 min ✓ · Modal/Med: 20 ≤ t < 30', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5. Unequal class widths alert
  const uneqG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, uneqG);
  T(uneqG, 0, -146, 'WATCH OUT:  UNEQUAL CLASS WIDTHS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const uBoxes = [
    { x: -315, w: 120, lbl: '0 ≤ x < 10', m: 'Mid = 5', col: YM9.sky },
    { x: -185, w: 120, lbl: '10 ≤ x < 20', m: 'Mid = 15', col: YM9.sky },
    { x: -55, w: 370, lbl: '20 ≤ x < 50   (WIDTH 30!)', m: '(20 + 50) ÷ 2 = 35 ✓', col: YM9.rose },
  ];
  uBoxes.forEach(b => {
    E('rect', { x: b.x, y: -96, width: b.w, height: 136, rx: 14, fill: b.col === YM9.rose ? 'rgba(244,63,94,0.22)' : 'rgba(56,189,248,0.16)', stroke: b.col, 'stroke-width': 3 }, uneqG);
    T(uneqG, b.x + b.w / 2, -46, b.lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(uneqG, b.x + b.w / 2, 4, b.m, { size: 22, weight: 800, anchor: 'middle', fill: b.col === YM9.rose ? '#FFE45C' : YM9.sky });
  });
  E('rect', { x: -315, y: 66, width: 630, height: 92, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 2.5 }, uneqG);
  T(uneqG, 0, 104, 'NEVER assume midpoints jump by +10 every row!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(uneqG, 0, 140, 'Always compute (lower + upper) ÷ 2 for every class.', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Quartiles & IQR vs Range ribbon
  const qrtG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, qrtG);
  T(qrtG, 0, -150, 'QUARTILES, IQR & RANGE (ORDERED DATA)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 4 quarter blocks from -300 to +300 (each 150 px)
  const qCols = ['rgba(148,163,184,0.22)', 'rgba(86,214,155,0.28)', 'rgba(56,189,248,0.28)', 'rgba(148,163,184,0.22)'];
  for (let i = 0; i < 4; i++) {
    E('rect', { x: -300 + i * 150, y: -90, width: 150, height: 64, fill: qCols[i], stroke: '#94A3B8', 'stroke-width': 2 }, qrtG);
    T(qrtG, -225 + i * 150, -50, '25%', { size: 22, weight: 800, anchor: 'middle', fill: i === 1 || i === 2 ? '#FFE45C' : '#CBD5E1' });
  }
  const marks = [
    { x: -300, t: 'Min', s: '0%', c: '#94A3B8' },
    { x: -150, t: 'LQ (Q₁)', s: '25%', c: YM9.good },
    { x: 0, t: 'Med (Q₂)', s: '50%', c: YM9.sky },
    { x: 150, t: 'UQ (Q₃)', s: '75%', c: YM9.rose },
    { x: 300, t: 'Max', s: '100%', c: '#94A3B8' },
  ];
  marks.forEach(m => {
    E('circle', { cx: m.x, cy: -90, r: 7, fill: m.c }, qrtG);
    T(qrtG, m.x, -104, m.t, { size: 18, weight: 800, anchor: 'middle', fill: m.c });
  });
  // IQR bracket
  E('path', { d: 'M-150,-16 L-150,4 L150,4 L150,-16', fill: 'none', stroke: YM9.good, 'stroke-width': 4 }, qrtG);
  T(qrtG, 0, 34, 'IQR = UQ − LQ  (middle 50% · ignores outliers!)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  // Range bracket
  E('path', { d: 'M-300,64 L-300,84 L300,84 L300,64', fill: 'none', stroke: YM9.gold, 'stroke-width': 3.5 }, qrtG);
  T(qrtG, 0, 118, 'Range = Max − Min  (full spread · affected by outliers)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Stem-and-leaf rules card
  const cStem = ym9Card(d.fg,
    '**ORDERED STEM-AND-LEAF DIAGRAMS:**\n•  Preserves **every exact data value** + shows shape\n•  Leading digit(s) in **stem** · final digit in **leaf**\n•  Order leaves **smallest → largest** in aligned columns\n•  **ALWAYS include a Key** (e.g. **Key: 2 | 4 = 24**)!',
    { w: 700, size: 25, stroke: YM9.gold, tab: 'STEM & LEAF RULES', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 8. SHOWPIECE 2: Animated ordered stem-and-leaf (n = 11: 12..38)
  const slG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, slG);
  T(slG, 0, -158, 'WORKED STEM & LEAF (n = 11 QUIZ SCORES)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left diagram panel
  E('rect', { x: -324, y: -124, width: 320, height: 244, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2.5 }, slG);
  E('line', { x1: -236, y1: -102, x2: -236, y2: 52, stroke: '#E2E8F0', 'stroke-width': 4 }, slG);
  const stems = [
    { y: -62, st: '1', leaves: ['2', '5', '8', '9'] },
    { y: -8, st: '2', leaves: ['2', '4', '7', '9'] },
    { y: 46, st: '3', leaves: ['1', '4', '8'] },
  ];
  let hiLQ, hiMed, hiUQ;
  stems.forEach((row, ri) => {
    T(slG, -260, row.y, row.st, { size: 30, weight: 800, anchor: 'end', fill: YM9.sky });
    row.leaves.forEach((lf, li) => {
      const lx = -196 + li * 48;
      if (ri === 0 && li === 2) hiLQ = E('circle', { cx: lx, cy: row.y - 10, r: 21, fill: 'rgba(86,214,155,0.28)', stroke: YM9.good, 'stroke-width': 3.5 }, slG);
      if (ri === 1 && li === 1) hiMed = E('circle', { cx: lx, cy: row.y - 10, r: 21, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 3.5 }, slG);
      if (ri === 2 && li === 0) hiUQ = E('circle', { cx: lx, cy: row.y - 10, r: 21, fill: 'rgba(244,63,94,0.28)', stroke: YM9.rose, 'stroke-width': 3.5 }, slG);
      T(slG, lx, row.y, lf, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    });
  });
  E('rect', { x: -304, y: 74, width: 280, height: 34, rx: 8, fill: 'rgba(245,183,49,0.2)', stroke: YM9.gold, 'stroke-width': 2 }, slG);
  T(slG, -164, 98, 'Key:   2 | 4  means  24', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right calculation cards
  const slCards = [
    { y: -96, col: YM9.sky, txt: 'Median (6th)  =  24' },
    { y: -30, col: YM9.good, txt: 'Lower half (5) → LQ = 18' },
    { y: 36, col: YM9.rose, txt: 'Upper half (5) → UQ = 31' },
    { y: 102, col: YM9.gold, txt: 'IQR = 31 − 18 = 13 ✓' },
  ].map(c => {
    const g = G(slG);
    E('rect', { x: 20, y: c.y - 26, width: 306, height: 54, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: c.col, 'stroke-width': 2.5 }, g);
    T(g, 173, c.y + 8, c.txt, { size: 21, weight: 800, anchor: 'middle', fill: c.col === YM9.gold ? '#FFE45C' : '#FFFFFF' });
    return g;
  });
  T(slG, 0, 162, 'Count all 11 leaves before finding the 6th value!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('modmed') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('meanrule') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'annoyed' } } })
    .shot(at('groupedex') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('unequal') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'shock' } } })
    .shot(at('quartiles') - 0.05, { set: 'room', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('stem') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('stemex') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(cMod, at('modmed') + 0.06, end('modmed') + 0.15, 770, 390);
  d.pop(cMean, at('meanrule') + 0.06, end('meanrule') + 0.15, 770, 390);
  d.pop(tblG, at('groupedex') + 0.06, end('groupedex') + 0.15, 765, 390);
  d.pop(uneqG, at('unequal') + 0.06, end('unequal') + 0.15, 765, 390);
  d.pop(qrtG, at('quartiles') + 0.06, end('quartiles') + 0.15, 765, 390);
  d.pop(cStem, at('stem') + 0.06, end('stem') + 0.15, 765, 390);
  d.pop(slG, at('stemex') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(midPin, P(t, mid('disc', 0.45), 0.3, linear));
    const pCol = P(t, mid('disc', 0.45), 0.5, ease);
    rDots.forEach((dot, i) => attr(dot, 'cx', lerp(rxPts[i], 0, pCol * 0.72)));

    rowMids.forEach((el, i) => op(el, P(t, mid('groupedex', 0.08 + i * 0.07), 0.2, linear)));
    rowFxs.forEach((el, i) => op(el, P(t, mid('groupedex', 0.32 + i * 0.07), 0.2, linear)));
    op(totRow, P(t, mid('groupedex', 0.60), 0.28, linear));

    op(hiMed, P(t, mid('stemex', 0.16), 0.24, linear));
    op(slCards[0], P(t, mid('stemex', 0.16), 0.24, linear));
    op(hiLQ, P(t, mid('stemex', 0.34), 0.24, linear));
    op(slCards[1], P(t, mid('stemex', 0.34), 0.24, linear));
    op(hiUQ, P(t, mid('stemex', 0.50), 0.24, linear));
    op(slCards[2], P(t, mid('stemex', 0.50), 0.24, linear));
    op(slCards[3], P(t, mid('stemex', 0.64), 0.24, linear));
  };
});
