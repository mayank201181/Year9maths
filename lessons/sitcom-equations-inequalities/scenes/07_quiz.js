/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro +
   stinger: Zoe asks why -3x = 12 didn't flip its equals sign; Slope spins = 180 degrees to show it stays =! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -118, 'WHY EQUATIONS NEVER LOOK FLIPPED', { size: 24, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 1 });
  // Top row: inequality flips > to <
  T(panel, -175, -36, '−3x > 12  →  x', { size: 30, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const inqG = G(panel); tr(inqG, -18, -46);
  E('circle', { r: 24, fill: 'rgba(239,68,68,0.22)', stroke: YM9.bad, 'stroke-width': 3 }, inqG);
  const inqT = T(inqG, 0, 10, '>', { size: 34, weight: 800, anchor: 'middle', fill: YM9.bad });
  T(panel, 115, -36, '−4   (FLIPS!)', { size: 28, weight: 800, anchor: 'middle', fill: YM9.bad });
  // Bottom row: equals spins 180 deg and stays =
  T(panel, -175, 42, '−3x = 12  →  x', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const eqG = G(panel); tr(eqG, -18, 32);
  E('circle', { r: 24, fill: 'rgba(34,197,94,0.24)', stroke: YM9.good, 'stroke-width': 3 }, eqG);
  T(eqG, 0, 11, '=', { size: 36, weight: 800, anchor: 'middle', fill: YM9.good });
  T(panel, 130, 42, '−4   (STILL =!)', { size: 28, weight: 800, anchor: 'middle', fill: YM9.good });
  const sub = T(panel, 0, 122, '“An equals sign flipped backwards is STILL an equals sign!”', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ym9QuizScene(S, {
    accent: YM9.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym9Pop(panel, t, at('sting1'), 760, 395);
      const p1 = P(t, mid('sting1', 0.35), 0.4, ease);
      tr(inqG, -18, -46, 1, p1 * 180);
      setText(inqT, p1 > 0.5 ? '<' : '>');
      inqT.setAttribute('transform', p1 > 0.5 ? 'rotate(180)' : '');
      const p2 = P(t, mid('sting2', 0.20), 0.55, ease);
      tr(eqG, -18, 32, 1, p2 * 180);
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
