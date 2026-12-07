/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro +
   stinger: Zoe asks if vertical lines are banned; Slope unveils the VIP badge x = k! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -118, 'ROOM M5 · OFFICIAL V.I.P. BADGE', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 1 });
  const badgeG = G(panel);
  E('rect', { x: -240, y: -82, width: 480, height: 150, rx: 18, fill: 'rgba(244,63,94,0.2)', stroke: YM9.rose, 'stroke-width': 4 }, badgeG);
  T(badgeG, 0, -32, 'VERTICAL LINE PASS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(badgeG, 0, 26, 'x = k', { size: 58, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sub = T(panel, 0, 122, '“Too steep for y = mx + c — so they get their own VIP badge!”', { size: 22, weight: 700, anchor: 'middle', fill: YM9.good, font: FB });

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
