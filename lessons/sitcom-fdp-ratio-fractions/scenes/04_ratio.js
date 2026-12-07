/* Scene 4: Ratio sharing, bridges & best buys.
   Core superpower: find ONE part; three sharing clues (4:9 Priya & Liam);
   Showpiece 1: Animated 4:9 Difference Bar Model (5 extra parts = £65 -> £13/part -> £169);
   Part-to-whole fraction trap (3:7 -> 3/10) & same units (40cm:2m = 1:5);
   Showpiece 2: Animated LCM Ratio Bridge (A:M=3:5 & M:R=2:7 -> M=10 -> 6:10:35);
   Fruit punch bridge (4:3 & 5:2 -> 20:15:6);
   Showpiece 3: Best Buy Cereal comparison (350g @ £2.45 = 70p/100g vs 500g @ £3.40 = 68p/100g);
   Bonus constant-total sweets (2:3 -> 1:4, 1 part = 4 -> 20 sweets). */
scene('ratio', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('room', ym9Room(d.bg));
  d.add('stage', ym9StageBg(d.bg));
  d.who('mr_goh'); d.who('slope'); d.who('trig'); d.who('zoe'); d.who('quad');

  const cOne = ym9Card(d.fg, '**Core Superpower of Ratios:**\nA ratio compares quantities in **equal-sized parts**.\nAlmost every problem yields to one step:\n**FIND THE VALUE OF ONE PART FIRST!**', { w: 700, size: 28, stroke: YM9.gold, tab: 'ONE-PART RULE', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cThree = ym9Steps(d.fg, 'Priya : Liam = 4 : 9  (Find 1 Part!)', [
    ['Total £169', '4 + 9 = 13 parts  ⇒  1 part = **£13**'],
    ['Priya £52', '4 parts = £52  ⇒  1 part = **£13**'],
    ['Diff £65', '9 − 4 = 5 extra parts = £65  ⇒  1 part = **£13**'],
  ], { w: 710, stroke: YM9.sky });

  // Showpiece 1: Animated 4 : 9 Difference Bar Model
  const diffG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, diffG);
  T(diffG, 0, -158, 'DIFFERENCE BAR MODEL:  PRIYA : LIAM  =  4 : 9', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold });
  T(diffG, -315, -86, 'Priya', { size: 24, weight: 800, fill: YM9.sky });
  T(diffG, -315, -14, 'Liam', { size: 24, weight: 800, fill: '#56D69B' });
  const blkW = 56, blkX0 = -215;
  const pLabels = [], lLabels = [];
  for (let i = 0; i < 4; i++) {
    E('rect', { x: blkX0 + i * blkW, y: -116, width: blkW - 4, height: 48, rx: 8, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 2.5 }, diffG);
    pLabels.push(T(diffG, blkX0 + i * blkW + (blkW - 4) / 2, -85, '£13', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' }));
  }
  for (let i = 0; i < 9; i++) {
    const extra = i >= 4;
    E('rect', { x: blkX0 + i * blkW, y: -44, width: blkW - 4, height: 48, rx: 8, fill: extra ? 'rgba(86,214,155,0.28)' : 'rgba(56,189,248,0.28)', stroke: extra ? '#56D69B' : YM9.sky, 'stroke-width': extra ? 3 : 2.5 }, diffG);
    lLabels.push(T(diffG, blkX0 + i * blkW + (blkW - 4) / 2, -13, '£13', { size: 20, weight: 800, anchor: 'middle', fill: extra ? '#FFE45C' : '#FFFFFF' }));
  }
  // Bracket under the 5 extra parts
  const bX1 = blkX0 + 4 * blkW, bX2 = blkX0 + 9 * blkW - 4;
  E('path', { d: `M${bX1},14 L${bX1},28 L${bX2},28 L${bX2},14`, fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, diffG);
  const diffLbl = T(diffG, (bX1 + bX2) / 2, 58, '5 extra parts  =  £65', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const diffRes1 = T(diffG, 0, 114, '1 part  =  £65 ÷ 5  =  £13', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const diffRes2 = T(diffG, 0, 166, 'Total  =  (4 + 9) × £13  =  13 × £13  =  £169', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const cFrac = ym9Compare(d.fg,
    { title: 'RATIO → FRACTION', body: 'In **a : b**, first share is:\n**a / (a + b)**  (NOT a/b!)\ne.g. **3 : 7** → **3/10**', col: YM9.gold },
    { title: 'SAME UNITS FIRST!', body: '**40 cm : 2 m**\n= 40 cm : 200 cm\n= **1 : 5**  (NOT 20 : 1!)', col: YM9.sky },
    { w: 700 });

  // Showpiece 2: Animated LCM Ratio Bridge (Ali : Mei : Ravi = 6 : 10 : 35)
  const brG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, brG);
  T(brG, 0, -162, 'THE LCM RATIO BRIDGE:  A : M  &  M : R', { size: 25, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Column headers
  T(brG, -170, -110, 'Ali (A)', { size: 23, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(brG, 0, -110, 'Mei (BRIDGE)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brG, 170, -110, 'Ravi (R)', { size: 23, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Row 1: 3 : 5 (x2)
  T(brG, -170, -56, '3', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(brG, 0, -56, '5', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sc1 = chip(brG, '× 2', { size: 22, fill: '#1D4ED8', stroke: YM9.sky, sw: 2.5, color: '#FFFFFF' }); tr(sc1, 290, -66);
  // Row 2: 2 : 7 (x5)
  T(brG, 0, 2, '2', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brG, 170, 2, '7', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sc2 = chip(brG, '× 5', { size: 22, fill: '#1D4ED8', stroke: YM9.sky, sw: 2.5, color: '#FFFFFF' }); tr(sc2, 290, -8);
  E('line', { x1: -290, y1: 36, x2: 290, y2: 36, stroke: '#475569', 'stroke-width': 3 }, brG);
  const brMidBox = E('rect', { x: -58, y: 52, width: 116, height: 56, rx: 12, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 3.5 }, brG);
  const brRow3 = G(brG);
  T(brRow3, -170, 92, '6', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brRow3, 0, 92, '10', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brRow3, 170, 92, '35', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const brFoot = T(brG, 0, 162, 'LCM(5, 2) = 10   ⇒   Ali : Mei : Ravi = 6 : 10 : 35', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cPunch = ym9Steps(d.fg, 'Fruit Punch:  A : M = 4 : 3  &  M : L = 5 : 2', [
    ['Bridge', 'Shared item is **mango** → LCM(3, 5) = **15**'],
    ['Scale 1', 'Apple : Mango = 4 : 3  (× 5)  ⇒  **20 : 15**'],
    ['Scale 2', 'Mango : Lime = 5 : 2  (× 3)  ⇒  **15 : 6**'],
    ['Combine', '**20 : 15 : 6**   (HCF = 1, simplest form!)'],
  ], { w: 720, stroke: YM9.gold });

  // Showpiece 3: Best Buy Cereal Comparison
  const bbG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, bbG);
  T(bbG, 0, -148, 'BEST BUY:  COMPARE COST PER 100 g', { size: 25, weight: 800, anchor: 'middle', fill: YM9.gold });
  // Box A: 350g £2.45
  E('rect', { x: -325, y: -102, width: 300, height: 220, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: YM9.rose, 'stroke-width': 3 }, bbG);
  T(bbG, -175, -62, '350 g Box', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bbG, -175, -20, '£2.45', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bbG, -175, 28, '245p ÷ 3.5', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const bbA = T(bbG, -175, 82, '= 70p / 100 g', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Box B: 500g £3.40
  E('rect', { x: 25, y: -102, width: 300, height: 220, rx: 16, fill: 'rgba(20,83,45,0.35)', stroke: YM9.good, 'stroke-width': 3.5 }, bbG);
  T(bbG, 175, -62, '500 g Box', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bbG, 175, -20, '£3.40', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bbG, 175, 28, '340p ÷ 5', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const bbB = T(bbG, 175, 82, '= 68p / 100 g ★', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bbG, 0, 158, 'Same amount → smaller cost wins!  (Or larger amount per £1)', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cSweets = ym9Card(d.fg, '**Stretch — Constant Total (Sam & Jo):**\nBefore: **2 : 3** (5 total parts)  →  Sam gives **4 sweets** to Jo\nAfter:  **1 : 4** (still **5 total parts**!)\nSam drops 1 part = **4 sweets**  ⇒  Total = 5 × 4 = **20 sweets**!', { w: 710, size: 27, stroke: YM9.violet, tab: 'CONSTANT TOTAL', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('three') - 0.05, { set: 'stage', cast: { slope: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('diffbar') - 0.05, { set: 'stage', cast: { zoe: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('frac') - 0.05, { conf: 'trig', cast: { trig: { x: 245, y: 440, s: 1.02, mood: 'annoyed' } } })
    .shot(at('bridge') - 0.05, { set: 'stage', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bridge2') - 0.05, { set: 'stage', cast: { quad: { x: 200, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('punch') - 0.05, { set: 'stage', cast: { zoe: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bestbuy') - 0.05, { set: 'stage', cast: { slope: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('sweets') - 0.05, { set: 'room', cast: { mr_goh: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(cOne, at('onepart') + 0.08, end('onepart') + 0.2, 760, 375);
  d.pop(cThree, at('three') + 0.06, end('three') + 0.2, 760, 380);
  d.pop(diffG, at('diffbar') + 0.06, end('diffbar') + 0.2, 760, 385);
  d.pop(cFrac, at('frac') + 0.08, end('frac') + 0.2, 775, 380);
  d.pop(brG, at('bridge') + 0.06, end('bridge2') + 0.2, 760, 385);
  d.pop(cPunch, at('punch') + 0.06, end('punch') + 0.2, 760, 385);
  d.pop(bbG, at('bestbuy') + 0.06, end('bestbuy') + 0.2, 760, 385);
  d.pop(cSweets, at('sweets') + 0.08, end('sweets') + 0.25, 760, 380);

  return t => {
    d.upd(t);
    cThree.step(P(t, at('three') + 0.15, Math.max(1, (end('three') - at('three')) * 0.72), linear) * 3.2);
    // Difference bar animations
    op(diffLbl, P(t, mid('diffbar', 0.18), 0.3, linear));
    const fillT = mid('diffbar', 0.35);
    pLabels.forEach((lbl, i) => op(lbl, P(t, fillT + i * 0.08, 0.2, linear)));
    lLabels.forEach((lbl, i) => op(lbl, P(t, fillT + i * 0.05, 0.2, linear)));
    op(diffRes1, P(t, mid('diffbar', 0.44), 0.3, pop));
    op(diffRes2, P(t, mid('diffbar', 0.68), 0.35, pop));
    // LCM bridge animations across bridge & bridge2
    op(sc1, P(t, at('bridge2') + 0.08, 0.3, pop));
    op(sc2, P(t, mid('bridge2', 0.32), 0.3, pop));
    op(brMidBox, P(t, mid('bridge2', 0.48), 0.3, linear));
    op(brRow3, P(t, mid('bridge2', 0.52), 0.35, pop));
    op(brFoot, P(t, mid('bridge2', 0.7), 0.35, linear));
    // Punch steps
    cPunch.step(P(t, at('punch') + 0.15, Math.max(1, (end('punch') - at('punch')) * 0.75), linear) * 4.5);
    // Best buy highlights
    op(bbA, P(t, mid('bestbuy', 0.38), 0.3, pop));
    op(bbB, P(t, mid('bestbuy', 0.65), 0.3, pop));
  };
});
