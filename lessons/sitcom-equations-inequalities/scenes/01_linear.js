/* Scene 1: Linear equations & fractions.
   SHOWPIECE 1: Animated balance beam + Way A vs Way B on (2x - 3)/4 + 1 = 5 ->
   5-Step Linear Equation Pipeline ->
   SHOWPIECE 2: Clearing two fractions (x + 2)/3 - (x - 1)/4 = 2 with LCM 12 & negative bracket ->
   Unknown on both sides 5(x - 2) - 2(x - 4) = x + 10 ->
   Cross-multiply (2x + 1)/3 = (x + 7)/2 ->
   Divide-first shortcut, identity, and no-solution triad. */
scene('linear', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Linear equation definition + balance beam for (2x - 3)/4 + 1 = 5
  const scaleG = G(d.fg);
  E('rect', { x: -355, y: -198, width: 710, height: 396, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, scaleG);
  T(scaleG, 0, -154, 'LINEAR EQUATION (x TO POWER 1) = BALANCE SCALE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Balance beam artwork
  const fulcrum = G(scaleG); tr(fulcrum, 0, -28);
  E('polygon', { points: '-26,56 26,56 0,0', fill: YM9.gold, stroke: '#0F172A', 'stroke-width': 3 }, fulcrum);
  const beam = G(fulcrum);
  E('line', { x1: -260, y1: 0, x2: 260, y2: 0, stroke: YM9.sky, 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
  E('rect', { x: -275, y: -74, width: 225, height: 64, rx: 12, fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 3 }, beam);
  T(beam, -162, -32, '(2x − 3)/4 + 1', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 85, y: -74, width: 150, height: 64, rx: 12, fill: 'rgba(86,214,155,0.22)', stroke: YM9.good, 'stroke-width': 3 }, beam);
  T(beam, 160, -32, '5', { size: 34, weight: 800, anchor: 'middle', fill: YM9.good });
  T(fulcrum, 0, -14, '=', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two branching route chips
  const rA = G(scaleG), rB = G(scaleG);
  E('rect', { x: -325, y: 66, width: 305, height: 96, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 3 }, rA);
  T(rA, -172, 102, 'WAY A: Subtract 1 first', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(rA, -172, 138, 'then multiply by 4', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: 20, y: 66, width: 305, height: 96, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 3 }, rB);
  T(rB, 172, 102, 'WAY B: ×4 EVERY term', { size: 22, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(rB, 172, 138, 'including the +1!', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. Way A vs Way B side-by-side comparison
  const cmpWays = ym9Compare(d.fg,
    { title: 'WAY A · SUBTRACT 1 FIRST', col: YM9.sky,
      body: '(2x − 3)/4 = 4\n2x − 3 = 16\n2x = 19\n**x = 9.5 ✓**' },
    { title: 'WAY B · ×4 TO ALL TERMS', col: YM9.good,
      body: '(2x − 3) **+ 4** = 20\n2x + 1 = 20\n2x = 19\n**x = 9.5 ✓** (1×4 = 4!)' },
    { w: 720 });

  // 3. 5-Step Linear Equation Pipeline
  const pipeSt = ym9Steps(d.fg, 'THE 5-STEP LINEAR EQUATION PIPELINE', [
    ['1. CLEAR', 'Multiply **EVERY** term by the **LCM** of denominators'],
    ['2. EXPAND', 'Expand brackets cleanly (watch **− × − = +**)'],
    ['3. MOVE x', 'Subtract the **smaller x-term** so x stays positive'],
    ['4. ISOLATE', 'Collect constants on the opposite side'],
    ['5. CHECK', 'Divide by x-coefficient, then **substitute back!**'],
  ], { w: 730, stroke: YM9.gold });

  // 4 & 5. SHOWPIECE 2: Clearing Two Fractions (x + 2)/3 - (x - 1)/4 = 2 (holds across twofrac + twofrac2!)
  const fracG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, fracG);
  T(fracG, 0, -158, 'CLEARING TWO FRACTIONS · LCM(3, 4) = 12', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  E('rect', { x: -322, y: -134, width: 644, height: 64, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2.5 }, fracG);
  T(fracG, 0, -92, '(x + 2)/3   −   (x − 1)/4   =   2', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Step 1 box
  const fStep1 = G(fracG);
  E('rect', { x: -322, y: -46, width: 644, height: 76, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 2.5 }, fStep1);
  T(fStep1, -296, -12, '×12 ALL:', { size: 21, weight: 800, fill: YM9.gold });
  T(fStep1, 35, 2, '4(x + 2)  −  3(x − 1)  =  24', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Step 2 box (revealed on twofrac2)
  const fStep2 = G(fracG);
  E('rect', { x: -322, y: 44, width: 644, height: 74, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 2.5 }, fStep2);
  T(fStep2, -296, 78, 'EXPAND:', { size: 21, weight: 800, fill: '#FCA5A5' });
  T(fStep2, 35, 88, '4x + 8  −  3x  +  3  =  24    (−3×−1 = +3!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Step 3 result & check
  const fStep3 = G(fracG);
  E('rect', { x: -322, y: 130, width: 644, height: 54, rx: 12, fill: 'rgba(34,197,94,0.20)', stroke: YM9.good, 'stroke-width': 2.5 }, fStep3);
  T(fStep3, 0, 165, 'x + 11 = 24  ⇒  x = 13     |     Check: 15/3 − 12/4 = 5 − 3 = 2 ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });

  // 6. Worked Example: 5(x - 2) - 2(x - 4) = x + 10
  const negSt = ym9Steps(d.fg, 'SOLVE:  5(x − 2) − 2(x − 4) = x + 10', [
    ['1. EXPAND', '5x − 10 − 2x **+ 8** = x + 10   (−2 × −4 = +8!)'],
    ['2. SIMPLIFY', '**3x − 2** = x + 10'],
    ['3. MOVE x', 'Subtract x:  **2x − 2 = 10**  →  2x = 12'],
    ['4. CHECK', '**x = 6**  |  LHS 5(4)−2(2) = **16**, RHS 6+10 = **16 ✓**'],
  ], { w: 730, stroke: YM9.sky });

  // 7. Cross-multiply: (2x + 1)/3 = (x + 7)/2
  const crossG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.teal, 'stroke-width': 4 }, crossG);
  T(crossG, 0, -146, 'FRACTIONS ON BOTH SIDES · LCM(3, 2) = 6', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crossG, -155, -80, '2x + 1', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -225, y1: -66, x2: -85, y2: -66, stroke: '#FFFFFF', 'stroke-width': 3.5 }, crossG);
  T(crossG, -155, -34, '3', { size: 30, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(crossG, 0, -56, '=', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crossG, 155, -80, 'x + 7', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: 95, y1: -66, x2: 215, y2: -66, stroke: '#FFFFFF', 'stroke-width': 3.5 }, crossG);
  T(crossG, 155, -34, '2', { size: 30, weight: 800, anchor: 'middle', fill: YM9.gold });
  const cArr1 = arrow(crossG, -110, -40, 105, -76, { color: YM9.sky, width: 3.5 });
  const cArr2 = arrow(crossG, 110, -40, -105, -76, { color: YM9.gold, width: 3.5 });
  T(crossG, 0, 26, '×6 (Cross-multiply):   2(2x + 1)  =  3(x + 7)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crossG, 0, 78, '4x + 2  =  3x + 21    ⇒    x = 19', { size: 30, weight: 800, anchor: 'middle', fill: YM9.good });
  T(crossG, 0, 134, 'Check:  39/3 = 13   and   26/2 = 13 ✓', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 8. Shortcut, Identity & No Solution
  const specG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, specG);
  T(specG, 0, -146, 'SMART SHORTCUTS & TWO SPECIAL CASES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const spRows = [
    { y: -74, col: YM9.good, tag: 'DIVIDE FIRST', txt: '5(x − 2) = 35  →  ÷5  →  x − 2 = 7  →  x = 9!' },
    { y: 24, col: YM9.sky, tag: 'IDENTITY', txt: '3(x + 2) = 3x + 6  →  6 = 6  (true for ALL x!)' },
    { y: 122, col: YM9.bad, tag: 'NO SOLUTION', txt: '3(x + 2) = 3x + 10  →  6 = 10  (impossible!)' },
  ];
  const spGs = spRows.map(r => {
    const g = G(specG);
    E('rect', { x: -322, y: r.y - 38, width: 644, height: 80, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: r.col, 'stroke-width': 3 }, g);
    T(g, -296, r.y + 7, r.tag, { size: 20, weight: 800, fill: r.col });
    T(g, -110, r.y + 7, r.txt, { size: 21, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('bothways') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('pipeline') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('twofrac') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'neutral' } } })
    .shot(at('twofrac2') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('negbrk') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('cross') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('special') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'smug' } } });

  d.pop(scaleG, at('scale') + 0.06, end('scale') + 0.15, 765, 390);
  d.pop(cmpWays, at('bothways') + 0.06, end('bothways') + 0.15, 765, 390);
  d.pop(pipeSt, at('pipeline') + 0.06, end('pipeline') + 0.15, 765, 395);
  d.pop(fracG, at('twofrac') + 0.06, end('twofrac2') + 0.15, 765, 390);
  d.pop(negSt, at('negbrk') + 0.06, end('negbrk') + 0.15, 765, 390);
  d.pop(crossG, at('cross') + 0.06, end('cross') + 0.15, 765, 390);
  d.pop(specG, at('special') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    const sway = S.reduce ? 0 : 2.5 * Math.sin(t * 2.2);
    tr(beam, 0, 0, 1, sway);
    op(rA, P(t, mid('scale', 0.45), 0.3, linear));
    op(rB, P(t, mid('scale', 0.65), 0.3, linear));
    pipeSt.step(1 + 4 * P(t, at('pipeline') + 0.15, Math.max(1.5, end('pipeline') - at('pipeline') - 0.6), linear));
    op(fStep1, P(t, mid('twofrac', 0.48), 0.3, linear));
    op(fStep2, P(t, mid('twofrac2', 0.15), 0.3, linear));
    op(fStep3, P(t, mid('twofrac2', 0.52), 0.3, linear));
    negSt.step(1 + 3 * P(t, at('negbrk') + 0.15, Math.max(1.5, end('negbrk') - at('negbrk') - 0.6), linear));
    cArr1.set(P(t, mid('cross', 0.25), 0.35, easeOut));
    cArr2.set(P(t, mid('cross', 0.35), 0.35, easeOut));
    spGs.forEach((g, i) => op(g, P(t, mid('special', 0.08 + i * 0.30), 0.28, linear)));
  };
});
