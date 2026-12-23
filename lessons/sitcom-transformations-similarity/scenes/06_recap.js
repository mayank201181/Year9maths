/* Scene 6: Save yourself some marks.
   3 memory hooks (R-L / T-V / R-A-D-C / E-S-C, Across corridor / Up-Down stairs, Congruent = Clones / Similar = Scaled) +
   6 classic Year 9 transformation, congruence, and similarity exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  const cIntro = ym9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** memory hooks to lock every geometry rule in\n•  **6** classic Year 9 transformation & similarity traps to dodge',
    { w: 690, size: 28, stroke: YM9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks trio card
  const hooksG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -150, 'THREE MEMORY HOOKS FROM ROOM M5', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  const hkRows = [
    { y: -88, col: YM9.sky, tag: 'R–L  ·  T–V  ·  R–A–D–C  ·  E–S–C', txt: 'Reflect + Line · Translate + Vector · Rotate + A/D/C · Enlarge + SF/C' },
    { y: 12, col: YM9.good, tag: 'CORRIDOR (TOP)  ·  STAIRS (BOTTOM)', txt: 'Column vector (dx, dy): top = right(+)/left(−), bottom = up(+)/down(−)' },
    { y: 112, col: YM9.rose, tag: 'CONGRUENT = CLONES  ·  SIMILAR = SCALED', txt: 'Clones = identical sides & angles; Scaled = equal angles, proportional sides' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -326, y: h.y - 36, width: 652, height: 78, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 3 }, g);
    T(g, 0, h.y - 6, h.tag, { size: 21, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 26, h.txt, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'slope', mood: 'shock',
      text: '**TRAP 1 · SINGLE TRANSFORMATION & VECTORS**\n✗  Naming TWO moves (“rotate then translate”) → **0 marks!**\n✗  Writing “move 4 right and 2 down” without vector notation\n✓  Write **Translation by column vector: 4 above −2**!' },
    { id: 't2', who: 'trig', mood: 'annoyed',
      text: '**TRAP 2 · SIDEWAYS x = 3 & DIAGONAL y = x**\n✗  Drawing x = 3 horizontally, or keeping y fixed in y = x\n✓  **x = 3** is **VERTICAL** through (3, 0); **y = 3** is horizontal\n✓  Diagonal **y = x** SWAPS coordinates: **(x, y) → (y, x)**!' },
    { id: 't3', who: 'quad', mood: 'annoyed',
      text: '**TRAP 3 · ROTATION DETAILS & TRANSLATION GAPS**\n✗  Forgetting **direction** or **centre** on a 90° rotation\n✗  Counting empty squares between nearest edges of two shapes\n✓  Track **ONE matching vertex**: **Image − Object**!' },
    { id: 't4', who: 'zoe', mood: 'shock',
      text: '**TRAP 4 · ENLARGEMENT CENTRE & MAPPING ORDER**\n✗  Adding scaled vector onto vertex P instead of **centre C**\n✗  Writing **k = 2** when the image actually shrank to half size\n✓  Always add to **C**, and check **k = Image ÷ Object = ½**!' },
    { id: 't5', who: 'slope', mood: 'deadpan',
      text: '**TRAP 5 · FAKE CONGRUENCE: AAA & ASS**\n✗  Claiming **AAA** proves congruence (similarity ONLY!)\n✗  Calling a non-included angle **SAS** (that’s invalid **ASS**!)\n✓  Valid tests: **SSS, SAS (included ∠), ASA/AAS, RHS**!' },
    { id: 't6', who: 'mr_goh', mood: 'happy',
      text: '**TRAP 6 · NESTED TRIANGLES & FLIPPED SHAPES**\n✗  Dividing by only the lower split segment in nested triangles\n✓  Add segments to get the **FULL** outer side (**4 + 2 = 6 cm**)\n✓  Check if similar shapes were rotated or flipped first!' },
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
