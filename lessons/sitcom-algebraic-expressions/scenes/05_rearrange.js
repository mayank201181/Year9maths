/* Scene 5: Rearranging formulae (C-F-D).
   Subject definition + inverse operations (reverse BIDMAS) ->
   Clear fractions first (v = (u+at)/2 & v = u + at) ->
   Divide BEFORE rooting (A = pi*r^2 -> r = sqrt(A/pi) & E = 1/2mv^2) ->
   Subject appears TWICE trap (y = ax + bx) ->
   SHOWPIECE: Animated 4-step C-F-D flowchart (ax + b = cx + d -> x = (d-b)/(a-c)) ->
   Worked example y = 4t + mt - 7 -> t = (y+7)/(4+m) with t=2, m=3 check. */
scene('rearrange', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('trig'); d.who('slope');

  // 1. Inverse operations card
  const cInv = ym9Card(d.fg,
    '**CHANGING THE SUBJECT OF A FORMULA**\nThe **subject** stands completely **alone** on one side.\nPeel off outer layers in **reverse BIDMAS** using **inverse operations**:\n•  **+**  ↔  **−**      ·      **×**  ↔  **÷**      ·      **x²**  ↔  **√x**',
    { w: 700, size: 25, stroke: YM9.rose, tab: 'INVERSE OPERATIONS', tabCol: '#BE123C', boldFill: '#FFE45C' });

  // 2. Clear fractions first
  const frSt = ym9Steps(d.fg, 'CLEAR FRACTIONS FIRST!', [
    ['FRACTION', 'v = (u + at) / 2   →   multiply by 2: **2v = u + at**'],
    ['MOTION', 'v = u + at   (make **t** the subject)'],
    ['SUBTRACT u', 'v − u  =  at'],
    ['DIVIDE a', 't  =  **(v − u) / a ✓**'],
  ], { w: 720, stroke: YM9.sky });

  // 3. Divide BEFORE taking a square root (A = pi r^2 and E = 1/2 m v^2)
  const rtG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, rtG);
  T(rtG, 0, -152, 'DIVIDE BEFORE TAKING A SQUARE ROOT!', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Left: A = pi r^2
  E('rect', { x: -332, y: -116, width: 320, height: 220, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 3 }, rtG);
  T(rtG, -172, -80, 'CIRCLE AREA  (r > 0)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(rtG, -172, -40, 'A  =  π r²', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rtG, -172, 2, '1. Divide by π:  r² = A / π', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rtG, -172, 46, '2. Root:  r = √(A / π) ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rtG, -172, 86, '✗ NEVER  √A / π!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.bad });
  // Right: Kinetic Energy E = 1/2 m v^2
  E('rect', { x: 12, y: -116, width: 320, height: 220, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 3 }, rtG);
  T(rtG, 172, -80, 'KINETIC ENERGY', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(rtG, 172, -40, 'E  =  ½ m v²', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rtG, 172, 2, '1. × 2, ÷ m:  v² = 2E / m', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rtG, 172, 46, '2. Root:  v = √(2E / m) ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(rtG, 172, 86, 'Isolate v² first, root last!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(rtG, 0, 154, 'Same balanced operation on BOTH sides every step!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Subject appears TWICE misconception compare
  const twCmp = ym9Compare(d.fg,
    { title: 'STILL STUCK! ✗', col: YM9.bad, body: 'Make **x** subject of:\n**y = ax + bx**\nWriting **x = (y − bx)/a** FAILS!\n**x** still hides on BOTH sides!' },
    { title: 'FACTORISE FIRST! ✓', col: YM9.good, body: 'Collapse two **x**’s into ONE:\n**y = x(a + b)**\nDivide by **(a + b)**:\n**x = y / (a + b) ✓**' },
    { w: 720 });

  // 5. SHOWPIECE: Animated 4-step C-F-D Flowchart (exact guide.ts diagram!)
  const cfdG = G(d.fg);
  E('rect', { x: -358, y: -195, width: 716, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, cfdG);
  T(cfdG, 0, -152, 'SUBJECT APPEARS TWICE?   C–F–D:  COLLECT · FACTORISE · DIVIDE!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.gold });
  const boxes = [
    { x: -266, col: YM9.sky, head: '1. START', eq: 'ax + b = cx + d', sub: 'Make x subject' },
    { x: -90, col: YM9.sky, head: '2. COLLECT', eq: 'ax − cx = d − b', sub: 'All x on one side' },
    { x: 88, col: YM9.gold, head: '3. FACTORISE!', eq: 'x(a − c) = d − b', sub: 'Now ONE x!' },
    { x: 266, col: YM9.good, head: '4. DIVIDE', eq: 'x = (d−b)/(a−c)', sub: 'x isolated ✓' },
  ];
  const bGs = boxes.map(b => {
    const bg = G(cfdG);
    E('rect', { x: b.x - 76, y: -102, width: 152, height: 158, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: b.col, 'stroke-width': 3 }, bg);
    T(bg, b.x, -70, b.head, { size: 17, weight: 800, anchor: 'middle', fill: b.col });
    T(bg, b.x, -16, b.eq, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(bg, b.x, 32, b.sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return bg;
  });
  const ca1 = arrow(cfdG, -188, -22, -168, -22, { color: YM9.gold, width: 3.5, head: 10 });
  const ca2 = arrow(cfdG, -12, -22, 10, -22, { color: YM9.gold, width: 3.5, head: 10 });
  const ca3 = arrow(cfdG, 166, -22, 188, -22, { color: YM9.good, width: 3.5, head: 10 });
  // Bottom concrete guide example bar
  E('rect', { x: -332, y: 82, width: 664, height: 84, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2 }, cfdG);
  T(cfdG, 0, 114, 'Guide Example:  Make x the subject of  y = 3x + kx − 5', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cfdG, 0, 146, 'y + 5 = 3x + kx  →  y + 5 = x(3 + k)  →  x = (y + 5) / (3 + k)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky, font: FB });

  // 6. Worked example: y = 4t + mt - 7 for t + number check
  const wtSt = ym9Steps(d.fg, 'MAKE  t  THE SUBJECT OF  y = 4t + mt − 7', [
    ['1. COLLECT', 'Add 7:  **y + 7  =  4t + mt**'],
    ['2. FACTORISE', 'Pull out t:  **y + 7  =  t(4 + m)**'],
    ['3. DIVIDE', 'Divide by (4+m):  **t = (y + 7) / (4 + m) ✓**'],
    ['4. TEST', 't=2, m=3 → y=7;  (7+7)/(4+3) = **14/7 = 2 ✓**'],
  ], { w: 720, stroke: YM9.good });

  /* shots */
  d.shot(0, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('fracs') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('roots') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('twice') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('cfd') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('workt') - 0.05, { set: 'room', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'smug' } } });

  d.pop(cInv, at('inverse') + 0.06, end('inverse') + 0.15, 765, 385);
  d.pop(frSt, at('fracs') + 0.06, end('fracs') + 0.15, 765, 390);
  d.pop(rtG, at('roots') + 0.06, end('roots') + 0.15, 765, 390);
  d.pop(twCmp, at('twice') + 0.06, end('twice') + 0.15, 765, 390);
  d.pop(cfdG, at('cfd') + 0.06, end('cfd') + 0.15, 765, 390);
  d.pop(wtSt, at('workt') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    frSt.step(1 + 3 * P(t, at('fracs') + 0.2, Math.max(1.5, end('fracs') - at('fracs') - 0.5), linear));
    bGs.forEach((bg, i) => op(bg, P(t, mid('cfd', 0.10 + i * 0.18), 0.28, linear)));
    ca1.set(P(t, mid('cfd', 0.26), 0.25, easeOut));
    ca2.set(P(t, mid('cfd', 0.44), 0.25, easeOut));
    ca3.set(P(t, mid('cfd', 0.62), 0.25, easeOut));
    wtSt.step(1 + 3 * P(t, at('workt') + 0.2, Math.max(1.8, end('workt') - at('workt') - 0.6), linear));
  };
});
