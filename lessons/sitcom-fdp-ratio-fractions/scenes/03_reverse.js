/* Scene 3: Percentage change & reverse percentages.
   Percentage change formula ((New - Original) / Original) x 100%,
   Showpiece: Animated Two-Box Multiplier Machine (Forward x m / Reverse ÷ m),
   Zoe's wrong-direction trap on the £272 camera (-15% off),
   Solved reverse camera (£272 ÷ 0.85 = £320) + Quad's forward check,
   Maya's pay rise (£336 ÷ 1.12 = £300), Singapore 9% GST ($21.80 ÷ 1.09 = $20.00),
   Slope's +25% undone by -20% bonus check. */
scene('reverse', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('mr_goh'); d.who('slope'); d.who('trig'); d.who('zoe'); d.who('quad');

  const cPchange = ym9Card(d.fg, '**Percentage Change Formula:**\n**% Change  =  ((New − Original) / Original) × 100%**\nALWAYS divide by the **ORIGINAL** value — NEVER the new value!', { w: 710, size: 28, stroke: YM9.gold, tab: 'DIVIDE BY ORIGINAL', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece: Reusable Two-Box Multiplier Machine (updates text dynamically per beat!)
  const machG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.accent, 'stroke-width': 4 }, machG);
  const mTitle = T(machG, 0, -158, 'THE MULTIPLIER MACHINE:  FORWARD (× m) & REVERSE (÷ m)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Left box: ORIGINAL
  E('rect', { x: -320, y: -62, width: 205, height: 118, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 3.5 }, machG);
  const mOrigTop = T(machG, -217, -18, 'ORIGINAL', { size: 23, weight: 800, anchor: 'middle', fill: YM9.sky });
  const mOrigVal = T(machG, -217, 28, '100%', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Right box: NEW VALUE
  E('rect', { x: 115, y: -62, width: 205, height: 118, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3.5 }, machG);
  const mNewTop = T(machG, 217, -18, 'NEW VALUE', { size: 23, weight: 800, anchor: 'middle', fill: YM9.good });
  const mNewVal = T(machG, 217, 28, '(100 ± r)%', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Forward arrow (top) & Reverse arrow (bottom)
  const arrFwd = arrow(machG, -108, -32, 108, -32, { color: YM9.sky, width: 5, bend: -42 });
  const mFwdLbl = T(machG, 0, -82, '× m   (Forward Multiply)', { size: 23, weight: 800, anchor: 'middle', fill: YM9.sky });
  const arrRev = arrow(machG, 108, 30, -108, 30, { color: YM9.rose, width: 6, bend: -42 });
  const mRevLbl = T(machG, 0, 102, '÷ m   (Back Divide!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const mFoot = T(machG, 0, 166, 'Original  =  New Value ÷ Multiplier', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cTrap = ym9Card(d.fg, '**15% off sale: camera costs £272.**\n✗  Zoe’s guess: find 15% of £272 (£40.80) and add → **£312.80**\n**Why it fails:** 15% came off the **ORIGINAL**, not £272!', { w: 700, size: 27, stroke: '#EF4444', tab: 'THE REVERSE TRAP', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const trapStamp = ym9Stamp(d.fg, 'WRONG BASE!', '#EF4444');

  const cCheck = ym9Card(d.fg, '**Always check reverse answers forwards!**\nOriginal = **£320**\n15% of £320 = **£48**\n**£320 − £48 = £272**   Exact match!', { w: 680, size: 29, icon: 'tick', stroke: YM9.good, tab: 'FORWARD CHECK', tabCol: '#15803D', boldFill: '#56D69B' });

  const cUndo = ym9Card(d.fg, '**Think Deeper — Undoing +25%:**\nGrow by **+25%**  →  **× 1.25**\nUndo by dividing:  **1 ÷ 1.25 = 0.80**  →  **−20% decrease!**\n(NOT −25% — different starting base!)', { w: 700, size: 28, stroke: YM9.violet, tab: 'ASYMMETRY CHECK', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('machine') - 0.05, { set: 'stage', cast: { slope: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { conf: 'zoe', cast: { zoe: { x: 245, y: 445, s: 1.02, mood: 'shock' } } })
    .shot(at('camera') - 0.05, { set: 'stage', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('check') - 0.05, { conf: 'quad', cast: { quad: { x: 245, y: 435, s: 1.02, mood: 'smug' } } })
    .shot(at('maya') - 0.05, { set: 'stage', cast: { trig: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('gst') - 0.05, { set: 'stage', cast: { zoe: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('undo') - 0.05, { set: 'room', cast: { slope: { x: 200, y: 475, s: 0.94, mood: 'smug' } } });

  d.pop(cPchange, at('pchange') + 0.08, end('pchange') + 0.2, 760, 375);
  d.pop(cTrap, at('trap') + 0.08, end('trap') + 0.2, 775, 325);
  d.pop(cCheck, at('check') + 0.08, end('check') + 0.2, 775, 375);
  d.pop(cUndo, at('undo') + 0.08, end('undo') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    const ts = win(t, mid('trap', 0.55), end('trap') + 0.18, 0.15);
    op(trapStamp, ts);
    if (ts > 0) { tr(trapStamp, 775, 515); trapStamp.set(P(t, mid('trap', 0.55), 0.35, linear)); }

    // Machine visible during machine, camera, maya, gst
    const inM = t >= at('machine') - 0.04 && t < end('machine') + 0.2;
    const inCam = t >= at('camera') - 0.04 && t < end('camera') + 0.2;
    const inMaya = t >= at('maya') - 0.04 && t < end('maya') + 0.2;
    const inGst = t >= at('gst') - 0.04 && t < end('gst') + 0.2;
    const mOn = inM || inCam || inMaya || inGst;
    op(machG, mOn ? 1 : 0);
    if (mOn) {
      let t0 = at('machine');
      if (inCam) {
        t0 = at('camera');
        setText(mTitle, 'REVERSE DISCOUNT:  CAMERA £272 AFTER 15% OFF');
        setText(mOrigTop, 'ORIGINAL (100%)');
        setText(mOrigVal, t >= mid('camera', 0.62) ? '£320' : '?');
        setText(mNewTop, 'SALE PRICE (85%)');
        setText(mNewVal, '£272');
        setText(mFwdLbl, '× 0.85   (−15%)');
        setText(mRevLbl, '÷ 0.85   (Reverse!)');
        setText(mFoot, 'Original  =  £272 ÷ 0.85  =  £320');
      } else if (inMaya) {
        t0 = at('maya');
        setText(mTitle, 'REVERSE PAY RISE:  MAYA’S WAGE £336 AFTER +12%');
        setText(mOrigTop, 'ORIGINAL (100%)');
        setText(mOrigVal, t >= mid('maya', 0.58) ? '£300' : '?');
        setText(mNewTop, 'NEW WAGE (112%)');
        setText(mNewVal, '£336');
        setText(mFwdLbl, '× 1.12   (+12%)');
        setText(mRevLbl, '÷ 1.12   (Reverse!)');
        setText(mFoot, 'Original  =  £336 ÷ 1.12  =  £300');
      } else if (inGst) {
        t0 = at('gst');
        setText(mTitle, 'SINGAPORE 9% GST RECEIPT:  $21.80 INCLUSIVE');
        setText(mOrigTop, 'PRE-GST (100%)');
        setText(mOrigVal, t >= mid('gst', 0.52) ? '$20.00' : '?');
        setText(mNewTop, 'RECEIPT (109%)');
        setText(mNewVal, '$21.80');
        setText(mFwdLbl, '× 1.09   (+9% GST)');
        setText(mRevLbl, '÷ 1.09   (Remove GST!)');
        setText(mFoot, 'Pre-GST  =  $21.80 ÷ 1.09  =  $20.00  (NOT −9%!)');
      } else {
        setText(mTitle, 'THE MULTIPLIER MACHINE:  FORWARD (× m) & REVERSE (÷ m)');
        setText(mOrigTop, 'ORIGINAL');
        setText(mOrigVal, '100%');
        setText(mNewTop, 'NEW VALUE');
        setText(mNewVal, '(100 ± r)%');
        setText(mFwdLbl, '× m   (Forward Multiply)');
        setText(mRevLbl, '÷ m   (Back Divide!)');
        setText(mFoot, 'Original  =  New Value ÷ Multiplier');
      }
      ym9Pop(machG, t, t0, 760, 385);
      arrFwd.set(P(t, t0 + 0.15, 0.55, ease));
      arrRev.set(P(t, t0 + 0.55, 0.65, ease));
    }
  };
});
