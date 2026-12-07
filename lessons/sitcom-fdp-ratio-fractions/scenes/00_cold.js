/* Scene 0: Cold open (no card). Room M5 Monday morning:
   Zoe's £100 jacket (+20% then -20% = £96), Trig trapped in 1/7 = 0.142857...,
   Zoe slashing (x+6)/x = 6 busted by Quad at x = 2, Mr Goh unifying proportional scaling,
   Title card with all five cast members. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(15,23,42,0.94)', stroke: o.stroke || YM9.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.add('title', ym9Title(d.bg, 'Episode 1: The Infinite Loop'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  const loc = pill('Room M5 · Year 9 Maths Studio', { stroke: YM9.sky });

  const cZoe1 = ym9Card(d.fg, '**£100 Jacket:**\nAutumn: **+20%**\nWinter sale: **−20%**\nZoe: “Back to **£100**, obviously!”', { w: 530, size: 28, stroke: YM9.gold, tab: 'DISASTER 1', tabCol: '#D97706', boldFill: '#FFE45C' });

  const cSlope1 = ym9Card(d.fg, '**Slope’s multiplier check:**\n£100 × **1.2** = **£120**\n£120 × **0.8** = **£96**   (**4% cheaper!**)', { w: 540, size: 28, stroke: YM9.good, tab: 'SCALING TRUTH', tabCol: '#15803D', boldFill: '#56D69B' });

  // Animated spinning 1/7 loop wheel for Trig
  const loopG = G(d.fg);
  E('rect', { x: -330, y: -175, width: 660, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, loopG);
  T(loopG, 0, -124, 'DISASTER 2:  THE INFINITE LOOP', { size: 25, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(loopG, -170, -44, '1/8  =  0.125', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(loopG, -170, 2, '(stops cleanly ✓)', { size: 22, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const ringG = G(loopG); tr(ringG, 150, 12);
  E('circle', { r: 86, fill: 'rgba(56,189,248,0.12)', stroke: YM9.sky, 'stroke-width': 4, 'stroke-dasharray': '14 8' }, ringG);
  const wheelDigits = G(ringG);
  const digs = ['1', '4', '2', '8', '5', '7'];
  digs.forEach((ch, i) => {
    const a = -Math.PI / 2 + (i / 6) * TAU;
    T(wheelDigits, Math.cos(a) * 62, Math.sin(a) * 62 + 10, ch, { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  T(loopG, 150, 20, '1/7', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(loopG, 0, 140, '1/7  =  0.142857142857…   (never ends!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Zoe's illegal slash card + animated slash
  const slashG = G(d.fg);
  E('rect', { x: -290, y: -135, width: 580, height: 270, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, slashG);
  T(slashG, 0, -86, 'DISASTER 3:  ZOE’S “SHORTCUT”', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(slashG, -75, -18, 'x  +  6', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -155, y1: 0, x2: 5, y2: 0, stroke: '#FFFFFF', 'stroke-width': 4 }, slashG);
  T(slashG, -75, 48, 'x', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(slashG, 95, 16, '=   6  ???', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const slTop = E('line', { x1: -148, y1: -10, x2: -108, y2: -52, stroke: '#EF4444', 'stroke-width': 7, 'stroke-linecap': 'round' }, slashG);
  const slBot = E('line', { x1: -95, y1: 58, x2: -55, y2: 14, stroke: '#EF4444', 'stroke-width': 7, 'stroke-linecap': 'round' }, slashG);
  T(slashG, 0, 108, 'Zoe: “Just slash both xs!”', { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cQuad1 = ym9Card(d.fg, '**Test x = 2:**\n(2 + 6) / 2  =  8 / 2  =  **4**   (≠ 6!)\n**NEVER cancel across a + or − sign!**', { w: 620, size: 29, stroke: '#EF4444', tab: 'BUSTED!', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const illegalStamp = ym9Stamp(d.fg, 'ILLEGAL!', '#EF4444');

  // Mr Goh unifying hub: Proportional Scaling
  const hubG = G(d.fg);
  E('rect', { x: -340, y: -170, width: 680, height: 340, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -118, 'FOUR DIALECTS · ONE LANGUAGE', { size: 26, weight: 800, anchor: 'middle', fill: YM9.gold });
  const core = chip(hubG, 'PROPORTIONAL SCALING', { size: 26, fill: '#0F766E', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(core, 0, 12);
  const nodes = [
    ['Fractions & Decimals', -180, -60, YM9.sky],
    ['% Multipliers', 180, -60, YM9.gold],
    ['Ratios & Bridges', -180, 92, '#56D69B'],
    ['Algebraic Fractions', 180, 92, YM9.violet],
  ].map(([txt, x, y, col]) => {
    const ch = chip(hubG, txt, { size: 21, fill: 'rgba(30,41,59,0.95)', stroke: col, sw: 3, color: '#FFFFFF' });
    tr(ch, x, y);
    return ch;
  });

  d.shot(0, { set: 'room', cam: [1, 1.04, 600, 350] })
    .shot(at('zoe1') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 495, s: 0.94, mood: 'smug' }, slope: { x: 1005, y: 475, s: 0.9, mood: 'deadpan' } } })
    .shot(at('slope1') - 0.05, { set: 'room', cast: { slope: { x: 205, y: 475, s: 0.94, mood: 'happy' }, zoe: { x: 1005, y: 495, s: 0.9, mood: 'shock' } } })
    .shot(at('trig1') - 0.05, { conf: 'trig', cast: { trig: { x: 245, y: 440, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('zoe2') - 0.05, { set: 'room', cast: { zoe: { x: 200, y: 495, s: 0.94, mood: 'happy' }, quad: { x: 1005, y: 470, s: 0.9, mood: 'shock' } } })
    .shot(at('quad1') - 0.05, { conf: 'quad', cast: { quad: { x: 245, y: 435, s: 1.02, mood: 'annoyed', sweat: 0.7 } } })
    .shot(at('goh1') - 0.05, { set: 'stage', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      zoe: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_goh: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      quad: { x: 600, y: 635, s: 0.43, mood: 'happy' },
      trig: { x: 800, y: 635, s: 0.43, mood: 'happy' },
      slope: { x: 1000, y: 635, s: 0.43, mood: 'happy' },
    } });

  d.lower('zoe', at('zoe1') + 0.1, 2.7);
  d.lower('slope', at('slope1') + 0.1, 2.6);
  d.lower('trig', at('trig1') + 0.1, 2.6);
  d.lower('quad', at('quad1') + 0.1, 2.6);
  d.lower('mr_goh', at('goh1') + 0.1, 2.8);
  d.shake(at('quad1') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(cZoe1, at('zoe1') + 0.08, end('zoe1') + 0.2, 600, 270);
  d.pop(cSlope1, at('slope1') + 0.08, end('slope1') + 0.2, 600, 270);
  d.pop(loopG, at('trig1') + 0.06, end('trig1') + 0.2, 770, 385);
  d.pop(slashG, at('zoe2') + 0.06, end('zoe2') + 0.2, 600, 275);
  d.pop(cQuad1, at('quad1') + 0.08, end('quad1') + 0.2, 770, 320);
  d.pop(hubG, at('goh1') + 0.06, end('goh1') + 0.25, 760, 385);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    tr(wheelDigits, 0, 0, 1, S.reduce ? 0 : (t * 48) % 360);
    const sp = P(t, mid('zoe2', 0.48), 0.3, linear);
    op(slTop, sp); op(slBot, sp);
    const st = win(t, mid('quad1', 0.55), end('quad1') + 0.18, 0.15);
    op(illegalStamp, st);
    if (st > 0) { tr(illegalStamp, 770, 520); illegalStamp.set(P(t, mid('quad1', 0.55), 0.35, linear)); }
    nodes.forEach((n, i) => op(n, P(t, at('goh1') + 0.2 + i * 0.22, 0.35, pop)));
  };
});
