/* Scene 1: Parallel lines & exact reasons.
   SHOWPIECE 1: Parallel railway tracks cut by a road transversal at 60 deg (only 2 sizes: 60 & 120) ->
   Transversal & matching parallel arrows -> Corresponding, Alternate, Co-interior triple visual ->
   Foundational angle toolkit & Exam Gold Standard -> Algebraic co-interior steps (x = 28) ->
   Substitution check (71 & 109 deg) -> SHOWPIECE 2: Zig-zag helper parallel line (38 + 47 = 85 deg). */
scene('parallel', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Helper: SVG circular sector from a0Deg to a1Deg (clockwise in SVG screen coords, 0 = right, 90 = down)
  function wedge(parent, cx, cy, r, a0, a1, fill, stroke) {
    const rad = a => a * Math.PI / 180;
    const x0 = cx + r * Math.cos(rad(a0)), y0 = cy + r * Math.sin(rad(a0));
    const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1));
    const sweep = ((a1 - a0) % 360 + 360) % 360;
    const lg = sweep > 180 ? 1 : 0;
    return E('path', { d: `M${cx.toFixed(1)},${cy.toFixed(1)} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${lg} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`, fill, stroke, 'stroke-width': 2.2 }, parent);
  }
  function parArrows(parent, x, y, col) {
    [-6, 4].forEach(dx => E('polyline', { points: `${x + dx - 6},${y - 7} ${x + dx + 4},${y} ${x + dx - 6},${y + 7}`, fill: 'none', stroke: col || '#FFE45C', 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent));
  }

  // 1. SHOWPIECE 1: Parallel railway tracks & 60 deg / 120 deg discovery
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'RAILWAY TRACKS DISCOVERY:  ONLY 2 SIZES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Parallel lines y = -48 and y = 62, x = -325..75
  E('line', { x1: -325, y1: -48, x2: 75, y2: -48, stroke: '#E2E8F0', 'stroke-width': 4 }, discG);
  E('line', { x1: -325, y1: 62, x2: 75, y2: 62, stroke: '#E2E8F0', 'stroke-width': 4 }, discG);
  parArrows(discG, -275, -48, '#FFE45C');
  parArrows(discG, -275, 62, '#FFE45C');
  // Transversal at 60 deg through I1=(-150,-48) and I2=(-86.5,62)
  const i1x = -150, i1y = -48, i2x = -86.5, i2y = 62;
  E('line', { x1: -195, y1: -126, x2: -41.5, y2: 140, stroke: '#94A3B8', 'stroke-width': 3.5 }, discG);
  // 4 acute (60 deg) wedges + 4 obtuse (120 deg) wedges
  const acuteG = G(discG), obtuseG = G(discG);
  [[i1x, i1y], [i2x, i2y]].forEach(([cx, cy]) => {
    wedge(acuteG, cx, cy, 34, 0, 60, 'rgba(56,189,248,0.36)', YM9.sky);
    wedge(acuteG, cx, cy, 34, 180, 240, 'rgba(56,189,248,0.36)', YM9.sky);
    T(acuteG, cx + 44, cy + 24, '60°', { size: 19, weight: 800, fill: YM9.sky });
    T(acuteG, cx - 44, cy - 12, '60°', { size: 19, weight: 800, anchor: 'end', fill: YM9.sky });
    wedge(obtuseG, cx, cy, 30, 60, 180, 'rgba(245,183,49,0.30)', YM9.gold);
    wedge(obtuseG, cx, cy, 30, 240, 360, 'rgba(245,183,49,0.30)', YM9.gold);
    T(obtuseG, cx - 34, cy + 36, '120°', { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C' });
    T(obtuseG, cx + 32, cy - 22, '120°', { size: 18, weight: 800, fill: '#FFE45C' });
  });
  // Right summary box
  E('rect', { x: 96, y: -112, width: 236, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, 214, -74, '8 Angles Formed', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(discG, 214, -38, 'ONLY 2 SIZES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 114, y: -14, width: 200, height: 54, rx: 10, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 2 }, discG);
  T(discG, 214, 20, 'Acute = 60°', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: 114, y: 54, width: 200, height: 54, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: YM9.gold, 'stroke-width': 2 }, discG);
  T(discG, 214, 88, 'Obtuse = 120°', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(discG, 214, 144, '180° − 60° = 120°', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });

  // 2. Transversal & parallel arrows check
  const transG = G(d.fg);
  E('rect', { x: -355, y: -188, width: 710, height: 376, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, transG);
  T(transG, 0, -144, 'TRANSVERSAL & PARALLEL ARROWS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: marked parallel (tick)
  E('rect', { x: -322, y: -108, width: 306, height: 226, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: YM9.good, 'stroke-width': 2.5 }, transG);
  T(transG, -169, -74, 'MARKED PARALLEL  ✓', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  E('line', { x1: -292, y1: -24, x2: -46, y2: -24, stroke: '#FFFFFF', 'stroke-width': 3.5 }, transG);
  E('line', { x1: -292, y1: 48, x2: -46, y2: 48, stroke: '#FFFFFF', 'stroke-width': 3.5 }, transG);
  parArrows(transG, -245, -24, YM9.good);
  parArrows(transG, -245, 48, YM9.good);
  E('line', { x1: -195, y1: -56, x2: -112, y2: 78, stroke: YM9.sky, 'stroke-width': 3.5 }, transG);
  T(transG, -104, -36, 'Transversal', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(transG, -169, 102, 'Matching  >  or  >>  arrows!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right: unmarked (cross)
  E('rect', { x: 16, y: -108, width: 306, height: 226, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: YM9.bad, 'stroke-width': 2.5 }, transG);
  T(transG, 169, -74, 'NO ARROWS GIVEN  ✗', { size: 20, weight: 800, anchor: 'middle', fill: YM9.bad });
  E('line', { x1: 46, y1: -24, x2: 292, y2: -14, stroke: '#FFFFFF', 'stroke-width': 3.5 }, transG);
  E('line', { x1: 46, y1: 54, x2: 292, y2: 44, stroke: '#FFFFFF', 'stroke-width': 3.5 }, transG);
  E('line', { x1: 140, y1: -56, x2: 210, y2: 78, stroke: '#94A3B8', 'stroke-width': 3.5 }, transG);
  T(transG, 169, 102, '“Looks parallel” is NOT enough!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(transG, 0, 154, 'Check for matching arrows OR written “parallel” before using rules!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Triple-rule visual: Corresponding / Alternate / Co-interior
  const threeG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, threeG);
  T(threeG, 0, -158, 'THREE PARALLEL-LINE RULES (EXACT NAMES!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ruleCols = [
    { cx: -230, title: 'Corresponding', sub: 'EQUAL  (60° = 60°)', hint: 'Same corner (F)', col: YM9.sky, kind: 'corr' },
    { cx: 0, title: 'Alternate', sub: 'EQUAL  (60° = 60°)', hint: 'Opposite inner (Z)', col: YM9.good, kind: 'alt' },
    { cx: 230, title: 'Co-interior', sub: 'SUM = 180°', hint: 'Same inner (C)', col: YM9.rose, kind: 'co' },
  ];
  const ruleGs = ruleCols.map(rc => {
    const g = G(threeG);
    E('rect', { x: rc.cx - 106, y: -124, width: 212, height: 248, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: rc.col, 'stroke-width': 2.8 }, g);
    T(g, rc.cx, -92, rc.title, { size: 21, weight: 800, anchor: 'middle', fill: rc.col });
    // Mini parallel lines & transversal inside box
    const y1 = -32, y2 = 28;
    E('line', { x1: rc.cx - 82, y1, x2: rc.cx + 82, y2: y1, stroke: '#CBD5E1', 'stroke-width': 2.6 }, g);
    E('line', { x1: rc.cx - 82, y1: y2, x2: rc.cx + 82, y2: y2, stroke: '#CBD5E1', 'stroke-width': 2.6 }, g);
    const p1x = rc.cx - 18, p2x = rc.cx + 16.6;
    E('line', { x1: rc.cx - 34, y1: y1 - 28, x2: rc.cx + 32, y2: y2 + 28, stroke: '#94A3B8', 'stroke-width': 2.6 }, g);
    if (rc.kind === 'corr') {
      wedge(g, p1x, y1, 24, 0, 60, 'rgba(56,189,248,0.45)', YM9.sky);
      wedge(g, p2x, y2, 24, 0, 60, 'rgba(56,189,248,0.45)', YM9.sky);
      T(g, p1x + 30, y1 + 19, '60°', { size: 15, weight: 800, fill: YM9.sky });
      T(g, p2x + 30, y2 + 19, '60°', { size: 15, weight: 800, fill: YM9.sky });
    } else if (rc.kind === 'alt') {
      wedge(g, p1x, y1, 24, 0, 60, 'rgba(86,214,155,0.45)', YM9.good);
      wedge(g, p2x, y2, 24, 180, 240, 'rgba(86,214,155,0.45)', YM9.good);
      T(g, p1x + 30, y1 + 19, '60°', { size: 15, weight: 800, fill: YM9.good });
      T(g, p2x - 28, y2 - 8, '60°', { size: 15, weight: 800, anchor: 'end', fill: YM9.good });
    } else {
      wedge(g, p1x, y1, 24, 0, 60, 'rgba(56,189,248,0.45)', YM9.sky);
      wedge(g, p2x, y2, 24, 240, 360, 'rgba(240,106,138,0.45)', YM9.rose);
      T(g, p1x + 30, y1 + 19, '60°', { size: 15, weight: 800, fill: YM9.sky });
      T(g, p2x + 22, y2 - 14, '120°', { size: 15, weight: 800, fill: YM9.rose });
    }
    T(g, rc.cx, 82, rc.sub, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, rc.cx, 108, rc.hint, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });
  E('rect', { x: -336, y: 140, width: 672, height: 42, rx: 10, fill: 'rgba(220,38,38,0.22)', stroke: YM9.bad, 'stroke-width': 2 }, threeG);
  T(threeG, 0, 168, 'NEVER write “F-angle / Z-angle / C-angle” on an exam paper!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 4. Foundational angle toolkit
  const foundG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, foundG);
  T(foundG, 0, -152, 'FOUNDATIONAL ANGLE TOOLKIT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tiles = [
    { x: -168, y: -64, title: 'Straight Line', val: 'Sum = 180°', col: YM9.sky },
    { x: 168, y: -64, title: 'Around a Point', val: 'Sum = 360°', col: YM9.gold },
    { x: -168, y: 44, title: 'Vertically Opposite', val: 'X-shape → EQUAL', col: YM9.good },
    { x: 168, y: 44, title: 'Triangle & Isosceles', val: '180° · Equal base angles', col: YM9.violet },
  ];
  tiles.forEach(tl => {
    E('rect', { x: tl.x - 156, y: tl.y - 44, width: 312, height: 88, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: tl.col, 'stroke-width': 2.6 }, foundG);
    T(foundG, tl.x, tl.y - 8, tl.title, { size: 22, weight: 800, anchor: 'middle', fill: tl.col });
    T(foundG, tl.x, tl.y + 26, tl.val, { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });
  E('rect', { x: -324, y: 112, width: 648, height: 58, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, foundG);
  T(foundG, 0, 148, 'EXAM GOLD STANDARD:  Write BOTH value AND exact reason every step!', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });

  // 5. Worked algebraic co-interior steps
  const algSt = ym9Steps(d.fg, 'CO-INTERIOR ALGEBRA:  (2x + 15)° & (3x + 25)°', [
    ['1. RULE', 'Co-interior angles sum to **180°**'],
    ['2. EQUATION', '(2x + 15) + (3x + 25) = **180**'],
    ['3. COLLECT', '5x + 40 = 180  →  **5x = 140**'],
    ['4. SOLVE', 'x = 140 ÷ 5  ⇒  **x = 28**'],
  ], { w: 720, stroke: YM9.violet });

  // 6. Substitution & sanity check
  const algChk = ym9Card(d.fg,
    '**FIND BOTH ANGLES  (x = 28):**\n•  First angle:  **2(28) + 15 = 56 + 15 = 71°** (acute)\n•  Second angle: **3(28) + 25 = 84 + 25 = 109°** (obtuse)\n•  Check total:  **71° + 109° = 180° ✓**  ⇒  Larger = **109°**!',
    { w: 700, size: 25, stroke: YM9.good, icon: 'tick', tab: 'CHECK & VERIFY', tabCol: '#0F766E', boldFill: '#56D69B' });

  // 7 & 8. SHOWPIECE 2: Zig-zag helper parallel line (stays across zig1 + zig2)
  const zigG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, zigG);
  T(zigG, 0, -158, 'ZIG-ZAG TRICK:  HELPER PARALLEL LINE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Parallel lines AB (y=-92) & CD (y=102)
  E('line', { x1: -320, y1: -92, x2: 30, y2: -92, stroke: '#E2E8F0', 'stroke-width': 4 }, zigG);
  E('line', { x1: -320, y1: 102, x2: 30, y2: 102, stroke: '#E2E8F0', 'stroke-width': 4 }, zigG);
  parArrows(zigG, -278, -92, '#FFE45C');
  parArrows(zigG, -278, 102, '#FFE45C');
  T(zigG, -238, -106, 'A', { size: 21, weight: 800, fill: '#FFFFFF' });
  T(zigG, 12, -106, 'B', { size: 21, weight: 800, fill: '#FFFFFF' });
  T(zigG, -195, 130, 'C', { size: 21, weight: 800, fill: '#FFFFFF' });
  T(zigG, 12, 130, 'D', { size: 21, weight: 800, fill: '#FFFFFF' });
  // Zig-zag A(-225,-92) -> E(-95,8) -> C(-182,102)
  // Angle EA with AB: atan2(100,130)=37.6 deg (~38); Angle EC with CD: atan2(94,87)=47.2 deg (~47)
  E('polyline', { points: '-225,-92 -95,8 -182,102', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.2, 'stroke-linejoin': 'round' }, zigG);
  T(zigG, -74, 15, 'E', { size: 22, weight: 800, fill: '#FFE45C' });
  // Original 38 deg at A and 47 deg at C
  wedge(zigG, -225, -92, 42, 0, 38, 'rgba(56,189,248,0.36)', YM9.sky);
  T(zigG, -172, -66, '38°', { size: 20, weight: 800, fill: YM9.sky });
  wedge(zigG, -182, 102, 40, 313, 360, 'rgba(86,214,155,0.36)', YM9.good);
  T(zigG, -135, 90, '47°', { size: 20, weight: 800, fill: YM9.good });
  // Animated dashed helper parallel line through E (y=8)
  const helperL = E('line', { x1: -320, y1: 8, x2: 30, y2: 8, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, zigG);
  const helperArr = G(zigG); parArrows(helperArr, -278, 8, '#FFE45C');
  // Animated alternate wedges at E
  const altTop = G(zigG), altBot = G(zigG);
  wedge(altTop, -95, 8, 44, 180, 218, 'rgba(56,189,248,0.42)', YM9.sky);
  T(altTop, -158, -8, '38°', { size: 20, weight: 800, anchor: 'end', fill: YM9.sky });
  wedge(altBot, -95, 8, 44, 133, 180, 'rgba(86,214,155,0.42)', YM9.good);
  T(altBot, -152, 38, '47°', { size: 20, weight: 800, anchor: 'end', fill: YM9.good });
  // Right calculation box
  E('rect', { x: 54, y: -112, width: 278, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, zigG);
  const zStep1 = G(zigG), zStep2 = G(zigG), zStep3 = G(zigG);
  T(zStep1, 193, -72, '1. Dashed parallel', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zStep1, 193, -44, 'line through E!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(zStep2, 193, 6, 'Upper = 38° (alternate)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(zStep2, 193, 40, 'Lower = 47° (alternate)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: 74, y: 74, width: 238, height: 68, rx: 12, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 2.5 }, zStep3);
  T(zStep3, 193, 102, '∠AEC = 38° + 47°', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(zStep3, 193, 132, '= 85°  ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('trans') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('three') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('found') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('alg1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('alg2') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('zig1') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('zig2') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'smug' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(transG, at('trans') + 0.06, end('trans') + 0.15, 765, 390);
  d.pop(threeG, at('three') + 0.06, end('three') + 0.15, 765, 390);
  d.pop(foundG, at('found') + 0.06, end('found') + 0.15, 765, 390);
  d.pop(algSt, at('alg1') + 0.06, end('alg1') + 0.15, 765, 390);
  d.pop(algChk, at('alg2') + 0.06, end('alg2') + 0.15, 765, 385);
  d.pop(zigG, at('zig1') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(acuteG, P(t, mid('disc', 0.35), 0.3, linear));
    op(obtuseG, P(t, mid('disc', 0.62), 0.3, linear));
    ruleGs.forEach((g, i) => op(g, P(t, mid('three', 0.16 + i * 0.26), 0.25, linear)));
    algSt.step(1 + 3 * P(t, at('alg1') + 0.2, Math.max(1.5, end('alg1') - at('alg1') - 0.6), linear));
    const hP = P(t, mid('zig1', 0.56), 0.4, easeOut);
    op(helperL, hP); op(helperArr, hP); op(zStep1, hP);
    op(altTop, P(t, mid('zig2', 0.14), 0.25, linear));
    op(altBot, P(t, mid('zig2', 0.42), 0.25, linear));
    op(zStep2, P(t, mid('zig2', 0.24), 0.3, linear));
    op(zStep3, P(t, mid('zig2', 0.66), 0.3, linear));
  };
});
