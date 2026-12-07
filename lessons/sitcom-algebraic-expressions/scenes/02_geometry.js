/* Scene 2: Algebraic area & perimeter.
   Garden (x+5)(x+2) minus Patio x(x-1) = 8x+10 ->
   SHOWPIECE 1: Perimeter (linear) vs Area (quadratic) + L-shape push-out trick ->
   Shaded Frame diagram (2x+5)(x+4) - x(x+1) = x^2 + 12x + 20 ->
   SHOWPIECE 2: Swimming Pool uniform 1 m path (+2w on both dimensions) ->
   Pool working steps + (L+2w)(H+2w) - LH ->
   Right-angled triangle A = 1/2(2x+6)(x+5) = x^2 + 8x + 15. */
scene('geometry', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('trig'); d.who('slope');

  // 1 & 2. Garden minus Patio cutout (stays across garden + gardencalc)
  const garG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, garG);
  T(garG, 0, -152, 'GARDEN MINUS PATIO:   DOES  x²  DISAPPEAR?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Garden green rect + patio cutout
  E('rect', { x: -294, y: -102, width: 262, height: 186, rx: 8, fill: 'rgba(34,197,94,0.28)', stroke: YM9.good, 'stroke-width': 3 }, garG);
  E('rect', { x: -240, y: -56, width: 152, height: 96, rx: 6, fill: 'rgba(148,163,184,0.32)', stroke: '#CBD5E1', 'stroke-width': 2.5, 'stroke-dasharray': '7 4' }, garG);
  T(garG, -163, -114, 'x + 5 m', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(garG, -163, 114, 'Grass = Outer − Patio', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(garG, -324, -4, 'x+2', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(garG, -164, -14, 'PATIO', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(garG, -164, 16, 'x by (x − 1)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C' });
  // Working panel (reveals on gardencalc)
  const garWork = G(garG);
  E('rect', { x: -12, y: -102, width: 342, height: 224, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, garWork);
  T(garWork, 159, -66, 'Garden = (x + 5)(x + 2)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(garWork, 159, -36, '= x² + 7x + 10', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(garWork, 159, 4, 'Patio = x(x − 1) = x² − x', { size: 21, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('line', { x1: 12, y1: 24, x2: 306, y2: 24, stroke: '#475569', 'stroke-width': 2 }, garWork);
  T(garWork, 159, 58, '(x² + 7x + 10) − (x² − x)', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(garWork, 159, 96, '= 8x + 10   (x² cancels!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(garG, 0, 158, 'Protective brackets turn −(−x) into +x!', { size: 21, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. SHOWPIECE 1: Perimeter vs Area + L-shape push-out trick
  const perG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, perG);
  T(perG, 0, -152, 'PERIMETER (LINEAR)  VS  L-SHAPE PUSH-OUT TRICK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left summary box
  E('rect', { x: -330, y: -112, width: 315, height: 256, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.sky, 'stroke-width': 2.5 }, perG);
  T(perG, -172, -74, 'PERIMETER = OUTSIDE', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(perG, -172, -32, 'P = 2(L + W) = 2L + 2W', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(perG, -172, 8, '(Linear in x!)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: -306, y1: 30, x2: -38, y2: 30, stroke: '#475569', 'stroke-width': 2 }, perG);
  T(perG, -172, 68, 'AREA = INSIDE', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(perG, -172, 108, 'A = L × W   (often x²)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right animated L-shape push-out diagram
  const lx = 26, ly = -96, lw = 276, lh = 210, cutX = 166, cutY = 2;
  // Bounding box dashed
  E('rect', { x: lx, y: ly, width: lw, height: lh, fill: 'none', stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, perG);
  // Filled L-shape
  E('path', { d: `M${lx},${ly} L${cutX},${ly} L${cutX},${cutY} L${lx + lw},${cutY} L${lx + lw},${ly + lh} L${lx},${ly + lh} Z`, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 3.5 }, perG);
  // Pushing edges (inward corner slides out to bounding box!)
  const pushH = E('line', { x1: cutX, y1: cutY, x2: lx + lw, y2: cutY, stroke: YM9.gold, 'stroke-width': 6, 'stroke-linecap': 'round' }, perG);
  const pushV = E('line', { x1: cutX, y1: ly, x2: cutX, y2: cutY, stroke: YM9.good, 'stroke-width': 6, 'stroke-linecap': 'round' }, perG);
  T(perG, lx + lw / 2, ly + lh + 32, 'Push inward corner out → same P!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Shaded Border Frame (exact guide.ts diagram!)
  const frmG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, frmG);
  T(frmG, 0, -152, 'SHADED BORDER  =  OUTER AREA  −  INNER AREA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -280, y: -92, width: 248, height: 170, rx: 6, fill: 'rgba(56,189,248,0.3)', stroke: YM9.sky, 'stroke-width': 3 }, frmG);
  E('rect', { x: -224, y: -48, width: 136, height: 82, rx: 4, fill: '#0F172A', stroke: '#E2E8F0', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, frmG);
  T(frmG, -156, -104, '2x + 5', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(frmG, -316, 0, 'x+4', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(frmG, -156, -22, 'x + 1', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(frmG, -104, 8, 'x', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(frmG, -156, 20, '(cutout)', { size: 17, weight: 600, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Working right panel
  E('rect', { x: -8, y: -96, width: 338, height: 210, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.5 }, frmG);
  T(frmG, 161, -60, 'Outer = (2x + 5)(x + 4)', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(frmG, 161, -30, '= 2x² + 13x + 20', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(frmG, 161, 8, 'Inner = x(x + 1) = x² + x', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('line', { x1: 16, y1: 28, x2: 306, y2: 28, stroke: '#475569', 'stroke-width': 2 }, frmG);
  T(frmG, 161, 60, '(2x²+13x+20) − (x²+x)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(frmG, 161, 96, '= x² + 12x + 20 ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });
  T(frmG, 0, 156, 'Tip: L-shapes can also use Split and Add into clean rectangles!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. SHOWPIECE 2: Swimming Pool Uniform 1 m Path
  const poolG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, poolG);
  T(poolG, 0, -152, 'UNIFORM BORDER:   ADD  w  ON BOTH ENDS  (+2w)!', { size: 22, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Outer border glowing
  const borderR = E('rect', { x: -240, y: -96, width: 480, height: 200, rx: 10, fill: 'rgba(245,183,49,0.24)', stroke: YM9.gold, 'stroke-width': 3.5 }, poolG);
  // Inner pool
  E('rect', { x: -165, y: -52, width: 330, height: 112, rx: 8, fill: 'rgba(56,189,248,0.42)', stroke: YM9.sky, 'stroke-width': 3 }, poolG);
  T(poolG, 0, -8, 'SWIMMING POOL', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(poolG, 0, 28, '(3x + 2) m  by  (x + 1) m', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // +1 m chips on all 4 sides
  T(poolG, -202, 8, '+1m', { size: 20, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(poolG, 202, 8, '+1m', { size: 20, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(poolG, 0, -68, '+1m', { size: 19, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(poolG, 0, 88, '+1m', { size: 19, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Outer dimension banners
  const dimOut = G(poolG);
  T(dimOut, 0, -110, 'Outer Length = (3x + 2) + 2 = 3x + 4 m', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(dimOut, 0, 146, 'Outer Width = (x + 1) + 2 = x + 3 m   (L + 2w  &  H + 2w!)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });

  // 6. Pool Path working steps
  const poolSt = ym9Steps(d.fg, 'TILED PATH AREA:   (L + 2w)(H + 2w) − LH', [
    ['1. OUTER', '(3x + 4)(x + 3)  =  **3x² + 13x + 12**'],
    ['2. POOL', '(3x + 2)(x + 1)  =  **3x² + 5x + 2**'],
    ['3. SUBTRACT', '(3x²+13x+12) − (3x²+5x+2) = **8x + 10 m²**'],
    ['4. CHECK x=2', 'Outer 10×5=50, Pool 8×3=24 → **26 = 8(2)+10 ✓**'],
  ], { w: 720, stroke: YM9.good });

  // 7. Right-angled triangle area
  const triG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, triG);
  T(triG, 0, -152, 'TRIANGLE AREA:   A  =  ½ × BASE × HEIGHT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right triangle on left
  E('polygon', { points: '-295,88 -55,88 -295,-78', fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 3.5 }, triG);
  E('rect', { x: -295, y: 66, width: 22, height: 22, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, triG);
  T(triG, -175, 120, 'base = (2x + 6) cm', { size: 21, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(triG, -278, -94, 'height = (x + 5) cm', { size: 21, weight: 800, anchor: 'start', fill: YM9.good });
  // Working right side
  E('rect', { x: -16, y: -102, width: 344, height: 232, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.5 }, triG);
  T(triG, 156, -64, 'Halve the even bracket first!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(triG, 156, -24, '½(2x + 6)  =  (x + 3)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(triG, 156, 18, '(x + 3)(x + 5)', { size: 24, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(triG, 156, 60, '=  x² + 8x + 15 cm² ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });
  T(triG, 156, 104, 'At x = 2: ½(10)(7) = 35 ✓', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('gardencalc') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('perim') - 0.05, { set: 'room', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('frame') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'neutral' } } })
    .shot(at('pool') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('poolwork') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('triangle') - 0.05, { set: 'room', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } });

  d.pop(garG, at('garden') + 0.06, end('gardencalc') + 0.15, 765, 390);
  d.pop(perG, at('perim') + 0.06, end('perim') + 0.15, 765, 390);
  d.pop(frmG, at('frame') + 0.06, end('frame') + 0.15, 765, 390);
  d.pop(poolG, at('pool') + 0.06, end('pool') + 0.15, 765, 390);
  d.pop(poolSt, at('poolwork') + 0.06, end('poolwork') + 0.15, 765, 390);
  d.pop(triG, at('triangle') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(garWork, P(t, at('gardencalc') + 0.1, 0.4, linear));
    // Push-out animation on L-shape
    const pushP = P(t, mid('perim', 0.42), 0.9, ease);
    tr(pushH, 0, lerp(0, -98, pushP));
    tr(pushV, lerp(0, 136, pushP), 0);
    // Pool glow + outer dimension labels
    op(borderR, 0.72 + 0.28 * wave(t, 1.5));
    op(dimOut, P(t, mid('pool', 0.45), 0.35, linear));
    poolSt.step(1 + 3 * P(t, at('poolwork') + 0.2, Math.max(1.5, end('poolwork') - at('poolwork') - 0.6), linear));
  };
});
