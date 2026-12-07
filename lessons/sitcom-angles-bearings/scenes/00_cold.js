/* Scene 0: Cold open (no card). Room M5 map board with 4 angle-and-bearing emergencies ->
   Zoe defends "Z-angle" & 252 deg exterior -> Slope slams 0 MARKS! stamp & shows 180 - 108 = 72 deg ->
   Trig fixes radio 45 -> 045 deg -> Quad fixes 240 + 180 = 420 -> 060 deg ->
   Mr Goh rallies Room M5 -> FACTOR FICTION Episode 6 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('title', ym9Title(d.bg, 'Episode 6: Lost Our Bearings'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Establishing shot: 4 map-board emergencies + location pill
  const cFile = ym9Card(d.fg,
    '**MAP-BOARD EMERGENCIES:**\n1.  Wrote **“Z-angle”** on an exam paper   ✗\n2.  Called **360° − 108° = 252°** the exterior angle   ✗\n3.  Radioed bearing **45°** with no leading zero   ✗\n4.  Added **180°** to **240°** and invented **420°**   ✗',
    { w: 660, size: 24, stroke: YM9.bad, tab: 'CASE FILE · M5', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room M5 · Year 9 Maths Studio · Singapore', { size: 24, fill: 'rgba(13,21,40,0.94)', stroke: YM9.sky, sw: 3, color: '#FFFFFF' });

  // 2. Zoe's exam paper
  const zoeG = G(d.fg);
  E('rect', { x: -345, y: -170, width: 690, height: 340, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, zoeG);
  T(zoeG, 0, -126, 'ZOE’S GEOMETRY PAPER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top box: Z-angle
  E('rect', { x: -312, y: -96, width: 624, height: 96, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: YM9.bad, 'stroke-width': 2.5 }, zoeG);
  E('path', { d: 'M-265,-72 L-190,-72 L-255,-22 L-180,-22', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, zoeG);
  T(zoeG, 62, -56, 'Reason: “Z-angle!”   →   0 / 1', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(zoeG, 62, -20, '“Wait — why did I lose marks for Z-angle?”', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Bottom box: 252 deg
  E('rect', { x: -312, y: 18, width: 624, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: YM9.gold, 'stroke-width': 2.5 }, zoeG);
  T(zoeG, 0, 62, 'Regular pentagon exterior = 360° − 108° = 252° ???', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zoeG, 0, 102, '“Isn’t the outside of a 108° corner equal to 252°?”', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. SHOWPIECE: Slope's correction + 0 MARKS! stamp
  const slopeG = G(d.fg);
  E('rect', { x: -345, y: -178, width: 690, height: 356, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, slopeG);
  T(slopeG, 0, -134, 'TWO INSTANT FIXES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top row: Z-angle -> Alternate angles
  E('rect', { x: -312, y: -104, width: 624, height: 96, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.good, 'stroke-width': 2.5 }, slopeG);
  T(slopeG, -172, -50, '“Z-angle”  ✗', { size: 26, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(slopeG, -40, -50, '→', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(slopeG, 138, -50, 'Alternate angles  ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, 0, -20, 'Always write the exact mathematical name — never F, Z, or C!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Bottom row: pentagon vertex straight-line extension
  E('rect', { x: -312, y: 12, width: 624, height: 140, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: YM9.sky, 'stroke-width': 2.5 }, slopeG);
  // Vertex at (-125, 108): left side (-245, 108), extended right (-25, 108), slanted side up-left (-162, 34)
  E('line', { x1: -245, y1: 108, x2: -125, y2: 108, stroke: '#FFFFFF', 'stroke-width': 3.5 }, slopeG);
  E('line', { x1: -125, y1: 108, x2: -22, y2: 108, stroke: YM9.good, 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, slopeG);
  E('line', { x1: -125, y1: 108, x2: -94, y2: 34, stroke: '#FFFFFF', 'stroke-width': 3.5 }, slopeG);
  // Interior 108 deg (left of slanted line) & exterior 72 deg (right of slanted line)
  E('path', { d: 'M-125,108 L-163,108 A38,38 0 0 1 -110.4,73 Z', fill: 'rgba(56,189,248,0.32)', stroke: YM9.sky, 'stroke-width': 2.5 }, slopeG);
  E('path', { d: 'M-125,108 L-110.4,73 A38,38 0 0 1 -87,108 Z', fill: 'rgba(86,214,155,0.34)', stroke: YM9.good, 'stroke-width': 2.5 }, slopeG);
  T(slopeG, -172, 92, '108°', { size: 19, weight: 800, anchor: 'end', fill: YM9.sky });
  T(slopeG, -78, 92, '72°', { size: 20, weight: 800, fill: YM9.good });
  T(slopeG, 145, 58, '252° = REFLEX angle  ✗', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(slopeG, 145, 96, 'Exterior = 180° − 108° = 72° ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, 145, 130, 'Straight-line extension!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const zStamp = ym9Stamp(d.fg, '0 MARKS!', '#EF4444');

  // 4. Trig's radio bearing alert: 45 -> 045
  const trigG = G(d.fg);
  E('rect', { x: -345, y: -170, width: 690, height: 340, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -126, 'NOISY RADIO ALERT:  3 DIGITS ALWAYS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left mini compass (cx=-185, cy=18, r=92)
  E('circle', { cx: -185, cy: 18, r: 92, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2.5 }, trigG);
  E('line', { x1: -185, y1: 18, x2: -185, y2: -62, stroke: '#FFFFFF', 'stroke-width': 3 }, trigG);
  E('polygon', { points: '-185,-72 -192,-58 -178,-58', fill: '#FFFFFF' }, trigG);
  T(trigG, -185, -80, 'N (000°)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const b45Ray = E('line', { x1: -185, y1: 18, x2: -120, y2: -47, stroke: YM9.good, 'stroke-width': 4.5 }, trigG);
  const b45Arc = E('path', { d: 'M-185,-30 A48,48 0 0 1 -151.1,-15.9', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, trigG);
  T(trigG, -148, -26, '045°', { size: 22, weight: 800, fill: YM9.good });
  // Right callout boxes
  E('rect', { x: -45, y: -86, width: 356, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, trigG);
  T(trigG, 133, -52, '“Bearing 45°”   ✗', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(trigG, 133, -18, 'Cut-off 145° or 245° over static?!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -45, y: 18, width: 356, height: 96, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, trigG);
  T(trigG, 133, 56, 'Write THREE digits:  045°  ✓', { size: 25, weight: 800, anchor: 'middle', fill: YM9.good });
  T(trigG, 133, 94, 'From North · Clockwise · 3 figures!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Quad's 420 deg back-bearing alert
  const quadG = G(d.fg);
  E('rect', { x: -345, y: -170, width: 690, height: 340, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -126, 'BACK BEARING OVERFLOW:  420°?!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left compass (cx=-185, cy=18, r=78)
  E('circle', { cx: -185, cy: 18, r: 78, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2.5 }, quadG);
  E('line', { x1: -185, y1: 18, x2: -185, y2: -54, stroke: '#FFFFFF', 'stroke-width': 3 }, quadG);
  T(quadG, -185, -68, 'N', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 240 deg ray (SW: sin 240 = -0.866, -cos 240 = +0.5 -> dx=-65, dy=+38)
  E('line', { x1: -185, y1: 18, x2: -250, y2: 56, stroke: YM9.sky, 'stroke-width': 4 }, quadG);
  T(quadG, -252, 86, '240°', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  // 060 deg reverse ray (NE: dx=+65, dy=-38)
  const b60Ray = E('line', { x1: -185, y1: 18, x2: -120, y2: -20, stroke: YM9.good, 'stroke-width': 4.5 }, quadG);
  T(quadG, -114, -36, '060°', { size: 21, weight: 800, fill: YM9.good });
  // Right comparison
  E('rect', { x: -45, y: -86, width: 356, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, quadG);
  T(quadG, 133, -52, '240° + 180° = 420°   ✗', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(quadG, 133, -18, 'Bearings ONLY run from 000° to 359°!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -45, y: 18, width: 356, height: 96, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, quadG);
  T(quadG, 133, 56, '240° − 180° = 060°   ✓', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });
  T(quadG, 133, 94, 'At 180° or more, SUBTRACT 180°!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Mr Goh's roadmap card
  const cGoh = ym9Card(d.fg,
    '**THREE GEOMETRIC PILLARS TODAY:**\n•  **Parallel lines** — exact angle laws & zig-zag helper lines\n•  **Polygons** — interior **(n − 2) × 180°** & **Exit via Exterior**\n•  **Bearings** — **N–C–3** compasses & **±180°** back bearings!',
    { w: 660, size: 24, stroke: YM9.good, tab: 'THE PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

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
    if (stOn) { tr(zStamp, 598, 298, 0.52); zStamp.set(P(t, at('slope1') + 0.25, 0.35, linear)); }
    op(b45Ray, P(t, mid('trig1', 0.42), 0.3, linear));
    op(b45Arc, P(t, mid('trig1', 0.48), 0.3, linear));
    op(b60Ray, P(t, mid('quad1', 0.52), 0.3, linear));
  };
});
