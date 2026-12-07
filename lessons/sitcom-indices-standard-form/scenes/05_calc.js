/* Scene 5: Calculating in standard form. Multiplying (4x10^5)*(6x10^3) = 24x10^8,
   animated Adjustment See-Saw plank (24x10^8 -> 2.4x10^9 & 0.4x10^5 -> 4x10^4),
   division & double negatives (10^4 / 10^-2 = 10^6, (2x10^5)/(8x10^2) = 2.5x10^2),
   negative exponent adjustment trap (0.4x10^-3 = 4x10^-4), Avogadro carbon atom cancellation,
   NEVER ADD POWERS stamp on Quad, Method A matching powers & Method B ordinary numbers,
   and calculator ×10ˣ / EXP button trap. */
scene('calc', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  /* 1. Multiplying raw product */
  const cMul = ym9Steps(d.fg, 'MULTIPLY  (4 × 10⁵) × (6 × 10³)', [
    ['FRONTS', '4 × 6  =  **24**'],
    ['POWERS', '10⁵ × 10³  =  **10⁸**'],
    ['ALERT!', '24 × 10⁸  —  24 is ≥ 10! Must adjust!'],
  ], { w: 710, stroke: YM9.gold });

  /* 2. Animated Adjustment See-Saw */
  const ssG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, ssG);
  T(ssG, 0, -148, 'SEE-SAW BALANCE: FRONT DOWN → POWER UP', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Fulcrum triangle
  E('polygon', { points: '0,-18 -30,34 30,34', fill: YM9.gold, stroke: '#0F172A', 'stroke-width': 3 }, ssG);
  // Tilting beam
  const beam = G(ssG); tr(beam, 0, -18);
  E('rect', { x: -260, y: -10, width: 520, height: 18, rx: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, beam);
  E('rect', { x: -245, y: -88, width: 175, height: 74, rx: 14, fill: '#1E3A8A', stroke: YM9.sky, 'stroke-width': 3 }, beam);
  const bLeft = T(beam, -158, -42, '24', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const bLSub = T(beam, -158, -20, '÷ 10', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 70, y: -88, width: 175, height: 74, rx: 14, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 3 }, beam);
  const bRight = T(beam, 158, -42, '10⁸', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const bRSub = T(beam, 158, -20, '× 10¹  (+1)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ssRes = T(ssG, 0, 86, '24 × 10⁸  =  (2.4 × 10¹) × 10⁸  =  2.4 × 10⁹', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ssAlt = T(ssG, 0, 142, 'Too small?  0.4 × 10⁵ = (4 × 10⁻¹) × 10⁵ = 4 × 10⁴  (×10, −1)', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 3. Division & Double Negatives */
  const cDiv = ym9Card(d.fg, '**Divide fronts, subtract powers:**  (A/B) × 10ᵐ⁻ⁿ\nWatch double negatives:  **10⁴ ÷ 10⁻² = 10⁴⁻⁽⁻²⁾ = 10⁶**\n(2 × 10⁵) ÷ (8 × 10²) = 0.25 × 10³ = **2.5 × 10²**', { w: 720, size: 28, stroke: YM9.sky, tab: 'DIVIDING', tabCol: '#0284C7', boldFill: '#56D69B' });

  /* 4. Negative Exponent Adjustment Trap */
  const negG = G(d.fg);
  E('rect', { x: -355, y: -165, width: 710, height: 330, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, negG);
  const nTab = chip(negG, 'NEGATIVE EXPONENT ALERT', { size: 22, fill: '#BE123C', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(nTab, -170, -165, 1, -2);
  T(negG, 0, -76, 'Adjust  0.4 × 10⁻³  explicitly:', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(negG, 0, -4, '(4 × 10⁻¹) × 10⁻³  =  4 × 10⁻⁴  ✓', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(negG, 0, 74, '✗  NEVER  4 × 10⁻²   (since −3 − 1 = −4!)', { size: 28, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  /* 5. Chemistry Avogadro Cancellation */
  const chemG = G(d.fg);
  E('rect', { x: -355, y: -170, width: 710, height: 340, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.teal, 'stroke-width': 4 }, chemG);
  const chTab = chip(chemG, 'REAL WORLD · CHEMISTRY', { size: 22, fill: '#0F766E', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(chTab, -175, -170, 1, -2);
  T(chemG, 0, -86, '1 mole of carbon atoms  ×  mass of 1 atom:', { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(chemG, 0, -18, '(6.02 × 10²³)  ×  (1.99 × 10⁻²³ g)', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const chMid = T(chemG, 0, 48, '10²³ × 10⁻²³  =  10⁰  =  1   (powers cancel!)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chAns = T(chemG, 0, 112, '6.02 × 1.99  ≈  12 grams  ✓', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 6. Quad's Addition Blunder + NEVER ADD POWERS Stamp */
  const addW = G(d.fg);
  E('rect', { x: -345, y: -160, width: 690, height: 320, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, addW);
  T(addW, 0, -104, "QUAD'S ADDITION ATTEMPT:", { size: 24, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(addW, 0, -14, '3 × 10⁴  +  2 × 10⁵  =  5 × 10⁹', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(addW, 0, 118, 'That is like adding 3 tens and 2 hundreds to get 5!', { size: 22, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  const neverSt = ym9Stamp(addW, 'NEVER ADD POWERS!', '#EF4444'); tr(neverSt, 0, -12);

  /* 7. Method A & Method B for Addition */
  const cAddM = ym9Card(d.fg, '**Method A — Match the larger power (like terms):**\n3.2 × 10⁵ + 4 × 10⁴  =  3.2 × 10⁵ + 0.4 × 10⁵  =  **3.6 × 10⁵**\n**Method B — Small powers (e.g. 10³ or 10⁻²):**\nConvert to ordinary numbers, add/subtract, convert back!', { w: 725, size: 27, stroke: '#56D69B', tab: 'ADDING & SUBTRACTING', tabCol: '#047857', boldFill: '#FFE45C' });

  /* 8. Calculator ×10ˣ / EXP Button Showdown */
  const cCalc = ym9Compare(d.fg,
    { title: 'TYPING  × 10 ^  BARE  ✗', body: '4 × 10^6 ÷ 2 × 10^3\nCalculator runs:\n(4×10⁶ ÷ 2) × 10³\n= **2 × 10⁹**  (WRONG!)', col: YM9.bad },
    { title: 'USING  ×10ˣ / EXP  KEY  ✓', body: 'Press **×10ˣ** (or **EXP**)!\nTreats each number\nas one bracketed unit:\n= **2 × 10³**  (RIGHT!)', col: YM9.good },
    { w: 730 });

  d.shot(0, { set: 'stage', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('seesaw') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('div') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('negadj') - 0.05, { conf: 'slope', cast: { slope: { x: 245, y: 455, s: 1.02, mood: 'annoyed' } } })
    .shot(at('chem') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('addwarn') - 0.05, { conf: 'quad', cast: { quad: { x: 245, y: 455, s: 1.02, mood: 'smug' } } })
    .shot(at('addmet') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('calckey') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 465, s: 0.95, mood: 'smug' } } });

  d.shake(mid('addwarn', 0.65), 8);
  d.pop(cMul, at('mul') + 0.06, end('mul') + 0.2, 765, 375);
  d.pop(ssG, at('seesaw') + 0.06, end('seesaw') + 0.2, 765, 375);
  d.pop(cDiv, at('div') + 0.06, end('div') + 0.2, 765, 365);
  d.pop(negG, at('negadj') + 0.06, end('negadj') + 0.2, 770, 375);
  d.pop(chemG, at('chem') + 0.06, end('chem') + 0.2, 765, 375);
  d.pop(addW, at('addwarn') + 0.06, end('addwarn') + 0.2, 770, 370);
  d.pop(cAddM, at('addmet') + 0.06, end('addmet') + 0.2, 765, 370);
  d.pop(cCalc, at('calckey') + 0.06, end('calckey') + 0.4, 765, 375);

  return t => {
    d.upd(t);
    cMul.step(1 + 2.5 * P(t, at('mul') + 0.2, Math.max(0.8, end('mul') - at('mul') - 0.5), linear));
    // See-saw beam tilts from -11 deg to level 0 deg as 24 -> 2.4 and 10^8 -> 10^9
    const sp = P(t, mid('seesaw', 0.18), 0.9, ease);
    tr(beam, 0, -18, 1, lerp(-11, 0, sp));
    setText(bLeft, sp > 0.55 ? '2.4' : '24');
    setText(bRight, sp > 0.55 ? '10⁹' : '10⁸');
    op(ssRes, P(t, mid('seesaw', 0.35), 0.35, linear));
    op(ssAlt, P(t, mid('seesaw', 0.62), 0.35, linear));
    // Chemistry cancellation beats
    op(chMid, P(t, mid('chem', 0.45), 0.35, linear));
    op(chAns, P(t, mid('chem', 0.65), 0.35, pop));
    // Stamp on Quad's addition error
    neverSt.set(t >= at('addwarn') ? P(t, mid('addwarn', 0.62), 0.32, linear) : 0);
  };
});
