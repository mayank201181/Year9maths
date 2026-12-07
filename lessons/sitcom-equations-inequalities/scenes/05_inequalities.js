/* Scene 5: Inequalities & the flip rule.
   SHOWPIECE 1: Animated reflecting number line (2 < 5 flipping across 0 to -2 > -5) ->
   Open ○ vs Closed ● circle comparison ("Extra ink = extra ink!") ->
   SHOWPIECE 2: Live number line for -2 < x <= 3 with integer badges -1, 0, 1, 2, 3 ->
   3-row solving rules & NEVER swap for = banner ->
   Worked example 11 - 4x <= 27 (flip AND no-flip methods + x = 0 test) ->
   Double inequality -7 < 2n - 3 <= 5 across all 3 parts ->
   Real-world engineering lift safety limit 80n + 150 <= 1200 (max 13 passengers). */
scene('inequalities', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('trig'); d.who('slope');

  // 1 & 2. SHOWPIECE 1: Reflecting Number Line (2 < 5  -->  -2 > -5), holds across intro + mirror!
  const mirG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.bad, 'stroke-width': 4 }, mirG);
  T(mirG, 0, -152, 'WHY MULTIPLYING BY −1 FLIPS THE INEQUALITY SIGN', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Number line from -6 to 6: px = n * 48
  const nx = n => n * 48;
  E('line', { x1: -315, y1: 12, x2: 315, y2: 12, stroke: '#CBD5E1', 'stroke-width': 4 }, mirG);
  E('polygon', { points: '-318,12 -304,5 -304,19', fill: '#CBD5E1' }, mirG);
  E('polygon', { points: '318,12 304,5 304,19', fill: '#CBD5E1' }, mirG);
  // Mirror line at 0
  E('line', { x1: 0, y1: -88, x2: 0, y2: 72, stroke: YM9.gold, 'stroke-width': 3, 'stroke-dasharray': '7 5' }, mirG);
  T(mirG, 0, -96, 'MIRROR AT 0', { size: 17, weight: 800, anchor: 'middle', fill: YM9.gold });
  for (let n = -6; n <= 6; n++) {
    E('line', { x1: nx(n), y1: 4, x2: nx(n), y2: 20, stroke: '#94A3B8', 'stroke-width': 2.5 }, mirG);
    T(mirG, nx(n), 44, String(n).replace('-', '−'), { size: 18, weight: 700, anchor: 'middle', fill: n === 0 ? YM9.gold : '#CBD5E1' });
  }
  // Moving dots for 2 -> -2 and 5 -> -5
  const dot2 = G(mirG);
  E('circle', { r: 14, fill: YM9.sky, stroke: '#FFFFFF', 'stroke-width': 3 }, dot2);
  const dot2T = T(dot2, 0, -22, '2', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  const dot5 = G(mirG);
  E('circle', { r: 14, fill: YM9.rose, stroke: '#FFFFFF', 'stroke-width': 3 }, dot5);
  const dot5T = T(dot5, 0, -22, '5', { size: 22, weight: 800, anchor: 'middle', fill: YM9.rose });
  // Comparison statement at bottom that flips dynamically!
  const stmtG = G(mirG); tr(stmtG, 0, 118);
  E('rect', { x: -230, y: -34, width: 460, height: 68, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: YM9.good, 'stroke-width': 3 }, stmtG);
  const stLeft = T(stmtG, -90, 12, '2', { size: 36, weight: 800, anchor: 'middle', fill: YM9.sky });
  const stSign = G(stmtG); tr(stSign, 0, 0);
  const stSym = T(stSign, 0, 12, '<', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stRight = T(stmtG, 90, 12, '5', { size: 36, weight: 800, anchor: 'middle', fill: YM9.rose });

  // 3. Open ○ vs Closed ● circle comparison
  const circG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, circG);
  T(circG, 0, -152, 'NUMBER-LINE NOTATION · EXTRA INK = EXTRA INK!', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Left box: Open circle
  E('rect', { x: -325, y: -116, width: 308, height: 228, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: YM9.bad, 'stroke-width': 3 }, circG);
  E('circle', { cx: -171, cy: -54, r: 22, fill: '#0F172A', stroke: YM9.bad, 'stroke-width': 5 }, circG);
  T(circG, -171, 6, 'OPEN (HOLLOW) ○', { size: 23, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(circG, -171, 44, 'Strict:   <   or   >', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(circG, -171, 82, 'Boundary NOT included!', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Right box: Closed circle
  E('rect', { x: 17, y: -116, width: 308, height: 228, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: YM9.good, 'stroke-width': 3 }, circG);
  E('circle', { cx: 171, cy: -54, r: 22, fill: YM9.good, stroke: YM9.good, 'stroke-width': 5 }, circG);
  T(circG, 171, 6, 'CLOSED (FILLED) ●', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(circG, 171, 44, 'Inclusive:   ≤   or   ≥', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(circG, 171, 82, 'Boundary IS included!', { size: 20, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(circG, 0, 158, '≤ and ≥ have an extra line (more ink) → filled circle ●!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. SHOWPIECE 2: Double inequality number line -2 < x <= 3
  const dlG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, dlG);
  T(dlG, 0, -152, 'DOUBLE INEQUALITY:   −2  <  x  ≤  3', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Number line -4..5: 9 units * 66px = 594px -> px(n) = -297 + (n + 4) * 66
  const dx = n => -297 + (n + 4) * 66;
  E('line', { x1: -322, y1: 18, x2: 322, y2: 18, stroke: '#CBD5E1', 'stroke-width': 4 }, dlG);
  for (let n = -4; n <= 5; n++) {
    E('line', { x1: dx(n), y1: 10, x2: dx(n), y2: 26, stroke: '#94A3B8', 'stroke-width': 2.5 }, dlG);
    T(dlG, dx(n), 52, String(n).replace('-', '−'), { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  }
  // Highlighted bar from -2 to 3 at y = -36
  const barSeg = E('line', { x1: dx(-2) + 12, y1: -36, x2: dx(3), y2: -36, stroke: YM9.sky, 'stroke-width': 7, pathLength: 1, 'stroke-dasharray': '1 1' }, dlG);
  const openC = G(dlG); tr(openC, dx(-2), -36);
  E('circle', { r: 12, fill: '#0F172A', stroke: YM9.bad, 'stroke-width': 4.5 }, openC);
  T(openC, 0, -28, 'open ○ (not −2)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.bad });
  const closedC = G(dlG); tr(closedC, dx(3), -36);
  E('circle', { r: 12, fill: YM9.good, stroke: YM9.good, 'stroke-width': 4.5 }, closedC);
  T(closedC, 0, -28, 'closed ● (includes 3)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  // 5 integer badges: -1, 0, 1, 2, 3
  T(dlG, 0, 102, 'INTEGER (WHOLE-NUMBER) SOLUTIONS:', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const ints = [-1, 0, 1, 2, 3];
  const intChips = ints.map((val, i) => {
    const c = chip(dlG, String(val).replace('-', '−'), { size: 26, w: 72, h: 46, fill: 'rgba(34,197,94,0.25)', stroke: YM9.good, sw: 3, color: '#FFFFFF' });
    tr(c, -180 + i * 90, 144);
    return c;
  });

  // 5. Three Solving Rules + NEVER swap for =
  const ruleG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, ruleG);
  T(ruleG, 0, -152, 'SOLVING INEQUALITIES · THE ONE GOLDEN SIGN RULE', { size: 22, weight: 800, anchor: 'middle', fill: YM9.gold });
  const rRows = [
    { y: -88, col: YM9.good, tag: '+ or − ANY', txt: 'Sign stays UNCHANGED' },
    { y: -8, col: YM9.sky, tag: '× or ÷ POSITIVE', txt: 'Sign stays UNCHANGED' },
    { y: 72, col: YM9.bad, tag: '× or ÷ NEGATIVE', txt: 'FLIP THE MOUTH!   (< ↔ >,   ≤ ↔ ≥)' },
  ];
  const rGs = rRows.map(r => {
    const g = G(ruleG);
    E('rect', { x: -322, y: r.y - 34, width: 644, height: 68, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: r.col, 'stroke-width': 3 }, g);
    T(g, -296, r.y + 8, r.tag, { size: 21, weight: 800, fill: r.col });
    T(g, -76, r.y + 8, r.txt, { size: 22, weight: 800, fill: '#FFFFFF', font: FB });
    return g;
  });
  E('rect', { x: -322, y: 124, width: 644, height: 50, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: YM9.bad, 'stroke-width': 2.5 }, ruleG);
  T(ruleG, 0, 157, '✗ NEVER swap < or ≥ for = — keep the sign on EVERY line!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Worked Example: 11 - 4x <= 27
  const negSt = ym9Steps(d.fg, 'SOLVE NEGATIVE x:  11 − 4x ≤ 27', [
    ['1. SUB 11', '−4x  ≤  **16**   (subtracting keeps ≤ unchanged)'],
    ['2. ÷(−4)', 'Divide by −4 AND **FLIP**:   **x ≥ −4**'],
    ['NO-FLIP ALT', 'Add 4x first: 11 ≤ 27 + 4x → −16 ≤ 4x → **−4 ≤ x**'],
    ['3. TEST x=0', '11 − 4(0) = **11 ≤ 27 ✓**   (direction verified!)'],
  ], { w: 730, stroke: YM9.bad });

  // 7. Double Inequality: -7 < 2n - 3 <= 5
  const dblSt = ym9Steps(d.fg, 'DOUBLE INEQUALITY:  −7 < 2n − 3 ≤ 5', [
    ['1. +3 ALL 3', '−7 + 3  <  2n  ≤  5 + 3   →   **−4 < 2n ≤ 8**'],
    ['2. ÷2 ALL 3', 'Divide by +2 (no flip!):   **−2 < n ≤ 4**'],
    ['3. BOUNDS', '−2 excluded (open ○)  ·  4 included (closed ●)'],
    ['4. INTEGERS', '**−1,  0,  1,  2,  3,  4**'],
  ], { w: 730, stroke: YM9.sky });

  // 8. Real-world Engineering Lift Safety Limit: 80n + 150 <= 1200
  const liftG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, liftG);
  T(liftG, 0, -152, 'REAL WORLD · ENGINEERING LIFT SAFETY LIMIT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -318, y: -118, width: 636, height: 68, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 3 }, liftG);
  T(liftG, 0, -75, '80n  +  150  ≤  1200   (kg limit)', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(liftG, 0, -10, '80n  ≤  1050    ⇒    n  ≤  13.125', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -318, y: 26, width: 300, height: 108, rx: 14, fill: 'rgba(34,197,94,0.20)', stroke: YM9.good, 'stroke-width': 3 }, liftG);
  T(liftG, -168, 66, 'n = 13 passengers', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(liftG, -168, 106, '80(13)+150 = 1190 ≤ 1200 ✓', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 18, y: 26, width: 300, height: 108, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 3 }, liftG);
  T(liftG, 168, 66, 'n = 14 passengers', { size: 23, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(liftG, 168, 106, '80(14)+150 = 1270 > 1200 ✗', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(liftG, 0, 168, 'Safe integer maximum = 13 passengers!', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('mirror') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('circles') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('doubleline') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('rules') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('negwork') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('doublework') - 0.05, { set: 'room', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('real') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(mirG, at('intro') + 0.06, end('mirror') + 0.15, 765, 390);
  d.pop(circG, at('circles') + 0.06, end('circles') + 0.15, 765, 390);
  d.pop(dlG, at('doubleline') + 0.06, end('doubleline') + 0.15, 765, 390);
  d.pop(ruleG, at('rules') + 0.06, end('rules') + 0.15, 765, 390);
  d.pop(negSt, at('negwork') + 0.06, end('negwork') + 0.15, 765, 390);
  d.pop(dblSt, at('doublework') + 0.06, end('doublework') + 0.15, 765, 390);
  d.pop(liftG, at('real') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    // Reflect 2 -> -2 and 5 -> -5 across 0 during mirror!
    const mp = P(t, mid('mirror', 0.12), 0.75, ease);
    const x2 = lerp(nx(2), nx(-2), mp), y2 = 12 - Math.sin(mp * Math.PI) * 56;
    const x5 = lerp(nx(5), nx(-5), mp), y5 = 12 - Math.sin(mp * Math.PI) * 86;
    tr(dot2, x2, y2);
    tr(dot5, x5, y5);
    setText(dot2T, mp > 0.5 ? '−2' : '2');
    setText(dot5T, mp > 0.5 ? '−5' : '5');
    setText(stLeft, mp > 0.5 ? '−2' : '2');
    setText(stRight, mp > 0.5 ? '−5' : '5');
    const sp = P(t, mid('mirror', 0.42), 0.35, ease);
    tr(stSign, 0, 0, 1, sp * 180);
    setText(stSym, sp > 0.5 ? '>' : '<');
    stSym.setAttribute('transform', sp > 0.5 ? 'rotate(180)' : '');
    // Double inequality bar & integers
    attr(barSeg, 'stroke-dashoffset', 1 - P(t, mid('doubleline', 0.15), 0.45, easeOut));
    op(openC, P(t, mid('doubleline', 0.10), 0.25, linear));
    op(closedC, P(t, mid('doubleline', 0.28), 0.25, linear));
    intChips.forEach((c, i) => op(c, P(t, mid('doubleline', 0.50 + i * 0.08), 0.22, linear)));
    // Rules
    rGs.forEach((g, i) => op(g, P(t, mid('rules', 0.08 + i * 0.24), 0.25, linear)));
    negSt.step(1 + 3 * P(t, at('negwork') + 0.15, Math.max(1.5, end('negwork') - at('negwork') - 0.6), linear));
    dblSt.step(1 + 3 * P(t, at('doublework') + 0.15, Math.max(1.5, end('doublework') - at('doublework') - 0.6), linear));
  };
});
