/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro +
   stinger: Zoe asks Changi tower for Runway 42 on 420 deg; Mr Goh stamps 000-359 ONLY! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -118, 'CHANGI TOWER · ROOM M5 CONTROL', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 1 });
  const badgeG = G(panel);
  E('rect', { x: -260, y: -82, width: 520, height: 152, rx: 18, fill: 'rgba(239,68,68,0.18)', stroke: YM9.bad, 'stroke-width': 4 }, badgeG);
  T(badgeG, 0, -32, 'RUNWAY 42 (420°) — DENIED!', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(badgeG, 0, 26, '000° – 359° ONLY', { size: 46, weight: 800, anchor: 'middle', fill: YM9.good });
  const sub = T(panel, 0, 122, '“Stick to Runway 02 / 20 — and always pack your leading zero!”', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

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
