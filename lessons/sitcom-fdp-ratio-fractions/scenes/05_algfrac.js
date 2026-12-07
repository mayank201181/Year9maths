/* Scene 5: Algebraic fractions: factorise & flip.
   Golden rule (factors vs terms: 6x/x vs (x+6)/x),
   Monomial cancellation ((12x^3y)/(18xy^2) = 2x^2/(3y)),
   Showpiece 1: Factorise-Before-You-Slash animator ((3x+6)/(x^2+2x) and (3x^2+6x)/(9x+18) = x/3),
   Difference of two squares ((x^2-9)/(2x+6) = (x-3)/2 and physics (v^2-u^2)/(v-u) = v+u),
   Hidden 1 trap ((x+2)/[3(x+2)] = 1/3, NEVER 3!),
   Multiplying algebraic fractions ((4x/3y) x (9y^2/10x^2) = 6y/(5x)),
   Keep-Change-Flip rule,
   Showpiece 2: Animated Keep-Change-Flip Flipper ((6a^2/5b) ÷ (9a/10b^2) -> 4ab/3). */
scene('algfrac', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('mr_goh'); d.who('slope'); d.who('trig'); d.who('zoe'); d.who('quad');

  const cIllegal = ym9Compare(d.fg,
    { title: '✗ NEVER ACROSS + OR −', body: '**(x + 6) / x  ≠  6**\nTest x = 2:\n(2 + 6)/2 = **4 ≠ 6**\nx is an added **TERM**!', col: YM9.bad },
    { title: '✓ ONLY COMMON FACTORS', body: '**6x / x  =  6**\nx multiplies the whole\ntop and bottom:\n**x / x = 1**!', col: YM9.good },
    { w: 700 });

  const cMono = ym9Card(d.fg, '**Monomial Fractions (single terms top & bottom):**\n**(12x³y) / (18xy²)**\nNumbers (÷ HCF 6): 12/18 = **2/3**\nPowers (subtract): x³/x = **x²**,  y/y² = **1/y**  ⇒  **2x² / (3y)**', { w: 710, size: 27, stroke: YM9.sky, tab: 'MONOMIAL CANCEL', tabCol: '#0284C7', boldFill: '#56D69B' });

  // Showpiece 1: Factorise-Before-You-Slash Animator (used for fact1 and fact2!)
  const fG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, fG);
  const fTitle = T(fG, 0, -158, 'FACTORISE FIRST, THEN CANCEL WHOLE BRACKETS!', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Step 1 (left): original sum fraction
  const fOrigNum = T(fG, -225, -52, '3x + 6', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -315, y1: -32, x2: -135, y2: -32, stroke: '#FFFFFF', 'stroke-width': 3.5 }, fG);
  const fOrigDen = T(fG, -225, 16, 'x² + 2x', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fG, -108, -22, '=', { size: 36, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Step 2 (middle): factorised fraction with glowing bracket strike
  const fFacNum = T(fG, 28, -52, '3 (x + 2)', { size: 34, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  E('line', { x1: -78, y1: -32, x2: 134, y2: -32, stroke: '#93C5FD', 'stroke-width': 3.5 }, fG);
  const fFacDen = T(fG, 28, 16, 'x (x + 2)', { size: 34, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  const brSlashTop = E('line', { x1: 6, y1: -44, x2: 122, y2: -82, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, fG);
  const brSlashBot = E('line', { x1: 6, y1: 24, x2: 122, y2: -14, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, fG);
  T(fG, 162, -22, '=', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Step 3 (right): final simplified fraction
  const fResG = G(fG);
  const fResNum = T(fResG, 252, -52, '3', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 205, y1: -32, x2: 299, y2: -32, stroke: '#56D69B', 'stroke-width': 4 }, fResG);
  const fResDen = T(fResG, 252, 18, 'x', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const fFoot = T(fG, 0, 120, 'Common bracket factor (x + 2) cancels cleanly!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fCheck = T(fG, 0, 168, 'Check with x = 2 to catch any cancelling slip!', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cDotsq = ym9Card(d.fg, '**Difference of Two Squares:  a² − b² = (a − b)(a + b)**\n**(x² − 9) / (2x + 6)** = **(x − 3)(x + 3) / [2(x + 3)]** = **(x − 3)/2**\nPhysics formula:  **(v² − u²) / (v − u)** = **(v − u)(v + u)/(v − u) = v + u**!', { w: 710, size: 26, stroke: YM9.violet, tab: 'DIFFERENCE OF SQUARES', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  const cOne = ym9Card(d.fg, '**Don’t Lose the Hidden 1!**\n(x + 2) / [3(x + 2)]  =  **1 / 3**   (✓)\n✗  NEVER write **3** when the whole numerator cancels!', { w: 690, size: 29, stroke: '#EF4444', tab: 'HIDDEN 1 TRAP', tabCol: '#DC2626', boldFill: '#56D69B' });
  const oneStamp = ym9Stamp(d.fg, 'KEEP THE 1!', '#F5B731');

  const cMult = ym9Steps(d.fg, 'Multiplying:  (4x / 3y) × (9y² / 10x²)', [
    ['Numbers', '4 & 10 (÷2 → **2, 5**)  ·  9 & 3 (÷3 → **3, 1**)'],
    ['Letters', 'x / x² = **1/x**  ·  y² / y = **y**'],
    ['Multiply', '(2 × 3y) / (1 × 5x)  =  **6y / (5x)**'],
  ], { w: 700, stroke: YM9.sky });

  const cKcf = ym9Steps(d.fg, 'Dividing Algebraic Fractions:  Keep – Change – Flip', [
    ['1. KEEP', 'Keep the **first** fraction untouched'],
    ['2. CHANGE', 'Change **÷** to **×**'],
    ['3. FLIP', 'Flip the **SECOND** fraction (its **reciprocal**)'],
    ['4. CANCEL', 'Factorise, cancel factors, multiply across!'],
  ], { w: 710, stroke: YM9.gold });

  // Showpiece 2: Animated Keep-Change-Flip Flipper ((6a^2/5b) ÷ (9a/10b^2) -> 4ab/3)
  const kcfG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.accent, 'stroke-width': 4 }, kcfG);
  T(kcfG, 0, -158, 'KEEP – CHANGE – FLIP:  (6a² / 5b) ÷ (9a / 10b²)', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  // First fraction (kept)
  T(kcfG, -225, -48, '6a²', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -285, y1: -28, x2: -165, y2: -28, stroke: '#FFFFFF', 'stroke-width': 4 }, kcfG);
  T(kcfG, -225, 22, '5b', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Operator (changes ÷ -> ×)
  const opSym = T(kcfG, -118, -14, '÷', { size: 46, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Second fraction (flips vertically!)
  const flipBox = G(kcfG); tr(flipBox, -8, -28);
  const flTop = T(flipBox, 0, -20, '9a', { size: 38, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  E('line', { x1: -62, y1: 0, x2: 62, y2: 0, stroke: '#93C5FD', 'stroke-width': 4 }, flipBox);
  const flBot = T(flipBox, 0, 50, '10b²', { size: 38, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  // Cancel slashes
  const cSl1 = E('line', { x1: -255, y1: -42, x2: -195, y2: -76, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, kcfG);
  const cSl2 = E('line', { x1: -42, y1: 28, x2: 26, y2: -8, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, kcfG);
  const cSl3 = E('line', { x1: -250, y1: 28, x2: -195, y2: -8, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, kcfG);
  const cSl4 = E('line', { x1: -48, y1: -42, x2: 34, y2: -76, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, kcfG);
  const cTag1 = T(kcfG, -225, -92, '2a', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cTag2 = T(kcfG, -8, 70, '3', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cTag3 = T(kcfG, -225, 70, '1', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cTag4 = T(kcfG, -8, -92, '2b', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Arrow -> final answer
  const kResG = G(kcfG);
  T(kResG, 108, -14, '=', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kResG, 228, -48, '4ab', { size: 44, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 165, y1: -26, x2: 292, y2: -26, stroke: '#56D69B', 'stroke-width': 4.5 }, kResG);
  T(kResG, 228, 26, '3', { size: 44, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const kFoot = T(kcfG, 0, 146, 'Flip FIRST, then cancel numbers (6 & 9, 10 & 5) & powers!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { conf: 'quad', cast: { quad: { x: 245, y: 435, s: 1.02, mood: 'annoyed' } } })
    .shot(at('mono') - 0.05, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('fact1') - 0.05, { set: 'stage', cast: { quad: { x: 200, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('fact2') - 0.05, { set: 'stage', cast: { zoe: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dotsq') - 0.05, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('one') - 0.05, { conf: 'trig', cast: { trig: { x: 245, y: 440, s: 1.02, mood: 'shock' } } })
    .shot(at('mult') - 0.05, { set: 'stage', cast: { slope: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('kcf') - 0.05, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('divex') - 0.05, { set: 'stage', cast: { quad: { x: 200, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(cIllegal, at('illegal') + 0.08, end('illegal') + 0.2, 775, 380);
  d.pop(cMono, at('mono') + 0.08, end('mono') + 0.2, 760, 380);
  d.pop(cDotsq, at('dotsq') + 0.08, end('dotsq') + 0.2, 760, 380);
  d.pop(cOne, at('one') + 0.08, end('one') + 0.2, 775, 325);
  d.pop(cMult, at('mult') + 0.06, end('mult') + 0.2, 760, 380);
  d.pop(cKcf, at('kcf') + 0.06, end('kcf') + 0.2, 760, 385);
  d.pop(kcfG, at('divex') + 0.06, end('divex') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    // Showpiece 1 active across fact1 and fact2
    const inF1 = t >= at('fact1') - 0.04 && t < end('fact1') + 0.2;
    const inF2 = t >= at('fact2') - 0.04 && t < end('fact2') + 0.2;
    const fOn = inF1 || inF2;
    op(fG, fOn ? 1 : 0);
    if (fOn) {
      const t0 = inF2 ? at('fact2') : at('fact1');
      const slT = inF2 ? mid('fact2', 0.42) : mid('fact1', 0.48);
      const resT = inF2 ? mid('fact2', 0.62) : mid('fact1', 0.68);
      if (inF2) {
        setText(fTitle, 'WORKED EXAMPLE:  (3x² + 6x) / (9x + 18)');
        setText(fOrigNum, '3x² + 6x');
        setText(fOrigDen, '9x + 18');
        setText(fFacNum, '3x(x + 2)');
        setText(fFacDen, '9(x + 2)');
        setText(fResNum, 'x');
        setText(fResDen, '3');
        setText(fFoot, 'Cancel (x + 2) → 3x/9  →  divide top & bottom by 3 = x/3');
        setText(fCheck, 'Check x = 2:  (12 + 12)/(18 + 18) = 24/36 = 2/3  ✓');
      } else {
        setText(fTitle, 'FACTORISE FIRST, THEN CANCEL WHOLE BRACKETS!');
        setText(fOrigNum, '3x + 6');
        setText(fOrigDen, 'x² + 2x');
        setText(fFacNum, '3(x + 2)');
        setText(fFacDen, 'x(x + 2)');
        setText(fResNum, '3');
        setText(fResDen, 'x');
        setText(fFoot, 'Common bracket factor (x + 2) cancels cleanly!');
        setText(fCheck, 'Factorising turns a sum into a product so cancelling is legal!');
      }
      ym9Pop(fG, t, t0, 760, 385);
      const sp = P(t, slT, 0.3, linear);
      op(brSlashTop, sp); op(brSlashBot, sp);
      op(fResG, P(t, resT, 0.35, pop));
    }

    const os = win(t, mid('one', 0.5), end('one') + 0.18, 0.15);
    op(oneStamp, os);
    if (os > 0) { tr(oneStamp, 775, 515); oneStamp.set(P(t, mid('one', 0.5), 0.35, linear)); }

    cMult.step(P(t, at('mult') + 0.15, Math.max(1, (end('mult') - at('mult')) * 0.72), linear) * 3.2);
    cKcf.step(P(t, at('kcf') + 0.15, Math.max(1, (end('kcf') - at('kcf')) * 0.72), linear) * 4.2);

    // Showpiece 2: Keep-Change-Flip animation
    const flipped = t >= mid('divex', 0.25);
    setText(opSym, flipped ? '×' : '÷');
    setText(flTop, flipped ? '10b²' : '9a');
    setText(flBot, flipped ? '9a' : '10b²');
    const flAnim = P(t, mid('divex', 0.18), 0.45, ease);
    const scaleY = flAnim > 0 && flAnim < 1 ? Math.max(0.12, Math.abs(Math.cos(flAnim * Math.PI))) : 1;
    flipBox.setAttribute('transform', `translate(-8 -28) scale(1 ${scaleY.toFixed(3)})`);
    const scA = P(t, mid('divex', 0.48), 0.3, linear);
    const scB = P(t, mid('divex', 0.6), 0.3, linear);
    op(cSl1, scA); op(cSl2, scA); op(cTag1, scA); op(cTag2, scA);
    op(cSl3, scB); op(cSl4, scB); op(cTag3, scB); op(cTag4, scB);
    op(kResG, P(t, mid('divex', 0.74), 0.35, pop));
    op(kFoot, P(t, mid('divex', 0.3), 0.35, linear));
  };
});
