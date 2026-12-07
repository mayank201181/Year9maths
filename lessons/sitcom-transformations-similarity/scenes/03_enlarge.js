/* Scene 3: Integer & fractional enlargements.
   SHOWPIECE 1: Unified enlargement rays from C(1, 1) scaling Object up (k = 2) and down (k = 1/2) ->
   Scale factor k = Image / Object & direction order -> Worked k = 3 from C(1, 2) ->
   Worked fractional k = 1/3 from C(3, 1) -> SHOWPIECE 2: Cinema-projector ray intersection finding C ->
   Square side 4 -> 12 cm (perimeter x3 vs area x9) -> E-S-C badge & Congruent vs Similar. */
scene('enlarge', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Unified enlargement grid (k = 2 & k = 1/2 from C)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'ENLARGEMENT RAYS FROM C:  k = 2  &  k = ½', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid area x:-328..18, y:-124..170; C at (-292, 134), step 32px
  E('rect', { x: -328, y: -124, width: 346, height: 294, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: '#334155', 'stroke-width': 2 }, discG);
  const cx = -292, cy = 134, st = 32;
  const px = dx => cx + dx * st, py = dy => cy - dy * st;
  for (let i = 0; i <= 9; i++) E('line', { x1: px(i), y1: -116, x2: px(i), y2: 162, stroke: '#334155', 'stroke-width': 1 }, discG);
  for (let j = 0; j <= 8; j++) E('line', { x1: -320, y1: py(j), x2: 10, y2: py(j), stroke: '#334155', 'stroke-width': 1 }, discG);
  // Rays from C through (2,1),(4,1),(2,3) extended to k=2.2
  E('line', { x1: cx, y1: cy, x2: px(9), y2: py(2.25), stroke: YM9.bad, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, discG);
  E('line', { x1: cx, y1: cy, x2: px(8.8), y2: py(4.4), stroke: YM9.bad, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, discG);
  E('line', { x1: cx, y1: cy, x2: px(4.6), y2: py(6.9), stroke: YM9.bad, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, discG);
  // Object (k=1): rel (2,1),(4,1),(2,3)
  E('polygon', { points: `${px(2)},${py(1)} ${px(4)},${py(1)} ${px(2)},${py(3)}`, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 2.8 }, discG);
  T(discG, px(2.65), py(1.5), 'Obj', { size: 16, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Small (k=1/2): rel (1,0.5),(2,0.5),(1,1.5)
  const smallTri = G(discG);
  E('polygon', { points: `${px(1)},${py(0.5)} ${px(2)},${py(0.5)} ${px(1)},${py(1.5)}`, fill: 'rgba(245,183,49,0.34)', stroke: '#FFE45C', 'stroke-width': 2.6 }, smallTri);
  T(smallTri, px(1.3), py(0.72), '½', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big (k=2): rel (4,2),(8,2),(4,6)
  const bigTri = G(discG);
  E('polygon', { points: `${px(4)},${py(2)} ${px(8)},${py(2)} ${px(4)},${py(6)}`, fill: 'rgba(86,214,155,0.24)', stroke: YM9.good, 'stroke-width': 3 }, bigTri);
  T(bigTri, px(5.4), py(3.2), 'k = 2', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  // Centre C dot
  E('circle', { cx, cy, r: 6.5, fill: YM9.bad, stroke: '#FFFFFF', 'stroke-width': 2 }, discG);
  T(discG, cx + 8, cy + 24, 'Centre C', { size: 17, weight: 800, fill: '#FCA5A5' });
  // Right summary panel
  E('rect', { x: 38, y: -124, width: 296, height: 294, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, 186, -86, 'ONE SCALING LAW:', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(discG, 186, -50, 'CP′ = k × CP', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 56, y: -26, width: 260, height: 52, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2 }, discG);
  T(discG, 186, 8, 'k > 1 :  Bigger & farther', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: 56, y: 38, width: 260, height: 48, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: YM9.sky, 'stroke-width': 2 }, discG);
  T(discG, 186, 68, 'k = 1 :  Same (congruent)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: 56, y: 98, width: 260, height: 56, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 2 }, discG);
  T(discG, 186, 132, '0 < k < 1 : Shrinks toward C!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Scale factor formula & order check
  const sfG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, sfG);
  T(sfG, 0, -152, 'SCALE FACTOR FORMULA & DIRECTION', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -290, y: -116, width: 580, height: 84, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 3 }, sfG);
  T(sfG, 0, -64, 'k  =  Image length  ÷  Object length', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Compare A->B vs B->A
  E('rect', { x: -322, y: -12, width: 306, height: 112, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 2.5 }, sfG);
  T(sfG, -169, 26, 'Enlarge A onto B', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(sfG, -169, 64, 'k = B ÷ A', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 16, y: -12, width: 306, height: 112, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: YM9.rose, 'stroke-width': 2.5 }, sfG);
  T(sfG, 169, 26, 'Enlarge B onto A', { size: 21, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(sfG, 169, 64, 'k = A ÷ B  (reciprocal!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -322, y: 118, width: 644, height: 54, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2 }, sfG);
  T(sfG, 0, 152, 'Check: All angles stay EQUAL & every image side is PARALLEL to its original!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Worked integer enlargement: A(3, 5), k = 3, C(1, 2) -> A'(7, 11)
  const intSt = ym9Steps(d.fg, 'INTEGER ENLARGEMENT:  A(3, 5),  k = 3,  C(1, 2)', [
    ['1. VECTOR', 'From centre C(1, 2) to A(3, 5):  **(2, 3)**'],
    ['2. SCALE ×3', 'Multiply both by k = 3:  **(3 × 2,  3 × 3) = (6, 9)**'],
    ['3. ADD TO C', 'Measure from **centre C(1, 2)**:  (1 + 6,  2 + 9)'],
    ['4. IMAGE A′', 'Final coordinates land at **A′(7, 11)**  ✓'],
  ], { w: 720, stroke: YM9.violet });

  // 4. Worked fractional enlargement: B(9, 10), k = 1/3, C(3, 1) -> B'(5, 4)
  const fracSt = ym9Steps(d.fg, 'FRACTIONAL ENLARGEMENT:  B(9, 10),  k = ⅓,  C(3, 1)', [
    ['1. VECTOR', 'From centre C(3, 1) to B(9, 10):  **(6, 9)**'],
    ['2. SCALE ×⅓', 'Divide both by 3:  **(6 ÷ 3,  9 ÷ 3) = (2, 3)**'],
    ['3. ADD TO C', 'Add to **centre C(3, 1)** — NEVER onto B!'],
    ['4. IMAGE B′', '(3 + 2,  1 + 3)  ⇒  **B′(5, 4)**  ✓'],
  ], { w: 720, stroke: YM9.good });

  // 5. SHOWPIECE 2: Cinema-projector ray intersection finding Centre C
  const rayG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, rayG);
  T(rayG, 0, -158, 'FINDING THE CENTRE:  PROJECTOR RAY LINES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -124, width: 652, height: 244, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2 }, rayG);
  // Exact intersection centre at (-250, 88)
  const rx = -250, ry = 88;
  // Object ABC: A(-130, 58), B(-60, 58), C_v(-130, -12) (rel: (120,-30),(190,-30),(120,-100))
  // Image A'B'C' (k = 2.1): rel (252,-63),(399,-63),(252,-210) -> (2,25), (149,25), (2,-122) — cap y at -110: use k=1.9:
  // rel (228,-57),(361,-57),(228,-190) -> (-22,31), (111,31), (-22,-102)
  const ptsObj = [[-130, 58], [-60, 58], [-130, -12]];
  const ptsImg = [[-22, 31], [111, 31], [-22, -102]];
  // Animated ray lines shooting back from image through object to Centre (-250, 88)
  const rayLines = ptsImg.map(([ix, iy]) => {
    const ln = E('line', { x1: ix, y1: iy, x2: rx, y2: ry, stroke: '#FFE45C', 'stroke-width': 2.8, 'stroke-dasharray': '8 5', pathLength: 1 }, rayG);
    return ln;
  });
  E('polygon', { points: ptsObj.map(p => p.join(',')).join(' '), fill: 'rgba(56,189,248,0.32)', stroke: YM9.sky, 'stroke-width': 2.8 }, rayG);
  E('polygon', { points: ptsImg.map(p => p.join(',')).join(' '), fill: 'rgba(86,214,155,0.26)', stroke: YM9.good, 'stroke-width': 3 }, rayG);
  T(rayG, -106, 46, 'Obj', { size: 17, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(rayG, 24, 16, 'Image', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rayG, -142, 76, 'A', { size: 17, weight: 800, fill: YM9.sky });
  T(rayG, -52, 76, 'B', { size: 17, weight: 800, fill: YM9.sky });
  T(rayG, -142, -18, 'C', { size: 17, weight: 800, fill: YM9.sky });
  T(rayG, -18, 52, 'A′', { size: 18, weight: 800, fill: YM9.good });
  T(rayG, 118, 52, 'B′', { size: 18, weight: 800, fill: YM9.good });
  T(rayG, -16, -104, 'C′', { size: 18, weight: 800, fill: YM9.good });
  // Glowing projector centre
  const projHit = G(rayG);
  E('circle', { cx: rx, cy: ry, r: 22, fill: glow('#FFE45C') }, projHit);
  E('circle', { cx: rx, cy: ry, r: 7.5, fill: YM9.bad, stroke: '#FFFFFF', 'stroke-width': 2.5 }, projHit);
  T(projHit, rx + 12, ry + 26, 'Centre!', { size: 20, weight: 800, fill: '#FFE45C' });
  // Projector note on right inside box
  T(rayG, 224, -56, 'Join 2–3', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rayG, 224, -26, 'matching pairs', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rayG, 224, 14, 'Rays meet', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rayG, 224, 44, 'at Centre C!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rayG, 0, 158, 'Just like a cinema projector: straight light rays cross right at the lens!', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Square side 4 cm -> 12 cm (perimeter x3 vs area x9)
  const areaG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, areaG);
  T(areaG, 0, -152, 'THINK DEEPER:  PERIMETER vs AREA (k = 3)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Small 4 cm square (56x56)
  E('rect', { x: -294, y: 12, width: 56, height: 56, fill: 'rgba(56,189,248,0.34)', stroke: YM9.sky, 'stroke-width': 3 }, areaG);
  T(areaG, -266, 94, '4 cm', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(areaG, -266, 46, '16', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(areaG, -196, 46, '× 3 →', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big 12 cm square (168x168) tiled 3x3!
  const sqCells = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const cell = E('rect', { x: -146 + c * 56, y: -100 + r * 56, width: 56, height: 56, fill: 'rgba(86,214,155,0.28)', stroke: YM9.good, 'stroke-width': 2.2 }, areaG);
      sqCells.push(cell);
    }
  }
  E('rect', { x: -146, y: -100, width: 168, height: 168, fill: 'none', stroke: YM9.good, 'stroke-width': 3.5 }, areaG);
  T(areaG, -62, 94, '12 cm  (3 × 4)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  // Right comparison stats
  E('rect', { x: 48, y: -102, width: 278, height: 96, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: YM9.sky, 'stroke-width': 2.4 }, areaG);
  T(areaG, 187, -64, 'Side & Perimeter  × 3', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(areaG, 187, -28, '16 cm  →  48 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 48, y: 14, width: 278, height: 108, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.8 }, areaG);
  T(areaG, 187, 50, 'Area  × 3²  =  × 9 !', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(areaG, 187, 84, '16 cm²  →  144 cm²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(areaG, 187, 110, '9 small squares fit inside!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(areaG, 0, 158, 'Both length AND width triple, so area scales by 3 × 3 = 9!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. E-S-C badge + Congruent vs Similar summary
  const descCmp = ym9Compare(d.fg,
    { title: 'E–S–C (3 FACTS!)', col: YM9.gold, body: '1. Word **enlargement**\n2. **Scale factor k** (integer or fraction)\n3. **Centre (a, b)** coordinates' },
    { title: 'CONGRUENT vs SIMILAR', col: YM9.good, body: '•  Reflect, Translate, Rotate → **CONGRUENT** (clones)\n•  Enlargement → **SIMILAR** (congruent only if **k = 1**)' },
    { w: 720 });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('sf') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('int1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('frac1') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('rays') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('area') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('desc') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(sfG, at('sf') + 0.06, end('sf') + 0.15, 765, 390);
  d.pop(intSt, at('int1') + 0.06, end('int1') + 0.15, 765, 390);
  d.pop(fracSt, at('frac1') + 0.06, end('frac1') + 0.15, 765, 390);
  d.pop(rayG, at('rays') + 0.06, end('rays') + 0.15, 765, 390);
  d.pop(areaG, at('area') + 0.06, end('area') + 0.15, 765, 390);
  d.pop(descCmp, at('desc') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(smallTri, P(t, mid('disc', 0.14), 0.35, linear));
    op(bigTri, P(t, mid('disc', 0.44), 0.35, linear));
    intSt.step(1 + 3 * P(t, at('int1') + 0.12, Math.max(1.2, (end('int1') - at('int1')) * 0.58), linear));
    fracSt.step(1 + 3 * P(t, at('frac1') + 0.12, Math.max(1.2, (end('frac1') - at('frac1')) * 0.58), linear));
    // Showpiece 2: rays shoot back from image through object to Centre
    rayLines.forEach((ln, i) => {
      const p = P(t, mid('rays', 0.14 + i * 0.12), 0.55, easeOut);
      attr(ln, 'stroke-dasharray', `${p.toFixed(3)} 2`);
      op(ln, p > 0.01 ? 1 : 0);
    });
    op(projHit, P(t, mid('rays', 0.52), 0.35, pop));
    sqCells.forEach((cell, i) => op(cell, P(t, mid('area', 0.22 + i * 0.045), 0.2, linear)));
  };
});
