/* Scene 4: Similarity & SOH CAH TOA.
   SHOWPIECE 1: Three nested similar right triangles sharing 30 deg (H=4,O=2; H=6,O=3; H=10,O=5 -> 0.5 ALWAYS!) ->
   AAA similarity + scale factor k cancellation (kO)/(kH) = O/H -> sin 30 = 0.5 ->
   SHOWPIECE 2: Glowing SOH CAH TOA trio board (sin=O/H, cos=A/H, tan=O/A) ->
   Bounds & benchmarks (0 < sin,cos < 1; tan <1, =1 at 45, >1; sin 30 = cos 60 = 0.5; tan 45 = 1; sin theta = cos(90-theta)) ->
   Worked Example 1: Exact simplified fractions from 5-12-13 triangle ->
   Worked Example 2: Choosing TOA for 38 deg, A=14 cm, O=x ->
   Real-world trig: roof rafters (tan), 3 deg aviation glide slope (sin/tan), Mount Everest 1852 theodolites. */
scene('sohcahtoa', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: Three nested similar right triangles sharing 30 deg
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'NESTED SIMILAR RIGHT TRIANGLES  (θ = 30°)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Base line y=108, vertex at (-315, 108). tan(30) = 0.57735
  // Large: base=330 -> x=15, h=191 -> y=-83
  // Med: base=210 -> x=-105, h=121 -> y=-13
  // Small: base=130 -> x=-185, h=75 -> y=33
  const triL = G(discG), triM = G(discG), triS = G(discG);
  E('polygon', { points: '-315,108 15,108 15,-83', fill: 'rgba(86,214,155,0.14)', stroke: YM9.good, 'stroke-width': 3 }, triL);
  E('polyline', { points: '1,108 1,94 15,94', fill: 'none', stroke: YM9.good, 'stroke-width': 2 }, triL);
  T(triL, 24, 18, 'O=5', { size: 19, weight: 800, fill: YM9.good });
  T(triL, -108, -44, 'H=10', { size: 19, weight: 800, fill: YM9.good });

  E('polygon', { points: '-315,108 -105,108 -105,-13', fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 3 }, triM);
  E('polyline', { points: '-119,108 -119,94 -105,94', fill: 'none', stroke: YM9.sky, 'stroke-width': 2 }, triM);
  T(triM, -97, 52, 'O=3', { size: 19, weight: 800, fill: YM9.sky });
  T(triM, -196, 12, 'H=6', { size: 19, weight: 800, fill: YM9.sky });

  E('polygon', { points: '-315,108 -185,108 -185,33', fill: 'rgba(245,183,49,0.22)', stroke: '#FFE45C', 'stroke-width': 3 }, triS);
  E('polyline', { points: '-197,108 -197,96 -185,96', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2 }, triS);
  T(triS, -177, 74, 'O=2', { size: 18, weight: 800, fill: '#FFE45C' });
  T(triS, -264, 56, 'H=4', { size: 18, weight: 800, fill: '#FFE45C' });

  E('path', { d: 'M -258 108 A 57 57 0 0 0 -266 80', fill: 'none', stroke: YM9.rose, 'stroke-width': 3.5 }, discG);
  T(discG, -252, 99, '30°', { size: 19, weight: 800, fill: YM9.rose });

  // Right O / H table showing 2/4 = 3/6 = 5/10 = 0.5
  const r1 = G(discG), r2 = G(discG), r3 = G(discG);
  const mkRatioRow = (g, y, col, txt) => {
    E('rect', { x: 96, y: y - 34, width: 232, height: 68, rx: 12, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, 212, y + 8, txt, { size: 24, weight: 800, anchor: 'middle', fill: col });
  };
  mkRatioRow(r1, -68, '#FFE45C', '2 ÷ 4  =  0.5');
  mkRatioRow(r2, 16, YM9.sky, '3 ÷ 6  =  0.5');
  mkRatioRow(r3, 100, YM9.good, '5 ÷ 10 = 0.5');
  T(discG, 0, 166, 'Size changes — ratio O ÷ H stays LOCKED at 0.5 ALWAYS!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });

  // 2. Scale factor k cancellation card
  const scG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, scG);
  T(scG, 0, -150, 'WHY TRIG RATIOS ARE UNIVERSAL CONSTANTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scG, 0, -104, 'Angles (30°, 60°, 90°) match  ⇒  ALL triangles are SIMILAR (AAA)!', { size: 21, weight: 800, anchor: 'middle', fill: YM9.sky, font: FB });
  // Enlargement box showing (kO) / (kH) = O / H
  E('rect', { x: -306, y: -74, width: 612, height: 158, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: YM9.gold, 'stroke-width': 3 }, scG);
  T(scG, -150, -24, 'Enlarge by scale factor k:', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(scG, -150, 18, 'O → k·O   &   H → k·H', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(scG, -10, 4, 48, 4, { color: YM9.good, width: 5, head: 14 });
  // Fraction kO / kH = O / H
  T(scG, 110, -14, 'k · O', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: 66, y1: 4, x2: 154, y2: 4, stroke: '#FFFFFF', 'stroke-width': 3.5 }, scG);
  T(scG, 110, 40, 'k · H', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Diagonal cancel slashes over k
  const kSlash1 = E('line', { x1: 72, y1: -8, x2: 96, y2: -36, stroke: YM9.bad, 'stroke-width': 5 }, scG);
  const kSlash2 = E('line', { x1: 72, y1: 46, x2: 96, y2: 18, stroke: YM9.bad, 'stroke-width': 5 }, scG);
  T(scG, 188, 16, '=', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scG, 246, -14, 'O', { size: 30, weight: 800, anchor: 'middle', fill: YM9.rose });
  E('line', { x1: 218, y1: 4, x2: 274, y2: 4, stroke: YM9.good, 'stroke-width': 3.5 }, scG);
  T(scG, 246, 40, 'H', { size: 30, weight: 800, anchor: 'middle', fill: YM9.sky });
  const kRes = G(scG);
  E('rect', { x: -240, y: 106, width: 480, height: 64, rx: 14, fill: 'rgba(86,214,155,0.2)', stroke: YM9.good, 'stroke-width': 3 }, kRes);
  T(kRes, 0, 148, 'sin 30°  =  0.5  (in EVERY 30° triangle!)', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });

  // 3. SHOWPIECE 2: Glowing SOH CAH TOA trio board
  const sohG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, sohG);
  T(sohG, 0, -156, 'THE THREE TRIG RATIOS:   SOH · CAH · TOA', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cards = [
    { x: -224, tag: 'S O H', name: 'Sine', eq: 'sin θ = O ÷ H', col: YM9.rose, sub: 'Opp ÷ Hyp' },
    { x: 0, tag: 'C A H', name: 'Cosine', eq: 'cos θ = A ÷ H', col: YM9.sky, sub: 'Adj ÷ Hyp' },
    { x: 224, tag: 'T O A', name: 'Tangent', eq: 'tan θ = O ÷ A', col: YM9.good, sub: 'Opp ÷ Adj' },
  ].map(c_ => {
    const g = G(sohG);
    E('rect', { x: c_.x - 102, y: -116, width: 204, height: 248, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: c_.col, 'stroke-width': 3.5 }, g);
    T(g, c_.x, -68, c_.tag, { size: 38, weight: 800, anchor: 'middle', fill: c_.col });
    T(g, c_.x, -26, c_.name, { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('line', { x1: c_.x - 76, y1: -8, x2: c_.x + 76, y2: -8, stroke: '#475569', 'stroke-width': 2 }, g);
    T(g, c_.x, 42, c_.eq, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, c_.x, 96, c_.sub, { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });
  T(sohG, 0, 168, 'Colour guide:  O = Opposite  ·  A = Adjacent  ·  H = Hypotenuse', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Bounds & benchmarks panel
  const bndG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.rose, 'stroke-width': 4 }, bndG);
  T(bndG, 0, -158, 'ACUTE ANGLE BOUNDS  (0° < θ < 90°)  &  BENCHMARKS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -120, width: 312, height: 140, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: YM9.sky, 'stroke-width': 2.8 }, bndG);
  T(bndG, -168, -82, 'sin θ  &  cos θ', { size: 24, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(bndG, -168, -42, 'ALWAYS  0 < ratio < 1', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bndG, -168, -4, 'Because H > O and H > A!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 12, y: -120, width: 312, height: 140, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.8 }, bndG);
  T(bndG, 168, -82, 'tan θ  =  O ÷ A', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  T(bndG, 168, -42, 'Can be  < 1,  = 1,  or  > 1', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bndG, 168, -4, 'At 45°: O = A ⇒ tan 45° = 1!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const bmBox = G(bndG);
  E('rect', { x: -324, y: 40, width: 648, height: 130, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: YM9.gold, 'stroke-width': 2.8 }, bmBox);
  T(bmBox, 0, 76, 'KEY BENCHMARKS & COMPLEMENTARY LINK', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bmBox, 0, 114, 'sin 30° = 0.5    ·    cos 60° = 0.5    ·    tan 45° = 1', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bmBox, 0, 150, 'Complementary rule:   sin θ = cos(90° − θ)   (O & A swap!)', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good, font: FB });

  // 5. Worked Example 1: Exact ratios in 5-12-13 triangle
  const exG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.violet, 'stroke-width': 4 }, exG);
  T(exG, 0, -158, 'EXACT TRIG RATIOS:  5 – 12 – 13 TRIANGLE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Triangle left: (-300, 95), (-40, 95), (-40, -35) -> base 12 (260px), height 5 (130px)
  E('polygon', { points: '-300,95 -40,95 -40,-35', fill: 'rgba(167,139,250,0.16)', stroke: '#E2E8F0', 'stroke-width': 3 }, exG);
  E('polyline', { points: '-58,95 -58,77 -40,77', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.8 }, exG);
  E('path', { d: 'M -242 95 A 58 58 0 0 0 -248 69', fill: 'none', stroke: YM9.rose, 'stroke-width': 3.5 }, exG);
  T(exG, -230, 86, 'θ', { size: 22, weight: 800, fill: YM9.rose });
  T(exG, -184, 16, 'H = 13', { size: 21, weight: 800, anchor: 'end', fill: YM9.sky });
  T(exG, -28, 36, 'O = 5', { size: 21, weight: 800, fill: YM9.rose });
  T(exG, -170, 128, 'A = 12 cm', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  // 3 exact fraction strips on right
  const fracCards = [
    { y: -74, col: YM9.rose, txt: 'sin θ = O/H = 5/13' },
    { y: 16, col: YM9.sky, txt: 'cos θ = A/H = 12/13' },
    { y: 106, col: YM9.good, txt: 'tan θ = O/A = 5/12' },
  ].map(f_ => {
    const g = G(exG);
    E('rect', { x: 54, y: f_.y - 34, width: 274, height: 70, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: f_.col, 'stroke-width': 3 }, g);
    T(g, 191, f_.y + 9, f_.txt, { size: 24, weight: 800, anchor: 'middle', fill: f_.col });
    return g;
  });
  T(exG, 0, 170, 'Leave exact ratios as simplified fractions — NO calculator needed!', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Worked Example 2: Choosing TOA for 38 deg, A=14 cm, O=x
  const pkG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, pkG);
  T(pkG, 0, -158, 'CHOOSING THE RIGHT RATIO:  TICK YOUR 2 SIDES!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '-300,104 -60,104 -60,-64', fill: 'rgba(56,189,248,0.14)', stroke: '#E2E8F0', 'stroke-width': 3 }, pkG);
  E('polyline', { points: '-78,104 -78,86 -60,86', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.8 }, pkG);
  E('path', { d: 'M -242 104 A 58 58 0 0 0 -254 71', fill: 'none', stroke: YM9.rose, 'stroke-width': 3.5 }, pkG);
  T(pkG, -234, 94, '38°', { size: 20, weight: 800, fill: YM9.rose });
  E('line', { x1: -60, y1: 104, x2: -60, y2: -64, stroke: YM9.rose, 'stroke-width': 5.5 }, pkG);
  E('line', { x1: -300, y1: 104, x2: -60, y2: 104, stroke: YM9.good, 'stroke-width': 5.5 }, pkG);
  T(pkG, -46, 26, 'x (O)', { size: 22, weight: 800, fill: YM9.rose });
  T(pkG, -180, 136, 'A = 14 cm', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(pkG, -206, 4, 'H (unused)', { size: 18, weight: 700, anchor: 'end', fill: '#64748B', font: FB });
  // SOH CAH TOA selector on right
  const pkSOH = G(pkG), pkCAH = G(pkG), pkTOA = G(pkG);
  E('rect', { x: 42, y: -102, width: 90, height: 60, rx: 12, fill: 'rgba(30,41,59,0.6)', stroke: '#475569', 'stroke-width': 2 }, pkSOH);
  T(pkSOH, 87, -64, 'SOH', { size: 22, weight: 800, anchor: 'middle', fill: '#64748B' });
  E('rect', { x: 144, y: -102, width: 90, height: 60, rx: 12, fill: 'rgba(30,41,59,0.6)', stroke: '#475569', 'stroke-width': 2 }, pkCAH);
  T(pkCAH, 189, -64, 'CAH', { size: 22, weight: 800, anchor: 'middle', fill: '#64748B' });
  E('rect', { x: 246, y: -102, width: 90, height: 60, rx: 12, fill: 'rgba(86,214,155,0.28)', stroke: YM9.good, 'stroke-width': 3.5 }, pkTOA);
  T(pkTOA, 291, -64, 'TOA ✓', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  const pkEq = G(pkG);
  E('rect', { x: 42, y: -14, width: 294, height: 144, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: YM9.good, 'stroke-width': 3 }, pkEq);
  T(pkEq, 189, 26, 'Have A, want O  →  TAN!', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(pkEq, 189, 76, 'tan 38° = x ÷ 14', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pkEq, 189, 114, 'Always write the equation FIRST!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Real-world trigonometry (3 tiles from guide.ts)
  const rwG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.teal, 'stroke-width': 4 }, rwG);
  T(rwG, 0, -152, 'REAL-WORLD TRIGONOMETRY IN ACTION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rws = [
    { x: -224, col: YM9.gold, title: 'ROOF PITCH', l1: 'Architects cut', l2: 'roof rafters with', l3: 'Pythagoras & tan θ' },
    { x: 0, col: YM9.sky, title: '3° GLIDE SLOPE', l1: 'Airliners descend', l2: 'to runways using', l3: 'sin 3° & tan 3°' },
    { x: 224, col: YM9.good, title: 'EVEREST (1852)', l1: 'Worked out from', l2: 'miles away via', l3: 'theodolites & trig!' },
  ].map(r_ => {
    const g = G(rwG);
    E('rect', { x: r_.x - 102, y: -112, width: 204, height: 248, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: r_.col, 'stroke-width': 3 }, g);
    T(g, r_.x, -72, r_.title, { size: 20, weight: 800, anchor: 'middle', fill: r_.col });
    E('line', { x1: r_.x - 76, y1: -50, x2: r_.x + 76, y2: -50, stroke: '#475569', 'stroke-width': 2 }, g);
    T(g, r_.x, -6, r_.l1, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(g, r_.x, 30, r_.l2, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(g, r_.x, 76, r_.l3, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g;
  });
  T(rwG, 0, 168, 'One right-angled triangle model powers engineering, flight & surveying!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'room', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('ratios') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('bounds') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('exact') - 0.05, { conf: 'quad', cast: { quad: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('pick') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('world') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(scG, at('scale') + 0.06, end('scale') + 0.15, 765, 390);
  d.pop(sohG, at('ratios') + 0.06, end('ratios') + 0.15, 765, 390);
  d.pop(bndG, at('bounds') + 0.06, end('bounds') + 0.15, 770, 390);
  d.pop(exG, at('exact') + 0.06, end('exact') + 0.15, 770, 390);
  d.pop(pkG, at('pick') + 0.06, end('pick') + 0.15, 765, 390);
  d.pop(rwG, at('world') + 0.06, Infinity, 765, 390);

  return t => {
    d.upd(t);
    op(triS, P(t, mid('disc', 0.14), 0.25, linear));
    op(r1, P(t, mid('disc', 0.42), 0.25, linear));
    op(triM, P(t, mid('disc', 0.26), 0.25, linear));
    op(r2, P(t, mid('disc', 0.52), 0.25, linear));
    op(triL, P(t, mid('disc', 0.36), 0.25, linear));
    op(r3, P(t, mid('disc', 0.62), 0.25, linear));

    op(kSlash1, P(t, mid('scale', 0.50), 0.25, linear));
    op(kSlash2, P(t, mid('scale', 0.50), 0.25, linear));
    op(kRes, P(t, mid('scale', 0.62), 0.28, linear));

    cards.forEach((g, i) => op(g, P(t, mid('ratios', 0.12 + i * 0.22), 0.25, linear)));

    op(bmBox, P(t, mid('bounds', 0.54), 0.28, linear));

    fracCards.forEach((g, i) => op(g, P(t, mid('exact', 0.34 + i * 0.13), 0.25, linear)));

    op(pkTOA, 0.35 + 0.65 * P(t, mid('pick', 0.54), 0.25, linear));
    op(pkEq, P(t, mid('pick', 0.60), 0.28, linear));

    rws.forEach((g, i) => op(g, P(t, mid('world', 0.12 + i * 0.26), 0.28, linear)));
  };
});
