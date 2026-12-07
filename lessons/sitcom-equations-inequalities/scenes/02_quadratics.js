/* Scene 2: Both roots of simple quadratics.
   SHOWPIECE 1: Forked ±√ branching tree for (x - 3)^2 = 25 ->
   3 root-count cases for x^2 = k (36, 0, -9) ->
   Isolating squared bracket 2(x + 3)^2 - 7 = 43 ->
   Zero-Product Property (x - 4)(x + 7) = 0 ->
   NEVER divide by x on x^2 = 5x + LOST x = 0! stamp ->
   RHS MUST be 0 warning on (x - 2)(x + 1) = 6 ->
   Rearrange & factorise x^2 - 2x = 24 ->
   SHOWPIECE 2: Animated thrown-ball parabola hitting height h twice! */
scene('quadratics', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Forked ±√ tree for (x - 3)^2 = 25
  const treeG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, treeG);
  T(treeG, 0, -152, 'QUADRATIC EQUATION (x²) → UP TO TWO SOLUTIONS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -165, y: -124, width: 330, height: 60, rx: 14, fill: 'rgba(139,92,246,0.28)', stroke: YM9.violet, 'stroke-width': 3 }, treeG);
  T(treeG, 0, -84, '(x − 3)²  =  25', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const brL = arrow(treeG, -45, -62, -165, 6, { color: YM9.good, width: 5 });
  const brR = arrow(treeG, 45, -62, 165, 6, { color: YM9.rose, width: 5 });
  T(treeG, -148, -26, '+√25', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(treeG, 148, -26, '−√25', { size: 22, weight: 800, anchor: 'middle', fill: YM9.rose });
  const boxL = G(treeG), boxR = G(treeG);
  E('rect', { x: -315, y: 12, width: 280, height: 112, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: YM9.good, 'stroke-width': 3 }, boxL);
  T(boxL, -175, 56, 'x − 3 = +5', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(boxL, -175, 100, 'x = 8  ✓', { size: 32, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: 35, y: 12, width: 280, height: 112, rx: 14, fill: 'rgba(240,106,138,0.18)', stroke: YM9.rose, 'stroke-width': 3 }, boxR);
  T(boxR, 175, 56, 'x − 3 = −5', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(boxR, 175, 100, 'x = −2  ✓', { size: 32, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(treeG, 0, 162, 'Check:  (8 − 3)² = 5² = 25   AND   (−2 − 3)² = (−5)² = 25!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Direct square root: 3 outcomes for x^2 = k
  const dirG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, dirG);
  T(dirG, 0, -146, 'TYPE 1 · ISOLATE THE SQUARE FIRST, THEN ±√', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const kCols = [
    { x: -222, col: YM9.good, eq: 'x² = 36', ans: 'x = ±6', sub: '2 solutions\n(+6 and −6)' },
    { x: 0, col: YM9.gold, eq: 'x² = 0', ans: 'x = 0', sub: '1 repeated\nsolution' },
    { x: 222, col: YM9.bad, eq: 'x² = −9', ans: 'NO REAL', sub: 'No real square\nis negative!' },
  ];
  const kGs = kCols.map(c => {
    const g = G(dirG);
    E('rect', { x: c.x - 102, y: -102, width: 204, height: 220, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: c.col, 'stroke-width': 3 }, g);
    T(g, c.x, -54, c.eq, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, c.x, 8, c.ans, { size: 30, weight: 800, anchor: 'middle', fill: c.col });
    T(g, c.x, 58, c.sub, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 26 });
    return g;
  });
  T(dirG, 0, 152, 'ALWAYS write ± whenever taking a square root to solve!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Worked Example: 2(x + 3)^2 - 7 = 43
  const shSt = ym9Steps(d.fg, 'ISOLATE SQUARE:  2(x + 3)² − 7 = 43', [
    ['1. ADD 7', '2(x + 3)²  =  **50**'],
    ['2. ÷ BY 2', '(x + 3)²  =  **25**   (square isolated!)'],
    ['3. ±√ BOTH', 'x + 3 = **+5**   OR   x + 3 = **−5**'],
    ['4. SOLVE', '**x = 2**  or  **x = −8**   (check −8: 2(25)−7 = 43 ✓)'],
  ], { w: 730, stroke: YM9.violet });

  // 4. Zero-Product Property: (x - 4)(x + 7) = 0
  const zppG = G(d.fg);
  E('rect', { x: -355, y: -188, width: 710, height: 376, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, zppG);
  T(zppG, 0, -142, 'TYPE 2 · ZERO-PRODUCT PROPERTY:  A × B = 0', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(zppG, 0, -94, 'If two numbers multiply to 0, at least ONE must be 0!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(zppG, 0, -34, '(x − 4)(x + 7)  =  0', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -315, y: 12, width: 280, height: 108, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: YM9.good, 'stroke-width': 3 }, zppG);
  T(zppG, -175, 56, 'x − 4 = 0', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(zppG, -175, 98, 'x = +4', { size: 32, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: 35, y: 12, width: 280, height: 108, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 3 }, zppG);
  T(zppG, 175, 56, 'x + 7 = 0', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(zppG, 175, 98, 'x = −7', { size: 32, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(zppG, 0, 158, 'Roots have OPPOSITE signs to the numbers inside the brackets!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. NEVER divide by x comparison + stamp
  const cmpDiv = ym9Compare(d.fg,
    { title: '✗ NEVER DIVIDE BY x', col: YM9.bad,
      body: 'x² = 5x\nDivide both sides by x:\n**x = 5 only**\nSilently deletes **x = 0**!' },
    { title: '✓ REARRANGE & FACTORISE', col: YM9.good,
      body: 'x² − 5x = 0\n**x(x − 5) = 0**\n**x = 0**  OR  **x = 5**\nBOTH roots saved!' },
    { w: 720 });
  const lostStamp = ym9Stamp(d.fg, 'LOST x = 0!', '#EF4444');

  // 6. RHS MUST be 0 warning
  const cZero = ym9Card(d.fg,
    '**TYPE 3 · RIGHT-HAND SIDE MUST BE ZERO!**\nFor **(x − 2)(x + 1) = 6**:\n✗  You CANNOT write **x − 2 = 6** or **x + 1 = 6**!\nWhy?  **2 × 3 = 6** — neither factor has to be **6**!\nAlways rearrange so one side equals **0** BEFORE factorising.',
    { w: 710, size: 24, stroke: YM9.bad, tab: 'ZERO ONLY!', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // 7. Worked Example: x^2 - 2x = 24
  const facSt = ym9Steps(d.fg, 'REARRANGE TO = 0:  x² − 2x = 24', [
    ['1. MAKE = 0', 'Subtract 24:  **x² − 2x − 24 = 0**'],
    ['2. FACTORISE', '−6 × 4 = −24, −6 + 4 = −2  →  **(x − 6)(x + 4) = 0**'],
    ['3. SPLIT', 'x − 6 = 0  OR  x + 4 = 0  →  **x = 6** or **x = −4**'],
    ['4. CHECK −4', '(−4)² − 2(−4) = 16 + 8 = **24 ✓**'],
  ], { w: 730, stroke: YM9.good });

  // 8. SHOWPIECE 2: Animated thrown-ball parabola hitting height h twice!
  const ballG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, ballG);
  T(ballG, 0, -152, 'REAL WORLD · WHY A QUADRATIC HAS TWO ROOTS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -275, y1: 112, x2: 285, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, ballG);
  E('line', { x1: -255, y1: 128, x2: -255, y2: -108, stroke: '#94A3B8', 'stroke-width': 3 }, ballG);
  T(ballG, 294, 118, 't', { size: 22, weight: 800, fill: '#CBD5E1' });
  T(ballG, -278, -96, 'h', { size: 22, weight: 800, fill: '#CBD5E1' });
  // Parabola path: x from -240 to 240, vertex at (0, -96), ends at y = 112: y(u) = -96 + 208 * u^2, u in [-1, 1]
  const pts = [];
  for (let i = 0; i <= 32; i++) {
    const u = -1 + 2 * i / 32;
    pts.push([u * 235, -96 + 208 * u * u]);
  }
  E('path', { d: openPath(pts), fill: 'none', stroke: YM9.sky, 'stroke-width': 5, 'stroke-linecap': 'round' }, ballG);
  // Horizontal height line h at y = -18 (where 208*u^2 = 78 => u = ±0.612 => x = ±144)
  E('line', { x1: -255, y1: -18, x2: 265, y2: -18, stroke: YM9.gold, 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, ballG);
  T(ballG, -272, -12, 'h', { size: 22, weight: 800, anchor: 'end', fill: YM9.gold });
  const rDot1 = G(ballG); tr(rDot1, -144, -18);
  E('circle', { r: 12, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 3 }, rDot1);
  T(rDot1, -8, -26, 'Root 1 (UP)', { size: 20, weight: 800, anchor: 'end', fill: YM9.good });
  const rDot2 = G(ballG); tr(rDot2, 144, -18);
  E('circle', { r: 12, fill: YM9.rose, stroke: '#FFFFFF', 'stroke-width': 3 }, rDot2);
  T(rDot2, 8, -26, 'Root 2 (DOWN)', { size: 20, weight: 800, anchor: 'start', fill: YM9.rose });
  // Animated soccer/thrown ball travelling along parabola
  const projBall = E('circle', { r: 14, fill: ball('#FFE45C', '#D97706'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, ballG);
  T(ballG, 0, 158, 'A thrown ball reaches height h TWICE — always check BOTH roots!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('direct') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('shifted') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('zpp') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('nodivx') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('makezero') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'deadpan' } } })
    .shot(at('factor24') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('ball') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } });

  d.shake(mid('nodivx', 0.35), 7);

  d.pop(treeG, at('tworoots') + 0.06, end('tworoots') + 0.15, 765, 390);
  d.pop(dirG, at('direct') + 0.06, end('direct') + 0.15, 765, 390);
  d.pop(shSt, at('shifted') + 0.06, end('shifted') + 0.15, 765, 390);
  d.pop(zppG, at('zpp') + 0.06, end('zpp') + 0.15, 765, 390);
  d.pop(cmpDiv, at('nodivx') + 0.06, end('nodivx') + 0.15, 765, 385);
  d.pop(cZero, at('makezero') + 0.06, end('makezero') + 0.15, 770, 385);
  d.pop(facSt, at('factor24') + 0.06, end('factor24') + 0.15, 765, 390);
  d.pop(ballG, at('ball') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    brL.set(P(t, mid('tworoots', 0.32), 0.35, easeOut));
    brR.set(P(t, mid('tworoots', 0.44), 0.35, easeOut));
    op(boxL, P(t, mid('tworoots', 0.48), 0.3, linear));
    op(boxR, P(t, mid('tworoots', 0.62), 0.3, linear));
    kGs.forEach((g, i) => op(g, P(t, mid('direct', 0.25 + i * 0.22), 0.28, linear)));
    shSt.step(1 + 3 * P(t, at('shifted') + 0.15, Math.max(1.5, end('shifted') - at('shifted') - 0.6), linear));
    const stOn = t >= mid('nodivx', 0.35) && t < end('nodivx') + 0.15;
    op(lostStamp, stOn ? 1 : 0);
    if (stOn) { tr(lostStamp, 585, 510, 0.60); lostStamp.set(P(t, mid('nodivx', 0.35), 0.35, linear)); }
    facSt.step(1 + 3 * P(t, at('factor24') + 0.15, Math.max(1.5, end('factor24') - at('factor24') - 0.6), linear));
    // Ball parabola travel
    const bp = P(t, at('ball') + 0.25, Math.max(2.2, end('ball') - at('ball') - 0.4), ease);
    const u = lerp(-0.92, 0.92, bp);
    attr(projBall, 'cx', u * 235);
    attr(projBall, 'cy', -96 + 208 * u * u);
    op(rDot1, P(t, mid('ball', 0.30), 0.28, linear));
    op(rDot2, P(t, mid('ball', 0.62), 0.28, linear));
  };
});
