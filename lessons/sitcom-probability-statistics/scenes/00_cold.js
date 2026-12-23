/* Scene 0: Cold open (no card). Room M5 statistics board with 4 emergencies ->
   Zoe justifies 920/4 = 230 min and P = 1:4 ->
   Quad confessional: race bars all under 40 min + IMPOSSIBLE! stamp ->
   Slope confessional: Music 18 + Art 15 = 33 > 30 with double-counted 7 ->
   Trig confessional: CF at midpoint 30 vs 40 & ice-cream causation ->
   Mr Goh & Zoe rally with THE PLAN -> FACTOR FICTION Episode 10 title card + full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('title', ym9Title(d.bg, 'Episode 10: Against the Odds'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Establishing shot: 4 statistics-board emergencies + location pill
  const cFile = ym9Card(d.fg,
    '**STATISTICS-BOARD EMERGENCIES:**\n1.  Grouped mean = **230 min** (race under 40!)   ✗\n2.  Wrote probability as ratio **1 : 4**   ✗\n3.  **18 + 15 = 33** students in a class of **30**   ✗\n4.  Plotted CF at midpoint **30**, not **40**   ✗',
    { w: 660, size: 25, stroke: YM9.bad, tab: 'CASE FILE · M5', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room M5 · Year 9 Maths Studio · Singapore', { size: 24, fill: 'rgba(13,21,40,0.94)', stroke: YM9.sky, sw: 3, color: '#FFFFFF' });

  // 2. Zoe's homework notebook
  const zoeG = G(d.fg);
  E('rect', { x: -340, y: -168, width: 680, height: 336, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, zoeG);
  T(zoeG, 0, -124, 'ZOE’S STATISTICS HOMEWORK', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -310, y: -92, width: 620, height: 100, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, zoeG);
  T(zoeG, 0, -52, 'Estimated Mean  =  920 ÷ 4  =  230 min ???', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(zoeG, 0, -14, 'Divided by 4 table rows instead of total frequency!', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -310, y: 26, width: 620, height: 102, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 2.5 }, zoeG);
  T(zoeG, 0, 68, 'P(Blue)  =  1 : 4   ✗', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zoeG, 0, 108, 'Never write a probability as a ratio in formal exams!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. SHOWPIECE: Quad confessional — race times under 40 min vs 230 min + IMPOSSIBLE! stamp
  const quadG = G(d.fg);
  E('rect', { x: -345, y: -178, width: 690, height: 356, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -134, 'SANITY CHECK: RACE TIMES (40 STUDENTS)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini bar chart for 0..40 min
  E('line', { x1: -290, y1: 36, x2: 295, y2: 36, stroke: '#94A3B8', 'stroke-width': 3 }, quadG);
  const bars = [
    { x: -270, h: 28, lbl: '0–10', f: '4' },
    { x: -170, h: 70, lbl: '10–20', f: '10' },
    { x: -70, h: 112, lbl: '20–30', f: '16' },
    { x: 30, h: 70, lbl: '30–40', f: '10' },
  ];
  const barEls = bars.map(b => {
    const g = G(quadG);
    E('rect', { x: b.x, y: 36 - b.h, width: 78, height: b.h, rx: 8, fill: 'rgba(56,189,248,0.35)', stroke: YM9.sky, 'stroke-width': 2.5 }, g);
    T(g, b.x + 39, 36 - b.h - 8, 'f=' + b.f, { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
    T(g, b.x + 39, 64, b.lbl, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });
  // Off-scale 230 min alert box on right
  const badBox = G(quadG);
  E('rect', { x: 136, y: -88, width: 174, height: 112, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: YM9.bad, 'stroke-width': 3 }, badBox);
  T(badBox, 223, -46, 'Zoe’s mean:', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(badBox, 223, -8, '230 min!', { size: 30, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(badBox, 223, 18, 'Way past 40!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(quadG, 0, 118, 'Divide by TOTAL FREQUENCY (40):  920 ÷ 40 = 23 min ✓', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });
  const impStamp = ym9Stamp(d.fg, 'IMPOSSIBLE!', '#EF4444');

  // 4. Slope confessional: Venn double-counting alert
  const slopeG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, slopeG);
  T(slopeG, 0, -132, 'VENN ALERT:  CLASS OF 30 STUDENTS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -290, y: -98, width: 320, height: 204, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#64748B', 'stroke-width': 2.5 }, slopeG);
  T(slopeG, -282, 98, 'n(ξ) = 30', { size: 18, weight: 800, fill: '#94A3B8' });
  E('circle', { cx: -178, cy: 14, r: 72, fill: 'rgba(56,189,248,0.24)', stroke: YM9.sky, 'stroke-width': 3 }, slopeG);
  E('circle', { cx: -86, cy: 14, r: 72, fill: 'rgba(86,214,155,0.24)', stroke: YM9.good, 'stroke-width': 3 }, slopeG);
  T(slopeG, -206, -70, 'Music (18)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(slopeG, -58, -70, 'Art (15)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, -210, 22, '11', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const ovGlow = E('circle', { cx: -132, cy: 14, r: 28, fill: 'rgba(239,68,68,0.45)', stroke: YM9.bad, 'stroke-width': 3 }, slopeG);
  T(slopeG, -132, 24, '7', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(slopeG, -54, 22, '8', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(slopeG, -4, 92, '4', { size: 22, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  // Right callout
  E('rect', { x: 52, y: -98, width: 266, height: 204, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, slopeG);
  T(slopeG, 185, -58, '18 + 15 = 33  ✗', { size: 25, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(slopeG, 185, -20, 'Counted the 7 TWICE!', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('line', { x1: 76, y1: 4, x2: 294, y2: 4, stroke: '#475569', 'stroke-width': 2 }, slopeG);
  T(slopeG, 185, 42, 'Put 7 in middle FIRST!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, 185, 78, '11 + 7 + 8 + 4 = 30 ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(slopeG, 0, 144, 'Subtract the overlap so nobody is double-counted!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Trig confessional: CF upper boundary & correlation != causation
  const trigG = G(d.fg);
  E('rect', { x: -345, y: -168, width: 690, height: 336, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -124, 'TWO MORE DATA EMERGENCIES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -90, width: 630, height: 96, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, trigG);
  T(trigG, 0, -52, 'Cumulative Frequency:  Plot at 40  (NOT 30!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(trigG, 0, -14, 'Upper class boundary (Ceiling), NEVER the midpoint!', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -315, y: 24, width: 630, height: 104, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, trigG);
  T(trigG, 0, 64, 'Ice-cream sales  ≠  CAUSE of sunglasses sales!', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(trigG, 0, 104, 'Hidden third factor: HOT SUNNY WEATHER drives both!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Mr Goh's roadmap card
  const cGoh = ym9Card(d.fg,
    '**TODAY IN ROOM M5:**\n•  Theoretical probability & **relative frequency**\n•  Sample spaces, two-way tables & **Venn diagrams**\n•  Grouped mean, quartiles & **stem-and-leaf**\n•  Scatter plots, **CF curves** & **box plots**!',
    { w: 650, size: 25, stroke: YM9.good, tab: 'THE PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('zoe1') - 0.05, { set: 'room', cast: { zoe: { x: 215, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('quad1') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 410, s: 1.04, mood: 'shock' } } })
    .shot(at('slope1') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 410, s: 1.04, mood: 'annoyed' } } })
    .shot(at('trig1') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 410, s: 1.04, mood: 'deadpan' } } })
    .shot(at('goh1') - 0.05, { set: 'room', cast: { mr_goh: { x: 215, y: 470, s: 0.96, mood: 'happy' }, zoe: { x: 1035, y: 485, s: 0.80, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      zoe: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      mr_goh: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      quad: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      trig: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      slope: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('zoe', at('zoe1') + 0.08, 2.7);
  d.lower('quad', at('quad1') + 0.08, 2.7);
  d.lower('slope', at('slope1') + 0.08, 2.7);
  d.lower('trig', at('trig1') + 0.08, 2.7);
  d.lower('mr_goh', at('goh1') + 0.08, 2.8);
  d.shake(at('quad1') + 0.08, 8);

  d.pop(cFile, at('open') + 0.08, end('open') + 0.15, 650, 295);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 525);
  d.pop(zoeG, at('zoe1') + 0.08, end('zoe1') + 0.15, 765, 355);
  d.pop(quadG, at('quad1') + 0.06, end('quad1') + 0.15, 770, 355);
  d.pop(slopeG, at('slope1') + 0.06, end('slope1') + 0.15, 770, 355);
  d.pop(trigG, at('trig1') + 0.06, end('trig1') + 0.15, 770, 355);
  d.pop(cGoh, at('goh1') + 0.08, end('goh1') + 0.15, 635, 325);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    barEls.forEach((b, i) => op(b, P(t, mid('quad1', 0.08 + i * 0.09), 0.22, linear)));
    op(badBox, P(t, mid('quad1', 0.46), 0.25, linear));
    const stOn = t >= mid('quad1', 0.56) && t < end('quad1') + 0.15;
    op(impStamp, stOn ? 1 : 0);
    if (stOn) { tr(impStamp, 992, 345, 0.52); impStamp.set(P(t, mid('quad1', 0.56), 0.35, linear)); }
    op(ovGlow, 0.45 + 0.5 * wave(t, 0.9));
  };
});
