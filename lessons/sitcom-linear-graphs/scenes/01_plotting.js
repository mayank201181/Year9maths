/* Scene 1: Explicit, implicit & HOY-VUX.
   SHOWPIECE 1: Animated cover-up grid for 2x + 3y = 12 ((0,4), (6,0), check (3,2)) ->
   Explicit form & 3-point error detector -> Table of values for y = 2x - 3 & test (5,7) ->
   Implicit cover-up rule -> Worked steps for 5x - 2y = 20 ->
   Origin-pass case 3x - 2y = 0 -> SHOWPIECE 2: HOY-VUX grid (y = 2 vs x = -2) ->
   List two concrete points for x = 4. */
scene('plotting', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Helper: coordinate mapping inside a panel
  function mkGrid(parent, o) {
    const g = G(parent);
    const sx = x => o.ox + (x - o.xmin) * o.ux;
    const sy = y => o.oy + (o.ymax - y) * o.uy;
    for (let x = Math.ceil(o.xmin); x <= Math.floor(o.xmax); x++) {
      E('line', { x1: sx(x), y1: sy(o.ymax), x2: sx(x), y2: sy(o.ymin), stroke: 'rgba(148,163,184,0.20)', 'stroke-width': 1.3 }, g);
    }
    for (let y = Math.ceil(o.ymin); y <= Math.floor(o.ymax); y++) {
      E('line', { x1: sx(o.xmin), y1: sy(y), x2: sx(o.xmax), y2: sy(y), stroke: 'rgba(148,163,184,0.20)', 'stroke-width': 1.3 }, g);
    }
    E('line', { x1: sx(o.xmin) - 6, y1: sy(0), x2: sx(o.xmax) + 10, y2: sy(0), stroke: '#E2E8F0', 'stroke-width': 2.5 }, g);
    E('line', { x1: sx(0), y1: sy(o.ymin) + 6, x2: sx(0), y2: sy(o.ymax) - 10, stroke: '#E2E8F0', 'stroke-width': 2.5 }, g);
    T(g, sx(o.xmax) + 18, sy(0) + 6, 'x', { size: 19, weight: 800, fill: '#E2E8F0' });
    T(g, sx(0), sy(o.ymax) - 16, 'y', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    (o.xticks || []).forEach(v => T(g, sx(v), sy(0) + 20, String(v), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB }));
    (o.yticks || []).forEach(v => T(g, sx(0) - 10, sy(v) + 5, String(v), { size: 16, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB }));
    return { g, sx, sy };
  }

  // 1. SHOWPIECE 1: Cover-up grid for 2x + 3y = 12
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'COVER-UP DISCOVERY:   2x + 3y = 12', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gr1 = mkGrid(discG, { ox: -315, oy: -102, xmin: -1, xmax: 7, ymin: -1, ymax: 5, ux: 40, uy: 42, xticks: [3, 6], yticks: [2, 4] });
  const line1 = E('line', { x1: gr1.sx(-0.75), y1: gr1.sy(4.5), x2: gr1.sx(6.75), y2: gr1.sy(-0.5), stroke: YM9.sky, 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, gr1.g);
  const d04 = G(gr1.g);
  E('circle', { cx: gr1.sx(0), cy: gr1.sy(4), r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, d04);
  T(d04, gr1.sx(0) + 12, gr1.sy(4) - 8, '(0, 4)', { size: 19, weight: 800, fill: '#FFE45C' });
  const d60 = G(gr1.g);
  E('circle', { cx: gr1.sx(6), cy: gr1.sy(0), r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, d60);
  T(d60, gr1.sx(6), gr1.sy(0) - 14, '(6, 0)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const d32 = G(gr1.g);
  E('circle', { cx: gr1.sx(3), cy: gr1.sy(2), r: 8, fill: YM9.good, stroke: '#0F172A', 'stroke-width': 2.5 }, d32);
  T(d32, gr1.sx(3) + 12, gr1.sy(2) - 8, '(3, 2) ✓', { size: 19, weight: 800, fill: YM9.good });
  // Right steps cards inside discG
  const cu1 = G(discG), cu2 = G(discG), cu3 = G(discG);
  E('rect', { x: 52, y: -112, width: 280, height: 80, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 2.5 }, cu1);
  T(cu1, 192, -80, '1. Set x = 0  (cover 2x)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(cu1, 192, -48, '3y = 12  →  (0, 4)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 52, y: -16, width: 280, height: 80, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: YM9.gold, 'stroke-width': 2.5 }, cu2);
  T(cu2, 192, 16, '2. Set y = 0  (cover 3y)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cu2, 192, 48, '2x = 12  →  (6, 0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 52, y: 80, width: 280, height: 74, rx: 12, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 2.5 }, cu3);
  T(cu3, 192, 110, '3. Check middle point:', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(cu3, 192, 139, '2(3) + 3(2) = 12  ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 2. Explicit form + 3-point error detector visual
  const expG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, expG);
  T(expG, 0, -146, 'EXPLICIT FORM:   y = mx + c   (y ALONE!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: 3 collinear points
  E('rect', { x: -322, y: -108, width: 306, height: 214, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: YM9.good, 'stroke-width': 2.5 }, expG);
  T(expG, -169, -74, '3 POINTS LINE UP  ✓', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  E('line', { x1: -280, y1: 52, x2: -58, y2: -36, stroke: YM9.good, 'stroke-width': 4 }, expG);
  [[-255, 42], [-169, 8], [-83, -26]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, expG));
  T(expG, -169, 86, 'Ruler hits ALL 3 dots!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right box: bent V-shape error detector
  E('rect', { x: 16, y: -108, width: 306, height: 214, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: YM9.bad, 'stroke-width': 2.5 }, expG);
  T(expG, 169, -74, 'SIGN SLIP = BENT V!  ✗', { size: 21, weight: 800, anchor: 'middle', fill: YM9.bad });
  E('polyline', { points: '58,42 169,-24 280,26', fill: 'none', stroke: YM9.bad, 'stroke-width': 4, 'stroke-dasharray': '8 5' }, expG);
  [[58, 42], [169, -24], [280, 26]].forEach(([x, y], i) => E('circle', { cx: x, cy: y, r: 8, fill: i === 2 ? YM9.bad : '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, expG));
  T(expG, 169, 86, '3rd dot exposes mistakes!', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(expG, 0, 150, 'Always plot at least 3 points and extend across the whole grid!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Table of values for y = 2x - 3 + test (5, 7)
  const tblG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -150, 'WORKED TABLE:   y = 2x − 3', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Table header & 4 columns
  const cols = [
    { x: '-1', y: '-5', pt: '(−1, −5)' },
    { x: '0', y: '-3', pt: '(0, −3)' },
    { x: '2', y: '1', pt: '(2, 1)' },
    { x: '4', y: '5', pt: '(4, 5)' },
  ];
  E('rect', { x: -318, y: -110, width: 106, height: 54, rx: 8, fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 2 }, tblG);
  E('rect', { x: -318, y: -50, width: 106, height: 54, rx: 8, fill: 'rgba(86,214,155,0.20)', stroke: YM9.good, 'stroke-width': 2 }, tblG);
  T(tblG, -265, -75, 'x', { size: 26, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(tblG, -265, -15, 'y', { size: 26, weight: 800, anchor: 'middle', fill: YM9.good });
  const tCols = cols.map((c, i) => {
    const cg = G(tblG), cx = -140 + i * 130;
    E('rect', { x: cx - 58, y: -110, width: 116, height: 54, rx: 8, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2 }, cg);
    E('rect', { x: cx - 58, y: -50, width: 116, height: 54, rx: 8, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2 }, cg);
    T(cg, cx, -75, c.x, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, cx, -15, c.y, { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, cx, 36, c.pt, { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky });
    return cg;
  });
  const testBox = G(tblG);
  E('rect', { x: -318, y: 66, width: 636, height: 96, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, testBox);
  T(testBox, 0, 102, 'TEST POINT (5, 7):   Substitute x = 5 into y = 2x − 3', { size: 21, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(testBox, 0, 142, 'y = 2(5) − 3 = 10 − 3 = 7   ⇒   YES, (5, 7) lies on the line! ✓', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });

  // 4. Implicit form cover-up card
  const cImp = ym9Card(d.fg,
    '**IMPLICIT FORM:   ax + by = c**\nBoth **x** and **y** sit on the same side!\n•  Set **x = 0** (cover ax) → **y-intercept (0, c/b)**\n•  Set **y = 0** (cover by) → **x-intercept (c/a, 0)**\nFaster than rearranging when **a** and **b** divide **c**!',
    { w: 700, size: 25, stroke: YM9.sky, tab: 'COVER-UP METHOD', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 5. Worked steps for 5x - 2y = 20
  const covSt = ym9Steps(d.fg, 'COVER-UP EXAMPLE:   5x − 2y = 20', [
    ['1. x = 0', '−2y = 20 → y = −10   ⇒   **(0, −10)**'],
    ['2. y = 0', '5x = 20 → x = 4   ⇒   **(4, 0)**'],
    ['3. CHECK', 'x = 2: 10 − 2y = 20 → **(2, −5) ✓**'],
    ['4. VERIFY', '**(2, −5)** sits halfway between intercepts!'],
  ], { w: 720, stroke: YM9.good });

  // 6. Origin-pass case: 3x - 2y = 0
  const orgG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, orgG);
  T(orgG, 0, -152, 'ORIGIN TRAP:   3x − 2y = 0', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const grO = mkGrid(orgG, { ox: -310, oy: -102, xmin: -2, xmax: 4, ymin: -2, ymax: 4, ux: 48, uy: 42, xticks: [-2, 2, 4], yticks: [-2, 2, 3] });
  const orgLine = E('line', { x1: grO.sx(-1.33), y1: grO.sy(-2), x2: grO.sx(2.67), y2: grO.sy(4), stroke: YM9.violet, 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, grO.g);
  E('circle', { cx: grO.sx(0), cy: grO.sy(0), r: 8, fill: YM9.gold, stroke: '#0F172A', 'stroke-width': 2.5 }, grO.g);
  T(grO.g, grO.sx(0) + 12, grO.sy(0) + 20, '(0, 0)', { size: 18, weight: 800, fill: '#FFE45C' });
  const orgPt = G(grO.g);
  E('circle', { cx: grO.sx(2), cy: grO.sy(3), r: 8.5, fill: YM9.good, stroke: '#0F172A', 'stroke-width': 2.5 }, orgPt);
  T(orgPt, grO.sx(2) + 12, grO.sy(3) + 6, '(2, 3) ✓', { size: 19, weight: 800, fill: YM9.good });
  E('rect', { x: 26, y: -104, width: 300, height: 238, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: YM9.violet, 'stroke-width': 2.5 }, orgG);
  T(orgG, 176, -64, 'Both intercepts give:', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(orgG, 176, -28, '(0, 0) — only 1 point!', { size: 22, weight: 800, anchor: 'middle', fill: YM9.gold });
  E('line', { x1: 52, y1: -8, x2: 300, y2: -8, stroke: '#475569', 'stroke-width': 2 }, orgG);
  T(orgG, 176, 28, 'Fix: pick a clean x!', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(orgG, 176, 66, 'x = 2  →  3(2) − 2y = 0', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(orgG, 176, 106, '2y = 6  ⇒  (2, 3) ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });

  // 7. SHOWPIECE 2: HOY-VUX grid (y = 2 horizontal vs x = -2 vertical)
  const hvG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hvG);
  T(hvG, 0, -158, 'SPECIAL LINES:   HOY – VUX', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const grH = mkGrid(hvG, { ox: -315, oy: -102, xmin: -3, xmax: 4, ymin: -2, ymax: 4, ux: 42, uy: 42, xticks: [-2, 2, 4], yticks: [-2, 2, 4] });
  const hLine = E('line', { x1: grH.sx(-3), y1: grH.sy(2), x2: grH.sx(4), y2: grH.sy(2), stroke: YM9.good, 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, grH.g);
  const hLbl = T(grH.g, grH.sx(2.4), grH.sy(2) - 12, 'y = 2', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  const vLine2 = E('line', { x1: grH.sx(-2), y1: grH.sy(-2), x2: grH.sx(-2), y2: grH.sy(4), stroke: YM9.bad, 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, grH.g);
  const vLbl = T(grH.g, grH.sx(-2) + 8, grH.sy(3.4), 'x = −2', { size: 21, weight: 800, fill: YM9.bad });
  // HOY & VUX cards on right
  const hoyBox = G(hvG), vuxBox = G(hvG);
  E('rect', { x: 24, y: -108, width: 304, height: 120, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, hoyBox);
  T(hoyBox, 176, -70, 'H · O · Y', { size: 28, weight: 800, anchor: 'middle', fill: YM9.good });
  T(hoyBox, 176, -34, 'Horizontal · 0 gradient', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hoyBox, 176, -4, 'Equation:  y = k   (∥ x-axis)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 24, y: 28, width: 304, height: 120, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 3 }, vuxBox);
  T(vuxBox, 176, 66, 'V · U · X', { size: 28, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(vuxBox, 176, 102, 'Vertical · Undefined m', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vuxBox, 176, 132, 'Equation:  x = k   (∥ y-axis)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 8. Zoe's concrete points rule
  const cPts = ym9Card(d.fg,
    '**NEVER MIX UP THE AXES AGAIN:**\nAsk: **“Which coordinate stays fixed?”**\n•  For **x = 4**: list **(4, 0)** and **(4, 3)** → **VERTICAL**\n•  For **y = 3**: list **(−2, 3)** and **(4, 3)** → **HORIZONTAL**',
    { w: 690, size: 26, stroke: YM9.good, icon: 'tick', tab: 'QUICK CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('explicit') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('implicit') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('coverex') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('origin') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'shock' } } })
    .shot(at('hoyvux') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('listpts') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(expG, at('explicit') + 0.06, end('explicit') + 0.15, 770, 390);
  d.pop(tblG, at('table') + 0.06, end('table') + 0.15, 765, 390);
  d.pop(cImp, at('implicit') + 0.06, end('implicit') + 0.15, 765, 385);
  d.pop(covSt, at('coverex') + 0.06, end('coverex') + 0.15, 765, 390);
  d.pop(orgG, at('origin') + 0.06, end('origin') + 0.15, 770, 390);
  d.pop(hvG, at('hoyvux') + 0.06, end('hoyvux') + 0.15, 765, 390);
  d.pop(cPts, at('listpts') + 0.06, Infinity, 765, 385);

  return t => {
    d.upd(t);
    op(cu1, P(t, mid('disc', 0.14), 0.28, linear));
    op(d04, P(t, mid('disc', 0.22), 0.25, linear));
    op(cu2, P(t, mid('disc', 0.44), 0.28, linear));
    op(d60, P(t, mid('disc', 0.52), 0.25, linear));
    line1.setAttribute('stroke-dashoffset', (1 - P(t, mid('disc', 0.64), 0.45, easeOut)).toFixed(4));
    op(cu3, P(t, mid('disc', 0.72), 0.28, linear));
    op(d32, P(t, mid('disc', 0.78), 0.25, linear));

    tCols.forEach((cg, i) => op(cg, P(t, mid('table', 0.12 + i * 0.12), 0.25, linear)));
    op(testBox, P(t, mid('table', 0.62), 0.3, linear));

    covSt.step(1 + 3 * P(t, at('coverex') + 0.2, Math.max(1.5, end('coverex') - at('coverex') - 0.6), linear));

    op(orgPt, P(t, mid('origin', 0.46), 0.28, linear));
    orgLine.setAttribute('stroke-dashoffset', (1 - P(t, mid('origin', 0.58), 0.45, easeOut)).toFixed(4));

    op(hoyBox, P(t, mid('hoyvux', 0.12), 0.28, linear));
    hLine.setAttribute('stroke-dashoffset', (1 - P(t, mid('hoyvux', 0.18), 0.4, easeOut)).toFixed(4));
    op(hLbl, P(t, mid('hoyvux', 0.26), 0.25, linear));
    op(vuxBox, P(t, mid('hoyvux', 0.50), 0.28, linear));
    vLine2.setAttribute('stroke-dashoffset', (1 - P(t, mid('hoyvux', 0.55), 0.4, easeOut)).toFixed(4));
    op(vLbl, P(t, mid('hoyvux', 0.64), 0.25, linear));
  };
});
