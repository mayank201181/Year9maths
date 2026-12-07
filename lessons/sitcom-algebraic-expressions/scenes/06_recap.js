/* Scene 6: Save yourself some marks.
   3 memory hooks (FOIL, Bracket Before You Bake!, C-F-D) +
   6 Year 9 algebra exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Intro banner
  const cIntro = ym9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** memory hooks to lock every method in\n•  **6** classic Year 9 algebra exam traps to dodge',
    { w: 690, size: 28, stroke: YM9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks trio card
  const hooksG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -150, 'THREE MEMORY HOOKS FROM ROOM M5', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  const hkRows = [
    { y: -88, col: YM9.sky, tag: 'FOIL / 2×2 GRID', txt: 'First · Outer · Inner · Last (4 products!)' },
    { y: 12, col: YM9.rose, tag: 'BRACKET BEFORE YOU BAKE!', txt: 'Wrap negative substitutions in () first!' },
    { y: 112, col: YM9.good, tag: 'C – F – D', txt: 'Collect · Factorise · Divide (subject twice!)' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -322, y: h.y - 36, width: 644, height: 78, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 3 }, g);
    T(g, 0, h.y - 6, h.tag, { size: 23, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 26, h.txt, { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'quad', mood: 'shock',
      text: '**TRAP 1 · SQUARED BRACKETS & NEGATIVES**\n✗  (x + 5)² = x² + 25   (missing middle term!)\n✓  (x + 5)² = **x² + 10x + 25**\n✓  Negative × negative = positive: **(−3)(−4) = +12**' },
    { id: 't2', who: 'zoe', mood: 'annoyed',
      text: '**TRAP 2 · SUBTRACTING AN EXPANSION**\n✗  (x² + 6x + 8) − (x² − 2x) = 4x + 8\n✓  Keep protective brackets & flip EVERY sign:\n    x² + 6x + 8 − x² + 2x  =  **8x + 8**' },
    { id: 't3', who: 'trig', mood: 'annoyed',
      text: '**TRAP 3 · BORDERS (+2w) & TRIANGLES (½)**\n✗  Uniform frame width w: L + w   (only one end!)\n✓  Add w to BOTH ends: **L + 2w** and **H + 2w**\n✓  Triangle area ALWAYS keeps the **½**!' },
    { id: 't4', who: 'slope', mood: 'deadpan',
      text: '**TRAP 4 · NEGATIVE INDICES & BIDMAS**\n✗  −3² = +9  or  2x² at x = 3 gives 36\n✓  **−3² = −9**, whereas **(−3)² = +9**\n✓  Indices first: **2(3)² = 2 × 9 = 18**' },
    { id: 't5', who: 'quad', mood: 'smug',
      text: '**TRAP 5 · PARTIAL FACTORISATION**\n✗  6x² + 12x  =  3(2x² + 4x)  or  x(6x + 12)\n✓  Take out HIGHEST number AND letter HCF:\n    6x² + 12x  =  **6x(x + 2)**  (completely!)' },
    { id: 't6', who: 'mr_goh', mood: 'happy',
      text: '**TRAP 6 · ROOT ORDER & SUBJECT TWICE**\n✗  A = πr² → r = √A / π   (rooted too early!)\n✓  Divide first, root last: **r = √(A / π)**\n✓  Never leave the subject on BOTH sides — use **C–F–D**!' },
  ];

  const tCards = traps.map((trp, idx) =>
    ym9Card(d.fg, trp.text, { w: 710, size: 25, stroke: YM9.bad, tab: `TRAP ${idx + 1} OF 6`, tabCol: '#DC2626', boldFill: '#56D69B' })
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
