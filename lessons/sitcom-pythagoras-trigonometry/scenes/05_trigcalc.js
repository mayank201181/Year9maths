/* Scene 5: Missing lengths & inverse trig.
   Calculator DEG mode check (D/DEG green vs RAD/GRAD crossed out + close brackets) ->
   SHOWPIECE 1: High -> Multiply (sin 30 = x/10 -> 5) vs Low -> Divide (sin 30 = 10/y -> 20) ->
   Worked 1(a) Unknown on TOP: H=14, 32 deg -> x = 14 * sin 32 = 7.4 cm ->
   SHOWPIECE 2: Worked 1(b) Unknown on BOTTOM: O=9, 35 deg -> y = 9 / sin 35 = 15.7 cm vs Zoe's 5.2 cm detector ->
   Worked 2(a) Tangent bottom: 31 deg, O=8 -> a = 8 / tan 31 = 13.3 cm ->
   Multi-step joined triangles + ANS key precision ->
   Extension: Finding angle theta via SHIFT+sin (O=7, H=11 -> sin^-1(7/11) = 39.5 deg) ->
   Inverse caution: sin^-1 != 1/sin, write theta = 39.5 deg (never sin theta = 39.5 deg). */
scene('trigcalc', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. Scientific calculator DEG check + close brackets
  const degG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, degG);
  T(degG, 0, -152, 'STEP 0:  CHECK YOUR CALCULATOR MODE FIRST!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Calculator LCD bezel
  E('rect', { x: -290, y: -110, width: 580, height: 158, rx: 16, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 4 }, degG);
  E('rect', { x: -268, y: -88, width: 536, height: 114, rx: 10, fill: '#0D2621', stroke: YM9.teal, 'stroke-width': 2.5 }, degG);
  // Mode indicators on LCD
  const degPill = G(degG);
  E('rect', { x: -244, y: -74, width: 120, height: 40, rx: 8, fill: 'rgba(86,214,155,0.28)', stroke: YM9.good, 'stroke-width': 3 }, degPill);
  T(degPill, -184, -46, 'DEG  ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  E('rect', { x: -102, y: -74, width: 112, height: 40, rx: 8, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 2 }, degG);
  T(degG, -46, -46, 'RAD', { size: 22, weight: 800, anchor: 'middle', fill: YM9.bad });
  const radSt = strike(degG, -92, -54, 0, YM9.bad);
  E('rect', { x: 26, y: -74, width: 118, height: 40, rx: 8, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 2 }, degG);
  T(degG, 85, -46, 'GRAD', { size: 22, weight: 800, anchor: 'middle', fill: YM9.bad });
  const gradSt = strike(degG, 36, -54, 134, YM9.bad);
  T(degG, 248, 8, '14 × sin(32) = 7.4188…', { size: 26, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  // Bracket rule bar
  E('rect', { x: -290, y: 74, width: 580, height: 86, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2.5 }, degG);
  T(degG, 0, 108, 'Look for  D  or  DEG  at the top of your screen!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(degG, 0, 144, 'Always CLOSE the bracket around the angle:  14 × sin(32)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 1: High -> Multiply vs Low -> Divide (sin 30 = 0.5)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'MULTIPLY OR DIVIDE?  (TEST WITH sin 30° = 0.5)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hiCard = G(discG), loCard = G(discG);
  E('rect', { x: -332, y: -118, width: 320, height: 244, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 3 }, hiCard);
  T(hiCard, -172, -82, 'UNKNOWN ON TOP', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(hiCard, -172, -38, 'sin 30° = x ÷ 10', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hiCard, -172, 6, '0.5 = x ÷ 10', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(hiCard, -172, 54, 'x = 10 × 0.5 = 5', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hiCard, -172, 102, 'HIGH → MULTIPLY!', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });

  E('rect', { x: 12, y: -118, width: 320, height: 244, rx: 16, fill: 'rgba(240,106,138,0.16)', stroke: YM9.rose, 'stroke-width': 3 }, loCard);
  T(loCard, 172, -82, 'UNKNOWN ON BOTTOM', { size: 22, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(loCard, 172, -38, 'sin 30° = 10 ÷ y', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(loCard, 172, 6, '0.5 = 10 ÷ y', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(loCard, 172, 54, 'y = 10 ÷ 0.5 = 20', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(loCard, 172, 102, 'LOW → SWAP & DIVIDE!', { size: 22, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(discG, 0, 166, 'Check: y = 20 is the hypotenuse — strictly longer than leg 10 ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Worked 1(a) Unknown on TOP: H=14, 32 deg, find O=x
  const topG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, topG);
  T(topG, 0, -158, 'WORKED EXAMPLE 1(a):  UNKNOWN ON TOP (MULTIPLY)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '-314,98 -68,98 -68,-58', fill: 'rgba(86,214,155,0.14)', stroke: '#E2E8F0', 'stroke-width': 3 }, topG);
  E('polyline', { points: '-86,98 -86,80 -68,80', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, topG);
  E('path', { d: 'M -258 98 A 56 56 0 0 0 -267 68', fill: 'none', stroke: YM9.rose, 'stroke-width': 3.5 }, topG);
  T(topG, -248, 88, '32°', { size: 19, weight: 800, fill: YM9.rose });
  T(topG, -206, 6, 'H = 14 cm', { size: 20, weight: 800, anchor: 'end', fill: YM9.sky });
  T(topG, -54, 24, 'x (O)', { size: 22, weight: 800, fill: YM9.good });
  // Steps right
  const tS1 = G(topG), tS2 = G(topG), tS3 = G(topG);
  E('rect', { x: 26, y: -112, width: 304, height: 74, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: YM9.sky, 'stroke-width': 2.5 }, tS1);
  T(tS1, 178, -80, '1. O & H  →  SOH (sin)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(tS1, 178, -50, 'sin 32° = x ÷ 14', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 26, y: -22, width: 304, height: 84, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.8 }, tS2);
  T(tS2, 178, 10, '2. x on TOP → MULTIPLY', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(tS2, 178, 44, 'x = 14 × sin(32°)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 26, y: 78, width: 304, height: 78, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: YM9.gold, 'stroke-width': 2.8 }, tS3);
  T(tS3, 178, 112, 'x = 7.4188… = 7.4 cm', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  T(tS3, 178, 144, 'Check: leg 7.4 < hyp 14 ✓', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. SHOWPIECE 2: Worked 1(b) Unknown on BOTTOM (O=9, 35 deg, H=y) + Zoe's 5.2 cm detector
  const botG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, botG);
  T(botG, 0, -158, 'WORKED EXAMPLE 1(b):  UNKNOWN ON BOTTOM (DIVIDE)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '-314,92 -72,92 -72,-66', fill: 'rgba(240,106,138,0.14)', stroke: '#E2E8F0', 'stroke-width': 3 }, botG);
  E('polyline', { points: '-90,92 -90,74 -72,74', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, botG);
  E('path', { d: 'M -258 92 A 56 56 0 0 0 -268 60', fill: 'none', stroke: YM9.rose, 'stroke-width': 3.5 }, botG);
  T(botG, -248, 82, '35°', { size: 19, weight: 800, fill: YM9.rose });
  T(botG, -206, 4, 'y (H)', { size: 23, weight: 800, anchor: 'end', fill: YM9.rose });
  T(botG, -58, 22, '9 (O)', { size: 21, weight: 800, fill: YM9.sky });
  // Algebra steps + 1-second trap detector on right
  const bAlg = G(botG), bTrap = G(botG);
  E('rect', { x: 20, y: -114, width: 310, height: 150, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: YM9.good, 'stroke-width': 2.8 }, bAlg);
  T(bAlg, 175, -80, 'sin 35° = 9 ÷ y', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bAlg, 175, -46, 'y · sin 35° = 9   (swap!)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(bAlg, 175, -10, 'y = 9 ÷ sin(35°)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bAlg, 175, 24, 'y = 15.7 cm  (15.7 > 9 ✓)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });

  E('rect', { x: 20, y: 54, width: 310, height: 110, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 2.8 }, bTrap);
  T(bTrap, 175, 88, '1-SECOND ERROR CHECK:', { size: 19, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(bTrap, 175, 120, '✗  9 × sin 35° = 5.2 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bTrap, 175, 150, 'Hypotenuse CANNOT be < 9!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Worked 2(a) Tangent bottom: 31 deg, O=8, A=a
  const tanSt = ym9Steps(d.fg, 'TANGENT BOTTOM UNKNOWN:  θ = 31°, O = 8 cm', [
    ['1. RATIO', '**O** and **A** (no H) → pick **TOA (tan)**'],
    ['2. EQUATION', 'tan 31° = **8 ÷ a**   (unknown on bottom!)'],
    ['3. DIVIDE', 'a = **8 ÷ tan(31°)** = 13.3142… cm'],
    ['4. ROUND', 'a = **13.3 cm**  (to 1 decimal place) ✓'],
  ], { w: 720, stroke: YM9.violet });

  // 6. Multi-step joined triangles + ANS key
  const ansG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, ansG);
  T(ansG, 0, -152, 'MULTI-STEP TRIANGLES:  KEEP FULL PRECISION WITH ANS!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two joined right triangles sharing vertical wall x=-140
  E('polygon', { points: '-308,92 -140,92 -140,-64', fill: 'rgba(56,189,248,0.18)', stroke: '#E2E8F0', 'stroke-width': 3 }, ansG);
  E('polygon', { points: '-140,92 10,92 -140,-64', fill: 'rgba(86,214,155,0.16)', stroke: '#E2E8F0', 'stroke-width': 3 }, ansG);
  E('line', { x1: -140, y1: 92, x2: -140, y2: -64, stroke: '#FFE45C', 'stroke-width': 5.5 }, ansG);
  E('polyline', { points: '-156,92 -156,76 -140,76', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, ansG);
  T(ansG, -140, -80, 'Shared side!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ansG, -224, 124, 'Triangle 1', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(ansG, -64, 124, 'Triangle 2', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  // Glowing ANS button on right
  const ansKey = G(ansG);
  E('rect', { x: 48, y: -96, width: 278, height: 228, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: YM9.gold, 'stroke-width': 3 }, ansKey);
  E('rect', { x: 112, y: -66, width: 150, height: 64, rx: 14, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 3 }, ansKey);
  T(ansKey, 187, -23, 'ANS', { size: 34, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(ansKey, 187, 36, 'Keep ALL digits in memory!', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(ansKey, 187, 74, '✗  Rounding sin 35° → 0.57', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(ansKey, 187, 108, '✓  Round ONLY at the end!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Extension: Finding a missing angle via SHIFT + sin (O=7, H=11 -> 39.5 deg)
  const invG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, invG);
  T(invG, 0, -158, 'EXTENSION (IGCSE STRETCH):  FINDING AN ANGLE θ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '-314,98 -72,98 -72,-66', fill: 'rgba(56,189,248,0.16)', stroke: '#E2E8F0', 'stroke-width': 3 }, invG);
  E('polyline', { points: '-90,98 -90,80 -72,80', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, invG);
  E('path', { d: 'M -256 98 A 58 58 0 0 0 -266 64', fill: 'none', stroke: YM9.rose, 'stroke-width': 4 }, invG);
  T(invG, -242, 88, 'θ = ?', { size: 21, weight: 800, fill: YM9.rose });
  T(invG, -206, 2, 'H = 11 cm', { size: 20, weight: 800, anchor: 'end', fill: YM9.sky });
  T(invG, -58, 22, 'O = 7', { size: 21, weight: 800, fill: YM9.rose });
  // Steps right with SHIFT + sin buttons
  const iS1 = G(invG), iS2 = G(invG);
  E('rect', { x: 20, y: -112, width: 310, height: 112, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: YM9.sky, 'stroke-width': 2.5 }, iS1);
  T(iS1, 175, -76, '1. Write the exact fraction:', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(iS1, 175, -36, 'sin θ = 7 ÷ 11', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 20, y: 18, width: 310, height: 144, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, iS2);
  // Mini SHIFT + sin keys
  E('rect', { x: 52, y: 32, width: 96, height: 36, rx: 8, fill: '#F5B731' }, iS2);
  T(iS2, 100, 58, 'SHIFT', { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(iS2, 166, 58, '+', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 186, y: 32, width: 108, height: 36, rx: 8, fill: '#334155', stroke: YM9.sky, 'stroke-width': 2 }, iS2);
  T(iS2, 240, 58, 'sin⁻¹', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(iS2, 175, 106, 'θ = sin⁻¹(7 ÷ 11)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(iS2, 175, 144, 'θ = 39.5°  (to 1 d.p.) ✓', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });

  // 8. Inverse caution comparison
  const invCaut = ym9Compare(d.fg,
    { title: 'COMMON TRAPS  ✗', col: YM9.bad, body: '✗  sin⁻¹(0.5) = 1 ÷ sin(0.5)\n(It is NOT reciprocal!)\n\n✗  Writing **sin θ = 39.5°**\n(You already undid sin!)' },
    { title: 'EXACT MEANING  ✓', col: YM9.good, body: '✓  **sin⁻¹** = **inverse sine**\n(Undoes sin to find angle!)\n**sin⁻¹(0.5) = 30°**\n\n✓  Write **θ = 39.5°** cleanly!' },
    { w: 720 });

  /* shots */
  d.shot(0, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('disc') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('topex') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('botex') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('tanex') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('ans') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('invex') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('invcaut') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } });

  d.pop(degG, at('deg') + 0.06, end('deg') + 0.15, 765, 390);
  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(topG, at('topex') + 0.06, end('topex') + 0.15, 765, 390);
  d.pop(botG, at('botex') + 0.06, end('botex') + 0.15, 770, 390);
  d.pop(tanSt, at('tanex') + 0.06, end('tanex') + 0.15, 770, 390);
  d.pop(ansG, at('ans') + 0.06, end('ans') + 0.15, 765, 390);
  d.pop(invG, at('invex') + 0.06, end('invex') + 0.15, 765, 390);
  d.pop(invCaut, at('invcaut') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    radSt.set(P(t, mid('deg', 0.42), 0.30, easeOut));
    gradSt.set(P(t, mid('deg', 0.50), 0.30, easeOut));

    op(hiCard, P(t, mid('disc', 0.16), 0.28, linear));
    op(loCard, P(t, mid('disc', 0.50), 0.28, linear));

    op(tS1, P(t, mid('topex', 0.16), 0.25, linear));
    op(tS2, P(t, mid('topex', 0.44), 0.25, linear));
    op(tS3, P(t, mid('topex', 0.72), 0.25, linear));

    op(bAlg, P(t, mid('botex', 0.14), 0.28, linear));
    op(bTrap, P(t, mid('botex', 0.60), 0.28, linear));

    tanSt.step(1 + 3 * P(t, at('tanex') + 0.2, Math.max(1.5, end('tanex') - at('tanex') - 0.6), linear));

    op(iS1, P(t, mid('invex', 0.22), 0.28, linear));
    op(iS2, P(t, mid('invex', 0.52), 0.28, linear));
  };
});
