/* Scene 4: Scatter plots, correlation & lines of best fit.
   Ice-cream vs sunglasses confounding-variable discovery ->
   SHOWPIECE 1: 3-panel scatter trio (Positive + outlier, Negative, Zero) ->
   4-rule Line of Best Fit -> Interpolation vs Extrapolation compare ->
   SHOWPIECE 2: Study hours (1-9) scatter grid through (2,12) & (8,42) -> y = 5x + 2 ->
   Prediction at x = 5 (reliable interpolation) vs x = 20 (unreliable extrapolation) ->
   Absurd extrapolations (3 m giant at age 40 & car value -$7,000 at t = 10). */
scene('scatter', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Discovery: Ice-cream vs Sunglasses confounding variable (Hot Sunny Weather)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -150, 'CORRELATION DOES NOT IMPLY CAUSATION!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top hidden third factor
  const sunBox = G(discG);
  E('rect', { x: -180, y: -112, width: 360, height: 74, rx: 16, fill: 'rgba(245,183,49,0.22)', stroke: YM9.gold, 'stroke-width': 3 }, sunBox);
  T(sunBox, 0, -80, 'HIDDEN THIRD FACTOR:', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sunBox, 0, -52, 'HOT, SUNNY WEATHER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const arrL = arrow(discG, -80, -34, -175, 22, { color: YM9.good, width: 5 });
  const arrR = arrow(discG, 80, -34, 175, 22, { color: YM9.good, width: 5 });
  // Bottom two boxes
  E('rect', { x: -315, y: 28, width: 256, height: 82, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, -187, 64, 'Ice-cream sales ↑', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(discG, -187, 94, 'Goes up in summer', { size: 17, weight: 700, anchor: 'middle', fill: YM9.sky, font: FB });
  E('rect', { x: 59, y: 28, width: 256, height: 82, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, 187, 64, 'Sunglasses sales ↑', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(discG, 187, 94, 'Goes up in summer', { size: 17, weight: 700, anchor: 'middle', fill: YM9.sky, font: FB });
  // Crossed direct arrow
  E('line', { x1: -50, y1: 69, x2: 50, y2: 69, stroke: YM9.bad, 'stroke-width': 4, 'stroke-dasharray': '6 4' }, discG);
  tr(cross(discG, 16, YM9.bad), 0, 69);
  T(discG, 0, 152, 'A hidden third variable can drive BOTH up together!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. SHOWPIECE 1: 3-panel scatter trio (Positive + Outlier, Negative, Zero)
  const trioG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, trioG);
  T(trioG, 0, -160, 'SCATTER DIAGRAMS:  PAIRED (BIVARIATE) DATA', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const panels = [
    { cx: -222, title: 'Positive', col: YM9.good, sub: 'x ↑ then y ↑',
      pts: [[-294,48],[-276,40],[-260,20],[-242,16],[-224,-8],[-206,-14],[-186,-36],[-168,-44],[-154,-62]],
      line: [-300, 56, -148, -64], outlier: [-176, 36] },
    { cx: 0, title: 'Negative', col: YM9.sky, sub: 'x ↑ then y ↓',
      pts: [[-72,-58],[-54,-40],[-36,-36],[-18,-14],[2,-10],[20,12],[38,18],[56,38],[70,46]],
      line: [-78, -60, 74, 52], outlier: null },
    { cx: 222, title: 'Zero (None)', col: '#94A3B8', sub: 'No line of best fit!',
      pts: [[154,-52],[168,36],[184,-14],[202,48],[214,-58],[236,4],[252,-36],[268,40],[284,-52],[292,12]],
      line: null, outlier: null },
  ];
  const pGs = panels.map(p => {
    const g = G(trioG);
    E('rect', { x: p.cx - 104, y: -124, width: 208, height: 254, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: p.col, 'stroke-width': 2.5 }, g);
    T(g, p.cx, -92, p.title, { size: 21, weight: 800, anchor: 'middle', fill: p.col });
    // Mini axes
    E('line', { x1: p.cx - 84, y1: -72, x2: p.cx - 84, y2: 68, stroke: '#94A3B8', 'stroke-width': 2 }, g);
    E('line', { x1: p.cx - 84, y1: 68, x2: p.cx + 84, y2: 68, stroke: '#94A3B8', 'stroke-width': 2 }, g);
    if (p.line) E('line', { x1: p.line[0], y1: p.line[1], x2: p.line[2], y2: p.line[3], stroke: p.col, 'stroke-width': 3.5 }, g);
    p.pts.forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 4.5, fill: '#FFE45C' }, g));
    if (p.outlier) {
      E('circle', { cx: p.outlier[0], cy: p.outlier[1], r: 6, fill: YM9.bad }, g);
      E('circle', { cx: p.outlier[0], cy: p.outlier[1], r: 12, fill: 'none', stroke: YM9.bad, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, g);
      T(g, p.outlier[0], p.outlier[1] + 24, 'Outlier', { size: 15, weight: 800, anchor: 'middle', fill: YM9.bad });
    }
    T(g, p.cx, 108, p.sub, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });
  T(trioG, 0, 162, 'State BOTH correlation type AND context (“As x rises, y rises”)!', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });

  // 3. 4-rule Line of Best Fit
  const lobfSt = ym9Steps(d.fg, 'DRAWING A LINE OF BEST FIT (BY EYE)', [
    ['1. RULER', '**ONE straight line** — NEVER dot-to-dot!'],
    ['2. BALANCE', 'Equal points **above and below** the line'],
    ['3. ORIGIN', 'Does **NOT** need to pass through **(0, 0)**'],
    ['4. OUTLIER', '**Ignore outliers** far from the main trend'],
  ], { w: 720, stroke: YM9.rose });

  // 4. Interpolation vs Extrapolation compare
  const cInt = ym9Compare(d.fg,
    { title: 'INTERPOLATION  ✓', col: YM9.good, body: '• Predicting **INSIDE** the plotted x-range\n• **Reliable** when correlation is strong\n• Trend is directly observed across this zone' },
    { title: 'EXTRAPOLATION  ✗', col: YM9.bad, body: '• Extending **OUTSIDE** the plotted x-range\n• **UNRELIABLE!**\n• Real trends may bend, level off, or break down!' },
    { w: 720 });

  // 5. SHOWPIECE 2: Study hours (1-9) scatter graph + equation y = 5x + 2
  const workG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, workG);
  T(workG, 0, -160, 'WORKED SCATTER:  STUDY HOURS (1–9) vs TEST SCORE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid x: 0..10 -> px = -300 + x*32; y: 0..50 -> py = 104 - y*4.2
  const sx = x => -300 + x * 32, sy = y => 104 - y * 4.2;
  for (let x = 0; x <= 10; x += 2) E('line', { x1: sx(x), y1: sy(0), x2: sx(x), y2: sy(50), stroke: 'rgba(148,163,184,0.2)', 'stroke-width': 1.3 }, workG);
  for (let y = 0; y <= 50; y += 10) E('line', { x1: sx(0), y1: sy(y), x2: sx(10), y2: sy(y), stroke: 'rgba(148,163,184,0.2)', 'stroke-width': 1.3 }, workG);
  E('line', { x1: sx(0), y1: sy(0), x2: sx(10) + 12, y2: sy(0), stroke: '#E2E8F0', 'stroke-width': 2.5 }, workG);
  E('line', { x1: sx(0), y1: sy(0), x2: sx(0), y2: sy(50) - 10, stroke: '#E2E8F0', 'stroke-width': 2.5 }, workG);
  [2, 4, 6, 8, 10].forEach(v => T(workG, sx(v), sy(0) + 22, String(v), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB }));
  [10, 20, 30, 40, 50].forEach(v => T(workG, sx(0) - 10, sy(v) + 5, String(v), { size: 16, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB }));
  T(workG, sx(5), sy(0) + 46, 'Study hours (x)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Scatter dots around y = 5x + 2 for x in 1..9
  [[1,8],[2,12],[3,15],[4,24],[5,26],[6,34],[7,36],[8,42],[9,46]].forEach(([x, y]) =>
    E('circle', { cx: sx(x), cy: sy(y), r: 5, fill: YM9.sky, opacity: 0.8 }, workG));
  // Line of best fit
  const wLine = E('line', { x1: sx(1), y1: sy(7), x2: sx(9), y2: sy(47), stroke: YM9.good, 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1' }, workG);
  // Highlighted points (2,12) and (8,42)
  E('circle', { cx: sx(2), cy: sy(12), r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, workG);
  T(workG, sx(2) + 12, sy(12) + 18, '(2, 12)', { size: 17, weight: 800, fill: '#FFE45C' });
  E('circle', { cx: sx(8), cy: sy(42), r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, workG);
  T(workG, sx(8) - 10, sy(42) - 14, '(8, 42)', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Equation derivation boxes on right
  const eq1 = G(workG), eq2 = G(workG), eq3 = G(workG);
  E('rect', { x: 46, y: -118, width: 282, height: 74, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 2.5 }, eq1);
  T(eq1, 187, -88, '1. GRADIENT (m)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(eq1, 187, -58, '(42−12) / (8−2) = 30/6 = 5', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 46, y: -30, width: 282, height: 74, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: YM9.gold, 'stroke-width': 2.5 }, eq2);
  T(eq2, 187, 0, '2. INTERCEPT (c)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eq2, 187, 30, '12 = 5(2) + c  →  c = 2', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 46, y: 58, width: 282, height: 74, rx: 12, fill: 'rgba(86,214,155,0.2)', stroke: YM9.good, 'stroke-width': 3 }, eq3);
  T(eq3, 187, 86, '3. LINE OF BEST FIT', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(eq3, 187, 118, 'y = 5x + 2 ✓', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Prediction reliability: x = 5 (interpolation) vs x = 20 (extrapolation)
  const predG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, predG);
  T(predG, 0, -150, 'PREDICTING WITH  y = 5x + 2   (DATA RANGE: 1–9 HOURS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pr1 = G(predG), pr2 = G(predG);
  E('rect', { x: -322, y: -108, width: 644, height: 112, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, pr1);
  T(pr1, 0, -68, 'x = 5 hours   →   INTERPOLATION  (inside 1–9)  ✓', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(pr1, 0, -24, 'y = 5(5) + 2 = 27 marks   (RELIABLE estimate!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -322, y: 26, width: 644, height: 122, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 3 }, pr2);
  T(pr2, 0, 66, 'x = 20 h  →  EXTRAPOLATION (outside 1–9!)  ✗', { size: 21, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(pr2, 0, 104, 'y = 5(20) + 2 = 102 — UNRELIABLE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pr2, 0, 134, 'Trend may bend, and test scores hit a maximum cap!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 7. Absurd extrapolations (Height at age 40 & Car value at t = 10)
  const absG = ym9Compare(d.fg,
    { title: 'CHILD HEIGHT (AGE 4–12)', col: YM9.rose, body: '• Grows linearly from **4 to 12**\n• Extrapolate to **age 40**:\n• Predicts a **> 3-metre GIANT!**\n• Physical growth levels off!' },
    { title: 'CAR VALUE (AGE 1–6 YR)', col: YM9.bad, body: '• Model: **V = 28,000 − 3,500t**\n• Plug in **t = 10 years**:\n• **V = −$7,000** (negative!)\n• Always check the **x-range**!' },
    { w: 720 });

  /* shots */
  d.shot(0, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('corr') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('lobf') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('interp') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('workeq') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('workpred') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('absurd') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(trioG, at('corr') + 0.06, end('corr') + 0.15, 765, 390);
  d.pop(lobfSt, at('lobf') + 0.06, end('lobf') + 0.15, 770, 390);
  d.pop(cInt, at('interp') + 0.06, end('interp') + 0.15, 765, 390);
  d.pop(workG, at('workeq') + 0.06, end('workeq') + 0.15, 765, 390);
  d.pop(predG, at('workpred') + 0.06, end('workpred') + 0.15, 770, 390);
  d.pop(absG, at('absurd') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(sunBox, P(t, mid('disc', 0.45), 0.25, linear));
    arrL.set(P(t, mid('disc', 0.56), 0.35, easeOut));
    arrR.set(P(t, mid('disc', 0.56), 0.35, easeOut));

    pGs.forEach((g, i) => op(g, P(t, mid('corr', 0.12 + i * 0.20), 0.25, linear)));
    lobfSt.step(1 + 3 * P(t, at('lobf') + 0.2, Math.max(1.5, end('lobf') - at('lobf') - 0.6), linear));

    wLine.setAttribute('stroke-dashoffset', (1 - P(t, mid('workeq', 0.12), 0.40, easeOut)).toFixed(4));
    op(eq1, P(t, mid('workeq', 0.20), 0.25, linear));
    op(eq2, P(t, mid('workeq', 0.44), 0.25, linear));
    op(eq3, P(t, mid('workeq', 0.62), 0.25, linear));

    op(pr1, P(t, mid('workpred', 0.08), 0.25, linear));
    op(pr2, P(t, mid('workpred', 0.52), 0.28, linear));
  };
});
