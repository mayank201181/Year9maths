/* Scene 1: Circle sectors & perimeters.
   SHOWPIECE 1: 6-slice pizza (r = 12 cm, 60 deg = 1/6) lighting up arc 4pi, area 24pi, and
   both straight cuts (+12 +12) -> Sector formula triad + diameter warning -> ARC + TWO ARMS
   (semicircle & quarter-circle) -> Exact pi vs Rounded decimals compare -> Worked 6 cm / 120 deg
   steps + unlike-terms perimeter -> Rounded 10 cm / 72 deg wedge -> SHOWPIECE 2: Animated
   windscreen wiper & razor-thin triangles (A = 1/2 lr). */
scene('sectors', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  function sectorPath(cx, cy, r, a0Deg, a1Deg) {
    const rad = a => a * Math.PI / 180;
    const x0 = cx + r * Math.cos(rad(a0Deg)), y0 = cy + r * Math.sin(rad(a0Deg));
    const x1 = cx + r * Math.cos(rad(a1Deg)), y1 = cy + r * Math.sin(rad(a1Deg));
    const sweep = ((a1Deg - a0Deg) % 360 + 360) % 360;
    const lg = sweep > 180 ? 1 : 0;
    return `M${cx.toFixed(1)},${cy.toFixed(1)} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${lg} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`;
  }
  function arcPath(cx, cy, r, a0Deg, a1Deg) {
    const rad = a => a * Math.PI / 180;
    const x0 = cx + r * Math.cos(rad(a0Deg)), y0 = cy + r * Math.sin(rad(a0Deg));
    const x1 = cx + r * Math.cos(rad(a1Deg)), y1 = cy + r * Math.sin(rad(a1Deg));
    const sweep = ((a1Deg - a0Deg) % 360 + 360) % 360;
    const lg = sweep > 180 ? 1 : 0;
    return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${lg} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
  }

  // 1. SHOWPIECE 1: 6-slice pizza discovery (r = 12 cm, 60 deg = 1/6)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'PIZZA DISCOVERY:  r = 12 cm · 6 EQUAL SLICES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Full pizza circle on left cx = -180, cy = 12, r = 112
  const px = -180, py = 12, pr = 112;
  E('circle', { cx: px, cy: py, r: pr, fill: 'rgba(245,183,49,0.12)', stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, discG);
  for (let i = 0; i < 6; i++) {
    const a = i * 60 * Math.PI / 180;
    E('line', { x1: px, y1: py, x2: px + pr * Math.cos(a), y2: py + pr * Math.sin(a), stroke: 'rgba(148,163,184,0.45)', 'stroke-width': 1.8 }, discG);
  }
  // Highlighted 1/6 slice (-60 deg to 0 deg)
  const sliceArea = E('path', { d: sectorPath(px, py, pr, -60, 0), fill: 'rgba(245,183,49,0.34)', stroke: 'none' }, discG);
  const sliceArc = E('path', { d: arcPath(px, py, pr, -60, 0), fill: 'none', stroke: YM9.sky, 'stroke-width': 6, 'stroke-linecap': 'round' }, discG);
  const sliceArms = G(discG);
  E('line', { x1: px, y1: py, x2: px + pr, y2: py, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, sliceArms);
  E('line', { x1: px, y1: py, x2: px + pr * 0.5, y2: py - pr * 0.866, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, sliceArms);
  E('circle', { cx: px, cy: py, r: 4.5, fill: '#FFFFFF' }, discG);
  T(discG, px + 34, py - 14, '60°', { size: 19, weight: 800, fill: '#FFE45C' });
  T(discG, px + 62, py + 22, '12 cm', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(discG, px + 88, py - 74, '4π', { size: 22, weight: 800, fill: YM9.sky });
  T(discG, px, 158, '1 slice = 60° / 360° = 1/6', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Right 3 stacked result boxes
  const pRow1 = G(discG), pRow2 = G(discG), pRow3 = G(discG);
  E('rect', { x: -24, y: -110, width: 348, height: 80, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2.5 }, pRow1);
  T(pRow1, 150, -76, 'CURVED CRUST (Arc)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(pRow1, 150, -44, '24π ÷ 6 = 4π cm', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -24, y: -16, width: 348, height: 80, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 2.5 }, pRow2);
  T(pRow2, 150, 18, 'SLICE AREA', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pRow2, 150, 50, '144π ÷ 6 = 24π cm²', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -24, y: 78, width: 348, height: 90, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 3 }, pRow3);
  T(pRow3, 150, 112, 'TOTAL PERIMETER (Arc + 2r)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(pRow3, 150, 148, '4π + 12 + 12 = 4π + 24 cm ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 2. Sector anatomy & formulas
  const defG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, defG);
  T(defG, 0, -154, 'SECTOR FORMULAE:  FRACTION θ / 360', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left diagram: 120 deg sector
  const dx = -196, dy = 8, dr = 96;
  E('circle', { cx: dx, cy: dy, r: dr, fill: 'none', stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, defG);
  E('path', { d: sectorPath(dx, dy, dr, -120, 0), fill: 'rgba(56,189,248,0.25)', stroke: 'none' }, defG);
  E('path', { d: arcPath(dx, dy, dr, -120, 0), fill: 'none', stroke: YM9.sky, 'stroke-width': 5.5, 'stroke-linecap': 'round' }, defG);
  E('line', { x1: dx, y1: dy, x2: dx + dr, y2: dy, stroke: YM9.good, 'stroke-width': 4 }, defG);
  E('line', { x1: dx, y1: dy, x2: dx - dr * 0.5, y2: dy - dr * 0.866, stroke: YM9.good, 'stroke-width': 4 }, defG);
  E('path', { d: arcPath(dx, dy, 28, -120, 0), fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.8 }, defG);
  T(defG, dx + 14, dy - 28, 'θ', { size: 22, weight: 800, fill: '#FFE45C' });
  T(defG, dx + 52, dy + 22, 'r', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(defG, dx + 68, dy - 78, 'Arc l', { size: 20, weight: 800, fill: YM9.sky });
  T(defG, dx, 134, 'Fraction = θ / 360°', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Right formula boxes
  E('rect', { x: -42, y: -108, width: 368, height: 76, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, defG);
  T(defG, 142, -74, 'Arc length:  l = (θ / 360) × 2πr', { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(defG, 142, -46, '(equivalently (θ / 360) × πd)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -42, y: -18, width: 368, height: 76, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, defG);
  T(defG, 142, 16, 'Sector area:  A = (θ / 360) × πr²', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(defG, 142, 44, 'Same fraction θ / 360 of full circle!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -42, y: 74, width: 368, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, defG);
  T(defG, 142, 108, 'DIAMETER TRAP CHECK!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(defG, 142, 140, 'Diameter d?  Write r = d ÷ 2 FIRST!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. ARC + TWO ARMS (semicircle & quarter-circle)
  const perimG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, perimG);
  T(perimG, 0, -152, 'MEMORY HOOK:  ARC + TWO ARMS  (l + 2r)', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  // Left: Semicircle
  E('rect', { x: -324, y: -114, width: 306, height: 224, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.6 }, perimG);
  T(perimG, -171, -80, 'SEMICIRCLE  (180°)', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('path', { d: 'M-251,20 A80,80 0 0 1 -91,20 Z', fill: 'rgba(56,189,248,0.22)' }, perimG);
  E('path', { d: 'M-251,20 A80,80 0 0 1 -91,20', fill: 'none', stroke: YM9.sky, 'stroke-width': 5 }, perimG);
  E('line', { x1: -251, y1: 20, x2: -91, y2: 20, stroke: YM9.good, 'stroke-width': 5 }, perimG);
  T(perimG, -171, -18, 'Arc = πr', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(perimG, -171, 46, 'Diameter = 2r', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(perimG, -171, 88, 'P = πr + 2r', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right: Quarter-circle
  E('rect', { x: 18, y: -114, width: 306, height: 224, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: YM9.violet, 'stroke-width': 2.6 }, perimG);
  T(perimG, 171, -80, 'QUARTER-CIRCLE  (90°)', { size: 20, weight: 800, anchor: 'middle', fill: YM9.violet });
  E('path', { d: 'M126,26 L216,26 A90,90 0 0 0 126,-64 Z', fill: 'rgba(167,139,250,0.22)' }, perimG);
  E('path', { d: 'M216,26 A90,90 0 0 0 126,-64', fill: 'none', stroke: YM9.sky, 'stroke-width': 5 }, perimG);
  E('line', { x1: 126, y1: 26, x2: 216, y2: 26, stroke: YM9.good, 'stroke-width': 5 }, perimG);
  E('line', { x1: 126, y1: 26, x2: 126, y2: -64, stroke: YM9.good, 'stroke-width': 5 }, perimG);
  E('polyline', { points: '126,10 142,10 142,26', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2 }, perimG);
  T(perimG, 198, -28, '½πr', { size: 18, weight: 800, fill: YM9.sky });
  T(perimG, 171, 48, 'r + r = 2r', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(perimG, 171, 88, 'P = ½πr + 2r', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(perimG, 0, 152, 'Trace every edge with your finger: curved arc + BOTH straight radii!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Exact pi vs Rounded decimals compare
  const fmtCmp = ym9Compare(d.fg,
    { title: 'EXACT IN TERMS OF π', col: YM9.sky,
      body: '•  Simplify **θ/360** first\n   (120/360 = **1/3**, 72/360 = **1/5**)\n•  Keep **π** as a symbol\n•  NEVER merge unlike terms:\n   **4π + 12 ≠ 16π**!' },
    { title: 'ROUNDED DECIMALS', col: YM9.good,
      body: '•  Press calculator **π** button\n•  NEVER substitute **3.14**!\n•  Keep full accuracy through\n   every middle step\n•  Round **ONLY** on the final line!' },
    { w: 720 });

  // 5. Worked Example 1a: r = 6 cm, 120 deg
  const ex1St = ym9Steps(d.fg, 'WORKED EXAMPLE:  r = 6 cm · θ = 120°', [
    ['1. FRACTION', '120 / 360  =  **1 / 3**  of the full circle'],
    ['2. ARC', '(1/3) × 2 × π × 6  =  **4π cm**'],
    ['3. AREA', '(1/3) × π × 6²  =  (1/3) × 36π  =  **12π cm²**'],
  ], { w: 720, stroke: YM9.violet });

  // 6. Worked Example 1b: exact perimeter
  const ex1Per = ym9Card(d.fg,
    '**EXACT TOTAL PERIMETER (r = 6 cm, 120°):**\n•  Curved arc = **4π cm**   ·   Two straight radii = **6 + 6 = 12 cm**\n•  Total Perimeter = **4π + 12 cm**   ✓\n•  NEVER write **16π** — **4π** and **12** are unlike terms!   ✗',
    { w: 700, size: 24, stroke: YM9.good, icon: 'tick', tab: 'KEEP SEPARATE!', tabCol: '#0F766E', boldFill: '#56D69B' });

  // 7. Worked Example 2: rounded r = 10 cm, 72 deg
  const ex2G = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, ex2G);
  T(ex2G, 0, -152, 'ROUNDED PERIMETER:  r = 10 cm · θ = 72°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left wedge (72 deg)
  const wx = -206, wy = 24, wr = 98;
  E('path', { d: sectorPath(wx, wy, wr, -72, 0), fill: 'rgba(56,189,248,0.26)' }, ex2G);
  E('path', { d: arcPath(wx, wy, wr, -72, 0), fill: 'none', stroke: YM9.sky, 'stroke-width': 5.5 }, ex2G);
  E('line', { x1: wx, y1: wy, x2: wx + wr, y2: wy, stroke: YM9.good, 'stroke-width': 4.5 }, ex2G);
  E('line', { x1: wx, y1: wy, x2: wx + wr * Math.cos(-72 * Math.PI / 180), y2: wy + wr * Math.sin(-72 * Math.PI / 180), stroke: YM9.good, 'stroke-width': 4.5 }, ex2G);
  T(ex2G, wx + 28, wy - 14, '72°', { size: 19, weight: 800, fill: '#FFE45C' });
  T(ex2G, wx + 52, wy + 24, '10 cm', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(ex2G, wx + 84, wy - 64, '4π', { size: 20, weight: 800, fill: YM9.sky });
  T(ex2G, wx, 134, '72 / 360 = 1 / 5', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Right worked steps
  const ex2S1 = G(ex2G), ex2S2 = G(ex2G), ex2S3 = G(ex2G);
  E('rect', { x: -48, y: -110, width: 374, height: 74, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.2 }, ex2S1);
  T(ex2S1, 139, -78, 'Arc = (1/5) × 2π × 10 = 4π', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(ex2S1, 139, -50, '≈ 12.56637… cm (calculator π)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -48, y: -22, width: 374, height: 74, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.2 }, ex2S2);
  T(ex2S2, 139, 10, 'Add 2 radii:  4π + 10 + 10', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ex2S2, 139, 38, '= 4π + 20 ≈ 32.56637… cm', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -48, y: 66, width: 374, height: 82, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 3 }, ex2S3);
  T(ex2S3, 139, 102, 'Round last to 1 d.p.:', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ex2S3, 139, 134, 'Perimeter = 32.6 cm  ✓', { size: 25, weight: 800, anchor: 'middle', fill: YM9.good });

  // 8. SHOWPIECE 2: Razor-thin triangles (A = 1/2 lr) + Animated windscreen wiper
  const worldG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, worldG);
  T(worldG, 0, -152, 'WHY IT WORKS & REAL-WORLD SECTORS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Razor-thin triangles fan -> A = 1/2 l r
  E('rect', { x: -326, y: -116, width: 306, height: 274, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: YM9.violet, 'stroke-width': 2.5 }, worldG);
  T(worldG, -173, -82, 'THIN-TRIANGLE PROOF', { size: 19, weight: 800, anchor: 'middle', fill: YM9.violet });
  for (let i = 0; i < 6; i++) {
    const a0 = -150 + i * 20, a1 = a0 + 20;
    E('path', { d: sectorPath(-173, 66, 108, a0, a1), fill: i % 2 ? 'rgba(167,139,250,0.34)' : 'rgba(56,189,248,0.28)', stroke: '#CBD5E1', 'stroke-width': 1.5 }, worldG);
  }
  T(worldG, -173, 102, 'Base sum = arc l  ·  Height = r', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(worldG, -173, 138, 'Area = ½ × l × r  ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right: Animated windscreen wiper sweeping sector
  E('rect', { x: 14, y: -116, width: 312, height: 274, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, worldG);
  T(worldG, 170, -82, 'WINDSCREEN WIPER & RADAR', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Car windscreen frame
  E('path', { d: 'M56,64 L82,-42 L258,-42 L284,64 Z', fill: 'rgba(15,23,42,0.8)', stroke: '#64748B', 'stroke-width': 3 }, worldG);
  const sweepPath = E('path', { d: sectorPath(170, 62, 100, -155, -25), fill: 'rgba(56,189,248,0.24)', stroke: YM9.sky, 'stroke-width': 2 }, worldG);
  const blade = E('line', { x1: 170, y1: 62, x2: 260, y2: 20, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, worldG);
  E('circle', { cx: 170, cy: 62, r: 6, fill: '#FFFFFF' }, worldG);
  T(worldG, 170, 102, 'Glass cleared = (θ/360)πr²', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(worldG, 170, 138, 'Exact sector engineering!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('def') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('perim') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('formats') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('work1a') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('work1b') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'smug' } } })
    .shot(at('work2') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('world') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(defG, at('def') + 0.06, end('def') + 0.15, 765, 390);
  d.pop(perimG, at('perim') + 0.06, end('perim') + 0.15, 765, 390);
  d.pop(fmtCmp, at('formats') + 0.06, end('formats') + 0.15, 765, 390);
  d.pop(ex1St, at('work1a') + 0.06, end('work1a') + 0.15, 765, 385);
  d.pop(ex1Per, at('work1b') + 0.06, end('work1b') + 0.15, 765, 385);
  d.pop(ex2G, at('work2') + 0.06, end('work2') + 0.15, 765, 390);
  d.pop(worldG, at('world') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(sliceArc, P(t, mid('disc', 0.22), 0.25, linear));
    op(pRow1, P(t, mid('disc', 0.22), 0.28, linear));
    op(sliceArea, P(t, mid('disc', 0.48), 0.28, linear));
    op(pRow2, P(t, mid('disc', 0.48), 0.28, linear));
    op(sliceArms, P(t, mid('disc', 0.62), 0.28, linear));
    op(pRow3, P(t, mid('disc', 0.62), 0.28, linear));
    ex1St.step(1 + 2 * P(t, at('work1a') + 0.2, Math.max(1.2, end('work1a') - at('work1a') - 0.6), linear));
    op(ex2S1, P(t, mid('work2', 0.15), 0.25, linear));
    op(ex2S2, P(t, mid('work2', 0.40), 0.25, linear));
    op(ex2S3, P(t, mid('work2', 0.60), 0.28, linear));
    // Wiper blade oscillation
    const wAng = S.reduce ? -65 : lerp(-150, -30, wave(t, 2.6));
    const wrad = wAng * Math.PI / 180;
    attr(blade, 'x2', 170 + 98 * Math.cos(wrad));
    attr(blade, 'y2', 62 + 98 * Math.sin(wrad));
    attr(sweepPath, 'd', sectorPath(170, 62, 98, -155, Math.max(-145, wAng)));
  };
});
