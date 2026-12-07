/* Scene 6: Save yourself some marks.
   3 memory hooks (Hypotenuse Huge -> Add, SOH CAH TOA, High -> Multiply / Low -> Divide) +
   6 Year 9 Pythagoras & trigonometry exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Intro banner
  const cIntro = ym9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** memory hooks to lock every right-triangle rule in\n•  **6** classic Year 9 Pythagoras & trig exam traps to dodge',
    { w: 690, size: 28, stroke: YM9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks trio card
  const hooksG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -150, 'THREE MEMORY HOOKS FROM ROOM M5', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  const hkRows = [
    { y: -88, col: YM9.sky, tag: 'HYPOTENUSE IS HUGE → ADD · SHORTER → SUBTRACT', txt: 'c = √(a² + b²) for longest side   ·   a = √(c² − b²) for shorter leg' },
    { y: 12, col: YM9.good, tag: 'SOH · CAH · TOA', txt: 'sin θ = O ÷ H   ·   cos θ = A ÷ H   ·   tan θ = O ÷ A' },
    { y: 112, col: YM9.rose, tag: 'HIGH → MULTIPLY · LOW → DIVIDE (SWAP & GO!)', txt: 'x on top: multiply   ·   x on bottom: swap x with trig & divide!' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -328, y: h.y - 36, width: 656, height: 78, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 3 }, g);
    T(g, 0, h.y - 6, h.tag, { size: 20, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 26, h.txt, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'slope', mood: 'shock',
      text: '**TRAP 1 · CALCULATOR STUCK IN RAD MODE**\n✗  Leaving calculator in **RAD** or **GRAD** wrecks every answer!\n✓  Check **D** or **DEG** at the top of the screen FIRST\n✓  Close the angle bracket cleanly: **14 × sin(32)**' },
    { id: 't2', who: 'trig', mood: 'annoyed',
      text: '**TRAP 2 · CALLING THE BOTTOM SIDE “ADJACENT”**\n✗  Guessing O, A, H by “bottom” or “slanted” on tilted shapes\n✓  1. **H** opposite **90°** · 2. **O** across from **θ** · 3. **A** last\n✓  Spin your page if a roof-gable triangle looks awkward!' },
    { id: 't3', who: 'quad', mood: 'annoyed',
      text: '**TRAP 3 · FORGETTING √ OR ADDING ON A LEG**\n✗  Stopping at **c² = 169** without rooting, or **√(3² + 4²) = 7**\n✓  Square FIRST, add/subtract SECOND, **square-root LAST** (**c = 13**)\n✓  Shorter leg ALWAYS subtracts: **a = √(c² − b²)**!' },
    { id: 't4', who: 'zoe', mood: 'shock',
      text: '**TRAP 4 · FORGETTING TO HALVE BASES & DIAGONALS**\n✗  Using full base 12 cm inside √(10² − 12²) on an isosceles\n✓  **Halve the base first** (12 ÷ 2 = 6 cm) before squaring!\n✓  Always **halve BOTH diagonals** of a rhombus at 90°!' },
    { id: 't5', who: 'slope', mood: 'deadpan',
      text: '**TRAP 5 · MULTIPLYING LOW x & EARLY ROUNDING**\n✗  Solving sin 35° = 9/x as 9 × sin 35° = 5.2 (shorter than 9!)\n✓  Unknown on **BOTTOM** → swap & divide: **9 ÷ sin(35°) = 15.7**\n✓  Keep **ANS** precision in multi-step triangles; round LAST!' },
    { id: 't6', who: 'mr_goh', mood: 'happy',
      text: '**TRAP 6 · INVERSE TRIG NOTATION SLIPS**\n✗  Treating **sin⁻¹(0.5)** as **1 ÷ sin(0.5)**, or writing **sin θ = 39.5°**\n✓  **sin⁻¹** = **inverse sine** (SHIFT + sin): **sin⁻¹(0.5) = 30°**\n✓  After undoing sine, write **θ = 39.5°** cleanly!' },
  ];

  const tCards = traps.map((trp, idx) =>
    ym9Card(d.fg, trp.text, { w: 710, size: 23, stroke: YM9.bad, tab: `TRAP ${idx + 1} OF 6`, tabCol: '#DC2626', boldFill: '#56D69B' })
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
