/* Scene 1: Index laws & coefficients. Base & index notation, animated factor tiles for 2^3 * 2^4 = 2^7,
   animated cancellation for y^9 / y^2 = y^7, 4x3 factor grid for (2^3)^4 = 2^12, coefficient power rays
   for (3x^4y^2)^3 = 27x^12y^6, multi-variable expressions, worked example (8m^5*3m^2)/6m^4 = 4m^3,
   and MAD-SPM same-base warning. */
scene('laws', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('trig'); d.who('slope');

  /* 1. Base & index anatomy card */
  const defG = G(d.fg);
  E('rect', { x: -340, y: -155, width: 680, height: 310, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, defG);
  const dTab = chip(defG, 'INDEX NOTATION', { size: 22, fill: '#B45309', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(dTab, -210, -155, 1, -2);
  T(defG, -150, 26, '2', { size: 112, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(defG, -92, -32, '3', { size: 64, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(defG, 118, 8, '=  2 × 2 × 2  =  8', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(defG, -175, 96, 'BASE (factor)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(defG, -35, -96, 'INDEX / EXPONENT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(defG, 115, 96, 'Counts repeated factors!', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 2. Multiply factor tiles: 2^3 * 2^4 = 2^7 */
  const mulG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, mulG);
  T(mulG, 0, -124, 'MULTIPLY SAME BASE  →  ADD INDICES', { size: 25, weight: 800, anchor: 'middle', fill: YM9.sky });
  const mLeft = [], mRight = [];
  for (let k = 0; k < 3; k++) {
    const b = G(mulG);
    E('rect', { x: -25, y: -27, width: 50, height: 54, rx: 10, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 3 }, b);
    T(b, 0, 11, '2', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    mLeft.push(b);
  }
  const mTimes = T(mulG, -68, -22, '×', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  for (let k = 0; k < 4; k++) {
    const b = G(mulG);
    E('rect', { x: -25, y: -27, width: 50, height: 54, rx: 10, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 3 }, b);
    T(b, 0, 11, '2', { size: 32, weight: 800, anchor: 'middle', fill: '#0F172A' });
    mRight.push(b);
  }
  T(mulG, 0, 58, '2³ × 2⁴  =  2³⁺⁴  =  2⁷   (NOT 4⁷!)', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mulG, 0, 118, 'Law:  aᵐ × aⁿ = aᵐ⁺ⁿ   ·   x⁴ × x³ = x⁷', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 3. Divide cancellation tiles: y^9 / y^2 = y^7 */
  const divG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, divG);
  T(divG, 0, -124, 'DIVIDE SAME BASE  →  SUBTRACT INDICES', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cancels = [];
  for (let k = 0; k < 9; k++) {
    const x = -272 + k * 68;
    E('rect', { x: x - 22, y: -86, width: 44, height: 46, rx: 9, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, divG);
    T(divG, x, -54, 'y', { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    if (k < 2) cancels.push(E('line', { x1: x - 18, y1: -44, x2: x + 18, y2: -82, stroke: '#EF4444', 'stroke-width': 6, 'stroke-linecap': 'round' }, divG));
  }
  E('line', { x1: -305, y1: -24, x2: 305, y2: -24, stroke: '#FFFFFF', 'stroke-width': 4 }, divG);
  for (let k = 0; k < 2; k++) {
    const x = -272 + k * 68;
    E('rect', { x: x - 22, y: -10, width: 44, height: 46, rx: 9, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, divG);
    T(divG, x, 22, 'y', { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    cancels.push(E('line', { x1: x - 18, y1: 32, x2: x + 18, y2: -6, stroke: '#EF4444', 'stroke-width': 6, 'stroke-linecap': 'round' }, divG));
  }
  T(divG, 0, 88, 'y⁹ ÷ y²  =  y⁹⁻²  =  y⁷   (2 cancel out)', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(divG, 0, 138, 'Law:  aᵐ ÷ aⁿ  =  aᵐ⁻ⁿ', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. Power of a power 4x3 grid: (2^3)^4 = 2^12 */
  const powG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, powG);
  T(powG, 0, -134, 'POWER OF A POWER  →  MULTIPLY INDICES', { size: 25, weight: 800, anchor: 'middle', fill: YM9.violet });
  const pRows = [];
  for (let r = 0; r < 4; r++) {
    const rg = G(powG);
    const x0 = -280 + r * 155;
    E('rect', { x: x0 - 10, y: -92, width: 132, height: 96, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: YM9.violet, 'stroke-width': 2 }, rg);
    T(rg, x0 + 56, -64, '2³', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    for (let k = 0; k < 3; k++) {
      E('rect', { x: x0 + k * 39, y: -44, width: 32, height: 34, rx: 7, fill: '#8B5CF6', stroke: '#FFFFFF', 'stroke-width': 2 }, rg);
      T(rg, x0 + k * 39 + 16, -20, '2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    }
    pRows.push(rg);
  }
  T(powG, 0, 62, '(2³)⁴  =  2³ˣ⁴  =  2¹²   (4 groups of 3)', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(powG, 0, 122, 'Law:  (aᵐ)ⁿ = aᵐⁿ   ·   (p³)⁵ = p¹⁵', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 5. Coefficient Blast card: (3x^4y^2)^3 = 27x^12y^6 */
  const coefG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, coefG);
  const cTab = chip(coefG, 'COEFFICIENT ALERT', { size: 22, fill: '#BE123C', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(cTab, -205, -185, 1, -2);
  T(coefG, 0, -124, '(ab)ⁿ = aⁿbⁿ  —  outer power hits EVERY factor!', { size: 24, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(coefG, -12, 0, '(  3   x⁴   y²  )³', { size: 50, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const r1 = arrow(coefG, 152, -46, -110, -48, { color: '#FFE45C', width: 4, bend: 54 });
  const r2 = arrow(coefG, 152, -44, -14, -48, { color: '#38BDF8', width: 4, bend: 36 });
  const r3 = arrow(coefG, 152, -42, 72, -48, { color: '#56D69B', width: 4, bend: 22 });
  const cMid = T(coefG, 0, 66, '3³  ·  (x⁴)³  ·  (y²)³', { size: 35, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cEnd = T(coefG, 0, 128, '=  27x¹²y⁶   (cube the 3 too!)', { size: 37, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 6. Multi-variable card */
  const cMulti = ym9Card(d.fg, '**Numbers & each letter separately:**\n4x³y² × 5x²y⁵  =  (4×5) x³⁺² y²⁺⁵  =  **20x⁵y⁷**\n18a⁶b³ ÷ 6a²b  =  (18÷6) a⁶⁻² b³⁻¹  =  **3a⁴b²**\nRemember: lone **b** means **b¹**!', { w: 720, size: 28, stroke: YM9.teal, tab: 'MULTI-VARIABLE', tabCol: '#0F766E', boldFill: '#FFE45C' });

  /* 7. Worked example steps */
  const cWork = ym9Steps(d.fg, 'SIMPLIFY  (8m⁵ × 3m²) / 6m⁴', [
    ['TOP FIRST', '8×3 = 24, m⁵⁺² = m⁷  →  **24m⁷**'],
    ['DIVIDE', '24 ÷ 6 = 4,  m⁷⁻⁴ = m³'],
    ['ANSWER', '**4m³**'],
  ], { w: 710, stroke: YM9.sky });

  /* 8. MAD-SPM & Same Base Only */
  const cSame = ym9Card(d.fg, '**MAD – SPM**  (Multiply Add · Divide Subtract · Power Multiply)\n**SAME BASE ONLY:**  Never merge **2³ × 3⁴** into 6⁷!\nAdding is NOT multiplying:  **2⁵ + 2⁵ = 2⁵(1+1) = 2⁶**', { w: 720, size: 28, stroke: '#EF4444', tab: 'SAME BASE ONLY', tabCol: '#DC2626', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mul') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('div') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('pow') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('coeff') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('multi') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('work') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('same') - 0.05, { conf: 'slope', cast: { slope: { x: 245, y: 455, s: 1.02, mood: 'annoyed' } } });

  d.pop(defG, at('def') + 0.06, end('def') + 0.2, 765, 375);
  d.pop(mulG, at('mul') + 0.06, end('mul') + 0.2, 765, 375);
  d.pop(divG, at('div') + 0.06, end('div') + 0.2, 765, 375);
  d.pop(powG, at('pow') + 0.06, end('pow') + 0.2, 765, 375);
  d.pop(coefG, at('coeff') + 0.06, end('coeff') + 0.2, 765, 375);
  d.pop(cMulti, at('multi') + 0.06, end('multi') + 0.2, 765, 365);
  d.pop(cWork, at('work') + 0.06, end('work') + 0.2, 765, 375);
  d.pop(cSame, at('same') + 0.06, end('same') + 0.4, 770, 375);

  return t => {
    d.upd(t);
    // Multiply tiles slide together smoothly
    const mp = P(t, mid('mul', 0.22), 0.7, ease);
    mLeft.forEach((b, k) => tr(b, lerp(-285 + k * 66, -198 + k * 66, mp), -34));
    mRight.forEach((b, k) => tr(b, lerp(2 + k * 66, 0 + k * 66, mp), -34));
    op(mTimes, 1 - mp);
    // Division cancellation slashes
    const dp = P(t, mid('div', 0.25), 0.55, linear);
    cancels.forEach(c => op(c, dp));
    // Power of power 4 groups appear sequentially
    pRows.forEach((rg, i) => op(rg, P(t, at('pow') + 0.15 + i * 0.22, 0.35, pop)));
    // Coefficient rays shoot out
    const cp = P(t, mid('coeff', 0.22), 0.55, ease);
    r1.set(cp); r2.set(cp); r3.set(cp);
    op(cMid, P(t, mid('coeff', 0.45), 0.35, linear));
    op(cEnd, P(t, mid('coeff', 0.65), 0.35, pop));
    // Worked example steps
    cWork.step(1 + 2.5 * P(t, at('work') + 0.2, Math.max(0.8, end('work') - at('work') - 0.5), linear));
  };
});
