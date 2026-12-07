/* Scene 6: Save yourself some marks.
   3 memory hooks (ARC + TWO ARMS, High Volume Slanted Surface, Power on Unit = Power on Factor) +
   6 classic Year 9 surface-area, volume, and accuracy exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  const cIntro = ym9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** memory hooks to lock every formula in\n•  **6** classic Year 9 measurement & accuracy traps to dodge',
    { w: 690, size: 28, stroke: YM9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks trio card
  const hooksG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -150, 'THREE MEMORY HOOKS FROM ROOM M5', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  const hkRows = [
    { y: -88, col: YM9.sky, tag: 'ARC + TWO ARMS  (l + 2r)', txt: 'Sector perimeter = curved arc PLUS both straight radii!' },
    { y: 12, col: YM9.good, tag: 'HIGH VOLUME, SLANTED SURFACE', txt: 'Cone Volume uses h (⅓πr²h)  ·  Curved SA uses slant l (πrl)!' },
    { y: 112, col: YM9.rose, tag: 'POWER ON UNIT = POWER ON FACTOR', txt: 'cm² scales by 100² (10,000)  ·  cm³ scales by 100³ (1,000,000)!' },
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
      text: '**TRAP 1 · SECTOR PERIMETER, DIAMETER & π**\n✗  Stopping at arc length, using d in πr², or 6π + 12 = 18π\n✓  Perimeter = **arc + 2r**  ·  Always halve **d → r = d ÷ 2**\n✓  Keep **6π + 12** separate — never merge unlike terms!' },
    { id: 't2', who: 'trig', mood: 'annoyed',
      text: '**TRAP 2 · TRIANGLES & OPEN-TOPPED CYLINDERS**\n✗  Dropping ½ in ½bh, or adding 2 lids to an open tank\n✓  Triangle cross-section = **½ × base × perpendicular height**\n✓  Open-topped cylinder SA = **πr² + 2πrh** (ONE base!)' },
    { id: 't3', who: 'quad', mood: 'annoyed',
      text: '**TRAP 3 · CONE HEIGHTS, 1/3 & SOLID BASE**\n✗  Putting slant l into Volume, dropping 1/3, or omitting πr²\n✓  Volume = **(1/3)πr²h** (perpendicular **h**!)\n✓  Solid cone Total SA = **πr² + πrl** (slant **l** + base!)' },
    { id: 't4', who: 'zoe', mood: 'shock',
      text: '**TRAP 4 · SQUARED / CUBED UNITS & MIXED UNITS**\n✗  Converting m² by ×100 (or m³ by ×100), or mixing m & cm\n✓  **1 m² = 10,000 cm²** (100²)  ·  **1 m³ = 1,000,000 cm³** (100³)\n✓  Convert all lengths into the **SAME unit** first!' },
    { id: 't5', who: 'slope', mood: 'deadpan',
      text: '**TRAP 5 · UPPER BOUND INEQUALITY & .49**\n✗  Writing ≤ 12.49 or ≤ 12.5 on an error interval\n✓  Always write **LB ≤ x < UB** (inclusive **≤**, strict **<**!)\n✓  Strict **< 12.5** includes 12.4999… while excluding 12.5!' },
    { id: 't6', who: 'mr_goh', mood: 'happy',
      text: '**TRAP 6 · TRUNCATION & EARLY ROUNDING**\n✗  Treating truncated 6.3 s like rounded 6.3 s (6.25 ✗)\n✓  Truncated 6.3 s to 1 d.p. = **6.3 ≤ t < 6.4**\n✓  Keep full calculator precision until the very **FINAL** line!' },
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
