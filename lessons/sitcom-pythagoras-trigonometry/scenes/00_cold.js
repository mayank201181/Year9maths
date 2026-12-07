/* Scene 0: Cold open (no card). Room M5 geometry board with 4 right-triangle emergencies ->
   Zoe's roof-gable triangle ("bottom = adjacent" & sqrt(3^2+4^2) = 7) ->
   SHOWPIECE: Trig shoots an animated arrow from the 90 deg peak to the bottom side + HYPOTENUSE! stamp + sqrt(9+16)=5 ->
   Quad flags adding on a shorter leg & forgetting to halve an isosceles base (12 -> 6) ->
   Slope flags RAD mode & 9 * sin 35 = 5.2 < 9 ->
   Mr Goh rallies Room M5 -> FACTOR FICTION Episode 8 title card with all 5 cast puppets. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('title', ym9Title(d.bg, 'Episode 8: Right Angle, Wrong Side'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Establishing shot: Case File M5 card + location pill
  const cFile = ym9Card(d.fg,
    '**GEOMETRY-BOARD EMERGENCIES:**\n1.  Labelled a roof’s **hypotenuse** as **Adjacent**   ✗\n2.  Wrote **√(3² + 4²) = 3 + 4 = 7**   ✗\n3.  Added squares on a **shorter leg** & skipped halving   ✗\n4.  Calculator in **RAD** & multiplied **9 × sin 35°**   ✗',
    { w: 690, size: 24, stroke: YM9.bad, tab: 'CASE FILE · M5', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room M5 · Year 9 Maths Studio · Singapore', { size: 24, fill: 'rgba(13,21,40,0.94)', stroke: YM9.sky, sw: 3, color: '#FFFFFF' });

  // Zoe's notebook sketch: roof-gable right triangle resting on its hypotenuse + sqrt(3^2+4^2)=7
  const zoeG = G(d.fg);
  E('rect', { x: -345, y: -182, width: 690, height: 364, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, zoeG);
  T(zoeG, 0, -138, 'ZOE’S NOTEBOOK:  ROOF GABLE & ROOT SHORTCUT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Roof triangle resting on horizontal hypotenuse: left=(-290, 62), right=(20, 62), peak=(-135, -93) -> legs length 155*sqrt(2), 90 deg at peak!
  E('polygon', { points: '-290,62 20,62 -135,-93', fill: 'rgba(56,189,248,0.16)', stroke: '#E2E8F0', 'stroke-width': 3.5 }, zoeG);
  // Right-angle box at peak (-135, -93): legs go (-1,+1)/sqrt2 and (+1,+1)/sqrt2; step=18 -> (-148,-80), (-135,-67), (-122,-80)
  E('polyline', { points: '-148,-80 -135,-67 -122,-80', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, zoeG);
  T(zoeG, -135, -104, '90°', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -290, y1: 62, x2: 20, y2: 62, stroke: YM9.bad, 'stroke-width': 5.5 }, zoeG);
  T(zoeG, -135, 94, '“Adjacent” (bottom!?)  ✗', { size: 21, weight: 800, anchor: 'middle', fill: YM9.bad });
  // Right half: sqrt myth
  E('rect', { x: 48, y: -96, width: 274, height: 208, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, zoeG);
  T(zoeG, 185, -56, 'Zoe’s Shortcut:', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(zoeG, 185, -10, '√(3² + 4²)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(zoeG, 185, 34, '= 3 + 4 = 7  ?!', { size: 27, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(zoeG, 185, 82, '“Just cancel the squares?”', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(zoeG, 0, 148, 'Two classic traps before the bell even rings!', { size: 21, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // SHOWPIECE: Trig shoots arrow from 90 deg peak to bottom + HYPOTENUSE! stamp + sqrt(9+16)=5
  const trigG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -146, 'TRIG’S RESCUE:  FOLLOW THE 90° BOX FIRST!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left roof triangle
  E('polygon', { points: '-310,68 0,68 -155,-87', fill: 'rgba(56,189,248,0.14)', stroke: '#E2E8F0', 'stroke-width': 3.5 }, trigG);
  E('polyline', { points: '-168,-74 -155,-61 -142,-74', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.2 }, trigG);
  const hypLine = E('line', { x1: -310, y1: 68, x2: 0, y2: 68, stroke: YM9.sky, 'stroke-width': 6 }, trigG);
  const peakArr = arrow(trigG, -155, -52, -155, 56, { color: '#FFE45C', width: 5, head: 16 });
  const hypLbl = T(trigG, -155, 102, 'H = HYPOTENUSE (longest!)', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Right square-first fix
  const rootFix = G(trigG);
  E('rect', { x: 26, y: -96, width: 298, height: 224, rx: 14, fill: 'rgba(86,214,155,0.15)', stroke: YM9.good, 'stroke-width': 3 }, rootFix);
  T(rootFix, 175, -58, 'SQUARE → ADD → ROOT', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rootFix, 175, -14, '√(3² + 4²)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rootFix, 175, 28, '= √(9 + 16)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rootFix, 175, 72, '= √25 = 5  ✓', { size: 30, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rootFix, 175, 110, 'NEVER 3 + 4 = 7!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(trigG, 0, 158, 'Hypotenuse is ALWAYS opposite 90° — even if it sits at the bottom!', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const hStamp = ym9Stamp(d.fg, 'HYPOTENUSE!', '#EF4444');

  // Quad's two alerts: shorter leg subtract + halve isosceles base
  const quadG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -130, 'TWO PYTHAGORAS ALERTS IN ZOE’S BOOK!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -96, width: 630, height: 102, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, quadG);
  T(quadG, 0, -56, 'Finding a SHORTER LEG?   SUBTRACT squares!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(quadG, 0, -16, 'a = √(c² − b²)  — adding makes a leg longer than H! ✗', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -315, y: 24, width: 630, height: 112, rx: 14, fill: 'rgba(86,214,155,0.15)', stroke: YM9.good, 'stroke-width': 2.5 }, quadG);
  T(quadG, 0, 64, 'Isosceles base 12 cm  →  HALVE FIRST to 6 cm!', { size: 25, weight: 800, anchor: 'middle', fill: YM9.good });
  T(quadG, 0, 108, 'h = √(10² − 6²) = √64 = 8 cm   (NEVER √(10² − 12²)!)', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Slope's two alerts: RAD vs DEG + 9 * sin 35 = 5.2 < 9
  const slopeG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, slopeG);
  T(slopeG, 0, -130, 'CALCULATOR & SOH CAH TOA ALERTS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini calc status bar
  E('rect', { x: -315, y: -96, width: 630, height: 96, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: YM9.sky, 'stroke-width': 2.5 }, slopeG);
  E('rect', { x: -285, y: -74, width: 120, height: 50, rx: 8, fill: 'rgba(239,68,68,0.25)', stroke: YM9.bad, 'stroke-width': 2.5 }, slopeG);
  T(slopeG, -225, -40, 'RAD  ✗', { size: 24, weight: 800, anchor: 'middle', fill: YM9.bad });
  arrow(slopeG, -150, -49, -82, -49, { color: '#FFE45C', width: 4, head: 13 });
  E('rect', { x: -66, y: -74, width: 136, height: 50, rx: 8, fill: 'rgba(86,214,155,0.25)', stroke: YM9.good, 'stroke-width': 3 }, slopeG);
  T(slopeG, 2, -40, 'DEG  ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, 192, -42, 'Check D / DEG FIRST!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Second strip: sin 35 = 9/y
  E('rect', { x: -315, y: 20, width: 630, height: 120, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, slopeG);
  T(slopeG, 0, 56, 'sin 35° = 9 ÷ y   (unknown on BOTTOM → DIVIDE!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(slopeG, 0, 92, '✗  9 × sin 35° = 5.2 cm  (shorter than leg 9!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(slopeG, 0, 124, '✓  9 ÷ sin 35° = 15.7 cm  (hypotenuse > 9!)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });

  // Mr Goh's roadmap card
  const cGoh = ym9Card(d.fg,
    '**TODAY IN ROOM M5:**\n•  Label **H, O, A** cleanly on ANY tilted triangle\n•  Master **Pythagoras’ theorem** & 2D problem solving\n•  Unlock **SOH · CAH · TOA** from similar right triangles\n•  Find missing lengths & **inverse trig** angles!',
    { w: 660, size: 24, stroke: YM9.good, tab: 'THE PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('zoe1') - 0.05, { set: 'room', cast: { zoe: { x: 215, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('trig1') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 410, s: 1.04, mood: 'shock' } } })
    .shot(at('quad1') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 410, s: 1.04, mood: 'annoyed' } } })
    .shot(at('slope1') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 410, s: 1.04, mood: 'deadpan' } } })
    .shot(at('goh1') - 0.05, { set: 'room', cast: { mr_goh: { x: 215, y: 470, s: 0.96, mood: 'happy' }, zoe: { x: 1035, y: 485, s: 0.80, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      zoe: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      mr_goh: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      quad: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      trig: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      slope: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('zoe', at('zoe1') + 0.08, 2.7);
  d.lower('trig', at('trig1') + 0.08, 2.7);
  d.lower('quad', at('quad1') + 0.08, 2.7);
  d.lower('slope', at('slope1') + 0.08, 2.7);
  d.lower('mr_goh', at('goh1') + 0.08, 2.8);
  d.shake(at('trig1') + 0.08, 8);

  d.pop(cFile, at('open') + 0.08, end('open') + 0.15, 650, 295);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 525);
  d.pop(zoeG, at('zoe1') + 0.08, end('zoe1') + 0.15, 765, 365);
  d.pop(trigG, at('trig1') + 0.06, end('trig1') + 0.15, 770, 365);
  d.pop(quadG, at('quad1') + 0.06, end('quad1') + 0.15, 770, 365);
  d.pop(slopeG, at('slope1') + 0.06, end('slope1') + 0.15, 770, 365);
  d.pop(cGoh, at('goh1') + 0.08, end('goh1') + 0.15, 635, 330);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    peakArr.set(P(t, mid('trig1', 0.06), 0.35, easeOut));
    op(hypLine, P(t, mid('trig1', 0.18), 0.25, linear));
    op(hypLbl, P(t, mid('trig1', 0.22), 0.25, linear));
    op(rootFix, P(t, mid('trig1', 0.50), 0.30, linear));
    const stOn = t >= mid('trig1', 0.28) && t < end('trig1') + 0.15;
    op(hStamp, stOn ? 1 : 0);
    if (stOn) { tr(hStamp, 615, 385, 0.50); hStamp.set(P(t, mid('trig1', 0.28), 0.35, linear)); }
  };
});
