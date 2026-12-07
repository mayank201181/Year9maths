/* Scene 6: Save yourself some marks.
   3 memory hooks (F/Z/C privately -> full names, Exit via Exterior, N-C-3) +
   6 classic Year 9 angle-and-bearing exam traps straight from guide.ts. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  const cIntro = ym9Card(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n•  **3** memory hooks to lock every geometry law in\n•  **6** classic Year 9 angle-and-bearing traps to dodge',
    { w: 690, size: 28, stroke: YM9.gold, tab: 'EXAM RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3 Memory Hooks trio card
  const hooksG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -150, 'THREE MEMORY HOOKS FROM ROOM M5', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  const hkRows = [
    { y: -88, col: YM9.sky, tag: 'F / Z / C  IN YOUR HEAD ONLY!', txt: 'Write: Corresponding (=), Alternate (=), Co-interior (180°)' },
    { y: 12, col: YM9.good, tag: 'EXIT VIA EXTERIOR  (360° ÷ Ext = n)', txt: 'Convert regular polygons to the exterior angle FIRST!' },
    { y: 112, col: YM9.rose, tag: 'N – C – 3   FOR EVERY BEARING', txt: 'From North (000°)  ·  Clockwise  ·  Always 3 digits!' },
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
      text: '**TRAP 1 · LETTER NICKNAMES & ARROWS**\n✗  Writing “Z-angle”, “F-angle”, or “C-angle” → **0 marks!**\n✓  Write **Alternate**, **Corresponding**, or **Co-interior**\n✓  Check matching **parallel arrows** or explicit wording first!' },
    { id: 't2', who: 'trig', mood: 'annoyed',
      text: '**TRAP 2 · CO-INTERIOR ANGLES & REASONS**\n✗  Saying co-interior angles are equal (only true at 90° + 90°!)\n✓  Co-interior (allied) angles **SUM TO 180°**\n✓  Write **BOTH** the value **AND** exact reason every step!' },
    { id: 't3', who: 'quad', mood: 'annoyed',
      text: '**TRAP 3 · POLYGON FORMULAS & REFLEX ANGLES**\n✗  Using n × 180°, calling 360° − I exterior, or 360° ÷ Interior\n✓  Interior sum = **(n − 2) × 180°**  ·  **Int + Ext = 180°**\n✓  Regular sides: divide **360°** by the **EXTERIOR** angle!' },
    { id: 't4', who: 'zoe', mood: 'shock',
      text: '**TRAP 4 · LEADING ZEROS & CLOCKWISE TURN**\n✗  Writing 65° instead of 065°, or turning anticlockwise\n✓  Always write **3 digits**: **065°**, **045°**, **008°**\n✓  Anticlockwise 50° from North = **360° − 50° = 310°**!' },
    { id: 't5', who: 'slope', mood: 'deadpan',
      text: '**TRAP 5 · SWAPPING THE “FROM” POINT**\n✗  Mixing up “bearing of A from B” with “B from A”\n✓  Circle the word **FROM** in every bearing question!\n✓  Draw your North arrow at the **FROM** letter first!' },
    { id: 't6', who: 'mr_goh', mood: 'happy',
      text: '**TRAP 6 · BACK BEARINGS PAST 359°**\n✗  Always adding 180° (240° + 180° = 420° ✗)\n✓  Forward **< 180°** → **add 180°**  ·  **≥ 180°** → **subtract 180°**\n✓  240° − 180° = **060°** (pad leading zero under 100°!)' },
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
