/* Scene 2: Finding y = mx + c & parallel lines.
   SHOWPIECE 1: Animated gradient triangle for (1,1) to (4,7) -> step back to (0,-1) -> y = 2x - 1 ->
   y = mx + c & Rise before you Run formula -> 4-tile Slope-Sign Compass (incl. x = 5 undefined) ->
   Axis-Scale Trap vs Term-Order Trap -> Worked negative-slope two-point steps (-2,11) & (4,-7) ->
   SHOWPIECE 2: Parallel lines y = 2x - 1 || y = 2x + 3 + implicit 2y = 6x + 5 alert ->
   Worked parallel example 3x + 2y = 10 through (4, 1). */
scene('equation', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  function mkGrid(parent, o) {
    const g = G(parent);
    const sx = x => o.ox + (x - o.xmin) * o.ux;
    const sy = y => o.oy + (o.ymax - y) * o.uy;
    for (let x = Math.ceil(o.xmin); x <= Math.floor(o.xmax); x++) {
      E('line', { x1: sx(x), y1: sy(o.ymax), x2: sx(x), y2: sy(o.ymin), stroke: 'rgba(148,163,184,0.18)', 'stroke-width': 1.2 }, g);
    }
    for (let y = Math.ceil(o.ymin); y <= Math.floor(o.ymax); y += (o.ystep || 1)) {
      E('line', { x1: sx(o.xmin), y1: sy(y), x2: sx(o.xmax), y2: sy(y), stroke: 'rgba(148,163,184,0.18)', 'stroke-width': 1.2 }, g);
    }
    E('line', { x1: sx(o.xmin) - 6, y1: sy(0), x2: sx(o.xmax) + 10, y2: sy(0), stroke: '#E2E8F0', 'stroke-width': 2.5 }, g);
    E('line', { x1: sx(0), y1: sy(o.ymin) + 6, x2: sx(0), y2: sy(o.ymax) - 10, stroke: '#E2E8F0', 'stroke-width': 2.5 }, g);
    T(g, sx(o.xmax) + 16, sy(0) + 6, 'x', { size: 18, weight: 800, fill: '#E2E8F0' });
    T(g, sx(0), sy(o.ymax) - 14, 'y', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    (o.xticks || []).forEach(v => T(g, sx(v), sy(0) + 19, String(v), { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB }));
    (o.yticks || []).forEach(v => T(g, sx(0) - 9, sy(v) + 5, String(v), { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB }));
    return { g, sx, sy };
  }

  // 1. SHOWPIECE 1: Gradient triangle for (1,1) and (4,7) + step back to (0,-1)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'DISCOVERY:   THROUGH (1, 1) AND (4, 7)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gr1 = mkGrid(discG, { ox: -312, oy: -108, xmin: -1, xmax: 5, ymin: -2, ymax: 8, ux: 52, uy: 27, ystep: 2, xticks: [1, 4], yticks: [-1, 3, 7] });
  const triFill = E('polygon', { points: `${gr1.sx(1)},${gr1.sy(1)} ${gr1.sx(4)},${gr1.sy(1)} ${gr1.sx(4)},${gr1.sy(7)}`, fill: 'rgba(56,189,248,0.22)' }, gr1.g);
  const runL = E('line', { x1: gr1.sx(1), y1: gr1.sy(1), x2: gr1.sx(4), y2: gr1.sy(1), stroke: YM9.good, 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, gr1.g);
  const runT = T(gr1.g, gr1.sx(2.5), gr1.sy(1) + 22, 'run = 3', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  const riseL = E('line', { x1: gr1.sx(4), y1: gr1.sy(1), x2: gr1.sx(4), y2: gr1.sy(7), stroke: YM9.bad, 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, gr1.g);
  const riseT = T(gr1.g, gr1.sx(4) + 10, gr1.sy(4) + 5, 'rise = 6', { size: 18, weight: 800, fill: YM9.bad });
  const mainL = E('line', { x1: gr1.sx(-0.5), y1: gr1.sy(-2), x2: gr1.sx(4.5), y2: gr1.sy(8), stroke: YM9.sky, 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, gr1.g);
  E('circle', { cx: gr1.sx(1), cy: gr1.sy(1), r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, gr1.g);
  E('circle', { cx: gr1.sx(4), cy: gr1.sy(7), r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, gr1.g);
  T(gr1.g, gr1.sx(1) - 10, gr1.sy(1) - 12, '(1, 1)', { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gr1.g, gr1.sx(4) - 10, gr1.sy(7) - 10, '(4, 7)', { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const backDot = G(gr1.g);
  E('circle', { cx: gr1.sx(0), cy: gr1.sy(-1), r: 8, fill: YM9.bad, stroke: '#FFFFFF', 'stroke-width': 2 }, backDot);
  T(backDot, gr1.sx(0) + 18, gr1.sy(-1) + 14, '(0, −1)', { size: 18, weight: 800, fill: '#FCA5A5' });
  const backArr = arrow(gr1.g, gr1.sx(1) - 4, gr1.sy(1) + 4, gr1.sx(0) + 6, gr1.sy(-1) - 6, { color: YM9.gold, width: 3.5, bend: -16 });
  // Right working box
  E('rect', { x: 76, y: -112, width: 256, height: 274, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, 204, -76, 'Gradient  m', { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(discG, 204, -40, 'm = rise / run', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(discG, 204, -4, '= 6 / 3 = 2', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 98, y1: 18, x2: 310, y2: 18, stroke: '#475569', 'stroke-width': 2 }, discG);
  const eqRes = G(discG);
  T(eqRes, 204, 52, 'Step 1 left from (1, 1):', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(eqRes, 204, 86, 'c = −1  at (0, −1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(eqRes, 204, 134, 'y = 2x − 1 ✓', { size: 30, weight: 800, anchor: 'middle', fill: YM9.good });

  // 2. y = mx + c anatomy & Rise before you Run
  const formG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, formG);
  T(formG, 0, -148, 'GRADIENT–INTERCEPT FORM', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(formG, -88, -74, 'y  =', { size: 54, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(formG, -46, -74, 'm', { size: 58, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(formG, 18, -74, 'x  +', { size: 54, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(formG, 82, -74, 'c', { size: 58, weight: 800, anchor: 'middle', fill: YM9.good });
  T(formG, -150, -26, 'm = gradient (slope)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(formG, 150, -26, 'c = y-intercept (0, c)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: -315, y: 8, width: 630, height: 96, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 3 }, formG);
  T(formG, 0, 44, 'RISE BEFORE YOU RUN — Y TO THE SKY!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(formG, 0, 84, 'm  =  ( y₂ − y₁ )  /  ( x₂ − x₁ )', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(formG, 0, 148, 'Keep both points in the SAME order top and bottom!', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. 4-tile Slope-Sign Compass
  const signG = G(d.fg);
  E('rect', { x: -355, y: -198, width: 710, height: 396, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, signG);
  T(signG, 0, -156, 'READ EVERY LINE LEFT TO RIGHT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tiles = [
    { x: -168, y: -56, col: YM9.good, t: 'UPHILL:  m > 0', sub: 'y climbs as x grows', l: [-80, 26, 80, -34] },
    { x: 168, y: -56, col: YM9.rose, t: 'DOWNHILL:  m < 0', sub: 'y drops as x grows', l: [-80, -34, 80, 26] },
    { x: -168, y: 100, col: YM9.sky, t: 'FLAT:  m = 0', sub: 'Horizontal  y = c', l: [-85, -4, 85, -4] },
    { x: 168, y: 100, col: YM9.bad, t: 'VERTICAL:  UNDEFINED', sub: 'x = 5:  (4−1)/(5−5) = 3/0!', l: [0, -40, 0, 24] },
  ];
  const tileGs = tiles.map(tl => {
    const g = G(signG); tr(g, tl.x, tl.y);
    E('rect', { x: -154, y: -70, width: 308, height: 140, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: tl.col, 'stroke-width': 3 }, g);
    T(g, 0, -42, tl.t, { size: 21, weight: 800, anchor: 'middle', fill: tl.col });
    E('line', { x1: tl.l[0], y1: tl.l[1] + 6, x2: tl.l[2], y2: tl.l[3] + 6, stroke: tl.col, 'stroke-width': 5.5, 'stroke-linecap': 'round' }, g);
    T(g, 0, 56, tl.sub, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  // 4. Axis-Scale Trap vs Term-Order Trap
  const cmpScales = ym9Compare(d.fg,
    { title: 'AXIS SCALE TRAP', col: YM9.bad,
      body: '2 vertical sq × 10 m = **20 m**\n1 horiz. sq × 2 s = **2 s**\nGradient = **20 / 2 = 10 m/s**\nNEVER blindly say m = 2!' },
    { title: 'TERM ORDER TRAP', col: YM9.good,
      body: 'Equation:  **y = 5 − 3x**\nRewrite:  **y = −3x + 5**\nGradient **m = −3** (on x!)\ny-intercept **c = 5**' },
    { w: 720 });

  // 5. Two-point worked steps (-2, 11) and (4, -7)
  const twoSt = ym9Steps(d.fg, 'THROUGH (−2, 11) AND (4, −7)', [
    ['1. SLOPE', 'm = (−7 − 11)/(4 − (−2)) = −18/6 = **−3**'],
    ['2. FIND c', 'Sub (4, −7): −7 = −12 + c → **c = 5**'],
    ['3. CHECK', 'Sub (−2, 11): −3(−2) + 5 = **11 ✓**'],
    ['4. LINE', '**y = −3x + 5**'],
  ], { w: 720, stroke: YM9.good });

  // 6. SHOWPIECE 2: Parallel lines y = 2x - 1 || y = 2x + 3 + implicit trap
  const parG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, parG);
  T(parG, 0, -158, 'PARALLEL LINES SHARE THE EXACT SAME  m !', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const grP = mkGrid(parG, { ox: -315, oy: -108, xmin: -2, xmax: 4, ymin: -2, ymax: 8, ux: 48, uy: 27, ystep: 2, xticks: [-2, 2, 4], yticks: [-1, 3, 7] });
  const pL1 = E('line', { x1: grP.sx(-0.5), y1: grP.sy(-2), x2: grP.sx(4), y2: grP.sy(7), stroke: YM9.sky, 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, grP.g);
  const pL2 = E('line', { x1: grP.sx(-2), y1: grP.sy(-1), x2: grP.sx(2.5), y2: grP.sy(8), stroke: YM9.gold, 'stroke-width': 4.5, 'stroke-dasharray': '9 5' }, grP.g);
  T(grP.g, grP.sx(2.4), grP.sy(2.4), 'y = 2x − 1', { size: 19, weight: 800, fill: YM9.sky });
  T(grP.g, grP.sx(0.25), grP.sy(6.9), 'y = 2x + 3', { size: 19, weight: 800, fill: '#FFE45C' });
  // Right info + implicit trap
  E('rect', { x: 46, y: -108, width: 286, height: 112, rx: 14, fill: 'rgba(86,214,155,0.15)', stroke: YM9.good, 'stroke-width': 2.5 }, parG);
  T(parG, 189, -72, 'PARALLEL RULE:', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(parG, 189, -38, 'm₁  =  m₂  =  2', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(parG, 189, -8, 'Same slope, different c!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const impBox = G(parG);
  E('rect', { x: 46, y: 24, width: 286, height: 138, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, impBox);
  T(impBox, 189, 58, 'ISOLATE SINGLE y FIRST!', { size: 19, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(impBox, 189, 92, '2y = 6x + 5', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(impBox, 189, 124, 'y = 3x + 2.5  ⇒  m = 3!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(impBox, 189, 150, '(NOT 6!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 7. Worked parallel example: parallel to 3x + 2y = 10 through (4, 1)
  const parSt = ym9Steps(d.fg, 'PARALLEL TO  3x + 2y = 10  THROUGH (4, 1)', [
    ['1. ISOLATE', '2y = −3x + 10 → y = **−3/2 x** + 5'],
    ['2. SAME m', 'Parallel lines match: **m = −3/2**'],
    ['3. FIND c', 'Sub (4, 1): 1 = −6 + c → **c = 7**'],
    ['4. LINE', '**y = −3/2 x + 7**  (or y = −1.5x + 7)'],
  ], { w: 720, stroke: YM9.gold });

  /* shots */
  d.shot(0, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('signs') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('scales') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'shock' } } })
    .shot(at('twopts') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('parallel') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('parex') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(formG, at('formula') + 0.06, end('formula') + 0.15, 765, 390);
  d.pop(signG, at('signs') + 0.06, end('signs') + 0.15, 765, 390);
  d.pop(cmpScales, at('scales') + 0.06, end('scales') + 0.15, 770, 390);
  d.pop(twoSt, at('twopts') + 0.06, end('twopts') + 0.15, 765, 390);
  d.pop(parG, at('parallel') + 0.06, end('parallel') + 0.15, 765, 390);
  d.pop(parSt, at('parex') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    const pRun = P(t, mid('disc', 0.15), 0.25, linear);
    const pRise = P(t, mid('disc', 0.30), 0.25, linear);
    op(runL, pRun); op(runT, pRun);
    op(riseL, pRise); op(riseT, pRise); op(triFill, pRise);
    mainL.setAttribute('stroke-dashoffset', (1 - P(t, mid('disc', 0.42), 0.4, easeOut)).toFixed(4));
    const pBack = P(t, mid('disc', 0.62), 0.35, easeOut);
    backArr.set(pBack); op(backDot, pBack); op(eqRes, pBack);

    tileGs.forEach((tg, i) => op(tg, P(t, mid('signs', 0.08 + i * 0.18), 0.24, linear)));
    twoSt.step(1 + 3 * P(t, at('twopts') + 0.2, Math.max(1.5, end('twopts') - at('twopts') - 0.6), linear));

    pL1.setAttribute('stroke-dashoffset', (1 - P(t, mid('parallel', 0.12), 0.4, easeOut)).toFixed(4));
    op(pL2, P(t, mid('parallel', 0.28), 0.3, linear));
    op(impBox, P(t, mid('parallel', 0.56), 0.3, linear));

    parSt.step(1 + 3 * P(t, at('parex') + 0.2, Math.max(1.5, end('parex') - at('parex') - 0.6), linear));
  };
});
