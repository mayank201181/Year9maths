/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro +
   stinger: Zoe tries to claim a 14.499 cm pizza slice for extra crust;
   Mr Goh reminds her of ARC + TWO ARMS and strict < 14.5 cm! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -118, 'ROOM M5 PIZZA QUALITY CONTROL', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 1 });
  const badgeG = G(panel);
  E('rect', { x: -272, y: -82, width: 544, height: 152, rx: 18, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 4 }, badgeG);
  T(badgeG, 0, -32, 'EXTRA-CRUST CLAIM:  14.499 cm ✓', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(badgeG, 0, 28, '13.5 ≤ x < 14.5 cm', { size: 42, weight: 800, anchor: 'middle', fill: YM9.good });
  const sub = T(panel, 0, 122, '“Count arc + BOTH arms — hit 14.5 cm and it jumps to the 15 cm box!”', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const base = ym9QuizScene(S, {
    accent: YM9.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym9Pop(panel, t, at('sting1'), 760, 395);
      const s2 = P(t, at('sting2'), 0.4, pop);
      op(badgeG, 0.25 + 0.75 * clamp(s2));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
