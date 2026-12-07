/* Scene 2: Zero & negative indices. Animated halving power staircase (2^4 down to 2^-3),
   division-law proof a^3/a^3 = a^0 = 1, bracket comparison 5x^0 vs (5x)^0, reciprocal NOT minus (-8 stamp),
   animated fraction flip (2/5)^-2 -> (5/2)^2 = 25/4, worked example 4^0 + 3^-2 = 10/9, and (1/2)^-3 + (-2)^3 = 0. */
scene('zeroneg', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  /* 1. Animated Power Staircase (shared across stair & neg!) */
  const stairG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, stairG);
  T(stairG, 0, -184, 'THE BASE-2 HALVING STAIRCASE  (÷ 2 EACH STEP)', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  const rows = [
    ['2⁴  =  16', '#F8FAFC', false],
    ['2³  =  8', '#F8FAFC', false],
    ['2²  =  4', '#F8FAFC', false],
    ['2¹  =  2', '#F8FAFC', false],
    ['2⁰  =  1', '#FFE45C', true],
    ['2⁻¹  =  1/2', '#56D69B', false],
    ['2⁻²  =  1/4  =  1/2²', '#56D69B', false],
    ['2⁻³  =  1/8  =  1/2³', '#56D69B', false],
  ];
  const stEls = rows.map(([txt, col, hl], i) => {
    const g = G(stairG);
    const y = -134 + i * 48;
    if (hl) E('rect', { x: -290, y: y - 28, width: 410, height: 40, rx: 10, fill: 'rgba(245,183,49,0.2)', stroke: YM9.gold, 'stroke-width': 2.5 }, g);
    T(g, -260, y, txt, { size: hl ? 29 : 26, weight: 800, fill: col });
    return g;
  });
  const stArr = arrow(stairG, 185, -148, 185, 126, { color: YM9.rose, width: 5 });
  T(stairG, 258, -10, '÷ 2\nevery\nstep', { size: 24, weight: 800, anchor: 'middle', fill: '#FDA4AF', lh: 30 });
  const negRule = chip(stairG, 'a⁻ⁿ = 1 / aⁿ', { size: 25, fill: '#065F46', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(negRule, 202, 180);

  /* 2. Division proof card */
  const cProof = ym9Card(d.fg, '**Why a⁰ = 1 (for any a ≠ 0):**\na³ ÷ a³  =  a³⁻³  =  **a⁰**\nYet anything non-zero divided by itself = **1**\nSo **7⁰ = 1**,  **(−5)⁰ = 1**,  **(3x)⁰ = 1**!', { w: 710, size: 29, stroke: YM9.gold, tab: 'ZERO INDEX', tabCol: '#B45309', boldFill: '#56D69B' });

  /* 3. Bracket showdown */
  const cBrack = ym9Compare(d.fg,
    { title: 'NO BRACKETS: 5x⁰', body: 'Only **x** has power 0!\n5x⁰ = 5 × 1 = **5**', col: YM9.gold },
    { title: 'WITH BRACKETS: (5x)⁰', body: 'Whole term has power 0!\n(5x)⁰ = **1**', col: YM9.good },
    { w: 720 });

  /* 4. Reciprocal / Flip Never Minus card */
  const flipG = G(d.fg);
  E('rect', { x: -355, y: -168, width: 710, height: 336, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, flipG);
  const fTab = chip(flipG, 'NEGATIVE POWER FLIPS, NEVER MINUS', { size: 21, fill: '#BE123C', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(fTab, -120, -168, 1, -1.5);
  T(flipG, 0, -92, 'Reciprocal = 1 over the positive power', { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(flipG, -105, -18, '2⁻³  =  1/2³  =  1/8', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flipG, 0, 52, '3⁻² = 1/9    ·    2⁻⁴ = 1/16', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flipG, 0, 118, 'A minus in the power NEVER makes a negative number!', { size: 22, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  const notSt = ym9Stamp(flipG, 'NOT −8!', '#EF4444'); tr(notSt, 215, -24);

  /* 5. Fraction flip visual: (2/5)^-2 = (5/2)^2 = 25/4 */
  const fracG = G(d.fg);
  E('rect', { x: -355, y: -165, width: 710, height: 330, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, fracG);
  T(fracG, 0, -112, 'FRACTION BASE:  (a/b)⁻ⁿ  =  (b/a)ⁿ', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fBox = G(fracG); tr(fBox, -165, 2);
  E('rect', { x: -95, y: -64, width: 190, height: 128, rx: 16, fill: 'rgba(167,139,250,0.2)', stroke: YM9.violet, 'stroke-width': 3 }, fBox);
  const fNum = T(fBox, 0, -16, '2', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -44, y1: 0, x2: 44, y2: 0, stroke: '#FFFFFF', 'stroke-width': 4 }, fBox);
  const fDen = T(fBox, 0, 44, '5', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const fExp = T(fracG, -48, -56, '−2', { size: 34, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const fArr = arrow(fracG, -10, 2, 76, 2, { color: YM9.gold, width: 5 });
  const fRes = T(fracG, 212, 14, '(5/2)² = 25/4', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fracG, 0, 118, 'Flip the fraction, drop the minus, apply the power!', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 6. Worked example: 4^0 + 3^-2 = 10/9 */
  const cWork = ym9Steps(d.fg, 'EVALUATE  4⁰ + 3⁻²  (IMPROPER FRACTION)', [
    ['ZERO POWER', '4⁰  =  **1**'],
    ['NEG POWER', '3⁻²  =  1/3²  =  **1/9**'],
    ['ADD', '9/9 + 1/9  =  **10/9**'],
  ], { w: 710, stroke: YM9.teal });

  /* 7. Bonus contrast: (1/2)^-3 + (-2)^3 = 0 */
  const cBonus = ym9Card(d.fg, '**Negative Exponent vs Negative Base:**\n(1/2)⁻³  =  2³  =  **+8**   (negative power flips!)\n(−2)³  =  (−2)(−2)(−2)  =  **−8**   (negative base!)\nAdd them:  **+8 + (−8) = 0**!', { w: 720, size: 28, stroke: YM9.gold, tab: 'SPOT THE DIFFERENCE', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('proof') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('brack') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('neg') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('flip') - 0.05, { conf: 'slope', cast: { slope: { x: 245, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('frac') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('work') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bonus') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('flip') + 0.15, 7);
  d.pop(cProof, at('proof') + 0.06, end('proof') + 0.2, 765, 370);
  d.pop(cBrack, at('brack') + 0.06, end('brack') + 0.2, 765, 370);
  d.pop(flipG, at('flip') + 0.06, end('flip') + 0.2, 770, 375);
  d.pop(fracG, at('frac') + 0.06, end('frac') + 0.2, 765, 375);
  d.pop(cWork, at('work') + 0.06, end('work') + 0.2, 765, 375);
  d.pop(cBonus, at('bonus') + 0.06, end('bonus') + 0.4, 765, 370);
  op(stairG, 0);

  return t => {
    d.upd(t);
    // Staircase appears on stair AND again on neg without duplicate d.pop collision
    const inStair = t >= at('stair') && t <= end('stair') + 0.45;
    const inNeg = t >= at('neg') - 0.02 && t <= end('neg') + 0.45;
    if (inStair) ym9Out(stairG, t, at('stair') + 0.05, end('stair') + 0.2, 765, 375);
    else if (inNeg) ym9Out(stairG, t, at('neg') + 0.05, end('neg') + 0.2, 765, 375);
    else op(stairG, 0);
    // Staircase reveals rows 0..4 on stair, and rows 5..7 on neg
    const negPhase = t >= at('neg') - 0.05;
    stEls.forEach((el, i) => {
      if (i <= 4) op(el, negPhase ? 1 : P(t, at('stair') + 0.1 + i * 0.25, 0.3, pop));
      else op(el, negPhase ? P(t, at('neg') + 0.15 + (i - 5) * 0.35, 0.35, pop) : 0);
    });
    stArr.set(negPhase ? 1 : P(t, at('stair') + 0.2, 1.4, linear));
    op(negRule, negPhase ? P(t, mid('neg', 0.55), 0.35, pop) : 0);
    // Stamp on flip
    notSt.set(t >= at('flip') ? P(t, mid('flip', 0.2), 0.35, linear) : 0);
    // Fraction flip animation
    const fp = P(t, mid('frac', 0.35), 0.55, ease);
    tr(fBox, -165, 2, 1, fp < 0.5 ? fp * 360 : 0);
    setText(fNum, fp > 0.5 ? '5' : '2');
    setText(fDen, fp > 0.5 ? '2' : '5');
    setText(fExp, fp > 0.5 ? '2' : '−2');
    fExp.setAttribute('fill', fp > 0.5 ? '#56D69B' : '#FF6B6B');
    fArr.set(P(t, mid('frac', 0.45), 0.4, ease));
    op(fRes, P(t, mid('frac', 0.55), 0.35, pop));
    // Worked example steps
    cWork.step(1 + 2.5 * P(t, at('work') + 0.15, Math.max(0.7, end('work') - at('work') - 0.4), linear));
  };
});
