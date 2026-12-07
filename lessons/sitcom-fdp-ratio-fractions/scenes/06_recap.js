/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  const banner = ym9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six Year 9 exam traps to dodge', { w: 710, size: 31, stroke: YM9.gold, boldFill: '#FFE45C' });
  const hk1 = ym9Card(d.fg, '**2 and 5 Stay Alive** — simplify first; only 2s & 5s terminates!', { w: 700, size: 26, icon: 'tick', stroke: YM9.sky, boldFill: YM9.sky });
  const hk2 = ym9Card(d.fg, '**Forward Multiply, Back Divide** — New = Orig × m · Orig = New ÷ m', { w: 700, size: 25, icon: 'tick', stroke: YM9.good, boldFill: YM9.good });
  const hk3 = ym9Card(d.fg, '**Factorise Before You Slash — Keep, Change, Flip**', { w: 700, size: 26, icon: 'tick', stroke: YM9.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Leaving 9/15 unsimplified or 25/90 unreduced\n✓  **9/15 = 3/5** stops · **25/90 = 5/18** · **0.27̇ ≠ 0.2̇7̇**!'],
    ['t2', 'TRAP 2', '✗  +5% → ×1.5  ·  +10% for 3 yrs = +30%\n✓  **+5% → ×1.05**  ·  **1.1³ = 1.331** (**+33.1%**)!'],
    ['t3', 'TRAP 3', '✗  Dividing by NEW value · adding % to sale price\n✓  % change ÷ **ORIGINAL**  ·  reverse % = **New ÷ m**'],
    ['t4', 'TRAP 4', '✗  3 : 5 → 3/5  ·  40 cm : 2 m = 20 : 1\n✓  **3 : 5 → 3/8**  ·  **40 cm : 200 cm = 1 : 5**!'],
    ['t5', 'TRAP 5', '✗  Cancelling across + / −  ·  cancelling before flipping\n✓  **Factorise sums first**  ·  flip the **2nd** fraction first!'],
    ['t6', 'TRAP 6', '✗  (x + 2) / [3(x + 2)] = 3  (dropped the 1!)\n✓  **(x + 2) / [3(x + 2)] = 1/3**   (keep the 1!)'],
  ].map(([id, tab, text]) => [id, ym9Card(d.fg, text, { w: 690, size: 27, tab, tabCol: '#C62828', stroke: YM9.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { zoe: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'trig', cast: { trig: { x: 245, y: 440, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'slope', cast: { slope: { x: 245, y: 440, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'mr_goh', cast: { mr_goh: { x: 245, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'zoe', cast: { zoe: { x: 245, y: 455, s: 1.02, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'quad', cast: { quad: { x: 245, y: 435, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'trig', cast: { trig: { x: 245, y: 440, s: 1.02, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 760, 210);
  d.pop(hk2, mid('hooks', 0.28), end('hooks') + 0.25, 760, 355);
  d.pop(hk3, mid('hooks', 0.56), end('hooks') + 0.25, 760, 500);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 775, 380));

  return t => { d.upd(t); };
});
