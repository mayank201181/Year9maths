/* Scene 3: Regular polygons & Exit via Exterior.
   Regular polygon bridge -> SHOWPIECE 1: Exit via Exterior octagon shortcut (45 -> 135 deg) ->
   Worked steps for interior 156 deg (15 sides) -> Check & rapid 165 deg (24 sides) ->
   Divisibility test comparing 156 deg vs impossible 155 deg ->
   SHOWPIECE 2: Exact Hexagonal JWST Mirror / Honeycomb tiling (3x120 = 360) vs gapped Pentagons (36 deg gap). */
scene('regular', S => {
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

  // 1. Regular polygon formula bridge
  const defG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, defG);
  T(defG, 0, -152, 'REGULAR POLYGONS:  ALL SIDES & ANGLES EQUAL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const h6 = regPts(-195, 16, 92, 6, -30);
  E('polygon', { points: h6.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 3.5 }, defG);
  // Equal-side tick marks
  for (let i = 0; i < 6; i++) {
    const a = h6[i], b = h6[(i + 1) % 6];
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    const nx = -dy / L * 7, ny = dx / L * 7;
    E('line', { x1: mx - nx, y1: my - ny, x2: mx + nx, y2: my + ny, stroke: '#FFE45C', 'stroke-width': 3 }, defG);
  }
  T(defG, -195, 24, 'All n equal!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 3 formula pills on right
  const fPills = [
    { y: -82, col: YM9.good, txt: 'Exterior  =  360° ÷ n' },
    { y: 12, col: '#FFE45C', txt: 'Sides  n  =  360° ÷ Exterior' },
    { y: 106, col: YM9.sky, txt: 'Interior  =  180° − 360° ÷ n' },
  ];
  const fPillGs = fPills.map(fp => {
    const g = G(defG);
    E('rect', { x: -45, y: fp.y - 34, width: 372, height: 68, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: fp.col, 'stroke-width': 2.8 }, g);
    T(g, 141, fp.y + 9, fp.txt, { size: 23, weight: 800, anchor: 'middle', fill: fp.col });
    return g;
  });

  // 2. SHOWPIECE 1: Exit via Exterior octagon demo (n = 8 -> 45 deg -> 135 deg)
  const scG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, scG);
  T(scG, 0, -158, 'HOOK:  EXIT VIA EXTERIOR  (OCTAGON, n = 8)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const o8 = regPts(-175, 16, 98, 8, -22.5);
  E('polygon', { points: o8.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 3.5 }, scG);
  // Bottom edge is o8[2] -> o8[3] (bottom-right to bottom-left); let's extend bottom-left to bottom-right (o8[3] -> o8[2] rightward)
  const br = o8[2], bl = o8[3];
  E('line', { x1: br[0], y1: br[1], x2: br[0] + 74, y2: br[1], stroke: YM9.good, 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, scG);
  T(scG, br[0] - 28, br[1] - 16, '135°', { size: 20, weight: 800, anchor: 'end', fill: YM9.sky });
  T(scG, br[0] + 44, br[1] - 12, '45°', { size: 21, weight: 800, fill: YM9.good });
  T(scG, -175, 22, 'n = 8', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Fast route cards on right
  const oct1 = G(scG), oct2 = G(scG);
  E('rect', { x: 24, y: -108, width: 304, height: 96, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.8 }, oct1);
  T(oct1, 176, -70, 'STEP 1 · EXTERIOR FIRST', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(oct1, 176, -32, '360° ÷ 8  =  45°', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 24, y: 12, width: 304, height: 96, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2.8 }, oct2);
  T(oct2, 176, 50, 'STEP 2 · SUBTRACT FROM 180°', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(oct2, 176, 88, '180° − 45°  =  135°  ✓', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scG, 176, 148, 'Way faster than (n − 2) × 180° ÷ n!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Worked steps: Interior 156 deg -> 15 sides
  const sidSt = ym9Steps(d.fg, 'FIND NUMBER OF SIDES:  INTERIOR = 156°', [
    ['1. EXTERIOR', '180° − 156°  =  **24°**'],
    ['2. DIVIDE', 'n  =  360° ÷ 24°'],
    ['3. ANSWER', '**n = 15 sides**'],
    ['4. SHORTCUT', 'Always **Exit via Exterior** first!'],
  ], { w: 720, stroke: YM9.good });

  // 4. Check & rapid mental 165 deg -> 24 sides
  const spdG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, spdG);
  T(spdG, 0, -140, 'CHECK  &  TWO-STEP MENTAL SPEED!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top box: check n = 15
  E('rect', { x: -320, y: -102, width: 640, height: 102, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, spdG);
  T(spdG, 0, -62, 'CHECK FOR n = 15 SIDES:', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(spdG, 0, -20, '(15 − 2) × 180° ÷ 15  =  13 × 12°  =  156°  ✓', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Bottom box: 165 deg -> 24 sides
  const sp2 = G(spdG);
  E('rect', { x: -320, y: 20, width: 640, height: 128, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: YM9.violet, 'stroke-width': 2.5 }, sp2);
  T(sp2, 0, 58, 'TRY MENTAL SPEED:  INTERIOR = 165°', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sp2, 0, 96, 'Exterior = 180° − 165° = 15°', { size: 23, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(sp2, 0, 130, 'n = 360° ÷ 15°  =  24 sides!  ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });

  // 5. Divisibility test compare
  const divCmp = ym9Compare(d.fg,
    { title: 'I = 155°  ✗ IMPOSSIBLE', col: YM9.bad,
      body: 'Exterior = 180° − 155° = **25°**\n360° ÷ 25° = **14.4**\nNot a whole number — **NO** regular polygon exists!' },
    { title: 'I = 156°  ✓ VALID', col: YM9.good,
      body: 'Exterior = 180° − 156° = **24°**\n360° ÷ 24° = **15** (integer ≥ 3)\nDivides 360° evenly — **EXISTS!**' },
    { w: 720 });

  // 6. SHOWPIECE 2: Exact Hexagons (3x120 = 360) vs Pentagons (3x108 = 324, 36 deg gap)
  const honG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, honG);
  T(honG, 0, -158, 'WHY HONEYCOMBS & JWST USE HEXAGONS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: 3 regular hexagons sharing exact vertex Vh = (-175, 4) with side s = 54
  // Three hex centres at radius s from Vh separated by 120 deg: angles -90, 30, 150
  E('rect', { x: -332, y: -124, width: 320, height: 298, rx: 14, fill: 'rgba(86,214,155,0.10)', stroke: YM9.good, 'stroke-width': 2.5 }, honG);
  T(honG, -172, -94, 'HEXAGONS: 3 × 120° = 360° ✓', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  const vhx = -172, vhy = 12, hs = 50;
  [-90, 30, 150].forEach(ang => {
    const cx = vhx + hs * Math.cos(ang * Math.PI / 180);
    const cy = vhy + hs * Math.sin(ang * Math.PI / 180);
    // For a regular hexagon with centre at angle `ang` from Vh, one vertex is at `ang + 180`
    const pts = regPts(cx, cy, hs, 6, ang + 180);
    E('polygon', { points: pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: 'rgba(245,183,49,0.28)', stroke: YM9.gold, 'stroke-width': 2.8 }, honG);
  });
  E('circle', { cx: vhx, cy: vhy, r: 6, fill: YM9.good }, honG);
  T(honG, -172, 134, 'ZERO GAPS! (Honeycomb & JWST)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(honG, -172, 160, '120° divides 360° evenly (3 tiles)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right half: 3 regular pentagons sharing exact vertex Vp = (172, 12) with side ps = 52
  // Distance from vertex to centre R = ps / (2 * sin(36 deg)) = ps / 1.17557 = 44.23
  // Pentagon interior angle = 108 deg; centres sit at angles -108, 0, +108 from Vp (leaving 36 deg gap at 180 deg = straight left!)
  E('rect', { x: 12, y: -124, width: 320, height: 298, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: YM9.bad, 'stroke-width': 2.5 }, honG);
  T(honG, 172, -94, 'PENTAGONS: 3 × 108° = 324° ✗', { size: 18, weight: 800, anchor: 'middle', fill: YM9.bad });
  const vpx = 202, vpy = 14, pr = 42;
  const gapWedge = E('path', { d: `M${vpx},${vpy} L${(vpx - 58 * Math.cos(18 * Math.PI / 180)).toFixed(1)},${(vpy - 58 * Math.sin(18 * Math.PI / 180)).toFixed(1)} A58,58 0 0 0 ${(vpx - 58 * Math.cos(18 * Math.PI / 180)).toFixed(1)},${(vpy + 58 * Math.sin(18 * Math.PI / 180)).toFixed(1)} Z`, fill: 'rgba(239,68,68,0.45)', stroke: YM9.bad, 'stroke-width': 2.5 }, honG);
  [-108, 0, 108].forEach(ang => {
    const cx = vpx + pr * Math.cos(ang * Math.PI / 180);
    const cy = vpy + pr * Math.sin(ang * Math.PI / 180);
    const pts = regPts(cx, cy, pr, 5, ang + 180);
    E('polygon', { points: pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 2.8 }, honG);
  });
  E('circle', { cx: vpx, cy: vpy, r: 6, fill: YM9.bad }, honG);
  const gapLbl = T(honG, vpx - 66, vpy + 6, '36° GAP!', { size: 17, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(honG, 172, 134, 'CANNOT TILE FLAT! (36° gap)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(honG, 172, 160, '360° ÷ 108° = 3.33… (not whole)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('shortcut') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('sides1') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('sides2') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('divtest') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('honey') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } });

  d.pop(defG, at('defreg') + 0.06, end('defreg') + 0.15, 765, 390);
  d.pop(scG, at('shortcut') + 0.06, end('shortcut') + 0.15, 765, 390);
  d.pop(sidSt, at('sides1') + 0.06, end('sides1') + 0.15, 765, 390);
  d.pop(spdG, at('sides2') + 0.06, end('sides2') + 0.15, 765, 390);
  d.pop(divCmp, at('divtest') + 0.06, end('divtest') + 0.15, 765, 390);
  d.pop(honG, at('honey') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    fPillGs.forEach((g, i) => op(g, P(t, mid('defreg', 0.25 + i * 0.22), 0.25, linear)));
    op(oct1, P(t, mid('shortcut', 0.25), 0.28, linear));
    op(oct2, P(t, mid('shortcut', 0.56), 0.28, linear));
    sidSt.step(1 + 3 * P(t, at('sides1') + 0.2, Math.max(1.5, end('sides1') - at('sides1') - 0.6), linear));
    op(sp2, P(t, mid('sides2', 0.40), 0.3, linear));
    const gPulse = 0.55 + 0.45 * wave(t, 1.2);
    op(gapWedge, P(t, mid('honey', 0.48), 0.3, linear) * gPulse);
    op(gapLbl, P(t, mid('honey', 0.52), 0.3, linear));
  };
});
