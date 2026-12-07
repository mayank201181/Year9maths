/* Scene 2: Rotations & the L-arm method.
   SHOWPIECE 1: Animated L-arm pinned at (0, 0) swinging A(3, 1) 90 deg ACW to A'(-1, 3) ->
   3 origin rotation rules (90 ACW, 90 CW, 180) & circular arc -> 3-step L-arm blueprint ->
   SHOWPIECE 2: Animated 90 deg CW rotation of A(4, 2) about C(1, 1) -> A'(2, -2) ->
   Worked 180 deg half-turn P(5, 4) about C(2, 1) with midpoint check -> R-A-D-C + orientation check. */
scene('rotation', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Animated L-arm from (0, 0) swinging A(3, 1) 90 deg ACW -> A'(-1, 3)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'L-ARM DISCOVERY:  90° ANTICLOCKWISE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid x:-3..4, y:-1..4, step 46px, origin (-180, 102)
  E('rect', { x: -328, y: -124, width: 356, height: 294, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: '#334155', 'stroke-width': 2 }, discG);
  const ox = -180, oy = 102, st = 46;
  const gx = x => ox + x * st, gy = y => oy - y * st;
  for (let x = -3; x <= 4; x++) E('line', { x1: gx(x), y1: -114, x2: gx(x), y2: 160, stroke: '#334155', 'stroke-width': 1 }, discG);
  for (let y = -1; y <= 4; y++) E('line', { x1: -320, y1: gy(y), x2: 18, y2: gy(y), stroke: '#334155', 'stroke-width': 1 }, discG);
  E('line', { x1: -320, y1: oy, x2: 18, y2: oy, stroke: '#94A3B8', 'stroke-width': 2.2 }, discG);
  E('line', { x1: ox, y1: -114, x2: ox, y2: 160, stroke: '#94A3B8', 'stroke-width': 2.2 }, discG);
  // Circular arc from A(3,1) to A'(-1,3), r = 46 * sqrt(10) = 145.46
  const arcG = G(discG);
  E('path', { d: `M${gx(3)},${gy(1)} A145.5,145.5 0 0 0 ${gx(-1)},${gy(3)}`, fill: 'none', stroke: YM9.good, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, arcG);
  // Static ghost original L-arm (3 right, 1 up)
  E('polyline', { points: `${ox},${oy} ${gx(3)},${oy} ${gx(3)},${gy(1)}`, fill: 'none', stroke: 'rgba(56,189,248,0.45)', 'stroke-width': 4 }, discG);
  E('circle', { cx: gx(3), cy: gy(1), r: 6.5, fill: YM9.sky, stroke: '#FFFFFF', 'stroke-width': 2 }, discG);
  T(discG, gx(3) - 10, gy(1) - 14, 'A(3, 1)', { size: 17, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(discG, gx(1.5), oy + 22, '3 right', { size: 16, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Animated rotating L-arm group centred at origin (ox, oy)
  const rotArm = G(discG);
  E('polyline', { points: `0,0 ${3 * st},0 ${3 * st},${-st}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rotArm);
  E('circle', { cx: 3 * st, cy: -st, r: 7.5, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2 }, rotArm);
  // Final label A'(-1, 3)
  const aPrimeLbl = G(discG);
  T(aPrimeLbl, gx(-1) - 10, gy(3) - 14, 'A′(−1, 3)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(aPrimeLbl, ox + 30, gy(1.5), '3 up', { size: 16, weight: 800, fill: '#FFE45C' });
  // Origin pin
  E('circle', { cx: ox, cy: oy, r: 6.5, fill: YM9.bad, stroke: '#FFFFFF', 'stroke-width': 2 }, discG);
  T(discG, ox - 28, oy + 22, '(0, 0)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Right explanation card
  E('rect', { x: 46, y: -124, width: 288, height: 294, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, 190, -84, 'Pin at (0, 0) & Turn', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(discG, 190, -52, '90° Anticlockwise', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(discG, 190, -8, '3 right  →  3 up', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(discG, 190, 26, '1 up  →  1 left (−1)', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: 66, y: 58, width: 248, height: 90, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, discG);
  T(discG, 190, 94, '(x, y) → (−y, x)', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(discG, 190, 128, '(3, 1) → (−1, 3)  ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 2. Origin rotation rules (3 columns)
  const origG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, origG);
  T(origG, 0, -158, 'ROTATION RULES ABOUT ORIGIN (0, 0)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const oCols = [
    { cx: -230, head: '90° ACW', eq: '= 270° CW', rule: '(−y, x)', ex: '(3, 1) → (−1, 3)', col: YM9.good },
    { cx: 0, head: '90° CW', eq: '= 270° ACW', rule: '(y, −x)', ex: '(3, 1) → (1, −3)', col: YM9.sky },
    { cx: 230, head: '180° TURN', eq: 'Either way!', rule: '(−x, −y)', ex: '(3, 1) → (−3, −1)', col: YM9.violet },
  ];
  const oColGs = oCols.map(c => {
    const g = G(origG);
    E('rect', { x: c.cx - 106, y: -120, width: 212, height: 236, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: c.col, 'stroke-width': 2.8 }, g);
    T(g, c.cx, -82, c.head, { size: 23, weight: 800, anchor: 'middle', fill: c.col });
    T(g, c.cx, -50, c.eq, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('rect', { x: c.cx - 88, y: -28, width: 176, height: 64, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: c.col, 'stroke-width': 2 }, g);
    T(g, c.cx, 12, c.rule, { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, c.cx, 66, 'Example:', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(g, c.cx, 94, c.ex, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });
  E('rect', { x: -336, y: 132, width: 672, height: 48, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 2 }, origG);
  T(origG, 0, 162, 'Same distance from centre · Preserves size & orientation (CONGRUENT ✓)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });

  // 3. 3-step L-arm blueprint about any centre C(a, b)
  const larmSt = ym9Steps(d.fg, 'ROTATING ABOUT ANY CENTRE C(a, b)', [
    ['1. VECTOR', 'Find L-arm from C to P:  **(dx, dy) = (x − a,  y − b)**'],
    ['2. ROTATE', 'Turn **(dx, dy)** using the 90° ACW, 90° CW, or 180° rule'],
    ['3. ADD TO C', 'Add the rotated vector back onto **centre C(a, b)**!'],
  ], { w: 720, stroke: YM9.rose });

  // 4 & 5. SHOWPIECE 2: Animated 90 deg CW rotation of A(4, 2) about C(1, 1) -> A'(2, -2) (stays across cw1 & cw2)
  const cwG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, cwG);
  T(cwG, 0, -158, 'WORKED 90° CLOCKWISE ABOUT C(1, 1)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid x:-1..5, y:-3..3, step 44px, origin (-256, 26)
  E('rect', { x: -328, y: -124, width: 320, height: 294, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: '#334155', 'stroke-width': 2 }, cwG);
  const cx0 = -256, cy0 = 26, cs = 44;
  const cgx = x => cx0 + x * cs, cgy = y => cy0 - y * cs;
  for (let x = -1; x <= 5; x++) E('line', { x1: cgx(x), y1: -114, x2: cgx(x), y2: 162, stroke: '#334155', 'stroke-width': 1 }, cwG);
  for (let y = -3; y <= 3; y++) E('line', { x1: -316, y1: cgy(y), x2: -18, y2: cgy(y), stroke: '#334155', 'stroke-width': 1 }, cwG);
  E('line', { x1: -316, y1: cy0, x2: -18, y2: cy0, stroke: '#94A3B8', 'stroke-width': 2 }, cwG);
  E('line', { x1: cx0, y1: -114, x2: cx0, y2: 162, stroke: '#94A3B8', 'stroke-width': 2 }, cwG);
  // Ghost original L-arm from C(1,1) to A(4,2)
  E('polyline', { points: `${cgx(1)},${cgy(1)} ${cgx(4)},${cgy(1)} ${cgx(4)},${cgy(2)}`, fill: 'none', stroke: 'rgba(56,189,248,0.45)', 'stroke-width': 4 }, cwG);
  E('circle', { cx: cgx(4), cy: cgy(2), r: 6.5, fill: YM9.sky, stroke: '#FFFFFF', 'stroke-width': 2 }, cwG);
  T(cwG, cgx(4), cgy(2) - 14, 'A(4, 2)', { size: 17, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Animated rotating L-arm centred at C(1,1) = (cgx(1), cgy(1))
  const cwArm = G(cwG);
  E('polyline', { points: `0,0 ${3 * cs},0 ${3 * cs},${-cs}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cwArm);
  E('circle', { cx: 3 * cs, cy: -cs, r: 7, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2 }, cwArm);
  // Centre C(1,1)
  E('circle', { cx: cgx(1), cy: cgy(1), r: 6.5, fill: YM9.bad, stroke: '#FFFFFF', 'stroke-width': 2 }, cwG);
  T(cwG, cgx(1) - 10, cgy(1) - 14, 'C(1, 1)', { size: 17, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  const cwFinalLbl = G(cwG);
  T(cwFinalLbl, cgx(2) + 12, cgy(-2) + 8, 'A′(2, −2)', { size: 18, weight: 800, fill: YM9.good });
  // Right calculation card
  E('rect', { x: 10, y: -124, width: 324, height: 294, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.violet, 'stroke-width': 2.5 }, cwG);
  const cwBox1 = G(cwG), cwBox2 = G(cwG);
  T(cwBox1, 172, -88, '1. Vector from C(1, 1) to A(4, 2):', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(cwBox1, 172, -56, '(4 − 1,  2 − 1) = (3, 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cwBox1, 172, -16, '2. 90° CW: (dx, dy) → (dy, −dx)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cwBox1, 172, 16, '(3, 1)  →  (1, −3)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 26, y: 40, width: 292, height: 114, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, cwBox2);
  T(cwBox2, 172, 72, '3. Add back onto CENTRE C:', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(cwBox2, 172, 104, '(1 + 1,  1 − 3) = A′(2, −2) ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cwBox2, 172, 138, 'NEVER add onto original A!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Worked 180 deg half-turn + midpoint check
  const halfG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, halfG);
  T(halfG, 0, -152, '180° HALF-TURN & MIDPOINT SHORTCUT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Straight-line visual P'(-1,-2) --- C(2,1) --- P(5,4)
  E('rect', { x: -322, y: -116, width: 644, height: 118, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.4 }, halfG);
  E('line', { x1: -230, y1: -22, x2: 230, y2: -86, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, halfG);
  E('circle', { cx: -230, cy: -22, r: 8, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2 }, halfG);
  E('circle', { cx: 0, cy: -54, r: 8.5, fill: YM9.bad, stroke: '#FFFFFF', 'stroke-width': 2 }, halfG);
  E('circle', { cx: 230, cy: -86, r: 8, fill: YM9.sky, stroke: '#FFFFFF', 'stroke-width': 2 }, halfG);
  T(halfG, -230, -40, 'P′(−1, −2)', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(halfG, 0, -76, 'Midpoint C(2, 1)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(halfG, 230, -48, 'P(5, 4)', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(halfG, -115, -16, '(−3, −3)', { size: 17, weight: 800, anchor: 'middle', fill: YM9.good });
  T(halfG, 115, -86, '(+3, +3)', { size: 17, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Steps below
  E('rect', { x: -322, y: 18, width: 644, height: 152, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: YM9.good, 'stroke-width': 2.5 }, halfG);
  T(halfG, 0, 56, 'CP = (3, 3) → (−3, −3) → P′(2 − 3, 1 − 3) = (−1, −2)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(halfG, 0, 100, 'Midpoint check:  ((5 − 1)/2,  (4 − 2)/2) = (2, 1) = Centre C  ✓', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(halfG, 0, 144, 'For 180°, CW and ACW are identical — no direction needed!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. R-A-D-C 3-mark description + orientation test
  const descCmp = ym9Compare(d.fg,
    { title: 'R–A–D–C (3 MARKS!)', col: YM9.gold, body: '1. Word **rotation**\n2. **Angle & direction** (no direction for 180°)\n3. **Centre (a, b)** coordinates' },
    { title: 'ROTATION vs REFLECTION', col: YM9.good, body: 'Trace **A → B → C** around the edge:\n\n•  Same order = **Rotation**\n•  Reversed order = **Reflection**!' },
    { w: 720 });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('origin') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('larm') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('cw1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('cw2') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('half') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('desc') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'smug' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(origG, at('origin') + 0.06, end('origin') + 0.15, 765, 390);
  d.pop(larmSt, at('larm') + 0.06, end('larm') + 0.15, 765, 390);
  d.pop(cwG, at('cw1') + 0.06, end('cw2') + 0.15, 765, 390);
  d.pop(halfG, at('half') + 0.06, end('half') + 0.15, 765, 390);
  d.pop(descCmp, at('desc') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    // Showpiece 1: rotate L-arm 0 -> -90 deg (ACW in SVG) around (ox, oy)
    const rp = P(t, mid('disc', 0.25), 1.3, ease);
    tr(rotArm, ox, oy, 1, -90 * rp);
    op(arcG, rp);
    op(aPrimeLbl, P(t, mid('disc', 0.50), 0.3, linear));
    oColGs.forEach((g, i) => op(g, P(t, mid('origin', 0.08 + i * 0.16), 0.25, linear)));
    larmSt.step(1 + 2 * P(t, at('larm') + 0.12, Math.max(1.0, (end('larm') - at('larm')) * 0.56), linear));
    // Showpiece 2: rotate L-arm 0 -> +90 deg (CW in SVG) around C(1, 1)
    const cwp = P(t, mid('cw1', 0.44), 1.1, ease);
    tr(cwArm, cgx(1), cgy(1), 1, 90 * cwp);
    op(cwBox2, P(t, at('cw2') + 0.08, 0.3, linear));
    op(cwFinalLbl, P(t, mid('cw2', 0.22), 0.3, linear));
  };
});
