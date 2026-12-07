/* Scene 6: Save yourself some marks.
   3 memory hooks (HOY-VUX, Rise before you Run, Extra ink = extra ink) +
   6 Year 9 linear-graph exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Intro banner
  const cIntro = ym9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** memory hooks to lock every graph rule in\n•  **6** classic Year 9 linear-graph exam traps to dodge',
    { w: 690, size: 28, stroke: YM9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks trio card
  const hooksG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -150, 'THREE MEMORY HOOKS FROM ROOM M5', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  const hkRows = [
    { y: -88, col: YM9.sky, tag: 'HOY – VUX', txt: 'Horizontal: 0, y = k   ·   Vertical: Undefined, x = k' },
    { y: 12, col: YM9.good, tag: 'RISE BEFORE YOU RUN (Y TO THE SKY!)', txt: 'm = (y₂ − y₁) / (x₂ − x₁) — vertical rise ALWAYS on top!' },
    { y: 112, col: YM9.rose, tag: 'EXTRA INK IN SIGN = EXTRA INK ON LINE', txt: '≤ or ≥ → SOLID (───)   ·   < or > → DASHED (- - -)' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -322, y: h.y - 36, width: 644, height: 78, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 3 }, g);
    T(g, 0, h.y - 6, h.tag, { size: 22, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 26, h.txt, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'slope', mood: 'shock',
      text: '**TRAP 1 · GRADIENT ORDER & MINUS SIGNS**\n✗  Mixing up (y₂ − y₁)/(x₁ − x₂) flips the sign!\n✓  Keep points in the **SAME order** top and bottom\n✓  In **y = 7 − 2x**, keep the minus: **m = −2**, NOT +2!' },
    { id: 't2', who: 'quad', mood: 'annoyed',
      text: '**TRAP 2 · ISOLATE y & CHECK AXIS SCALES**\n✗  Reading m = 6 from 3y = 6x + 9 (forgot to divide!)\n✓  Isolate single y first: **y = 2x + 3 → m = 2**\n✓  Read **axis scales**, NEVER raw grid squares!' },
    { id: 't3', who: 'trig', mood: 'annoyed',
      text: '**TRAP 3 · DECIMAL TIME & CONTEXT UNITS**\n✗  Writing 1 h 30 min as 1.3 h, or “gradient is 4”\n✓  **1 h 30 min = 1.5 h**  (30 ÷ 60 = 0.5)\n✓  State number AND units: **“increases by £4 per hour”**!' },
    { id: 't4', who: 'zoe', mood: 'shock',
      text: '**TRAP 4 · HORIZONTAL vs VERTICAL LINES**\n✗  Calling x = 4 horizontal because x-axis is flat\n✓  Remember **VUX**: **x = 4** is **VERTICAL** (undefined m)\n✓  Remember **HOY**: **y = 4** is **HORIZONTAL** (**m = 0**)' },
    { id: 't5', who: 'slope', mood: 'deadpan',
      text: '**TRAP 5 · SOLID vs DASHED & INTEGER EDGES**\n✗  Drawing a solid line for < or >, or counting dashed dots\n✓  Strict **<, >** ALWAYS takes a **DASHED** line (- - -)\n✓  Points on a **dashed** boundary are **NOT** inside R!' },
    { id: 't6', who: 'mr_goh', mood: 'happy',
      text: '**TRAP 6 · NEGATIVE y & SHADING DIRECTION**\n✗  Guessing below on 2x − y ≤ 4 without testing (0, 0)\n✓  Test **(0, 0)**: 0 ≤ 4 ✓ (ABOVE!), or flip sign **y ≥ 2x − 4**\n✓  Check whether to shade wanted OR leave **R unshaded**!' },
  ];

  const tCards = traps.map((trp, idx) =>
    ym9Card(d.fg, trp.text, { w: 710, size: 24, stroke: YM9.bad, tab: `TRAP ${idx + 1} OF 6`, tabCol: '#DC2626', boldFill: '#56D69B' })
  );

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });
  traps.forEach(trp => {
    const isHuman = trp.who === 'zoe' || trp.who === 'mr_goh';
    d.shot(at(trp.id) - 0.05, { set: 'stage', cast: { [trp.who]: { x: 205, y: isHuman ? 480 : 455, s: isHuman ? 0.94 : 0.96, mood: trp.mood } } });
  });

  d.pop(cIntro, at('intro') + 0.06, end('intro') + 0.15, 765, 385);
  d.pop(hooksG, at('hooks') + 0.06, end('hooks') + 0.15, 765, 390);
  traps.forEach((trp, idx) => {
    d.pop(tCards[idx], at(trp.id) + 0.06, idx === traps.length - 1 ? Infinity : end(trp.id) + 0.15, 765, 390);
  });

  return t => {
    d.upd(t);
    hkGs.forEach((g, i) => op(g, P(t, mid('hooks', 0.10 + i * 0.28), 0.28, linear)));
  };
});
