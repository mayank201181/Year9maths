/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro +
   stinger: Zoe asks if enlarging her lunchbox by k = 3 gives 3x or 9x sandwich area;
   Mr Goh confirms 9x area — measured from centre of enlargement, not the canteen queue! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -122, 'ROOM M5 CANTEEN · SCALE FACTOR k = 3', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 1 });
  const badgeG = G(panel);
  E('rect', { x: -275, y: -88, width: 550, height: 162, rx: 18, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 4 }, badgeG);
  // Left 1x1 mini sandwich vs right 3x3 grid of 9 sandwiches
  E('rect', { x: -242, y: -22, width: 34, height: 34, rx: 4, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 2.5 }, badgeG);
  T(badgeG, -172, 2, '× 3 →', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      E('rect', { x: -130 + c * 34, y: -56 + r * 34, width: 32, height: 32, rx: 4, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 2 }, badgeG);
    }
  }
  T(badgeG, 128, -22, '3 × 3 = 9× AREA!', { size: 30, weight: 800, anchor: 'middle', fill: YM9.good });
  T(badgeG, 128, 22, 'Sides × 3 · Area × 3²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sub = T(panel, 0, 126, '“Measure from the centre of enlargement — not the canteen queue!”', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ym9QuizScene(S, {
    accent: YM9.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym9Pop(panel, t, at('sting1'), 760, 395);
      const s2 = P(t, at('sting2'), 0.4, pop);
      op(badgeG, 0.55 + 0.45 * clamp(s2));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
