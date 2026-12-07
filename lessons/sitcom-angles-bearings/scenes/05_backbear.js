/* Scene 5: Back bearings & parallel Norths.
   SHOWPIECE 1: Parallel North arrows at Camp A and Summit B (060 -> co-interior 120 -> 240 deg) ->
   Back Bearing (+/-180) Rule compare -> Changi Airport Runway 02C / 20C visual ->
   Worked reflex back bearing steps (254 -> 074 deg) -> 4-step Multi-Leg method ->
   SHOWPIECE 2: Two-leg yacht journey A -> B (065) -> C (140) solving interior angle ABC = 105 deg. */
scene('backbear', S => {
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
  function northLine(parent, cx, cy, up, down) {
    E('line', { x1: cx, y1: cy + (down || 24), x2: cx, y2: cy - up, stroke: '#E2E8F0', 'stroke-width': 2.8 }, parent);
    E('polygon', { points: `${cx},${cy - up - 10} ${cx - 6},${cy - up + 3} ${cx + 6},${cy - up + 3}`, fill: '#E2E8F0' }, parent);
    // Parallel tick arrow on North shaft
    E('polyline', { points: `${cx - 6},${cy - up * 0.56 + 6} ${cx},${cy - up * 0.56 - 4} ${cx + 6},${cy - up * 0.56 + 6}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.4 }, parent);
    T(parent, cx, cy - up - 16, 'N', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }

  // 1. SHOWPIECE 1: Camp A -> Summit B (060 -> 120 co-interior -> 240 back bearing)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'PARALLEL NORTH LINES PROVE BACK BEARINGS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ax = -255, ay = 86, bx = -105, by = 0; // dx=150, dy=-86.6 -> exact 060 deg!
  northLine(discG, ax, ay, 146, 26);
  northLine(discG, bx, by, 102, 54);
  E('line', { x1: ax, y1: ay, x2: bx, y2: by, stroke: YM9.sky, 'stroke-width': 4.5 }, discG);
  E('circle', { cx: ax, cy: ay, r: 6.5, fill: '#FFFFFF' }, discG);
  E('circle', { cx: bx, cy: by, r: 6.5, fill: '#FFFFFF' }, discG);
  T(discG, ax - 18, ay + 8, 'A', { size: 21, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(discG, bx + 16, by - 4, 'B', { size: 21, weight: 800, fill: '#FFFFFF' });
  // 060 deg at A
  bArc(discG, ax, ay, 48, 0, 60, YM9.sky, 4);
  T(discG, ax + 34, ay - 52, '060°', { size: 20, weight: 800, fill: YM9.sky });
  // Co-interior 120 deg at B (from 240 to 360 clockwise = left of North)
  const co120 = G(discG);
  bArc(co120, bx, by, 40, 240, 360, YM9.good, 4);
  T(co120, bx - 44, by - 26, '120°', { size: 20, weight: 800, anchor: 'end', fill: YM9.good });
  // Back bearing 240 deg at B (0 to 240 clockwise)
  const bb240 = G(discG);
  bArc(bb240, bx, by, 58, 0, 240, YM9.rose, 4.2, '6 4');
  T(bb240, bx + 38, by + 68, '240°', { size: 22, weight: 800, fill: YM9.rose });
  // Right proof panel
  E('rect', { x: 34, y: -112, width: 298, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, 183, -76, 'All North lines are PARALLEL!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dp1 = G(discG), dp2 = G(discG);
  E('rect', { x: 50, y: -48, width: 266, height: 74, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2 }, dp1);
  T(dp1, 183, -18, '1. Co-interior at B:', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(dp1, 183, 12, '180° − 60° = 120°', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 50, y: 42, width: 266, height: 96, rx: 10, fill: 'rgba(240,106,138,0.18)', stroke: YM9.rose, 'stroke-width': 2.5 }, dp2);
  T(dp2, 183, 72, '2. Around point B:', { size: 18, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(dp2, 183, 102, '360° − 120° = 240°', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dp2, 183, 128, '(= 060° + 180° ✓)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Back Bearing (+/-180) Rule compare
  const r180 = ym9Compare(d.fg,
    { title: 'Forward < 180°  →  ADD 180°', col: YM9.good,
      body: 'Back bearing = **θ + 180°**\n•  060° → **240°**\n•  135° → **315°**\nOpposite quadrant: NE ↔ SW, SE ↔ NW!' },
    { title: 'Forward ≥ 180°  →  SUB 180°', col: YM9.sky,
      body: 'Back bearing = **θ − 180°**\n•  240° → **060°** (pad zero!)\n•  310° → **130°**\nNEVER wrap past **359°**!' },
    { w: 720 });

  // 3. Changi Airport Runway 02C / 20C visual
  const chG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, chG);
  T(chG, 0, -152, 'SINGAPORE CHANGI AIRPORT:  RUNWAY 02C / 20C', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylized runway rotated 20 deg clockwise from vertical (020 deg!) on left half
  const rw = G(chG); tr(rw, -145, 22, 1, 20);
  E('rect', { x: -38, y: -124, width: 76, height: 248, rx: 6, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, rw);
  E('line', { x1: 0, y1: -80, x2: 0, y2: 80, stroke: '#FFFFFF', 'stroke-width': 3, 'stroke-dasharray': '14 10' }, rw);
  T(rw, 0, 108, '02', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rw, 0, -92, '20', { size: 24, weight: 800, anchor: 'middle', fill: YM9.sky });
  // North reference beside runway
  northLine(chG, -275, 42, 100, 20);
  // Right explanation card
  E('rect', { x: 18, y: -102, width: 312, height: 244, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, chG);
  T(chG, 174, -64, 'Runway numbers = bearing ÷ 10!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 36, y: -38, width: 276, height: 68, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2 }, chG);
  T(chG, 174, -8, 'Runway 02  →  020°', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(chG, 174, 18, 'Takeoff heading North-East', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const ch20 = G(chG);
  E('rect', { x: 36, y: 46, width: 276, height: 76, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2 }, ch20);
  T(ch20, 174, 76, 'Runway 20  →  200°', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(ch20, 174, 106, 'Exact back bearing: 020° + 180°!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Worked reflex back bearing steps (254 -> 074)
  const w1St = ym9Steps(d.fg, 'BACK BEARING OF Q FROM P = 254°  (FIND P FROM Q)', [
    ['1. CHECK', '254° ≥ 180°  →  **subtract 180°**'],
    ['2. SUBTRACT', '254° − 180°  =  **74°**'],
    ['3. 3 DIGITS', 'Pad leading zero  ⇒  **074°**'],
    ['4. VERIFY', '360° − 254° = 106°; co-interior = **74° ✓**'],
  ], { w: 720, stroke: YM9.violet });

  // 5. 4-step Parallel-North multi-leg method
  const mthCard = ym9Card(d.fg,
    '**MULTI-LEG JOURNEY BLUEPRINT:**\n1.  Draw a **North arrow** at **EVERY** point (A, B, C)\n2.  Transfer bearings via **co-interior (180°)** or **alternate (=)**\n3.  Use **360°** around a point, **180°** triangle, or **isosceles** (AB = BC)\n4.  Read final clockwise angle from North at **FROM** (3 digits!)',
    { w: 710, size: 23, stroke: YM9.sky, tab: '4-STEP METHOD', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 6 & 7. SHOWPIECE 2: Two-leg yacht journey A -> B (065) -> C (140), solving ∠ABC = 105 (stays across yacht1 + yacht2)
  const yG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, yG);
  T(yG, 0, -158, 'TWO-LEG YACHT JOURNEY:  FIND INTERIOR ∠ABC', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const yBx = -125, yBy = -30;
  // Exact 065 deg for A -> B (so B -> A is 245 deg) and exact 140 deg for B -> C
  const yA = bPt(yBx, yBy, 152, 245); // (-262.8, 34.2)
  const yC = bPt(yBx, yBy, 154, 140); // (-26.0, 88.0)
  northLine(yG, yA[0], yA[1], 112, 24);
  northLine(yG, yBx, yBy, 90, 26);
  E('line', { x1: yA[0], y1: yA[1], x2: yBx, y2: yBy, stroke: YM9.sky, 'stroke-width': 4.5 }, yG);
  E('line', { x1: yBx, y1: yBy, x2: yC[0], y2: yC[1], stroke: YM9.good, 'stroke-width': 4.5 }, yG);
  E('circle', { cx: yA[0], cy: yA[1], r: 6, fill: '#FFFFFF' }, yG);
  E('circle', { cx: yBx, cy: yBy, r: 6.5, fill: '#FFE45C' }, yG);
  E('circle', { cx: yC[0], cy: yC[1], r: 6, fill: YM9.good }, yG);
  T(yG, yA[0] - 14, yA[1] + 8, 'A', { size: 21, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(yG, yBx + 14, yBy - 58, 'B', { size: 21, weight: 800, fill: '#FFE45C' });
  T(yG, yC[0] + 14, yC[1] + 10, 'C', { size: 21, weight: 800, fill: YM9.good });
  // 065 deg at A
  bArc(yG, yA[0], yA[1], 44, 0, 65, YM9.sky, 3.8);
  T(yG, yA[0] + 34, yA[1] - 46, '065°', { size: 19, weight: 800, fill: YM9.sky });
  // Co-interior 115 deg at B (245 -> 360)
  const yCo = G(yG);
  bArc(yCo, yBx, yBy, 40, 245, 360, YM9.sky, 4);
  T(yCo, yBx - 44, yBy - 22, '115°', { size: 19, weight: 800, anchor: 'end', fill: YM9.sky });
  // Bearing 140 deg at B (0 -> 140)
  const y140 = G(yG);
  bArc(y140, yBx, yBy, 42, 0, 140, YM9.good, 4);
  T(y140, yBx + 50, yBy - 2, '140°', { size: 19, weight: 800, fill: YM9.good });
  // Interior ∠ABC = 105 deg (140 -> 245 clockwise)
  const y105 = G(yG);
  bArc(y105, yBx, yBy, 50, 140, 245, '#FFE45C', 5);
  T(y105, yBx - 6, yBy + 76, '105°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right calculation box
  E('rect', { x: 24, y: -112, width: 308, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, yG);
  const yc1 = G(yG), yc2 = G(yG), yc3 = G(yG);
  T(yc1, 178, -76, '1. Co-interior at B:', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(yc1, 178, -48, '180° − 65° = 115°', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(yc1, 178, -14, 'Right of N:  140°', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: 40, y: 8, width: 276, height: 74, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: YM9.gold, 'stroke-width': 2.5 }, yc2);
  T(yc2, 178, 38, '2. Around point B (360°):', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(yc2, 178, 68, '360° − 115° − 140° = 105°', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(yc3, 178, 114, 'Back-bearing check:', { size: 17, weight: 800, anchor: 'middle', fill: YM9.good });
  T(yc3, 178, 142, '245° − 140° = 105°  ✓', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('rule180') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('changi') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('work1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('method') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('yacht1') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('yacht2') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'smug' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(r180, at('rule180') + 0.06, end('rule180') + 0.15, 765, 390);
  d.pop(chG, at('changi') + 0.06, end('changi') + 0.15, 765, 390);
  d.pop(w1St, at('work1') + 0.06, end('work1') + 0.15, 765, 390);
  d.pop(mthCard, at('method') + 0.06, end('method') + 0.15, 765, 385);
  d.pop(yG, at('yacht1') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(co120, P(t, mid('disc', 0.34), 0.28, linear));
    op(dp1, P(t, mid('disc', 0.34), 0.28, linear));
    op(bb240, P(t, mid('disc', 0.64), 0.28, linear));
    op(dp2, P(t, mid('disc', 0.64), 0.28, linear));
    op(ch20, P(t, mid('changi', 0.48), 0.3, linear));
    w1St.step(1 + 3 * P(t, at('work1') + 0.2, Math.max(1.5, end('work1') - at('work1') - 0.6), linear));
    op(yCo, P(t, mid('yacht1', 0.42), 0.28, linear));
    op(y140, P(t, mid('yacht1', 0.68), 0.28, linear));
    op(yc1, P(t, mid('yacht1', 0.42), 0.28, linear));
    op(y105, P(t, mid('yacht2', 0.18), 0.3, linear));
    op(yc2, P(t, mid('yacht2', 0.18), 0.3, linear));
    op(yc3, P(t, mid('yacht2', 0.56), 0.3, linear));
  };
});
