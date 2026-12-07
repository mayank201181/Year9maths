/* Scene 5: Combined regions R & integer points.
   Linear programming budget & weight overlap ->
   SHOWPIECE 1 (trireg + checkr): Triangular region R bounded by solid x >= 1, dashed y < 4, solid y >= x,
   testing (2, 3) inside vs (2, 4) excluded on dashed line ->
   Reverse-engineering a shaded region (ym9Steps) ->
   SHOWPIECE 2 (integers + intlist): Animated lattice grid for x >= 1, y <= 3, y > x,
   excluding (1, 1) on dashed edge and counting (1, 2), (1, 3), (2, 3) = 3 integer points! */
scene('regions', S => {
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
      E('line', { x1: sx(x), y1: sy(o.ymax), x2: sx(x), y2: sy(o.ymin), stroke: 'rgba(148,163,184,0.20)', 'stroke-width': 1.2 }, g);
    }
    for (let y = Math.ceil(o.ymin); y <= Math.floor(o.ymax); y++) {
      E('line', { x1: sx(o.xmin), y1: sy(y), x2: sx(o.xmax), y2: sy(y), stroke: 'rgba(148,163,184,0.20)', 'stroke-width': 1.2 }, g);
    }
    E('line', { x1: sx(o.xmin) - 6, y1: sy(0), x2: sx(o.xmax) + 10, y2: sy(0), stroke: '#E2E8F0', 'stroke-width': 2.6 }, g);
    E('line', { x1: sx(0), y1: sy(o.ymin) + 6, x2: sx(0), y2: sy(o.ymax) - 10, stroke: '#E2E8F0', 'stroke-width': 2.6 }, g);
    T(g, sx(o.xmax) + 16, sy(0) + 6, 'x', { size: 18, weight: 800, fill: '#E2E8F0' });
    T(g, sx(0), sy(o.ymax) - 14, 'y', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    (o.xticks || []).forEach(v => T(g, sx(v), sy(0) + 20, String(v), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB }));
    (o.yticks || []).forEach(v => T(g, sx(0) - 9, sy(v) + 5, String(v), { size: 16, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB }));
    return { g, sx, sy };
  }

  // 1. Simultaneous inequalities & linear programming overlap
  const simG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, simG);
  T(simG, 0, -146, 'SIMULTANEOUS INEQUALITIES  =  THE OVERLAP  R', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -290, y: -88, width: 320, height: 170, rx: 22, fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 3.5 }, simG);
  T(simG, -182, -40, 'Budget ≤ $500', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(simG, -182, -6, 'Constraint 1', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -30, y: -88, width: 320, height: 170, rx: 22, fill: 'rgba(86,214,155,0.22)', stroke: YM9.good, 'stroke-width': 3.5 }, simG);
  T(simG, 182, -40, 'Weight ≤ 20 kg', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(simG, 182, -6, 'Constraint 2', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const ovG = G(simG);
  E('rect', { x: -30, y: -88, width: 60, height: 170, rx: 10, fill: 'rgba(245,183,49,0.45)', stroke: YM9.gold, 'stroke-width': 3 }, ovG);
  T(ovG, 0, 14, 'R', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(simG, 0, 128, 'Feasible Region R: where EVERY inequality holds true at once!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2 & 3. SHOWPIECE 1: Triangular region R (stays across trireg + checkr!)
  const triG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, triG);
  T(triG, 0, -158, 'COMBINED REGION  R:   x ≥ 1,   y < 4,   y ≥ x', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const grT = mkGrid(triG, { ox: -312, oy: -108, xmin: 0, xmax: 5, ymin: 0, ymax: 5, ux: 56, uy: 50, xticks: [1, 2, 4], yticks: [1, 3, 4] });
  const triPoly = E('polygon', { points: `${grT.sx(1)},${grT.sy(1)} ${grT.sx(1)},${grT.sy(4)} ${grT.sx(4)},${grT.sy(4)}`, fill: 'rgba(56,189,248,0.34)' }, grT.g);
  const bX1 = E('line', { x1: grT.sx(1), y1: grT.sy(0), x2: grT.sx(1), y2: grT.sy(5), stroke: YM9.sky, 'stroke-width': 4.5 }, grT.g);
  const bY4 = E('line', { x1: grT.sx(0), y1: grT.sy(4), x2: grT.sx(5), y2: grT.sy(4), stroke: YM9.bad, 'stroke-width': 4.5, 'stroke-dasharray': '11 7' }, grT.g);
  const bYX = E('line', { x1: grT.sx(0), y1: grT.sy(0), x2: grT.sx(5), y2: grT.sy(5), stroke: YM9.good, 'stroke-width': 4.5 }, grT.g);
  const rLbl = T(grT.g, grT.sx(1.42), grT.sy(3.25), 'R', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(grT.g, grT.sx(1) + 8, grT.sy(4.65), 'x = 1', { size: 17, weight: 800, fill: YM9.sky });
  T(grT.g, grT.sx(4.55), grT.sy(4) - 10, 'y = 4', { size: 17, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(grT.g, grT.sx(4.3), grT.sy(3.35), 'y = x', { size: 17, weight: 800, fill: YM9.good });
  // Check points revealed on checkr
  const pt23 = G(grT.g), pt24 = G(grT.g);
  E('circle', { cx: grT.sx(2), cy: grT.sy(3), r: 8.5, fill: YM9.good, stroke: '#0F172A', 'stroke-width': 2.5 }, pt23);
  T(pt23, grT.sx(2) + 12, grT.sy(3) + 2, '(2, 3) ✓', { size: 18, weight: 800, fill: YM9.good });
  E('circle', { cx: grT.sx(2), cy: grT.sy(4), r: 9, fill: YM9.bad, stroke: '#FFFFFF', 'stroke-width': 2.5 }, pt24);
  T(pt24, grT.sx(2) + 10, grT.sy(4) - 12, '(2, 4) ✗', { size: 18, weight: 800, fill: YM9.bad });
  // Right legend + check card
  E('rect', { x: 26, y: -112, width: 306, height: 132, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.sky, 'stroke-width': 2.5 }, triG);
  T(triG, 46, -78, '───  x ≥ 1  (solid, right)', { size: 20, weight: 800, fill: YM9.sky });
  T(triG, 46, -42, '- - -  y < 4  (dashed, below)', { size: 20, weight: 800, fill: YM9.bad });
  T(triG, 46, -6, '───  y ≥ x  (solid, above)', { size: 20, weight: 800, fill: YM9.good });
  const chkCard = G(triG);
  E('rect', { x: 26, y: 36, width: 306, height: 128, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, chkCard);
  T(chkCard, 179, 68, '(2, 3): 2≥1 ✓  3<4 ✓  3≥2 ✓', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(chkCard, 179, 106, '(2, 4): NOT in R! ✗', { size: 21, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(chkCard, 179, 138, 'y = 4 is DASHED (strict <)!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Reverse-engineering a shaded region (ym9Steps)
  const revSt = ym9Steps(d.fg, 'DESCRIBING A DRAWN SHADED REGION R', [
    ['1. LINES', 'Find each boundary (**y = mx + c**, **x = k**, **y = k**)'],
    ['2. STYLE', '**Solid** → **≤ or ≥**   ·   **Dashed** → **< or >**'],
    ['3. TEST', 'Plug one interior point of **R** to lock in the sign ✓'],
  ], { w: 720, stroke: YM9.gold });

  // 5 & 6. SHOWPIECE 2: Integer lattice point counter (stays across integers + intlist!)
  const intG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, intG);
  T(intG, 0, -158, 'INTEGER POINTS:   x ≥ 1,   y ≤ 3,   y > x', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const grL = mkGrid(intG, { ox: -310, oy: -104, xmin: 0, xmax: 4, ymin: 0, ymax: 4, ux: 68, uy: 60, xticks: [1, 2, 3], yticks: [1, 2, 3] });
  E('polygon', { points: `${grL.sx(1)},${grL.sy(1)} ${grL.sx(1)},${grL.sy(3)} ${grL.sx(3)},${grL.sy(3)}`, fill: 'rgba(86,214,155,0.22)' }, grL.g);
  E('line', { x1: grL.sx(1), y1: grL.sy(0), x2: grL.sx(1), y2: grL.sy(4), stroke: YM9.sky, 'stroke-width': 4.2 }, grL.g);
  E('line', { x1: grL.sx(0), y1: grL.sy(3), x2: grL.sx(4), y2: grL.sy(3), stroke: YM9.sky, 'stroke-width': 4.2 }, grL.g);
  E('line', { x1: grL.sx(0), y1: grL.sy(0), x2: grL.sx(4), y2: grL.sy(4), stroke: YM9.bad, 'stroke-width': 4.2, 'stroke-dasharray': '10 7' }, grL.g);
  T(grL.g, grL.sx(3.55), grL.sy(3) - 10, 'y = 3', { size: 17, weight: 800, fill: YM9.sky });
  T(grL.g, grL.sx(3.35), grL.sy(2.4), 'y = x', { size: 17, weight: 800, fill: YM9.bad });
  // Lattice dots: (1,1) excluded; (1,2), (1,3), (2,3) included!
  const ex11 = G(grL.g);
  E('circle', { cx: grL.sx(1), cy: grL.sy(1), r: 10, fill: 'rgba(239,68,68,0.3)', stroke: YM9.bad, 'stroke-width': 3 }, ex11);
  T(ex11, grL.sx(1) + 12, grL.sy(1) + 16, '(1,1) ✗', { size: 17, weight: 800, fill: YM9.bad });
  const inPts = [
    [1, 2, 12, 5, 'start'],
    [1, 3, -12, -10, 'end'],
    [2, 3, 0, -14, 'middle'],
  ].map(([px, py, dx, dy, anc]) => {
    const g = G(grL.g);
    E('circle', { cx: grL.sx(px), cy: grL.sy(py), r: 10, fill: YM9.good, stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, grL.sx(px) + dx, grL.sy(py) + dy, `(${px},${py})`, { size: 18, weight: 800, anchor: anc, fill: '#FFE45C' });
    return g;
  });
  // Right checklist box
  E('rect', { x: 26, y: -108, width: 306, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.5 }, intG);
  T(intG, 179, -72, 'TEST EACH INTEGER x:', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rowX1 = G(intG), rowX2 = G(intG), rowTot = G(intG);
  T(rowX1, 179, -30, 'x = 1:   1 < y ≤ 3', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(rowX1, 179, 0, '(1, 2), (1, 3)   [skip (1,1)!]', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rowX2, 179, 44, 'x = 2:   2 < y ≤ 3', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(rowX2, 179, 74, '(2, 3)   [x = 3 has none!]', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: 52, y1: 98, x2: 306, y2: 98, stroke: '#475569', 'stroke-width': 2 }, rowTot);
  T(rowTot, 179, 140, 'TOTAL = 3 POINTS ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });

  /* shots */
  d.shot(0, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('trireg') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('checkr') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('reverse') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('integers') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('intlist') - 0.05, { set: 'room', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'smug' } } });

  d.pop(simG, at('simul') + 0.06, end('simul') + 0.15, 765, 390);
  d.pop(triG, at('trireg') + 0.06, end('checkr') + 0.15, 765, 390);
  d.pop(revSt, at('reverse') + 0.06, end('reverse') + 0.15, 770, 390);
  d.pop(intG, at('integers') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(ovG, P(t, mid('simul', 0.35), 0.35, linear));

    op(bX1, P(t, mid('trireg', 0.14), 0.25, linear));
    op(bY4, P(t, mid('trireg', 0.38), 0.25, linear));
    op(bYX, P(t, mid('trireg', 0.62), 0.25, linear));
    const pTri = P(t, mid('trireg', 0.78), 0.3, linear);
    op(triPoly, pTri); op(rLbl, pTri);

    op(chkCard, P(t, mid('checkr', 0.10), 0.28, linear));
    op(pt23, P(t, mid('checkr', 0.16), 0.25, linear));
    op(pt24, P(t, mid('checkr', 0.58), 0.25, linear));

    revSt.step(1 + 2 * P(t, at('reverse') + 0.2, Math.max(1.2, end('reverse') - at('reverse') - 0.6), linear));

    op(ex11, P(t, mid('intlist', 0.12), 0.24, linear));
    op(rowX1, P(t, mid('intlist', 0.14), 0.24, linear));
    op(inPts[0], P(t, mid('intlist', 0.26), 0.22, linear));
    op(inPts[1], P(t, mid('intlist', 0.36), 0.22, linear));
    op(rowX2, P(t, mid('intlist', 0.56), 0.24, linear));
    op(inPts[2], P(t, mid('intlist', 0.62), 0.22, linear));
    op(rowTot, P(t, mid('intlist', 0.78), 0.28, linear));
  };
});
