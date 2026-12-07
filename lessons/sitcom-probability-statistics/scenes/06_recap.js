/* Scene 6: Save yourself some marks.
   3 memory hooks (Mean = Middle / Cumulative = Ceiling, Middle First / Subtract the Rest, M.I.C. Check) +
   6 Year 9 probability-and-statistics exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // Intro banner
  const cIntro = ym9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** memory hooks to lock every stats rule in\n•  **6** classic Year 9 probability & data exam traps to dodge',
    { w: 690, size: 28, stroke: YM9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks trio card
  const hooksG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -150, 'THREE MEMORY HOOKS FROM ROOM M5', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  const hkRows = [
    { y: -88, col: YM9.sky, tag: 'MEAN = MIDDLE,   CUMULATIVE = CEILING', txt: 'Midpoints for grouped mean · Upper boundaries for CF curves!' },
    { y: 12, col: YM9.good, tag: 'MIDDLE FIRST,   SUBTRACT THE REST', txt: 'Drop A ∩ B overlap into the Venn centre before filling edges!' },
    { y: 112, col: YM9.rose, tag: 'M.I.C. CHECK  (MEDIAN · IQR · CONTEXT)', txt: 'Compare BOTH average (Median) AND spread (IQR) in context!' },
  ];
  const hkGs = hkRows.map(h => {
    const g = G(hooksG);
    E('rect', { x: -322, y: h.y - 36, width: 644, height: 78, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: h.col, 'stroke-width': 3 }, g);
    T(g, 0, h.y - 6, h.tag, { size: 21, weight: 800, anchor: 'middle', fill: h.col });
    T(g, 0, h.y + 26, h.txt, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // 6 Exam Traps
  const traps = [
    { id: 't1', who: 'slope', mood: 'shock',
      text: '**TRAP 1 · PROBABILITY FORMAT & EXPECTED COUNT**\n✗  Writing probability as a ratio (3 : 10) or > 1\n✓  Keep probabilities in **[0, 1]** (fraction, decimal, %)\n✓  Expected count **n × p** is a **count** (60), not a fraction!' },
    { id: 't2', who: 'quad', mood: 'annoyed',
      text: '**TRAP 2 · VENN OVERLAPS & CONDITIONAL DENOMINATOR**\n✗  Putting full Set A into “only A” without subtracting overlap\n✓  Fill **A ∩ B** first, then subtract to avoid double-counting\n✓  On “**given that**” two-way tables, divide by the **row/col total**!' },
    { id: 't3', who: 'mr_goh', mood: 'annoyed',
      text: '**TRAP 3 · GROUPED MEAN DIVISOR & MODAL CLASS**\n✗  Dividing ∑fx by number of rows (giving impossible 230!)\n✓  Always divide **∑fx** by **TOTAL FREQUENCY ∑f**\n✓  Modal class is the **interval (20 ≤ t < 30)**, NOT count 16!' },
    { id: 't4', who: 'trig', mood: 'deadpan',
      text: '**TRAP 4 · STEM-AND-LEAF KEY & SCATTER MYTHS**\n✗  Omitting the Key or leaving leaves unordered on stem-and-leaf\n✓  Order leaves neatly and ALWAYS write a **Key (2 | 4 = 24)**\n✓  Never force line of best fit through **(0, 0)**; **correlation ≠ causation**!' },
    { id: 't5', who: 'zoe', mood: 'shock',
      text: '**TRAP 5 · CF MIDPOINTS & “MORE THAN k”**\n✗  Plotting cumulative frequency at class midpoints\n✓  Always plot CF at **UPPER class boundaries** (Ceilings!)\n✓  For “**more than k**”, read CF then subtract: **N − CF**!' },
    { id: 't6', who: 'mr_goh', mood: 'happy',
      text: '**TRAP 6 · WHISKER LENGTH & BOX-PLOT COMPARISONS**\n✗  Thinking a longer whisker holds more data than a short one\n✓  Every quarter of a box plot holds exactly **25%** of data!\n✓  Use **M.I.C. Check**: compare **Median**, **IQR**, and **Context**!' },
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
