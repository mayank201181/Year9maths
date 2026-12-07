/* Scene 3: Pythagoras in 2D problems.
   SHOWPIECE 1: Isosceles triangle (10, 10, base 12) splitting base in half (6 + 6), striking out 10^2 - 12^2 ->
   Worked half-triangle steps: h^2 = 10^2 - 6^2 = 64 -> h = 8 cm -> Area = 48 cm^2 ->
   Coordinate distance diagram: (x1,y1) to (x2,y2) with dx and dy legs ->
   SHOWPIECE 2: Coordinate grid A(1,2) to B(7,10) with dx=6, dy=8, d=10 + pulsing game blast-radius radar ring ->
   3 real 2D applications: shorter leg (15 & 9 -> 12), rectangle diagonal, rhombus halved diagonals ->
   Golden 2D checklist card (circle c, check c biggest, keep full precision). */
scene('problems', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Isosceles triangle (10, 10, base 12) splitting base in HALF -> 6 + 6
  const iso1G = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, iso1G);
  T(iso1G, 0, -158, 'ISOSCELES TRIANGLE:  HALVE THE BASE FIRST!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Triangle centred at x=-155: base (-285, 86) to (-25, 86) [260px = 12cm], apex (-155, -88) [height 174px = 8cm]
  E('polygon', { points: '-285,86 -25,86 -155,-88', fill: 'rgba(56,189,248,0.14)', stroke: '#E2E8F0', 'stroke-width': 3.5 }, iso1G);
  // Equal side ticks
  E('line', { x1: -230, y1: -8, x2: -214, y2: 4, stroke: '#FFE45C', 'stroke-width': 3 }, iso1G);
  E('line', { x1: -80, y1: -8, x2: -96, y2: 4, stroke: '#FFE45C', 'stroke-width': 3 }, iso1G);
  T(iso1G, -248, -16, '10 cm', { size: 20, weight: 800, anchor: 'end', fill: YM9.sky });
  T(iso1G, -62, -16, '10 cm', { size: 20, weight: 800, fill: YM9.sky });
  // Dashed perpendicular height h
  const hLine = E('line', { x1: -155, y1: -88, x2: -155, y2: 86, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-dasharray': '9 6' }, iso1G);
  const hBox = E('polyline', { points: '-155,68 -137,68 -137,86', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.8 }, iso1G);
  const hLbl = T(iso1G, -138, 12, 'h', { size: 26, weight: 800, fill: YM9.good });
  // Base split 6 cm | 6 cm
  const baseHalf = G(iso1G);
  T(baseHalf, -220, 118, '6 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(baseHalf, -90, 118, '6 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(iso1G, -155, 154, 'Full base = 12 cm  →  12 ÷ 2 = 6 cm', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right warning & instruction card
  E('rect', { x: 20, y: -102, width: 306, height: 108, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.8 }, iso1G);
  T(iso1G, 173, -62, 'STEP 1: HALVE BASE', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(iso1G, 173, -20, '12 ÷ 2 = 6 cm  ✓', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 20, y: 24, width: 306, height: 108, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 2.5 }, iso1G);
  T(iso1G, 173, 62, '✗  NEVER √(10² − 12²)!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const isoStrike = strike(iso1G, 44, 54, 302, YM9.bad);
  T(iso1G, 173, 104, '100 − 144 is negative!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Worked steps on shaded right half-triangle (h = 8 cm, Area = 48 cm^2)
  const iso2St = ym9Steps(d.fg, 'HALF-TRIANGLE:  H = 10 cm, LEG = 6 cm', [
    ['1. CASE', 'Height **h** is a **shorter leg** → **SUBTRACT**!'],
    ['2. SQUARES', 'h² = 10² − 6² = 100 − 36 = **64**'],
    ['3. HEIGHT', 'h = √64 = **8 cm**   (Check: 8 < 10 ✓)'],
    ['4. AREA', 'Area = ½ × 12 × 8 = **48 cm²**  (use FULL base!)'],
  ], { w: 720, stroke: YM9.good });

  // 3. Coordinate distance general formula diagram
  const c1G = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, c1G);
  T(c1G, 0, -152, 'COORDINATE DISTANCE = PYTHAGORAS ON A GRID!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes on left
  E('line', { x1: -308, y1: 102, x2: -14, y2: 102, stroke: '#94A3B8', 'stroke-width': 2.5 }, c1G);
  E('line', { x1: -282, y1: 122, x2: -282, y2: -102, stroke: '#94A3B8', 'stroke-width': 2.5 }, c1G);
  // Points P1=(-240, 68), P2=(-60, -68)
  E('polygon', { points: '-240,68 -60,68 -60,-68', fill: 'rgba(56,189,248,0.16)', stroke: 'none' }, c1G);
  const dxL = E('line', { x1: -240, y1: 68, x2: -60, y2: 68, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-dasharray': '8 5' }, c1G);
  const dyL = E('line', { x1: -60, y1: 68, x2: -60, y2: -68, stroke: YM9.gold, 'stroke-width': 4.5, 'stroke-dasharray': '8 5' }, c1G);
  E('polyline', { points: '-76,68 -76,52 -60,52', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2.5 }, c1G);
  const hypD = E('line', { x1: -240, y1: 68, x2: -60, y2: -68, stroke: YM9.rose, 'stroke-width': 5.5, pathLength: 1, 'stroke-dasharray': '1 1' }, c1G);
  E('circle', { cx: -240, cy: 68, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, c1G);
  E('circle', { cx: -60, cy: -68, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, c1G);
  T(c1G, -244, 94, '(x₁, y₁)', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(c1G, -60, -82, '(x₂, y₂)', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(c1G, -150, 92, 'dx = |x₂ − x₁|', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(c1G, -48, 8, 'dy', { size: 20, weight: 800, fill: '#FFE45C' });
  T(c1G, -172, -16, 'd', { size: 26, weight: 800, fill: YM9.rose });
  // Right formula box
  E('rect', { x: 16, y: -96, width: 312, height: 222, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: YM9.rose, 'stroke-width': 3 }, c1G);
  T(c1G, 172, -56, 'HORIZONTAL STEP', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(c1G, 172, -26, 'dx = |x₂ − x₁|', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(c1G, 172, 16, 'VERTICAL STEP', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(c1G, 172, 46, 'dy = |y₂ − y₁|', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: 42, y1: 68, x2: 302, y2: 68, stroke: '#475569', 'stroke-width': 2 }, c1G);
  T(c1G, 172, 106, 'd = √(dx² + dy²)', { size: 27, weight: 800, anchor: 'middle', fill: YM9.rose });

  // 4. SHOWPIECE 2: Grid A(1,2) to B(7,10) with dx=6, dy=8, d=10 + pulsing game blast-radius radar!
  const c2G = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, c2G);
  T(c2G, 0, -158, 'WORKED EXAMPLE:  A(1, 2) TO B(7, 10)  +  GAME HITBOX', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid mapping: x in [0..8] -> gx = -310 + x*34; y in [0..11] -> gy = 132 - y*22
  const gx = x => -310 + x * 34, gy = y => 132 - y * 22;
  for (let x = 0; x <= 8; x++) E('line', { x1: gx(x), y1: gy(0), x2: gx(x), y2: gy(11), stroke: 'rgba(148,163,184,0.18)', 'stroke-width': 1.2 }, c2G);
  for (let y = 0; y <= 11; y += 2) E('line', { x1: gx(0), y1: gy(y), x2: gx(8), y2: gy(y), stroke: 'rgba(148,163,184,0.18)', 'stroke-width': 1.2 }, c2G);
  E('line', { x1: gx(0), y1: gy(0), x2: gx(8) + 12, y2: gy(0), stroke: '#E2E8F0', 'stroke-width': 2.5 }, c2G);
  E('line', { x1: gx(0), y1: gy(0), x2: gx(0), y2: gy(11) - 10, stroke: '#E2E8F0', 'stroke-width': 2.5 }, c2G);
  [1, 4, 7].forEach(v => T(c2G, gx(v), gy(0) + 18, String(v), { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB }));
  [2, 6, 10].forEach(v => T(c2G, gx(0) - 8, gy(v) + 5, String(v), { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB }));
  // Pulsing blast-radius circle around A(1,2)
  const radar = E('circle', { cx: gx(1), cy: gy(2), r: 100, fill: 'rgba(167,139,250,0.12)', stroke: YM9.violet, 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, c2G);
  // Right triangle legs
  E('line', { x1: gx(1), y1: gy(2), x2: gx(7), y2: gy(2), stroke: YM9.good, 'stroke-width': 4 }, c2G);
  E('line', { x1: gx(7), y1: gy(2), x2: gx(7), y2: gy(10), stroke: '#FFE45C', 'stroke-width': 4 }, c2G);
  E('polyline', { points: `${gx(7) - 14},${gy(2)} ${gx(7) - 14},${gy(2) - 14} ${gx(7)},${gy(2) - 14}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2 }, c2G);
  const segAB = E('line', { x1: gx(1), y1: gy(2), x2: gx(7), y2: gy(10), stroke: YM9.sky, 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, c2G);
  E('circle', { cx: gx(1), cy: gy(2), r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, c2G);
  E('circle', { cx: gx(7), cy: gy(10), r: 7.5, fill: YM9.rose, stroke: '#0F172A', 'stroke-width': 2 }, c2G);
  T(c2G, gx(1) + 6, gy(2) + 22, 'A(1, 2)', { size: 17, weight: 800, fill: '#FFE45C' });
  T(c2G, gx(7) - 4, gy(10) - 12, 'B(7, 10)', { size: 17, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(c2G, gx(4), gy(2) + 20, 'dx = 6', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(c2G, gx(7) + 8, gy(6), 'dy=8', { size: 17, weight: 800, fill: '#FFE45C' });
  T(c2G, gx(3.2), gy(7), 'd = 10', { size: 21, weight: 800, anchor: 'end', fill: YM9.sky });
  // Right calculation + game hitbox card
  E('rect', { x: 28, y: -112, width: 300, height: 248, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: YM9.sky, 'stroke-width': 2.5 }, c2G);
  T(c2G, 178, -74, 'dx = 7 − 1 = 6', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(c2G, 178, -40, 'dy = 10 − 2 = 8', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(c2G, 178, 2, 'd = √(6² + 8²)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(c2G, 178, 38, '= √(36 + 64) = √100', { size: 21, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(c2G, 178, 78, 'd = 10  ✓', { size: 30, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(c2G, 178, 118, 'Same maths as game hitboxes!', { size: 18, weight: 700, anchor: 'middle', fill: YM9.violet, font: FB });

  // 5. Three real 2D applications: Ladder/Shorter leg (15, 9 -> 12), Rectangle diagonal, Rhombus
  const shG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, shG);
  T(shG, 0, -152, 'CLASSIC 2D PYTHAGORAS APPLICATIONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sh1 = G(shG), sh2 = G(shG), sh3 = G(shG);
  // Tile 1: Ladder / Shorter leg 15 & 9 -> 12
  E('rect', { x: -328, y: -112, width: 206, height: 248, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.5 }, sh1);
  T(sh1, -225, -80, 'SHORTER LEG', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  E('polygon', { points: '-295,46 -170,46 -170,-48', fill: 'rgba(86,214,155,0.16)', stroke: '#E2E8F0', 'stroke-width': 2.5 }, sh1);
  T(sh1, -245, -14, '15', { size: 20, weight: 800, fill: YM9.sky });
  T(sh1, -156, 6, '9', { size: 20, weight: 800, fill: '#FFE45C' });
  T(sh1, -232, 72, 'a = √(15² − 9²)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sh1, -225, 108, '= √144 = 12 cm', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });

  // Tile 2: Rectangle diagonal
  E('rect', { x: -103, y: -112, width: 206, height: 248, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, sh2);
  T(sh2, 0, -80, 'RECTANGLES', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: -72, y: -44, width: 144, height: 88, fill: 'rgba(56,189,248,0.14)', stroke: '#E2E8F0', 'stroke-width': 2.5 }, sh2);
  E('line', { x1: -72, y1: 44, x2: 72, y2: -44, stroke: '#FFE45C', 'stroke-width': 4 }, sh2);
  E('polyline', { points: '56,44 56,28 72,28', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2 }, sh2);
  T(sh2, 0, 74, 'Diagonal = H', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sh2, 0, 108, 'd = √(L² + W²)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });

  // Tile 3: Rhombus (halve BOTH diagonals!)
  E('rect', { x: 122, y: -112, width: 206, height: 248, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.rose, 'stroke-width': 2.5 }, sh3);
  T(sh3, 225, -80, 'RHOMBUS', { size: 19, weight: 800, anchor: 'middle', fill: YM9.rose });
  E('polygon', { points: '225,-52 295,0 225,52 155,0', fill: 'rgba(240,106,138,0.16)', stroke: '#E2E8F0', 'stroke-width': 2.5 }, sh3);
  E('line', { x1: 155, y1: 0, x2: 295, y2: 0, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, sh3);
  E('line', { x1: 225, y1: -52, x2: 225, y2: 52, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, sh3);
  E('polyline', { points: '225,-12 237,-12 237,0', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2 }, sh3);
  T(sh3, 225, 80, 'HALVE BOTH', { size: 20, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(sh3, 225, 110, 'diagonals at 90°!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(shG, 0, 166, 'Spot the hidden 90° angle — then add for H or subtract for a shorter leg!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 6. Golden 2D precision card
  const cPrec = ym9Card(d.fg,
    '**GOLDEN 2D PYTHAGORAS HABITS:**\n•  **Circle hypotenuse c FIRST** so it always sits alone\n•  **Halve** isosceles bases & rhombus diagonals BEFORE squaring\n•  Check **c > both legs** immediately after square-rooting\n•  Keep **full calculator precision** — round ONLY at the end!',
    { w: 700, size: 24, stroke: YM9.good, icon: 'tick', tab: '2D CHECKLIST', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('isos2') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('coord1') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('coord2') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('shapes') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('prec') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(iso1G, at('isos1') + 0.06, end('isos1') + 0.15, 765, 390);
  d.pop(iso2St, at('isos2') + 0.06, end('isos2') + 0.15, 765, 390);
  d.pop(c1G, at('coord1') + 0.06, end('coord1') + 0.15, 770, 390);
  d.pop(c2G, at('coord2') + 0.06, end('coord2') + 0.15, 765, 390);
  d.pop(shG, at('shapes') + 0.06, end('shapes') + 0.15, 765, 390);
  d.pop(cPrec, at('prec') + 0.06, Infinity, 765, 385);

  return t => {
    d.upd(t);
    op(hLine, P(t, mid('isos1', 0.44), 0.25, linear));
    op(hBox, P(t, mid('isos1', 0.48), 0.25, linear));
    op(hLbl, P(t, mid('isos1', 0.50), 0.25, linear));
    op(baseHalf, P(t, mid('isos1', 0.56), 0.28, linear));
    isoStrike.set(P(t, mid('isos1', 0.78), 0.30, easeOut));

    iso2St.step(1 + 3 * P(t, at('isos2') + 0.2, Math.max(1.5, end('isos2') - at('isos2') - 0.6), linear));

    op(dxL, P(t, mid('coord1', 0.28), 0.25, linear));
    op(dyL, P(t, mid('coord1', 0.44), 0.25, linear));
    hypD.setAttribute('stroke-dashoffset', (1 - P(t, mid('coord1', 0.62), 0.45, easeOut)).toFixed(4));

    segAB.setAttribute('stroke-dashoffset', (1 - P(t, mid('coord2', 0.42), 0.45, easeOut)).toFixed(4));
    const radOn = P(t, mid('coord2', 0.68), 0.30, linear);
    op(radar, radOn);
    attr(radar, 'r', 46 + 22 * wave(t, 1.4));

    op(sh1, P(t, mid('shapes', 0.12), 0.28, linear));
    op(sh2, P(t, mid('shapes', 0.40), 0.28, linear));
    op(sh3, P(t, mid('shapes', 0.66), 0.28, linear));
  };
});
