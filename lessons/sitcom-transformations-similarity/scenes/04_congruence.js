/* Scene 4: Proving triangle congruence.
   Congruence definition (exact clones, skip all 6 parts) ->
   SHOWPIECE 1: 4 valid triangle congruence conditions (SSS, SAS included angle, ASA/AAS, RHS) ->
   SHOWPIECE 2: 2 invalid traps (AAA zooming similar triangles + ASS/SSA swinging arm) ->
   Worked RHS proof (PQ=XY=7, angle Q=Y=90, PR=XZ=11; NOT SAS!) ->
   3-step exam proof blueprint -> SSS quick check (5, 8, 10 cm). */
scene('congruence', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Definition panel: Congruent (≡) = exact clones
  const defG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, defG);
  T(defG, 0, -152, 'CONGRUENT SHAPES (≡):  EXACT CLONES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two identical congruent triangles (one flipped/rotated) with ≡ symbol between
  E('rect', { x: -322, y: -116, width: 644, height: 158, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2 }, defG);
  E('polygon', { points: '-268,14 -138,14 -216,-84', fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 3 }, defG);
  T(defG, -210, -10, 'Shape A', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(defG, 0, -20, '≡', { size: 62, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(defG, 0, 22, 'Congruent', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Flipped copy on right
  E('polygon', { points: '268,14 138,14 216,-84', fill: 'rgba(86,214,155,0.28)', stroke: YM9.good, 'stroke-width': 3 }, defG);
  T(defG, 210, -10, 'Shape B', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  // Bottom summary
  E('rect', { x: -322, y: 60, width: 644, height: 112, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 2.5 }, defG);
  T(defG, 0, 102, 'Exact same shape AND exact same size (rigid moves!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(defG, 0, 144, 'Skip checking all 6 triangle parts: 4 shortcut tests prove congruence!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });

  // 2. SHOWPIECE 1: 4 Valid Triangle Congruence Tests (2x2 grid)
  const fourG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -158, 'THE 4 VALID CONGRUENCE CONDITIONS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const boxes = [
    { x: -172, y: -56, title: 'SSS', sub: '3 equal side pairs', col: YM9.sky, kind: 'sss' },
    { x: 172, y: -56, title: 'SAS (included ∠!)', sub: 'Angle TRAPPED between 2 sides', col: YM9.good, kind: 'sas' },
    { x: -172, y: 98, title: 'ASA  (or AAS)', sub: '2 angles + matching side', col: YM9.gold, kind: 'asa' },
    { x: 172, y: 98, title: 'RHS', sub: '90° · Hypotenuse · Side', col: YM9.violet, kind: 'rhs' },
  ];
  const fourGs = boxes.map(b => {
    const g = G(fourG);
    E('rect', { x: b.x - 162, y: b.y - 68, width: 324, height: 140, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: b.col, 'stroke-width': 2.8 }, g);
    T(g, b.x, b.y - 36, b.title, { size: 21, weight: 800, anchor: 'middle', fill: b.col });
    // Mini triangle drawn inside each card
    const tx = b.x, ty = b.y + 34;
    if (b.kind === 'sss') {
      E('polygon', { points: `${tx - 58},${ty} ${tx + 58},${ty} ${tx - 8},${ty - 52}`, fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 2.5 }, g);
      // 1 tick bottom, 2 ticks left, 3 ticks right
      E('line', { x1: tx, y1: ty - 6, x2: tx, y2: ty + 6, stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
      E('line', { x1: tx - 38, y1: ty - 28, x2: tx - 28, y2: ty - 20, stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
      E('line', { x1: tx - 33, y1: ty - 33, x2: tx - 23, y2: ty - 25, stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
      [-5, 0, 5].forEach(d0 => E('line', { x1: tx + 20 + d0, y1: ty - 28 + d0 * 0.8, x2: tx + 30 + d0, y2: ty - 34 + d0 * 0.8, stroke: '#FFE45C', 'stroke-width': 2.3 }, g));
    } else if (b.kind === 'sas') {
      E('polygon', { points: `${tx - 58},${ty} ${tx + 58},${ty} ${tx - 10},${ty - 52}`, fill: 'rgba(86,214,155,0.22)', stroke: YM9.good, 'stroke-width': 2.5 }, g);
      // Highlight included angle at bottom-left vertex (tx-58, ty)
      E('path', { d: `M${tx - 34},${ty} A24,24 0 0 0 ${tx - 41},${ty - 18}`, fill: 'none', stroke: YM9.bad, 'stroke-width': 3.5 }, g);
      E('line', { x1: tx, y1: ty - 6, x2: tx, y2: ty + 6, stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
      E('line', { x1: tx - 39, y1: ty - 30, x2: tx - 29, y2: ty - 22, stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
    } else if (b.kind === 'asa') {
      E('polygon', { points: `${tx - 58},${ty} ${tx + 58},${ty} ${tx},${ty - 52}`, fill: 'rgba(245,183,49,0.20)', stroke: YM9.gold, 'stroke-width': 2.5 }, g);
      E('path', { d: `M${tx - 34},${ty} A24,24 0 0 0 ${tx - 40},${ty - 16}`, fill: 'none', stroke: YM9.bad, 'stroke-width': 3.2 }, g);
      E('path', { d: `M${tx + 34},${ty} A24,24 0 0 1 ${tx + 40},${ty - 16}`, fill: 'none', stroke: YM9.good, 'stroke-width': 3.2 }, g);
      E('line', { x1: tx, y1: ty - 6, x2: tx, y2: ty + 6, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    } else {
      E('polygon', { points: `${tx - 52},${ty} ${tx + 52},${ty} ${tx - 52},${ty - 52}`, fill: 'rgba(167,139,250,0.22)', stroke: YM9.violet, 'stroke-width': 2.5 }, g);
      E('polyline', { points: `${tx - 52},${ty - 14} ${tx - 38},${ty - 14} ${tx - 38},${ty}`, fill: 'none', stroke: YM9.bad, 'stroke-width': 2.6 }, g);
      T(g, tx + 10, ty - 30, 'H', { size: 17, weight: 800, fill: YM9.good });
      T(g, tx - 66, ty - 22, 'S', { size: 17, weight: 800, fill: '#FFE45C' });
    }
    T(g, b.x, b.y + 58, b.sub, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  // 3. SHOWPIECE 2: Two Invalid Traps (AAA & ASS/SSA)
  const trapG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.bad, 'stroke-width': 4 }, trapG);
  T(trapG, 0, -158, 'TWO TRAPS THAT NEVER PROVE CONGRUENCE!', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Left box: AAA zooms
  E('rect', { x: -332, y: -124, width: 318, height: 294, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: YM9.bad, 'stroke-width': 2.6 }, trapG);
  T(trapG, -173, -90, '✗  AAA  (Angles Only)', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const aaaZoom = G(trapG);
  E('polygon', { points: '-52,36 52,36 -18,-48', fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 3 }, aaaZoom);
  T(aaaZoom, -6, 20, '40° 60° 80°', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(trapG, -173, 108, 'Can zoom bigger or smaller!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trapG, -173, 140, 'Proves SIMILARITY only!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right box: ASS / SSA swinging arm creates 2 different triangles!
  E('rect', { x: 14, y: -124, width: 318, height: 294, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: YM9.bad, 'stroke-width': 2.6 }, trapG);
  T(trapG, 173, -90, '✗  ASS / SSA  (Non-Included)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Baseline y = 56, pivot left A(48, 56), top vertex C(148, -34) (fixed side AC + fixed angle at A)
  // Radius r = 104 from C(148, -34) hits y = 56 at dx = sqrt(104^2 - 90^2) = 52 -> x1 = 96, x2 = 200!
  E('line', { x1: 48, y1: 56, x2: 296, y2: 56, stroke: '#94A3B8', 'stroke-width': 2.5 }, trapG);
  E('line', { x1: 48, y1: 56, x2: 148, y2: -34, stroke: YM9.sky, 'stroke-width': 3.5 }, trapG);
  // Dashed swing arc from C(148,-34) radius 104 between (96,56) and (200,56)
  E('path', { d: 'M88,46 A104,104 0 0 0 210,46', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, trapG);
  // Two valid opposite sides from C to B1(96,56) and B2(200,56)
  E('line', { x1: 148, y1: -34, x2: 96, y2: 56, stroke: YM9.rose, 'stroke-width': 3 }, trapG);
  E('line', { x1: 148, y1: -34, x2: 200, y2: 56, stroke: YM9.good, 'stroke-width': 3 }, trapG);
  const swingArm = E('line', { x1: 148, y1: -34, x2: 200, y2: 56, stroke: '#FFE45C', 'stroke-width': 4.2 }, trapG);
  E('circle', { cx: 96, cy: 56, r: 5, fill: YM9.rose }, trapG);
  E('circle', { cx: 200, cy: 56, r: 5, fill: YM9.good }, trapG);
  T(trapG, 96, 78, 'B₁', { size: 17, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(trapG, 200, 78, 'B₂', { size: 17, weight: 800, anchor: 'middle', fill: YM9.good });
  T(trapG, 173, 112, 'Same S, S, ∠ → 2 DIFFERENT', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trapG, 173, 140, 'triangles (unless ∠ = 90°)!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4 & 5. Worked RHS proof (stays across work1 & work2!)
  const rhsG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, rhsG);
  T(rhsG, 0, -158, 'WORKED PROOF:  WHICH CONDITION?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two right triangles PQR & XYZ
  E('rect', { x: -326, y: -124, width: 652, height: 186, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2 }, rhsG);
  // Triangle PQR: Q(-250, 36), R(-102, 36), P(-250, -86)
  E('polygon', { points: '-250,36 -102,36 -250,-86', fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 3 }, rhsG);
  E('polyline', { points: '-250,18 -232,18 -232,36', fill: 'none', stroke: YM9.bad, 'stroke-width': 3 }, rhsG);
  T(rhsG, -264, -84, 'P', { size: 19, weight: 800, fill: '#FFFFFF' });
  T(rhsG, -264, 48, 'Q', { size: 19, weight: 800, fill: '#FFFFFF' });
  T(rhsG, -90, 48, 'R', { size: 19, weight: 800, fill: '#FFFFFF' });
  T(rhsG, -286, -22, '7 cm', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rhsG, -156, -38, '11 cm', { size: 19, weight: 800, fill: '#FFE45C' });
  // Triangle XYZ: Y(70, 36), Z(218, 36), X(70, -86)
  E('polygon', { points: '70,36 218,36 70,-86', fill: 'rgba(86,214,155,0.22)', stroke: YM9.good, 'stroke-width': 3 }, rhsG);
  E('polyline', { points: '70,18 88,18 88,36', fill: 'none', stroke: YM9.bad, 'stroke-width': 3 }, rhsG);
  T(rhsG, 56, -84, 'X', { size: 19, weight: 800, fill: '#FFFFFF' });
  T(rhsG, 56, 48, 'Y', { size: 19, weight: 800, fill: '#FFFFFF' });
  T(rhsG, 230, 48, 'Z', { size: 19, weight: 800, fill: '#FFFFFF' });
  T(rhsG, 34, -22, '7 cm', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rhsG, 164, -38, '11 cm', { size: 19, weight: 800, fill: '#FFE45C' });
  // Hypotenuse highlights (glow in work2)
  const hypG = G(rhsG);
  E('line', { x1: -250, y1: -86, x2: -102, y2: 36, stroke: '#FFE45C', 'stroke-width': 5 }, hypG);
  E('line', { x1: 70, y1: -86, x2: 218, y2: 36, stroke: '#FFE45C', 'stroke-width': 5 }, hypG);
  // Bottom verdict boxes
  E('rect', { x: -326, y: 76, width: 326, height: 102, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.2 }, rhsG);
  T(rhsG, -163, 108, 'R: ∠Q = ∠Y = 90°', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rhsG, -163, 138, 'H: PR = XZ = 11 cm (opp. 90°)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rhsG, -163, 166, 'S: PQ = XY = 7 cm', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  const rhsAns = G(rhsG);
  E('rect', { x: 16, y: 76, width: 310, height: 102, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, rhsAns);
  T(rhsAns, 171, 114, 'NOT SAS (90° not between 7, 11)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rhsAns, 171, 156, '△PQR ≡ △XYZ   (RHS)  ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });

  // 6. 3-step proof blueprint
  const proofSt = ym9Steps(d.fg, 'FULL-MARKS CONGRUENCE PROOF BLUEPRINT', [
    ['1. ORIENT', 'Sketch both triangles facing the **EXACT SAME WAY**'],
    ['2. 3 FACTS', '3 equal pairs (**common side**, **alternate ∠s**)'],
    ['3. CONCLUDE', 'Write **△PQR ≡ △XYZ** + exact 3-letter condition!'],
  ], { w: 720, stroke: YM9.gold });

  // 7. Quick check: 5 cm, 8 cm, 10 cm -> SSS
  const qkG = ym9Card(d.fg,
    '**QUICK CHECK · SIDES 5 cm, 8 cm, 10 cm:**\n•  Triangle 1 sides: **5 cm**, **8 cm**, **10 cm**\n•  Triangle 2 sides: **5 cm**, **8 cm**, **10 cm**\n•  All 3 corresponding side pairs match  ⇒  Congruent by **SSS**  ✓',
    { w: 700, size: 25, stroke: YM9.good, icon: 'tick', tab: 'QUICK CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('four') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('traps') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'shock' } } })
    .shot(at('work1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('proof') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('quick') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'smug' } } });

  d.pop(defG, at('def') + 0.06, end('def') + 0.15, 765, 390);
  d.pop(fourG, at('four') + 0.06, end('four') + 0.15, 765, 390);
  d.pop(trapG, at('traps') + 0.06, end('traps') + 0.15, 765, 390);
  d.pop(rhsG, at('work1') + 0.06, end('work2') + 0.15, 765, 390);
  d.pop(proofSt, at('proof') + 0.06, end('proof') + 0.15, 765, 390);
  d.pop(qkG, at('quick') + 0.06, Infinity, 765, 385);

  return t => {
    d.upd(t);
    fourGs.forEach((g, i) => op(g, P(t, mid('four', 0.06 + i * 0.16), 0.25, linear)));
    // Showpiece 2 animations: AAA zooms & ASS arm swings between B1(96,56) and B2(200,56)
    const zScale = 0.72 + 0.44 * wave(t, 2.2);
    tr(aaaZoom, -173, 10, zScale);
    const sw = wave(t, 2.0);
    const ang = lerp(2.094, 1.047, sw); // 120 deg -> 60 deg from +x around C(148,-34)
    attr(swingArm, 'x2', 148 + 104 * Math.cos(ang));
    attr(swingArm, 'y2', -34 + 104 * Math.sin(ang));
    op(hypG, P(t, at('work2') + 0.05, 0.3, linear));
    op(rhsAns, P(t, mid('work2', 0.35), 0.3, pop));
    proofSt.step(1 + 2 * P(t, at('proof') + 0.12, Math.max(1.0, (end('proof') - at('proof')) * 0.56), linear));
  };
});
