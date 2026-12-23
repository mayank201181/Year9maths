/* Scene 2: Sample spaces, two-way tables & Venn diagrams.
   SHOWPIECE 1: Animated Venn filling inside-out (Class 30: Music 18, Art 15, Both 7 -> 11, 7, 8, 4) ->
   4x4 Spinner sum grid (P(sum = 5) = 4/16 = 1/4) ->
   SHOWPIECE 2: 6x6 Two-dice sample space (36 pairs; (2,5) vs (5,2)) ->
   Two-dice worked example: P(sum = 7) = 1/6, P(sum >= 10) = 1/6 & Catan ->
   Animated Two-Way Table (Year 9/10 x Bus/Walk/Cycle, cascading totals) ->
   Conditional denominator spotlight (ALL vs GIVEN THAT Year 9) ->
   Venn notation (A ∩ B, A ∪ B, A') + Middle First -> Maths & Physics worked steps. */
scene('combined', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Animated inside-out Venn (Class 30: Music 18, Art 15, Both 7)
  const vDisc = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, vDisc);
  T(vDisc, 0, -158, 'INSIDE-OUT VENN:  MUSIC (18) & ART (15)  WITH n(ξ) = 30', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -124, width: 356, height: 244, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#64748B', 'stroke-width': 2.5 }, vDisc);
  T(vDisc, -304, 104, 'n(ξ) = 30', { size: 19, weight: 800, fill: '#94A3B8' });
  E('circle', { cx: -196, cy: 6, r: 84, fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 3.5 }, vDisc);
  E('circle', { cx: -92, cy: 6, r: 84, fill: 'rgba(86,214,155,0.22)', stroke: YM9.good, 'stroke-width': 3.5 }, vDisc);
  T(vDisc, -220, -92, 'Music (18)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(vDisc, -68, -92, 'Art (15)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  const vMid = T(vDisc, -144, 12, '7', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vLeft = T(vDisc, -234, 12, '11', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const vRight = T(vDisc, -54, 12, '8', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const vOut = T(vDisc, 4, 102, '4', { size: 30, weight: 800, anchor: 'middle', fill: YM9.rose });
  // Step callouts right side
  const vs1 = G(vDisc), vs2 = G(vDisc), vs3 = G(vDisc);
  E('rect', { x: 54, y: -120, width: 274, height: 70, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: YM9.gold, 'stroke-width': 2.5 }, vs1);
  T(vs1, 191, -90, '1. MIDDLE FIRST!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vs1, 191, -62, 'Both = 7  (no double-count)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 54, y: -36, width: 274, height: 76, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 2.5 }, vs2);
  T(vs2, 191, -6, '2. SUBTRACT OVERLAP', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(vs2, 191, 24, '18−7 = 11   ·   15−7 = 8', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 54, y: 54, width: 274, height: 68, rx: 12, fill: 'rgba(244,63,94,0.18)', stroke: YM9.rose, 'stroke-width': 2.5 }, vs3);
  T(vs3, 191, 82, '3. OUTSIDE (NEITHER)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(vs3, 191, 110, '30 − (11+7+8) = 4 ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vDisc, 0, 162, 'Sum check:   11 + 7 + 8 + 4  =  30 students ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });

  // 2. 4x4 Spinner Sample Space Grid (Sum = 5 diagonal)
  const spG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, spG);
  T(spG, 0, -158, 'SAMPLE SPACE GRID:  TWO 1–4 SPINNERS (SUM)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gx0 = -280, gy0 = -104, cw = 58, ch = 48;
  T(spG, gx0 + cw * 0.5, gy0 + 30, '+', { size: 24, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  for (let c = 1; c <= 4; c++) T(spG, gx0 + (c + 0.5) * cw, gy0 + 30, String(c), { size: 24, weight: 800, anchor: 'middle', fill: YM9.sky });
  const diag5 = [];
  for (let r = 1; r <= 4; r++) {
    T(spG, gx0 + cw * 0.5, gy0 + (r + 0.65) * ch, String(r), { size: 24, weight: 800, anchor: 'middle', fill: YM9.sky });
    for (let c = 1; c <= 4; c++) {
      const s = r + c, is5 = s === 5;
      const rx = gx0 + c * cw, ry = gy0 + r * ch;
      const box = E('rect', { x: rx + 3, y: ry + 3, width: cw - 6, height: ch - 6, rx: 8,
        fill: is5 ? 'rgba(86,214,155,0.34)' : 'rgba(30,41,59,0.85)',
        stroke: is5 ? YM9.good : '#334155', 'stroke-width': is5 ? 3 : 1.5 }, spG);
      T(spG, rx + cw / 2, ry + 31, String(s), { size: 22, weight: 800, anchor: 'middle', fill: is5 ? '#FFE45C' : '#E2E8F0' });
      if (is5) diag5.push(box);
    }
  }
  E('rect', { x: 46, y: -96, width: 280, height: 228, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.good, 'stroke-width': 3 }, spG);
  T(spG, 186, -54, '4 × 4  =  16 pairs', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(spG, 186, -14, 'All equally likely!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 72, y1: 10, x2: 300, y2: 10, stroke: '#475569', 'stroke-width': 2 }, spG);
  T(spG, 186, 48, 'Diagonal  sum = 5:', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(spG, 186, 86, '4 squares out of 16', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spG, 186, 120, 'P(sum = 5) = 4/16 = 1/4 ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. SHOWPIECE 2: 6x6 Two Fair Dice grid (highlighting (2,5) vs (5,2))
  function mkDiceGrid(parent, mode) {
    const g = G(parent);
    E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: mode === 'ex' ? YM9.gold : YM9.sky, 'stroke-width': 4 }, g);
    T(g, 0, -162, mode === 'ex' ? 'TWO FAIR DICE:  P(SUM = 7)  &  P(SUM ≥ 10)' : 'TWO FAIR 6-SIDED DICE:  6 × 6 = 36 ORDERED PAIRS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const x0 = -318, y0 = -132, w = 44, h = 42;
    T(g, x0 + w * 0.5, y0 + 26, '+', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    for (let c = 1; c <= 6; c++) T(g, x0 + (c + 0.5) * w, y0 + 26, String(c), { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
    const hiA = [], hiB = [];
    for (let r = 1; r <= 6; r++) {
      T(g, x0 + w * 0.5, y0 + (r + 0.65) * h, String(r), { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
      for (let c = 1; c <= 6; c++) {
        const s = r + c, rx = x0 + c * w, ry = y0 + r * h;
        let fill = 'rgba(30,41,59,0.85)', stroke = '#334155', col = '#CBD5E1', sw = 1.2;
        const isPair = mode === 'pairs' && ((r === 2 && c === 5) || (r === 5 && c === 2));
        const is7 = mode === 'ex' && s === 7;
        const is10 = mode === 'ex' && s >= 10;
        if (isPair) { fill = 'rgba(245,183,49,0.34)'; stroke = YM9.gold; col = '#FFE45C'; sw = 3; }
        else if (is7) { fill = 'rgba(86,214,155,0.34)'; stroke = YM9.good; col = '#FFFFFF'; sw = 2.6; }
        else if (is10) { fill = 'rgba(244,63,94,0.32)'; stroke = YM9.rose; col = '#FFE45C'; sw = 2.6; }
        const cell = G(g);
        E('rect', { x: rx + 2, y: ry + 2, width: w - 4, height: h - 4, rx: 6, fill, stroke, 'stroke-width': sw }, cell);
        T(cell, rx + w / 2, ry + 27, String(s), { size: 19, weight: 800, anchor: 'middle', fill: col });
        if (isPair || is7) hiA.push(cell);
        if (is10) hiB.push(cell);
      }
    }
    if (mode === 'pairs') {
      E('rect', { x: 26, y: -112, width: 306, height: 266, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.gold, 'stroke-width': 3 }, g);
      T(g, 179, -70, 'ORDER MATTERS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(g, 179, -28, '(2, 5)  ≠  (5, 2)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      T(g, 179, 14, 'Two DISTINCT equally', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      T(g, 179, 44, 'likely outcomes!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      E('line', { x1: 54, y1: 68, x2: 304, y2: 68, stroke: '#475569', 'stroke-width': 2 }, g);
      T(g, 179, 104, 'Equal sums run along', { size: 20, weight: 700, anchor: 'middle', fill: YM9.good, font: FB });
      T(g, 179, 134, 'neat diagonals!', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
    } else {
      E('rect', { x: 26, y: -118, width: 306, height: 112, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, g);
      T(g, 179, -82, 'Green diagonal: sum = 7', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
      T(g, 179, -46, '6 / 36  =  1/6', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      T(g, 179, -18, 'Most common dice roll!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      E('rect', { x: 26, y: 10, width: 306, height: 112, rx: 14, fill: 'rgba(244,63,94,0.16)', stroke: YM9.rose, 'stroke-width': 2.5 }, g);
      T(g, 179, 46, 'Rose corner: sum ≥ 10', { size: 20, weight: 800, anchor: 'middle', fill: YM9.rose });
      T(g, 179, 82, '6 / 36  =  1/6', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(g, 179, 110, '10 (3) + 11 (2) + 12 (1)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      T(g, 179, 158, 'Catan: 6, 7, 8 roll most!', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky, font: FB });
    }
    return { g, hiA, hiB };
  }
  const dice1 = mkDiceGrid(d.fg, 'pairs');
  const dice2 = mkDiceGrid(d.fg, 'ex');

  // 4. Two-Way Table (Year 9 & Year 10 x Bus / Walk / Cycle, total 80)
  const twG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, twG);
  T(twG, 0, -152, 'TWO-WAY TABLE:  CASCADE ONE GAP AT A TIME', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tCols = ['', 'Bus', 'Walk', 'Cycle', 'Total'];
  const tRows = [
    ['Year 9', '14', '16', '10', '40'],
    ['Year 10', '18', '12', '10', '40'],
    ['Total', '32', '28', '20', '80'],
  ];
  const tx0 = -325, ty0 = -112, tcw = 130, tch = 60;
  // Header row
  tCols.forEach((hd, c) => {
    E('rect', { x: tx0 + c * tcw + 2, y: ty0 + 2, width: tcw - 4, height: tch - 4, rx: 8,
      fill: c === 4 ? 'rgba(245,183,49,0.22)' : 'rgba(56,189,248,0.2)', stroke: c === 4 ? YM9.gold : YM9.sky, 'stroke-width': 2 }, twG);
    T(twG, tx0 + (c + 0.5) * tcw, ty0 + 38, hd, { size: 21, weight: 800, anchor: 'middle', fill: c === 4 ? '#FFE45C' : '#FFFFFF' });
  });
  const cascadeEls = [];
  tRows.forEach((row, r) => {
    const ry = ty0 + (r + 1) * tch;
    row.forEach((val, c) => {
      const isCasc = (r === 0 && c === 3) || (r === 1 && c === 2) || (r === 2 && c === 4);
      const isTot = r === 2 || c === 4;
      E('rect', { x: tx0 + c * tcw + 2, y: ry + 2, width: tcw - 4, height: tch - 4, rx: 8,
        fill: isCasc ? 'rgba(86,214,155,0.25)' : (isTot ? 'rgba(245,183,49,0.14)' : 'rgba(30,41,59,0.9)'),
        stroke: isCasc ? YM9.good : (isTot ? YM9.gold : '#475569'), 'stroke-width': isCasc ? 3 : 1.8 }, twG);
      const txt = T(twG, tx0 + (c + 0.5) * tcw, ry + 39, val, {
        size: c === 0 ? 20 : 24, weight: 800, anchor: 'middle',
        fill: isCasc ? YM9.good : (isTot ? '#FFE45C' : '#FFFFFF') });
      if (isCasc) cascadeEls.push(txt);
    });
  });
  T(twG, 0, 160, 'Rows add right · columns add down · Grand Total = 80 ✓', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Conditional probability denominator spotlight
  const cCond = ym9Compare(d.fg,
    { title: 'FROM ALL STUDENTS', col: YM9.sky, body: '• Uses the **GRAND TOTAL**\n• “A student chosen at random walks”\n• **P(Walk) = 28 / 80 = 7 / 20**' },
    { title: 'GIVEN THAT YEAR 9', col: YM9.good, body: '• Uses ONLY the **YEAR 9 ROW**!\n• “Given student is in Year 9, find P(Walk)”\n• **16 / 40 = 2 / 5**  (NOT / 80!)' },
    { w: 720 });

  // 6. Venn notation (A ∩ B, A ∪ B, A') + Middle First
  const vRule = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, vRule);
  T(vRule, 0, -158, 'VENN SYMBOLS  ·  MIDDLE FIRST, SUBTRACT THE REST!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const symData = [
    { cx: -216, sym: 'A ∩ B', sub: 'A AND B (overlap)', col: YM9.gold, kind: 'and' },
    { cx: 0, sym: 'A ∪ B', sub: 'A OR B (either)', col: YM9.good, kind: 'or' },
    { cx: 216, sym: "A'", sub: 'NOT A (outside A)', col: YM9.rose, kind: 'not' },
  ];
  const symCards = symData.map(sd => {
    const g = G(vRule);
    E('rect', { x: sd.cx - 100, y: -116, width: 200, height: 220, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: sd.col, 'stroke-width': 2.5 }, g);
    // Mini Venn inside each card
    E('rect', { x: sd.cx - 82, y: -96, width: 164, height: 108, rx: 8, fill: sd.kind === 'not' ? 'rgba(244,63,94,0.28)' : 'rgba(15,23,42,0.8)', stroke: '#64748B', 'stroke-width': 1.8 }, g);
    E('circle', { cx: sd.cx - 24, cy: -42, r: 36, fill: sd.kind === 'or' ? 'rgba(86,214,155,0.4)' : (sd.kind === 'not' ? 'rgba(15,23,42,0.95)' : 'rgba(56,189,248,0.12)'), stroke: YM9.sky, 'stroke-width': 2.4 }, g);
    E('circle', { cx: sd.cx + 24, cy: -42, r: 36, fill: sd.kind === 'or' ? 'rgba(86,214,155,0.4)' : 'rgba(56,189,248,0.12)', stroke: YM9.good, 'stroke-width': 2.4 }, g);
    if (sd.kind === 'and') E('ellipse', { cx: sd.cx, cy: -42, rx: 12, ry: 27, fill: 'rgba(245,183,49,0.75)' }, g);
    T(g, sd.cx - 46, -78, 'A', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    T(g, sd.cx + 46, -78, 'B', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    T(g, sd.cx, 52, sd.sym, { size: 28, weight: 800, anchor: 'middle', fill: sd.col });
    T(g, sd.cx, 84, sd.sub, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });
  T(vRule, 0, 152, 'Inclusion–Exclusion:  n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky });

  // 7. Worked Venn example: Maths (18) & Physics (15), 7 both
  const vEx = ym9Steps(d.fg, 'WORKED VENN:  MATHS (18), PHYSICS (15), n(ξ) = 30', [
    ['1. OVERLAP', 'Put **7** in **M ∩ P** (both) FIRST!'],
    ['2. ONLY', 'M only: 18−7 = **11** · P only: 15−7 = **8**'],
    ['3. NEITHER', 'Circles: 11+7+8 = **26** → outside = **4**'],
    ['4. P(M ∪ P)', 'Check 11+7+8+4 = 30 ✓ → **26/30 = 13/15**'],
  ], { w: 720, stroke: YM9.good });

  /* shots */
  d.shot(0, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('sample') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('dice') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('diceex') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('twoway') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('cond') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'annoyed' } } })
    .shot(at('vennrule') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('vennex') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(vDisc, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(spG, at('sample') + 0.06, end('sample') + 0.15, 765, 390);
  d.pop(dice1.g, at('dice') + 0.06, end('dice') + 0.15, 765, 390);
  d.pop(dice2.g, at('diceex') + 0.06, end('diceex') + 0.15, 770, 390);
  d.pop(twG, at('twoway') + 0.06, end('twoway') + 0.15, 765, 390);
  d.pop(cCond, at('cond') + 0.06, end('cond') + 0.15, 765, 390);
  d.pop(vRule, at('vennrule') + 0.06, end('vennrule') + 0.15, 770, 390);
  d.pop(vEx, at('vennex') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(vMid, P(t, mid('disc', 0.34), 0.22, linear));
    op(vs1, P(t, mid('disc', 0.34), 0.25, linear));
    op(vLeft, P(t, mid('disc', 0.56), 0.22, linear));
    op(vRight, P(t, mid('disc', 0.62), 0.22, linear));
    op(vs2, P(t, mid('disc', 0.56), 0.25, linear));
    op(vOut, P(t, mid('disc', 0.78), 0.22, linear));
    op(vs3, P(t, mid('disc', 0.78), 0.25, linear));

    diag5.forEach((b, i) => op(b, 0.35 + 0.65 * P(t, mid('sample', 0.45 + i * 0.08), 0.22, linear)));
    cascadeEls.forEach((el, i) => op(el, P(t, mid('twoway', 0.24 + i * 0.16), 0.24, linear)));
    symCards.forEach((c, i) => op(c, P(t, mid('vennrule', 0.28 + i * 0.20), 0.24, linear)));
    vEx.step(1 + 3 * P(t, at('vennex') + 0.2, Math.max(1.5, end('vennex') - at('vennex') - 0.6), linear));
  };
});
