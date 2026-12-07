/* Scene 4: Equations & intersecting graphs.
   SHOWPIECE 1: Animated coordinate grid plotting y = 2x - 1 and y = 5 - x crossing at (2, 3) ->
   Three geometric cases (1 solution / parallel no solution / identical infinite solutions) ->
   Algebraic intersection of y = 3x - 4 and y = 11 - 2x -> (3, 5) ->
   Single-variable roots of f(x) = 0 on x-axis ->
   SHOWPIECE 2: Parabola y = x^2 - 3x - 4 sliced by horizontal line y = 6 at x = -2 and x = 5 ->
   Business break-even intersection C = 20 + 0.5n vs C = 5 + 1.25n at (20, 30). */
scene('graphs', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1 & 2. SHOWPIECE 1: Coordinate grid for y = 2x - 1 and y = 5 - x crossing at (2, 3)
  // Holds cleanly across cross + solve23!
  const gridG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -160, 'SIMULTANEOUS SOLUTION  =  INTERSECTION POINT (2, 3)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid coordinate mapping: x in [-1, 6] -> px = -305 + (x + 1) * 46; y in [-2, 6] -> py = 148 - (y + 2) * 34
  const gx = x => -305 + (x + 1) * 46;
  const gy = y => 148 - (y + 2) * 34;
  for (let i = -1; i <= 6; i++) E('line', { x1: gx(i), y1: gy(6), x2: gx(i), y2: gy(-2), stroke: '#23354D', 'stroke-width': 1.5 }, gridG);
  for (let j = -2; j <= 6; j++) E('line', { x1: gx(-1), y1: gy(j), x2: gx(6), y2: gy(j), stroke: '#23354D', 'stroke-width': 1.5 }, gridG);
  // Axes
  E('line', { x1: gx(-1), y1: gy(0), x2: gx(6) + 10, y2: gy(0), stroke: '#CBD5E1', 'stroke-width': 3 }, gridG);
  E('line', { x1: gx(0), y1: gy(-2) + 8, x2: gx(0), y2: gy(6) - 10, stroke: '#CBD5E1', 'stroke-width': 3 }, gridG);
  T(gridG, gx(6) + 18, gy(0) + 6, 'x', { size: 19, weight: 800, fill: '#CBD5E1' });
  T(gridG, gx(0) - 16, gy(6) - 6, 'y', { size: 19, weight: 800, fill: '#CBD5E1' });
  for (let i = 1; i <= 5; i++) T(gridG, gx(i), gy(0) + 20, String(i), { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  for (let j = 1; j <= 5; j++) T(gridG, gx(0) - 14, gy(j) + 5, String(j), { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8' });
  // Line 1: y = 2x - 1 from x = -0.5 (y = -2) to x = 3.5 (y = 6)
  const ln1 = E('line', { x1: gx(-0.5), y1: gy(-2), x2: gx(3.5), y2: gy(6), stroke: YM9.sky, 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gridG);
  // Line 2: y = 5 - x from x = -1 (y = 6) to x = 6 (y = -1)
  const ln2 = E('line', { x1: gx(-1), y1: gy(6), x2: gx(6), y2: gy(-1), stroke: YM9.rose, 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gridG);
  // Crossing highlight at (2, 3)
  const crossPt = G(gridG);
  E('line', { x1: gx(2), y1: gy(3), x2: gx(2), y2: gy(0), stroke: YM9.good, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, crossPt);
  E('line', { x1: gx(0), y1: gy(3), x2: gx(2), y2: gy(3), stroke: YM9.good, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, crossPt);
  E('circle', { cx: gx(2), cy: gy(3), r: 10, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 3 }, crossPt);
  T(crossPt, gx(2) + 18, gy(3) - 10, '(2, 3)', { size: 22, weight: 800, fill: YM9.good });
  // Right-side legend & algebra box
  E('rect', { x: 56, y: -122, width: 276, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2.5 }, gridG);
  T(gridG, 194, -88, 'Blue:   y = 2x − 1', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(gridG, 194, -56, 'Pink:   y = 5 − x', { size: 22, weight: 800, anchor: 'middle', fill: YM9.rose });
  E('line', { x1: 78, y1: -36, x2: 310, y2: -36, stroke: '#475569', 'stroke-width': 2 }, gridG);
  const algBox = G(gridG);
  T(algBox, 194, -4, 'Set y = y:', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(algBox, 194, 28, '2x − 1 = 5 − x', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(algBox, 194, 62, '3x = 6  ⇒  x = 2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(algBox, 194, 94, 'y = 2(2) − 1 = 3', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(algBox, 194, 134, '(2, 3)  — x FIRST, y SECOND!', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });

  // 3. Three Geometric Cases side-by-side
  const casesG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, casesG);
  T(casesG, 0, -152, 'THREE GEOMETRIC CASES FOR TWO STRAIGHT LINES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cSpec = [
    { x: -224, col: YM9.good, head: '1 SOLUTION', sub: 'Different gradients\ny = 2x + 1 & y = −x + 4', draw: g => {
      E('line', { x1: -66, y1: 42, x2: 66, y2: -46, stroke: YM9.sky, 'stroke-width': 4 }, g);
      E('line', { x1: -66, y1: -34, x2: 66, y2: 34, stroke: YM9.rose, 'stroke-width': 4 }, g);
      E('circle', { cx: -5, cy: 1, r: 7, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    } },
    { x: 0, col: YM9.bad, head: 'NO SOLUTION', sub: 'Parallel (same m)\ny = 2x + 1 & y = 2x − 3', draw: g => {
      E('line', { x1: -66, y1: 28, x2: 52, y2: -50, stroke: YM9.sky, 'stroke-width': 4 }, g);
      E('line', { x1: -52, y1: 50, x2: 66, y2: -28, stroke: YM9.bad, 'stroke-width': 4 }, g);
    } },
    { x: 224, col: YM9.gold, head: 'INFINITE', sub: 'Same line\ny = 2x + 1 & 2y = 4x + 2', draw: g => {
      E('line', { x1: -64, y1: 44, x2: 64, y2: -44, stroke: YM9.gold, 'stroke-width': 8, opacity: 0.45 }, g);
      E('line', { x1: -64, y1: 44, x2: 64, y2: -44, stroke: '#FFFFFF', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, g);
    } },
  ];
  const caseGs = cSpec.map(c => {
    const g = G(casesG); tr(g, c.x, 8);
    E('rect', { x: -102, y: -124, width: 204, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: c.col, 'stroke-width': 3 }, g);
    T(g, 0, -90, c.head, { size: 22, weight: 800, anchor: 'middle', fill: c.col });
    const mini = G(g); tr(mini, 0, -14);
    E('rect', { x: -78, y: -56, width: 156, height: 112, rx: 8, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, mini);
    c.draw(mini);
    T(g, 0, 80, c.sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });
    return g;
  });

  // 4. Worked Example: y = 3x - 4 and y = 11 - 2x -> (3, 5)
  const w35St = ym9Steps(d.fg, 'INTERSECTION:  y = 3x − 4  &  y = 11 − 2x', [
    ['1. EQUATE', 'Set y = y:   **3x − 4 = 11 − 2x**'],
    ['2. SOLVE x', 'Add 2x:  5x − 4 = 11  →  5x = 15  →  **x = 3**'],
    ['3. FIND y', 'y = 3(3) − 4 = **5**'],
    ['4. CHECK', 'Line 2: 11 − 2(3) = **5 ✓**   ⇒   Intersection **(3, 5)**'],
  ], { w: 730, stroke: YM9.good });

  // 5. Roots of f(x) = 0 on x-axis
  const rootG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, rootG);
  T(rootG, 0, -152, 'ROOTS OF f(x) = 0  =  WHERE THE CURVE CROSSES THE x-AXIS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes for y = x^2 - 2x - 3 (roots at x = -1 and x = 3, vertex at (1, -4))
  // Map x in [-2.5, 4.5] -> px = -60 + (x - 1) * 70; y in [-5, 5] -> py = 20 - y * 22
  const rx = x => -10 + (x - 1) * 72;
  const ry = y => 10 - y * 24;
  E('line', { x1: -310, y1: ry(0), x2: 310, y2: ry(0), stroke: '#CBD5E1', 'stroke-width': 3 }, rootG);
  E('line', { x1: rx(0), y1: -116, x2: rx(0), y2: 132, stroke: '#CBD5E1', 'stroke-width': 3 }, rootG);
  T(rootG, 318, ry(0) + 6, 'x', { size: 19, weight: 800, fill: '#CBD5E1' });
  T(rootG, rx(0) - 18, -104, 'y', { size: 19, weight: 800, fill: '#CBD5E1' });
  const rPts = [];
  for (let i = 0; i <= 36; i++) {
    const xv = -1.8 + 5.6 * i / 36;
    rPts.push([rx(xv), ry(xv * xv - 2 * xv - 3)]);
  }
  E('path', { d: openPath(rPts), fill: 'none', stroke: YM9.violet, 'stroke-width': 5 }, rootG);
  T(rootG, 185, -80, 'y = x² − 2x − 3', { size: 22, weight: 800, fill: YM9.violet });
  const xDot1 = G(rootG); tr(xDot1, rx(-1), ry(0));
  E('circle', { r: 11, fill: YM9.gold, stroke: '#FFFFFF', 'stroke-width': 3 }, xDot1);
  T(xDot1, -18, -18, 'x = −1', { size: 21, weight: 800, anchor: 'end', fill: YM9.gold });
  const xDot2 = G(rootG); tr(xDot2, rx(3), ry(0));
  E('circle', { r: 11, fill: YM9.gold, stroke: '#FFFFFF', 'stroke-width': 3 }, xDot2);
  T(xDot2, 18, -18, 'x = 3', { size: 21, weight: 800, anchor: 'start', fill: YM9.gold });
  T(rootG, 0, 162, 'f(x) is an expression in x; f(x) = 0 means y = 0 (the x-axis)!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. SHOWPIECE 2: y = x^2 - 3x - 4 sliced by horizontal line y = 6 -> x = -2 and x = 5
  const horG = G(d.fg);
  E('rect', { x: -355, y: -198, width: 710, height: 396, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, horG);
  T(horG, 0, -156, 'SOLVE  x² − 3x − 4 = 6  USING  y = 6', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Map x in [-3, 6] -> px = -120 + (x - 1.5) * 44; y in [-7, 9] -> py = 28 - y * 15
  const hx = x => -105 + (x - 1.5) * 44;
  const hy = y => 28 - y * 15;
  E('line', { x1: -322, y1: hy(0), x2: 115, y2: hy(0), stroke: '#94A3B8', 'stroke-width': 2.5 }, horG);
  E('line', { x1: hx(0), y1: -116, x2: hx(0), y2: 136, stroke: '#94A3B8', 'stroke-width': 2.5 }, horG);
  const hPts = [];
  for (let i = 0; i <= 40; i++) {
    const xv = -2.6 + 8.2 * i / 40;
    hPts.push([hx(xv), hy(xv * xv - 3 * xv - 4)]);
  }
  E('path', { d: openPath(hPts), fill: 'none', stroke: YM9.sky, 'stroke-width': 4.5 }, horG);
  // Horizontal line y = 6 drawing across
  const hLine = E('line', { x1: -320, y1: hy(6), x2: 115, y2: hy(6), stroke: YM9.gold, 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1' }, horG);
  T(horG, -314, hy(6) - 10, 'y = 6', { size: 20, weight: 800, fill: YM9.gold });
  const hDots = G(horG);
  E('line', { x1: hx(-2), y1: hy(6), x2: hx(-2), y2: hy(0), stroke: YM9.good, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hDots);
  E('line', { x1: hx(5), y1: hy(6), x2: hx(5), y2: hy(0), stroke: YM9.good, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hDots);
  E('circle', { cx: hx(-2), cy: hy(6), r: 9, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2.5 }, hDots);
  E('circle', { cx: hx(5), cy: hy(6), r: 9, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2.5 }, hDots);
  T(hDots, hx(-2), hy(0) + 24, 'x = −2', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(hDots, hx(5), hy(0) + 24, 'x = 5', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  // Algebraic sidebar
  E('rect', { x: 132, y: -116, width: 200, height: 250, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.5 }, horG);
  T(horG, 232, -80, 'Curve:', { size: 18, weight: 700, anchor: 'middle', fill: YM9.sky });
  T(horG, 232, -52, 'y = x² − 3x − 4', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(horG, 232, -16, 'Draw y = 6:', { size: 18, weight: 700, anchor: 'middle', fill: YM9.gold });
  T(horG, 232, 14, 'x² − 3x − 10 = 0', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(horG, 232, 46, '(x − 5)(x + 2) = 0', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(horG, 232, 92, 'x = 5  or  x = −2', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(horG, 0, 164, 'Read ONLY the x-coordinates where y = f(x) meets y = k!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 7. Real-world break-even graph: C = 20 + 0.5n vs C = 5 + 1.25n -> (20, 30)
  const beG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.teal, 'stroke-width': 4 }, beG);
  T(beG, 0, -152, 'REAL WORLD · BREAK-EVEN ANALYSIS IN BUSINESS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Map n in [0, 32] -> px = -290 + n * 10.5; C in [0, 45] -> py = 104 - C * 4.4
  const bx = n => -290 + n * 10.5;
  const by = c => 104 - c * 4.4;
  E('line', { x1: bx(0), y1: by(0), x2: bx(32), y2: by(0), stroke: '#CBD5E1', 'stroke-width': 3 }, beG);
  E('line', { x1: bx(0), y1: by(0), x2: bx(0), y2: by(46), stroke: '#CBD5E1', 'stroke-width': 3 }, beG);
  T(beG, bx(32) + 14, by(0) + 6, 'n', { size: 19, weight: 800, fill: '#CBD5E1' });
  T(beG, bx(0) - 20, by(45), 'C', { size: 19, weight: 800, fill: '#CBD5E1' });
  // Plan A: C = 20 + 0.5n (0,20) to (30,35)
  E('line', { x1: bx(0), y1: by(20), x2: bx(30), y2: by(35), stroke: YM9.sky, 'stroke-width': 4.5 }, beG);
  // Plan B: C = 5 + 1.25n (0,5) to (30,42.5)
  E('line', { x1: bx(0), y1: by(5), x2: bx(30), y2: by(42.5), stroke: YM9.rose, 'stroke-width': 4.5 }, beG);
  const beDot = G(beG);
  E('line', { x1: bx(20), y1: by(30), x2: bx(20), y2: by(0), stroke: YM9.good, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, beDot);
  E('line', { x1: bx(0), y1: by(30), x2: bx(20), y2: by(30), stroke: YM9.good, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, beDot);
  E('circle', { cx: bx(20), cy: by(30), r: 10, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 3 }, beDot);
  T(beDot, bx(20), by(0) + 24, 'n = 20', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(beDot, bx(0) - 10, by(30) + 6, '30', { size: 19, weight: 800, anchor: 'end', fill: YM9.good });
  // Legend panel on right
  E('rect', { x: 84, y: -112, width: 248, height: 234, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.teal, 'stroke-width': 2.5 }, beG);
  T(beG, 208, -76, 'Plan A:  C = 20 + 0.5n', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(beG, 208, -42, 'Plan B:  C = 5 + 1.25n', { size: 19, weight: 800, anchor: 'middle', fill: YM9.rose });
  E('line', { x1: 104, y1: -20, x2: 312, y2: -20, stroke: '#475569', 'stroke-width': 2 }, beG);
  T(beG, 208, 12, 'Break-even point:', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(beG, 208, 46, '(20, 30) ✓', { size: 28, weight: 800, anchor: 'middle', fill: YM9.good });
  T(beG, 208, 92, 'Plan A wins for n > 20!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(beG, 0, 164, '20 + 0.5(20) = 30   and   5 + 1.25(20) = 30!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('solve23') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('cases') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('work35') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('roots') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('horiz') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('breakeven') - 0.05, { set: 'room', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } });

  d.pop(gridG, at('cross') + 0.06, end('solve23') + 0.15, 765, 390);
  d.pop(casesG, at('cases') + 0.06, end('cases') + 0.15, 770, 390);
  d.pop(w35St, at('work35') + 0.06, end('work35') + 0.15, 765, 390);
  d.pop(rootG, at('roots') + 0.06, end('roots') + 0.15, 765, 390);
  d.pop(horG, at('horiz') + 0.06, end('horiz') + 0.15, 765, 390);
  d.pop(beG, at('breakeven') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    attr(ln1, 'stroke-dashoffset', 1 - P(t, mid('cross', 0.18), 0.5, easeOut));
    attr(ln2, 'stroke-dashoffset', 1 - P(t, mid('cross', 0.42), 0.5, easeOut));
    op(crossPt, P(t, mid('cross', 0.72), 0.35, linear));
    op(algBox, P(t, mid('solve23', 0.15), 0.35, linear));
    caseGs.forEach((g, i) => op(g, P(t, mid('cases', 0.08 + i * 0.28), 0.28, linear)));
    w35St.step(1 + 3 * P(t, at('work35') + 0.15, Math.max(1.5, end('work35') - at('work35') - 0.6), linear));
    op(xDot1, P(t, mid('roots', 0.48), 0.3, linear));
    op(xDot2, P(t, mid('roots', 0.60), 0.3, linear));
    attr(hLine, 'stroke-dashoffset', 1 - P(t, mid('horiz', 0.28), 0.45, easeOut));
    op(hDots, P(t, mid('horiz', 0.55), 0.3, linear));
    op(beDot, P(t, mid('breakeven', 0.40), 0.35, linear));
  };
});
