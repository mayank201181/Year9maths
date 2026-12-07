/* Scene 2: Decimal multipliers & compound change.
   Showpiece 1: £100 jacket animated round-trip bars (+20% -> £120, -20% -> £96, -4% net),
   Multiplier build formula & table, Quad's factorising proof x(1 + r/100),
   Trig's single-digit trap (+5% -> 1.05 not 1.5), Compound change m^n,
   Showpiece 2: Animated £450 bicycle depreciation curve over 3 years -> £306.66 (+ scooter £433.50),
   Consecutive multipliers (+10% then -15% = 0.935). */
scene('multipliers', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('mr_goh'); d.who('slope'); d.who('trig'); d.who('zoe'); d.who('quad');

  // Showpiece 1: £100 Jacket Round-Trip Bar Model
  const jktG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, jktG);
  T(jktG, 0, -158, 'THE £100 JACKET:  +20%  THEN  −20%', { size: 26, weight: 800, anchor: 'middle', fill: YM9.gold });
  const jBars = [
    ['Start', '£100', 100 / 120, YM9.sky, -82, '100%'],
    ['+20%', '£120  (+£20)', 120 / 120, YM9.gold, -6, '× 1.2'],
    ['−20%', '£96  (−£24!)', 96 / 120, YM9.rose, 70, '× 0.8'],
  ].map(([lbl, val, frac, col, y, mult]) => {
    T(jktG, -325, y + 10, lbl, { size: 24, weight: 800, fill: '#FFFFFF' });
    E('rect', { x: -220, y: y - 20, width: 360, height: 42, rx: 10, fill: '#1E293B', stroke: '#334155', 'stroke-width': 2 }, jktG);
    const bar = E('rect', { x: -220, y: y - 20, width: 0, height: 42, rx: 10, fill: col }, jktG);
    const mTxt = T(jktG, -206, y + 8, mult, { size: 20, weight: 800, fill: '#0F172A' });
    const vTxt = T(jktG, 155, y + 10, val, { size: 24, weight: 800, fill: col });
    return { bar, mTxt, vTxt, targetW: 360 * frac };
  });
  const jktFoot = T(jktG, 0, 158, '1.2  ×  0.8  =  0.96   →   4% decrease overall!', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cBuild = ym9Compare(d.fg,
    { title: 'INCREASE BY r%', body: 'New % = **(100 + r)%**\nMultiplier:\n**m = 1 + r/100**\n(always > 1)', col: YM9.good },
    { title: 'DECREASE BY r%', body: 'New % = **(100 − r)%**\nMultiplier:\n**m = 1 − r/100**\n(always < 1)', col: YM9.rose },
    { w: 700 });

  // Multiplier table card
  const tabG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, tabG);
  T(tabG, 0, -148, 'BUILDING DECIMAL MULTIPLIERS  (100% = 1)', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  const tRows = [
    ['Increase by 18%', '118%', '× 1.18', YM9.good],
    ['Increase by 4.5%', '104.5%', '× 1.045', YM9.good],
    ['Decrease by 15%', '85%', '× 0.85', YM9.rose],
    ['Decrease by 3.2%', '96.8%', '× 0.968', YM9.rose],
  ].map(([chg, pc, mult, col], i) => {
    const r = G(tabG), y = -82 + i * 74;
    tr(r, 0, y);
    E('rect', { x: -315, y: -25, width: 630, height: 54, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -290, 9, chg, { size: 24, weight: 700, fill: '#FFFFFF' });
    T(r, 40, 9, pc, { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(r, 290, 9, mult, { size: 26, weight: 800, anchor: 'end', fill: col });
    return r;
  });

  const cWhy = ym9Card(d.fg, '**Why one multiplication works (factorise x!):**\nx  +  (r/100)x  =  **x(1 + r/100)**\nThat single factor **(1 + r/100)** IS the multiplier **m**!', { w: 690, size: 29, stroke: YM9.violet, tab: 'ALGEBRA PROOF', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  const cZero = ym9Card(d.fg, '**Single-Digit Percentage Trap:**\n✓  **+5%**  =  105%  =  **× 1.05**   (✗ NOT × 1.5 = +50%!)\n✓  **−4%**  =   96%  =  **× 0.96**   (✗ NOT × 0.6 = −40%!)', { w: 700, size: 28, stroke: '#EF4444', tab: 'WATCH THE ZERO!', tabCol: '#DC2626', boldFill: '#56D69B' });
  const zeroStamp = ym9Stamp(d.fg, 'NOT 1.5!', '#EF4444');

  const cComp = ym9Card(d.fg, '**Compound (Repeated) Percentage Change:**\n**New Value  =  Original × mⁿ**   (for n periods)\nExample: **+10%/yr for 3 years**\n✓  **1.1³ = 1.331**  (**+33.1%**)   ·   ✗ NOT 3 × 10% = +30%!', { w: 710, size: 28, stroke: YM9.gold, tab: 'COMPOUND POWER', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece 2: Compound Depreciation Line Chart (£450 bicycle losing 12%/yr for 3 yrs)
  const chartG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, chartG);
  T(chartG, 0, -162, 'DEPRECIATION:  £450 BIKE LOSING 12%/YR  (× 0.88³)', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Axes
  E('line', { x1: -270, y1: 82, x2: 290, y2: 82, stroke: '#64748B', 'stroke-width': 3 }, chartG);
  E('line', { x1: -270, y1: -115, x2: -270, y2: 82, stroke: '#64748B', 'stroke-width': 3 }, chartG);
  // Points: Yr0 £450, Yr1 £396, Yr2 £348.48, Yr3 £306.66
  const pts = [
    [-230, -90, 'Yr 0', '£450'],
    [-70, -45, 'Yr 1', '£396'],
    [90, -5, 'Yr 2', '£348.48'],
    [250, 30, 'Yr 3', '£306.66'],
  ];
  const dPath = `M${pts[0][0]},${pts[0][1]} L${pts[1][0]},${pts[1][1]} L${pts[2][0]},${pts[2][1]} L${pts[3][0]},${pts[3][1]}`;
  const curve = E('path', { d: dPath, fill: 'none', stroke: YM9.sky, 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, chartG);
  const dots = pts.map(([x, y, yr, val], i) => {
    const g_ = G(chartG);
    E('circle', { cx: x, cy: y, r: 9, fill: i === 3 ? '#56D69B' : '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, g_);
    T(g_, x, y - 18, val, { size: 22, weight: 800, anchor: 'middle', fill: i === 3 ? '#56D69B' : '#FFFFFF' });
    T(g_, x, 112, yr, { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g_;
  });
  const scooterNote = T(chartG, 0, 166, 'Scooter check:  £600 × 0.85²  =  600 × 0.7225  =  £433.50', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cChain = ym9Card(d.fg, '**Combining Different Consecutive Changes:**\n**+10%** (× 1.10)  then  **−15%** (× 0.85)\nMultiply multipliers:  **1.10 × 0.85 = 0.935**\nOverall result:  **6.5% decrease**!', { w: 700, size: 28, stroke: YM9.good, tab: 'CHAIN MULTIPLIERS', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { slope: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('build') - 0.05, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'stage', cast: { zoe: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('why') - 0.05, { conf: 'quad', cast: { quad: { x: 245, y: 435, s: 1.02, mood: 'smug' } } })
    .shot(at('zero') - 0.05, { conf: 'trig', cast: { trig: { x: 245, y: 440, s: 1.02, mood: 'annoyed' } } })
    .shot(at('comp') - 0.05, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bike') - 0.05, { set: 'stage', cast: { slope: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('chain') - 0.05, { set: 'room', cast: { zoe: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(jktG, at('jacket') + 0.06, end('jacket') + 0.2, 760, 385);
  d.pop(cBuild, at('build') + 0.08, end('build') + 0.2, 760, 380);
  d.pop(tabG, at('table') + 0.06, end('table') + 0.2, 760, 385);
  d.pop(cWhy, at('why') + 0.08, end('why') + 0.2, 775, 375);
  d.pop(cZero, at('zero') + 0.08, end('zero') + 0.2, 775, 325);
  d.pop(cComp, at('comp') + 0.08, end('comp') + 0.2, 760, 380);
  d.pop(chartG, at('bike') + 0.06, end('bike') + 0.2, 760, 385);
  d.pop(cChain, at('chain') + 0.08, end('chain') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    jBars.forEach((b, i) => {
      const bp = P(t, mid('jacket', 0.06 + i * 0.2), 0.55, ease);
      attr(b.bar, 'width', b.targetW * bp);
      op(b.mTxt, bp > 0.4 ? 1 : 0);
      op(b.vTxt, P(t, mid('jacket', 0.14 + i * 0.2), 0.3, linear));
    });
    op(jktFoot, P(t, mid('jacket', 0.65), 0.35, pop));
    tRows.forEach((r, i) => op(r, P(t, mid('table', 0.04 + i * 0.2), 0.3, pop)));
    const zs = win(t, mid('zero', 0.45), end('zero') + 0.18, 0.15);
    op(zeroStamp, zs);
    if (zs > 0) { tr(zeroStamp, 775, 515); zeroStamp.set(P(t, mid('zero', 0.45), 0.35, linear)); }
    const cp = P(t, mid('bike', 0.1), 1.6, ease);
    attr(curve, 'stroke-dashoffset', (1 - cp).toFixed(4));
    dots.forEach((g_, i) => op(g_, P(t, mid('bike', 0.08 + i * 0.14), 0.28, pop)));
    op(scooterNote, P(t, mid('bike', 0.62), 0.35, linear));
  };
});
