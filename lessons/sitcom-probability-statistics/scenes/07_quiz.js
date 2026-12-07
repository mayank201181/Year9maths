/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro +
   stinger: Zoe asks if Tails is overdue after HHHHH; Mr Goh reminds her coins have zero memory
   (P(Tails) = 50%) and she still owes the fixed grouped mean (920 / 40 = 23 min)! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -180, width: 690, height: 360, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -126, 'ROOM M5 · GAMBLER’S FALLACY CHECK', { size: 23, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 1 });
  // 5 Heads coins
  for (let i = 0; i < 5; i++) {
    const cx = -232 + i * 86;
    E('circle', { cx, cy: -42, r: 30, fill: 'rgba(245,183,49,0.22)', stroke: YM9.gold, 'stroke-width': 3 }, panel);
    T(panel, cx, -32, 'H', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  }
  const flip6 = G(panel);
  E('circle', { cx: 224, cy: -42, r: 36, fill: 'rgba(86,214,155,0.24)', stroke: YM9.good, 'stroke-width': 4 }, flip6);
  T(flip6, 224, -31, '50%', { size: 24, weight: 800, anchor: 'middle', fill: YM9.good });
  const badgeG = G(panel);
  E('rect', { x: -275, y: 20, width: 550, height: 84, rx: 16, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 3.5 }, badgeG);
  T(badgeG, 0, 56, 'COINS HAVE ZERO MEMORY!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(badgeG, 0, 88, 'P(Tails on Flip #6)  =  0.5  (still 50%!)', { size: 21, weight: 800, anchor: 'middle', fill: YM9.good });
  const sub = T(panel, 0, 144, '“And yes, Zoe — fix that mean: 920 ÷ 40 = 23 min!”', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ym9QuizScene(S, {
    accent: YM9.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym9Pop(panel, t, at('sting1'), 760, 395);
      const s2 = P(t, at('sting2'), 0.4, pop);
      op(flip6, 0.25 + 0.75 * clamp(s2));
      op(badgeG, 0.2 + 0.8 * clamp(s2));
      op(sub, P(t, mid('sting2', 0.42), 0.35, linear));
    },
  });
  return base;
});
