/* Scene 4: Standard form: large, small & ordering. Earth-Sun & red blood cell scale pair,
   Standard Form Anatomy banner (A * 10^n, 1 <= A < 10, integer n), Slope's bouncer gate audit,
   animated decimal-point hopper for 470,000 -> 4.7x10^5 and 0.00047 -> 4.7x10^-4,
   reverse conversion 5.04x10^4 = 50,400, and negative-power ordering thermometer. */
scene('standard', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  /* 1. Earth-Sun & Red Blood Cell scale pair */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -155, width: 710, height: 310, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, hookG);
  E('rect', { x: -332, y: -130, width: 318, height: 260, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: YM9.gold, 'stroke-width': 2.5 }, hookG);
  T(hookG, -173, -84, 'EARTH TO SUN', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hookG, -173, -24, '150,000,000 km', { size: 28, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(hookG, -173, 46, '1.5 × 10⁸ km', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hookG, -173, 98, 'Huge → positive power', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 14, y: -130, width: 318, height: 260, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: YM9.rose, 'stroke-width': 2.5 }, hookG);
  T(hookG, 173, -84, 'RED BLOOD CELL', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(hookG, 173, -24, '0.0000075 m', { size: 28, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(hookG, 173, 46, '7.5 × 10⁻⁶ m', { size: 36, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(hookG, 173, 98, 'Tiny → negative power', { size: 20, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  /* 2. Standard Form Anatomy Banner */
  const defG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, defG);
  const dTab = chip(defG, 'STANDARD FORM (SCIENTIFIC NOTATION)', { size: 20, fill: '#B45309', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(dTab, -105, -175, 1, -1.5);
  T(defG, -110, -28, 'A', { size: 86, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(defG, -12, -28, '×', { size: 64, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(defG, 108, -28, '10ⁿ', { size: 86, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -322, y: 12, width: 292, height: 84, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: YM9.sky, 'stroke-width': 2.5 }, defG);
  T(defG, -176, 48, '1 ≤ A < 10', { size: 28, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(defG, -176, 80, 'At least 1, under 10', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 24, y: 12, width: 298, height: 84, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, defG);
  T(defG, 173, 48, 'n = integer', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(defG, 173, 80, 'Order of magnitude (scale)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(defG, 0, 140, 'Note: 0 cannot be written in standard form (A must be ≥ 1).', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. Slope's 1 <= A < 10 Gate Check */
  const audG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, audG);
  T(audG, 0, -138, 'GATE CHECK: IS  1 ≤ A < 10 ?', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const audRows = [
    ['4.7 × 10⁵', 'VALID  ✓', '#56D69B', '1 ≤ 4.7 < 10'],
    ['12.5 × 10⁴', 'FIX → 1.25 × 10⁵', '#FF6B6B', '12.5 is ≥ 10'],
    ['0.82 × 10⁻³', 'FIX → 8.2 × 10⁻⁴', '#FF6B6B', '0.82 is < 1'],
  ];
  const audEls = audRows.map(([expr, res, col, why], i) => {
    const rg = G(audG);
    const y = -68 + i * 96;
    E('rect', { x: -322, y: y - 34, width: 644, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -296, y + 10, expr, { size: 28, weight: 800, fill: '#FFFFFF' });
    T(rg, -35, y + 10, res, { size: 26, weight: 800, fill: col });
    T(rg, 300, y + 8, why, { size: 20, weight: 600, anchor: 'end', fill: '#CBD5E1', font: FB });
    return rg;
  });

  /* 4. Large Number Decimal-Point Hopper: 470,000 -> 4.7 x 10^5 */
  const lgG = G(d.fg);
  E('rect', { x: -355, y: -180, width: 710, height: 360, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, lgG);
  T(lgG, 0, -130, 'LARGE NUMBER (≥ 10)  →  POSITIVE POWER', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lgDigits = ['4', '7', '0', '0', '0', '0'];
  lgDigits.forEach((ch, k) => {
    const x = -205 + k * 82;
    E('rect', { x: x - 30, y: -74, width: 60, height: 68, rx: 12, fill: k < 2 ? 'rgba(56,189,248,0.22)' : 'rgba(255,255,255,0.08)', stroke: k < 2 ? YM9.sky : '#475569', 'stroke-width': 2.5 }, lgG);
    T(lgG, x, -26, ch, { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // 5 jump arcs left from x=246 to x=-164 (step 82)
  const lgArcs = [];
  for (let k = 0; k < 5; k++) {
    const x1 = 246 - k * 82, x2 = x1 - 82, xm = (x1 + x2) / 2;
    lgArcs.push(E('path', { d: `M${x1},8 Q${xm},46 ${x2},8`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, lgG));
  }
  const lgDot = E('circle', { cx: 246, cy: -8, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, lgG);
  T(lgG, 0, 74, '5 jumps left   →   4.7 × 10⁵', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lgG, 0, 128, 'Watch out: 470,000 has 4 zeros, NOT 5 — count jumps!', { size: 22, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  /* 5. Small Number Decimal-Point Hopper: 0.00047 -> 4.7 x 10^-4 */
  const smG = G(d.fg);
  E('rect', { x: -355, y: -180, width: 710, height: 360, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, smG);
  T(smG, 0, -130, 'TINY NUMBER (0 to 1)  →  NEGATIVE POWER', { size: 24, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const smDigits = ['0', '0', '0', '0', '4', '7'];
  smDigits.forEach((ch, k) => {
    const x = -205 + k * 82;
    E('rect', { x: x - 30, y: -74, width: 60, height: 68, rx: 12, fill: k < 4 ? 'rgba(245,183,49,0.2)' : 'rgba(56,189,248,0.22)', stroke: k < 4 ? YM9.gold : YM9.sky, 'stroke-width': 2.5 }, smG);
    T(smG, x, -26, ch, { size: 42, weight: 800, anchor: 'middle', fill: k < 4 ? '#FFE45C' : '#FFFFFF' });
  });
  // 4 jump arcs right from x=-164 to x=164 (step 82)
  const smArcs = [];
  for (let k = 0; k < 4; k++) {
    const x1 = -164 + k * 82, x2 = x1 + 82, xm = (x1 + x2) / 2;
    smArcs.push(E('path', { d: `M${x1},8 Q${xm},46 ${x2},8`, fill: 'none', stroke: '#F06A8A', 'stroke-width': 4, 'stroke-linecap': 'round' }, smG));
  }
  const smDot = E('circle', { cx: -164, cy: -8, r: 10, fill: '#F06A8A', stroke: '#0F172A', 'stroke-width': 3 }, smG);
  T(smG, 0, 74, '4 jumps right   →   4.7 × 10⁻⁴', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(smG, 0, 128, 'Sanity check: 4 leading zeros in total (still POSITIVE!)', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 6. Reverse conversion card */
  const cBack = ym9Card(d.fg, '**Standard Form → Ordinary Number:**\n5.04 × 10⁴  =  5.04 × 10,000\nHop decimal **4** places right (add zero scaffolding):\n5 . 0 4 0 0   →   **50,400**  ✓', { w: 710, size: 29, stroke: YM9.sky, tab: 'CONVERTING BACK', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* 7. Ordering Ladder + Temperature Gauge (persists across ord1 & ord2) */
  const ordG = G(d.fg);
  E('rect', { x: -360, y: -205, width: 720, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, ordG);
  T(ordG, 0, -160, 'ORDERING: COMPARE POWERS OF 10 FIRST!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini thermometer on left of card
  E('rect', { x: -340, y: -120, width: 178, height: 295, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: YM9.sky, 'stroke-width': 2 }, ordG);
  T(ordG, -251, -88, 'EXPONENT', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(ordG, -251, -62, 'SCALE', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(ordG, -238, -12, '−2 (warm)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ordG, -238, 54, '−3', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ordG, -238, 120, '−4 (cold)', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  arrow(ordG, -322, 126, -322, -24, { color: '#56D69B', width: 4 });
  // Ordered rows on right
  const oItems = [
    ['1st (smallest)', '9.1 × 10⁻⁴', '#FF6B6B'],
    ['2nd (tie −3)', '3.8 × 10⁻³', '#FFE45C'],
    ['3rd (tie −3)', '4.2 × 10⁻³', '#FFE45C'],
    ['4th (largest)', '1.5 × 10⁻²', '#56D69B'],
  ];
  const oEls = oItems.map(([tag, val, col], i) => {
    const rg = G(ordG);
    const y = -98 + i * 74;
    E('rect', { x: -145, y: y - 28, width: 482, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -122, y + 8, tag, { size: 21, weight: 800, fill: col });
    T(rg, 315, y + 10, val, { size: 30, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    return rg;
  });
  const qGuess = ym9Card(ordG, 'Challenge: Order **3.8×10⁻³**, **9.1×10⁻⁴**, **4.2×10⁻³**, **1.5×10⁻²**\nQuad asks: "Isn\'t **9.1 × 10⁻⁴** biggest?"', { w: 486, size: 23, stroke: YM9.violet, boldFill: '#FFE45C' });
  tr(qGuess, 96, 30);

  d.shot(0, { set: 'stage', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('def') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('audit') - 0.05, { conf: 'slope', cast: { slope: { x: 245, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('large') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('small') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('back') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ord1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('ord2') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(hookG, at('hook') + 0.05, end('hook') + 0.2, 765, 375);
  d.pop(defG, at('def') + 0.06, end('def') + 0.2, 765, 375);
  d.pop(audG, at('audit') + 0.06, end('audit') + 0.2, 770, 375);
  d.pop(lgG, at('large') + 0.06, end('large') + 0.2, 765, 375);
  d.pop(smG, at('small') + 0.06, end('small') + 0.2, 765, 375);
  d.pop(cBack, at('back') + 0.06, end('back') + 0.2, 765, 365);
  d.pop(ordG, at('ord1') + 0.06, end('ord2') + 0.4, 765, 375);

  return t => {
    d.upd(t);
    // Gate audit rows appear sequentially
    audEls.forEach((el, i) => op(el, P(t, at('audit') + 0.15 + i * 1.6, 0.35, pop)));
    // Large decimal hopper (5 hops left)
    const lp = P(t, mid('large', 0.15), 2.2, linear) * 5;
    const lStep = Math.min(5, lp);
    const li = Math.min(4, Math.floor(lStep)), lf = lStep - li;
    const lX = lStep >= 5 ? -164 : lerp(246 - li * 82, 246 - (li + 1) * 82, lf);
    const lY = lStep >= 5 ? -8 : -8 + Math.sin(lf * Math.PI) * 32;
    attr(lgDot, 'cx', lX); attr(lgDot, 'cy', lY);
    lgArcs.forEach((a, k) => op(a, clamp(lp - k)));
    // Small decimal hopper (4 hops right)
    const sp = P(t, mid('small', 0.15), 2.0, linear) * 4;
    const sStep = Math.min(4, sp);
    const si = Math.min(3, Math.floor(sStep)), sf = sStep - si;
    const sX = sStep >= 4 ? 164 : lerp(-164 + si * 82, -164 + (si + 1) * 82, sf);
    const sY = sStep >= 4 ? -8 : -8 + Math.sin(sf * Math.PI) * 32;
    attr(smDot, 'cx', sX); attr(smDot, 'cy', sY);
    smArcs.forEach((a, k) => op(a, clamp(sp - k)));
    // Ordering reveal on ord2
    const inOrd2 = t >= at('ord2') - 0.05;
    op(qGuess, inOrd2 ? 0 : 1);
    oEls.forEach((el, i) => op(el, inOrd2 ? P(t, at('ord2') + 0.25 + i * 0.75, 0.35, pop) : 0));
  };
});
