/* Scene 4: Area, volume & capacity units.
   SHOWPIECE 1: 3-column animated 1D -> 2D -> 3D scaling ladder (1 m = 100 cm, 1 m^2 = 10,000 cm^2,
   1 m^3 = 1,000,000 cm^3) -> Power on Unit = Power on Factor metric table -> Direction & convert-first
   ym9Compare -> Dual area conversions (3.4 m^2, 45,000 mm^2) -> Capacity Bridge banner ->
   SHOWPIECE 2: Animated glass aquarium (60 x 30 x 40 cm) filling to 72 litres ->
   0.045 m^3 = 45,000 cm^3 & pool planning. */
scene('units', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: 1D / 2D / 3D scaling columns
  const discG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'WHY 1 m² = 10,000 cm²  AND  1 m³ = 1,000,000 cm³', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const c1 = G(discG), c2 = G(discG), c3 = G(discG);
  // Column 1: 1D Length
  E('rect', { x: -332, y: -120, width: 206, height: 284, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.6 }, c1);
  T(c1, -229, -86, '1D LENGTH (× k)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('line', { x1: -298, y1: -6, x2: -160, y2: -6, stroke: YM9.sky, 'stroke-width': 6, 'stroke-linecap': 'round' }, c1);
  E('circle', { cx: -298, cy: -6, r: 5, fill: '#FFFFFF' }, c1);
  E('circle', { cx: -160, cy: -6, r: 5, fill: '#FFFFFF' }, c1);
  T(c1, -229, -24, '1 m', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(c1, -229, 26, '= 100 cm', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(c1, -229, 114, '× 100¹', { size: 28, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Column 2: 2D Area
  E('rect', { x: -103, y: -120, width: 206, height: 284, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.good, 'stroke-width': 2.6 }, c2);
  T(c2, 0, -86, '2D AREA (× k²)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: -46, y: -50, width: 92, height: 92, fill: 'rgba(86,214,155,0.22)', stroke: YM9.good, 'stroke-width': 2.6 }, c2);
  for (let i = 1; i < 4; i++) {
    E('line', { x1: -46 + i * 23, y1: -50, x2: -46 + i * 23, y2: 42, stroke: YM9.good, 'stroke-width': 1.2, opacity: 0.55 }, c2);
    E('line', { x1: -46, y1: -50 + i * 23, x2: 46, y2: -50 + i * 23, stroke: YM9.good, 'stroke-width': 1.2, opacity: 0.55 }, c2);
  }
  T(c2, 0, -58, '100 cm × 100 cm', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(c2, 0, 82, '10,000 cm²', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(c2, 0, 124, '× 100²', { size: 28, weight: 800, anchor: 'middle', fill: YM9.good });
  // Column 3: 3D Volume
  E('rect', { x: 126, y: -120, width: 206, height: 284, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.rose, 'stroke-width': 2.6 }, c3);
  T(c3, 229, -86, '3D VOLUME (× k³)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.rose });
  // Isometric-ish cube
  E('rect', { x: 180, y: -32, width: 70, height: 70, fill: 'rgba(240,106,138,0.24)', stroke: YM9.rose, 'stroke-width': 2.4 }, c3);
  E('polygon', { points: '180,-32 206,-54 276,-54 250,-32', fill: 'rgba(240,106,138,0.14)', stroke: YM9.rose, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, c3);
  E('polygon', { points: '250,-32 276,-54 276,16 250,38', fill: 'rgba(240,106,138,0.32)', stroke: YM9.rose, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, c3);
  T(c3, 215, 10, '1 m³', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(c3, 229, 82, '1,000,000 cm³', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(c3, 229, 124, '× 100³', { size: 28, weight: 800, anchor: 'middle', fill: YM9.rose });

  // 2. Metric conversion table + hook
  const tblG = G(d.fg);
  E('rect', { x: -358, y: -195, width: 716, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -152, 'HOOK:  POWER ON THE UNIT = POWER ON THE FACTOR', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Table header
  E('rect', { x: -332, y: -116, width: 664, height: 46, rx: 10, fill: 'rgba(56,189,248,0.22)', stroke: YM9.sky, 'stroke-width': 2 }, tblG);
  T(tblG, -250, -86, 'UNITS', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(tblG, -104, -86, '1D (k)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(tblG, 58, -86, '2D AREA (k²)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
  T(tblG, 232, -86, '3D VOL (k³)', { size: 18, weight: 800, anchor: 'middle', fill: YM9.rose });
  const mRows = [
    ['cm ↔ mm', '10', '10² = 100', '10³ = 1,000'],
    ['m ↔ cm', '100', '100² = 10,000', '100³ = 1,000,000'],
    ['km ↔ m', '1,000', '1,000² = 1,000,000', '1,000³ = 10⁹'],
  ];
  mRows.forEach((row, idx) => {
    const y = -36 + idx * 66;
    E('rect', { x: -332, y: y - 26, width: 664, height: 54, rx: 10, fill: idx % 2 ? 'rgba(30,41,59,0.75)' : 'rgba(30,41,59,0.95)', stroke: '#334155', 'stroke-width': 1.5 }, tblG);
    T(tblG, -250, y + 8, row[0], { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(tblG, -104, y + 8, row[1], { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tblG, 58, y + 8, row[2], { size: 18, weight: 800, anchor: 'middle', fill: YM9.good });
    T(tblG, 232, y + 8, row[3], { size: 18, weight: 800, anchor: 'middle', fill: YM9.rose });
  });
  T(tblG, 0, 156, 'Rebuild any factor in 2 seconds: square k for area, cube k for volume!', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Direction & Convert-first compare
  const dirCmp = ym9Compare(d.fg,
    { title: 'MULTIPLY OR DIVIDE?', col: YM9.sky,
      body: '•  **Bigger unit → Smaller unit**\n   (m² → cm²):  **MULTIPLY**\n   (gets a bigger number!)\n•  **Smaller unit → Bigger unit**\n   (cm³ → m³):  **DIVIDE**' },
    { title: 'MIXED-UNIT SHORTCUT', col: YM9.good,
      body: '•  Convert EVERY length to\n   the target unit **BEFORE**\n   multiplying!\n•  **2 m × 50 cm**\n   → **200 cm × 50 cm** ✓' },
    { w: 720 });

  // 4. Dual worked area conversions
  const ex1St = ym9Steps(d.fg, 'AREA CONVERSIONS BOTH WAYS', [
    ['(a) FACTOR', '1 m = 100 cm  ⇒  1 m² = 100² = **10,000 cm²**'],
    ['(a) MULTIPLY', '3.4 × 10,000  =  **34,000 cm²**  ✓'],
    ['(b) FACTOR', '1 cm = 10 mm  ⇒  1 cm² = 10² = **100 mm²**'],
    ['(b) DIVIDE', '45,000 ÷ 100  =  **450 cm²**  ✓'],
  ], { w: 720, stroke: YM9.gold });

  // 5. Capacity bridge
  const capG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, capG);
  T(capG, 0, -142, 'THE CAPACITY BRIDGE:  VOLUME ↔ LIQUIDS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const capCards = [
    { x: -222, title: '1 cm × 1 cm × 1 cm', big: '1 ml = 1 cm³', sub: 'Tiny 1 cm cube', col: YM9.sky },
    { x: 0, title: '1,000 ml bottle', big: '1 L = 1,000 cm³', sub: 'Divide cm³ by 1,000', col: YM9.good },
    { x: 222, title: '1,000,000 ÷ 1,000', big: '1 m³ = 1,000 L', sub: 'Huge water tank!', col: YM9.gold },
  ];
  capCards.forEach(cc => {
    E('rect', { x: cc.x - 102, y: -96, width: 204, height: 224, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: cc.col, 'stroke-width': 3 }, capG);
    T(capG, cc.x, -56, cc.title, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(capG, cc.x, 20, cc.big, { size: 22, weight: 800, anchor: 'middle', fill: cc.col });
    T(capG, cc.x, 86, cc.sub, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });
  T(capG, 0, 160, 'Memorise 1 litre = 1,000 cm³ — unlocks every tank & aquarium problem!', { size: 17.5, weight: 800, anchor: 'middle', fill: YM9.good });

  // 6. SHOWPIECE 2: Animated glass aquarium filling to 72 litres
  const aqG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, aqG);
  T(aqG, 0, -158, 'AQUARIUM CAPACITY:  60 cm × 30 cm × 40 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Glass tank on left: front face x=-295..-115 (w=180), y=-62..96 (h=158), depth offset (+36,-24)
  const aqClipId = 'aqClipEp9';
  const aqCp = E('clipPath', { id: aqClipId }, defs());
  E('rect', { x: -295, y: -62, width: 180, height: 158 }, aqCp);
  const aqWater = E('rect', { x: -295, y: 96, width: 180, height: 0, fill: 'rgba(56,189,248,0.46)', 'clip-path': `url(#${aqClipId})` }, aqG);
  // 3D tank glass lines
  E('polygon', { points: '-295,-62 -259,-86 -79,-86 -115,-62', fill: 'rgba(148,163,184,0.12)', stroke: '#CBD5E1', 'stroke-width': 2.2 }, aqG);
  E('polygon', { points: '-115,-62 -79,-86 -79,72 -115,96', fill: 'rgba(56,189,248,0.16)', stroke: '#CBD5E1', 'stroke-width': 2.2 }, aqG);
  E('rect', { x: -295, y: -62, width: 180, height: 158, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, aqG);
  T(aqG, -205, 126, '60 cm', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(aqG, -304, 22, '40 cm', { size: 17, weight: 800, anchor: 'end', fill: YM9.good });
  T(aqG, -86, 114, '30 cm', { size: 17, weight: 800, fill: YM9.sky });
  // Right calculation boxes
  const aqS1 = G(aqG), aqS2 = G(aqG);
  E('rect', { x: -12, y: -102, width: 340, height: 108, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, aqS1);
  T(aqS1, 158, -66, '1. VOLUME IN cm³', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(aqS1, 158, -28, '60 × 30 × 40 = 72,000 cm³', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -12, y: 24, width: 340, height: 118, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 3 }, aqS2);
  T(aqS2, 158, 58, '2. CONVERT TO LITRES (÷ 1,000)', { size: 17, weight: 800, anchor: 'middle', fill: YM9.good });
  T(aqS2, 158, 96, '72,000 ÷ 1,000 = 72 litres  ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(aqS2, 158, 126, '(1 litre = 1,000 cm³)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 7. 0.045 m^3 -> 45,000 cm^3 & pool planning
  const work3C = ym9Card(d.fg,
    '**CUBIC METRES & SWIMMING POOLS:**\n•  Convert **0.045 m³** to **cm³**:  **1 m³ = 100³ = 1,000,000 cm³**\n•  **0.045 × 1,000,000 = 45,000 cm³**   ✓\n•  Pool planners use **1 m³ = 1,000 litres** to size filters, pumps, and safe floor loads!',
    { w: 700, size: 24, stroke: YM9.violet, icon: 'tick', tab: 'CUBED POWERS', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('hook') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('dir') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('work1') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('cap') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('work3') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'smug' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(tblG, at('hook') + 0.06, end('hook') + 0.15, 765, 390);
  d.pop(dirCmp, at('dir') + 0.06, end('dir') + 0.15, 765, 390);
  d.pop(ex1St, at('work1') + 0.06, end('work1') + 0.15, 765, 390);
  d.pop(capG, at('cap') + 0.06, end('cap') + 0.15, 765, 390);
  d.pop(aqG, at('work2') + 0.06, end('work2') + 0.15, 765, 390);
  d.pop(work3C, at('work3') + 0.06, Infinity, 765, 385);

  return t => {
    d.upd(t);
    op(c1, P(t, mid('disc', 0.05), 0.25, linear));
    op(c2, P(t, mid('disc', 0.30), 0.28, linear));
    op(c3, P(t, mid('disc', 0.62), 0.28, linear));
    ex1St.step(1 + 3 * P(t, at('work1') + 0.2, Math.max(1.3, end('work1') - at('work1') - 0.6), linear));
    const fillP = P(t, mid('work2', 0.18), 1.4, easeOut);
    attr(aqWater, 'y', 96 - 144 * fillP);
    attr(aqWater, 'height', 144 * fillP);
    op(aqS1, P(t, mid('work2', 0.22), 0.28, linear));
    op(aqS2, P(t, mid('work2', 0.58), 0.28, linear));
  };
});
