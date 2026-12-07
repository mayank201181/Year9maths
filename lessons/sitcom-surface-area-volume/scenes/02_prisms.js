/* Scene 2: Prisms & unrolled cylinders.
   SHOWPIECE 1: 3D soup can whose label peels and unrolls into a 2pi r x h rectangle (CSA = 2pi r h) ->
   Uniform cross-section prism slicer & master rules -> Closed vs Open-topped cylinder ym9Compare ->
   SHOWPIECE 2: 3D right-angled triangular prism (6, 8, 10 cm, L = 12 cm) for Volume 288 cm^3 ->
   Triangular prism Total SA shortcut (336 cm^2) -> Closed cylinder worked steps (r=4, h=10 -> 160pi, 112pi) ->
   Packaging optimisation (330 ml can) & unit check. */
scene('prisms', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Soup can unrolling into rectangle 2pi r x h
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'SOUP-CAN DISCOVERY:  UNROLL THE LABEL!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: 3D cylinder (cx=-218, top y=-76, bot y=82, rx=62, ry=19)
  E('path', { d: 'M-280,-76 L-280,82 A62,19 0 0 0 -156,82 L-156,-76 Z', fill: 'rgba(245,183,49,0.22)', stroke: '#E2E8F0', 'stroke-width': 2.8 }, discG);
  E('ellipse', { cx: -218, cy: 82, rx: 62, ry: 19, fill: 'none', stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, discG);
  E('ellipse', { cx: -218, cy: -76, rx: 62, ry: 19, fill: 'rgba(56,189,248,0.30)', stroke: YM9.sky, 'stroke-width': 2.8 }, discG);
  E('line', { x1: -218, y1: -76, x2: -156, y2: -76, stroke: YM9.sky, 'stroke-width': 3 }, discG);
  E('circle', { cx: -218, cy: -76, r: 3.5, fill: '#FFFFFF' }, discG);
  T(discG, -187, -86, 'r', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('line', { x1: -138, y1: -76, x2: -138, y2: 82, stroke: YM9.good, 'stroke-width': 2.6 }, discG);
  T(discG, -124, 10, 'h', { size: 21, weight: 800, fill: YM9.good });
  T(discG, -218, 134, 'Rim = 2πr', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Unroll arrow
  const uArr = arrow(discG, -96, 4, -22, 4, { color: '#FFE45C', width: 4.5 });
  T(discG, -59, -14, 'unroll', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right: Unrolled rectangle (grows smoothly in width!)
  const rectBox = E('rect', { x: 2, y: -76, width: 286, height: 158, rx: 8, fill: 'rgba(245,183,49,0.22)', stroke: '#FFE45C', 'stroke-width': 3.2 }, discG);
  const rectLbl = G(discG);
  T(rectLbl, 145, -88, 'Width = circumference = 2πr', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(rectLbl, 304, 10, 'h', { size: 22, weight: 800, fill: YM9.good });
  T(rectLbl, 145, -4, 'FLAT RECTANGLE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rectLbl, 145, 36, 'CSA = 2πr × h = 2πrh', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rectLbl, 145, 136, 'Curved wall area = 2πrh  ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Prism definition & master rules
  const prismG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, prismG);
  T(prismG, 0, -152, 'MASTER PRISM RULES:  UNIFORM CROSS-SECTION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: 3D pentagonal/trapezoidal prism with matching slices
  E('polygon', { points: '-308,42 -276,-48 -188,-48 -164,42', fill: 'rgba(56,189,248,0.34)', stroke: YM9.sky, 'stroke-width': 3 }, prismG);
  E('polygon', { points: '-276,-48 -188,-48 -134,-86 -222,-86', fill: 'rgba(148,163,184,0.18)', stroke: '#CBD5E1', 'stroke-width': 2.2 }, prismG);
  E('polygon', { points: '-188,-48 -164,42 -110,4 -134,-86', fill: 'rgba(148,163,184,0.12)', stroke: '#CBD5E1', 'stroke-width': 2.2 }, prismG);
  // Dashed matching middle slice
  const sliceL = E('polygon', { points: '-281,23 -249,-67 -161,-67 -137,23', fill: 'rgba(86,214,155,0.22)', stroke: YM9.good, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, prismG);
  T(prismG, -236, 8, 'A', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prismG, -118, 42, 'Length', { size: 17, weight: 800, fill: '#FFE45C' });
  T(prismG, -214, 108, 'Every parallel slice is identical!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right formula cards
  E('rect', { x: -48, y: -112, width: 376, height: 80, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2.5 }, prismG);
  T(prismG, 140, -78, 'VOLUME OF ANY PRISM', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(prismG, 140, -46, 'V = cross-sectional area × length', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -48, y: -16, width: 376, height: 92, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, prismG);
  T(prismG, 140, 16, 'TOTAL SURFACE AREA SHORTCUT', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(prismG, 140, 44, '2 × (cross-section area)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prismG, 140, 68, '+ (cross-section perimeter) × length', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -48, y: 90, width: 376, height: 64, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: YM9.violet, 'stroke-width': 2.2 }, prismG);
  T(prismG, 140, 129, 'Cuboid SA = 2(lw + lh + wh)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.violet });

  // 3. Closed vs Open-topped cylinder compare
  const cylCmp = ym9Compare(d.fg,
    { title: 'CLOSED CYLINDER (2 LIDS)', col: YM9.sky,
      body: '•  Volume:  **V = πr²h**\n•  Two circular ends:  **2πr²**\n•  Curved wall:  **2πrh**\n•  Total SA:\n   **2πr² + 2πrh**' },
    { title: 'OPEN-TOPPED TANK / GLASS', col: YM9.gold,
      body: '•  Volume is still:  **V = πr²h**\n•  ONLY **ONE** circular base:  **πr²**\n•  Curved wall:  **2πrh**\n•  Total SA:\n   **πr² + 2πrh**  (no top lid!)' },
    { w: 720 });

  // 4. SHOWPIECE 2: Triangular prism (6, 8, 10 cm; L = 12 cm) Volume
  const tri1G = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, tri1G);
  T(tri1G, 0, -158, 'TRIANGULAR PRISM:  VOLUME = 288 cm³', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 3D right triangular prism on left
  // Front triangle: right angle at (-286, 86), top (-286, -42) [8 cm], right (-190, 86) [6 cm], hyp (-286,-42)->(-190,86) [10 cm]
  // Back offset (+106, -54): (-180, 32), (-180, -96), (-84, 32)
  E('polygon', { points: '-286,-42 -190,86 -84,32 -180,-96', fill: 'rgba(148,163,184,0.18)', stroke: '#CBD5E1', 'stroke-width': 2.2 }, tri1G);
  E('line', { x1: -286, y1: 86, x2: -180, y2: 32, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, tri1G);
  E('line', { x1: -180, y1: -96, x2: -180, y2: 32, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, tri1G);
  E('line', { x1: -180, y1: 32, x2: -84, y2: 32, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, tri1G);
  const frontTri = E('polygon', { points: '-286,86 -286,-42 -190,86', fill: 'rgba(56,189,248,0.34)', stroke: YM9.sky, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, tri1G);
  E('polyline', { points: '-286,68 -268,68 -268,86', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2.2 }, tri1G);
  T(tri1G, -300, 26, '8 cm', { size: 19, weight: 800, anchor: 'end', fill: YM9.good });
  T(tri1G, -238, 112, '6 cm', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(tri1G, -220, 8, '10 cm', { size: 18, weight: 800, fill: YM9.bad });
  T(tri1G, -124, 80, '12 cm', { size: 20, weight: 800, fill: '#FFE45C' });
  // Right calculation stack
  const t1A = G(tri1G), t1V = G(tri1G);
  E('rect', { x: -34, y: -110, width: 358, height: 112, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2.5 }, t1A);
  T(t1A, 145, -76, '1. CROSS-SECTION (Right Triangle)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(t1A, 145, -42, 'A = ½ × 6 × 8 = 24 cm²', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(t1A, 145, -12, 'Use perpendicular 6 & 8 — NOT 10!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -34, y: 20, width: 358, height: 114, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 3 }, t1V);
  T(t1V, 145, 54, '2. VOLUME = Area × Length', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(t1V, 145, 92, 'V = 24 × 12 = 288 cm³  ✓', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(t1V, 145, 122, '(Remember the ½ in the triangle!)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Triangular prism Total SA steps
  const tri2St = ym9Steps(d.fg, 'TRIANGULAR PRISM TOTAL SURFACE AREA', [
    ['1. ENDS', '2 identical triangles = 2 × 24 = **48 cm²**'],
    ['2. PERIMETER', 'Triangle perimeter = 6 + 8 + 10 = **24 cm**'],
    ['3. SIDES', '3 side rectangles = 24 × 12 = **288 cm²**'],
    ['4. TOTAL SA', '48 + 288  =  **336 cm²**  ✓'],
  ], { w: 720, stroke: YM9.gold });

  // 6. Closed cylinder worked example (r = 4 cm, h = 10 cm)
  const cyl1St = ym9Steps(d.fg, 'CLOSED CYLINDER:  r = 4 cm · h = 10 cm', [
    ['1. VOLUME', 'V = π × 4² × 10  =  **160π cm³**'],
    ['2. TWO ENDS', '2πr² = 2 × π × 4²  =  **32π cm²**'],
    ['3. CURVED', '2πrh = 2 × π × 4 × 10  =  **80π cm²**'],
    ['4. TOTAL SA', '32π + 80π  =  **112π cm²**  ✓'],
  ], { w: 720, stroke: YM9.sky });

  // 7. Real-world packaging & unit check
  const worldC = ym9Card(d.fg,
    '**PACKAGING OPTIMISATION & UNIT CHECK:**\n•  Drink factories minimise aluminium **2πr² + 2πrh** for a fixed **330 ml** (**330 cm³**) can to cut metal waste!\n•  **Golden rule:** check EVERY dimension is in the **exact same unit** before multiplying!',
    { w: 700, size: 24, stroke: YM9.good, icon: 'tick', tab: 'REAL-WORLD MATHS', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('prism') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('cyl') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('tri1') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('tri2') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('cyl1') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('world') - 0.05, { set: 'room', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'smug' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(prismG, at('prism') + 0.06, end('prism') + 0.15, 765, 390);
  d.pop(cylCmp, at('cyl') + 0.06, end('cyl') + 0.15, 765, 390);
  d.pop(tri1G, at('tri1') + 0.06, end('tri1') + 0.15, 765, 390);
  d.pop(tri2St, at('tri2') + 0.06, end('tri2') + 0.15, 765, 390);
  d.pop(cyl1St, at('cyl1') + 0.06, end('cyl1') + 0.15, 765, 390);
  d.pop(worldC, at('world') + 0.06, Infinity, 765, 385);

  return t => {
    d.upd(t);
    const uP = P(t, mid('disc', 0.28), 0.75, easeOut);
    uArr.set(P(t, mid('disc', 0.18), 0.35, easeOut));
    attr(rectBox, 'width', Math.max(8, 286 * uP));
    op(rectLbl, P(t, mid('disc', 0.50), 0.3, linear));
    op(sliceL, P(t, mid('prism', 0.25), 0.35, linear));
    op(frontTri, 0.5 + 0.5 * P(t, mid('tri1', 0.25), 0.3, linear));
    op(t1A, P(t, mid('tri1', 0.25), 0.28, linear));
    op(t1V, P(t, mid('tri1', 0.62), 0.28, linear));
    tri2St.step(1 + 3 * P(t, at('tri2') + 0.2, Math.max(1.4, end('tri2') - at('tri2') - 0.6), linear));
    cyl1St.step(1 + 3 * P(t, at('cyl1') + 0.2, Math.max(1.4, end('cyl1') - at('cyl1') - 0.6), linear));
  };
});
