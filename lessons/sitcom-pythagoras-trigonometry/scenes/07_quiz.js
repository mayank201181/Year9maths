/* Scene 7: Quick-fire quiz + callback stinger.
   5 rapid questions with 4.0 s countdown ring + Practise outro (auto-hidden at sting1) +
   stinger: Zoe asks about spinning her exam paper; Trig reveals the Room M5 Black-Belt certificate! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -180, width: 690, height: 360, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'ROOM M5 · OFFICIAL GEOMETRY CERTIFICATE', { size: 22, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 1 });
  const badgeG = G(panel);
  E('rect', { x: -255, y: -88, width: 510, height: 158, rx: 18, fill: 'rgba(56,189,248,0.18)', stroke: YM9.sky, 'stroke-width': 4 }, badgeG);
  T(badgeG, 0, -36, '90° BOX SPOTTER · BLACK BELT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Spinning right-triangle icon + label
  const spinTri = G(badgeG); tr(spinTri, -155, 22);
  E('polygon', { points: '-36,24 36,24 36,-24', fill: 'rgba(86,214,155,0.28)', stroke: YM9.good, 'stroke-width': 3 }, spinTri);
  E('polyline', { points: '24,24 24,12 36,12', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, spinTri);
  T(badgeG, 36, 32, 'SPIN THE PAGE!', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sub = T(panel, 0, 124, '“Find the 90° box first — H, O, and A fall straight into place!”', { size: 21, weight: 700, anchor: 'middle', fill: YM9.good, font: FB });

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
      tr(spinTri, -155, 22, 1, S.reduce ? 0 : (t - at('sting1')) * 45);
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
