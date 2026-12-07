/* Scene 7: Quick-fire quiz + callback stinger (Zoe gifts Mr Goh a fresh 1 × 10^0 whiteboard marker).
   ym9QuizScene hides the outro card automatically before sting1. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, "ZOE'S PEACE OFFERING", { size: 26, weight: 800, anchor: 'middle', fill: YM9.gold, ls: 2 });

  // Drawn whiteboard marker labelled "1 × 10⁰"
  const mk = G(panel); tr(mk, 0, -24);
  E('rect', { x: -188, y: -32, width: 300, height: 64, rx: 14, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 4 }, mk);
  E('rect', { x: 112, y: -26, width: 72, height: 52, rx: 10, fill: '#0F766E', stroke: '#0F172A', 'stroke-width': 4 }, mk);
  E('rect', { x: -208, y: -22, width: 22, height: 44, rx: 6, fill: '#0F766E', stroke: '#0F172A', 'stroke-width': 3 }, mk);
  T(mk, -38, 11, '1 × 10⁰ MARKER', { size: 27, weight: 800, anchor: 'middle', fill: '#0F172A' });

  const badge = chip(panel, '1 ≤ 1 < 10  ·  n = 0 (INTEGER)  ✓', { size: 23, fill: '#065F46', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(badge, 0, 72);
  const sub = T(panel, 0, 140, '“Cap it before it dries to 10⁻⁶!” — Mr Goh', { size: 25, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ym9QuizScene(S, {
    accent: YM9.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym9Pop(panel, t, at('sting1'), 760, 395);
      tr(mk, 0, -24, 1, Math.sin(t * 3) * 2.5);
      op(badge, P(t, at('sting2') + 0.05, 0.35, pop));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
