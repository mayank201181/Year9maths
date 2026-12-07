/* Scene 2: Pythagoras: add or subtract?
   SHOWPIECE 1: 3-4-5 right triangle with outward squares (9 + 16 = 25) ->
   SHOWPIECE 2: Visual (a+b) square rearrangement proof (c^2 = a^2 + b^2) ->
   Add vs Subtract decision card (Hypotenuse is Huge -> Add, Shorter Side -> Subtract) ->
   Busting c = a + b / sqrt(3^2+4^2)=7 (diagonal shortcut vs walking round corner) ->
   4 core Pythagorean triples + scaled multiples ->
   Worked Example: legs 5 cm & 9 cm -> c = sqrt(106) = 10.3 cm ->
   Converse of Pythagoras test (6-8-10 right-angled vs 5-6-8 not right-angled). */
scene('pythag', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: 3-4-5 triangle with outward squares 9, 16, 25
  // Unit u = 22 px: right angle at (-126, 44), top (-126, -22) [len 3=66], right (-38, 44) [len 4=88]
  // Outward square on hyp from (-126,-22) to (-38,44): vec=(88,66), perp outward=(66,-88) -> (-60,-110) and (28,-44)
  const discG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -165, 'PYTHAGORAS’ THEOREM:  AREAS OF SQUARES!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sqA = G(discG), sqB = G(discG), sqC = G(discG);
  // Square on a=3 (left): x=-192..-126, y=-22..44
  E('rect', { x: -192, y: -22, width: 66, height: 66, fill: 'rgba(56,189,248,0.28)', stroke: YM9.sky, 'stroke-width': 3 }, sqA);
  T(sqA, -159, 18, '3²=9', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Square on b=4 (below): x=-126..-38, y=44..132
  E('rect', { x: -126, y: 44, width: 88, height: 88, fill: 'rgba(86,214,155,0.25)', stroke: YM9.good, 'stroke-width': 3 }, sqB);
  T(sqB, -82, 95, '4² = 16', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  // Square on c=5 (tilted): (-126,-22), (-38,44), (28,-44), (-60,-110)
  E('polygon', { points: '-126,-22 -38,44 28,-44 -60,-110', fill: 'rgba(240,106,138,0.26)', stroke: YM9.rose, 'stroke-width': 3 }, sqC);
  T(sqC, -49, -28, '5² = 25', { size: 20, weight: 800, anchor: 'middle', fill: YM9.rose });
  // The 3-4-5 triangle on top
  E('polygon', { points: '-126,-22 -126,44 -38,44', fill: 'rgba(15,23,42,0.92)', stroke: '#FFFFFF', 'stroke-width': 3 }, discG);
  E('polyline', { points: '-126,30 -112,30 -112,44', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, discG);
  T(discG, -116, 16, '3', { size: 18, weight: 800, fill: YM9.sky });
  T(discG, -84, 38, '4', { size: 18, weight: 800, fill: YM9.good });
  T(discG, -74, 8, '5', { size: 18, weight: 800, fill: YM9.rose });
  // Right equation card inside discG
  const eqCard = G(discG);
  E('rect', { x: 86, y: -102, width: 244, height: 220, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: YM9.gold, 'stroke-width': 3 }, eqCard);
  T(eqCard, 208, -56, '9 + 16 = 25', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eqCard, 208, -12, '3² + 4² = 5²', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: 112, y1: 12, x2: 304, y2: 12, stroke: '#475569', 'stroke-width': 2 }, eqCard);
  T(eqCard, 208, 56, 'a² + b² = c²', { size: 32, weight: 800, anchor: 'middle', fill: YM9.good });
  T(eqCard, 208, 96, 'c = hypotenuse!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(discG, 0, 178, 'In EVERY right-angled triangle: sum of two leg squares = hypotenuse square!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. SHOWPIECE 2: Visual (a+b) square rearrangement proof!
  const proofG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, proofG);
  T(proofG, 0, -158, 'VISUAL PROOF:  SAME (a + b) SQUARE, SAME 4 TRIANGLES!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left square (size 210x210, a=80, b=130): top-left (-295, -112)
  const Lx = -295, Ly = -112, a = 80, b = 130, Ssz = 210;
  E('rect', { x: Lx, y: Ly, width: Ssz, height: Ssz, fill: 'rgba(240,106,138,0.28)', stroke: '#E2E8F0', 'stroke-width': 3 }, proofG);
  // 4 corner triangles leaving tilted c^2 square
  const tCol = 'rgba(56,189,248,0.42)';
  E('polygon', { points: `${Lx},${Ly} ${Lx + a},${Ly} ${Lx},${Ly + b}`, fill: tCol, stroke: YM9.sky, 'stroke-width': 2 }, proofG);
  E('polygon', { points: `${Lx + Ssz},${Ly} ${Lx + Ssz},${Ly + a} ${Lx + a},${Ly}`, fill: tCol, stroke: YM9.sky, 'stroke-width': 2 }, proofG);
  E('polygon', { points: `${Lx + Ssz},${Ly + Ssz} ${Lx + b},${Ly + Ssz} ${Lx + Ssz},${Ly + a}`, fill: tCol, stroke: YM9.sky, 'stroke-width': 2 }, proofG);
  E('polygon', { points: `${Lx},${Ly + Ssz} ${Lx},${Ly + b} ${Lx + b},${Ly + Ssz}`, fill: tCol, stroke: YM9.sky, 'stroke-width': 2 }, proofG);
  T(proofG, Lx + 105, Ly + 114, 'c²', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(proofG, Lx + 105, Ly + 238, 'Empty area = c²', { size: 21, weight: 800, anchor: 'middle', fill: YM9.rose });

  const eqSign = T(proofG, 0, 4, '=', { size: 48, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right square (size 210x210): top-left (85, -112)
  const prR = G(proofG), Rx = 85, Ry = -112;
  E('rect', { x: Rx, y: Ry, width: Ssz, height: Ssz, fill: 'rgba(15,23,42,0.9)', stroke: '#E2E8F0', 'stroke-width': 3 }, prR);
  // Top-left a x a square
  E('rect', { x: Rx, y: Ry, width: a, height: a, fill: 'rgba(86,214,155,0.34)', stroke: YM9.good, 'stroke-width': 2.5 }, prR);
  T(prR, Rx + a / 2, Ry + a / 2 + 10, 'a²', { size: 28, weight: 800, anchor: 'middle', fill: YM9.good });
  // Bottom-right b x b square
  E('rect', { x: Rx + a, y: Ry + a, width: b, height: b, fill: 'rgba(245,183,49,0.30)', stroke: YM9.gold, 'stroke-width': 2.5 }, prR);
  T(prR, Rx + a + b / 2, Ry + a + b / 2 + 10, 'b²', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two a x b rectangles (top-right and bottom-left) each split along diagonal into 2 triangles!
  E('rect', { x: Rx + a, y: Ry, width: b, height: a, fill: tCol, stroke: YM9.sky, 'stroke-width': 2 }, prR);
  E('line', { x1: Rx + a, y1: Ry, x2: Rx + Ssz, y2: Ry + a, stroke: YM9.sky, 'stroke-width': 2 }, prR);
  E('rect', { x: Rx, y: Ry + a, width: a, height: b, fill: tCol, stroke: YM9.sky, 'stroke-width': 2 }, prR);
  E('line', { x1: Rx, y1: Ry + a, x2: Rx + a, y2: Ry + Ssz, stroke: YM9.sky, 'stroke-width': 2 }, prR);
  T(prR, Rx + 105, Ry + 238, 'Empty area = a² + b²', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(proofG, 0, 174, 'Leftover areas MUST match  ⇒  a² + b² = c²  for EVERY right triangle!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Add vs Subtract decision card
  const addSubG = ym9Compare(d.fg,
    { title: 'HYPOTENUSE (HUGE → ADD)', col: YM9.good, body: 'Finding longest side **c**:\n**c² = a² + b²**\n**c = √(a² + b²)**\n\nAlways **square root** at the end!' },
    { title: 'SHORTER LEG (SUBTRACT)', col: YM9.bad, body: 'Finding shorter side **a**:\n**a² = c² − b²**\n**a = √(c² − b²)**\n\nHypotenuse² **minus** leg²!' },
    { w: 720 });

  // 4. Busting c = a + b / sqrt(3^2+4^2) = 7
  const mythG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.bad, 'stroke-width': 4 }, mythG);
  T(mythG, 0, -152, 'MYTH BUSTED:  WHY √(3² + 4²) IS NEVER 3 + 4!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left diagram: walking 3 + 4 = 7 around corner vs 5 straight across
  E('polygon', { points: '-290,90 -90,90 -90,-60', fill: 'rgba(56,189,248,0.12)', stroke: '#64748B', 'stroke-width': 2 }, mythG);
  E('polyline', { points: '-290,90 -90,90 -90,-60', fill: 'none', stroke: YM9.bad, 'stroke-width': 5, 'stroke-dasharray': '10 6' }, mythG);
  E('line', { x1: -290, y1: 90, x2: -90, y2: -60, stroke: YM9.good, 'stroke-width': 6 }, mythG);
  T(mythG, -190, 122, 'Round corner: 4 + 3 = 7', { size: 19, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(mythG, -238, -22, 'Diagonal = 5 ✓', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  // Right comparison
  E('rect', { x: -16, y: -102, width: 342, height: 86, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 2.5 }, mythG);
  T(mythG, 155, -52, '✗  √(3² + 4²) = 3 + 4 = 7', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const mStrike = strike(mythG, 14, -60, 296, YM9.bad);
  E('rect', { x: -16, y: 6, width: 342, height: 118, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 3 }, mythG);
  T(mythG, 155, 44, '✓  SQUARE → ADD → ROOT', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  T(mythG, 155, 86, '√(9 + 16) = √25 = 5', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mythG, 0, 162, 'Walking straight across the diagonal is strictly shorter than 3 + 4!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Four core Pythagorean triples + scaled multiples
  const tripG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, tripG);
  T(tripG, 0, -150, 'CORE PYTHAGOREAN TRIPLES (WHOLE NUMBERS!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const triples = [
    { x: -166, y: -62, t: '(3, 4, 5)', sub: '9 + 16 = 25', col: YM9.sky },
    { x: 166, y: -62, t: '(5, 12, 13)', sub: '25 + 144 = 169', col: YM9.good },
    { x: -166, y: 46, t: '(8, 15, 17)', sub: '64 + 225 = 289', col: YM9.rose },
    { x: 166, y: 46, t: '(7, 24, 25)', sub: '49 + 576 = 625', col: YM9.gold },
  ].map(b_ => {
    const g = G(tripG);
    E('rect', { x: b_.x - 150, y: b_.y - 44, width: 300, height: 88, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: b_.col, 'stroke-width': 3 }, g);
    T(g, b_.x, b_.y - 4, b_.t, { size: 30, weight: 800, anchor: 'middle', fill: b_.col });
    T(g, b_.x, b_.y + 28, b_.sub, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });
  const multBar = G(tripG);
  E('rect', { x: -316, y: 114, width: 632, height: 58, rx: 12, fill: 'rgba(167,139,250,0.18)', stroke: YM9.violet, 'stroke-width': 2.5 }, multBar);
  T(multBar, 0, 150, 'Plus multiples:  ×3 → (9, 12, 15)   ·   ×2 → (10, 24, 26)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 6. Worked Example: Legs 5 cm & 9 cm -> c to 1 d.p.
  const hypSt = ym9Steps(d.fg, 'FIND HYPOTENUSE (LEGS 5 cm & 9 cm · 1 d.p.)', [
    ['1. CASE', 'Finding hypotenuse **c** → **ADD** squares!'],
    ['2. SQUARE', 'c² = 5² + 9² = 25 + 81 = **106**'],
    ['3. ROOT', 'c = √106 = **10.2956…** cm'],
    ['4. ROUND', 'c = **10.3 cm** (1 d.p.)   Check: **10.3 > 9 ✓**'],
  ], { w: 720, stroke: YM9.good });

  // 7. Converse of Pythagoras (6,8,10 vs 5,6,8)
  const convG = ym9Compare(d.fg,
    { title: 'SIDES 6, 8, 10  ✓', col: YM9.good, body: 'Longest side **c = 10**:\n6² + 8² = 36 + 64 = **100**\n10² = **100**\n\n**Equal!** Right-angled opposite 10!' },
    { title: 'SIDES 5, 6, 8  ✗', col: YM9.bad, body: 'Longest side **c = 8**:\n5² + 6² = 25 + 36 = **61**\n8² = **64**\n\n**61 ≠ 64!** NOT right-angled!' },
    { w: 720 });

  /* shots */
  d.shot(0, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('proof') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('addsub') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('myth') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('triples') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('workhyp') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('converse') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(proofG, at('proof') + 0.06, end('proof') + 0.15, 765, 390);
  d.pop(addSubG, at('addsub') + 0.06, end('addsub') + 0.15, 770, 390);
  d.pop(mythG, at('myth') + 0.06, end('myth') + 0.15, 765, 390);
  d.pop(tripG, at('triples') + 0.06, end('triples') + 0.15, 770, 390);
  d.pop(hypSt, at('workhyp') + 0.06, end('workhyp') + 0.15, 765, 390);
  d.pop(convG, at('converse') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(sqA, P(t, mid('disc', 0.14), 0.25, linear));
    op(sqB, P(t, mid('disc', 0.28), 0.25, linear));
    op(sqC, P(t, mid('disc', 0.42), 0.25, linear));
    op(eqCard, P(t, mid('disc', 0.56), 0.28, linear));

    op(eqSign, P(t, mid('proof', 0.48), 0.25, linear));
    op(prR, P(t, mid('proof', 0.52), 0.35, linear));

    mStrike.set(P(t, mid('myth', 0.20), 0.35, easeOut));

    triples.forEach((g, i) => op(g, P(t, mid('triples', 0.12 + i * 0.14), 0.25, linear)));
    op(multBar, P(t, mid('triples', 0.72), 0.28, linear));

    hypSt.step(1 + 3 * P(t, at('workhyp') + 0.2, Math.max(1.5, end('workhyp') - at('workhyp') - 0.6), linear));
  };
});
