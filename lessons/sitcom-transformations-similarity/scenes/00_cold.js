/* Scene 0: Cold open (no card). Room M5 coordinate grid with 4 transformation blunders ->
   Zoe draws x = 3 sideways & writes "Move 4 right, 2 down" -> Slope slams 0 MARKS! stamp & fixes both ->
   Trig fixes shrinking scale factor 2 -> 1/2 from centre C -> Quad exposes AAA = similar only ->
   Mr Goh frames rigid congruent moves vs similar enlargements -> FACTOR FICTION Ep 7 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('title', ym9Title(d.bg, 'Episode 7: Out of Proportion'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Helper: tall column vector (dx / dy)
  function colVec(parent, cx, cy, dx, dy, col) {
    const g = G(parent);
    E('path', { d: `M${cx - 22},${cy - 28} Q${cx - 32},${cy} ${cx - 22},${cy + 28}`, fill: 'none', stroke: col, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g);
    E('path', { d: `M${cx + 22},${cy - 28} Q${cx + 32},${cy} ${cx + 22},${cy + 28}`, fill: 'none', stroke: col, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g);
    T(g, cx, cy - 6, String(dx), { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, cy + 20, String(dy), { size: 22, weight: 800, anchor: 'middle', fill: col });
    return g;
  }

  // 1. Establishing shot: 4 grid-board blunders + location pill
  const cFile = ym9Card(d.fg,
    '**GRID-BOARD EMERGENCIES:**\n1.  Drew mirror line **x = 3** horizontally   ✗\n2.  Wrote “Move 4 right and 2 down” (no vector!)   ✗\n3.  Called a **half-size** shrink “scale factor 2”   ✗\n4.  Claimed **AAA** triangles are **congruent**   ✗',
    { w: 660, size: 24, stroke: YM9.bad, tab: 'CASE FILE · M5', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room M5 · Year 9 Maths Studio · Singapore', { size: 24, fill: 'rgba(13,21,40,0.94)', stroke: YM9.sky, sw: 3, color: '#FFFFFF' });

  // 2. Zoe's grid sheet
  const zoeG = G(d.fg);
  E('rect', { x: -345, y: -170, width: 690, height: 340, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, zoeG);
  T(zoeG, 0, -126, 'ZOE’S TRANSFORMATION SHEET', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top box: sideways x = 3
  E('rect', { x: -312, y: -96, width: 624, height: 102, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: YM9.bad, 'stroke-width': 2.5 }, zoeG);
  // Mini axes on left
  E('line', { x1: -275, y1: -14, x2: -175, y2: -14, stroke: '#94A3B8', 'stroke-width': 2 }, zoeG);
  E('line', { x1: -255, y1: -84, x2: -255, y2: -4, stroke: '#94A3B8', 'stroke-width': 2 }, zoeG);
  E('line', { x1: -280, y1: -56, x2: -170, y2: -56, stroke: YM9.bad, 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, zoeG);
  T(zoeG, -222, -64, 'x = 3 ??', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(zoeG, 75, -54, 'Reflected across “horizontal” x = 3  ✗', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(zoeG, 75, -18, '“Wait — doesn’t x go across?!”', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Bottom box: "Move 4 right, 2 down"
  E('rect', { x: -312, y: 22, width: 624, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: YM9.gold, 'stroke-width': 2.5 }, zoeG);
  T(zoeG, 0, 66, '“Move the shape 4 right and 2 down”   →   0 / 2', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zoeG, 0, 106, 'No transformation name · No column vector!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. SHOWPIECE: Slope's correction + 0 MARKS! stamp
  const slopeG = G(d.fg);
  E('rect', { x: -345, y: -178, width: 690, height: 356, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, slopeG);
  T(slopeG, 0, -134, 'TWO INSTANT FIXES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top row: vertical x = 3 through (3, 0)
  E('rect', { x: -312, y: -106, width: 624, height: 120, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: YM9.sky, 'stroke-width': 2.5 }, slopeG);
  // Mini grid showing vertical x = 3
  E('line', { x1: -292, y1: -12, x2: -172, y2: -12, stroke: '#94A3B8', 'stroke-width': 2 }, slopeG);
  E('line', { x1: -272, y1: -94, x2: -272, y2: 4, stroke: '#94A3B8', 'stroke-width': 2 }, slopeG);
  const vertLine = E('line', { x1: -216, y1: -94, x2: -216, y2: 4, stroke: YM9.good, 'stroke-width': 4, 'stroke-dasharray': '7 4' }, slopeG);
  E('circle', { cx: -216, cy: -12, r: 4.5, fill: '#FFE45C' }, slopeG);
  T(slopeG, -206, 2, '(3,0)', { size: 15, weight: 800, fill: '#FFE45C' });
  T(slopeG, -206, -74, 'x = 3', { size: 17, weight: 800, fill: YM9.good });
  T(slopeG, 92, -62, 'x = 3 is VERTICAL through (3, 0)  ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, 92, -24, 'y = 3 is the HORIZONTAL line!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Bottom row: Translation by column vector (4, -2)
  E('rect', { x: -312, y: 28, width: 624, height: 124, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 2.8 }, slopeG);
  T(slopeG, -76, 76, 'Translation by column vector', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  colVec(slopeG, 156, 86, '4', '−2', '#FFE45C');
  T(slopeG, -76, 118, 'Name the SINGLE transformation + vector!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const zStamp = ym9Stamp(d.fg, '0 MARKS!', '#EF4444');

  // 4. Trig's shrinking enlargement alert: k = 1/2
  const trigG = G(d.fg);
  E('rect', { x: -345, y: -170, width: 690, height: 340, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -126, 'SHRUNK SHAPE = FRACTIONAL SCALE FACTOR!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left mini ray diagram: C at (-288, 92)
  E('rect', { x: -315, y: -92, width: 256, height: 224, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2 }, trigG);
  E('line', { x1: -288, y1: 92, x2: -84, y2: 52, stroke: YM9.bad, 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, trigG);
  E('line', { x1: -288, y1: 92, x2: -148, y2: -62, stroke: YM9.bad, 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, trigG);
  // Big Object triangle: rel from C = (100,-20),(200,-40),(140,-150) -> (-188,72),(-88,52),(-148,-58)
  E('polygon', { points: '-188,72 -88,52 -148,-58', fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 2.5 }, trigG);
  T(trigG, -142, 34, 'Obj', { size: 17, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Small Image (k = 1/2): rel (50,-10),(100,-20),(70,-75) -> (-238,82),(-188,72),(-218,17)
  const smallImg = G(trigG);
  E('polygon', { points: '-238,82 -188,72 -218,17', fill: 'rgba(86,214,155,0.34)', stroke: YM9.good, 'stroke-width': 2.8 }, smallImg);
  T(smallImg, -214, 66, 'Img', { size: 15, weight: 800, anchor: 'middle', fill: YM9.good });
  E('circle', { cx: -288, cy: 92, r: 5.5, fill: YM9.bad }, trigG);
  T(trigG, -288, 118, 'Centre C', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Right comparison
  E('rect', { x: -38, y: -92, width: 350, height: 92, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, trigG);
  T(trigG, 137, -54, '“Scale factor 2”   ✗', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(trigG, 137, -18, 'The shape SHRANK to half its size!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -38, y: 18, width: 350, height: 114, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, trigG);
  T(trigG, 137, 56, 'k = Image ÷ Object = ½  ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(trigG, 137, 92, 'Always measure from centre C,', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(trigG, 137, 118, 'NEVER from vertex P!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Quad's AAA trap alert
  const quadG = G(d.fg);
  E('rect', { x: -345, y: -170, width: 690, height: 340, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -126, 'MATCHING ANGLES ≠ CONGRUENT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: small & big 40-60-80 triangles
  E('rect', { x: -315, y: -92, width: 280, height: 224, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2 }, quadG);
  E('polygon', { points: '-295,90 -215,90 -266,22', fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 2.5 }, quadG);
  T(quadG, -256, 78, '40° 60° 80°', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const bigTri = G(quadG);
  E('polygon', { points: '-192,90 -56,90 -142,-26', fill: 'rgba(167,139,250,0.28)', stroke: YM9.violet, 'stroke-width': 2.8 }, bigTri);
  T(bigTri, -126, 72, '40° · 60° · 80°', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(quadG, -175, 118, 'Same angles, DIFFERENT sizes!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right verdict
  E('rect', { x: -16, y: -92, width: 328, height: 92, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, quadG);
  T(quadG, 148, -54, '“Congruent by AAA”  ✗', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(quadG, 148, -18, 'Angles alone let you zoom!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -16, y: 18, width: 328, height: 114, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, quadG);
  T(quadG, 148, 56, 'AAA = SIMILAR ONLY!  ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(quadG, 148, 92, 'Congruent clones need at least', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(quadG, 148, 118, 'one matching side length!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Mr Goh's roadmap card
  const cGoh = ym9Card(d.fg,
    '**TODAY’S GEOMETRY TOOLKIT:**\n•  **Congruent moves** — reflections, translations & rotations\n•  **Similar enlargements** — integer & fractional scale factors\n•  **Proofs & ratios** — **SSS / SAS / ASA / RHS** & nested triangles!',
    { w: 670, size: 24, stroke: YM9.good, tab: 'THE PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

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
  d.pop(cGoh, at('goh1') + 0.08, end('goh1') + 0.15, 635, 325);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    const stOn = t >= at('slope1') + 0.25 && t < end('slope1') + 0.15;
    op(zStamp, stOn ? 1 : 0);
    if (stOn) { tr(zStamp, 535, 224, 0.44); zStamp.set(P(t, at('slope1') + 0.25, 0.35, linear)); }
    op(vertLine, P(t, mid('slope1', 0.12), 0.3, linear));
    op(smallImg, P(t, mid('trig1', 0.38), 0.35, linear));
    op(bigTri, P(t, mid('quad1', 0.35), 0.35, linear));
  };
});
