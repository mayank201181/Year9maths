/* Scene 3: Simultaneous equations.
   SHOWPIECE 1: School cafe 2 coffees + 1 muffin = £7 vs 2 coffees + 3 muffins = £13 cancellation ->
   Simultaneous equations definition -> SSS / DSA neon sign rule ->
   SHOWPIECE 2: 3-stage elimination machine for 3x + 2y = 16 & 2x - y = 6 ->
   Substitute back & check in unused equation (2) ->
   Scaling BOTH equations 3x + 4y = 22 & 2x + 3y = 16 ->
   Substitution method y = 3x - 5 into 2x + 3y = 18 ->
   Minus-bracket safeguard y = 2x - 1 into 5x - y = 13. */
scene('simultaneous', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('trig'); d.who('slope');

  // Helper: tiny coffee cup and muffin icons (no emoji dependency!)
  function drawCup(parent, x, y) {
    const g = G(parent); tr(g, x, y);
    E('rect', { x: -13, y: -12, width: 26, height: 24, rx: 4, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 2 }, g);
    E('path', { d: 'M13,-6 Q22,-6 22,0 Q22,6 13,6', fill: 'none', stroke: '#FEF3C7', 'stroke-width': 2.5 }, g);
    E('rect', { x: -16, y: -16, width: 32, height: 5, rx: 2, fill: '#FEF3C7' }, g);
    return g;
  }
  function drawMuffin(parent, x, y) {
    const g = G(parent); tr(g, x, y);
    E('polygon', { points: '-11,2 11,2 8,14 -8,14', fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 1.8 }, g);
    E('path', { d: 'M-14,2 Q-14,-14 0,-14 Q14,-14 14,2 Z', fill: '#F472B6', stroke: '#FDF2F8', 'stroke-width': 1.8 }, g);
    return g;
  }

  // 1. SHOWPIECE 1: School Cafe visual elimination
  const cafeG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, cafeG);
  T(cafeG, 0, -152, 'SCHOOL CAFÉ PUZZLE · THE ELIMINATION IDEA', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Order 1
  E('rect', { x: -322, y: -124, width: 644, height: 74, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, cafeG);
  T(cafeG, -296, -80, 'Order 1:', { size: 21, weight: 800, fill: YM9.sky });
  drawCup(cafeG, -172, -88); drawCup(cafeG, -124, -88);
  T(cafeG, -76, -80, '+', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  drawMuffin(cafeG, -34, -88);
  T(cafeG, 210, -80, '=   £7', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Order 2
  E('rect', { x: -322, y: -34, width: 644, height: 74, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.rose, 'stroke-width': 2.5 }, cafeG);
  T(cafeG, -296, 10, 'Order 2:', { size: 21, weight: 800, fill: YM9.rose });
  drawCup(cafeG, -172, 2); drawCup(cafeG, -124, 2);
  T(cafeG, -76, 10, '+', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  drawMuffin(cafeG, -34, 2); drawMuffin(cafeG, 8, 2); drawMuffin(cafeG, 50, 2);
  T(cafeG, 210, 10, '=  £13', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated strike cancelling matching 2 coffees!
  const cupCancel1 = strike(cafeG, -196, -88, -98, YM9.bad);
  const cupCancel2 = strike(cafeG, -196, 2, -98, YM9.bad);
  // Deduction panel
  const cafeAns = G(cafeG);
  E('rect', { x: -322, y: 60, width: 644, height: 112, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: YM9.good, 'stroke-width': 3 }, cafeAns);
  T(cafeAns, 0, 100, 'Difference:  2 extra muffins = £13 − £7 = £6', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cafeAns, 0, 144, '1 muffin = £3     ⇒     2 coffees = £4  →  1 coffee = £2 ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });

  // 2. Simultaneous equations definition
  const cDef = ym9Card(d.fg,
    '**SIMULTANEOUS EQUATIONS:**\n•  Two equations linking **two unknowns** (usually **x** and **y**).\n•  The **solution** is the ONE pair **(x, y)** making **BOTH** equations true at the same time.\n•  Two reliable algebraic methods: **Elimination** and **Substitution**!',
    { w: 700, size: 25, stroke: YM9.sky, tab: 'DEFINITION', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 3. SSS / DSA sign rule comparison
  const cmpSign = ym9Compare(d.fg,
    { title: 'SSS · SAME SIGNS SUBTRACT', col: YM9.gold,
      body: 'Matched terms share a sign:\n**+3y** and **+3y**\nor  **−2y** and **−2y**\n→ **SUBTRACT** equations!' },
    { title: 'DSA · DIFFERENT SIGNS ADD', col: YM9.good,
      body: 'Matched terms have opposite signs:\n**+3y** and **−3y**\n(+3y + (−3y) = 0!)\n→ **ADD** equations!' },
    { w: 720 });

  // 4. SHOWPIECE 2: 3-column Elimination Machine (3x + 2y = 16 & 2x - y = 6)
  const elimG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, elimG);
  T(elimG, 0, -152, 'ELIMINATION:  (1) 3x + 2y = 16   &   (2) 2x − y = 6', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left panel: Scale (2) x 2
  const eBox1 = G(elimG);
  E('rect', { x: -332, y: -116, width: 306, height: 242, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 3 }, eBox1);
  T(eBox1, -179, -82, '1. MATCH y-COEFFICIENTS', { size: 19, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(eBox1, -179, -40, '(1)  3x + 2y = 16', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(eBox1, -179, -2, '(2)  2x −  y =  6', { size: 24, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(eBox1, -179, 44, 'Multiply ALL 3 parts of (2) × 2:', { size: 18, weight: 700, anchor: 'middle', fill: YM9.gold, font: FB });
  T(eBox1, -179, 88, '(3)  4x − 2y = 12', { size: 25, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Arrow
  const eArr = arrow(elimG, -18, 5, 22, 5, { color: YM9.good, width: 5 });
  // Right panel: DSA -> ADD
  const eBox2 = G(elimG);
  E('rect', { x: 28, y: -116, width: 304, height: 242, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: YM9.good, 'stroke-width': 3 }, eBox2);
  T(eBox2, 180, -82, '2. DIFFERENT SIGNS → ADD!', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(eBox2, 180, -40, '   3x + 2y = 16', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(eBox2, 180, -4, '+  4x − 2y = 12', { size: 24, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('line', { x1: 58, y1: 14, x2: 302, y2: 14, stroke: '#FFFFFF', 'stroke-width': 2.5 }, eBox2);
  T(eBox2, 180, 56, '7x = 28', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eBox2, 180, 102, 'x = 4 ✓', { size: 32, weight: 800, anchor: 'middle', fill: YM9.good });
  T(elimG, 0, 162, 'Watch: scaling MUST multiply the right-hand constant (6 × 2 = 12) too!', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. Find y & Check in unused equation (2)
  const cElimB = ym9Card(d.fg,
    '**STEP 3 · FIND y & CHECK IN THE OTHER EQUATION:**\n•  Substitute **x = 4** into (1):  **3(4) + 2y = 16**\n•  **12 + 2y = 16**  →  **2y = 4**  →  **y = 2**\n•  Check in unused (2):  **2(4) − 2 = 8 − 2 = 6 ✓**\nFull solution:  **x = 4,  y = 2**!',
    { w: 710, size: 25, stroke: YM9.good, icon: 'tick', tab: 'FIND BOTH!', tabCol: '#0F766E', boldFill: '#56D69B' });

  // 6. Scaling BOTH equations: 3x + 4y = 22 & 2x + 3y = 16
  const sc2St = ym9Steps(d.fg, 'SCALE BOTH:  3x + 4y = 22  &  2x + 3y = 16', [
    ['1. SCALE (1)', '× 2  →  **6x + 8y = 44**'],
    ['2. SCALE (2)', '× 3  →  **6x + 9y = 48**'],
    ['3. SSS → −', 'Same signs (+6x):  (2) − (1) gives **y = 4**'],
    ['4. SUB & CHK', 'In (2): 2x + 12 = 16 → **x = 2**  (Check (1): **22 ✓**)'],
  ], { w: 730, stroke: YM9.rose });

  // 7. Method 2: Substitution (y = 3x - 5 into 2x + 3y = 18)
  const subG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, subG);
  T(subG, 0, -152, 'METHOD 2 · SUBSTITUTION (ONE LETTER ALREADY ISOLATED)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -120, width: 270, height: 64, rx: 12, fill: 'rgba(139,92,246,0.24)', stroke: YM9.violet, 'stroke-width': 3 }, subG);
  T(subG, -187, -79, 'y = 3x − 5', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 22, y: -120, width: 300, height: 64, rx: 12, fill: 'rgba(56,189,248,0.20)', stroke: YM9.sky, 'stroke-width': 3 }, subG);
  T(subG, 172, -79, '2x + 3y = 18', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const subArr = arrow(subG, -46, -88, 16, -88, { color: YM9.gold, width: 5 });
  const subSteps = G(subG);
  T(subSteps, 0, -14, 'Replace y in brackets:   2x + 3(3x − 5) = 18', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(subSteps, 0, 36, '2x + 9x − 15 = 18   →   11x = 33   →   x = 3', { size: 27, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(subSteps, 0, 88, 'y = 3(3) − 5 = 4     ⇒     x = 3,  y = 4 ✓', { size: 30, weight: 800, anchor: 'middle', fill: YM9.good });
  T(subSteps, 0, 144, 'Check:  2(3) + 3(4) = 6 + 12 = 18 ✓', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 8. Minus-bracket safeguard: y = 2x - 1 into 5x - y = 13
  const negSubSt = ym9Steps(d.fg, 'WATCH MINUS BRACKETS:  y = 2x − 1,  5x − y = 13', [
    ['1. BRACKETS', '5x **− (2x − 1)** = 13   (wrap the whole expression!)'],
    ['2. FLIP SIGN', '5x − 2x **+ 1** = 13   →   3x + 1 = 13'],
    ['3. SOLVE x', '3x = 12   →   **x = 4**'],
    ['4. FIND y', 'y = 2(4) − 1 = **7**   |   Check: 20 − 7 = **13 ✓**'],
  ], { w: 730, stroke: YM9.good });

  /* shots */
  d.shot(0, { set: 'room', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('whatis') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('sssdsa') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('elim1') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('elim1b') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('scale2') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('subst') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('negsub') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(cafeG, at('cafe') + 0.06, end('cafe') + 0.15, 765, 390);
  d.pop(cDef, at('whatis') + 0.06, end('whatis') + 0.15, 765, 385);
  d.pop(cmpSign, at('sssdsa') + 0.06, end('sssdsa') + 0.15, 770, 385);
  d.pop(elimG, at('elim1') + 0.06, end('elim1') + 0.15, 765, 390);
  d.pop(cElimB, at('elim1b') + 0.06, end('elim1b') + 0.15, 765, 385);
  d.pop(sc2St, at('scale2') + 0.06, end('scale2') + 0.15, 765, 390);
  d.pop(subG, at('subst') + 0.06, end('subst') + 0.15, 765, 390);
  d.pop(negSubSt, at('negsub') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    cupCancel1.set(P(t, mid('cafe', 0.42), 0.35, easeOut));
    cupCancel2.set(P(t, mid('cafe', 0.42), 0.35, easeOut));
    op(cafeAns, P(t, mid('cafe', 0.55), 0.35, linear));
    eArr.set(P(t, mid('elim1', 0.48), 0.35, easeOut));
    op(eBox2, P(t, mid('elim1', 0.52), 0.35, linear));
    sc2St.step(1 + 3 * P(t, at('scale2') + 0.15, Math.max(1.5, end('scale2') - at('scale2') - 0.6), linear));
    subArr.set(P(t, mid('subst', 0.30), 0.35, easeOut));
    op(subSteps, P(t, mid('subst', 0.36), 0.35, linear));
    negSubSt.step(1 + 3 * P(t, at('negsub') + 0.15, Math.max(1.5, end('negsub') - at('negsub') - 0.6), linear));
  };
});
