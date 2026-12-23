/* Scene 2: Interior & exterior polygon angles.
   SHOWPIECE 1: Convex pentagon exterior turns collapsing into a 360 deg pinwheel ->
   Interior + Exterior = 180 deg vs Reflex 252 deg -> SHOWPIECE 2: Pentagon triangulation (n-3 diagonals -> n-2 triangles) ->
   6-row Polygon Reference Table -> Irregular Hexagon Diagram (n = 6 -> 720 deg) ->
   Irregular Hexagon Worked Steps (110 deg) -> Exterior sum = 360 deg takeaway. */
scene('polygons', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  function regPts(cx, cy, r, n, startDeg) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (startDeg + i * 360 / n) * Math.PI / 180;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts;
  }
  function wedge(parent, cx, cy, r, a0, a1, fill, stroke) {
    const rad = a => a * Math.PI / 180;
    const x0 = cx + r * Math.cos(rad(a0)), y0 = cy + r * Math.sin(rad(a0));
    const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1));
    const sw = ((a1 - a0) % 360 + 360) % 360;
    return E('path', { d: `M${cx.toFixed(1)},${cy.toFixed(1)} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${sw > 180 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`, fill, stroke, 'stroke-width': 2.2 }, parent);
  }

  // 1. SHOWPIECE 1: Walk around convex pentagon -> 5 exterior 72 deg turns = 360 deg pinwheel
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'WALK AROUND ANY CONVEX POLYGON = 360°!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const p5 = regPts(-145, 16, 86, 5, -90);
  E('polygon', { points: p5.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 3.5 }, discG);
  const extCols = [YM9.sky, YM9.good, YM9.gold, YM9.rose, YM9.violet];
  const extTurns = p5.map((pt, i) => {
    const prev = p5[(i + 4) % 5], next = p5[(i + 1) % 5];
    // Direction of incoming edge prev -> pt
    const dx = pt[0] - prev[0], dy = pt[1] - prev[1], L = Math.hypot(dx, dy);
    const ux = dx / L, uy = dy / L;
    const ex = pt[0] + ux * 54, ey = pt[1] + uy * 54;
    const g = G(discG);
    E('line', { x1: pt[0], y1: pt[1], x2: ex, y2: ey, stroke: extCols[i], 'stroke-width': 2.6, 'stroke-dasharray': '6 4' }, g);
    const aIn = Math.atan2(uy, ux) * 180 / Math.PI;
    const aOut = Math.atan2(next[1] - pt[1], next[0] - pt[0]) * 180 / Math.PI;
    wedge(g, pt[0], pt[1], 28, aIn, aOut, 'rgba(245,183,49,0.28)', extCols[i]);
    return g;
  });
  // Right pinwheel: 5 wedges of 72 deg summing to 360 deg
  const pinG = G(discG);
  E('rect', { x: 42, y: -112, width: 290, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, pinG);
  T(pinG, 187, -76, 'ALL EXTERIOR TURNS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pinSlices = extCols.map((col, i) => wedge(pinG, 187, 16, 66, -90 + i * 72, -90 + (i + 1) * 72, col, '#0F172A'));
  E('circle', { cx: 187, cy: 16, r: 28, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 2.5 }, pinG);
  T(pinG, 187, 24, '360°', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pinG, 187, 120, '5 × 72° = 360° (1 full turn!)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(pinG, 187, 148, 'TRUE for EVERY convex n-gon!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Interior + Exterior = 180 vs Reflex
  const pairG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, pairG);
  T(pairG, 0, -152, 'AT EVERY VERTEX:  INTERIOR + EXTERIOR = 180°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Pentagon corner at (-135, 76), horizontal base to left (-295, 76), dashed extension right (15, 76), side going up-right at -72 deg from positive x -> wait: regular pentagon interior is 108 deg so side goes up-right at 180 - 108 = 72 deg above right? Wait: interior is on the LEFT (108 deg), so the side goes up-right at angle -72 deg (72 deg above right ray)!
  const vx = -135, vy = 76;
  E('line', { x1: -295, y1: vy, x2: vx, y2: vy, stroke: '#FFFFFF', 'stroke-width': 4 }, pairG);
  E('line', { x1: vx, y1: vy, x2: 18, y2: vy, stroke: YM9.good, 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, pairG);
  const sx = vx + 150 * Math.cos(-72 * Math.PI / 180), sy = vy + 150 * Math.sin(-72 * Math.PI / 180);
  E('line', { x1: vx, y1: vy, x2: sx, y2: sy, stroke: '#FFFFFF', 'stroke-width': 4 }, pairG);
  wedge(pairG, vx, vy, 58, 180, 288, 'rgba(56,189,248,0.34)', YM9.sky);
  wedge(pairG, vx, vy, 58, 288, 360, 'rgba(86,214,155,0.36)', YM9.good);
  // Reflex arc (underneath, red dashed)
  const refArc = E('path', { d: `M${vx - 44},${vy} A44,44 0 1 0 ${vx + 13.6},${vy - 41.8}`, fill: 'none', stroke: YM9.bad, 'stroke-width': 3, 'stroke-dasharray': '5 4' }, pairG);
  T(pairG, vx - 70, vy - 26, 'Interior', { size: 17, weight: 800, anchor: 'end', fill: YM9.sky });
  T(pairG, vx - 70, vy - 4, '108°', { size: 22, weight: 800, anchor: 'end', fill: YM9.sky });
  T(pairG, vx + 66, vy - 26, 'Exterior', { size: 17, weight: 800, fill: YM9.good });
  T(pairG, vx + 66, vy - 4, '72°', { size: 22, weight: 800, fill: YM9.good });
  T(pairG, vx - 12, vy + 66, 'Reflex 252° (NOT exterior!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Right summary card
  E('rect', { x: 56, y: -102, width: 274, height: 244, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.5 }, pairG);
  T(pairG, 193, -62, 'Straight Extended Side', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pairG, 193, -24, '108° + 72° = 180°  ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  E('line', { x1: 78, y1: 0, x2: 308, y2: 0, stroke: '#475569', 'stroke-width': 2 }, pairG);
  T(pairG, 193, 38, 'NEVER 360° − Interior!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(pairG, 193, 74, '360° − 108° = 252°', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(pairG, 193, 108, 'is the REFLEX angle!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. SHOWPIECE 2: Triangulation of a pentagon from 1 vertex -> (n-2) triangles
  const triG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, triG);
  T(triG, 0, -158, 'TRIANGULATION PROOF:  (n − 2) × 180°', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const t5 = regPts(-160, 22, 112, 5, -90); // 0=top, 1=right-up, 2=bot-right, 3=bot-left, 4=left-up
  const triFills = [
    { pts: [t5[0], t5[4], t5[3]], col: 'rgba(56,189,248,0.28)', tx: -206, ty: 24 },
    { pts: [t5[0], t5[3], t5[2]], col: 'rgba(167,139,250,0.30)', tx: -160, ty: 56 },
    { pts: [t5[0], t5[2], t5[1]], col: 'rgba(86,214,155,0.28)', tx: -114, ty: 24 },
  ];
  const triShades = triFills.map(tf => {
    const g = G(triG);
    E('polygon', { points: tf.pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: tf.col }, g);
    T(g, tf.tx, tf.ty, '180°', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });
  E('polygon', { points: t5.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3.5 }, triG);
  const diag1 = E('line', { x1: t5[0][0], y1: t5[0][1], x2: t5[3][0], y2: t5[3][1], stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, triG);
  const diag2 = E('line', { x1: t5[0][0], y1: t5[0][1], x2: t5[2][0], y2: t5[2][1], stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, triG);
  E('circle', { cx: t5[0][0], cy: t5[0][1], r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, triG);
  // Right formula box
  E('rect', { x: 12, y: -112, width: 320, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.violet, 'stroke-width': 2.5 }, triG);
  T(triG, 172, -74, 'From 1 vertex of an n-gon:', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(triG, 172, -36, 'Diagonals  =  n − 3', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(triG, 172, 2, 'Triangles  =  n − 2', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: 28, y: 24, width: 288, height: 64, rx: 12, fill: 'rgba(167,139,250,0.22)', stroke: YM9.violet, 'stroke-width': 2.5 }, triG);
  T(triG, 172, 65, 'Sum = (n − 2) × 180°', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(triG, 172, 128, 'Pentagon (n = 5):  3 × 180° = 540°', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });

  // 4. 6-row Polygon Reference Table
  const tblG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -162, 'POLYGON INTERIOR ANGLE SUMS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Table header
  E('rect', { x: -326, y: -136, width: 652, height: 38, rx: 8, fill: 'rgba(56,189,248,0.22)' }, tblG);
  T(tblG, -245, -110, 'Polygon', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(tblG, -95, -110, 'Sides (n)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(tblG, 55, -110, 'Triangles', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(tblG, 225, -110, 'Interior Sum', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  const rows = [
    ['Triangle', '3', '1', '180°'],
    ['Quadrilateral', '4', '2', '360°'],
    ['Pentagon', '5', '3', '540°'],
    ['Hexagon', '6', '4', '720°'],
    ['Octagon', '8', '6', '1080°'],
    ['Decagon', '10', '8', '1440°'],
  ];
  const rowGs = rows.map((r, i) => {
    const g = G(tblG), y = -74 + i * 44;
    E('rect', { x: -326, y: y - 22, width: 652, height: 38, rx: 8, fill: i % 2 ? 'rgba(30,41,59,0.9)' : 'rgba(30,41,59,0.55)' }, g);
    T(g, -245, y + 4, r[0], { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, -95, y + 4, r[1], { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(g, 55, y + 4, r[2], { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(g, 225, y + 4, r[3], { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g;
  });

  // 5. Irregular hexagon diagram
  const irrG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, irrG);
  T(irrG, 0, -152, 'IRREGULAR HEXAGON  (n = 6)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Custom irregular hexagon on left
  const ihPts = [[-231.8, -92.1], [-83.2, -68.6], [-26.8, 25.3], [-92, 92.8], [-229.6, 112.1], [-302.2, 12.2]];
  E('polygon', { points: ihPts.map(p => p.join(',')).join(' '), fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 3.5 }, irrG);
  const ihLbls = [
    [-215, -47, '115°', '#FFFFFF'],
    [-104, -30, '130°', '#FFFFFF'],
    [-69, 28, '105°', '#FFFFFF'],
    [-109, 66, '142°', '#FFFFFF'],
    [-213, 80, '118°', '#FFFFFF'],
    [-260, 18, 'x° ?', YM9.good],
  ];
  ihLbls.forEach(([x, y, txt, col]) => T(irrG, x, y, txt, { size: 20, weight: 800, anchor: 'middle', fill: col }));
  // Right formula panel
  E('rect', { x: 18, y: -102, width: 312, height: 244, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, irrG);
  T(irrG, 174, -60, 'Formula works for', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(irrG, 174, -28, 'IRREGULAR shapes too!', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  E('line', { x1: 42, y1: -4, x2: 306, y2: -4, stroke: '#475569', 'stroke-width': 2 }, irrG);
  T(irrG, 174, 34, 'n = 6 sides', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(irrG, 174, 72, 'Sum = (6 − 2) × 180°', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(irrG, 174, 114, '= 4 × 180° = 720°', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Irregular hexagon worked steps
  const irrSt = ym9Steps(d.fg, 'SOLVE THE MISSING 6TH ANGLE', [
    ['1. TOTAL', 'Hexagon (n = 6):  (6 − 2) × 180° = **720°**'],
    ['2. KNOWN', '115 + 130 + 105 + 142 + 118 = **610°**'],
    ['3. SUBTRACT', 'x = 720° − 610°  ⇒  **110°**'],
    ['4. CHECK', '610° + 110° = **720° ✓**'],
  ], { w: 720, stroke: YM9.good });

  // 7. Takeaway: exterior sum still 360 even when irregular
  const c360 = ym9Card(d.fg,
    '**EXTERIOR ANGLE SUPERPOWER:**\nEven on an **irregular** convex hexagon with six different corners, extending all six sides STILL gives:\n**Sum of ALL exterior angles = 360°!**',
    { w: 690, size: 26, stroke: YM9.sky, icon: 'tick', tab: 'ALWAYS 360°', tabCol: '#0369A1', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('pair') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('triang') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('table') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('irreg1') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('irreg2') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('why360') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'smug' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(pairG, at('pair') + 0.06, end('pair') + 0.15, 765, 390);
  d.pop(triG, at('triang') + 0.06, end('triang') + 0.15, 765, 390);
  d.pop(tblG, at('table') + 0.06, end('table') + 0.15, 765, 390);
  d.pop(irrG, at('irreg1') + 0.06, end('irreg1') + 0.15, 765, 390);
  d.pop(irrSt, at('irreg2') + 0.06, end('irreg2') + 0.15, 765, 390);
  d.pop(c360, at('why360') + 0.06, Infinity, 765, 385);

  return t => {
    d.upd(t);
    extTurns.forEach((g, i) => op(g, P(t, mid('disc', 0.10 + i * 0.12), 0.25, linear)));
    pinSlices.forEach((s, i) => op(s, P(t, mid('disc', 0.44 + i * 0.08), 0.25, linear)));
    op(refArc, P(t, mid('pair', 0.56), 0.3, linear));
    op(diag1, P(t, mid('triang', 0.25), 0.3, linear));
    op(diag2, P(t, mid('triang', 0.40), 0.3, linear));
    triShades.forEach((g, i) => op(g, P(t, mid('triang', 0.38 + i * 0.10), 0.25, linear)));
    rowGs.forEach((g, i) => op(g, P(t, mid('table', 0.08 + i * 0.13), 0.22, linear)));
    irrSt.step(1 + 3 * P(t, at('irreg2') + 0.2, Math.max(1.5, end('irreg2') - at('irreg2') - 0.6), linear));
  };
});
