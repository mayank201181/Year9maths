/* Scene 1: Double brackets & special patterns.
   SHOWPIECE 1: 13x14 partitioned rectangle beside (x+3)(x+4) ->
   Distributive law for binomials ->
   SHOWPIECE 2: Animated 2x2 Area Grid for (2x+3)(x-4) + diagonal like terms ->
   FOIL arcs for (3x-2)(2x-5) + x=1 sanity check ->
   Perfect Square (x-5)^2 & 48^2 -> DOTS cancellation & 52x48 ->
   Subtracting brackets with protective brackets (x+4)^2 - (x-3)(x+3) = 8x + 25. */
scene('expand', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('slope');

  // 1. SHOWPIECE 1: 13 x 14 partitioned rectangle vs (x + 3)(x + 4)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'PARTITIONED RECTANGLE:   13 × 14   →   (x + 3)(x + 4)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left grid: 13 x 14
  T(discG, -225, -106, '10', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(discG, -108, -106, '+3', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(discG, -310, -48, '10', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(discG, -310, 36, '+4', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -285, y: -92, width: 120, height: 80, rx: 5, fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', 'stroke-width': 2.5 }, discG);
  E('rect', { x: -165, y: -92, width: 114, height: 80, rx: 5, fill: 'rgba(250,204,21,0.28)', stroke: '#FFE45C', 'stroke-width': 2.5 }, discG);
  E('rect', { x: -285, y: -12, width: 120, height: 76, rx: 5, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, discG);
  E('rect', { x: -165, y: -12, width: 114, height: 76, rx: 5, fill: 'rgba(240,106,138,0.28)', stroke: '#F06A8A', 'stroke-width': 2.5 }, discG);
  T(discG, -225, -44, '100', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(discG, -108, -44, '30', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(discG, -225, 34, '40', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(discG, -108, 34, '12', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(discG, -170, 108, '100 + 40 + 30 + 12 = 182', { size: 21, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Arrow between grids
  const morArr = arrow(discG, -36, -12, 24, -12, { color: YM9.gold, width: 5 });
  T(discG, -6, -34, '10→x', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right grid: (x + 3)(x + 4)
  const algG = G(discG);
  T(algG, 148, -106, 'x', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(algG, 265, -106, '+3', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(algG, 62, -48, 'x', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(algG, 62, 36, '+4', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 88, y: -92, width: 120, height: 80, rx: 5, fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', 'stroke-width': 2.5 }, algG);
  E('rect', { x: 208, y: -92, width: 114, height: 80, rx: 5, fill: 'rgba(250,204,21,0.28)', stroke: '#FFE45C', 'stroke-width': 2.5 }, algG);
  E('rect', { x: 88, y: -12, width: 120, height: 76, rx: 5, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, algG);
  E('rect', { x: 208, y: -12, width: 114, height: 76, rx: 5, fill: 'rgba(240,106,138,0.28)', stroke: '#F06A8A', 'stroke-width': 2.5 }, algG);
  T(algG, 148, -44, 'x²', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(algG, 265, -44, '3x', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(algG, 148, 34, '4x', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(algG, 265, 34, '12', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(algG, 200, 108, 'x² + 4x + 3x + 12 = x² + 7x + 12', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(discG, 0, 162, 'EVERY term in bracket 1 multiplies EVERY term in bracket 2!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Distributive law & binomials
  const cDist = ym9Card(d.fg,
    '**DISTRIBUTIVE LAW TWICE:**\n•  Single bracket:  **3(x + 5)  =  3x + 15**\n•  Two **binomials** (2-term brackets):  **(a + b)(c + d)**\n   **=  a(c + d) + b(c + d)  =  ac + ad + bc + bd**\nAlways check you get **4 products** before collecting!',
    { w: 690, size: 25, stroke: YM9.violet, tab: 'DISTRIBUTIVE LAW', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // 3 & 4. SHOWPIECE 2: 2 x 2 Area Grid for (2x + 3)(x - 4) (stays across grid + gridcol!)
  const gridG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -152, 'METHOD 1 · 2 × 2 AREA GRID:   (2x + 3)(x − 4)', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Headers
  T(gridG, -278, -96, '×', { size: 26, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(gridG, -172, -96, '2x', { size: 26, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(gridG, -42, -96, '+3', { size: 26, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(gridG, -278, -28, 'x', { size: 26, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(gridG, -278, 66, '−4', { size: 26, weight: 800, anchor: 'middle', fill: YM9.bad });
  // 4 animated cells
  const g1 = G(gridG), g2 = G(gridG), g3 = G(gridG), g4 = G(gridG);
  E('rect', { x: -238, y: -80, width: 132, height: 92, rx: 8, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 3 }, g1);
  T(g1, -172, -24, '2x²', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -106, y: -80, width: 128, height: 92, rx: 8, fill: 'rgba(86,214,155,0.24)', stroke: YM9.good, 'stroke-width': 3 }, g2);
  T(g2, -42, -24, '+3x', { size: 34, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: -238, y: 12, width: 132, height: 92, rx: 8, fill: 'rgba(86,214,155,0.24)', stroke: YM9.good, 'stroke-width': 3 }, g3);
  T(g3, -172, 68, '−8x', { size: 34, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: -106, y: 12, width: 128, height: 92, rx: 8, fill: 'rgba(239,68,68,0.24)', stroke: YM9.bad, 'stroke-width': 3 }, g4);
  T(g4, -42, 68, '−12', { size: 34, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Diagonal link + summary panel (revealed on gridcol)
  const diagL = E('line', { x1: -146, y1: 42, x2: -68, y2: -10, stroke: YM9.gold, 'stroke-width': 4, 'stroke-dasharray': '7 5' }, gridG);
  const sumBox = G(gridG);
  E('rect', { x: 46, y: -80, width: 286, height: 184, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.good, 'stroke-width': 3 }, sumBox);
  T(sumBox, 189, -42, 'Collect all 4 cells:', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(sumBox, 189, -6, '2x² + 3x − 8x − 12', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sumBox, 189, 32, 'Like terms: +3x − 8x = −5x', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });
  E('line', { x1: 68, y1: 50, x2: 310, y2: 50, stroke: '#475569', 'stroke-width': 2 }, sumBox);
  T(sumBox, 189, 86, '= 2x² − 5x − 12 ✓', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gridG, 0, 152, 'Keep every sign attached to the term after it: (−4) × (+3) = −12', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. FOIL arc diagram for (3x - 2)(2x - 5)
  const foilG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, foilG);
  T(foilG, 0, -152, 'METHOD 2 · FOIL:   FIRST · OUTER · INNER · LAST', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(foilG, -196, -54, '(', { size: 42, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(foilG, -152, -54, '3x', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(foilG, -68, -54, '− 2', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(foilG, -6, -54, ')(', { size: 42, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(foilG, 56, -54, '2x', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(foilG, 146, -54, '− 5', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(foilG, 198, -54, ')', { size: 42, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const aF = arrow(foilG, -152, -96, 56, -96, { color: YM9.sky, width: 4, bend: -26 });
  const aO = arrow(foilG, -152, -96, 150, -96, { color: YM9.gold, width: 4, bend: -44 });
  const aI = arrow(foilG, -62, -32, 56, -32, { color: YM9.good, width: 4, bend: 24 });
  const aL = arrow(foilG, -62, -32, 150, -32, { color: YM9.rose, width: 4, bend: 40 });
  T(foilG, -165, 52, 'F:  3x × 2x = 6x²', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(foilG, 155, 52, 'O:  3x × (−5) = −15x', { size: 22, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(foilG, -165, 92, 'I:  (−2) × 2x = −4x', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(foilG, 155, 92, 'L:  (−2)(−5) = +10  (−×− = +!)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(foilG, 0, 150, '6x² − 15x − 4x + 10   =   6x² − 19x + 10 ✓', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 6. Sanity check at x = 1
  const cChk = ym9Card(d.fg,
    '**SANITY CHECK WITH  x = 1:**\n•  Original:  (3(1) − 2)(2(1) − 5)  =  1 × (−3)  =  **−3**\n•  Expanded:  6(1)² − 19(1) + 10  =  6 − 19 + 10  =  **−3**\nBoth match → **no slip spotted** (not a proof)',
    { w: 690, size: 26, stroke: YM9.good, icon: 'tick', tab: 'SANITY CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  // 7. Special Pattern 1: Perfect Square
  const cSq = ym9Card(d.fg,
    '**PATTERN 1 · PERFECT SQUARE:**\nAlways rewrite **(x − 5)²** as **(x − 5)(x − 5)** first!\n**(x − 5)²  =  x² − 10x + 25**    ✗ NEVER x² − 25!\nRules:  **(x + a)² = x² + 2ax + a²**  ·  **(x − a)² = x² − 2ax + a²**\nMental maths:  **48² = (50 − 2)² = 2500 − 200 + 4 = 2304**',
    { w: 710, size: 24, stroke: YM9.bad, tab: 'PERFECT SQUARE', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // 8. Special Pattern 2: DOTS with animated cancel strike
  const dotsG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, dotsG);
  T(dotsG, 0, -140, 'PATTERN 2 · DIFFERENCE OF TWO SQUARES (DOTS)', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(dotsG, 34, -76, '(x + a)(x − a) = x²', { size: 30, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(dotsG, 112, -76, '− ax + ax', { size: 30, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(dotsG, 192, -76, '− a²', { size: 30, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  const stCancel = strike(dotsG, 44, -86, 180, YM9.bad);
  T(dotsG, 0, -14, '=   x² − a²     (middle terms cancel!)', { size: 32, weight: 800, anchor: 'middle', fill: YM9.good });
  E('line', { x1: -310, y1: 18, x2: 310, y2: 18, stroke: '#475569', 'stroke-width': 2 }, dotsG);
  T(dotsG, 0, 68, '(2x + 7)(2x − 7)   =   4x² − 49', { size: 30, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(dotsG, 0, 126, 'Mental shortcut:  52 × 48 = (50 + 2)(50 − 2) = 2500 − 4 = 2496!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 9. Subtracting brackets with ym9Steps
  const subSt = ym9Steps(d.fg, 'SUBTRACTING:   (x + 4)² − (x − 3)(x + 3)', [
    ['1. SQUARE', '(x + 4)(x + 4)  =  **x² + 8x + 16**'],
    ['2. DOTS', '(x − 3)(x + 3)  =  **x² − 9**'],
    ['3. BRACKETS', '(x² + 8x + 16) **− (x² − 9)**'],
    ['4. FLIP SIGN', 'x² + 8x + 16 **− x² + 9**  =  **8x + 25**'],
  ], { w: 710, stroke: YM9.good });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('dist') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('grid') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('gridcol') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('foil') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('check') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('square') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('dots') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('subbrk') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discover') + 0.06, end('discover') + 0.15, 765, 390);
  d.pop(cDist, at('dist') + 0.06, end('dist') + 0.15, 775, 385);
  d.pop(gridG, at('grid') + 0.06, end('gridcol') + 0.15, 765, 390);
  d.pop(foilG, at('foil') + 0.06, end('foil') + 0.15, 765, 390);
  d.pop(cChk, at('check') + 0.06, end('check') + 0.15, 775, 385);
  d.pop(cSq, at('square') + 0.06, end('square') + 0.15, 765, 385);
  d.pop(dotsG, at('dots') + 0.06, end('dots') + 0.15, 765, 390);
  d.pop(subSt, at('subbrk') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    morArr.set(P(t, mid('discover', 0.42), 0.35, easeOut));
    op(algG, P(t, mid('discover', 0.50), 0.35, linear));
    [g1, g2, g3, g4].forEach((g, i) => op(g, P(t, mid('grid', 0.35 + i * 0.12), 0.25, linear)));
    const colP = P(t, mid('gridcol', 0.15), 0.35, linear);
    op(diagL, colP);
    op(sumBox, colP);
    aF.set(P(t, mid('foil', 0.15), 0.3, easeOut));
    aO.set(P(t, mid('foil', 0.32), 0.3, easeOut));
    aI.set(P(t, mid('foil', 0.48), 0.3, easeOut));
    aL.set(P(t, mid('foil', 0.64), 0.3, easeOut));
    stCancel.set(P(t, mid('dots', 0.28), 0.4, easeOut));
    subSt.step(1 + 3 * P(t, at('subbrk') + 0.2, Math.max(1.5, end('subbrk') - at('subbrk') - 0.6), linear));
  };
});
