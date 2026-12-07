/* Scene 4: Factorising: HCF, quadratics & DOTS.
   Factorising definition & HCF rule -> Single-bracket HCF 12x^3y - 18x^2y^2 = 6x^2y(2x - 3y) + complete check ->
   SHOWPIECE 1: Monic quadratic bidirectional sum/product bridge (x+3)(x+5) <-> x^2+8x+15 & x^2+11x+24 ->
   Sign Detective 3-case table ->
   SHOWPIECE 2: Animated factor-pair scanner for x^2 - 3x - 28 = (x-7)(x+4) ->
   DOTS in reverse + HCF first (2x^2 - 18) -> Sum of two squares warning (x^2 + 9). */
scene('factorise', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('slope');

  // 1. Factorising definition + HCF rule
  const cDef = ym9Card(d.fg,
    '**FACTORISING  =  REVERSE OF EXPANDING**\nRewrite a sum or difference as a **product of factors**.\nAlways pull out the **Highest Common Factor (HCF)**:\n•  Largest number dividing EVERY term\n•  **Lowest shared power** of every common letter!',
    { w: 700, size: 25, stroke: YM9.violet, tab: 'STEP 1 · HCF FIRST', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // 2. Single-bracket HCF worked example + partial trap
  const hcfG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hcfG);
  T(hcfG, 0, -152, 'SINGLE-BRACKET FACTORISING (HCF)', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(hcfG, 0, -96, '12x³y  −  18x²y²', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -316, y: -62, width: 196, height: 64, rx: 10, fill: 'rgba(56,189,248,0.2)', stroke: YM9.sky, 'stroke-width': 2.5 }, hcfG);
  T(hcfG, -218, -22, 'HCF(12,18) = 6', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: -98, y: -62, width: 196, height: 64, rx: 10, fill: 'rgba(86,214,155,0.2)', stroke: YM9.good, 'stroke-width': 2.5 }, hcfG);
  T(hcfG, 0, -22, 'Lowest x:  x²', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: 120, y: -62, width: 196, height: 64, rx: 10, fill: 'rgba(167,139,250,0.2)', stroke: YM9.violet, 'stroke-width': 2.5 }, hcfG);
  T(hcfG, 218, -22, 'Lowest y:  y', { size: 20, weight: 800, anchor: 'middle', fill: YM9.violet });
  T(hcfG, 0, 50, '=   6x²y ( 2x − 3y )  ✓', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -310, y1: 82, x2: 310, y2: 82, stroke: '#475569', 'stroke-width': 2 }, hcfG);
  T(hcfG, 0, 122, 'Factorise COMPLETELY:  6x² + 12x  =  6x(x + 2) ✓', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hcfG, 0, 158, '✗  Don’t stop at 3(2x² + 4x) or x(6x + 12)!', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. SHOWPIECE 1: Monic Quadratics sum & product bridge
  const monG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, monG);
  T(monG, 0, -152, 'MONIC QUADRATICS:   x² + bx + c  =  (x + p)(x + q)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(monG, 0, -96, '(x + 3)(x + 5)   ⇄   x² + 8x + 15', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Sum & Product badges
  E('rect', { x: -308, y: -56, width: 290, height: 78, rx: 12, fill: 'rgba(56,189,248,0.2)', stroke: YM9.sky, 'stroke-width': 2.5 }, monG);
  T(monG, -163, -24, 'ADD TO  b', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(monG, -163, 8, '3 + 5 = 8', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 18, y: -56, width: 290, height: 78, rx: 12, fill: 'rgba(86,214,155,0.2)', stroke: YM9.good, 'stroke-width': 2.5 }, monG);
  T(monG, 163, -24, 'MULTIPLY TO  c', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(monG, 163, 8, '3 × 5 = 15', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Reverse example reveals mid-line
  const revG = G(monG);
  E('rect', { x: -308, y: 46, width: 616, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: YM9.gold, 'stroke-width': 3 }, revG);
  T(revG, 0, 86, 'Reverse:  x² + 11x + 24', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(revG, 0, 128, '3 × 8 = 24  &  3 + 8 = 11   ⇒   (x + 3)(x + 8) ✓', { size: 25, weight: 800, anchor: 'middle', fill: YM9.good });

  // 4. Sign Detective Guide (3 rows)
  const sgnSt = ym9Steps(d.fg, 'SIGN DETECTIVE GUIDE FOR  x² + bx + c', [
    ['c>0, b>0', 'Both **+**:  x² + 7x + 12 = **(x + 3)(x + 4)**'],
    ['c>0, b<0', 'Both **−**:  x² − 7x + 12 = **(x − 3)(x − 4)**'],
    ['c < 0', 'One **+**, one **−** (bigger takes **b**’s sign!)'],
    ['EXAMPLE', 'x² − 2x − 15  =  **(x − 5)(x + 3)**  (−5+3 = −2)'],
  ], { w: 720, stroke: YM9.sky });

  // 5. SHOWPIECE 2: Animated factor-pair scanner for x^2 - 3x - 28
  const scanG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, scanG);
  T(scanG, 0, -152, 'FACTORISE:   x² − 3x − 28', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scanG, 0, -112, 'Need two integers:  Product = −28   ·   Sum = −3', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const r1 = G(scanG), r2 = G(scanG), r3 = G(scanG);
  const drawRow = (rg, y, pair, sum, ok) => {
    E('rect', { x: -306, y: y - 26, width: 612, height: 52, rx: 12, fill: ok ? 'rgba(34,197,94,0.22)' : 'rgba(30,41,59,0.9)', stroke: ok ? YM9.good : '#475569', 'stroke-width': ok ? 3.5 : 2 }, rg);
    T(rg, -264, y + 8, pair, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(rg, 18, y + 8, sum, { size: 24, weight: 800, fill: ok ? YM9.good : '#FCA5A5' });
    T(rg, 274, y + 8, ok ? '✓ MATCH!' : '✗', { size: 24, weight: 800, anchor: 'end', fill: ok ? YM9.good : YM9.bad });
  };
  drawRow(r1, -56, '1  and  −28', 'Sum = −27', false);
  drawRow(r2, 10, '2  and  −14', 'Sum = −12', false);
  drawRow(r3, 76, '4  and  −7', 'Sum = −3', true);
  const ans28 = T(scanG, 0, 152, '=  (x − 7)(x + 4)    (Check: x² + 4x − 7x − 28 ✓)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. DOTS in reverse + HCF first
  const dotsR = ym9Steps(d.fg, 'DOTS IN REVERSE:   a² − b² = (a + b)(a − b)', [
    ['BASIC', 'x² − 49  =  **(x + 7)(x − 7)**'],
    ['COEFFS', '9y² − 25  =  **(3y + 5)(3y − 5)**'],
    ['HCF FIRST', '2x² − 18  =  2(x² − 9)  =  **2(x + 3)(x − 3)**'],
  ], { w: 720, stroke: YM9.gold });

  // 7. Warning: Sum of two squares x^2 + 9
  const cSum = ym9Compare(d.fg,
    { title: 'x² − 9  (MINUS) ✓', col: YM9.good, body: 'Difference of Two Squares:\n**x² − 9 = (x + 3)(x − 3)**\nMiddle terms cancel:\n+3x − 3x = 0!' },
    { title: 'x² + 9  (PLUS) ✗', col: YM9.bad, body: 'Sum of two squares:\n**(x + 3)² = x² + 6x + 9**\n**(x − 3)² = x² − 6x + 9**\nDoes NOT factorise over reals!' },
    { w: 720 });

  /* shots */
  d.shot(0, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('hcfex') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('monic') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('signs') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('work28') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('dotsrev') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('sumsq') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'annoyed' } } });

  d.pop(cDef, at('hcf') + 0.06, end('hcf') + 0.15, 775, 385);
  d.pop(hcfG, at('hcfex') + 0.06, end('hcfex') + 0.15, 765, 390);
  d.pop(monG, at('monic') + 0.06, end('monic') + 0.15, 765, 390);
  d.pop(sgnSt, at('signs') + 0.06, end('signs') + 0.15, 765, 390);
  d.pop(scanG, at('work28') + 0.06, end('work28') + 0.15, 765, 390);
  d.pop(dotsR, at('dotsrev') + 0.06, end('dotsrev') + 0.15, 765, 390);
  d.pop(cSum, at('sumsq') + 0.06, Infinity, 775, 390);

  return t => {
    d.upd(t);
    op(revG, P(t, mid('monic', 0.48), 0.35, linear));
    sgnSt.step(1 + 3 * P(t, at('signs') + 0.2, Math.max(1.8, end('signs') - at('signs') - 0.6), linear));
    op(r1, P(t, mid('work28', 0.22), 0.25, linear));
    op(r2, P(t, mid('work28', 0.40), 0.25, linear));
    op(r3, P(t, mid('work28', 0.58), 0.25, linear));
    op(ans28, P(t, mid('work28', 0.72), 0.3, linear));
    dotsR.step(1 + 2 * P(t, at('dotsrev') + 0.2, Math.max(1.8, end('dotsrev') - at('dotsrev') - 0.6), linear));
  };
});
