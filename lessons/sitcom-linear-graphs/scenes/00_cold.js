/* Scene 0: Cold open (no card). Room M5 grid board with 4 linear-graph emergencies ->
   Zoe claims x = 4 is horizontal -> Slope plots (4,0),(4,1),(4,2) stacking straight up + VERTICAL! stamp ->
   Quad flags 2y = 6x + 5 (m = 3, not 6) and 1 h 30 min = 1.5 h ->
   Trig flags solid vs dashed and 2x - y <= 4 without (0,0) test ->
   Mr Goh rallies Room M5 -> FACTOR FICTION Episode 5 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('title', ym9Title(d.bg, 'Episode 5: Crossed Lines'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Establishing shot: 4 grid-board emergencies + location pill
  const cFile = ym9Card(d.fg,
    '**GRID-BOARD EMERGENCIES:**\n1.  Drew **x = 4** as a horizontal line   ✗\n2.  Read **m = 6** from **2y = 6x + 5**   ✗\n3.  Wrote **1 h 30 min = 1.3 hours**   ✗\n4.  Shaded wrong side of **2x − y ≤ 4**   ✗',
    { w: 650, size: 25, stroke: YM9.bad, tab: 'CASE FILE · M5', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room M5 · Year 9 Maths Studio · Singapore', { size: 24, fill: 'rgba(13,21,40,0.94)', stroke: YM9.sky, sw: 3, color: '#FFFFFF' });

  // Zoe's notebook sketch: horizontal line labelled x = 4?
  const zoeG = G(d.fg);
  E('rect', { x: -335, y: -156, width: 670, height: 312, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, zoeG);
  T(zoeG, 0, -112, 'ZOE’S GRAPH BOOK:   “x = 4”', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini axes
  E('line', { x1: -220, y1: 42, x2: 220, y2: 42, stroke: '#94A3B8', 'stroke-width': 3 }, zoeG);
  E('line', { x1: -110, y1: -72, x2: -110, y2: 78, stroke: '#94A3B8', 'stroke-width': 3 }, zoeG);
  T(zoeG, 232, 48, 'x', { size: 22, weight: 800, fill: '#94A3B8' });
  T(zoeG, -110, -82, 'y', { size: 22, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  E('line', { x1: -210, y1: -26, x2: 210, y2: -26, stroke: YM9.bad, 'stroke-width': 5, 'stroke-dasharray': '10 6' }, zoeG);
  T(zoeG, 95, -40, 'x = 4 ???  (sideways!)', { size: 23, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(zoeG, 0, 118, '“The x-axis is horizontal… so x = 4 goes sideways, right?”', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // SHOWPIECE: Slope plots (4,0), (4,1), (4,2) stacking vertically + VERTICAL! stamp
  const slopeG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, slopeG);
  T(slopeG, 0, -132, 'PLOT THE POINTS WHERE  x = 4', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid lines on left side: x from 0..5 -> gx = -260 + x*58; y from 0..3 -> gy = 86 - y*54
  for (let gx = 0; gx <= 5; gx++) {
    const px = -260 + gx * 58;
    E('line', { x1: px, y1: -90, x2: px, y2: 102, stroke: 'rgba(148,163,184,0.22)', 'stroke-width': 1.5 }, slopeG);
  }
  for (let gy = 0; gy <= 3; gy++) {
    const py = 86 - gy * 54;
    E('line', { x1: -275, y1: py, x2: 45, y2: py, stroke: 'rgba(148,163,184,0.22)', 'stroke-width': 1.5 }, slopeG);
  }
  E('line', { x1: -275, y1: 86, x2: 56, y2: 86, stroke: '#E2E8F0', 'stroke-width': 3 }, slopeG);
  E('line', { x1: -260, y1: 104, x2: -260, y2: -96, stroke: '#E2E8F0', 'stroke-width': 3 }, slopeG);
  T(slopeG, 66, 92, 'x', { size: 20, weight: 800, fill: '#E2E8F0' });
  T(slopeG, -260, -104, 'y', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(slopeG, -28, 114, '4', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  const vLine = E('line', { x1: -28, y1: 98, x2: -28, y2: -90, stroke: YM9.sky, 'stroke-width': 5.5 }, slopeG);
  const pDots = [0, 1, 2].map(yv => {
    const g = G(slopeG), py = 86 - yv * 54;
    E('circle', { cx: -28, cy: py, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, g);
    T(g, -10, yv === 0 ? py - 12 : py + 7, `(4, ${yv})`, { size: 21, weight: 800, fill: '#FFE45C' });
    return g;
  });
  // Right callout box
  E('rect', { x: 86, y: -88, width: 232, height: 186, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: YM9.sky, 'stroke-width': 2.5 }, slopeG);
  T(slopeG, 202, -46, 'x stays FIXED', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(slopeG, 202, -12, 'at 4!', { size: 25, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(slopeG, 202, 34, '(4, 0), (4, 1), (4, 2)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(slopeG, 202, 72, 'Stacks STRAIGHT UP!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });
  T(slopeG, -88, 146, 'x = 4 is VERTICAL (∥ y-axis)!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const vStamp = ym9Stamp(d.fg, 'VERTICAL!', '#EF4444');

  // Quad's two alerts: 2y = 6x + 5 and 1 h 30 min = 1.5 h
  const quadG = G(d.fg);
  E('rect', { x: -345, y: -165, width: 690, height: 330, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -120, 'TWO MORE ALERTS IN ZOE’S BOOK!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -90, width: 630, height: 96, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, quadG);
  T(quadG, 0, -52, '2y = 6x + 5   →   y = 3x + 2.5', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(quadG, 0, -12, 'Divide by 2 FIRST!   m = 3  (NOT 6!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -315, y: 24, width: 630, height: 106, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2.5 }, quadG);
  T(quadG, 0, 66, '1 hour 30 minutes   =   1.5 hours', { size: 28, weight: 800, anchor: 'middle', fill: YM9.good });
  T(quadG, 0, 108, '30 min is HALF an hour — NEVER 1.3 hours!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Trig's two inequality alerts
  const trigG = G(d.fg);
  E('rect', { x: -345, y: -165, width: 690, height: 330, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -120, 'INEQUALITY BOUNDARY ALERTS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -88, width: 630, height: 92, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, trigG);
  T(trigG, 0, -50, 'Strict  <  or  >   needs a  DASHED  line (- - -)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(trigG, 0, -12, 'Solid line (───) is ONLY for  ≤  or  ≥ !', { size: 22, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -315, y: 22, width: 630, height: 108, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, trigG);
  T(trigG, 0, 64, '2x − y ≤ 4   →   Test (0, 0):  0 ≤ 4  ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });
  T(trigG, 0, 106, 'Never guess without testing a point — negative y flips the side!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Mr Goh's roadmap card
  const cGoh = ym9Card(d.fg,
    '**TODAY IN ROOM M5:**\n•  Plot explicit, implicit & **HOY–VUX** lines\n•  Find **y = mx + c** & parallel lines\n•  Decode real-life rates & break-even graphs\n•  Shade inequality regions **R** & count integers!',
    { w: 650, size: 25, stroke: YM9.good, tab: 'THE PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('zoe1') - 0.05, { set: 'room', cast: { zoe: { x: 215, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('slope1') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 410, s: 1.04, mood: 'shock' } } })
    .shot(at('quad1') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 410, s: 1.04, mood: 'annoyed' } } })
    .shot(at('trig1') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 410, s: 1.04, mood: 'deadpan' } } })
    .shot(at('goh1') - 0.05, { set: 'room', cast: { mr_goh: { x: 215, y: 470, s: 0.96, mood: 'happy' }, zoe: { x: 1035, y: 485, s: 0.80, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      zoe: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      mr_goh: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      quad: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      trig: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      slope: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('zoe', at('zoe1') + 0.08, 2.7);
  d.lower('slope', at('slope1') + 0.08, 2.7);
  d.lower('quad', at('quad1') + 0.08, 2.7);
  d.lower('trig', at('trig1') + 0.08, 2.7);
  d.lower('mr_goh', at('goh1') + 0.08, 2.8);
  d.shake(at('slope1') + 0.08, 8);

  d.pop(cFile, at('open') + 0.08, end('open') + 0.15, 650, 295);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 520);
  d.pop(zoeG, at('zoe1') + 0.08, end('zoe1') + 0.15, 765, 345);
  d.pop(slopeG, at('slope1') + 0.06, end('slope1') + 0.15, 770, 355);
  d.pop(quadG, at('quad1') + 0.06, end('quad1') + 0.15, 770, 355);
  d.pop(trigG, at('trig1') + 0.06, end('trig1') + 0.15, 770, 355);
  d.pop(cGoh, at('goh1') + 0.08, end('goh1') + 0.15, 635, 325);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    pDots.forEach((dot, i) => op(dot, P(t, mid('slope1', 0.12 + i * 0.15), 0.22, linear)));
    op(vLine, P(t, mid('slope1', 0.48), 0.3, linear));
    const stOn = t >= mid('slope1', 0.56) && t < end('slope1') + 0.15;
    op(vStamp, stOn ? 1 : 0);
    if (stOn) { tr(vStamp, 985, 500, 0.62); vStamp.set(P(t, mid('slope1', 0.56), 0.35, linear)); }
  };
});
