/* Scene 1: Terminating & recurring decimals.
   1/8 vs 1/7 base-10 prime test, 0.999... = 1, "2 and 5 Stay Alive",
   Showpiece 1: Prime-Factor Gate (3/40, 9/15->3/5, 5/12, 2/11),
   Showpiece 2: Short division of 5/12 showing repeating remainder 8 -> 0.416 dot,
   Dot notation rules,
   Showpiece 3: Tail-Cancellation Machine proving 0.27 dot = 5/18, plus 0.45 dot = 41/90. */
scene('recurring', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('mr_goh'); d.who('slope'); d.who('trig'); d.who('zoe'); d.who('quad');

  const cIntro = ym9Compare(d.fg,
    { title: 'TERMINATING', body: 'Stops cleanly\ne.g. **1/8 = 0.125**\n(finite decimal places)', col: YM9.good },
    { title: 'RECURRING', body: 'Block loops forever\ne.g. **1/7 = 0.142857…**\n(never terminates)', col: YM9.rose },
    { w: 700 });

  const cBase10 = ym9Card(d.fg, '**Why 1/8 stops cleanly:**\nBase 10 is built from **10 = 2 × 5**\n8 = **2³**  →  multiply top & bottom by **5³ = 125**\n**1/8 = 125/1000 = 0.125**', { w: 700, size: 28, stroke: YM9.good, tab: 'BASE-10 SCALING', tabCol: '#15803D', boldFill: '#56D69B' });

  const cSeven = ym9Card(d.fg, '**Why 1/7 MUST loop:**\n7 never divides 10ⁿ — only **6** non-zero remainders exist\n(1, 2, 3, 4, 5, 6), so a remainder MUST repeat!\n**Bonus:**  1/3 = 0.333…  ⇒  **3 × 0.333… = 0.999… = 1**', { w: 710, size: 27, stroke: YM9.sky, tab: 'PIGEONHOLE LOOP', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cTest = ym9Card(d.fg, '**Step 1:** **Simplify** p/q fully first!\n**Step 2:** Check denominator’s **prime factorisation**\n**“2 and 5 Stay Alive”:** only 2s & 5s → **Terminates**\nAny other prime (3, 7, 11, …) → **Recurs**', { w: 700, size: 28, stroke: YM9.gold, tab: 'PRIME-FACTOR TEST', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece 1: Animated Prime-Factor Gate (4 rows)
  const gateG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.accent, 'stroke-width': 4 }, gateG);
  T(gateG, 0, -162, 'PRIME-FACTOR GATE  (SIMPLIFY FIRST!)', { size: 25, weight: 800, anchor: 'middle', fill: YM9.gold });
  const gateRows = [
    ['3/40', '40 = 2³ × 5', '0.075', 'STOPS ✓', YM9.good],
    ['9/15 → 3/5', '5 (3 cancelled!)', '0.6', 'STOPS ✓', YM9.good],
    ['5/12', '12 = 2² × 3', '0.416̇', 'RECURS ↻', YM9.bad],
    ['2/11', '11 (not 2 or 5)', '0.1̇8̇', 'RECURS ↻', YM9.bad],
  ].map(([fr, pf, dec, tag, col], i) => {
    const r = G(gateG), y = -98 + i * 82;
    tr(r, 0, y);
    E('rect', { x: -332, y: -28, width: 664, height: 60, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -312, 10, fr, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(r, -135, 10, pf, { size: 21, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, 110, 10, dec, { size: 24, weight: 800, fill: '#FFE45C' });
    T(r, 314, 10, tag, { size: 21, weight: 800, anchor: 'end', fill: col });
    return r;
  });

  // Showpiece 2: Short division of 5/12 showing remainder 8 loop
  const divG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, divG);
  T(divG, 0, -172, 'SHORT DIVISION:  5 ÷ 12  →  0.416̇', { size: 25, weight: 800, anchor: 'middle', fill: YM9.gold });
  const divSteps = ym9Steps(divG, 'Watch Remainder 8 Repeat!', [
    ['12 into 5', '0  (rem 5)   →   bring down 0 → 50'],
    ['12 into 50', '4  (rem 2)   →   bring down 0 → 20'],
    ['12 into 20', '1  (rem 8)   →   bring down 0 → 80'],
    ['12 into 80', '6  (rem 8 AGAIN!) → 6 loops forever!'],
  ], { w: 660, stroke: YM9.sky });
  tr(divSteps, 0, -4, 0.86);
  const divFoot = T(divG, 0, 188, 'Also:  7/40  =  (7 × 25)/(40 × 25)  =  175/1000  =  0.175', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cDots = ym9Card(d.fg, '**Dot Notation — FIRST & LAST repeating digits ONLY:**\n**0.7̇**  =  0.7777…   (1 repeating digit)\n**0.3̇4̇**  =  0.343434…   (2 repeating digits)\n**0.1̇42857̇**  =  0.142857142857…   (6-digit cycle)\n**0.27̇**  =  0.27777…   (the 2 does **NOT** repeat!)', { w: 710, size: 26, stroke: YM9.violet, tab: 'DOT NOTATION', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // Showpiece 3: Tail-Cancellation Machine (x = 0.27 dot -> 5/18)
  const tailG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, tailG);
  T(tailG, 0, -158, 'TAIL-CANCELLATION MACHINE:   x = 0.27̇', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tRow1 = G(tailG);
  T(tRow1, -210, -84, '100x  =', { size: 31, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(tRow1, -135, -84, '27', { size: 31, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(tRow1, -126, -84, '. 7777…', { size: 31, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  const tRow2 = G(tailG);
  T(tRow2, -210, -28, '− 10x  =', { size: 31, weight: 800, anchor: 'end', fill: '#93C5FD' });
  T(tRow2, -135, -28, '2', { size: 31, weight: 800, anchor: 'end', fill: '#93C5FD' });
  T(tRow2, -126, -28, '. 7777…', { size: 31, weight: 800, anchor: 'start', fill: '#93C5FD' });
  const tailBox = E('rect', { x: -134, y: -118, width: 158, height: 106, rx: 12, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, tailG);
  const tailSlash = E('line', { x1: -124, y1: -20, x2: 14, y2: -110, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, tailG);
  const tailNote = chip(tailG, 'Identical tails → 0!', { size: 20, fill: '#15803D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(tailNote, 185, -66);
  E('line', { x1: -320, y1: -6, x2: 45, y2: -6, stroke: '#FFE45C', 'stroke-width': 4 }, tailG);
  const tRow3 = G(tailG);
  T(tRow3, -210, 44, '90x  =', { size: 33, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(tRow3, -135, 44, '25', { size: 33, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(tRow3, -126, 44, '. 0000…', { size: 33, weight: 800, anchor: 'start', fill: '#FFE45C' });
  const tRow4 = T(tailG, 0, 124, 'x  =  25 / 90  =  5 / 18   (÷ 5 top & bottom!)', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tailG, 0, 174, 'Align two powers of 10 with matching infinite tails, then subtract!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cSanity = ym9Card(d.fg, '**Your turn check — 0.45̇ (0.4555…):**\n100x − 10x  =  45.555… − 4.555…  ⇒  90x = 41  ⇒  **41/90**\n**Quick checks:**  **0.7̇ = 7/9**  ·  **0.2̇3̇ = 23/99**  (simplify!)', { w: 710, size: 27, stroke: YM9.gold, tab: 'SANITY CHECKS', tabCol: '#B45309', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('base10') - 0.05, { set: 'stage', cast: { slope: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('seven') - 0.05, { set: 'stage', cast: { trig: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('test') - 0.05, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gate') - 0.05, { set: 'stage', cast: { zoe: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('div') - 0.05, { set: 'stage', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dots') - 0.05, { conf: 'trig', cast: { trig: { x: 245, y: 440, s: 1.02, mood: 'happy' } } })
    .shot(at('tail') - 0.05, { set: 'stage', cast: { quad: { x: 200, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('sanity') - 0.05, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(cIntro, at('intro') + 0.08, end('intro') + 0.2, 760, 380);
  d.pop(cBase10, at('base10') + 0.08, end('base10') + 0.2, 760, 375);
  d.pop(cSeven, at('seven') + 0.08, end('seven') + 0.2, 760, 375);
  d.pop(cTest, at('test') + 0.08, end('test') + 0.2, 760, 375);
  d.pop(gateG, at('gate') + 0.06, end('gate') + 0.2, 760, 385);
  d.pop(divG, at('div') + 0.06, end('div') + 0.2, 760, 385);
  d.pop(cDots, at('dots') + 0.08, end('dots') + 0.2, 775, 385);
  d.pop(tailG, at('tail') + 0.06, end('tail') + 0.2, 760, 385);
  d.pop(cSanity, at('sanity') + 0.08, end('sanity') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    gateRows.forEach((r, i) => op(r, P(t, mid('gate', 0.05 + i * 0.22), 0.3, pop)));
    const ds = P(t, at('div') + 0.2, Math.max(1, (end('div') - at('div')) * 0.68), linear) * 4.5;
    divSteps.step(ds);
    op(divFoot, P(t, mid('div', 0.72), 0.35, linear));
    op(tRow1, P(t, mid('tail', 0.12), 0.3, linear));
    op(tRow2, P(t, mid('tail', 0.26), 0.3, linear));
    op(tailBox, P(t, mid('tail', 0.42), 0.3, linear));
    op(tailSlash, P(t, mid('tail', 0.48), 0.28, linear));
    op(tailNote, P(t, mid('tail', 0.46), 0.3, pop));
    op(tRow3, P(t, mid('tail', 0.56), 0.3, pop));
    op(tRow4, P(t, mid('tail', 0.72), 0.35, pop));
  };
});
