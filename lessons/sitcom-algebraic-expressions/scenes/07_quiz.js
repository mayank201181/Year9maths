/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro +
   stinger: Zoe asks when she IS allowed to lose the middle term; Quad reveals DOTS! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -114, 'THE ONLY LEGAL DISAPPEARING MIDDLE', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 1 });
  const eqG = G(panel);
  T(eqG, 34, -24, '(x + a)(x − a) = x²', { size: 30, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(eqG, 112, -24, '− ax + ax', { size: 30, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(eqG, 192, -24, '− a²', { size: 30, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  const cancelL = strike(panel, 44, -34, 180, YM9.bad);
  const resT = T(panel, 0, 48, '=   x² − a²   (DOTS!)', { size: 42, weight: 800, anchor: 'middle', fill: YM9.good });
  const sub = T(panel, 0, 120, '“Only when +ax and −ax politely cancel each other out!”', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ym9QuizScene(S, {
    accent: YM9.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym9Pop(panel, t, at('sting1'), 760, 395);
      const s2 = P(t, at('sting2'), 0.4, pop);
      op(eqG, 0.35 + 0.65 * clamp(s2));
      cancelL.set(P(t, mid('sting2', 0.25), 0.45, easeOut));
      op(resT, P(t, mid('sting2', 0.35), 0.35, linear));
      op(sub, P(t, mid('sting2', 0.45), 0.35, linear));
    },
  });
  return base;
});
