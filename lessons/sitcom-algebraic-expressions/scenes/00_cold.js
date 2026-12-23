/* Scene 0: Cold open (no card). Room M5 whiteboard with 4 algebraic emergencies ->
   Zoe defends (x - 5)^2 = x^2 - 25 -> Quad busts it at x = 10 with stamp + shake ->
   Trig shows pool path +2w -> Slope flags -3^2 and t on both sides ->
   Mr Goh rallies Room M5 -> FACTOR FICTION Episode 3 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('title', ym9Title(d.bg, 'Episode 3: The Missing Middle Term'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Establishing shot: 4 whiteboard emergencies + location chip
  const cFile = ym9Card(d.fg,
    '**WHITEBOARD EMERGENCIES:**\n1.  (x − 5)² = x² − 25   ✗\n2.  Pool border: L + 1 instead of L + 2   ✗\n3.  (−3)² typed as −3²   (no brackets!)   ✗\n4.  t = (y + 7 − mt)/4   (t on BOTH sides!)   ✗',
    { w: 640, size: 25, stroke: YM9.bad, tab: 'CASE FILE · M5', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const loc = chip(d.fg, 'Room M5 · Year 9 Maths Studio · Singapore', { size: 24, fill: 'rgba(13,21,40,0.94)', stroke: YM9.sky, sw: 3, color: '#FFFFFF' });

  // Zoe's faulty expansion
  const cZoe = ym9Card(d.fg,
    '**Zoe’s Homework:**\n**(x − 5)²  =  x² − 25**\n“You just square the **x** and square the **5**… right?”',
    { w: 660, size: 28, stroke: YM9.gold, tab: 'HOMEWORK', tabCol: '#B45309', boldFill: '#FFE45C' });

  // SHOWPIECE: Quad tests x = 10 + MISSING -10x! stamp
  const quadG = G(d.fg);
  E('rect', { x: -345, y: -165, width: 690, height: 330, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -118, 'COUNTER-EXAMPLE TEST:   LET  x = 10', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -88, width: 295, height: 120, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: YM9.good, 'stroke-width': 3 }, quadG);
  T(quadG, -168, -50, 'ACTUAL  (x − 5)²', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(quadG, -168, -6, '(10 − 5)² = 5² = 25', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 20, y: -88, width: 295, height: 120, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 3 }, quadG);
  T(quadG, 168, -50, 'ZOE’S  x² − 25', { size: 21, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(quadG, 168, -6, '10² − 25 = 75', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(quadG, 0, 74, '25  ≠  75   ⇒   (x − 5)² = x² − 10x + 25!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(quadG, 0, 120, 'The missing middle term is −10x!', { size: 23, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const missStamp = ym9Stamp(d.fg, 'MISSING −10x!', '#EF4444');

  // Trig's mini pool border sketch
  const trigG = G(d.fg);
  E('rect', { x: -345, y: -158, width: 690, height: 316, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -114, 'UNIFORM 1 m PATH WRAPS BOTH SIDES!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -195, y: -76, width: 390, height: 142, rx: 8, fill: 'rgba(245,183,49,0.25)', stroke: YM9.gold, 'stroke-width': 3 }, trigG);
  E('rect', { x: -135, y: -42, width: 270, height: 74, rx: 6, fill: 'rgba(56,189,248,0.45)', stroke: YM9.sky, 'stroke-width': 3 }, trigG);
  T(trigG, 0, 4, 'POOL', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(trigG, -165, 4, '+1m', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trigG, 165, 4, '+1m', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trigG, 0, 114, 'Outer width = L + 2w   (+2, NOT +1!)', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Slope's two alerts: -3^2 vs (-3)^2 AND t twice
  const slopeG = G(d.fg);
  E('rect', { x: -345, y: -158, width: 690, height: 316, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, slopeG);
  T(slopeG, 0, -112, 'TWO MORE ALERTS ON THE BOARD!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -82, width: 630, height: 84, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, slopeG);
  T(slopeG, 0, -30, '−3² = −9   vs   (−3)² = +9    (BIDMAS!)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -315, y: 20, width: 630, height: 102, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2.5 }, slopeG);
  T(slopeG, 0, 62, 'y = 4t + mt − 7   →   t appears TWICE!', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(slopeG, 0, 100, 'Subject cannot hide on BOTH sides!', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Mr Goh's roadmap card
  const cGoh = ym9Card(d.fg,
    '**TODAY IN ROOM M5:**\n•  Expand double brackets & special patterns\n•  Model algebraic areas & borders\n•  Evaluate negative indices safely\n•  Factorise & rearrange with **C–F–D**!',
    { w: 650, size: 25, stroke: YM9.good, tab: 'THE PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('zoe1') - 0.05, { set: 'room', cast: { zoe: { x: 215, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('quad1') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 410, s: 1.04, mood: 'shock' } } })
    .shot(at('trig1') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 410, s: 1.04, mood: 'annoyed' } } })
    .shot(at('slope1') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 410, s: 1.04, mood: 'deadpan' } } })
    .shot(at('goh1') - 0.05, { set: 'room', cast: { mr_goh: { x: 215, y: 470, s: 0.96, mood: 'happy' }, zoe: { x: 1035, y: 485, s: 0.80, mood: 'neutral' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      zoe: { x: 200, y: 615, s: 0.44, mood: 'happy' },
      mr_goh: { x: 400, y: 615, s: 0.44, mood: 'happy' },
      quad: { x: 600, y: 610, s: 0.44, mood: 'happy' },
      trig: { x: 800, y: 610, s: 0.44, mood: 'happy' },
      slope: { x: 1000, y: 610, s: 0.44, mood: 'happy' } } });

  d.lower('zoe', at('zoe1') + 0.08, 2.7);
  d.lower('quad', at('quad1') + 0.08, 2.7);
  d.lower('trig', at('trig1') + 0.08, 2.7);
  d.lower('slope', at('slope1') + 0.08, 2.7);
  d.lower('mr_goh', at('goh1') + 0.08, 2.8);
  d.shake(at('quad1') + 0.08, 8);

  d.pop(cFile, at('open') + 0.08, end('open') + 0.15, 650, 295);
  d.pop(loc, at('open') + 0.15, end('open') + 0.18, 650, 520);
  d.pop(cZoe, at('zoe1') + 0.08, end('zoe1') + 0.15, 760, 330);
  d.pop(quadG, at('quad1') + 0.06, end('quad1') + 0.15, 770, 345);
  d.pop(trigG, at('trig1') + 0.06, end('trig1') + 0.15, 770, 345);
  d.pop(slopeG, at('slope1') + 0.06, end('slope1') + 0.15, 770, 345);
  d.pop(cGoh, at('goh1') + 0.08, end('goh1') + 0.15, 635, 325);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    const stOn = t >= mid('quad1', 0.55) && t < end('quad1') + 0.15;
    op(missStamp, stOn ? 1 : 0);
    if (stOn) { tr(missStamp, 945, 495, 0.66); missStamp.set(P(t, mid('quad1', 0.55), 0.35, linear)); }
  };
});
