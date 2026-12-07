/* Scene 5: Accuracy & error intervals.
   SHOWPIECE 1: Animated ruler + number line for 14 cm (13.5 <= x < 14.5) with filled vs open circle ->
   Magnifier showing why 14.49 fails (14.499 still rounds to 14) -> 3-step rounding-unit halving table ->
   Worked plank (18 cm -> 17.5 <= L < 18.5) & parcel (4.6 kg -> 4.55 <= m < 4.65) ->
   Worked s.f. concert (30,000 to 1 s.f. -> 25,000 <= N < 35,000) + 400 contrast ->
   SHOWPIECE 2: Rounded vs Truncated stopwatch (6.3 <= t < 6.4) -> Combining bounds (max/min sum, max diff) ->
   CNC jet-engine bolt tolerance showcase (12.45 <= d < 12.55 mm). */
scene('bounds', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Ruler & Number Line (14 cm to nearest cm -> 13.5 <= x < 14.5)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'PENCIL LENGTH = 14 cm  (TO THE NEAREST cm)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylized pencil above number line
  E('rect', { x: -290, y: -120, width: 280, height: 22, rx: 4, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2 }, discG);
  E('polygon', { points: '-10,-120 14,-109 -10,-98', fill: '#FDE68A', stroke: '#FFFFFF', 'stroke-width': 2 }, discG);
  E('polygon', { points: '4,-113 14,-109 4,-105', fill: '#0F172A' }, discG);
  T(discG, -150, -103, 'Measured ≈ 14 cm', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Number line across middle (y = 24)
  E('line', { x1: -310, y1: 24, x2: 310, y2: 24, stroke: '#94A3B8', 'stroke-width': 3 }, discG);
  const ticks = [[-240, '13'], [-120, '13.5'], [0, '14'], [120, '14.5'], [240, '15']];
  ticks.forEach(([x, lbl]) => {
    E('line', { x1: x, y1: 12, x2: x, y2: 36, stroke: '#E2E8F0', 'stroke-width': lbl === '14' ? 3.5 : 2.2 }, discG);
    T(discG, x, 62, lbl, { size: 21, weight: 800, anchor: 'middle', fill: lbl === '13.5' ? YM9.good : lbl === '14.5' ? YM9.bad : '#FFFFFF' });
  });
  // Animated interval bar + endpoints
  const intBar = E('line', { x1: -120, y1: -26, x2: 120, y2: -26, stroke: YM9.sky, 'stroke-width': 7, 'stroke-linecap': 'round' }, discG);
  const lbDot = G(discG), ubDot = G(discG);
  E('line', { x1: -120, y1: -26, x2: -120, y2: 24, stroke: YM9.good, 'stroke-width': 2, 'stroke-dasharray': '4 4' }, lbDot);
  E('circle', { cx: -120, cy: -26, r: 10, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2.5 }, lbDot);
  T(lbDot, -120, -48, '− 0.5  (LB · ≤)', { size: 17, weight: 800, anchor: 'middle', fill: YM9.good });
  E('line', { x1: 120, y1: -26, x2: 120, y2: 24, stroke: YM9.bad, 'stroke-width': 2, 'stroke-dasharray': '4 4' }, ubDot);
  E('circle', { cx: 120, cy: -26, r: 10, fill: '#0F172A', stroke: YM9.bad, 'stroke-width': 4 }, ubDot);
  T(ubDot, 120, -48, '+ 0.5  (UB · <)', { size: 17, weight: 800, anchor: 'middle', fill: YM9.bad });
  // Bottom interval banner
  const intBan = G(discG);
  E('rect', { x: -250, y: 96, width: 500, height: 68, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 3 }, intBan);
  T(intBan, 0, 140, '13.5  ≤  x  <  14.5', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Why NEVER 14.49?
  const whyG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -152, 'WHY NEVER WRITE 14.49 AS THE UPPER BOUND?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Zoomed strip 14.48 .. 14.50
  E('rect', { x: -322, y: -112, width: 644, height: 112, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: YM9.sky, 'stroke-width': 2.5 }, whyG);
  T(whyG, -200, -64, '14.49  ✗', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(whyG, -86, -64, '<', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(whyG, 24, -64, '14.499  ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });
  T(whyG, 134, -64, '<', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(whyG, 218, -64, '14.5 (→ 15)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(whyG, 0, -22, '14.499 is BIGGER than 14.49 — and STILL rounds down to 14!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Two dot legend boxes
  E('rect', { x: -322, y: 22, width: 308, height: 132, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 2.5 }, whyG);
  E('circle', { cx: -272, cy: 76, r: 12, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2.5 }, whyG);
  T(whyG, -148, 68, 'FILLED DOT  (≤)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(whyG, -148, 102, '13.5 IS included', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(whyG, -148, 130, '(13.5 rounds UP to 14)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 14, y: 22, width: 308, height: 132, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: YM9.bad, 'stroke-width': 2.5 }, whyG);
  E('circle', { cx: 64, cy: 76, r: 12, fill: '#0F172A', stroke: YM9.bad, 'stroke-width': 4 }, whyG);
  T(whyG, 188, 68, 'OPEN DOT  (<)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(whyG, 188, 102, '14.5 is EXCLUDED', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(whyG, 188, 130, '(14.5 rounds UP to 15!)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. 3-step rounding-unit halving table
  const stpG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, stpG);
  T(stpG, 0, -152, '3-STEP RULE:  FIND UNIT u · HALVE IT · LB ≤ x < UB', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rRows = [
    ['Nearest whole (1)', 'u = 1', 'e = ± 0.5'],
    ['Nearest 10', 'u = 10', 'e = ± 5'],
    ['1 decimal place (1 d.p.)', 'u = 0.1', 'e = ± 0.05'],
    ['2 decimal places (2 d.p.)', 'u = 0.01', 'e = ± 0.005'],
  ];
  rRows.forEach((row, idx) => {
    const y = -94 + idx * 62;
    E('rect', { x: -326, y: y - 24, width: 652, height: 50, rx: 10, fill: idx % 2 ? 'rgba(30,41,59,0.78)' : 'rgba(30,41,59,0.96)', stroke: '#334155', 'stroke-width': 1.5 }, stpG);
    T(stpG, -304, y + 8, row[0], { size: 20, weight: 800, fill: '#FFFFFF' });
    T(stpG, 40, y + 8, row[1], { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
    T(stpG, 218, y + 8, row[2], { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  });
  E('rect', { x: -326, y: 132, width: 652, height: 46, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.2 }, stpG);
  T(stpG, 0, 162, 'LB = measured − e   ·   UB = measured + e   ⇒   LB ≤ x < UB', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Worked plank (18 cm) & parcel (4.6 kg)
  const w1G = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, w1G);
  T(w1G, 0, -146, 'WORKED EXAMPLES:  NEAREST cm  &  1 d.p.', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top: Plank L = 18 cm
  E('rect', { x: -324, y: -108, width: 648, height: 118, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: YM9.sky, 'stroke-width': 2.5 }, w1G);
  T(w1G, 0, -74, 'Plank L = 18 cm  (nearest cm):   u = 1  →  e = ± 0.5', { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(w1G, 0, -38, '18 − 0.5 = 17.5    ·    18 + 0.5 = 18.5', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(w1G, 0, -4, '17.5 ≤ L < 18.5  ✓', { size: 25, weight: 800, anchor: 'middle', fill: YM9.good });
  // Bottom: Parcel m = 4.6 kg (1 d.p.)
  E('rect', { x: -324, y: 28, width: 648, height: 126, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: YM9.gold, 'stroke-width': 2.5 }, w1G);
  T(w1G, 0, 62, 'Parcel m = 4.6 kg  (1 d.p.):   u = 0.1  →  e = ± 0.05', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(w1G, 0, 98, '4.6 − 0.05 = 4.55    ·    4.6 + 0.05 = 4.65', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(w1G, 0, 134, '4.55 ≤ m < 4.65  (Lower Bound = 4.55 kg ✓)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });

  // 5. Worked significant figures (30,000 to 1 s.f. + 400 contrast)
  const w2St = ym9Steps(d.fg, 'SIGNIFICANT FIGURES:  N = 30,000  (1 s.f.)', [
    ['1. COLUMN', '1st s.f. is in ten-thousands  ⇒  unit **u = 10,000**'],
    ['2. HALVE', 'Half of 10,000  =  **± 5,000**'],
    ['3. INTERVAL', '**25,000 ≤ N < 35,000**  ✓'],
    ['WATCH 400!', '400 (1 s.f.) → **± 50**   ·   400 (2 s.f.) → **± 5**!'],
  ], { w: 720, stroke: YM9.violet });

  // 6. SHOWPIECE 2: Rounded vs Truncated stopwatch (6.3 s to 1 d.p.)
  const truncCmp = ym9Compare(d.fg,
    { title: 'ROUNDED TO 1 d.p. (6.3 s)', col: YM9.sky,
      body: '•  Rounding unit = **0.1 s**\n•  Half-unit = **± 0.05 s**\n•  Goes both below & above:\n   **6.25 ≤ t < 6.35**' },
    { title: 'TRUNCATED TO 1 d.p. (6.3 s)', col: YM9.gold,
      body: '•  Digits **CHOPPED OFF** (no rounding!)\n•  6.29 chops to **6.2**, NOT 6.3!\n•  True time starts at **6.3**:\n   **6.3 ≤ t < 6.4**  (never 6.25!)' },
    { w: 720 });

  // 7. Combining bounds (sum & difference)
  const combC = ym9Card(d.fg,
    '**COMBINING BOUNDS (SUMS & DIFFERENCES):**\n•  **Maximum sum** = **UB₁ + UB₂**   (biggest + biggest)\n•  **Minimum sum** = **LB₁ + LB₂**   (smallest + smallest)\n•  **Maximum difference** = **UB₁ − LB₂**   (biggest − smallest!)',
    { w: 700, size: 25, stroke: YM9.good, icon: 'tick', tab: 'BOUND ARITHMETIC', tabCol: '#0F766E', boldFill: '#FFE45C' });

  // 8. Real-world CNC jet-engine bolt tolerance
  const worldG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, worldG);
  T(worldG, 0, -146, 'AEROSPACE CNC TOLERANCE:  JET-ENGINE BOLT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylized steel bolt silhouette
  E('rect', { x: -245, y: -84, width: 76, height: 108, rx: 8, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3 }, worldG);
  E('rect', { x: -169, y: -62, width: 320, height: 64, rx: 6, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 3 }, worldG);
  for (let i = 0; i < 8; i++) E('line', { x1: -20 + i * 22, y1: -62, x2: -28 + i * 22, y2: 2, stroke: '#1E293B', 'stroke-width': 3 }, worldG);
  // Dimension arrows on bolt diameter
  E('line', { x1: 185, y1: -62, x2: 185, y2: 2, stroke: YM9.good, 'stroke-width': 3.5 }, worldG);
  T(worldG, 204, -24, 'd ≈ 12.5 mm', { size: 20, weight: 800, fill: YM9.good });
  // Tolerance banner
  E('rect', { x: -316, y: 36, width: 632, height: 68, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 3 }, worldG);
  T(worldG, 0, 80, '12.45  ≤  d  <  12.55 mm', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(worldG, -160, 146, '< 12.45 mm → rattles loose! ✗', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(worldG, 165, 146, '≥ 12.55 mm → jams tight! ✗', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('why') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'annoyed' } } })
    .shot(at('steps') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('work1') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('trunc') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('comb') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('world') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(whyG, at('why') + 0.06, end('why') + 0.15, 765, 390);
  d.pop(stpG, at('steps') + 0.06, end('steps') + 0.15, 765, 390);
  d.pop(w1G, at('work1') + 0.06, end('work1') + 0.15, 765, 390);
  d.pop(w2St, at('work2') + 0.06, end('work2') + 0.15, 765, 390);
  d.pop(truncCmp, at('trunc') + 0.06, end('trunc') + 0.15, 765, 390);
  d.pop(combC, at('comb') + 0.06, end('comb') + 0.15, 765, 385);
  d.pop(worldG, at('world') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(lbDot, P(t, mid('disc', 0.22), 0.3, linear));
    const bP = P(t, mid('disc', 0.35), 0.45, easeOut);
    attr(intBar, 'x2', lerp(-120, 120, bP));
    op(intBar, bP > 0.01 ? 1 : 0);
    op(ubDot, P(t, mid('disc', 0.50), 0.3, linear));
    op(intBan, P(t, mid('disc', 0.62), 0.3, linear));
    w2St.step(1 + 3 * P(t, at('work2') + 0.2, Math.max(1.3, end('work2') - at('work2') - 0.6), linear));
  };
});
