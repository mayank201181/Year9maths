/* Scene 5: Similar shapes & nested triangles.
   "Congruent = Clones · Similar = Scaled" definition -> Shape families (Circles & Regular Pentagons vs Rectangles) ->
   3-step missing-length method -> SHOWPIECE 1: Similar triangles ABC ~ DEF (k = 2.5, EF = 22.5 cm) + Rectangles (12.5 cm) ->
   SHOWPIECE 2: Animated nested parallel-line triangles (4 + 2 = 6 cm FULL side, k = 1.5, base = 9 cm) ->
   1 : 50 architectural floor-plan blueprint showcase. */
scene('similarity', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Definition card: Congruent = Clones · Similar = Scaled
  const defG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, defG);
  T(defG, 0, -152, 'CONGRUENT = CLONES   ·   SIMILAR = SCALED', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -116, width: 644, height: 120, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: YM9.sky, 'stroke-width': 2.6 }, defG);
  T(defG, 0, -76, '1. ALL CORRESPONDING ANGLES ARE EQUAL', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(defG, 0, -34, 'One shape is a pure enlargement of the other!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -322, y: 24, width: 644, height: 142, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 2.6 }, defG);
  T(defG, 0, 66, '2. ALL CORRESPONDING SIDES SHARE ONE RATIO (k)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(defG, 0, 108, 'Every side multiplies by the exact same linear scale factor k!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(defG, 0, 144, 'BOTH conditions must hold for polygons to be similar!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Shape families visual: Circles & Regular Pentagons vs Rectangles
  const famG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, famG);
  T(famG, 0, -152, 'THINK DEEPER:  WHICH FAMILIES ARE ALWAYS SIMILAR?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Always similar (Circles & Regular Pentagons)
  E('rect', { x: -328, y: -116, width: 312, height: 286, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: YM9.good, 'stroke-width': 2.6 }, famG);
  T(famG, -172, -82, '✓  ALWAYS SIMILAR', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  E('circle', { cx: -252, cy: -16, r: 22, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 2.6 }, famG);
  E('circle', { cx: -164, cy: -16, r: 38, fill: 'rgba(86,214,155,0.28)', stroke: YM9.good, 'stroke-width': 2.6 }, famG);
  T(famG, -172, 46, 'All Circles (fixed shape)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Two regular pentagons
  const pentPts = (cx, cy, r) => {
    const pts = [];
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`); }
    return pts.join(' ');
  };
  E('polygon', { points: pentPts(-242, 102, 22), fill: 'rgba(245,183,49,0.28)', stroke: YM9.gold, 'stroke-width': 2.5 }, famG);
  E('polygon', { points: pentPts(-158, 102, 34), fill: 'rgba(245,183,49,0.28)', stroke: YM9.gold, 'stroke-width': 2.5 }, famG);
  T(famG, -172, 156, 'All Regular Pentagons!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right: NOT always similar (Rectangles 2x4 vs 2x10)
  E('rect', { x: 16, y: -116, width: 312, height: 286, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: YM9.bad, 'stroke-width': 2.6 }, famG);
  T(famG, 172, -82, '✗  NOT ALL RECTANGLES!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // 2x4 rectangle (width 88, height 44)
  E('rect', { x: 128, y: -52, width: 88, height: 44, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 2.6 }, famG);
  T(famG, 172, -24, '2 × 4  (1 : 2)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 2x10 rectangle (width 220, height 44)
  E('rect', { x: 62, y: 22, width: 220, height: 44, fill: 'rgba(240,106,138,0.28)', stroke: YM9.rose, 'stroke-width': 2.6 }, famG);
  T(famG, 172, 50, '2 × 10  (1 : 5)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(famG, 172, 110, 'Both have 90° corners,', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(famG, 172, 142, 'but DIFFERENT side ratios!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. 3-step missing-length method
  const methSt = ym9Steps(d.fg, 'FINDING A MISSING LENGTH IN SIMILAR SHAPES', [
    ['1. MATCH', 'Sides **opposite equal angles** (check flips & turns!)'],
    ['2. SCALE k', 'Compute **k = Target side ÷ Known matching side**'],
    ['3. SOLVE', 'Multiply (or divide) the matching side by **k**!'],
  ], { w: 720, stroke: YM9.rose });

  // 4 & 5. SHOWPIECE 1: Similar triangles ABC ~ DEF (stays across work1 & work2!)
  const simG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, simG);
  T(simG, 0, -158, 'WORKED SIMILAR TRIANGLES:  △ABC ~ △DEF', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Small triangle ABC: A(-302, 40), B(-170, 40), C(-258, -68)
  E('polygon', { points: '-302,40 -170,40 -258,-68', fill: 'rgba(56,189,248,0.24)', stroke: YM9.sky, 'stroke-width': 3 }, simG);
  // Equal angle arcs at A & B
  E('path', { d: 'M-276,40 A26,26 0 0 0 -286,20', fill: 'none', stroke: YM9.bad, 'stroke-width': 3 }, simG);
  E('path', { d: 'M-196,40 A26,26 0 0 1 -188,22', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, simG);
  T(simG, -318, 48, 'A', { size: 18, weight: 800, fill: YM9.sky });
  T(simG, -160, 48, 'B', { size: 18, weight: 800, fill: YM9.sky });
  T(simG, -262, -78, 'C', { size: 18, weight: 800, fill: YM9.sky });
  T(simG, -236, 66, 'AB = 6 cm', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(simG, -208, -32, 'BC = 9 cm', { size: 17, weight: 800, fill: YM9.sky });
  // Scale factor arrow
  const sfArr = G(simG);
  arrow(sfArr, -118, -20, -38, -20, { color: YM9.good, width: 4.5 });
  T(sfArr, -78, -40, '× 2.5', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(sfArr, -78, 12, '15 ÷ 6', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big triangle DEF: D(-12, 40), E(244, 40), F(74, -118)
  E('polygon', { points: '-12,40 244,40 74,-118', fill: 'rgba(86,214,155,0.22)', stroke: YM9.good, 'stroke-width': 3.2 }, simG);
  E('path', { d: 'M22,40 A34,34 0 0 0 8,14', fill: 'none', stroke: YM9.bad, 'stroke-width': 3 }, simG);
  E('path', { d: 'M210,40 A34,34 0 0 1 220,16', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, simG);
  T(simG, -30, 48, 'D', { size: 18, weight: 800, fill: YM9.good });
  T(simG, 254, 48, 'E', { size: 18, weight: 800, fill: YM9.good });
  T(simG, 70, -124, 'F', { size: 18, weight: 800, fill: YM9.good });
  T(simG, 116, 66, 'DE = 15 cm', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  const efLbl = T(simG, 178, -44, 'EF = 22.5 cm ✓', { size: 19, weight: 800, fill: '#FFE45C' });
  // Bottom companion calculation box (reveals in work2)
  const simBot = G(simG);
  E('rect', { x: -326, y: 86, width: 652, height: 92, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 2.5 }, simBot);
  T(simBot, 0, 120, 'EF  =  9 × 2.5  =  22.5 cm   ✓', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(simBot, 0, 158, 'Rectangles (8 → 20 cm, k = 2.5):  width 5 × 2.5 = 12.5 cm ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. SHOWPIECE 2: Animated Nested Parallel-Line Triangles (4 + 2 = 6 cm FULL side!)
  const nestG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, nestG);
  T(nestG, 0, -158, 'NESTED TRIANGLES:  USE THE FULL OUTER SIDE!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left big triangle: Apex(-160, -108), BotL(-276, 132), BotR(-44, 132)
  // Parallel crossbar at 2/3 down (4 out of 6): y = 52 -> xL = -237.3, xR = -82.7
  E('polygon', { points: '-160,-108 -276,132 -44,132', fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, nestG);
  // Shaded small top triangle
  const topSmall = E('polygon', { points: '-160,-108 -237.3,52 -82.7,52', fill: 'rgba(56,189,248,0.34)', stroke: YM9.sky, 'stroke-width': 3 }, nestG);
  // Parallel arrows >> on crossbar & base
  [52, 132].forEach(yy => {
    E('polyline', { points: `-169,${yy - 7} -159,${yy} -169,${yy + 7}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, nestG);
    E('polyline', { points: `-159,${yy - 7} -149,${yy} -159,${yy + 7}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, nestG);
  });
  // Side labels
  T(nestG, -220, -28, '4 cm', { size: 19, weight: 800, anchor: 'end', fill: YM9.sky });
  T(nestG, -270, 96, '2 cm', { size: 19, weight: 800, anchor: 'end', fill: YM9.rose });
  T(nestG, -160, 38, '6 cm', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  const bigBaseLbl = T(nestG, -160, 162, 'Base = 9 cm ✓', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  // Full-side brace highlighting 4 + 2 = 6 cm!
  const fullBrace = G(nestG);
  E('line', { x1: -150, y1: -108, x2: -34, y2: 132, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, fullBrace);
  T(fullBrace, -86, -34, 'FULL = 6 cm!', { size: 16.5, weight: 800, fill: '#FFE45C' });
  // Right calculation card
  E('rect', { x: 42, y: -120, width: 292, height: 290, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, nestG);
  T(nestG, 188, -82, 'Small top ~ WHOLE big!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 58, y: -56, width: 260, height: 74, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.2 }, nestG);
  T(nestG, 188, -26, 'Full side = 4 + 2 = 6 cm', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(nestG, 188, 6, 'k = 6 ÷ 4 = 1.5', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 58, y: 32, width: 260, height: 54, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: YM9.sky, 'stroke-width': 2 }, nestG);
  T(nestG, 188, 66, 'Big base = 6 × 1.5 = 9 cm ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 58, y: 100, width: 260, height: 54, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 2 }, nestG);
  T(nestG, 188, 134, '✗ NEVER divide by 2 cm alone!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 7. Real-world 1 : 50 architectural floor plan blueprint
  const realG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(13,27,54,0.97)', stroke: YM9.sky, 'stroke-width': 4 }, realG);
  T(realG, 0, -152, 'REAL WORLD:  1 : 50 ARCHITECTURAL BLUEPRINT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Blueprint grid background inside panel
  for (let x = -320; x <= 320; x += 32) E('line', { x1: x, y1: -120, x2: x, y2: 112, stroke: 'rgba(56,189,248,0.14)', 'stroke-width': 1 }, realG);
  for (let y = -120; y <= 112; y += 32) E('line', { x1: -320, y1: y, x2: 320, y2: y, stroke: 'rgba(56,189,248,0.14)', 'stroke-width': 1 }, realG);
  // Small blueprint plan (left)
  E('rect', { x: -286, y: -12, width: 92, height: 68, fill: 'rgba(56,189,248,0.22)', stroke: '#FFFFFF', 'stroke-width': 2.6 }, realG);
  E('line', { x1: -242, y1: -12, x2: -242, y2: 56, stroke: '#FFFFFF', 'stroke-width': 2 }, realG);
  T(realG, -240, 82, '1 : 50 Plan', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Scale factor x 50 arrow
  arrow(realG, -172, 22, -48, 22, { color: '#FFE45C', width: 5 });
  T(realG, -110, -2, 'Scale × 50', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Enlarged real room layout (right)
  E('rect', { x: -16, y: -88, width: 280, height: 180, fill: 'rgba(86,214,155,0.20)', stroke: YM9.good, 'stroke-width': 3.5 }, realG);
  E('line', { x1: 118, y1: -88, x2: 118, y2: 92, stroke: YM9.good, 'stroke-width': 2.6 }, realG);
  T(realG, 50, 8, 'Studio', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(realG, 190, 8, 'Lab Room', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(realG, 124, 118, 'Real Building (Similar!)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(realG, 0, 162, 'Every room angle matches identically · Every wall scales by k = 50!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('families') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('method') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('work1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('nested') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('real') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'smug' } } });

  d.pop(defG, at('def') + 0.06, end('def') + 0.15, 765, 390);
  d.pop(famG, at('families') + 0.06, end('families') + 0.15, 765, 390);
  d.pop(methSt, at('method') + 0.06, end('method') + 0.15, 765, 390);
  d.pop(simG, at('work1') + 0.06, end('work2') + 0.15, 765, 390);
  d.pop(nestG, at('nested') + 0.06, end('nested') + 0.15, 765, 390);
  d.pop(realG, at('real') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    methSt.step(1 + 2 * P(t, at('method') + 0.12, Math.max(1.0, (end('method') - at('method')) * 0.56), linear));
    op(sfArr, P(t, mid('work1', 0.42), 0.35, linear));
    op(efLbl, P(t, mid('work2', 0.20), 0.3, pop));
    op(simBot, P(t, at('work2') + 0.08, 0.35, linear));
    op(topSmall, 0.4 + 0.6 * P(t, mid('nested', 0.16), 0.35, linear));
    op(fullBrace, P(t, mid('nested', 0.38), 0.35, linear));
    op(bigBaseLbl, P(t, mid('nested', 0.58), 0.3, linear));
  };
});
