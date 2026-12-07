/* Scene 4: Inequality regions & test points.
   SHOWPIECE 1: Animated half-plane split for y >= x with test point (2, 5) ->
   4-Step Method (Solid <=,>= vs Dashed <,>, Extra ink = extra ink) ->
   Why one off-line test point (0, 0) proves the whole side ->
   Origin-boundary fallback y = 2x (test (1, 0) or (0, 1)) ->
   Worked implicit grid 2x + 3y < 10 testing (0, 0) inside vs (3, 2) outside ->
   SHOWPIECE 2: Negative-y trap 2x - y <= 4 (test (0, 0) -> ABOVE; flip to y >= 2x - 4) ->
   Step 4 exam shading instructions comparison. */
scene('inequal', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  function mkGrid(parent, o) {
    const g = G(parent);
    const sx = x => o.ox + (x - o.xmin) * o.ux;
    const sy = y => o.oy + (o.ymax - y) * o.uy;
    for (let x = Math.ceil(o.xmin); x <= Math.floor(o.xmax); x++) {
      E('line', { x1: sx(x), y1: sy(o.ymax), x2: sx(x), y2: sy(o.ymin), stroke: 'rgba(148,163,184,0.18)', 'stroke-width': 1.2 }, g);
    }
    for (let y = Math.ceil(o.ymin); y <= Math.floor(o.ymax); y++) {
      E('line', { x1: sx(o.xmin), y1: sy(y), x2: sx(o.xmax), y2: sy(y), stroke: 'rgba(148,163,184,0.18)', 'stroke-width': 1.2 }, g);
    }
    E('line', { x1: sx(o.xmin) - 6, y1: sy(0), x2: sx(o.xmax) + 10, y2: sy(0), stroke: '#E2E8F0', 'stroke-width': 2.5 }, g);
    E('line', { x1: sx(0), y1: sy(o.ymin) + 6, x2: sx(0), y2: sy(o.ymax) - 10, stroke: '#E2E8F0', 'stroke-width': 2.5 }, g);
    T(g, sx(o.xmax) + 16, sy(0) + 6, 'x', { size: 18, weight: 800, fill: '#E2E8F0' });
    T(g, sx(0), sy(o.ymax) - 14, 'y', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    (o.xticks || []).forEach(v => T(g, sx(v), sy(0) + 19, String(v), { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB }));
    (o.yticks || []).forEach(v => T(g, sx(0) - 9, sy(v) + 5, String(v), { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB }));
    return { g, sx, sy };
  }

  // 1. SHOWPIECE 1: Half-plane split for y >= x with test point (2, 5)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'EQUATION = LINE   ·   INEQUALITY = HALF-PLANE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gr1 = mkGrid(discG, { ox: -312, oy: -108, xmin: -1, xmax: 6, ymin: -1, ymax: 6, ux: 38, uy: 38, xticks: [2, 4, 6], yticks: [2, 5] });
  const halfPoly = E('polygon', { points: `${gr1.sx(-1)},${gr1.sy(-1)} ${gr1.sx(-1)},${gr1.sy(6)} ${gr1.sx(6)},${gr1.sy(6)}`, fill: 'rgba(56,189,248,0.28)' }, gr1.g);
  const yxLine = E('line', { x1: gr1.sx(-1), y1: gr1.sy(-1), x2: gr1.sx(6), y2: gr1.sy(6), stroke: YM9.good, 'stroke-width': 4.8, pathLength: 1, 'stroke-dasharray': '1 1' }, gr1.g);
  T(gr1.g, gr1.sx(4.7), gr1.sy(3.8), 'y = x', { size: 20, weight: 800, fill: YM9.good });
  const pt25 = G(gr1.g);
  E('circle', { cx: gr1.sx(2), cy: gr1.sy(5), r: 8.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, pt25);
  T(pt25, gr1.sx(2) + 12, gr1.sy(5) + 6, '(2, 5) ✓', { size: 19, weight: 800, fill: '#FFE45C' });
  // Right box
  E('rect', { x: 24, y: -110, width: 306, height: 268, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, 177, -70, 'PLOT:   y ≥ x', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(discG, 177, -26, 'Test point (2, 5):', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(discG, 177, 12, 'Is  5 ≥ 2 ?   YES! ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  E('line', { x1: 48, y1: 36, x2: 306, y2: 36, stroke: '#475569', 'stroke-width': 2 }, discG);
  T(discG, 177, 74, '≥ includes “or equal to”', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(discG, 177, 110, '⇒  SOLID boundary line!', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(discG, 177, 142, 'Keep the entire half ABOVE!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. 4-Step Method: Solid vs Dashed ("Extra ink = extra ink")
  const stepG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, stepG);
  T(stepG, 0, -150, 'STEPS 1 & 2:   BOUNDARY LINE — SOLID OR DASHED?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: SOLID
  const solB = G(stepG);
  E('rect', { x: -322, y: -112, width: 306, height: 186, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 3 }, solB);
  T(solB, -169, -72, '≤   or   ≥', { size: 36, weight: 800, anchor: 'middle', fill: YM9.good });
  E('line', { x1: -282, y1: -24, x2: -56, y2: -24, stroke: YM9.good, 'stroke-width': 6 }, solB);
  T(solB, -169, 18, 'SOLID LINE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(solB, -169, 54, 'Points ON line INCLUDED ✓', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right box: DASHED
  const dshB = G(stepG);
  E('rect', { x: 16, y: -112, width: 306, height: 186, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: YM9.bad, 'stroke-width': 3 }, dshB);
  T(dshB, 169, -72, '<   or   >', { size: 36, weight: 800, anchor: 'middle', fill: YM9.bad });
  E('line', { x1: 56, y1: -24, x2: 282, y2: -24, stroke: YM9.bad, 'stroke-width': 6, 'stroke-dasharray': '14 10' }, dshB);
  T(dshB, 169, 18, 'DASHED LINE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dshB, 169, 54, 'Points ON line EXCLUDED ✗', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Gold mnemonic banner
  E('rect', { x: -322, y: 98, width: 644, height: 68, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: YM9.gold, 'stroke-width': 3 }, stepG);
  T(stepG, 0, 140, 'EXTRA INK IN THE SIGN  =  EXTRA INK ON THE LINE!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Step 3: Why testing (0, 0) proves the whole side
  const cTest = ym9Card(d.fg,
    '**STEP 3 · TEST ONE OFF-LINE POINT:**\nPlug **(0, 0)** into the inequality (whenever the line misses the origin):\n•  Statement **TRUE** → keep the side WITH **(0, 0)**\n•  Statement **FALSE** → keep the **OPPOSITE** side\nLinear expressions can’t flip sign without crossing the line — one test proves the **ENTIRE half-plane**!',
    { w: 710, size: 24, stroke: YM9.sky, tab: 'TEST POINT RULE', tabCol: '#0369A1', boldFill: '#56D69B' });

  // 4. Origin boundary fallback: y = 2x
  const orgG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, orgG);
  T(orgG, 0, -152, 'WHAT IF THE LINE PASSES THROUGH (0, 0)?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const grO = mkGrid(orgG, { ox: -310, oy: -104, xmin: -2, xmax: 3, ymin: -2, ymax: 4, ux: 54, uy: 42, xticks: [-1, 1, 2], yticks: [-1, 1, 2, 4] });
  E('line', { x1: grO.sx(-1), y1: grO.sy(-2), x2: grO.sx(2), y2: grO.sy(4), stroke: YM9.sky, 'stroke-width': 4.5 }, grO.g);
  T(grO.g, grO.sx(2.1), grO.sy(3.5), 'y = 2x', { size: 19, weight: 800, fill: YM9.sky });
  // Red X on (0,0)
  E('circle', { cx: grO.sx(0), cy: grO.sy(0), r: 10, fill: 'rgba(239,68,68,0.35)', stroke: YM9.bad, 'stroke-width': 3 }, grO.g);
  T(grO.g, grO.sx(0) - 10, grO.sy(0) + 22, '(0,0) ✗', { size: 17, weight: 800, anchor: 'end', fill: YM9.bad });
  // Green checks on (1,0) and (0,1)
  const altPts = G(grO.g);
  E('circle', { cx: grO.sx(1), cy: grO.sy(0), r: 8, fill: YM9.good, stroke: '#0F172A', 'stroke-width': 2 }, altPts);
  T(altPts, grO.sx(1) + 10, grO.sy(0) - 10, '(1, 0) ✓', { size: 18, weight: 800, fill: YM9.good });
  E('circle', { cx: grO.sx(0), cy: grO.sy(1), r: 8, fill: YM9.good, stroke: '#0F172A', 'stroke-width': 2 }, altPts);
  T(altPts, grO.sx(0) - 12, grO.sy(1) - 8, '(0, 1) ✓', { size: 18, weight: 800, anchor: 'end', fill: YM9.good });
  // Right callout
  E('rect', { x: 24, y: -102, width: 306, height: 236, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.violet, 'stroke-width': 2.5 }, orgG);
  T(orgG, 177, -60, 'On  y = 2x:', { size: 23, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(orgG, 177, -22, '(0, 0) sits ON the line —', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(orgG, 177, 10, 'it CANNOT pick a side!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.bad, font: FB });
  E('line', { x1: 50, y1: 34, x2: 304, y2: 34, stroke: '#475569', 'stroke-width': 2 }, orgG);
  T(orgG, 177, 74, 'Use an easy axis point:', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(orgG, 177, 114, '(1, 0)  or  (0, 1)  ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });

  // 5. Worked implicit grid: 2x + 3y < 10
  const impG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, impG);
  T(impG, 0, -158, 'WORKED EXAMPLE:   2x + 3y < 10', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const grI = mkGrid(impG, { ox: -312, oy: -104, xmin: -1, xmax: 6, ymin: -1, ymax: 4, ux: 42, uy: 50, xticks: [3, 5], yticks: [2, 4] });
  const impShade = E('polygon', { points: `${grI.sx(-1)},${grI.sy(4)} ${grI.sx(6)},${grI.sy(-2 / 3)} ${grI.sx(6)},${grI.sy(-1)} ${grI.sx(-1)},${grI.sy(-1)}`, fill: 'rgba(86,214,155,0.22)' }, grI.g);
  E('line', { x1: grI.sx(-1), y1: grI.sy(4), x2: grI.sx(6), y2: grI.sy(-2 / 3), stroke: YM9.bad, 'stroke-width': 4.5, 'stroke-dasharray': '11 8' }, grI.g);
  const dot00 = G(grI.g), dot32 = G(grI.g);
  E('circle', { cx: grI.sx(0), cy: grI.sy(0), r: 8.5, fill: YM9.good, stroke: '#0F172A', 'stroke-width': 2.5 }, dot00);
  T(dot00, grI.sx(0) + 12, grI.sy(0) - 10, '(0, 0) ✓', { size: 19, weight: 800, fill: YM9.good });
  E('circle', { cx: grI.sx(3), cy: grI.sy(2), r: 8.5, fill: YM9.bad, stroke: '#FFFFFF', 'stroke-width': 2.5 }, dot32);
  T(dot32, grI.sx(3) + 12, grI.sy(2) - 8, '(3, 2) ✗', { size: 19, weight: 800, fill: YM9.bad });
  // Right test cards
  E('rect', { x: 48, y: -108, width: 284, height: 102, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, impG);
  T(impG, 190, -72, 'Test (0, 0):', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(impG, 190, -40, '2(0) + 3(0) = 0 < 10  ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(impG, 190, -14, 'INSIDE the region!', { size: 18, weight: 700, anchor: 'middle', fill: YM9.good, font: FB });
  E('rect', { x: 48, y: 12, width: 284, height: 102, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, impG);
  T(impG, 190, 48, 'Test (3, 2):', { size: 20, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(impG, 190, 80, '6 + 6 = 12 < 10  ✗', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(impG, 190, 106, 'OUTSIDE! Dashed boundary!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. SHOWPIECE 2: Negative-y trap 2x - y <= 4
  const negG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.bad, 'stroke-width': 4 }, negG);
  T(negG, 0, -158, 'NEGATIVE y TRAP:   2x − y ≤ 4', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const grN = mkGrid(negG, { ox: -312, oy: -104, xmin: -1, xmax: 4, ymin: -4, ymax: 3, ux: 54, uy: 36, xticks: [2, 4], yticks: [-4, -2, 2] });
  const negShade = E('polygon', { points: `${grN.sx(-1)},${grN.sy(3)} ${grN.sx(3.5)},${grN.sy(3)} ${grN.sx(0)},${grN.sy(-4)} ${grN.sx(-1)},${grN.sy(-4)}`, fill: 'rgba(86,214,155,0.24)' }, grN.g);
  E('line', { x1: grN.sx(0), y1: grN.sy(-4), x2: grN.sx(3.5), y2: grN.sy(3), stroke: YM9.good, 'stroke-width': 4.5 }, grN.g);
  const neg00 = G(grN.g);
  E('circle', { cx: grN.sx(0), cy: grN.sy(0), r: 8.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, neg00);
  T(neg00, grN.sx(0) + 12, grN.sy(0) - 10, '(0, 0) ✓', { size: 19, weight: 800, fill: '#FFE45C' });
  T(grN.g, grN.sx(0.2), grN.sy(1.7), 'ABOVE!', { size: 21, weight: 800, fill: YM9.good });
  // Right panel
  E('rect', { x: 26, y: -110, width: 306, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.bad, 'stroke-width': 2.5 }, negG);
  T(negG, 179, -74, '✗ DON’T blindly shade below!', { size: 19, weight: 800, anchor: 'middle', fill: YM9.bad });
  E('line', { x1: 48, y1: -52, x2: 310, y2: -52, stroke: '#475569', 'stroke-width': 2 }, negG);
  T(negG, 179, -18, '1. Test (0, 0):  0 ≤ 4  ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(negG, 179, 14, '(0, 0) is ABOVE the line!', { size: 19, weight: 700, anchor: 'middle', fill: YM9.good, font: FB });
  E('line', { x1: 48, y1: 36, x2: 310, y2: 36, stroke: '#475569', 'stroke-width': 2 }, negG);
  const flipBox = G(negG);
  T(flipBox, 179, 72, '2. Or rearrange ÷ (−1):', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(flipBox, 179, 108, '−y ≤ −2x + 4', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(flipBox, 179, 144, '⇒   y ≥ 2x − 4   (FLIPS!)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });

  // 7. Step 4: Exam shading instructions comparison
  const cmpShade = ym9Compare(d.fg,
    { title: 'SHADE WANTED', col: YM9.sky,
      body: '“Shade the region **R** that satisfies the inequalities.”\n\nShade the **TRUE** overlap and label it **R**!' },
    { title: 'LEAVE R UNSHADED', col: YM9.gold,
      body: '“Shade the **unwanted** regions and leave **R** unshaded.”\n\nCross out FALSE sides; clean white space = **R**!' },
    { w: 720 });

  /* shots */
  d.shot(0, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('fourstep') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('testpt') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('originline') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'neutral' } } })
    .shot(at('workimp') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('negy') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'shock' } } })
    .shot(at('shadeinst') - 0.05, { set: 'room', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'deadpan' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(stepG, at('fourstep') + 0.06, end('fourstep') + 0.15, 765, 390);
  d.pop(cTest, at('testpt') + 0.06, end('testpt') + 0.15, 765, 385);
  d.pop(orgG, at('originline') + 0.06, end('originline') + 0.15, 770, 390);
  d.pop(impG, at('workimp') + 0.06, end('workimp') + 0.15, 765, 390);
  d.pop(negG, at('negy') + 0.06, end('negy') + 0.15, 765, 390);
  d.pop(cmpShade, at('shadeinst') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    yxLine.setAttribute('stroke-dashoffset', (1 - P(t, mid('disc', 0.12), 0.4, easeOut)).toFixed(4));
    op(pt25, P(t, mid('disc', 0.36), 0.25, linear));
    op(halfPoly, P(t, mid('disc', 0.56), 0.35, linear));

    op(solB, P(t, mid('fourstep', 0.22), 0.28, linear));
    op(dshB, P(t, mid('fourstep', 0.46), 0.28, linear));

    op(altPts, P(t, mid('originline', 0.52), 0.3, linear));

    op(dot00, P(t, mid('workimp', 0.18), 0.25, linear));
    op(dot32, P(t, mid('workimp', 0.46), 0.25, linear));
    op(impShade, P(t, mid('workimp', 0.68), 0.35, linear));

    op(neg00, P(t, mid('negy', 0.28), 0.25, linear));
    op(negShade, P(t, mid('negy', 0.40), 0.35, linear));
    op(flipBox, P(t, mid('negy', 0.62), 0.3, linear));
  };
});
