/* Scene 0: Cold open (no card). Room M5 whiteboard with Zoe's runaway 30-zero string ->
   Sun (2×10^30 kg) & virus (3×10^-8 m) -> Mr Goh introduces powers/indices ->
   Quad's smug (3x^2)^3 = 3x^6 confessional -> Slope's WRONG! stamp & 27x^6 ->
   Trig roadmap -> Mr Goh's counting factors theme -> FACTOR FICTION title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  const room = d.add('room', ym9Room(d.bg));
  const title = d.add('title', ym9Title(d.bg, 'Episode 2: The Power Trip'),
    (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  /* Whiteboard runaway zeros overlay on room set */
  const zRun = G(d.fg);
  E('rect', { x: -345, y: -62, width: 690, height: 124, rx: 18, fill: 'rgba(15,23,42,0.95)', stroke: YM9.sky, 'stroke-width': 4 }, zRun);
  T(zRun, 0, -24, 'SUN MASS ON THE WHITEBOARD...', { size: 22, weight: 800, anchor: 'middle', fill: YM9.gold });
  const zTxt = T(zRun, -315, 28, '2000000000000000000000000000000 kg', { size: 27, weight: 800, fill: '#56D69B', font: FB });

  /* Sun + Virus scale panel */
  const scaleG = G(d.fg);
  E('rect', { x: -355, y: -155, width: 710, height: 310, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, scaleG);
  // Left: Sun
  E('rect', { x: -332, y: -130, width: 318, height: 260, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: YM9.gold, 'stroke-width': 2.5 }, scaleG);
  const miniSun = sun(scaleG, 36); tr(miniSun, -173, -44);
  T(scaleG, -173, 46, 'MASS OF THE SUN', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scaleG, -173, 86, '2 × 10³⁰ kg', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(scaleG, -173, 114, '(a 2 with 30 zeros!)', { size: 19, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right: Virus
  E('rect', { x: 14, y: -130, width: 318, height: 260, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: YM9.sky, 'stroke-width': 2.5 }, scaleG);
  const vOrb = G(scaleG); tr(vOrb, 173, -44);
  E('circle', { r: 34, fill: ball('#F06A8A', '#9F1239'), stroke: '#FFE4E6', 'stroke-width': 2.5 }, vOrb);
  for (let i = 0; i < 10; i++) {
    const a = i * TAU / 10;
    E('line', { x1: Math.cos(a) * 32, y1: Math.sin(a) * 32, x2: Math.cos(a) * 46, y2: Math.sin(a) * 46, stroke: '#FDA4AF', 'stroke-width': 4, 'stroke-linecap': 'round' }, vOrb);
    E('circle', { cx: Math.cos(a) * 49, cy: Math.sin(a) * 49, r: 4.5, fill: '#FFE45C' }, vOrb);
  }
  T(scaleG, 173, 46, 'WIDTH OF A VIRUS', { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(scaleG, 173, 86, '3 × 10⁻⁸ m', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(scaleG, 173, 114, '(0.000 000 03 m)', { size: 19, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cGoh1 = ym9Card(d.fg, '**Powers (Indices)**\nCompact shorthand for huge and tiny numbers — no more rows of zeros!', { w: 680, size: 30, stroke: YM9.teal, tab: 'THE BIG IDEA', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* Quad's boast + Slope's WRONG stamp + fix */
  const qBoast = G(d.fg);
  E('rect', { x: -330, y: -135, width: 660, height: 270, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, qBoast);
  const qTab = chip(qBoast, "QUAD'S CLAIM", { size: 22, fill: '#6D28D9', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(qTab, -205, -135, 1, -2);
  const qWrong = T(qBoast, -72, -24, '(3x²)³ = 3x⁶', { size: 46, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  const qSlash = strike(qBoast, -238, -40, 92, '#EF4444');
  const qFix = T(qBoast, 0, 72, '3³ · (x²)³  =  27x⁶  ✓', { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const wrongSt = ym9Stamp(qBoast, 'WRONG!', '#EF4444'); tr(wrongSt, 195, -42);

  const cRoad = ym9Steps(d.fg, "TODAY'S EPISODE ROADMAP", [
    ['PART 1', 'Index laws & coefficients'],
    ['PART 2', 'Zero & negative indices'],
    ['PART 3', 'Change of base & equations'],
    ['PART 4', 'Standard form & calculations'],
  ], { w: 690, stroke: YM9.sky });

  const cFactors = ym9Card(d.fg, '**One Golden Principle:**\nEvery index rule comes straight from **counting repeated factors**!', { w: 680, size: 31, stroke: YM9.gold, tab: 'ROOM M5', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.04, 640, 310], cast: { zoe: { x: 215, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('zoe1') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('goh1') - 0.05, { set: 'room', cast: { mr_goh: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('quad1') - 0.05, { conf: 'quad', cast: { quad: { x: 240, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('slope1') - 0.05, { set: 'room', cast: { slope: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('trig1') - 0.05, { set: 'room', cast: { trig: { x: 210, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('goh2') - 0.05, { set: 'room', cast: { mr_goh: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      zoe: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_goh: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      quad: { x: 600, y: 625, s: 0.44, mood: 'smug' },
      trig: { x: 800, y: 625, s: 0.44, mood: 'happy' },
      slope: { x: 1000, y: 625, s: 0.44, mood: 'happy' },
    } });

  d.lower('zoe', at('zoe1') + 0.1, 2.8);
  d.lower('mr_goh', at('goh1') + 0.1, 2.8);
  d.lower('quad', at('quad1') + 0.1, 2.6);
  d.lower('slope', at('slope1') + 0.1, 2.6);
  d.lower('trig', at('trig1') + 0.1, 2.6);
  d.shake(at('slope1') + 0.08, 9);

  d.pop(zRun, at('open') + 0.1, end('open') + 0.2, 760, 290);
  d.pop(scaleG, at('zoe1') + 0.08, end('zoe1') + 0.2, 765, 365);
  d.pop(cGoh1, at('goh1') + 0.08, end('goh1') + 0.2, 765, 340);
  d.pop(qBoast, at('quad1') + 0.08, end('slope1') + 0.2, 765, 365);
  d.pop(cRoad, at('trig1') + 0.08, end('trig1') + 0.2, 765, 365);
  d.pop(cFactors, at('goh2') + 0.08, end('goh2') + 0.2, 765, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    miniSun.upd(t);
    tr(vOrb, 173, -44, 1 + 0.04 * Math.sin(t * 4), (t * 14) % 360);
    // Runaway zeros typing across whiteboard
    const zCount = Math.min(30, Math.max(4, Math.floor(P(t, at('open'), Math.max(0.5, end('open') - at('open')), linear) * 30)));
    setText(zTxt, '2' + '0'.repeat(zCount) + (zCount >= 30 ? ' kg' : ''));
    // Quad's claim gets stamped & corrected on slope1
    const hit = t >= at('slope1');
    wrongSt.set(hit ? P(t, at('slope1') + 0.05, 0.35, linear) : 0);
    qSlash.set(hit ? P(t, mid('slope1', 0.15), 0.3, linear) : 0);
    op(qFix, hit ? P(t, mid('slope1', 0.35), 0.35, pop) : 0);
    // Roadmap progressive steps
    cRoad.step(1 + 3.2 * P(t, at('trig1') + 0.15, Math.max(0.8, end('trig1') - at('trig1') - 0.3), linear));
  };
});
