/* Scene 3: Cones & reverse volume.
   SHOWPIECE 1: 3 cones of water pouring into a matching cylinder (1/3, 2/3, 3/3 -> V = 1/3 pi r^2 h) ->
   SHOWPIECE 2: Cone cutaway with glowing internal right triangle (r, h, l; l^2 = r^2 + h^2) + triples ->
   High Volume, Slanted Surface + unrolled cone sector proof (CSA = pi r l) ->
   Solid cone worked Volume (96pi cm^3) -> Solid cone Pythagoras & Total SA (l=10, 96pi cm^2) ->
   Reverse volume 3-step blueprint -> Reverse cylinder worked steps (V=250pi, h=10 -> r=5) ->
   Cuboid reverse check (h = 6 cm) & sheet-metal cones. */
scene('cones', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.add('room', ym9Room(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  // 1. SHOWPIECE 1: 3 cones fill 1 matching cylinder
  const discG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.sky, 'stroke-width': 4 }, discG);
  T(discG, 0, -158, 'WATER-POUR DISCOVERY:  EXACTLY 3 CONES!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Hollow cone (apex -220, 88 inverted? Upright cone is clearer: apex -220, -82; base -220, 74, rx=62, ry=18)
  E('ellipse', { cx: -220, cy: 74, rx: 62, ry: 18, fill: 'rgba(56,189,248,0.34)', stroke: YM9.sky, 'stroke-width': 2.6 }, discG);
  E('path', { d: 'M-282,74 L-220,-82 L-158,74 Z', fill: 'rgba(56,189,248,0.22)', stroke: '#E2E8F0', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, discG);
  T(discG, -220, 118, 'Same r, same h', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Middle: x 3 badge + arrow
  const pourArr = arrow(discG, -134, 0, -34, 0, { color: '#FFE45C', width: 5 });
  const cBadge = chip(discG, '× 3 CONES', { size: 20, fill: '#0E7490', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(cBadge, -84, -36);
  // Right: Cylinder filling in thirds (cx=66, top=-82, bot=74, h=156, rx=62, ry=18)
  const fillClipId = 'cylFillEp9';
  const cp = E('clipPath', { id: fillClipId }, defs());
  E('rect', { x: 4, y: -82, width: 124, height: 156 }, cp);
  const waterR = E('rect', { x: 4, y: 74, width: 124, height: 0, fill: 'rgba(56,189,248,0.48)', 'clip-path': `url(#${fillClipId})` }, discG);
  E('path', { d: 'M4,-82 L4,74 A62,18 0 0 0 128,74 L128,-82', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2.8 }, discG);
  E('ellipse', { cx: 66, cy: -82, rx: 62, ry: 18, fill: 'rgba(148,163,184,0.14)', stroke: '#E2E8F0', 'stroke-width': 2.5 }, discG);
  // Third lines at y = 22 (1/3) and y = -30 (2/3)
  E('line', { x1: 4, y1: 22, x2: 128, y2: 22, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, discG);
  E('line', { x1: 4, y1: -30, x2: 128, y2: -30, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, discG);
  T(discG, 144, 54, '1/3', { size: 17, weight: 800, fill: '#FFE45C' });
  T(discG, 144, 2, '2/3', { size: 17, weight: 800, fill: '#FFE45C' });
  T(discG, 144, -50, '3/3', { size: 17, weight: 800, fill: YM9.good });
  // Right formula box
  const fBox = G(discG);
  E('rect', { x: 184, y: -86, width: 150, height: 178, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.8 }, fBox);
  T(fBox, 259, -46, 'CONE', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(fBox, 259, -16, 'VOLUME', { size: 20, weight: 800, anchor: 'middle', fill: YM9.good });
  T(fBox, 259, 34, 'V = ⅓πr²h', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fBox, 259, 72, '(Same 1/3 for', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(fBox, 259, 90, 'pyramids too!)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(discG, 0, 162, '3 × Cone Volume = Cylinder Volume (πr²h)  ⇒  V = (1/3)πr²h ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 2. SHOWPIECE 2: Cone cutaway with internal right triangle + triples
  const anatG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, anatG);
  T(anatG, 0, -158, 'CONE ANATOMY:  THE HIDDEN RIGHT TRIANGLE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cone on left: apex (-180,-96), base (-180,96), rx=104, ry=26
  E('ellipse', { cx: -180, cy: 96, rx: 104, ry: 26, fill: 'rgba(56,189,248,0.20)', stroke: '#CBD5E1', 'stroke-width': 2.5 }, anatG);
  E('path', { d: 'M-284,96 L-180,-96 L-76,96', fill: 'rgba(148,163,184,0.12)', stroke: '#E2E8F0', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, anatG);
  // Highlighted inner right triangle
  const triIn = G(anatG);
  E('polygon', { points: '-180,-96 -180,96 -76,96', fill: 'rgba(245,183,49,0.18)' }, triIn);
  E('line', { x1: -180, y1: -96, x2: -180, y2: 96, stroke: YM9.good, 'stroke-width': 4.5, 'stroke-dasharray': '8 5' }, triIn);
  E('line', { x1: -180, y1: 96, x2: -76, y2: 96, stroke: YM9.sky, 'stroke-width': 4.5 }, triIn);
  E('line', { x1: -180, y1: -96, x2: -76, y2: 96, stroke: YM9.bad, 'stroke-width': 4.5 }, triIn);
  E('polyline', { points: '-180,76 -160,76 -160,96', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2.5 }, triIn);
  T(anatG, -180, -108, 'Apex', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(triIn, -196, 8, 'h', { size: 24, weight: 800, anchor: 'end', fill: YM9.good });
  T(triIn, -128, 88, 'r', { size: 24, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(triIn, -110, -4, 'l', { size: 24, weight: 800, fill: YM9.bad });
  T(anatG, -180, 152, 'h ⊥ r   (90° right angle!)', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Right info cards
  E('rect', { x: -34, y: -112, width: 358, height: 108, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.gold, 'stroke-width': 2.6 }, anatG);
  T(anatG, 145, -76, 'PYTHAGORAS LINK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(anatG, 145, -36, 'l² = r² + h²', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -34, y: 12, width: 358, height: 136, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, anatG);
  T(anatG, 145, 44, 'EXAM FAVOURITE TRIPLES (r, h, l)', { size: 17, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(anatG, 145, 82, '(3, 4, 5)    ·    (5, 12, 13)', { size: 22, weight: 800, anchor: 'middle', fill: YM9.good });
  T(anatG, 145, 118, '(6, 8, 10)   ·    (8, 15, 17)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. High Volume, Slanted Surface + unrolled cone sector proof
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.good, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -152, 'HOOK:  HIGH VOLUME, SLANTED SURFACE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Volume vs CSA
  E('rect', { x: -326, y: -112, width: 320, height: 112, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: YM9.good, 'stroke-width': 2.5 }, hookG);
  T(hookG, -166, -78, 'HIGH VOLUME  (uses h)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.good });
  T(hookG, -166, -42, 'V = (1/3)πr²h', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -326, y: 16, width: 320, height: 132, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: YM9.rose, 'stroke-width': 2.5 }, hookG);
  T(hookG, -166, 50, 'SLANTED SURFACE  (uses l)', { size: 19, weight: 800, anchor: 'middle', fill: YM9.rose });
  T(hookG, -166, 86, 'CSA = πrl   (party hat)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hookG, -166, 122, 'Solid SA = πr² + πrl', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right: Unrolled cone = sector of radius l & arc 2pi r
  E('rect', { x: 14, y: -112, width: 312, height: 260, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: YM9.sky, 'stroke-width': 2.5 }, hookG);
  T(hookG, 170, -78, 'WHY CSA = πrl ?', { size: 20, weight: 800, anchor: 'middle', fill: YM9.sky });
  // Sector apex (170,-42), r=112, from 40 deg to 140 deg
  E('path', { d: 'M170,-42 L255.8,30.0 A112,112 0 0 1 84.2,30.0 Z', fill: 'rgba(56,189,248,0.26)', stroke: YM9.rose, 'stroke-width': 3 }, hookG);
  E('path', { d: 'M255.8,30.0 A112,112 0 0 1 84.2,30.0', fill: 'none', stroke: YM9.sky, 'stroke-width': 5 }, hookG);
  T(hookG, 232, -8, 'l', { size: 22, weight: 800, fill: YM9.rose });
  T(hookG, 170, 92, 'Arc = 2πr', { size: 19, weight: 800, anchor: 'middle', fill: YM9.sky });
  T(hookG, 170, 128, '½ × (2πr) × l = πrl  ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Worked solid cone part 1: Volume (r = 6, h = 8)
  const cone1C = ym9Card(d.fg,
    '**SOLID CONE VOLUME  (r = 6 cm, h = 8 cm):**\n•  Use **perpendicular height h = 8 cm** (never slant l!)\n•  **V = (1/3) × π × 6² × 8 = (1/3) × 288π**\n•  **V = 96π cm³**   ✓',
    { w: 700, size: 26, stroke: YM9.violet, icon: 'tick', tab: 'PART (A) · VOLUME', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // 5. Worked solid cone part 2: Pythagoras + Total SA
  const cone2St = ym9Steps(d.fg, 'PART (B) · SOLID CONE TOTAL SURFACE AREA', [
    ['1. SLANT l', 'l = √(6² + 8²) = √(36 + 64) = √100 = **10 cm**'],
    ['2. CURVED', 'CSA = π × 6 × 10  =  **60π cm²**'],
    ['3. BASE', 'Circle base = π × 6²  =  **36π cm²**'],
    ['4. TOTAL SA', '36π + 60π  =  **96π cm²**  ✓'],
  ], { w: 720, stroke: YM9.rose });

  // 6. Reverse volume 3-step blueprint
  const revMeth = ym9Steps(d.fg, 'REVERSE VOLUME:  EQUATION-FIRST METHOD', [
    ['1. FORMULA', 'Write down the exact volume formula for the shape'],
    ['2. PLUG IN', 'Substitute EVERY known number — including **V**!'],
    ['3. SOLVE', 'Multiply cone **V** by **3** first; cancel **π**; take **+√** for **r**'],
  ], { w: 720, stroke: YM9.gold });

  // 7. Worked reverse cylinder (V = 250pi, h = 10 -> r = 5)
  const revEx = ym9Steps(d.fg, 'REVERSE CYLINDER:  V = 250π cm³ · h = 10 cm', [
    ['1. FORMULA', 'π r² h  =  V'],
    ['2. SUB IN', 'π × r² × 10  =  250π   →   **10π r² = 250π**'],
    ['3. DIVIDE', 'Divide both sides by 10π:   **r² = 25**'],
    ['4. ROOT', 'Take positive square root:   **r = 5 cm**  ✓'],
  ], { w: 720, stroke: YM9.good });

  // 8. Cuboid reverse check + real-world sheet-metal sectors
  const revChk = ym9Card(d.fg,
    '**CUBOID REVERSE CHECK & REAL-WORLD CONES:**\n•  Cuboid **V = 360 cm³**, **l = 12**, **w = 5**:  **12 × 5 × h = 360** → **60h = 360** → **h = 6 cm** ✓\n•  Sheet-metal workers cut flat circular **sectors** of radius **l** and roll them into conical roofs, funnels, and loudspeakers!',
    { w: 700, size: 23, stroke: YM9.sky, icon: 'tick', tab: 'CHECK & APPLY', tabCol: '#0369A1', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('anat') - 0.05, { conf: 'trig', cast: { trig: { x: 255, y: 430, s: 1.02, mood: 'happy' } } })
    .shot(at('hook') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('cone1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('cone2') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('revmeth') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('revex') - 0.05, { conf: 'slope', cast: { slope: { x: 255, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('revchk') - 0.05, { set: 'room', cast: { zoe: { x: 205, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('disc') + 0.06, end('disc') + 0.15, 765, 390);
  d.pop(anatG, at('anat') + 0.06, end('anat') + 0.15, 765, 390);
  d.pop(hookG, at('hook') + 0.06, end('hook') + 0.15, 765, 390);
  d.pop(cone1C, at('cone1') + 0.06, end('cone1') + 0.15, 765, 385);
  d.pop(cone2St, at('cone2') + 0.06, end('cone2') + 0.15, 765, 390);
  d.pop(revMeth, at('revmeth') + 0.06, end('revmeth') + 0.15, 765, 385);
  d.pop(revEx, at('revex') + 0.06, end('revex') + 0.15, 765, 390);
  d.pop(revChk, at('revchk') + 0.06, Infinity, 765, 385);

  return t => {
    d.upd(t);
    // 3-step cylinder fill animation
    const f1 = P(t, mid('disc', 0.22), 0.32, easeOut);
    const f2 = P(t, mid('disc', 0.40), 0.32, easeOut);
    const f3 = P(t, mid('disc', 0.56), 0.32, easeOut);
    const fh = 156 * (f1 + f2 + f3) / 3;
    attr(waterR, 'y', 74 - fh);
    attr(waterR, 'height', fh);
    pourArr.set(P(t, mid('disc', 0.18), 0.32, easeOut));
    op(fBox, P(t, mid('disc', 0.58), 0.3, linear));
    op(triIn, P(t, mid('anat', 0.16), 0.35, linear));
    cone2St.step(1 + 3 * P(t, at('cone2') + 0.2, Math.max(1.3, end('cone2') - at('cone2') - 0.6), linear));
    revMeth.step(1 + 2 * P(t, at('revmeth') + 0.2, Math.max(1.3, end('revmeth') - at('revmeth') - 0.6), linear));
    revEx.step(1 + 3 * P(t, at('revex') + 0.2, Math.max(1.3, end('revex') - at('revex') - 0.6), linear));
  };
});
