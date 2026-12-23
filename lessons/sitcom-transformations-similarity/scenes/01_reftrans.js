/* Scene 1: Reflections & translations.
   SHOWPIECE 1: Coordinate grid reflecting A(2, 5) across x = 1 to (0, 5) and y = x to (5, 2) ->
   4 mirror-line rules -> Orientation flip (CW -> ACW) & double parallel reflection ->
   Double reflection worked steps P(4, -1) -> P'(-2, -1) -> P''(-1, -2) + Q(3, 5) in y = 2 ->
   SHOWPIECE 2: Animated column-vector translation (4, -2) "Across the corridor, Up/Down stairs" ->
   Vector subtraction A(-2, 3) to B(4, -1) -> Track ONE vertex + inverse (-6, 4) + R-L / T-V badges. */
scene('reftrans', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  function colVec(parent, cx, cy, dx, dy, col) {
    const g = G(parent);
    E('path', { d: `M${cx - 22},${cy - 28} Q${cx - 32},${cy} ${cx - 22},${cy + 28}`, fill: 'none', stroke: col, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g);
    E('path', { d: `M${cx + 22},${cy - 28} Q${cx + 32},${cy} ${cx + 22},${cy + 28}`, fill: 'none', stroke: col, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g);
    T(g, cx, cy - 6, String(dx), { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, cy + 20, String(dy), { size: 22, weight: 800, anchor: 'middle', fill: col });
    return g;
  }

  // 1. SHOWPIECE 1: Reflection discovery grid for A(2, 5) in x = 1 and y = x
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'REFLECTION DISCOVERY:  POINT A(2, 5)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid box x:-325..25, y:-126..170; origin (-255, 132), step 38px -> x=-1..6, y=0..6
  E('rect', { x: -325, y: -124, width: 350, height: 294, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: '#334155', 'stroke-width': 2 }, discG);
  const ox = -255, oy = 132, st = 38;
  const gx = x => ox + x * st, gy = y => oy - y * st;
  for (let x = -1; x <= 6; x++) E('line', { x1: gx(x), y1: -116, x2: gx(x), y2: 162, stroke: '#334155', 'stroke-width': 1 }, discG);
  for (let y = 0; y <= 6; y++) E('line', { x1: -316, y1: gy(y), x2: 14, y2: gy(y), stroke: '#334155', 'stroke-width': 1 }, discG);
  // Axes
  E('line', { x1: -316, y1: oy, x2: 16, y2: oy, stroke: '#94A3B8', 'stroke-width': 2.2 }, discG);
  E('line', { x1: ox, y1: -116, x2: ox, y2: 162, stroke: '#94A3B8', 'stroke-width': 2.2 }, discG);
  T(discG, 10, oy - 8, 'x', { size: 17, weight: 800, fill: '#CBD5E1' });
  T(discG, ox + 8, -104, 'y', { size: 17, weight: 800, fill: '#CBD5E1' });
  // Vertical mirror x = 1
  E('line', { x1: gx(1), y1: -114, x2: gx(1), y2: 160, stroke: YM9.bad, 'stroke-width': 3, 'stroke-dasharray': '7 5' }, discG);
  T(discG, gx(1) + 6, 152, 'x = 1', { size: 17, weight: 800, fill: '#FCA5A5' });
  // Diagonal mirror y = x
  const diagG = G(discG);
  E('line', { x1: gx(-0.4), y1: gy(-0.4), x2: gx(6), y2: gy(6), stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, diagG);
  T(diagG, gx(5.1), gy(5.8), 'y = x', { size: 17, weight: 800, fill: '#FFE45C' });
  // Original A(2, 5)
  E('circle', { cx: gx(2), cy: gy(5), r: 7, fill: YM9.sky, stroke: '#FFFFFF', 'stroke-width': 2 }, discG);
  T(discG, gx(2) + 12, gy(5) - 10, 'A(2, 5)', { size: 18, weight: 800, fill: YM9.sky });
  // Image 1 across x = 1 -> (0, 5)
  const img1G = G(discG);
  E('line', { x1: gx(2), y1: gy(5), x2: gx(0), y2: gy(5), stroke: YM9.good, 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, img1G);
  E('circle', { cx: gx(0), cy: gy(5), r: 7, fill: YM9.good, stroke: '#FFFFFF', 'stroke-width': 2 }, img1G);
  T(img1G, gx(0) - 6, gy(5) - 14, '(0, 5)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(img1G, gx(0.5), gy(5) + 20, '1', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(img1G, gx(1.5), gy(5) + 20, '1', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Image 2 across y = x -> (5, 2)
  const img2G = G(discG);
  E('line', { x1: gx(2), y1: gy(5), x2: gx(5), y2: gy(2), stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, img2G);
  E('circle', { cx: gx(5), cy: gy(2), r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, img2G);
  T(img2G, gx(5), gy(2) + 24, '(5, 2)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right summary panel
  E('rect', { x: 46, y: -124, width: 286, height: 294, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, discG);
  T(discG, 189, -84, 'Start:  A(2, 5)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  const rBox1 = G(discG);
  E('rect', { x: 64, y: -62, width: 250, height: 96, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.2 }, rBox1);
  T(rBox1, 189, -28, 'Mirror x = 1', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rBox1, 189, 2, '1 right → 1 left: (0, 5)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rBox1, 189, 26, 'y-coordinate stays 5!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const rBox2 = G(discG);
  E('rect', { x: 64, y: 50, width: 250, height: 100, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 2.2 }, rBox2);
  T(rBox2, 189, 84, 'Mirror y = x', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rBox2, 189, 114, 'Swap x & y → (5, 2)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rBox2, 189, 138, '45° diagonal swap!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Four key mirror rules
  const mirG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, mirG);
  T(mirG, 0, -152, 'FOUR KEY MIRROR-LINE RULES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mTiles = [
    { x: -168, y: -62, title: 'Vertical  x = a', rule: '(x, y) → (2a − x, y)', note: 'y stays fixed', col: YM9.sky },
    { x: 168, y: -62, title: 'Horizontal  y = b', rule: '(x, y) → (x, 2b − y)', note: 'x stays fixed', col: YM9.good },
    { x: -168, y: 68, title: 'Diagonal  y = x', rule: '(x, y) → (y, x)', note: 'Swap coordinates', col: YM9.gold },
    { x: 168, y: 68, title: 'Diagonal  y = −x', rule: '(x, y) → (−y, −x)', note: 'Swap AND negate both', col: YM9.rose },
  ];
  const mTileGs = mTiles.map(tl => {
    const g = G(mirG);
    E('rect', { x: tl.x - 156, y: tl.y - 52, width: 312, height: 112, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: tl.col, 'stroke-width': 2.8 }, g);
    T(g, tl.x, tl.y - 18, tl.title, { size: 21, weight: 800, anchor: 'middle', fill: tl.col });
    T(g, tl.x, tl.y + 16, tl.rule, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, tl.x, tl.y + 44, tl.note, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });
  T(mirG, 0, 166, 'Tip: Always reflect vertex by vertex, then join with a ruler!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Orientation flip & double parallel reflection
  const oriG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, oriG);
  T(oriG, 0, -152, 'REFLECTIONS REVERSE ORIENTATION!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left diagram: triangle ABC -> mirror -> A'B'C'
  E('rect', { x: -322, y: -116, width: 416, height: 220, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2 }, oriG);
  // Mirror line at x = -114
  E('line', { x1: -114, y1: -102, x2: -114, y2: 92, stroke: YM9.bad, 'stroke-width': 3.2, 'stroke-dasharray': '7 5' }, oriG);
  // Left triangle: A(-262,56), B(-262,-58), C(-174,56) (CW: A->B->C)
  E('polygon', { points: '-262,56 -262,-58 -174,56', fill: 'rgba(56,189,248,0.26)', stroke: YM9.sky, 'stroke-width': 3 }, oriG);
  T(oriG, -276, 68, 'A', { size: 19, weight: 800, fill: YM9.sky });
  T(oriG, -276, -62, 'B', { size: 19, weight: 800, fill: YM9.sky });
  T(oriG, -166, 74, 'C', { size: 19, weight: 800, fill: YM9.sky });
  T(oriG, -234, 34, 'CW ↻', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Reflected triangle across x = -114: C'(-54,56), B'(34,-58), A'(34,56) (ACW: A'->B'->C')
  E('polygon', { points: '34,56 34,-58 -54,56', fill: 'rgba(86,214,155,0.26)', stroke: YM9.good, 'stroke-width': 3 }, oriG);
  T(oriG, 44, 68, 'A′', { size: 19, weight: 800, fill: YM9.good });
  T(oriG, 44, -62, 'B′', { size: 19, weight: 800, fill: YM9.good });
  T(oriG, -74, 74, 'C′', { size: 19, weight: 800, fill: YM9.good });
  T(oriG, 6, 34, 'ACW ↺', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Equal perpendicular dashed line between B and B'
  E('line', { x1: -262, y1: -58, x2: 34, y2: -58, stroke: '#CBD5E1', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, oriG);
  T(oriG, -188, -68, 'd', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(oriG, -40, -68, 'd', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Right info box
  E('rect', { x: 112, y: -116, width: 210, height: 220, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.5 }, oriG);
  T(oriG, 217, -76, 'Equal distance', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(oriG, 217, -46, 'at 90° to mirror', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(oriG, 217, 10, 'Shape & size:', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(oriG, 217, 42, 'CONGRUENT ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(oriG, 217, 80, 'Orientation flips!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bottom bonus banner: double parallel reflection
  const dblParG = G(oriG);
  E('rect', { x: -322, y: 118, width: 644, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 2.5 }, dblParG);
  T(dblParG, 0, 152, 'Bonus: Reflect in x = 1 then x = 4 (gap 3) = 1 translation (6, 0)!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Worked Example 1 part 1: P(4, -1) in x = 1 -> P'(-2, -1)
  const dblSt = ym9Steps(d.fg, 'DOUBLE REFLECTION:  P(4, −1) IN x = 1', [
    ['1. MIRROR', 'Vertical line **x = 1** → y-coordinate stays **−1**'],
    ['2. DISTANCE', 'x = 4 is **4 − 1 = 3** units to the RIGHT of x = 1'],
    ['3. STEP LEFT', 'Move 3 units LEFT of 1: **1 − 3 = −2**'],
    ['4. IMAGE P′', 'First reflection lands at **P′(−2, −1)**  ✓'],
  ], { w: 720, stroke: YM9.violet });

  // 5. Worked Example 1 part 2 + Q(3, 5) quick check
  const dbl2G = ym9Card(d.fg,
    '**STEP 2 · REFLECT P′(−2, −1) IN y = x:**\n•  Swap x and y coordinates  ⇒  **P″(−1, −2)**  ✓\n**QUICK CHECK · Q(3, 5) IN HORIZONTAL y = 2:**\n•  x stays **3**; **5** is 3 above 2 → 3 below: **(3, −1)**  ✓',
    { w: 710, size: 24, stroke: YM9.good, icon: 'tick', tab: 'SWAP & CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  // 6. SHOWPIECE 2: Animated column-vector translation (4, -2)
  const vecG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, vecG);
  T(vecG, 0, -158, 'TRANSLATION BY COLUMN VECTOR (4, −2)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid x:0..8, y:0..6, step 34px, origin (-310, 142)
  E('rect', { x: -325, y: -124, width: 344, height: 292, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: '#334155', 'stroke-width': 2 }, vecG);
  const vx0 = -310, vy0 = 142, vs = 34;
  const vgx = x => vx0 + x * vs, vgy = y => vy0 - y * vs;
  for (let x = 0; x <= 8; x++) E('line', { x1: vgx(x), y1: -114, x2: vgx(x), y2: 156, stroke: '#334155', 'stroke-width': 1 }, vecG);
  for (let y = 0; y <= 6; y++) E('line', { x1: -316, y1: vgy(y), x2: 10, y2: vgy(y), stroke: '#334155', 'stroke-width': 1 }, vecG);
  // Object P: (1,4), (1,6), (3,4)
  E('polygon', { points: `${vgx(1)},${vgy(4)} ${vgx(1)},${vgy(6)} ${vgx(3)},${vgy(4)}`, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 2.8 }, vecG);
  T(vecG, vgx(1.6), vgy(4.4), 'P', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Animated sliding ghost -> lands on Image P': (5,2), (5,4), (7,2)
  const slideTri = G(vecG);
  E('polygon', { points: `${vgx(1)},${vgy(4)} ${vgx(1)},${vgy(6)} ${vgx(3)},${vgy(4)}`, fill: 'rgba(86,214,155,0.34)', stroke: YM9.good, 'stroke-width': 3 }, slideTri);
  T(slideTri, vgx(1.6), vgy(4.4), 'P′', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  // Dashed step path: (1,6) -> (5,6) -> (5,4)
  const stepPath = G(vecG);
  E('line', { x1: vgx(1), y1: vgy(6), x2: vgx(5), y2: vgy(6), stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, stepPath);
  E('line', { x1: vgx(5), y1: vgy(6), x2: vgx(5), y2: vgy(4), stroke: YM9.rose, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, stepPath);
  T(stepPath, vgx(3), vgy(6) - 10, '+4 right', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stepPath, vgx(5) + 8, vgy(5) + 5, '−2 down', { size: 16, weight: 800, fill: YM9.rose });
  // Right mnemonic box
  E('rect', { x: 40, y: -124, width: 292, height: 292, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.5 }, vecG);
  colVec(vecG, 186, -68, '+4', '−2', '#FFE45C');
  E('rect', { x: 56, y: -22, width: 260, height: 74, rx: 10, fill: 'rgba(245,183,49,0.14)', stroke: YM9.gold, 'stroke-width': 2 }, vecG);
  T(vecG, 186, 8, 'Top (dx): Across corridor', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vecG, 186, 36, '+ right   ·   − left', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 56, y: 66, width: 260, height: 84, rx: 10, fill: 'rgba(240,106,138,0.14)', stroke: YM9.rose, 'stroke-width': 2 }, vecG);
  T(vecG, 186, 96, 'Bottom (dy): Up / Down stairs', { size: 17, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(vecG, 186, 124, '+ up   ·   − down', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 7. Worked Example 2: A(-2, 3) -> B(4, -1)
  const vecSt = ym9Steps(d.fg, 'FINDING A TRANSLATION VECTOR:  A → B', [
    ['1. MATCH', 'Top vertex **A(−2, 3)**  →  matching **B(4, −1)**'],
    ['2. FORMULA', 'Subtract **Image − Object** = (x′ − x,  y′ − y)'],
    ['3. SHIFT x, y', 'dx = 4 − (−2) = **+6**   ·   dy = −1 − 3 = **−4**'],
    ['4. VECTOR', 'Translation by column vector: **6 above −4**  ✓'],
  ], { w: 720, stroke: YM9.sky });

  // 8. Track ONE vertex + inverse (-6, 4) + R-L / T-V badges
  const invCmp = ym9Compare(d.fg,
    { title: '✗ NEVER MEASURE THE GAP', body: 'Do **NOT** count empty squares between nearest edges!\n\nAlways track **ONE** chosen vertex to its exact matching image vertex.' },
    { title: '✓ INVERSE & EXAM CODES', body: 'Reverse **B → A** by negating both: **(−6, 4)**!\n\n**R–L**: Reflection + Mirror Line\n**T–V**: Translation + Vector' },
    { w: 720 });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('mirrors') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('orient') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('dbl1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('dbl2') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('vec') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('work1') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('inv') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'smug' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(mirG, at('mirrors') + 0.06, end('mirrors') + 0.15, 765, 390);
  d.pop(oriG, at('orient') + 0.06, end('orient') + 0.15, 765, 390);
  d.pop(dblSt, at('dbl1') + 0.06, end('dbl1') + 0.15, 765, 390);
  d.pop(dbl2G, at('dbl2') + 0.06, end('dbl2') + 0.15, 765, 385);
  d.pop(vecG, at('vec') + 0.06, end('vec') + 0.15, 765, 390);
  d.pop(vecSt, at('work1') + 0.06, end('work1') + 0.15, 765, 390);
  d.pop(invCmp, at('inv') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(img1G, P(t, mid('disc', 0.22), 0.3, linear));
    op(rBox1, P(t, mid('disc', 0.24), 0.3, linear));
    op(diagG, P(t, mid('disc', 0.44), 0.3, linear));
    op(img2G, P(t, mid('disc', 0.50), 0.3, linear));
    op(rBox2, P(t, mid('disc', 0.50), 0.3, linear));
    mTileGs.forEach((g, i) => op(g, P(t, mid('mirrors', 0.06 + i * 0.16), 0.25, linear)));
    op(dblParG, P(t, mid('orient', 0.50), 0.3, linear));
    dblSt.step(1 + 3 * P(t, at('dbl1') + 0.12, Math.max(1.2, (end('dbl1') - at('dbl1')) * 0.58), linear));
    // Animated translation slide across (+4, -2) = (+136px, +68px in SVG at vs=34)
    const sp = P(t, mid('vec', 0.18), 1.3, ease);
    tr(slideTri, 136 * sp, 68 * sp);
    op(stepPath, P(t, mid('vec', 0.38), 0.35, linear));
    vecSt.step(1 + 3 * P(t, at('work1') + 0.12, Math.max(1.2, (end('work1') - at('work1')) * 0.58), linear));
  };
});
