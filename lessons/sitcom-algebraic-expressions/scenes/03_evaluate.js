/* Scene 3: Indices, negatives & BIDMAS.
   Calculator clash -3^2 = -9 vs (-3)^2 = +9 + BIDMAS precedence ->
   SHOWPIECE 1: "Bracket Before You Bake!" empty brackets () dropping (-4) ->
   x = -4 table (even -> +, odd -> -, 3x^2 vs (3x)^2) ->
   SHOWPIECE 2: Four Classic Pairs comparison at x = -3 (-x^2 vs (-x)^2, 2x^2 vs (2x)^2) ->
   Fractions & Power of Zero -> Worked Quadratic 3x^2 - 5x - 4 at x = -2 ->
   Worked Cubes & Brackets a^3 - 2b^2 + (ab)^2 at a = -2, b = 3 + game physics s = ut + 1/2at^2. */
scene('evaluate', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Calculator clash: -3^2 vs (-3)^2
  const calcG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.bad, 'stroke-width': 4 }, calcG);
  T(calcG, 0, -152, 'CALCULATOR CLASH:   WHY DOES  −3²  GIVE  −9?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left calculator screen
  E('rect', { x: -322, y: -112, width: 300, height: 196, rx: 16, fill: '#1E293B', stroke: YM9.bad, 'stroke-width': 3.5 }, calcG);
  T(calcG, -172, -74, 'NO BRACKETS', { size: 20, weight: 800, anchor: 'middle', fill: YM9.bad });
  E('rect', { x: -294, y: -54, width: 244, height: 54, rx: 8, fill: '#0F172A' }, calcG);
  T(calcG, -172, -16, '−3²  =  −9', { size: 32, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(calcG, -172, 34, 'Means  −(3²)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(calcG, -172, 66, 'Squares 3 FIRST!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right calculator screen
  E('rect', { x: 22, y: -112, width: 300, height: 196, rx: 16, fill: '#1E293B', stroke: YM9.good, 'stroke-width': 3.5 }, calcG);
  T(calcG, 172, -74, 'WITH BRACKETS', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: 50, y: -54, width: 244, height: 54, rx: 8, fill: '#0F172A' }, calcG);
  T(calcG, 172, -16, '(−3)²  =  +9', { size: 32, weight: 800, anchor: 'middle', fill: YM9.good });
  T(calcG, 172, 34, '(−3) × (−3)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(calcG, 172, 66, 'Squares the minus too!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // BIDMAS bar
  E('rect', { x: -322, y: 106, width: 644, height: 64, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: YM9.gold, 'stroke-width': 2.5 }, calcG);
  T(calcG, 0, 146, 'BIDMAS:  Indices beat unary minus AND multiplication!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. SHOWPIECE 1: "Bracket Before You Bake!"
  const bakeG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, bakeG);
  T(bakeG, 0, -140, 'GOLDEN RULE:   BRACKET BEFORE YOU BAKE!', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(bakeG, -220, -64, '1. Start:', { size: 22, weight: 800, anchor: 'end', fill: '#94A3B8' });
  T(bakeG, -192, -64, '3x²  −  5x', { size: 36, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  T(bakeG, -220, 12, '2. Swap x:', { size: 22, weight: 800, anchor: 'end', fill: YM9.sky });
  T(bakeG, -192, 12, '3(', { size: 36, weight: 800, anchor: 'start', fill: YM9.sky });
  T(bakeG, -78, 12, ')² − 5(', { size: 36, weight: 800, anchor: 'start', fill: YM9.sky });
  T(bakeG, 128, 12, ')', { size: 36, weight: 800, anchor: 'start', fill: YM9.sky });
  // Dropping (-4) chips cleanly centered inside each bracket slot!
  const drop1 = T(bakeG, -116, 12, '−4', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const drop2 = T(bakeG, 88, 12, '−4', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bakeG, -220, 92, '3. Evaluate:', { size: 22, weight: 800, anchor: 'end', fill: YM9.good });
  const evalT = T(bakeG, -192, 92, 'Powers first, then multiply!', { size: 28, weight: 800, anchor: 'start', fill: YM9.good });
  T(bakeG, 0, 150, 'NEVER drop a bare negative number next to a power!', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. Testing x = -4 (even vs odd powers + 3x^2 vs (3x)^2)
  const at4St = ym9Steps(d.fg, 'TESTING  x = −4   (EVEN → +  ·  ODD → −)', [
    ['x²', '(−4)² = (−4)(−4) = **+16**  (even → +)'],
    ['x³', '(−4)³ = (−4)(−4)(−4) = **−64**  (odd → −)'],
    ['−x²', '−(−4)² = −(16) = **−16**'],
    ['3x²', '3(−4)² = 3 × 16 = **48**  (NOT 144!)'],
    ['(3x)²', '(3 × (−4))² = (−12)² = **144**'],
  ], { w: 720, stroke: YM9.violet });

  // 4. SHOWPIECE 2: Four Classic Pairs at x = -3 (exact guide.ts SVG layout!)
  const pairG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, pairG);
  T(pairG, 0, -152, 'BRACKETS CHANGE EVERYTHING!   (LET  x = −3)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left panel: -x^2 vs (-x)^2
  E('rect', { x: -332, y: -120, width: 318, height: 244, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2 }, pairG);
  T(pairG, -173, -88, 'NEGATION vs SQUARING', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: -314, y: -70, width: 282, height: 82, rx: 10, fill: '#0F172A', stroke: YM9.bad, 'stroke-width': 2.5 }, pairG);
  T(pairG, -173, -38, '−x²  =  −(x²)', { size: 23, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(pairG, -173, -6, '= −((−3)²) = −9', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -314, y: 26, width: 282, height: 82, rx: 10, fill: '#0F172A', stroke: YM9.good, 'stroke-width': 2.5 }, pairG);
  T(pairG, -173, 58, 'x²  &  (−x)²', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(pairG, -173, 90, '(−3)² = (+3)² = +9', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Right panel: 2x^2 vs (2x)^2
  E('rect', { x: 14, y: -120, width: 318, height: 244, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2 }, pairG);
  T(pairG, 173, -88, 'COEFFICIENT vs BRACKETS', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  E('rect', { x: 32, y: -70, width: 282, height: 82, rx: 10, fill: '#0F172A', stroke: YM9.gold, 'stroke-width': 2.5 }, pairG);
  T(pairG, 173, -38, '2x²  =  2 × (x²)', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(pairG, 173, -6, '= 2 × (−3)² = 18', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 32, y: 26, width: 282, height: 82, rx: 10, fill: '#0F172A', stroke: YM9.good, 'stroke-width': 2.5 }, pairG);
  T(pairG, 173, 58, '(2x)²  =  4x²', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(pairG, 173, 90, '= (2 × (−3))² = 36', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pairG, 0, 158, 'Power sticks ONLY to the symbol or bracket directly to its left!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Fractions & Power of Zero (ym9Compare)
  const fzCmp = ym9Compare(d.fg,
    { title: 'NEGATIVE FRACTIONS', col: YM9.sky, body: 'Let **x = −½**:\nSquare top & bottom!\n**(−½)²  =  +¼**\n**(−½)³  =  −⅛**' },
    { title: 'POWER OF ZERO', col: YM9.gold, body: 'Non-zero base to **0** = **1**:\n**(−5)⁰  =  1**\nWatch bare minus:\n**−5⁰  =  −(5⁰)  =  −1**' },
    { w: 720 });

  // 6. Worked Quadratic 3x^2 - 5x - 4 at x = -2
  const qSubSt = ym9Steps(d.fg, 'EVALUATE  3x² − 5x − 4   AT  x = −2', [
    ['1. BRACKET', '3**(−2)**² − 5**(−2)** − 4'],
    ['2. POWER', '(−2)² = **4**  →  3(4) − 5(−2) − 4'],
    ['3. MULTIPLY', '3×4 = **12**,  −5×(−2) = **+10**'],
    ['4. COMBINE', '12 + 10 − 4  =  **18 ✓**'],
  ], { w: 710, stroke: YM9.good });

  // 7. Worked Cubes & Brackets + Game Physics
  const cCube = ym9Card(d.fg,
    '**EVALUATE  a³ − 2b² + (ab)²   AT  a = −2,  b = 3:**\n•  Bracket:  **(−2)³ − 2(3)² + ((−2)(3))²**\n•  Powers:  **−8 − 2(9) + (−6)²  =  −8 − 18 + 36  =  10 ✓**\n•  Game physics:  **s = ut + ½at²** — one sign slip flies you backwards!',
    { w: 710, size: 24, stroke: YM9.sky, tab: 'CUBES & PHYSICS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { slope: { x: 205, y: 455, s: 0.96, mood: 'annoyed' } } })
    .shot(at('bake') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('at4') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('pairs') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('fraczero') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('quadsub') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('cubesub') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } });

  d.pop(calcG, at('calc') + 0.06, end('calc') + 0.15, 765, 390);
  d.pop(bakeG, at('bake') + 0.06, end('bake') + 0.15, 765, 390);
  d.pop(at4St, at('at4') + 0.06, end('at4') + 0.15, 765, 390);
  d.pop(pairG, at('pairs') + 0.06, end('pairs') + 0.15, 765, 390);
  d.pop(fzCmp, at('fraczero') + 0.06, end('fraczero') + 0.15, 775, 390);
  d.pop(qSubSt, at('quadsub') + 0.06, end('quadsub') + 0.15, 765, 390);
  d.pop(cCube, at('cubesub') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    const dp = P(t, mid('bake', 0.35), 0.55, pop);
    op(drop1, clamp(dp * 2)); tr(drop1, 0, lerp(-56, 0, clamp(dp)));
    op(drop2, clamp(dp * 2)); tr(drop2, 0, lerp(-56, 0, clamp(dp)));
    op(evalT, P(t, mid('bake', 0.65), 0.3, linear));
    at4St.step(1 + 4 * P(t, at('at4') + 0.2, Math.max(2.0, end('at4') - at('at4') - 0.6), linear));
    qSubSt.step(1 + 3 * P(t, at('quadsub') + 0.2, Math.max(1.6, end('quadsub') - at('quadsub') - 0.6), linear));
  };
});
