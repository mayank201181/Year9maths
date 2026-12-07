/* Scene 6: Recap & exam traps ("Save yourself some marks", short: "★").
   Three golden Memory Hook banners followed by six Year 9 Exam Trap cards. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ym9Director(S);

  d.add('stage', ym9StageBg(d.bg));
  d.who('zoe'); d.who('mr_goh'); d.who('quad'); d.who('trig'); d.who('slope');

  const cIntro = ym9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree **memory hooks** and six **Year 9 exam traps** — lock every one in before the quiz!', { w: 700, size: 30, stroke: YM9.gold, tab: 'RECAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Three Memory Hook banners */
  const hooksG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: YM9.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -148, 'THREE MEMORY HOOKS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hData = [
    ['1.  MAD – SPM', 'Multiply Add · Divide Subtract · Power Multiply', YM9.sky],
    ['2.  NEGATIVE POWER FLIPS, NEVER MINUS', 'a⁻ⁿ = 1/aⁿ  (reciprocal, never a negative answer!)', '#F06A8A'],
    ['3.  SEE-SAW BALANCE: FRONT DOWN → POWER UP', 'Front ÷10 ⇒ Power +1   ·   Front ×10 ⇒ Power −1', '#56D69B'],
  ];
  const hRows = hData.map(([h, sub, col], i) => {
    const rg = G(hooksG);
    const y = -74 + i * 102;
    E('rect', { x: -324, y: y - 38, width: 648, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -300, y - 4, h, { size: 22, weight: 800, fill: col });
    T(rg, -300, y + 28, sub, { size: 21, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  const trapCard = (num, title, wrong, right) => ym9Card(d.fg,
    `**${title}**\n✗  ${wrong}\n✓  **${right}**`,
    { w: 720, size: 29, stroke: '#EF4444', tab: `EXAM TRAP ${num}`, tabCol: '#DC2626', boldFill: '#56D69B' });

  const cT1 = trapCard(1, 'Never multiply bases or skip coefficients!', '2³ × 2⁴ = 4⁷   and   (3x²)² = 3x⁴', '2³ × 2⁴ = 2⁷   and   (3x²)² = 9x⁴');
  const cT2 = trapCard(2, 'Zero & negative index blunders!', '5⁰ = 0   and   2⁻³ = −8', '5⁰ = 1,   5x⁰ = 5,   (5x)⁰ = 1,   2⁻³ = 1/8');
  const cT3 = trapCard(3, 'Bracket every change-of-base swap!', '8ˣ = 2³⁺ˣ  (adding powers!)', '8ˣ = (2³)ˣ = 2³ˣ  (multiply powers!)');
  const cT4 = trapCard(4, 'Count decimal jumps, not trailing zeros!', '470,000 = 4.7 × 10⁴   and   0.0004 = 4 × 10⁻³', '470,000 = 4.7 × 10⁵   and   0.0004 = 4 × 10⁻⁴');
  const cT5 = trapCard(5, 'Compare powers first & watch double negatives!', '9.5×10⁻⁵ > 1.2×10⁻⁴   and   10⁴ ÷ 10⁻³ = 10¹', '1.2×10⁻⁴ > 9.5×10⁻⁵   and   10⁴ ÷ 10⁻³ = 10⁷');
  const cT6 = trapCard(6, 'Shift the right way & NEVER add exponents!', '0.4 × 10⁻³ = 4 × 10⁻²   or   3×10⁴ + 2×10⁵ = 5×10⁹', '0.4 × 10⁻³ = 4 × 10⁻⁴   and   match powers to add!');

  d.shot(0, { set: 'stage', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { trig: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { quad: { x: 205, y: 465, s: 0.95, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { zoe: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { mr_goh: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { set: 'stage', cast: { slope: { x: 205, y: 465, s: 0.95, mood: 'annoyed' } } });

  d.pop(cIntro, at('intro') + 0.05, end('intro') + 0.2, 765, 365);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 765, 375);
  d.pop(cT1, at('t1') + 0.05, end('t1') + 0.2, 765, 370);
  d.pop(cT2, at('t2') + 0.05, end('t2') + 0.2, 765, 370);
  d.pop(cT3, at('t3') + 0.05, end('t3') + 0.2, 765, 370);
  d.pop(cT4, at('t4') + 0.05, end('t4') + 0.2, 765, 370);
  d.pop(cT5, at('t5') + 0.05, end('t5') + 0.2, 765, 370);
  d.pop(cT6, at('t6') + 0.05, end('t6') + 0.4, 765, 370);

  return t => {
    d.upd(t);
    hRows.forEach((rg, i) => op(rg, P(t, at('hooks') + 0.1 + i * 1.4, 0.35, pop)));
  };
});
