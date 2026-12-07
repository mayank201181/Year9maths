/* Scene 7: Quick-fire quiz + stinger (Zoe tries the +20% then -20% £100 hoodie deal on Quad;
   Quad pays £96 and locks away Zoe's red marker!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, "QUAD'S HOODIE RECEIPT", { size: 28, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 2 });
  T(panel, 0, -56, '£100  ×  1.2  ×  0.8', { size: 40, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  const total = T(panel, 0, 34, '=  £96', { size: 80, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 122, '“And I’m locking up your red marker, Zoe!” — Quad', { size: 25, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ym9QuizScene(S, {
    accent: YM9.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym9Pop(panel, t, at('sting1'), 760, 395);
      const showPay = P(t, at('sting2'), 0.4, pop);
      op(total, 0.25 + 0.75 * clamp(showPay));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
