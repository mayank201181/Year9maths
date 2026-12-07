/* Scene 1: Labelling H, O & A.
   SHOWPIECE 1: Side-by-side 6-8-10 triangle ABC switching from angle A to angle C (H locked, O & A swap) ->
   3-step labelling protocol (1. H opposite 90, 2. O across from theta, 3. A next to theta) ->
   Why H is always longest (complementary acute angles sum to 90, each < 90) ->
   SHOWPIECE 2: Roof-gable counterexample resting on H ("spin the page!") ->
   Perpendicular sides (perp) & dropping heights in isosceles triangle / trapezium ->
   Worked Example 1: Rotated PQR (5-12-13) relative to angle R ->
   Worked Example 2: 7-24-25 triangle switching between theta and phi. */
scene('labels', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Two identical 6-8-10 right triangles ABC side-by-side (angle A vs angle C)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'TRIANGLE ABC:  H NEVER MOVES, O & A SWAP!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  function drawViewBox(ox, title, isTop) {
    const g = G(discG); tr(g, ox, 16);
    E('rect', { x: -158, y: -144, width: 316, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2 }, g);
    T(g, 0, -112, title, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Vertices: A=(-112, 74), B=(88, 74), C=(88, -76) -> AB=200 (8 cm), BC=150 (6 cm), AC=250 (10 cm)
    E('polygon', { points: '-112,74 88,74 88,-76', fill: 'rgba(56,189,248,0.12)', stroke: '#94A3B8', 'stroke-width': 2 }, g);
    // 90 deg box at B=(88, 74)
    E('polyline', { points: '70,74 70,56 88,56', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2.5 }, g);
    // Highlighted sides
    E('line', { x1: -112, y1: 74, x2: 88, y2: -76, stroke: YM9.sky, 'stroke-width': 5 }, g);
    E('line', { x1: 88, y1: 74, x2: 88, y2: -76, stroke: isTop ? YM9.good : YM9.rose, 'stroke-width': 5 }, g);
    E('line', { x1: -112, y1: 74, x2: 88, y2: 74, stroke: isTop ? YM9.rose : YM9.good, 'stroke-width': 5 }, g);
    // Angle arc
    if (!isTop) {
      E('path', { d: 'M -64 74 A 48 48 0 0 0 -74 45', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, g);
      T(g, -54, 62, '∠A', { size: 19, weight: 800, fill: '#FFE45C' });
    } else {
      E('path', { d: 'M 88 -28 A 48 48 0 0 1 50 -47', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, g);
      T(g, 52, -16, '∠C', { size: 19, weight: 800, fill: '#FFE45C' });
    }
    // Side labels
    T(g, -28, -14, 'H = 10', { size: 20, weight: 800, anchor: 'end', fill: YM9.sky });
    T(g, 98, -2, isTop ? 'A=6' : 'O=6', { size: 19, weight: 800, fill: isTop ? YM9.good : YM9.rose });
    T(g, -12, 108, isTop ? 'O = 8 cm (Opp)' : 'A = 8 cm (Adj)', { size: 19, weight: 800, anchor: 'middle', fill: isTop ? YM9.rose : YM9.good });
    // Vertex letters
    T(g, -130, 82, 'A', { size: 18, weight: 800, fill: '#CBD5E1' });
    T(g, 96, 92, 'B', { size: 18, weight: 800, fill: '#CBD5E1' });
    T(g, 92, -84, 'C', { size: 18, weight: 800, fill: '#CBD5E1' });
    return g;
  }
  const viewA = drawViewBox(-168, 'View from ∠A', false);
  const viewC = drawViewBox(168, 'Switch to ∠C', true);
  T(discG, 0, 174, 'AC = 10 cm stays Hypotenuse ALWAYS — O and A trade places!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. 3-step labelling protocol on animated right triangle
  const protoG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, protoG);
  T(protoG, 0, -158, 'THE 3-STEP LABELLING PROTOCOL (EXACT ORDER!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Triangle on left: (-300, 115), (-50, 115), (-50, -70)
  E('polygon', { points: '-300,115 -50,115 -50,-70', fill: 'rgba(56,189,248,0.12)', stroke: '#64748B', 'stroke-width': 2.5 }, protoG);
  E('polyline', { points: '-72,115 -72,93 -50,93', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, protoG);
  E('path', { d: 'M -242 115 A 58 58 0 0 0 -253 80', fill: 'none', stroke: YM9.rose, 'stroke-width': 3.5 }, protoG);
  T(protoG, -234, 102, 'θ', { size: 24, weight: 800, fill: YM9.rose });

  const pH = G(protoG), pO = G(protoG), pA = G(protoG);
  E('line', { x1: -300, y1: 115, x2: -50, y2: -70, stroke: YM9.sky, 'stroke-width': 6 }, pH);
  const arrH = arrow(pH, -78, 86, -166, 20, { color: YM9.sky, width: 4, head: 13 });
  T(pH, -214, 12, '1. H', { size: 26, weight: 800, anchor: 'end', fill: YM9.sky });

  E('line', { x1: -50, y1: 115, x2: -50, y2: -70, stroke: YM9.rose, 'stroke-width': 6 }, pO);
  const arrO = arrow(pO, -206, 86, -62, 32, { color: YM9.rose, width: 4, head: 13 });
  T(pO, -34, 30, '2. O', { size: 26, weight: 800, fill: YM9.rose });

  E('line', { x1: -300, y1: 115, x2: -50, y2: 115, stroke: YM9.good, 'stroke-width': 6 }, pA);
  T(pA, -175, 152, '3. A (next to θ & 90°)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });

  // Right steps pills
  const pBox1 = G(protoG), pBox2 = G(protoG), pBox3 = G(protoG);
  const mkBox = (g, y, col, head, sub) => {
    E('rect', { x: 20, y: y - 42, width: 314, height: 86, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, 38, y - 10, head, { size: 21, weight: 800, fill: col });
    T(g, 38, y + 24, sub, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  };
  mkBox(pBox1, -68, YM9.sky, '1. Hypotenuse (H)', 'Opposite 90° · ALWAYS longest');
  mkBox(pBox2, 30, YM9.rose, '2. Opposite (O)', 'Across from θ · never touches θ');
  mkBox(pBox3, 128, YM9.good, '3. Adjacent (A)', 'Last side · links θ to 90° box');

  // 3. Why H is ALWAYS strictly longest (complementary acute angles)
  const whyG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -150, 'WHY IS THE HYPOTENUSE ALWAYS LONGEST?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 180 deg bar split into 90 + theta + phi
  E('rect', { x: -310, y: -102, width: 310, height: 68, rx: 10, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 3 }, whyG);
  T(whyG, -155, -60, '90° (STRICTLY LARGEST!)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: 8, y: -102, width: 175, height: 68, rx: 10, fill: 'rgba(240,106,138,0.24)', stroke: YM9.rose, 'stroke-width': 3 }, whyG);
  T(whyG, 95, -60, 'θ (< 90°)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.rose });
  E('rect', { x: 190, y: -102, width: 120, height: 68, rx: 10, fill: 'rgba(86,214,155,0.24)', stroke: YM9.good, 'stroke-width': 3 }, whyG);
  T(whyG, 250, -60, 'φ (< 90°)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(whyG, 0, 6, '90° + θ + φ = 180°   ⇒   θ + φ = 90°  (COMPLEMENTARY!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -310, y: 38, width: 620, height: 120, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 3 }, whyG);
  T(whyG, 0, 82, 'Largest angle ALWAYS faces longest side!', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });
  T(whyG, 0, 126, 'Sanity check: if your hypotenuse < a leg, STOP — something broke!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. SHOWPIECE 2: Roof-gable counterexample ("spin the page!")
  const roofG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, roofG);
  T(roofG, 0, -152, 'COUNTEREXAMPLE:  THE ROOF-GABLE TRIANGLE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '-295,62 65,62 -115,-118', fill: 'rgba(56,189,248,0.14)', stroke: '#E2E8F0', 'stroke-width': 3.5 }, roofG);
  E('polyline', { points: '-130,-103 -115,-88 -100,-103', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.2 }, roofG);
  E('path', { d: 'M -242 62 A 53 53 0 0 0 -257 24', fill: 'none', stroke: YM9.rose, 'stroke-width': 3.5 }, roofG);
  T(roofG, -225, 48, 'θ', { size: 22, weight: 800, fill: YM9.rose });
  E('line', { x1: -295, y1: 62, x2: 65, y2: 62, stroke: YM9.sky, 'stroke-width': 6 }, roofG);
  const roofArr = arrow(roofG, -115, -74, -115, 50, { color: YM9.sky, width: 5, head: 15 });
  T(roofG, -115, 96, 'H = HYPOTENUSE (at the bottom!)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(roofG, -222, -40, 'A', { size: 24, weight: 800, fill: YM9.good });
  T(roofG, -10, -40, 'O', { size: 24, weight: 800, fill: YM9.rose });
  // Strike out "Bottom = Adjacent" on right
  E('rect', { x: 90, y: -102, width: 238, height: 224, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.bad, 'stroke-width': 2.5 }, roofG);
  T(roofG, 209, -56, '“Bottom = Adj”', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const roofStrike = strike(roofG, 118, -64, 300, YM9.bad);
  T(roofG, 209, 4, 'DANGEROUS HABIT!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(roofG, 209, 54, 'Rotate your page', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(roofG, 209, 86, '& spot 90° FIRST!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(roofG, 0, 158, 'Never guess by “bottom” or “slanted” — trace from the 90° box!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Perpendicular sides & dropping heights (isosceles + trapezium)
  const perpG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.teal, 'stroke-width': 4 }, perpG);
  T(perpG, 0, -152, 'PERPENDICULAR HEIGHTS (⊥) BUILD RIGHT TRIANGLES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Isosceles triangle with dashed height
  E('rect', { x: -325, y: -116, width: 308, height: 242, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.sky, 'stroke-width': 2.5 }, perpG);
  T(perpG, -171, -84, 'Isosceles Triangle', { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('polygon', { points: '-276,82 -66,82 -171,-52', fill: 'rgba(56,189,248,0.14)', stroke: '#E2E8F0', 'stroke-width': 3 }, perpG);
  const isoH = E('line', { x1: -171, y1: -52, x2: -171, y2: 82, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-dasharray': '9 6' }, perpG);
  E('polyline', { points: '-171,64 -153,64 -153,82', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.8 }, perpG);
  T(perpG, -152, 22, 'h ⊥', { size: 22, weight: 800, fill: YM9.good });
  T(perpG, -171, 112, '2 equal right triangles!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right: Trapezium with dashed height
  E('rect', { x: 17, y: -116, width: 308, height: 242, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.gold, 'stroke-width': 2.5 }, perpG);
  T(perpG, 171, -84, 'Trapezium', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '54,82 288,82 232,-48 110,-48', fill: 'rgba(245,183,49,0.14)', stroke: '#E2E8F0', 'stroke-width': 3 }, perpG);
  const trapH = E('line', { x1: 232, y1: -48, x2: 232, y2: 82, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-dasharray': '9 6' }, perpG);
  E('polyline', { points: '232,64 250,64 250,82', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.8 }, perpG);
  T(perpG, 206, 22, 'h', { size: 22, weight: 800, fill: YM9.good });
  T(perpG, 171, 112, 'Instant right-angled corner!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(perpG, 0, 162, 'Perpendicular (⊥) = meeting at 90° — drop h straight down!', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });

  // 6. Worked Example 1: Rotated triangle PQR (5, 12, 13) relative to angle R
  const w1G = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, w1G);
  T(w1G, 0, -158, 'WORKED EXAMPLE 1:  ROTATED TRIANGLE PQR', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Rotated triangle with 90 deg at top-left Q=(-265,-75), P=(-265,95) [len 170 -> 5 cm], R=(15,-75) [len 280 -> 12 cm]
  E('polygon', { points: '-265,-75 -265,95 15,-75', fill: 'rgba(56,189,248,0.14)', stroke: '#E2E8F0', 'stroke-width': 3 }, w1G);
  E('polyline', { points: '-265,-53 -243,-53 -243,-75', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, w1G);
  E('path', { d: 'M -36 -75 A 51 51 0 0 0 -29 -48', fill: 'none', stroke: YM9.rose, 'stroke-width': 3.5 }, w1G);
  E('line', { x1: -265, y1: 95, x2: 15, y2: -75, stroke: YM9.sky, 'stroke-width': 5 }, w1G);
  E('line', { x1: -265, y1: -75, x2: -265, y2: 95, stroke: YM9.rose, 'stroke-width': 5 }, w1G);
  E('line', { x1: -265, y1: -75, x2: 15, y2: -75, stroke: YM9.good, 'stroke-width': 5 }, w1G);
  T(w1G, -284, -80, 'Q', { size: 21, weight: 800, fill: '#FFE45C' });
  T(w1G, -284, 114, 'P', { size: 21, weight: 800, fill: '#CBD5E1' });
  T(w1G, 24, -70, 'R', { size: 22, weight: 800, fill: YM9.rose });
  T(w1G, -280, 16, '5', { size: 22, weight: 800, anchor: 'end', fill: YM9.rose });
  T(w1G, -125, -88, '12 cm', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(w1G, -104, 38, '13 cm', { size: 22, weight: 800, fill: YM9.sky });
  // Right 3-step result cards
  const w1s = [
    { y: -74, col: YM9.sky, tag: '1. H (opp Q)', val: 'PR = 13 cm' },
    { y: 18, col: YM9.rose, tag: '2. O (opp R)', val: 'PQ = 5 cm' },
    { y: 110, col: YM9.good, tag: '3. A (next R)', val: 'QR = 12 cm' },
  ].map(r => {
    const g = G(w1G);
    E('rect', { x: 56, y: r.y - 36, width: 274, height: 74, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: r.col, 'stroke-width': 2.8 }, g);
    T(g, 193, r.y - 6, r.tag, { size: 19, weight: 800, anchor: 'middle', fill: r.col });
    T(g, 193, r.y + 24, r.val, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });
  T(w1G, -125, 160, 'Relative to ∠R:  H = 13, O = 5, A = 12 cm ✓', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });

  // 7. Worked Example 2: 7-24-25 triangle switching between theta and phi
  const w2G = ym9Compare(d.fg,
    { title: 'VIEW FROM θ (24 & 25)', col: YM9.sky, body: 'Longest side:\n**H = 25 cm**\nTouches θ (not H):\n**A = 24 cm**\nAcross from θ:\n**O = 7 cm**' },
    { title: 'SWITCH TO φ (7 & 25)', col: YM9.good, body: 'Hypotenuse fixed:\n**H = 25 cm**\nTouches φ (not H):\n**A = 7 cm**\nAcross from φ:\n**O = 24 cm**' },
    { w: 710 });

  /* shots */
  d.shot(0, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('proto') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('whyh') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('roof') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('perp') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('work1') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(protoG, at('proto') + 0.06, end('proto') + 0.15, 765, 390);
  d.pop(whyG, at('whyh') + 0.06, end('whyh') + 0.15, 770, 390);
  d.pop(roofG, at('roof') + 0.06, end('roof') + 0.15, 765, 390);
  d.pop(perpG, at('perp') + 0.06, end('perp') + 0.15, 765, 390);
  d.pop(w1G, at('work1') + 0.06, end('work1') + 0.15, 765, 390);
  d.pop(w2G, at('work2') + 0.06, Infinity, 770, 390);

  return t => {
    d.upd(t);
    op(viewA, P(t, mid('disc', 0.12), 0.28, linear));
    op(viewC, P(t, mid('disc', 0.52), 0.30, linear));

    op(pH, P(t, mid('proto', 0.10), 0.25, linear));
    arrH.set(P(t, mid('proto', 0.14), 0.35, easeOut));
    op(pBox1, P(t, mid('proto', 0.14), 0.25, linear));
    op(pO, P(t, mid('proto', 0.36), 0.25, linear));
    arrO.set(P(t, mid('proto', 0.40), 0.35, easeOut));
    op(pBox2, P(t, mid('proto', 0.40), 0.25, linear));
    op(pA, P(t, mid('proto', 0.60), 0.25, linear));
    op(pBox3, P(t, mid('proto', 0.62), 0.25, linear));

    roofStrike.set(P(t, mid('roof', 0.32), 0.35, easeOut));
    roofArr.set(P(t, mid('roof', 0.56), 0.40, easeOut));

    op(isoH, P(t, mid('perp', 0.42), 0.30, linear));
    op(trapH, P(t, mid('perp', 0.58), 0.30, linear));

    w1s.forEach((g, i) => op(g, P(t, mid('work1', 0.38 + i * 0.18), 0.25, linear)));
  };
});
