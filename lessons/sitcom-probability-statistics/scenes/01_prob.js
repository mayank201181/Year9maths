/* Scene 1: Probability & relative frequency.
   SHOWPIECE 1: Maya (6/10 = 0.6) vs Lucas (155/500 = 0.31) + 200 × 0.31 = 62 Reds ->
   Probability scale [0, 1] (never ratio 1:4) -> Theoretical P(A), complements & exhaustive sum 1 ->
   Counter bag (5R, 3B, 4G = 12) worked steps -> Expected count vs probability comparison ->
   SHOWPIECE 2: Animated Law of Large Numbers convergence chart ->
   Weighted die (65/250 = 0.26, expected 156 vs fair 100) -> Gambler's Fallacy (HHHHH -> still 0.5). */
scene('prob', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Maya vs Lucas spinner discovery
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'DISCOVERY:  WHOSE ESTIMATE DO YOU TRUST?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mayaB = G(discG);
  E('rect', { x: -326, y: -120, width: 306, height: 176, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 3 }, mayaB);
  T(mayaB, -173, -84, 'MAYA  (10 spins)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(mayaB, -173, -40, '6 / 10  =  0.60', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mayaB, -173, 2, 'Tiny sample!', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(mayaB, -173, 32, 'Wild random luck swings', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const lucasB = G(discG);
  E('rect', { x: 20, y: -120, width: 306, height: 176, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: YM9.good, 'stroke-width': 3 }, lucasB);
  T(lucasB, 173, -84, 'LUCAS  (500 spins)  ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(lucasB, 173, -40, '155 / 500  =  0.31', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lucasB, 173, 2, 'Large sample — TRUST!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });
  T(lucasB, 173, 32, 'Random noise cancels out', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const expB = G(discG);
  E('rect', { x: -326, y: 76, width: 652, height: 96, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 3 }, expB);
  T(expB, 0, 114, 'EXPECTED REDS IN 200 FUTURE SPINS:', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(expB, 0, 152, '200 × 0.31  =  62 Reds ✓', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Probability scale [0, 1] + banned ratio 1:4
  const scaleG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, scaleG);
  T(scaleG, 0, -150, 'THE PROBABILITY SCALE:   0  ≤  P(A)  ≤  1', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -280, y1: -50, x2: 280, y2: -50, stroke: YM9.sky, 'stroke-width': 8, 'stroke-linecap': 'round' }, scaleG);
  const scPts = [
    { x: -280, col: YM9.bad, v: '0', l: 'Impossible' },
    { x: 0, col: YM9.sky, v: '0.5  (50%)', l: 'Evens' },
    { x: 280, col: YM9.good, v: '1', l: 'Certain' },
  ];
  scPts.forEach(p => {
    E('circle', { cx: p.x, cy: -50, r: 12, fill: p.col, stroke: '#0F172A', 'stroke-width': 3 }, scaleG);
    T(scaleG, p.x, -76, p.v, { size: 22, weight: 800, anchor: 'middle', fill: p.col });
    T(scaleG, p.x, -12, p.l, { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });
  E('rect', { x: -315, y: 24, width: 300, height: 132, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, scaleG);
  T(scaleG, -165, 62, 'VALID FORMATS  ✓', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(scaleG, -165, 98, 'Fraction:  1/4', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(scaleG, -165, 130, 'Decimal: 0.25  ·  25%', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 15, y: 24, width: 300, height: 132, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: YM9.bad, 'stroke-width': 2.5 }, scaleG);
  T(scaleG, 165, 62, 'NEVER WRITE  ✗', { size: 21, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(scaleG, 165, 98, 'Ratio  1 : 4  or “1 in 4”', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(scaleG, 165, 130, 'Values > 1  or  < 0 !', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. Theoretical probability, complements & mutually exclusive outcomes
  const theorG = ym9Steps(d.fg, 'THEORETICAL PROBABILITY (EQUALLY LIKELY)', [
    ['FORMULA', '**P(A) = favourable ÷ total** outcomes'],
    ['COMPLEMENT', '**P(not A) = 1 − P(A)**  (happens or not)'],
    ['SUM TO 1', 'Mutually exclusive & **exhaustive** → sum to **1**'],
    ['SHORTCUT', 'Messy “not red”? Use **1 − P(Red)**!'],
  ], { w: 720, stroke: YM9.sky });

  // 4. Worked example: counter bag (5 red, 3 blue, 4 green = 12)
  const bagG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, bagG);
  T(bagG, 0, -158, 'WORKED BAG:  5 RED · 3 BLUE · 4 GREEN  (TOTAL 12)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Draw 12 visual counters in a neat rounded tray
  E('rect', { x: -322, y: -124, width: 644, height: 74, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2 }, bagG);
  const cols12 = ['#EF4444','#EF4444','#EF4444','#EF4444','#EF4444','#38BDF8','#38BDF8','#38BDF8','#22C55E','#22C55E','#22C55E','#22C55E'];
  const ltrs12 = ['R','R','R','R','R','B','B','B','G','G','G','G'];
  cols12.forEach((col, i) => {
    const cx = -286 + i * 52;
    E('circle', { cx, cy: -87, r: 20, fill: col, stroke: '#0F172A', 'stroke-width': 2.5 }, bagG);
    T(bagG, cx, -80, ltrs12[i], { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  const bagRows = [
    { y: -12, col: YM9.sky, tag: '(a) P(Blue)', txt: '3 / 12  =  1/4   (or 0.25)' },
    { y: 58, col: YM9.good, tag: '(b) P(not Green)', txt: '1 − 4/12  =  8/12  =  2/3' },
    { y: 128, col: YM9.gold, tag: '(c) 240 draws', txt: '240 × (1/4)  =  60 blue counters ✓' },
  ];
  const bagEls = bagRows.map(r => {
    const g = G(bagG);
    E('rect', { x: -322, y: r.y - 26, width: 644, height: 56, rx: 12, fill: 'rgba(30,41,59,0.88)', stroke: r.col, 'stroke-width': 2.5 }, g);
    T(g, -298, r.y + 8, r.tag, { size: 21, weight: 800, fill: r.col });
    T(g, -100, r.y + 8, r.txt, { size: 23, weight: 800, fill: '#FFFFFF' });
    return g;
  });

  // 5. Expected frequency vs probability compare
  const cExp = ym9Compare(d.fg,
    { title: 'PROBABILITY  p', col: YM9.sky, body: '• Always inside **[0, 1]**\n• Fraction, decimal, or %\n• E.g. **P(Heads) = 0.5**\n• Never larger than 1!' },
    { title: 'EXPECTED COUNT  n × p', col: YM9.good, body: '• Write the **count**, NOT a fraction!\n• E.g. **60** (never 60/240)\n• **400 × 0.5 = 200** Heads\n• **196** or **205** in real trials is normal!' },
    { w: 720 });

  // 6. SHOWPIECE 2: Animated Relative Frequency convergence graph (Law of Large Numbers)
  const relG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, relG);
  T(relG, 0, -158, 'RELATIVE FREQUENCY = SUCCESSES ÷ TRIALS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes inside panel: x from -270 to 300, y from 80 (0.0) to -100 (1.0), 0.5 at y = -10
  E('line', { x1: -270, y1: -108, x2: -270, y2: 88, stroke: '#94A3B8', 'stroke-width': 2.5 }, relG);
  E('line', { x1: -270, y1: 88, x2: 310, y2: 88, stroke: '#94A3B8', 'stroke-width': 2.5 }, relG);
  T(relG, -282, -96, '1.0', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(relG, -282, -4, '0.5', { size: 18, weight: 800, anchor: 'end', fill: YM9.good });
  T(relG, -282, 92, '0.0', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  E('line', { x1: -270, y1: -10, x2: 310, y2: -10, stroke: YM9.good, 'stroke-width': 3, 'stroke-dasharray': '10 6' }, relG);
  T(relG, 298, -22, 'True probability', { size: 18, weight: 800, anchor: 'end', fill: YM9.good });
  // Converging polyline
  const convPts = '-255,-76 -210,56 -160,-52 -100,24 -35,-36 35,12 110,-22 185,-2 245,-14 300,-10';
  const convLine = E('polyline', { points: convPts, fill: 'none', stroke: YM9.sky, 'stroke-width': 4.5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, relG);
  const noisyLbl = T(relG, -190, -84, 'Few trials: noisy!', { size: 19, weight: 800, anchor: 'middle', fill: YM9.bad });
  const goodLbl = T(relG, 220, 32, 'Many trials: reliable! ✓', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(relG, 20, 120, 'Number of trials (n):   10   →   50   →   200   →   1,000', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(relG, 0, 160, 'Law of Large Numbers: more trials → more reliable!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Worked example: weighted die (65 / 250 = 0.26, 600 × 0.26 = 156)
  const dieSt = ym9Steps(d.fg, 'WEIGHTED DIE:  65 SIXES IN 250 THROWS', [
    ['1. REL FREQ', 'P(6) ≈ 65 ÷ 250 = 13/50 = **0.26**'],
    ['2. PREDICT', 'In 600 rolls: 600 × 0.26 = **156 sixes**'],
    ['3. FAIR DIE', 'A fair die expects 600 × 1/6 = **100 sixes**'],
    ['4. VERDICT', '156 is far above 100 → die is **BIASED!**'],
  ], { w: 720, stroke: YM9.gold });

  // 8. Gambler's Fallacy (HHHHH -> flip 6 still 0.5)
  const gamG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, gamG);
  T(gamG, 0, -148, 'GAMBLER’S FALLACY:  COINS HAVE NO MEMORY!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const coins = [];
  for (let i = 0; i < 5; i++) {
    const cg = G(gamG), cx = -255 + i * 94;
    E('circle', { cx, cy: -42, r: 36, fill: 'rgba(245,183,49,0.22)', stroke: YM9.gold, 'stroke-width': 3.5 }, cg);
    T(cg, cx, -32, 'H', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, cx, 18, '#' + (i + 1), { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    coins.push(cg);
  }
  const coin6 = G(gamG);
  E('circle', { cx: 240, cy: -42, r: 42, fill: 'rgba(56,189,248,0.24)', stroke: YM9.sky, 'stroke-width': 4 }, coin6);
  T(coin6, 240, -30, '?', { size: 38, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(coin6, 240, 20, 'Flip #6', { size: 18, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: -315, y: 54, width: 630, height: 108, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, gamG);
  T(gamG, 0, 94, 'Tails is NOT “overdue” on Flip #6!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gamG, 0, 134, 'Every fair flip is independent:  P(Tails) = 0.5 ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'annoyed' } } })
    .shot(at('theor') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('bag') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('expcount') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('relfreq') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('die') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('gambler') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'shock' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(scaleG, at('scale') + 0.06, end('scale') + 0.15, 770, 390);
  d.pop(theorG, at('theor') + 0.06, end('theor') + 0.15, 765, 390);
  d.pop(bagG, at('bag') + 0.06, end('bag') + 0.15, 765, 390);
  d.pop(cExp, at('expcount') + 0.06, end('expcount') + 0.15, 770, 390);
  d.pop(relG, at('relfreq') + 0.06, end('relfreq') + 0.15, 765, 390);
  d.pop(dieSt, at('die') + 0.06, end('die') + 0.15, 765, 390);
  d.pop(gamG, at('gambler') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(mayaB, P(t, mid('disc', 0.06), 0.25, linear));
    op(lucasB, P(t, mid('disc', 0.30), 0.28, linear));
    op(expB, P(t, mid('disc', 0.62), 0.28, linear));

    theorG.step(1 + 3 * P(t, at('theor') + 0.2, Math.max(1.5, end('theor') - at('theor') - 0.6), linear));
    bagEls.forEach((b, i) => op(b, P(t, mid('bag', 0.14 + i * 0.25), 0.25, linear)));

    const cp = P(t, mid('relfreq', 0.14), Math.max(1.6, (end('relfreq') - at('relfreq')) * 0.62), easeOut);
    convLine.setAttribute('stroke-dashoffset', (1 - cp).toFixed(4));
    op(noisyLbl, P(t, mid('relfreq', 0.20), 0.25, linear));
    op(goodLbl, P(t, mid('relfreq', 0.64), 0.25, linear));

    dieSt.step(1 + 3 * P(t, at('die') + 0.2, Math.max(1.5, end('die') - at('die') - 0.6), linear));
    coins.forEach((c, i) => op(c, P(t, mid('gambler', 0.06 + i * 0.08), 0.2, linear)));
    op(coin6, P(t, mid('gambler', 0.52), 0.28, linear));
  };
});
