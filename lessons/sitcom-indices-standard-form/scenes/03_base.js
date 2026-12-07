/* Scene 3: Change of base & index equations. Puzzle 4^x * 8^2 = 16^3, 3-column Prime Power Family board
   (Base 2, Base 3, Base 5 + binary 2^10=1024), bracket-shield warning (8^x = 2^3x not 2^(3+x)),
   fraction powers (1/4 = 2^-2, 1/27 = 3^-3), 5-step equation solver for 4^x * 8^2 = 16^3 -> x=3,
   and quick Base-3 check 9^4 * 27^2 = 3^14. */
scene('base', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  /* 1. Puzzle card */
  const cIdea = ym9Card(d.fg, '**Solve for x:**   **4ˣ × 8²  =  16³**\n4, 8, and 16 look like different bases…\nOr do they belong to the **same power family**?', { w: 700, size: 30, stroke: YM9.violet, tab: 'THE PUZZLE', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  /* 2. Three-column Prime Power Family Board */
  const famG = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, famG);
  T(famG, 0, -170, 'PRIME POWER FAMILIES TO KNOW INSTANTLY', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const famCols = [
    { x: -230, title: 'BASE 2', col: YM9.sky, items: ['2¹ = 2', '2² = 4', '2³ = 8', '2⁴ = 16', '2⁵ = 32', '2⁶ = 64', '2¹⁰ = 1,024'] },
    { x: 0, title: 'BASE 3', col: '#56D69B', items: ['3¹ = 3', '3² = 9', '3³ = 27', '3⁴ = 81'] },
    { x: 230, title: 'BASE 5', col: '#F06A8A', items: ['5¹ = 5', '5² = 25', '5³ = 125', '5⁴ = 625'] },
  ];
  const colGs = famCols.map(c => {
    const cg = G(famG);
    E('rect', { x: c.x - 102, y: -146, width: 204, height: 338, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: c.col, 'stroke-width': 2.5 }, cg);
    T(cg, c.x, -112, c.title, { size: 24, weight: 800, anchor: 'middle', fill: c.col });
    c.items.forEach((txt, k) => T(cg, c.x, -68 + k * 40, txt, { size: k === 6 ? 21 : 24, weight: 800, anchor: 'middle', fill: k === 6 ? '#FFE45C' : '#F8FAFC' }));
    return cg;
  });

  /* 3. Bracket-shield swap card */
  const brG = G(d.fg);
  E('rect', { x: -355, y: -165, width: 710, height: 330, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, brG);
  const brTab = chip(brG, 'ALWAYS USE BRACKETS', { size: 22, fill: '#BE123C', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(brTab, -190, -165, 1, -2);
  T(brG, 0, -76, '8⁴  =  (2³)⁴  =  2¹²', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brG, 0, 12, '8ˣ  =  (2³)ˣ  =  2³ˣ', { size: 40, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, -105, 96, 'NOT  2³⁺ˣ', { size: 34, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const brSlash = strike(brG, -102, 85, -24, '#EF4444');
  T(brG, 145, 96, 'Multiply powers!', { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 4. Fractions into negative prime powers */
  const cRecip = ym9Card(d.fg, '**Fractions → Negative Prime Powers:**\n1/4   =   1/2²   =   **2⁻²**\n1/27  =   1/3³   =   **3⁻³**\nConvert fractions immediately before combining!', { w: 710, size: 29, stroke: YM9.sky, tab: 'FRACTION BASES', tabCol: '#0284C7', boldFill: '#56D69B' });

  /* 5. 5-step Equation Solver (persists across eq1, eq2, eq3!) */
  const eqSteps = ym9Steps(d.fg, 'SOLVE  4ˣ × 8²  =  16³', [
    ['BASE 2', '4 = 2²,   8 = 2³,   16 = 2⁴'],
    ['BRACKETS', '(2²)ˣ × (2³)²  =  (2⁴)³'],
    ['MULTIPLY', '2²ˣ × 2⁶  =  2¹²'],
    ['ADD LEFT', '2²ˣ⁺⁶  =  2¹²'],
    ['EQUATE', '2x + 6 = 12  →  2x = 6  →  **x = 3**'],
  ], { w: 730, stroke: YM9.gold });

  /* 6. Quick Base-3 check */
  const cCheck = ym9Card(d.fg, '**Base-3 Check:**  Write **9⁴ × 27²** as a single power of 3\n9 = **3²**,   27 = **3³**\n(3²)⁴ × (3³)²  =  3⁸ × 3⁶  =  **3¹⁴**  ✓', { w: 720, size: 29, stroke: '#56D69B', tab: 'QUICK CHECK', tabCol: '#047857', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { quad: { x: 205, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('fam') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('brack') - 0.05, { conf: 'slope', cast: { slope: { x: 245, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('recip') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('eq1') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('eq3') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('check') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } });

  d.pop(cIdea, at('idea') + 0.06, end('idea') + 0.2, 765, 365);
  d.pop(famG, at('fam') + 0.06, end('fam') + 0.2, 765, 375);
  d.pop(brG, at('brack') + 0.06, end('brack') + 0.2, 770, 375);
  d.pop(cRecip, at('recip') + 0.06, end('recip') + 0.2, 765, 370);
  d.pop(eqSteps, at('eq1') + 0.06, end('eq3') + 0.2, 765, 375);
  d.pop(cCheck, at('check') + 0.06, end('check') + 0.4, 765, 370);

  return t => {
    d.upd(t);
    // Light up Base 2, Base 3, Base 5 columns sequentially during fam
    colGs.forEach((cg, i) => op(cg, P(t, at('fam') + 0.15 + i * 1.1, 0.4, pop)));
    // Strike wrong 2^(3+x) during brack
    brSlash.set(t >= at('brack') ? P(t, mid('brack', 0.6), 0.35, linear) : 0);
    // Reveal 5 steps across eq1 (1-2), eq2 (3-4), eq3 (5)
    let st = 0;
    if (t >= at('eq3')) st = 4 + P(t, at('eq3') + 0.15, 0.45, linear);
    else if (t >= at('eq2')) st = 2 + 2 * P(t, at('eq2') + 0.1, Math.max(0.5, end('eq2') - at('eq2') - 0.3), linear);
    else if (t >= at('eq1')) st = 2 * P(t, at('eq1') + 0.15, Math.max(0.5, end('eq1') - at('eq1') - 0.4), linear);
    eqSteps.step(st);
  };
});
