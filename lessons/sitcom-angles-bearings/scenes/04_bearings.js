/* Scene 4: Three-figure bearings & compasses.
   Radio wave discovery (045 vs 145/245) -> N-C-3 golden rules ->
   FROM-point compare (B from A vs A from B) -> SHOWPIECE 1: Animated 8-point compass rose ->
   SHOWPIECE 2: Reflex bearing 230 deg protractor diagram -> Anticlockwise lighthouse 328 deg ->
   Scale drawing 1 cm : 4 km (6.5 cm -> 26 km, 072 deg). */
scene('bearings', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  function bPt(cx, cy, r, deg) {
    const a = deg * Math.PI / 180;
    return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  }
  function bArc(parent, cx, cy, r, deg0, deg1, stroke, sw, dash) {
    const p0 = bPt(cx, cy, r, deg0), p1 = bPt(cx, cy, r, deg1);
    const diff = ((deg1 - deg0) % 360 + 360) % 360;
    return E('path', {
      d: `M${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${r},${r} 0 ${diff > 180 ? 1 : 0} 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)}`,
      fill: 'none', stroke, 'stroke-width': sw || 3.5, 'stroke-dasharray': dash,
    }, parent);
  }
  function northArrow(parent, cx, cy, len, lbl) {
    E('line', { x1: cx, y1: cy, x2: cx, y2: cy - len, stroke: '#FFFFFF', 'stroke-width': 3 }, parent);
    E('polygon', { points: `${cx},${cy - len - 10} ${cx - 6},${cy - len + 3} ${cx + 6},${cy - len + 3}`, fill: '#FFFFFF' }, parent);
    if (lbl !== false) T(parent, cx, cy - len - 16, lbl || 'N', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }

  // 1. Radio discovery: 045 vs 145 / 245
  const radG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, radG);
  T(radG, 0, -148, 'MARITIME & AVIATION RADIO PROTOCOL', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Noisy radio box
  E('rect', { x: -320, y: -112, width: 640, height: 102, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, radG);
  T(radG, 0, -72, 'Static:  “...kssshh... FOUR-FIVE degrees!”  ✗', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(radG, 0, -32, 'Did the captain say 045°, 145°, or 245°?!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Clear 3-digit protocol box
  const radOk = G(radG);
  E('rect', { x: -320, y: 12, width: 640, height: 140, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, radOk);
  T(radOk, 0, 56, 'Clear Radio:  “ZERO — FOUR — FIVE!”  →  045°  ✓', { size: 25, weight: 800, anchor: 'middle', fill: YM9.good });
  T(radOk, 0, 98, 'Leading zero proves ALL THREE digits arrived!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(radOk, 0, 130, 'Clockwise from North removes all left / right confusion!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. N - C - 3 checklist
  const ncG = G(d.fg);
  E('rect', { x: -355, y: -198, width: 710, height: 396, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, ncG);
  T(ncG, 0, -154, 'THE THREE GOLDEN RULES:   N – C – 3', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ncRows = [
    { y: -88, badge: 'N', col: YM9.sky, title: '1. Start from NORTH (000°)', sub: 'Draw a straight-up North arrow at the FROM point' },
    { y: 14, badge: 'C', col: YM9.good, title: '2. Turn CLOCKWISE', sub: 'Always sweep rightwards like clock hands' },
    { y: 116, badge: '3', col: YM9.rose, title: '3. Always write 3 DIGITS', sub: 'Pad under 100° with leading zeros: 045°, 008°, 090°' },
  ];
  const ncGs = ncRows.map(r => {
    const g = G(ncG);
    E('rect', { x: -324, y: r.y - 40, width: 648, height: 84, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: r.col, 'stroke-width': 2.8 }, g);
    E('circle', { cx: -274, cy: r.y + 2, r: 28, fill: r.col }, g);
    T(g, -274, r.y + 12, r.badge, { size: 30, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -228, r.y - 6, r.title, { size: 23, weight: 800, fill: r.col });
    T(g, -228, r.y + 26, r.sub, { size: 18, weight: 700, fill: '#E2E8F0', font: FB });
    return g;
  });

  // 3. FROM-point comparison
  const fromCmp = ym9Compare(d.fg,
    { title: 'Of B  FROM  A', col: YM9.sky,
      body: 'Circle **FROM A**!\nStand at **A**, draw **North at A**, and turn clockwise until facing **B**.' },
    { title: 'Of A  FROM  B', col: YM9.good,
      body: 'Circle **FROM B**!\nStand at **B**, draw **North at B**, and turn clockwise until facing **A**.' },
    { w: 720 });

  // 4. SHOWPIECE 1: Animated 8-point compass rose
  const cmpG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -162, '8-POINT COMPASS BEARINGS TO KNOW COLD', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cx = -135, cy = 20, R = 104;
  E('circle', { cx, cy, r: R, fill: 'rgba(30,41,59,0.85)', stroke: '#475569', 'stroke-width': 2.5 }, cmpG);
  E('line', { x1: cx, y1: cy - R - 8, x2: cx, y2: cy + R + 8, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, cmpG);
  E('line', { x1: cx - R - 8, y1: cy, x2: cx + R + 8, y2: cy, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, cmpG);
  const pts8 = [
    { d: 0, n: 'N', b: '000°', col: '#FFE45C' },
    { d: 45, n: 'NE', b: '045°', col: YM9.sky },
    { d: 90, n: 'E', b: '090°', col: YM9.good },
    { d: 135, n: 'SE', b: '135°', col: YM9.sky },
    { d: 180, n: 'S', b: '180°', col: '#FFE45C' },
    { d: 225, n: 'SW', b: '225°', col: YM9.rose },
    { d: 270, n: 'W', b: '270°', col: YM9.good },
    { d: 315, n: 'NW', b: '315°', col: YM9.rose },
  ];
  const spokeGs = pts8.map(p => {
    const g = G(cmpG);
    const ep = bPt(cx, cy, R - 4, p.d);
    const lp = bPt(cx, cy, R + 32, p.d);
    E('line', { x1: cx, y1: cy, x2: ep[0], y2: ep[1], stroke: p.col, 'stroke-width': p.d % 90 === 0 ? 3.5 : 2.4 }, g);
    E('circle', { cx: ep[0], cy: ep[1], r: 5, fill: p.col }, g);
    T(g, lp[0], lp[1] + 5, `${p.n} ${p.b}`, { size: 16, weight: 800, anchor: 'middle', fill: p.col });
    return g;
  });
  E('circle', { cx, cy, r: 6, fill: '#FFFFFF' }, cmpG);
  // Right quadrant legend box
  E('rect', { x: 64, y: -112, width: 266, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, cmpG);
  T(cmpG, 197, -76, 'QUADRANT CHECK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const quads = [
    ['000° – 090°', 'North-East (NE)', YM9.sky],
    ['090° – 180°', 'South-East (SE)', YM9.good],
    ['180° – 270°', 'South-West (SW)', YM9.rose],
    ['270° – 360°', 'North-West (NW)', YM9.violet],
  ];
  quads.forEach((q, i) => {
    const qy = -32 + i * 50;
    T(cmpG, 82, qy, q[0], { size: 18, weight: 800, fill: q[2] });
    T(cmpG, 314, qy, q[1], { size: 17, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
  });

  // 5. SHOWPIECE 2: Reflex bearing 230 deg
  const refG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, refG);
  T(refG, 0, -158, 'REFLEX BEARINGS (> 180°):  DRAWING 230°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rx = -155, ry = 18;
  E('circle', { cx: rx, cy: ry, r: 102, fill: 'rgba(30,41,59,0.85)', stroke: '#475569', 'stroke-width': 2 }, refG);
  E('line', { x1: rx, y1: ry - 108, x2: rx, y2: ry + 114, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, refG);
  northArrow(refG, rx, ry, 102, 'N (000°)');
  T(refG, rx, ry + 132, 'S (180°)', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const p230 = bPt(rx, ry, 102, 230);
  E('line', { x1: rx, y1: ry, x2: p230[0], y2: p230[1], stroke: YM9.rose, 'stroke-width': 4.5 }, refG);
  E('circle', { cx: p230[0], cy: p230[1], r: 6, fill: YM9.rose }, refG);
  const arc180 = bArc(refG, rx, ry, 54, 0, 180, YM9.sky, 4);
  const arc50 = bArc(refG, rx, ry, 54, 180, 230, YM9.good, 4.5);
  const arc130 = bArc(refG, rx, ry, 76, 230, 360, '#FFE45C', 3, '6 4');
  T(refG, rx + 70, ry + 6, '180°', { size: 18, weight: 800, fill: YM9.sky });
  T(refG, rx - 34, ry + 78, '50°', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(refG, rx - 82, ry - 48, '130°', { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Two methods box on right
  E('rect', { x: 24, y: -108, width: 306, height: 112, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, refG);
  T(refG, 177, -70, 'WAY 1 · PAST SOUTH', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(refG, 177, -36, '230° − 180° = 50°', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(refG, 177, -8, 'Measure 50° clockwise past S!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const rWay2 = G(refG);
  E('rect', { x: 24, y: 22, width: 306, height: 112, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 2.5 }, rWay2);
  T(rWay2, 177, 60, 'WAY 2 · ANTICLOCKWISE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rWay2, 177, 94, '360° − 230° = 130°', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rWay2, 177, 122, 'Measure 130° anticlockwise from N!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Anticlockwise lighthouse worked example (32 deg -> 328 deg)
  const lhG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, lhG);
  T(lhG, 0, -152, 'LIGHTHOUSE L FROM HARBOUR H  (32° ANTICLOCKWISE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hx = -155, hy = 40;
  northArrow(lhG, hx, hy, 126, 'N');
  const lPt = bPt(hx, hy, 122, 328);
  E('line', { x1: hx, y1: hy, x2: lPt[0], y2: lPt[1], stroke: YM9.good, 'stroke-width': 4.5 }, lhG);
  E('circle', { cx: hx, cy: hy, r: 6, fill: '#FFFFFF' }, lhG);
  E('circle', { cx: lPt[0], cy: lPt[1], r: 7, fill: YM9.good }, lhG);
  T(lhG, hx - 54, hy + 18, 'H (FROM)', { size: 17, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(lhG, lPt[0] - 14, lPt[1] - 8, 'L', { size: 21, weight: 800, anchor: 'end', fill: YM9.good });
  bArc(lhG, hx, hy, 64, 328, 360, YM9.bad, 3.5);
  T(lhG, hx - 32, hy - 74, '32°', { size: 19, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  const cw328 = bArc(lhG, hx, hy, 42, 0, 328, '#FFE45C', 4);
  T(lhG, hx + 54, hy + 52, '328°', { size: 21, weight: 800, fill: '#FFE45C' });
  // Steps box on right
  E('rect', { x: 24, y: -102, width: 306, height: 244, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, lhG);
  T(lhG, 177, -62, '1. Stand at Harbour H', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lhG, 177, -26, '32° anticlockwise sits in NW', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 48, y1: 0, x2: 306, y2: 0, stroke: '#475569', 'stroke-width': 2 }, lhG);
  T(lhG, 177, 40, '2. Convert to CLOCKWISE:', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(lhG, 177, 82, '360° − 32° = 328°  ✓', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lhG, 177, 118, 'NW quadrant (270°–360°) ✓', { size: 17, weight: 700, anchor: 'middle', fill: YM9.good, font: FB });

  // 7. Scale drawing panel (1 cm : 4 km, 6.5 cm at 072 deg -> 26 km)
  const scG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, scG);
  T(scG, 0, -152, 'MAP SCALE DRAWING:  1 cm REPRESENTS 4 km', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const px = -265, py = 64;
  northArrow(scG, px, py, 130, 'N');
  const kPt = bPt(px, py, 168, 72);
  E('line', { x1: px, y1: py, x2: kPt[0], y2: kPt[1], stroke: YM9.sky, 'stroke-width': 4.5 }, scG);
  bArc(scG, px, py, 56, 0, 72, '#FFE45C', 3.8);
  E('circle', { cx: px, cy: py, r: 6, fill: '#FFFFFF' }, scG);
  E('circle', { cx: kPt[0], cy: kPt[1], r: 7, fill: YM9.good }, scG);
  T(scG, px, py + 28, 'Port P', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(scG, kPt[0] - 4, kPt[1] - 16, 'Island K', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(scG, px + 56, py - 58, '072°', { size: 20, weight: 800, fill: '#FFE45C' });
  T(scG, (px + kPt[0]) / 2 + 12, (py + kPt[1]) / 2 + 28, '6.5 cm', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Right calculation box
  E('rect', { x: 24, y: -102, width: 306, height: 244, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.5 }, scG);
  T(scG, 177, -60, 'Scale:  1 cm  →  4 km', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(scG, 177, -16, '6.5 × 4  =  26 km  ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });
  E('line', { x1: 48, y1: 14, x2: 306, y2: 14, stroke: '#475569', 'stroke-width': 2 }, scG);
  T(scG, 177, 56, 'Bearing 072°  (000°–090°)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scG, 177, 94, 'North-East quadrant', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(scG, 177, 124, '(18° north of due East)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('nc3') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('frompt') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('compass') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('reflex') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('anticw') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(radG, at('radio') + 0.06, end('radio') + 0.15, 765, 390);
  d.pop(ncG, at('nc3') + 0.06, end('nc3') + 0.15, 765, 390);
  d.pop(fromCmp, at('frompt') + 0.06, end('frompt') + 0.15, 765, 390);
  d.pop(cmpG, at('compass') + 0.06, end('compass') + 0.15, 765, 390);
  d.pop(refG, at('reflex') + 0.06, end('reflex') + 0.15, 765, 390);
  d.pop(lhG, at('anticw') + 0.06, end('anticw') + 0.15, 765, 390);
  d.pop(scG, at('scale') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(radOk, P(t, mid('radio', 0.42), 0.3, linear));
    ncGs.forEach((g, i) => op(g, P(t, mid('nc3', 0.12 + i * 0.25), 0.25, linear)));
    spokeGs.forEach((g, i) => op(g, P(t, mid('compass', 0.04 + i * 0.08), 0.2, linear)));
    op(arc180, P(t, mid('reflex', 0.18), 0.25, linear));
    op(arc50, P(t, mid('reflex', 0.34), 0.25, linear));
    op(arc130, P(t, mid('reflex', 0.62), 0.25, linear));
    op(rWay2, P(t, mid('reflex', 0.56), 0.28, linear));
    op(cw328, P(t, mid('anticw', 0.48), 0.3, linear));
  };
});
