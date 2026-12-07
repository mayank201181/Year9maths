/* Scene 0: Cold open (no card). Room M5 geometry board with 4 measurement emergencies ->
   Zoe defends 4pi pizza perimeter & 3 m^2 = 300 cm^2 -> Slope slams TRAP ALERT! stamp & fixes
   4pi + 24 cm and 30,000 cm^2 -> Trig fixes cone h = 8 cm vs slant l = 10 cm + 1/3 ->
   Quad fixes 13.5 <= x < 14.5 on number line -> Mr Goh frames 5 unifying ideas ->
   FACTOR FICTION Episode 9 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('title', ym9Title(d.bg, 'Episode 9: Bound to Overflow'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Establishing shot: 4 geometry-board emergencies + location pill
  const cFile = ym9Card(d.fg,
    '**3D MEASUREMENT EMERGENCIES:**\n1.  Pizza slice perimeter = **4π cm** (no straight edges!)   ✗\n2.  Converted **3 m² = 300 cm²** (forgot to square 100!)   ✗\n3.  Plugged cone **slant height 10** into volume (no 1/3!)   ✗\n4.  Wrote **13.5 ≤ x ≤ 14.49** (skipped **14.499**!)   ✗',
    { w: 670, size: 23, stroke: YM9.bad, tab: 'CASE FILE · M5', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room M5 · Year 9 Maths Studio · Singapore', { size: 24, fill: 'rgba(13,21,40,0.94)', stroke: YM9.sky, sw: 3, color: '#FFFFFF' });

  // 2. Zoe's worksheet
  const zoeG = G(d.fg);
  E('rect', { x: -345, y: -172, width: 690, height: 344, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, zoeG);
  T(zoeG, 0, -128, 'ZOE’S MEASUREMENT WORKSHEET', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top box: pizza slice
  E('rect', { x: -312, y: -98, width: 624, height: 102, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: YM9.bad, 'stroke-width': 2.5 }, zoeG);
  // Mini pizza wedge on left
  E('path', { d: 'M-278,-14 L-196,-14 A82,82 0 0 0 -237,-85 Z', fill: 'rgba(245,183,49,0.28)', stroke: '#CBD5E1', 'stroke-width': 2.2 }, zoeG);
  E('path', { d: 'M-196,-14 A82,82 0 0 0 -237,-85', fill: 'none', stroke: YM9.sky, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, zoeG);
  T(zoeG, 62, -58, 'Pizza perimeter = 4π cm  ???', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(zoeG, 62, -22, '“Isn’t the curved crust the whole edge?”', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Bottom box: 3 m^2 = 300 cm^2
  E('rect', { x: -312, y: 20, width: 624, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: YM9.gold, 'stroke-width': 2.5 }, zoeG);
  T(zoeG, 0, 62, '1 m = 100 cm   ⇒   3 m² = 300 cm²  ???', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zoeG, 0, 102, '“Just multiply by 100, right?!”', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. SHOWPIECE: Slope's dual correction + TRAP ALERT! stamp
  const slopeG = G(d.fg);
  E('rect', { x: -345, y: -180, width: 690, height: 360, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, slopeG);
  T(slopeG, 0, -136, 'WRONG TWICE — TWO INSTANT FIXES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top row: pizza slice with glowing green straight radii
  E('rect', { x: -312, y: -106, width: 624, height: 114, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.5 }, slopeG);
  E('path', { d: 'M-278,-12 L-194,-12 A84,84 0 0 0 -236,-85 Z', fill: 'rgba(56,189,248,0.22)' }, slopeG);
  E('path', { d: 'M-194,-12 A84,84 0 0 0 -236,-85', fill: 'none', stroke: YM9.sky, 'stroke-width': 4.5 }, slopeG);
  const armsG = G(slopeG);
  E('line', { x1: -278, y1: -12, x2: -194, y2: -12, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, armsG);
  E('line', { x1: -278, y1: -12, x2: -236, y2: -85, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, armsG);
  T(armsG, -236, 4, '12 cm', { size: 15, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, 68, -62, 'Arc + BOTH radii = 4π + 24 cm  ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, 68, -24, '4π + 12 + 12  (never leave off the straight cuts!)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Bottom row: 3 m^2 = 30,000 cm^2
  E('rect', { x: -312, y: 24, width: 624, height: 122, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: YM9.sky, 'stroke-width': 2.5 }, slopeG);
  T(slopeG, 0, 62, 'Area is 2D — SQUARE the conversion factor!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(slopeG, 0, 102, '3 m² = 3 × 100² = 3 × 10,000 = 30,000 cm²  ✓', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, 0, 132, '(Not 300 cm² — 100 across AND 100 rows up!)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const zStamp = ym9Stamp(d.fg, '0 MARKS!', '#EF4444');

  // 4. Trig's cone cutaway alert
  const trigG = G(d.fg);
  E('rect', { x: -345, y: -172, width: 690, height: 344, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -128, 'CONE VOLUME ALERT:  HEIGHT vs SLANT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cone diagram on left: apex (-185,-72), base centre (-185,84), rx=82, ry=22
  E('ellipse', { cx: -185, cy: 84, rx: 82, ry: 22, fill: 'rgba(56,189,248,0.22)', stroke: '#CBD5E1', 'stroke-width': 2.5 }, trigG);
  E('path', { d: 'M-267,84 L-185,-72 L-103,84', fill: 'rgba(148,163,184,0.14)', stroke: '#E2E8F0', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, trigG);
  E('line', { x1: -185, y1: 84, x2: -103, y2: 84, stroke: YM9.sky, 'stroke-width': 3 }, trigG);
  const coneH = E('line', { x1: -185, y1: -72, x2: -185, y2: 84, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-dasharray': '7 5' }, trigG);
  E('polyline', { points: '-185,68 -169,68 -169,84', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2 }, trigG);
  E('line', { x1: -185, y1: -72, x2: -103, y2: 84, stroke: YM9.bad, 'stroke-width': 4 }, trigG);
  T(trigG, -192, 18, 'h = 8', { size: 19, weight: 800, anchor: 'end', fill: YM9.good });
  T(trigG, -134, 4, 'l = 10', { size: 19, weight: 800, fill: YM9.bad });
  T(trigG, -144, 104, 'r = 6', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Right callout boxes
  E('rect', { x: -45, y: -88, width: 356, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, trigG);
  T(trigG, 133, -52, 'π × 6² × 10   ✗', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(trigG, 133, -18, 'Wrong height (slant l) AND missing 1/3!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -45, y: 16, width: 356, height: 102, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, trigG);
  T(trigG, 133, 56, 'V = (1/3) × π × 6² × 8  ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(trigG, 133, 94, 'Always 1/3 · Always perpendicular h!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Quad's error-interval alert
  const quadG = G(d.fg);
  E('rect', { x: -345, y: -172, width: 690, height: 344, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -128, 'ERROR INTERVAL ALERT:  14 cm (NEAREST cm)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Number line across middle
  E('line', { x1: -280, y1: -24, x2: 280, y2: -24, stroke: '#94A3B8', 'stroke-width': 3 }, quadG);
  [[-220, '13'], [-110, '13.5'], [0, '14'], [110, '14.5'], [220, '15']].forEach(([x, lbl]) => {
    E('line', { x1: x, y1: -34, x2: x, y2: -14, stroke: '#CBD5E1', 'stroke-width': 2.5 }, quadG);
    T(quadG, x, 10, lbl, { size: 19, weight: 800, anchor: 'middle', fill: lbl === '13.5' ? YM9.good : lbl === '14.5' ? YM9.bad : '#FFFFFF' });
  });
  const barG = G(quadG);
  E('line', { x1: -110, y1: -62, x2: 110, y2: -62, stroke: YM9.sky, 'stroke-width': 6 }, barG);
  E('circle', { cx: -110, cy: -62, r: 9, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2.5 }, barG);
  E('circle', { cx: 110, cy: -62, r: 9, fill: '#0F172A', stroke: YM9.bad, 'stroke-width': 3.5 }, barG);
  T(barG, 72, -82, '14.499 ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bottom comparison
  E('rect', { x: -310, y: 38, width: 295, height: 96, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, quadG);
  T(quadG, -162, 76, '13.5 ≤ x ≤ 14.49   ✗', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(quadG, -162, 112, 'Skips 14.499 (still rounds to 14!)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 15, y: 38, width: 295, height: 96, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, quadG);
  T(quadG, 162, 76, '13.5 ≤ x < 14.5   ✓', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(quadG, 162, 112, 'Inclusive ≤ on LB · Strict < on UB!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Mr Goh's roadmap card
  const cGoh = ym9Card(d.fg,
    '**FIVE UNIFYING IDEAS TODAY:**\n•  **Circle sectors** — fraction **θ/360** & **ARC + TWO ARMS**\n•  **Prisms & cylinders** — cross-section × length & unrolled nets\n•  **Cones & reverse volume** — **1/3** & **l² = r² + h²**\n•  **Unit powers & bounds** — **k², k³**, capacity & **LB ≤ x < UB**!',
    { w: 670, size: 22, stroke: YM9.good, tab: 'THE PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('zoe1') - 0.05, { set: 'room', cast: { zoe: { x: 215, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('slope1') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 410, s: 1.04, mood: 'shock' } } })
    .shot(at('trig1') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 410, s: 1.04, mood: 'annoyed' } } })
    .shot(at('quad1') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 410, s: 1.04, mood: 'deadpan' } } })
    .shot(at('goh1') - 0.05, { set: 'room', cast: { mr_goh: { x: 215, y: 470, s: 0.96, mood: 'happy' }, zoe: { x: 1035, y: 485, s: 0.80, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      zoe: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      mr_goh: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      quad: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      trig: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      slope: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('zoe', at('zoe1') + 0.08, 2.7);
  d.lower('slope', at('slope1') + 0.08, 2.7);
  d.lower('trig', at('trig1') + 0.08, 2.7);
  d.lower('quad', at('quad1') + 0.08, 2.7);
  d.lower('mr_goh', at('goh1') + 0.08, 2.8);
  d.shake(at('slope1') + 0.12, 8);

  d.pop(cFile, at('open') + 0.08, end('open') + 0.15, 650, 295);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 520);
  d.pop(zoeG, at('zoe1') + 0.08, end('zoe1') + 0.15, 765, 355);
  d.pop(slopeG, at('slope1') + 0.06, end('slope1') + 0.15, 770, 360);
  d.pop(trigG, at('trig1') + 0.06, end('trig1') + 0.15, 770, 355);
  d.pop(quadG, at('quad1') + 0.06, end('quad1') + 0.15, 770, 355);
  d.pop(cGoh, at('goh1') + 0.08, end('goh1') + 0.15, 635, 330);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    const stOn = t >= at('slope1') + 0.25 && t < end('slope1') + 0.15;
    op(zStamp, stOn ? 1 : 0);
    if (stOn) { tr(zStamp, 535, 315, 0.42); zStamp.set(P(t, at('slope1') + 0.25, 0.35, linear)); }
    op(armsG, P(t, mid('slope1', 0.25), 0.3, linear));
    op(coneH, P(t, mid('trig1', 0.38), 0.3, linear));
    op(barG, P(t, mid('quad1', 0.38), 0.35, linear));
  };
});
