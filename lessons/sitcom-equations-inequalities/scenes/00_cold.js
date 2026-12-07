/* Scene 0: Cold open (no card). Room M5 whiteboard with 4 equation alarms & tilting scale ->
   Zoe defends -3x > 12 => x > -4 -> Slope tests x = 0, flips > to < + FLIP THE SIGN! stamp ->
   Quad flags missing -5 on x^2 = 25 and lost x = 0 on x^2 = 5x ->
   Trig highlights skipped +1 in (2x - 3)/4 + 1 = 5 ->
   Mr Goh levels the balance scale -> FACTOR FICTION Episode 4 title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('title', ym9Title(d.bg, 'Episode 4: The Sign That Flipped'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Establishing shot: 4 equation alarms + animated tilting balance scale
  const alarmG = G(d.fg);
  E('rect', { x: -340, y: -175, width: 680, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.bad, 'stroke-width': 4 }, alarmG);
  const tabAl = chip(alarmG, 'CASE FILE · M5 ALARMS', { size: 22, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(tabAl, -170, -175, 1, -2);
  T(alarmG, 0, -118, 'FOUR EQUATION EMERGENCIES ON THE BOARD:', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alarmG, -305, -74, '1.  −3x > 12  →  x > −4   (Sign NEVER flipped! ✗)', { size: 22, weight: 700, fill: '#FCA5A5' });
  T(alarmG, -305, -36, '2.  x² = 25  →  x = 5 only   (Lost x = −5! ✗)', { size: 22, weight: 700, fill: '#FCA5A5' });
  T(alarmG, -305, 2, '3.  x² = 5x  ÷ x  →  x = 5   (Deleted x = 0! ✗)', { size: 22, weight: 700, fill: '#FCA5A5' });
  T(alarmG, -305, 40, '4.  (2x − 3)/4 + 1 = 5  →  skipped ×4 on +1! ✗', { size: 22, weight: 700, fill: '#FCA5A5' });
  // Mini balance scale wobbling at bottom of alarm card
  const scBase = G(alarmG); tr(scBase, 0, 128);
  E('polygon', { points: '-18,22 18,22 0,-8', fill: YM9.gold }, scBase);
  const scBeam = G(scBase); tr(scBeam, 0, -8);
  E('line', { x1: -115, y1: 0, x2: 115, y2: 0, stroke: YM9.sky, 'stroke-width': 6, 'stroke-linecap': 'round' }, scBeam);
  E('circle', { cx: -102, cy: -16, r: 16, fill: 'rgba(239,68,68,0.85)', stroke: '#FFFFFF', 'stroke-width': 2.5 }, scBeam);
  T(scBeam, -102, -10, 'L', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: 102, cy: -16, r: 16, fill: 'rgba(56,189,248,0.85)', stroke: '#FFFFFF', 'stroke-width': 2.5 }, scBeam);
  T(scBeam, 102, -10, 'R', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const loc = chip(d.fg, 'Room M5 · Year 9 Maths Studio · Singapore', { size: 24, fill: 'rgba(13,21,40,0.94)', stroke: YM9.sky, sw: 3, color: '#FFFFFF' });

  // 2. Zoe defends -3x > 12 -> x > -4
  const cZoe = ym9Card(d.fg,
    '**Zoe’s Working:**\n**−3x  >  12**\nDivide both sides by **−3**:   **x  >  −4**   …right?\nWhy is the classroom alarm flashing red?!',
    { w: 670, size: 27, stroke: YM9.gold, tab: 'ZOE’S BOARD', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3. SHOWPIECE: Slope tests x = 0, flips > to < + FLIP THE SIGN! stamp
  const slopeG = G(d.fg);
  E('rect', { x: -350, y: -175, width: 700, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, slopeG);
  T(slopeG, 0, -126, 'QUICK COUNTER-EXAMPLE:   TEST  x = 0', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -318, y: -96, width: 636, height: 88, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 3 }, slopeG);
  T(slopeG, 0, -56, '0 > −4 is TRUE,   yet   −3(0) = 0 > 12   is FALSE ✗', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(slopeG, 0, -24, 'So x = 0 CANNOT be inside the solution!', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Animated flipping symbol
  const eqRow = G(slopeG); tr(eqRow, 0, 56);
  T(eqRow, -145, 10, '−3x > 12   ÷(−3)  ⇒   x', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const flipSym = G(eqRow); tr(flipSym, 102, 0);
  E('circle', { r: 30, fill: 'rgba(34,197,94,0.24)', stroke: YM9.good, 'stroke-width': 3 }, flipSym);
  const symTxt = T(flipSym, 0, 12, '>', { size: 40, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eqRow, 195, 10, '−4', { size: 32, weight: 800, anchor: 'middle', fill: YM9.good });
  T(slopeG, 0, 130, 'Dividing or multiplying by a NEGATIVE flips the sign!', { size: 22, weight: 700, anchor: 'middle', fill: YM9.good, font: FB });
  const flipStamp = ym9Stamp(d.fg, 'FLIP THE SIGN!', '#EF4444');

  // 4. Quad's confessional: x^2 = 25 (+5 & -5) and x^2 = 5x (lost x = 0)
  const quadG = G(d.fg);
  E('rect', { x: -350, y: -168, width: 700, height: 336, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -120, 'TWO MISSING QUADRATIC ROOTS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -90, width: 305, height: 158, rx: 14, fill: 'rgba(139,92,246,0.18)', stroke: YM9.violet, 'stroke-width': 3 }, quadG);
  T(quadG, -168, -54, 'x² = 25', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(quadG, -168, -10, '5² = 25  AND  (−5)² = 25', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(quadG, -168, 36, 'x = 5  OR  x = −5 ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: 15, y: -90, width: 305, height: 158, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 3 }, quadG);
  T(quadG, 168, -54, 'x² = 5x', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(quadG, 168, -10, '÷ x deletes x = 0! ✗', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(quadG, 168, 36, 'x(x − 5) = 0  ⇒  0, 5 ✓', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(quadG, 0, 120, 'Never drop the negative root — and NEVER divide by x!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Trig's confessional: (2x - 3)/4 + 1 = 5 multiply EVERY term by 4
  const trigG = G(d.fg);
  E('rect', { x: -350, y: -165, width: 700, height: 330, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -124, 'CLEAR FRACTIONS: MULTIPLY EVERY SINGLE TERM!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trigG, -145, -24, '(2x − 3)/4', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(trigG, 0, -24, '+', { size: 34, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(trigG, 75, -24, '1', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trigG, 148, -24, '=', { size: 34, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(trigG, 218, -24, '5', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const a1 = arrow(trigG, -145, -78, -145, -56, { color: YM9.good, width: 4 });
  const a2 = arrow(trigG, 75, -78, 75, -56, { color: YM9.bad, width: 5 });
  const a3 = arrow(trigG, 218, -78, 218, -56, { color: YM9.good, width: 4 });
  T(trigG, -145, -86, '×4', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(trigG, 75, -86, '×4 TOO!', { size: 21, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(trigG, 218, -86, '×4', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: 46, y: -56, width: 58, height: 48, rx: 10, fill: 'none', stroke: YM9.bad, 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, trigG);
  T(trigG, 0, 52, '(2x − 3)  +  4  =  20   ⇒   x = 9.5 ✓', { size: 30, weight: 800, anchor: 'middle', fill: YM9.good });
  T(trigG, 0, 112, 'Skipping +1 falsely gives 2x − 3 + 1 = 20! ✗', { size: 22, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Mr Goh's roadmap card
  const cGoh = ym9Card(d.fg,
    '**TODAY IN ROOM M5:**\n•  Linear equations with brackets & fractions\n•  Both roots of simple & factorised quadratics\n•  Simultaneous equations & graph intersections\n•  Inequalities, number lines & the **negative flip**!',
    { w: 660, size: 25, stroke: YM9.good, tab: 'BALANCE SCALE PLAN', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.03, 660, 320] })
    .shot(at('zoe1') - 0.05, { set: 'room', cast: { zoe: { x: 215, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('slope1') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 410, s: 1.04, mood: 'annoyed' } } })
    .shot(at('quad1') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 410, s: 1.04, mood: 'shock' } } })
    .shot(at('trig1') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 410, s: 1.04, mood: 'annoyed' } } })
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
  d.shake(mid('slope1', 0.55), 8);

  d.pop(alarmG, at('open') + 0.06, end('open') + 0.15, 650, 315);
  d.pop(loc, at('open') + 0.14, end('open') + 0.18, 650, 540);
  d.pop(cZoe, at('zoe1') + 0.06, end('zoe1') + 0.15, 765, 345);
  d.pop(slopeG, at('slope1') + 0.06, end('slope1') + 0.15, 770, 345);
  d.pop(quadG, at('quad1') + 0.06, end('quad1') + 0.15, 770, 345);
  d.pop(trigG, at('trig1') + 0.06, end('trig1') + 0.15, 770, 345);
  d.pop(cGoh, at('goh1') + 0.06, end('goh1') + 0.15, 630, 340);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.4, linear));
    // Tilting scale in opening shot
    const ang = S.reduce ? -10 : -11 * Math.sin(t * 2.4 + 0.4);
    tr(scBeam, 0, -8, 1, ang);
    // Flip > to < mid-slope1
    const fp = P(t, mid('slope1', 0.48), 0.35, ease);
    tr(flipSym, 102, 0, 1, fp * 180);
    setText(symTxt, fp > 0.5 ? '<' : '>');
    symTxt.setAttribute('transform', fp > 0.5 ? 'rotate(180)' : '');
    // FLIP THE SIGN! stamp
    const stOn = t >= mid('slope1', 0.55) && t < end('slope1') + 0.15;
    op(flipStamp, stOn ? 1 : 0);
    if (stOn) { tr(flipStamp, 975, 538, 0.62); flipStamp.set(P(t, mid('slope1', 0.55), 0.35, linear)); }
    // Trig arrows
    a1.set(P(t, mid('trig1', 0.18), 0.25, easeOut));
    a3.set(P(t, mid('trig1', 0.32), 0.25, easeOut));
    a2.set(P(t, mid('trig1', 0.52), 0.30, easeOut));
  };
});
