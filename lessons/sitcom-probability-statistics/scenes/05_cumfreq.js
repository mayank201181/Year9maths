/* Scene 5: Cumulative frequency diagrams & box plots.
   Upper-boundary discovery (12 + 28 = 40 at ceiling 40, NOT midpoint 30) ->
   CF curve plotting checklist ->
   SHOWPIECE 1: Animated CF S-curve (N = 80) projecting LQ=34, Med=48, UQ=62 down to box plot ->
   'More than 62' subtraction trap (80 - 60 = 20 students, 25%) ->
   5-number summary Box Plot (Min 10, LQ 34, Med 48, UQ 62, Max 76) ->
   25% per quarter myth-buster (wide right whisker 40-65 vs 20-25 still 25%!) ->
   M.I.C. Check rule -> SHOWPIECE 2: Group A vs Group B box plot comparison. */
scene('cumfreq', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Discovery: Plot CF at UPPER class boundary (40), NOT midpoint (30)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'WHERE DO WE PLOT CUMULATIVE FREQUENCY?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two stacked interval boxes
  E('rect', { x: -315, y: -116, width: 290, height: 92, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, -170, -78, '0 ≤ m < 20', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(discG, -170, -42, '12 students', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 25, y: -116, width: 290, height: 92, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 2.5 }, discG);
  T(discG, 170, -78, '20 ≤ m < 40', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(discG, 170, -42, '28 students  (some at 39!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Running total choice: midpoint 30 (X) vs upper boundary 40 (✓)
  const bad30 = G(discG), good40 = G(discG);
  E('rect', { x: -315, y: 0, width: 290, height: 96, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 2.5 }, bad30);
  T(bad30, -170, 38, 'Midpoint 30?   ✗', { size: 23, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(bad30, -170, 74, '38 & 39 aren’t under 30!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: 25, y: 0, width: 290, height: 96, rx: 14, fill: 'rgba(86,214,155,0.22)', stroke: YM9.good, 'stroke-width': 3 }, good40);
  T(good40, 170, 38, 'Upper bound 40!  ✓', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(good40, 170, 74, 'All 12 + 28 = 40 are < 40!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: -315, y: 116, width: 630, height: 56, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: YM9.gold, 'stroke-width': 2.5 }, discG);
  T(discG, 0, 152, 'HOOK:  MEAN = MIDDLE,  CUMULATIVE = CEILING!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. CF curve plotting checklist
  const cfSt = ym9Steps(d.fg, 'BUILDING A CUMULATIVE FREQUENCY CURVE', [
    ['1. TOTALS', 'Keep a **running total**; final total = **N**!'],
    ['2. ANCHOR', 'Start at **(lowest lower boundary, 0)**'],
    ['3. CEILING', 'Plot CF at the **UPPER class boundary**'],
    ['4. S-CURVE', 'Join with a smooth rising **S-curve**!'],
  ], { w: 720, stroke: YM9.sky });

  // 3. SHOWPIECE 1: Animated CF S-curve (N = 80) + Aligned Box Plot underneath
  const cfG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, cfG);
  T(cfG, 0, -162, 'CUMULATIVE FREQUENCY CURVE (N = 80)  →  BOX PLOT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Map x: mark 0..80 -> px = -265 + m * 6.8; y: cf 0..80 -> py = 54 - cf * 2.25
  const cx = m => -265 + m * 6.8, cy = cf => 54 - cf * 2.25;
  E('line', { x1: cx(0), y1: cy(80) - 8, x2: cx(0), y2: cy(0), stroke: '#E2E8F0', 'stroke-width': 2.5 }, cfG);
  E('line', { x1: cx(0), y1: cy(0), x2: cx(80) + 14, y2: cy(0), stroke: '#E2E8F0', 'stroke-width': 2.5 }, cfG);
  [[0,'0','#94A3B8'],[20,'20 (25%)',YM9.good],[40,'40 (50%)',YM9.sky],[60,'60 (75%)',YM9.rose],[80,'80','#94A3B8']].forEach(([v,lbl,col]) =>
    T(cfG, cx(0) - 10, cy(v) + 5, lbl, { size: 15, weight: 800, anchor: 'end', fill: col, font: FB }));
  // Smooth S-curve path through (10,0), (34,20), (48,40), (62,60), (76,80)
  const sPath = `M ${cx(10).toFixed(1)},${cy(0).toFixed(1)} C ${cx(20).toFixed(1)},${cy(4).toFixed(1)} ${cx(27).toFixed(1)},${cy(12).toFixed(1)} ${cx(34).toFixed(1)},${cy(20).toFixed(1)} C ${cx(41).toFixed(1)},${cy(29).toFixed(1)} ${cx(44).toFixed(1)},${cy(34).toFixed(1)} ${cx(48).toFixed(1)},${cy(40).toFixed(1)} C ${cx(53).toFixed(1)},${cy(48).toFixed(1)} ${cx(57).toFixed(1)},${cy(53).toFixed(1)} ${cx(62).toFixed(1)},${cy(60).toFixed(1)} C ${cx(67).toFixed(1)},${cy(68).toFixed(1)} ${cx(71).toFixed(1)},${cy(76).toFixed(1)} ${cx(76).toFixed(1)},${cy(80).toFixed(1)}`;
  const cfCurve = E('path', { d: sPath, fill: 'none', stroke: YM9.sky, 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, cfG);
  // Dotted quartile projections down to box plot at y = 114
  const mkProj = (cfVal, markVal, col) => {
    const g = G(cfG);
    E('line', { x1: cx(0), y1: cy(cfVal), x2: cx(markVal), y2: cy(cfVal), stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, g);
    E('line', { x1: cx(markVal), y1: cy(cfVal), x2: cx(markVal), y2: 102, stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, g);
    E('circle', { cx: cx(markVal), cy: cy(cfVal), r: 6.5, fill: col, stroke: '#0F172A', 'stroke-width': 2 }, g);
    return g;
  };
  const pLQ = mkProj(20, 34, YM9.good);
  const pMed = mkProj(40, 48, YM9.sky);
  const pUQ = mkProj(60, 62, YM9.rose);
  // Aligned mini box plot underneath (y = 102..140)
  const alignBox = G(cfG);
  E('line', { x1: cx(10), y1: 121, x2: cx(34), y2: 121, stroke: '#E2E8F0', 'stroke-width': 3 }, alignBox);
  E('line', { x1: cx(10), y1: 108, x2: cx(10), y2: 134, stroke: '#E2E8F0', 'stroke-width': 3 }, alignBox);
  E('rect', { x: cx(34), y: 102, width: cx(62) - cx(34), height: 38, rx: 5, fill: 'rgba(56,189,248,0.25)', stroke: YM9.sky, 'stroke-width': 3 }, alignBox);
  E('line', { x1: cx(48), y1: 102, x2: cx(48), y2: 140, stroke: '#FFE45C', 'stroke-width': 4 }, alignBox);
  E('line', { x1: cx(62), y1: 121, x2: cx(76), y2: 121, stroke: '#E2E8F0', 'stroke-width': 3 }, alignBox);
  E('line', { x1: cx(76), y1: 108, x2: cx(76), y2: 134, stroke: '#E2E8F0', 'stroke-width': 3 }, alignBox);
  [[10,'Min 10','#94A3B8'],[34,'LQ 34',YM9.good],[48,'Med 48',YM9.sky],[62,'UQ 62',YM9.rose],[76,'Max 76','#94A3B8']].forEach(([m,t,c]) =>
    T(alignBox, cx(m), 162, t, { size: 15, weight: 800, anchor: 'middle', fill: c, font: FB }));
  T(alignBox, 160, 188, 'IQR = 62 − 34 = 28 marks ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. 'More than 62' subtraction trap
  const moreG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, moreG);
  T(moreG, 0, -152, 'THE “MORE THAN k” TRAP:   HOW MANY SCORED > 62?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Vertical stacked bar showing N = 80 split into 60 (<= 62) and 20 (> 62)
  E('rect', { x: -290, y: -102, width: 170, height: 228, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#64748B', 'stroke-width': 2.5 }, moreG);
  E('rect', { x: -282, y: -42, width: 154, height: 162, rx: 10, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 2.5 }, moreG);
  T(moreG, -205, 48, 'CF = 60', { size: 25, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(moreG, -205, 76, '(≤ 62 marks)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const topGap = G(moreG);
  E('rect', { x: -282, y: -96, width: 154, height: 50, rx: 10, fill: 'rgba(244,63,94,0.38)', stroke: YM9.rose, 'stroke-width': 3 }, topGap);
  T(topGap, -205, -63, '20  (> 62!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right steps
  E('rect', { x: -90, y: -102, width: 410, height: 228, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.rose, 'stroke-width': 2.5 }, moreG);
  T(moreG, 115, -60, '1. Read UP at 62 marks:', { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(moreG, 115, -24, 'CF = 60 scored 62 OR LESS!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: -64, y1: 0, x2: 294, y2: 0, stroke: '#475569', 'stroke-width': 2 }, moreG);
  T(moreG, 115, 38, '2. SUBTRACT FROM TOTAL N:', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(moreG, 115, 78, '80 − 60  =  20 students  (25%) ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(moreG, 0, 160, 'Never stop at 60! Compute  N − CF  for “more than”!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. Clean 5-number summary Box Plot
  const bpG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, bpG);
  T(bpG, 0, -148, 'BOX PLOT:  THE 5-NUMBER SUMMARY', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Draw large box plot from x=-280 (10) to x=280 (76)
  const bx = v => -280 + ((v - 10) / 66) * 560;
  E('line', { x1: bx(10), y1: -10, x2: bx(34), y2: -10, stroke: '#E2E8F0', 'stroke-width': 5 }, bpG);
  E('line', { x1: bx(10), y1: -44, x2: bx(10), y2: 24, stroke: '#E2E8F0', 'stroke-width': 5 }, bpG);
  E('rect', { x: bx(34), y: -56, width: bx(62) - bx(34), height: 92, rx: 8, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 4 }, bpG);
  E('line', { x1: bx(48), y1: -56, x2: bx(48), y2: 36, stroke: '#FFE45C', 'stroke-width': 6 }, bpG);
  E('line', { x1: bx(62), y1: -10, x2: bx(76), y2: -10, stroke: '#E2E8F0', 'stroke-width': 5 }, bpG);
  E('line', { x1: bx(76), y1: -44, x2: bx(76), y2: 24, stroke: '#E2E8F0', 'stroke-width': 5 }, bpG);
  [[10,'Min','10','#94A3B8'],[34,'LQ','34',YM9.good],[48,'Med','48','#FFE45C'],[62,'UQ','62',YM9.rose],[76,'Max','76','#94A3B8']].forEach(([v,lbl,num,col]) => {
    T(bpG, bx(v), -76, lbl, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(bpG, bx(v), 70, num, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  E('rect', { x: -290, y: 100, width: 580, height: 62, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 2.5 }, bpG);
  T(bpG, 0, 140, 'The box (LQ to UQ) ALWAYS wraps the MIDDLE 50%!', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });

  // 6. 25% per section myth-buster (120 runners: 20-25 vs 40-65 right whisker)
  const qtrG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, qtrG);
  T(qtrG, 0, -150, 'EVERY SECTION HOLDS EXACTLY 25%  (120 RUNNERS)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Map 15..70 -> px = -295 + (v-15)*10.7
  const rx = v => -295 + (v - 15) * 10.7;
  // Min 20, LQ 25, Med 32, UQ 40, Max 65
  E('line', { x1: rx(20), y1: -10, x2: rx(25), y2: -10, stroke: YM9.good, 'stroke-width': 5 }, qtrG);
  E('line', { x1: rx(20), y1: -36, x2: rx(20), y2: 16, stroke: YM9.good, 'stroke-width': 5 }, qtrG);
  E('rect', { x: rx(25), y: -46, width: rx(40) - rx(25), height: 72, rx: 6, fill: 'rgba(56,189,248,0.26)', stroke: YM9.sky, 'stroke-width': 3.5 }, qtrG);
  E('line', { x1: rx(32), y1: -46, x2: rx(32), y2: 26, stroke: '#FFE45C', 'stroke-width': 5 }, qtrG);
  E('line', { x1: rx(40), y1: -10, x2: rx(65), y2: -10, stroke: YM9.rose, 'stroke-width': 5 }, qtrG);
  E('line', { x1: rx(65), y1: -36, x2: rx(65), y2: 16, stroke: YM9.rose, 'stroke-width': 5 }, qtrG);
  // 25% badges above each of the 4 sections
  const badges = [
    { x: rx(21.5), col: YM9.good, t: '25%' },
    { x: rx(28.5), col: YM9.sky, t: '25%' },
    { x: rx(36.2), col: YM9.sky, t: '25%' },
    { x: rx(52.5), col: YM9.rose, t: '25%' },
  ];
  const bEls = badges.map(b => {
    const g = G(qtrG);
    E('rect', { x: b.x - 24, y: -96, width: 48, height: 34, rx: 10, fill: 'rgba(30,41,59,0.95)', stroke: b.col, 'stroke-width': 2.5 }, g);
    T(g, b.x, -72, b.t, { size: 17, weight: 800, anchor: 'middle', fill: b.col });
    return g;
  });
  [[20,'20'],[25,'25'],[32,'32'],[40,'40'],[65,'65 min']].forEach(([v,lbl]) =>
    T(qtrG, rx(v), 58, lbl, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
  E('rect', { x: -315, y: 84, width: 630, height: 84, rx: 14, fill: 'rgba(244,63,94,0.16)', stroke: YM9.rose, 'stroke-width': 2.5 }, qtrG);
  T(qtrG, 0, 118, 'Right whisker is 5× WIDER — NOT more runners!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(qtrG, 0, 152, 'Both hold 25% (30 runners) — right is just more spread out!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 7. M.I.C. Check rule card
  const micG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, micG);
  T(micG, 0, -150, 'COMPARING TWO BOX PLOTS:   M.I.C. CHECK', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mRows = [
    { y: -86, ltr: 'M', col: YM9.sky, head: 'MEDIAN  (AVERAGE)', txt: 'Compare which group scored higher / faster on average.' },
    { y: 14, ltr: 'I', col: YM9.good, head: 'IQR  (SPREAD / CONSISTENCY)', txt: 'Smaller IQR = more consistent / less spread out!' },
    { y: 114, ltr: 'C', col: YM9.gold, head: 'CONTEXT  (REAL-WORLD TOPIC)', txt: 'Always name test scores, race times, heights, etc.!' },
  ].map(r => {
    const g = G(micG);
    E('rect', { x: -322, y: r.y - 38, width: 644, height: 80, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: r.col, 'stroke-width': 3 }, g);
    E('circle', { cx: -274, cy: r.y + 2, r: 26, fill: r.col }, g);
    T(g, -274, r.y + 12, r.ltr, { size: 30, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -230, r.y - 6, r.head, { size: 21, weight: 800, fill: r.col });
    T(g, -230, r.y + 24, r.txt, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  // 8. SHOWPIECE 2: Group A vs Group B Box Plot Comparison
  const cmpG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -160, 'WORKED COMPARISON:  GROUP A vs GROUP B SCORES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Scale: score 20..90 -> px = -260 + (v-20)*7.6
  const gx = v => -260 + (v - 20) * 7.6;
  // Axis at y = 38
  E('line', { x1: gx(20), y1: 38, x2: gx(90), y2: 38, stroke: '#94A3B8', 'stroke-width': 2.5 }, cmpG);
  [20, 30, 40, 50, 60, 70, 80, 90].forEach(v => {
    E('line', { x1: gx(v), y1: 32, x2: gx(v), y2: 44, stroke: '#94A3B8', 'stroke-width': 2 }, cmpG);
    T(cmpG, gx(v), 64, String(v), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  // Group A: Min 28, LQ 40, Med 52, UQ 62, Max 82  (IQR = 22) at y = -94
  T(cmpG, -330, -88, 'Group A', { size: 19, weight: 800, fill: YM9.sky });
  E('line', { x1: gx(28), y1: -94, x2: gx(40), y2: -94, stroke: YM9.sky, 'stroke-width': 3.5 }, cmpG);
  E('line', { x1: gx(28), y1: -112, x2: gx(28), y2: -76, stroke: YM9.sky, 'stroke-width': 3.5 }, cmpG);
  E('rect', { x: gx(40), y: -116, width: gx(62) - gx(40), height: 44, rx: 5, fill: 'rgba(56,189,248,0.26)', stroke: YM9.sky, 'stroke-width': 3 }, cmpG);
  E('line', { x1: gx(52), y1: -116, x2: gx(52), y2: -72, stroke: '#FFE45C', 'stroke-width': 4.5 }, cmpG);
  E('line', { x1: gx(62), y1: -94, x2: gx(82), y2: -94, stroke: YM9.sky, 'stroke-width': 3.5 }, cmpG);
  E('line', { x1: gx(82), y1: -112, x2: gx(82), y2: -76, stroke: YM9.sky, 'stroke-width': 3.5 }, cmpG);
  T(cmpG, gx(52), -124, 'Med 52 · IQR 22', { size: 16, weight: 800, anchor: 'middle', fill: YM9.sky });

  // Group B: Min 44, LQ 56, Med 64, UQ 70, Max 84  (IQR = 14) at y = -16
  T(cmpG, -330, -10, 'Group B', { size: 19, weight: 800, fill: YM9.good });
  E('line', { x1: gx(44), y1: -16, x2: gx(56), y2: -16, stroke: YM9.good, 'stroke-width': 3.5 }, cmpG);
  E('line', { x1: gx(44), y1: -34, x2: gx(44), y2: 2, stroke: YM9.good, 'stroke-width': 3.5 }, cmpG);
  E('rect', { x: gx(56), y: -38, width: gx(70) - gx(56), height: 44, rx: 5, fill: 'rgba(86,214,155,0.28)', stroke: YM9.good, 'stroke-width': 3 }, cmpG);
  E('line', { x1: gx(64), y1: -38, x2: gx(64), y2: 6, stroke: '#FFE45C', 'stroke-width': 4.5 }, cmpG);
  E('line', { x1: gx(70), y1: -16, x2: gx(84), y2: -16, stroke: YM9.good, 'stroke-width': 3.5 }, cmpG);
  E('line', { x1: gx(84), y1: -34, x2: gx(84), y2: 2, stroke: YM9.good, 'stroke-width': 3.5 }, cmpG);
  T(cmpG, gx(64), -46, 'Med 64 · IQR 14', { size: 16, weight: 800, anchor: 'middle', fill: YM9.good });

  // Two exam-credit comparison sentences
  const cm1 = G(cmpG), cm2 = G(cmpG);
  E('rect', { x: -322, y: 80, width: 644, height: 46, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2 }, cm1);
  T(cm1, 0, 110, '✓  1. Median 64 > 52  →  Group B scored HIGHER on average', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -322, y: 134, width: 644, height: 46, rx: 10, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 2 }, cm2);
  T(cm2, 0, 164, '✓  2. IQR 14 < 22  →  Group B’s scores are MORE CONSISTENT', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('cfplot') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('cfread') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('morethan') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'shock' } } })
    .shot(at('boxplot') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('quarters') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('mic') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'smug' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(cfSt, at('cfplot') + 0.06, end('cfplot') + 0.15, 770, 390);
  d.pop(cfG, at('cfread') + 0.06, end('cfread') + 0.15, 765, 390);
  d.pop(moreG, at('morethan') + 0.06, end('morethan') + 0.15, 770, 390);
  d.pop(bpG, at('boxplot') + 0.06, end('boxplot') + 0.15, 765, 390);
  d.pop(qtrG, at('quarters') + 0.06, end('quarters') + 0.15, 765, 390);
  d.pop(micG, at('mic') + 0.06, end('mic') + 0.15, 765, 390);
  d.pop(cmpG, at('compare') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(bad30, P(t, mid('disc', 0.34), 0.25, linear));
    op(good40, P(t, mid('disc', 0.44), 0.25, linear));
    cfSt.step(1 + 3 * P(t, at('cfplot') + 0.2, Math.max(1.5, end('cfplot') - at('cfplot') - 0.6), linear));

    cfCurve.setAttribute('stroke-dashoffset', (1 - P(t, mid('cfread', 0.04), 0.40, easeOut)).toFixed(4));
    op(pLQ, P(t, mid('cfread', 0.14), 0.22, linear));
    op(pMed, P(t, mid('cfread', 0.32), 0.22, linear));
    op(pUQ, P(t, mid('cfread', 0.48), 0.22, linear));
    op(alignBox, P(t, mid('cfread', 0.56), 0.25, linear));

    op(topGap, P(t, mid('morethan', 0.50), 0.28, linear));
    bEls.forEach((b, i) => op(b, P(t, mid('quarters', 0.10 + i * 0.12), 0.22, linear)));
    mRows.forEach((r, i) => op(r, P(t, mid('mic', 0.14 + i * 0.24), 0.25, linear)));
    op(cm1, P(t, mid('compare', 0.22), 0.28, linear));
    op(cm2, P(t, mid('compare', 0.56), 0.28, linear));
  };
});
