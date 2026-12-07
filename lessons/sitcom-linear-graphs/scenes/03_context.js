/* Scene 3: Real-life graphs, rates & break-even.
   SHOWPIECE 1: Taxi fare graph C = 1.5d + 4 ($4 flag-fall + $1.50/km triangle) ->
   Dimensional-analysis unit decoder -> Draining water tank V = 180 - 12t + animated water level ->
   SHOWPIECE 2: 3-stage distance-time graph (fast uphill, stationary flat, returning downhill) ->
   Cyclist worked steps (1 h 30 min = 1.5 h -> 16 km/h) ->
   Direct proportion conversion graph vs Fahrenheit intercept ->
   Break-even intersection of two tariffs + exam units rule. */
scene('context', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Taxi fare graph C = 1.5d + 4
  const taxiG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, taxiG);
  T(taxiG, 0, -158, 'TAXI FARE MODEL:   C = 1.5d + 4', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes: d = 0..8 -> sx = -290 + d*38; C = 0..18 -> sy = 128 - C*13.5
  const tsx = x => -290 + x * 38, tsy = y => 128 - y * 13.5;
  for (let x = 0; x <= 8; x += 2) E('line', { x1: tsx(x), y1: tsy(18), x2: tsx(x), y2: tsy(0), stroke: 'rgba(148,163,184,0.2)', 'stroke-width': 1.2 }, taxiG);
  for (let y = 0; y <= 16; y += 4) E('line', { x1: tsx(0), y1: tsy(y), x2: tsx(8), y2: tsy(y), stroke: 'rgba(148,163,184,0.2)', 'stroke-width': 1.2 }, taxiG);
  E('line', { x1: tsx(0), y1: tsy(0), x2: tsx(8) + 16, y2: tsy(0), stroke: '#E2E8F0', 'stroke-width': 2.8 }, taxiG);
  E('line', { x1: tsx(0), y1: tsy(0), x2: tsx(0), y2: tsy(18) - 10, stroke: '#E2E8F0', 'stroke-width': 2.8 }, taxiG);
  [0, 2, 4, 6, 8].forEach(x => T(taxiG, tsx(x), tsy(0) + 21, String(x), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB }));
  [4, 10, 16].forEach(y => T(taxiG, tsx(0) - 10, tsy(y) + 5, String(y), { size: 16, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB }));
  T(taxiG, tsx(4), 174, 'Distance d (km)', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(taxiG, -326, -120, 'Fare $', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const taxiLine = E('line', { x1: tsx(0), y1: tsy(4), x2: tsx(8), y2: tsy(16), stroke: YM9.sky, 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, taxiG);
  const flagDot = G(taxiG);
  E('circle', { cx: tsx(0), cy: tsy(4), r: 9, fill: YM9.bad, stroke: '#FFFFFF', 'stroke-width': 2.5 }, flagDot);
  T(flagDot, tsx(0) + 14, tsy(4) + 18, '(0, $4) flag-fall!', { size: 18, weight: 800, fill: '#FCA5A5' });
  const rateTri = G(taxiG);
  E('polygon', { points: `${tsx(4)},${tsy(10)} ${tsx(6)},${tsy(10)} ${tsx(6)},${tsy(13)}`, fill: 'rgba(86,214,155,0.28)' }, rateTri);
  E('line', { x1: tsx(4), y1: tsy(10), x2: tsx(6), y2: tsy(10), stroke: YM9.good, 'stroke-width': 3, 'stroke-dasharray': '5 3' }, rateTri);
  E('line', { x1: tsx(6), y1: tsy(10), x2: tsx(6), y2: tsy(13), stroke: YM9.gold, 'stroke-width': 3, 'stroke-dasharray': '5 3' }, rateTri);
  T(rateTri, tsx(5), tsy(10) + 20, '+2 km', { size: 17, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rateTri, tsx(6) + 8, tsy(11.5) + 5, '+$3', { size: 18, weight: 800, fill: '#FFE45C' });
  // Right summary cards
  E('rect', { x: 64, y: -110, width: 266, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, taxiG);
  T(taxiG, 197, -72, 'y-intercept:  c = 4', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(taxiG, 197, -38, '$4 fixed flag-fall', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(taxiG, 197, -10, 'before moving 1 metre!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const rateBox = G(taxiG);
  E('rect', { x: 64, y: 20, width: 266, height: 116, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, rateBox);
  T(rateBox, 197, 56, 'Gradient:  m = 1.5', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rateBox, 197, 92, '+$3 ÷ 2 km = $1.50/km', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rateBox, 197, 122, 'Constant rate of change!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Unit Decoder Card
  const unitG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, unitG);
  T(unitG, 0, -146, 'UNITS DECODE EVERY REAL-LIFE GRAPH!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -108, width: 644, height: 116, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: YM9.gold, 'stroke-width': 3 }, unitG);
  T(unitG, 0, -70, 'y-INTERCEPT  c   →   VERTICAL AXIS UNIT  (at x = 0)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(unitG, 0, -32, 'Standing charge ($)  ·  Initial volume (L)  ·  Start distance (km)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(unitG, 0, -4, 'Ask: “What is happening when the horizontal variable is 0?”', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -322, y: 28, width: 644, height: 124, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 3 }, unitG);
  T(unitG, 0, 66, 'GRADIENT  m   →   (VERTICAL UNIT)  per  (HORIZONTAL UNIT)', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(unitG, 0, 104, 'Cost/dist = $/km   ·   Dist/time = km/h   ·   Vol/time = L/min', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });
  T(unitG, 0, 136, 'Write units inside the fraction:  £18 ÷ 6 hours = £3 per hour!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Draining water tank V = 180 - 12t + animated tank level
  const tankG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, tankG);
  T(tankG, 0, -158, 'DRAINING TANK:   V = 180 − 12t', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Graph on left: t = 0..16 -> sx = -286 + t*19; V = 0..200 -> sy = 122 - V*1.12
  const ksx = x => -286 + x * 19, ksy = y => 122 - y * 1.12;
  E('line', { x1: ksx(0), y1: ksy(0), x2: ksx(16) + 14, y2: ksy(0), stroke: '#E2E8F0', 'stroke-width': 2.5 }, tankG);
  E('line', { x1: ksx(0), y1: ksy(0), x2: ksx(0), y2: ksy(200) - 8, stroke: '#E2E8F0', 'stroke-width': 2.5 }, tankG);
  T(tankG, ksx(0) - 12, ksy(180) + 5, '180', { size: 16, weight: 700, anchor: 'end', fill: '#FFE45C', font: FB });
  T(tankG, ksx(15), ksy(0) + 22, '15', { size: 17, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });
  T(tankG, ksx(8), 166, 'Time t (minutes)', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(tankG, ksx(0) - 8, -114, 'V (L)', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const tankLine = E('line', { x1: ksx(0), y1: ksy(180), x2: ksx(15), y2: ksy(0), stroke: YM9.rose, 'stroke-width': 4.8, pathLength: 1, 'stroke-dasharray': '1 1' }, tankG);
  E('circle', { cx: ksx(0), cy: ksy(180), r: 7.5, fill: '#FFE45C' }, tankG);
  const emptyDot = G(tankG);
  E('circle', { cx: ksx(15), cy: ksy(0), r: 8.5, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2 }, emptyDot);
  T(emptyDot, ksx(15) - 6, ksy(0) - 16, '(15, 0) Empty!', { size: 18, weight: 800, anchor: 'end', fill: YM9.good });
  // Animated water tank cylinder on right
  E('rect', { x: 84, y: -96, width: 112, height: 196, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#94A3B8', 'stroke-width': 3.5 }, tankG);
  const waterR = E('rect', { x: 90, y: -88, width: 100, height: 182, rx: 8, fill: 'rgba(56,189,248,0.65)' }, tankG);
  T(tankG, 140, 128, '180 L → 0 L', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Info notes far right
  T(tankG, 270, -68, 'c = 180 L', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tankG, 270, -40, 'Initial volume', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(tankG, 270, 8, 'm = −12', { size: 22, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(tankG, 270, 36, 'Drains 12 L/min', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(tankG, 270, 84, 'V = 0:', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(tankG, 270, 112, 't = 15 min', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });

  // 4. SHOWPIECE 2: 3-stage distance-time graph
  const distG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, distG);
  T(distG, 0, -158, 'DISTANCE–TIME GRAPH:   GRADIENT = SPEED!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -290, y1: 118, x2: 300, y2: 118, stroke: '#E2E8F0', 'stroke-width': 3 }, distG);
  E('line', { x1: -290, y1: 118, x2: -290, y2: -102, stroke: '#E2E8F0', 'stroke-width': 3 }, distG);
  T(distG, 0, 158, 'Time (hours)', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(distG, -290, -114, 'Distance', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const seg1 = E('line', { x1: -290, y1: 118, x2: -100, y2: -70, stroke: YM9.good, 'stroke-width': 6, pathLength: 1, 'stroke-dasharray': '1 1' }, distG);
  const seg2 = E('line', { x1: -100, y1: -70, x2: 85, y2: -70, stroke: YM9.gold, 'stroke-width': 6, pathLength: 1, 'stroke-dasharray': '1 1' }, distG);
  const seg3 = E('line', { x1: 85, y1: -70, x2: 275, y2: 118, stroke: YM9.rose, 'stroke-width': 6, pathLength: 1, 'stroke-dasharray': '1 1' }, distG);
  const lb1 = G(distG), lb2 = G(distG), lb3 = G(distG);
  T(lb1, -158, 34, 'Steeper =', { size: 19, weight: 800, anchor: 'start', fill: YM9.good });
  T(lb1, -158, 60, 'FASTER!', { size: 20, weight: 800, anchor: 'start', fill: YM9.good });
  T(lb2, -8, -88, 'FLAT = STATIONARY (speed = 0)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lb3, 195, -4, 'Negative slope =', { size: 19, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(lb3, 195, 22, 'RETURNING!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.rose });

  // 5. Cyclist worked steps
  const cycSt = ym9Steps(d.fg, 'CYCLIST:   10 km → 34 km   (09:00 TO 10:30)', [
    ['1. DIST', 'Vertical change: 34 − 10 = **24 km**'],
    ['2. TIME', '1 h 30 min = **1.5 hours**  (NEVER 1.3!)'],
    ['3. SLOPE', 'Speed = 24 ÷ 1.5 = **16 km/h**'],
    ['4. UNITS', 'Constant speed of **16 km/h** ✓'],
  ], { w: 720, stroke: YM9.good });

  // 6. Conversion graphs comparison
  const cmpConv = ym9Compare(d.fg,
    { title: 'DIRECT PROPORTION', col: YM9.good,
      body: 'Passes through **(0, 0)**!\nEquation:  **y = kx**\nExample:  **SGD ↔ AUD**\nGradient **k** = exchange rate' },
    { title: 'NON-ZERO INTERCEPT', col: YM9.sky,
      body: 'Does NOT pass through (0, 0)!\nEquation:  **y = mx + c**\nExample:  **°F = 1.8°C + 32**\ny-intercept = **32**' },
    { w: 720 });

  // 7. Break-even intersection + exam units rule
  const beG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, beG);
  T(beG, 0, -158, 'COMPARING TWO TARIFFS:   BREAK-EVEN POINT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -295, y1: 68, x2: 14, y2: 68, stroke: '#E2E8F0', 'stroke-width': 2.5 }, beG);
  E('line', { x1: -295, y1: 68, x2: -295, y2: -108, stroke: '#E2E8F0', 'stroke-width': 2.5 }, beG);
  // Line A (lower start, steeper): (-295, 50) to (-15, -95) -> passes (-155, -22.5)
  E('line', { x1: -295, y1: 50, x2: -15, y2: -95, stroke: YM9.sky, 'stroke-width': 4.5 }, beG);
  // Line B (higher start, shallower): (-295, 4) to (-15, -49) -> passes (-155, -22.5)
  E('line', { x1: -295, y1: 4, x2: -15, y2: -49, stroke: YM9.good, 'stroke-width': 4.5 }, beG);
  const beDot = G(beG);
  E('circle', { cx: -155, cy: -22.5, r: 16, fill: glow('#FFE45C') }, beDot);
  E('circle', { cx: -155, cy: -22.5, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, beDot);
  T(beDot, -196, -68, 'BREAK-EVEN!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(beG, -226, 56, 'Before: A cheaper', { size: 17, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(beG, -78, -8, 'After: B cheaper', { size: 17, weight: 800, anchor: 'middle', fill: YM9.good });
  // Right rules
  E('rect', { x: 38, y: -110, width: 294, height: 176, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.sky, 'stroke-width': 2.5 }, beG);
  T(beG, 185, -72, 'AT INTERSECTION:', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(beG, 185, -40, 'Both deals cost the SAME!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(beG, 185, 0, '• Before: lower start wins', { size: 18, weight: 700, anchor: 'middle', fill: YM9.sky, font: FB });
  T(beG, 185, 34, '• After: shallower slope wins', { size: 18, weight: 700, anchor: 'middle', fill: YM9.good, font: FB });
  // Bottom exam rule
  E('rect', { x: -322, y: 98, width: 644, height: 74, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, beG);
  T(beG, 0, 128, 'EXAM RULE:  State BOTH the number AND real-world units!', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(beG, 0, 156, 'Say “cost increases by £4 per hour” — NEVER just “gradient is 4”!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* shots */
  d.shot(0, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('units') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('tank') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('dist') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('cyclist') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('convert') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('breakeven') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'smug' } } });

  d.pop(taxiG, at('taxi') + 0.06, end('taxi') + 0.15, 765, 390);
  d.pop(unitG, at('units') + 0.06, end('units') + 0.15, 765, 390);
  d.pop(tankG, at('tank') + 0.06, end('tank') + 0.15, 765, 390);
  d.pop(distG, at('dist') + 0.06, end('dist') + 0.15, 765, 390);
  d.pop(cycSt, at('cyclist') + 0.06, end('cyclist') + 0.15, 765, 390);
  d.pop(cmpConv, at('convert') + 0.06, end('convert') + 0.15, 770, 390);
  d.pop(beG, at('breakeven') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(flagDot, P(t, mid('taxi', 0.25), 0.28, linear));
    taxiLine.setAttribute('stroke-dashoffset', (1 - P(t, mid('taxi', 0.35), 0.45, easeOut)).toFixed(4));
    const pRate = P(t, mid('taxi', 0.62), 0.3, linear);
    op(rateTri, pRate); op(rateBox, pRate);

    const pDrain = P(t, mid('tank', 0.20), Math.max(1.5, end('tank') - mid('tank', 0.20) - 0.4), easeOut);
    tankLine.setAttribute('stroke-dashoffset', (1 - pDrain).toFixed(4));
    const wh = Math.max(4, 182 * (1 - pDrain));
    attr(waterR, 'y', 94 - wh); attr(waterR, 'height', wh);
    op(emptyDot, P(t, mid('tank', 0.72), 0.28, linear));

    seg1.setAttribute('stroke-dashoffset', (1 - P(t, mid('dist', 0.12), 0.35, easeOut)).toFixed(4));
    op(lb1, P(t, mid('dist', 0.20), 0.25, linear));
    seg2.setAttribute('stroke-dashoffset', (1 - P(t, mid('dist', 0.40), 0.35, easeOut)).toFixed(4));
    op(lb2, P(t, mid('dist', 0.48), 0.25, linear));
    seg3.setAttribute('stroke-dashoffset', (1 - P(t, mid('dist', 0.68), 0.35, easeOut)).toFixed(4));
    op(lb3, P(t, mid('dist', 0.76), 0.25, linear));

    cycSt.step(1 + 3 * P(t, at('cyclist') + 0.2, Math.max(1.5, end('cyclist') - at('cyclist') - 0.6), linear));
    op(beDot, P(t, mid('breakeven', 0.16), 0.3, linear));
  };
});
