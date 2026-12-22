import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "pythagoras-trigonometry-m1",
    title: "MCQ Paper 1 — Right-Angled Triangles & Pythagoras' Theorem",
    questions: [
      {
        id: "pythagoras-trigonometry-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "right-triangle-language",
        question: "In right-angled triangle {{ABC}}, the right angle is at vertex {{B}} ({{∠B = 90°}}). Which side is ALWAYS the hypotenuse?",
        options: ["Side {{AB}}", "Side {{BC}}", "Side {{AC}}", "Side {{AB}} or {{BC}}"],
        answerIndex: 2,
        hints: [
          "The hypotenuse always sits directly opposite the {{90°}} angle.",
          "Which side connects the two vertices that are NOT vertex {{B}}?",
        ],
        explanation:
          "Side {{AC}} is directly opposite the right angle at {{B}} (it does not touch {{B}}), so {{AC}} is always the hypotenuse and the longest side.",
      },
      {
        id: "pythagoras-trigonometry-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "right-triangle-language",
        question: "Right-angled triangle {{PQR}} has {{∠P = 90°}}, {{PQ = 8 cm}}, {{PR = 15 cm}}, and {{QR = 17 cm}}. Relative to angle {{∠Q}}, which side is the **opposite**?",
        options: ["{{PR (15 cm)}}", "{{PQ (8 cm)}}", "{{QR (17 cm)}}", "{{PQ (15 cm)}}"],
        answerIndex: 0,
        hints: [
          "Stand at vertex {{Q}} and look directly across the triangle.",
          "The opposite side does NOT touch vertex {{Q}}.",
        ],
        explanation:
          "Looking straight across from vertex {{Q}}, the side not touching {{Q}} is {{PR = 15 cm}}. Side {{QR = 17 cm}} is the hypotenuse (opposite {{90°}} at {{P}}), and {{PQ = 8 cm}} is adjacent to {{∠Q}}.",
      },
      {
        id: "pythagoras-trigonometry-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "right-triangle-language",
        question: "In right-angled triangle {{PQR}} with {{∠P = 90°}}, {{PQ = 8 cm}}, {{PR = 15 cm}}, and {{QR = 17 cm}}, which side is **adjacent** to angle {{∠R}}?",
        options: ["{{QR (17 cm)}}", "{{PQ (8 cm)}}", "{{PQ (15 cm)}}", "{{PR (15 cm)}}"],
        answerIndex: 3,
        hints: [
          "First identify the hypotenuse: {{QR = 17 cm}} is opposite {{∠P = 90°}}.",
          "The adjacent side to {{∠R}} connects vertex {{R}} to the right angle {{P}}.",
        ],
        explanation:
          "Side {{PR = 15 cm}} runs between angle {{∠R}} and the {{90°}} angle at {{P}}, so it is adjacent to {{∠R}}. Although {{QR}} also touches {{R}}, {{QR}} is always the hypotenuse.",
      },
      {
        id: "pythagoras-trigonometry-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "right-triangle-language",
        question: "One acute angle of a right-angled triangle measures {{34°}}. What is the size of the other acute angle?",
        options: ["{{46°}}", "{{56°}}", "{{66°}}", "{{146°}}"],
        answerIndex: 1,
        hints: [
          "Angles in any triangle add up to {{180°}}, and one angle is already {{90°}}.",
          "Therefore the two acute angles sum to {{90°}}: compute {{90° - 34°}}.",
        ],
        explanation:
          "The two acute angles in any right-angled triangle are complementary: {{90° - 34° = 56°}}. Writing {{146°}} mistakenly subtracts {{34°}} from {{180°}}.",
      },
      {
        id: "pythagoras-trigonometry-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pythagoras-theorem",
        question: "A right-angled triangle has perpendicular sides {{9 cm}} and {{12 cm}}. What is the length of its hypotenuse?",
        options: ["{{21 cm}}", "{{10.5 cm}}", "{{15 cm}}", "{{225 cm}}"],
        answerIndex: 2,
        hints: [
          "Finding the hypotenuse → ADD the squares: {{c^2 = 9^2 + 12^2}}.",
          "Remember to take the square root of {{81 + 144 = 225}}!",
        ],
        explanation:
          "{{c^2 = 9^2 + 12^2 = 81 + 144 = 225}}, so {{c = sqrt(225) = 15 cm}} (a {{3 * (3, 4, 5)}} triple!). Leaving {{225 cm}} forgets the final square root.",
      },
      {
        id: "pythagoras-trigonometry-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pythagoras-theorem",
        question: "Find the hypotenuse of a right-angled triangle whose two shorter sides are {{7 cm}} and {{24 cm}}.",
        options: ["{{25 cm}}", "{{31 cm}}", "{{23 cm}}", "{{26 cm}}"],
        answerIndex: 0,
        hints: [
          "Compute {{7^2 + 24^2 = 49 + 576}}.",
          "Find {{sqrt(625)}}.",
        ],
        explanation:
          "{{c^2 = 49 + 576 = 625}}, giving {{c = sqrt(625) = 25 cm}} — the classic {{(7, 24, 25)}} Pythagorean triple!",
      },
      {
        id: "pythagoras-trigonometry-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A right-angled triangle has hypotenuse {{17 cm}} and one shorter side {{8 cm}}. What is the length of the other shorter side?",
        options: ["{{9 cm}}", "{{18.8 cm}}", "{{13 cm}}", "{{15 cm}}"],
        answerIndex: 3,
        hints: [
          "You are finding a SHORTER side, so SUBTRACT the squares: {{a^2 = 17^2 - 8^2}}.",
          "{{289 - 64 = 225}}; now take the square root!",
        ],
        explanation:
          "Subtracting squares gives {{a^2 = 17^2 - 8^2 = 289 - 64 = 225}}, so {{a = sqrt(225) = 15 cm}}. Adding squares wrongly yields {{18.8 cm}}, which is longer than the hypotenuse!",
      },
      {
        id: "pythagoras-trigonometry-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A right-angled triangle has hypotenuse {{20 cm}} and one perpendicular side {{16 cm}}. Calculate the other perpendicular side.",
        options: ["{{4 cm}}", "{{12 cm}}", "{{14 cm}}", "{{25.6 cm}}"],
        answerIndex: 1,
        hints: [
          "Subtract squares because {{20 cm}} is already the hypotenuse: {{20^2 - 16^2}}.",
          "Compute {{sqrt(400 - 256)}}.",
        ],
        explanation:
          "{{a^2 = 400 - 256 = 144}}, so {{a = 12 cm}} (a {{4 * (3, 4, 5)}} triangle). Subtracting {{20 - 16 = 4}} ignores squaring completely.",
      },
      {
        id: "pythagoras-trigonometry-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "Calculate the hypotenuse of a right-angled triangle with legs {{8 cm}} and {{11 cm}}, giving your answer to {{1}} decimal place.",
        options: ["{{7.5 cm}}", "{{19.0 cm}}", "{{13.6 cm}}", "{{13.9 cm}}"],
        answerIndex: 2,
        hints: [
          "Finding the hypotenuse → add squares: {{c^2 = 8^2 + 11^2 = 64 + 121}}.",
          "Evaluate {{sqrt(185)}} and round to {{1}} d.p.",
        ],
        explanation:
          "{{c = sqrt(64 + 121) = sqrt(185) = 13.601... = 13.6 cm}} (to {{1}} d.p.). Choosing {{7.5 cm}} comes from mistakenly subtracting {{121 - 64 = 57}}.",
      },
      {
        id: "pythagoras-trigonometry-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A right-angled triangle has hypotenuse {{14 cm}} and one shorter side {{9 cm}}. Find the other shorter side to {{1}} decimal place.",
        options: ["{{10.7 cm}}", "{{16.6 cm}}", "{{5.0 cm}}", "{{11.5 cm}}"],
        answerIndex: 0,
        hints: [
          "Finding a shorter side → subtract squares: {{14^2 - 9^2 = 196 - 81}}.",
          "Evaluate {{sqrt(115)}} and round to {{1}} d.p.",
        ],
        explanation:
          "{{a = sqrt(196 - 81) = sqrt(115) = 10.723... = 10.7 cm}} (to {{1}} d.p.). Choosing {{16.6 cm}} mistakenly adds squares and exceeds the hypotenuse.",
      },
      {
        id: "pythagoras-trigonometry-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "Which set of three side lengths forms an EXACT right-angled triangle?",
        options: [
          "{{6 cm, 8 cm, 12 cm}}",
          "{{5 cm, 7 cm, 9 cm}}",
          "{{8 cm, 12 cm, 15 cm}}",
          "{{9 cm, 40 cm, 41 cm}}",
        ],
        answerIndex: 3,
        hints: [
          "Test the converse of Pythagoras: check whether {{(" + '"short"' + ")^2 + (" + '"medium"' + ")^2 = (" + '"longest"' + ")^2}}.",
          "Check {{9^2 + 40^2 = 81 + 1600 = 1681}} and compare with {{41^2}}!",
        ],
        explanation:
          "{{9^2 + 40^2 = 81 + 1600 = 1681 = 41^2}}, so {{(9, 40, 41)}} is an exact right-angled triangle. Every other triple fails {{a^2 + b^2 = c^2}}.",
      },
      {
        id: "pythagoras-trigonometry-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "Find the straight-line distance between points {{A(-2, 1)}} and {{B(3, 13)}} on a coordinate grid.",
        options: ["{{17 units}}", "{{13 units}}", "{{11 units}}", "{{12 units}}"],
        answerIndex: 1,
        hints: [
          "Find horizontal change {{dx = 3 - (-2) = 5}} and vertical change {{dy = 13 - 1 = 12}}.",
          "Apply Pythagoras: {{d = sqrt(5^2 + 12^2)}}.",
        ],
        explanation:
          "The horizontal step is {{5}} and vertical step is {{12}}, forming a {{5–12–13}} right-angled triangle with straight-line distance {{sqrt(25 + 144) = 13}} units.",
      },
      {
        id: "pythagoras-trigonometry-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "An isosceles triangle has two equal sides of {{13 cm}} and a base of {{10 cm}}. What is its perpendicular height?",
        options: ["{{8.3 cm}}", "{{16.4 cm}}", "{{12 cm}}", "{{11 cm}}"],
        answerIndex: 2,
        hints: [
          "First halve the base: {{10 / 2 = 5 cm}}.",
          "Apply Pythagoras to the right-angled half-triangle with hypotenuse {{13 cm}} and base {{5 cm}}.",
        ],
        explanation:
          "Half the base is {{5 cm}}, so {{h = sqrt(13^2 - 5^2) = sqrt(169 - 25) = sqrt(144) = 12 cm}}. Forgetting to halve the base gives {{sqrt(169 - 100) = 8.3 cm}}.",
      },
      {
        id: "pythagoras-trigonometry-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A {{6.5 m}} ladder leans against a vertical wall with its foot {{2.5 m}} horizontally from the wall. How high up the wall does the top of the ladder reach?",
        options: ["{{6.0 m}}", "{{4.0 m}}", "{{7.0 m}}", "{{5.5 m}}"],
        answerIndex: 0,
        hints: [
          "The ladder is the slanted **hypotenuse** ({{6.5 m}}), and the ground distance is {{2.5 m}}.",
          "Subtract squares: {{h = sqrt(6.5^2 - 2.5^2) = sqrt(42.25 - 6.25)}}.",
        ],
        explanation:
          "{{h^2 = 6.5^2 - 2.5^2 = 42.25 - 6.25 = 36}}, so {{h = 6.0 m}} (notice {{6.5, 2.5, 6.0}} is simply half of the {{5–12–13}} triple!).",
      },
      {
        id: "pythagoras-trigonometry-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        question: "A rhombus has diagonals of length {{12 cm}} and {{16 cm}} that bisect each other at {{90°}}. What is the **perimeter** of the rhombus?",
        options: ["{{20 cm}}", "{{28 cm}}", "{{56 cm}}", "{{40 cm}}"],
        answerIndex: 3,
        hints: [
          "The two diagonals split the rhombus into four congruent right-angled triangles with legs equal to HALF each diagonal.",
          "Half-diagonals are {{6 cm}} and {{8 cm}}, so each outer edge has length {{sqrt(6^2 + 8^2) = 10 cm}}.",
          "A rhombus has {{4}} equal sides — multiply one side by {{4}}!",
        ],
        explanation:
          "Half-diagonals are {{6 cm}} and {{8 cm}}, giving side length {{sqrt(36 + 64) = 10 cm}}. Since all {{4}} sides of a rhombus are equal, the perimeter is {{4 * 10 = 40 cm}}.",
      },
      {
        id: "pythagoras-trigonometry-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A rectangular television screen measures {{72 cm}} wide and {{54 cm}} high. What is the exact length of its diagonal?",
        options: ["{{63 cm}}", "{{90 cm}}", "{{126 cm}}", "{{47.6 cm}}"],
        answerIndex: 1,
        hints: [
          "The diagonal splits the rectangle into two right-angled triangles with perpendicular legs {{72 cm}} and {{54 cm}}.",
          "Finding the hypotenuse → ADD squares: {{d = sqrt(72^2 + 54^2)}} (notice this is a scaled {{3–4–5}} triple!).",
        ],
        explanation:
          "{{d = sqrt(72^2 + 54^2) = sqrt(5184 + 2916) = sqrt(8100) = 90 cm}} (an {{18 * (3, 4, 5)}} triple). Adding {{72 + 54 = 126 cm}} skips squaring, while {{47.6 cm}} mistakenly subtracts squares instead of adding.",
      },
      {
        id: "pythagoras-trigonometry-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A surveyor plots two boundary markers on a coordinate plan at {{J(-4, -3)}} and {{K(5, 2)}}, where {{1}} grid unit represents {{1 m}}. Calculate the straight-line length of fence {{JK}} to {{1}} decimal place.",
        options: ["{{10.3 m}}", "{{1.4 m}}", "{{7.5 m}}", "{{14.0 m}}"],
        answerIndex: 0,
        hints: [
          "Carefully subtract negative coordinates: {{dx = 5 - (-4) = 9 m}} and {{dy = 2 - (-3) = 5 m}}.",
          "Apply Pythagoras: {{d = sqrt(9^2 + 5^2) = sqrt(106)}} and round to {{1}} d.p.",
        ],
        explanation:
          "The horizontal step is {{5 - (-4) = 9 m}} and vertical step is {{2 - (-3) = 5 m}}, giving {{d = sqrt(81 + 25) = sqrt(106) = 10.295... = 10.3 m}} (to {{1}} d.p.). Getting {{1.4 m}} comes from computing {{5 - 4 = 1}} and {{2 - 3 = -1}} (sign error with negative coordinates), and {{7.5 m}} wrongly subtracts squares.",
      },
      {
        id: "pythagoras-trigonometry-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "An isosceles triangle has two equal sides of {{25 cm}} and a base of {{14 cm}}. What is the **area** of the triangle?",
        options: ["{{175 cm^2}}", "{{336 cm^2}}", "{{168 cm^2}}", "{{84 cm^2}}"],
        answerIndex: 2,
        hints: [
          "Drop a perpendicular height to split the {{14 cm}} base in half ({{7 cm}} each side).",
          "Find the height using Pythagoras: {{h = sqrt(25^2 - 7^2) = 24 cm}}, then use Area {{= 1/2 * " + '"base"' + " * " + '"height"' + "}} with the FULL {{14 cm}} base.",
        ],
        explanation:
          "Half the base is {{7 cm}}, so perpendicular height {{h = sqrt(25^2 - 7^2) = sqrt(576) = 24 cm}}. The total area is {{1/2 * 14 * 24 = 168 cm^2}}. Choosing {{175 cm^2}} wrongly uses the slanted {{25 cm}} side as height, while {{84 cm^2}} only finds the area of one half-triangle and {{336 cm^2}} forgets the {{1/2}}.",
      },
      {
        id: "pythagoras-trigonometry-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        question: "A delivery drone flies {{18 km}} due East, then {{24 km}} due North, and finally {{8 km}} due West. What is its straight-line distance from its starting point?",
        options: ["{{30 km}}", "{{26 km}}", "{{34 km}}", "{{21.8 km}}"],
        answerIndex: 1,
        hints: [
          "Combine the East and West legs first to find the net horizontal displacement: {{18 - 8 = 10 km}} East.",
          "Now form a right-angled triangle with legs {{10 km}} East and {{24 km}} North, and compute {{sqrt(10^2 + 24^2)}}.",
        ],
        explanation:
          "Net East displacement is {{18 - 8 = 10 km}} and North displacement is {{24 km}}, giving straight-line distance {{sqrt(10^2 + 24^2) = sqrt(100 + 576) = sqrt(676) = 26 km}}. Choosing {{30 km}} ignores the {{8 km}} West leg (computing {{sqrt(18^2 + 24^2)}}), while {{21.8 km}} mistakenly subtracts squares.",
      },
      {
        id: "pythagoras-trigonometry-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        question: "Two right-angled triangles {{ABC}} and {{ACD}} share side {{AC}}, with {{∠B = 90°}} and {{∠ACD = 90°}}. Given {{AB = 6 cm}}, {{BC = 8 cm}}, and {{AD = 26 cm}}, find the exact length of {{CD}}.",
        options: ["{{27.9 cm}}", "{{16 cm}}", "{{21.9 cm}}", "{{24 cm}}"],
        answerIndex: 3,
        hints: [
          "First work in {{△ABC}} (right angle at {{B}}) to find the shared side {{AC = sqrt(6^2 + 8^2)}}.",
          "Now move to {{△ACD}}: since {{∠ACD = 90°}}, side {{AD = 26 cm}} is the **hypotenuse**.",
          "Subtract squares to find shorter leg {{CD = sqrt(26^2 - 10^2)}}.",
        ],
        explanation:
          "In {{△ABC}}, {{AC = sqrt(6^2 + 8^2) = 10 cm}}. In {{△ACD}}, {{AD = 26 cm}} is opposite {{∠ACD = 90°}} (the hypotenuse), so {{CD = sqrt(26^2 - 10^2) = sqrt(676 - 100) = sqrt(576) = 24 cm}}. Choosing {{27.9 cm}} mistakenly adds {{26^2 + 10^2}}, while {{16 cm}} simply subtracts {{26 - 10}} without squaring.",
      },
    ],
  },
  {
    id: "pythagoras-trigonometry-m2",
    title: "MCQ Paper 2 — Similar Right Triangles & SOHCAHTOA Ratios",
    questions: [
      {
        id: "pythagoras-trigonometry-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "similar-right-triangles-ratios",
        question: "Why does {{sin(40°)}} have the exact same value in every right-angled triangle containing a {{40°}} angle, no matter how big or small?",
        options: [
          "Because all such triangles have equal areas",
          "Because all such triangles are similar (AAA)",
          "Because the hypotenuse is always {{10 cm}}",
          "Because all three sides are always equal",
        ],
        answerIndex: 1,
        hints: [
          "If two right-angled triangles share a {{40°}} angle, what are ALL three of their angles?",
          "Both have angles {{40°, 50°, 90°}}, so one is an exact enlargement of the other!",
        ],
        explanation:
          "Every right-angled triangle with a {{40°}} angle has angles {{40°, 50°, 90°}}, so they are all **similar** (AAA). Enlarging scales both {{O}} and {{H}} by the same factor {{k}}, leaving {{O / H}} constant.",
      },
      {
        id: "pythagoras-trigonometry-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "similar-right-triangles-ratios",
        question: "Which ratio correctly defines {{cos(theta)}} in a right-angled triangle?",
        options: [
          "{{(" + '"Opposite"' + ")/(" + '"Hypotenuse"' + ")}}",
          "{{(" + '"Opposite"' + ")/(" + '"Adjacent"' + ")}}",
          "{{(" + '"Adjacent"' + ")/(" + '"Hypotenuse"' + ")}}",
          "{{(" + '"Hypotenuse"' + ")/(" + '"Adjacent"' + ")}}",
        ],
        answerIndex: 2,
        hints: [
          "Recall the middle part of **SOH · CAH · TOA**.",
          "**C**osine = **A**djacent ÷ **H**ypotenuse.",
        ],
        explanation:
          "From **CAH**, {{cos(theta) = " + '"Adjacent"' + " / " + '"Hypotenuse"' + "}}. Dividing Hypotenuse by Adjacent gives the reciprocal, which would be greater than {{1}}.",
      },
      {
        id: "pythagoras-trigonometry-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "similar-right-triangles-ratios",
        question: "Which ratio correctly defines {{tan(theta)}} in a right-angled triangle?",
        options: [
          "{{(" + '"Opposite"' + ")/(" + '"Adjacent"' + ")}}",
          "{{(" + '"Adjacent"' + ")/(" + '"Opposite"' + ")}}",
          "{{(" + '"Opposite"' + ")/(" + '"Hypotenuse"' + ")}}",
          "{{(" + '"Adjacent"' + ")/(" + '"Hypotenuse"' + ")}}",
        ],
        answerIndex: 0,
        hints: [
          "Recall the final part of **SOH · CAH · TOA**.",
          "**T**angent = **O**pposite ÷ **A**djacent.",
        ],
        explanation:
          "From **TOA**, {{tan(theta) = " + '"Opposite"' + " / " + '"Adjacent"' + "}} — tangent is the only ratio that does not use the hypotenuse.",
      },
      {
        id: "pythagoras-trigonometry-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "A right-angled triangle has sides {{3 cm}}, {{4 cm}}, and {{5 cm}}. Acute angle {{theta}} is opposite the {{3 cm}} side. What is the exact value of {{sin(theta)}}?",
        options: ["{{4/5}}", "{{3/4}}", "{{5/3}}", "{{3/5}}"],
        answerIndex: 3,
        hints: [
          "Label {{H = 5}}, {{O = 3}}, and {{A = 4}}.",
          "Use **SOH**: {{sin(theta) = O / H}}.",
        ],
        explanation:
          "With {{O = 3}} and {{H = 5}}, {{sin(theta) = 3/5}}. Meanwhile {{4/5}} is {{cos(theta)}} and {{3/4}} is {{tan(theta)}}.",
      },
      {
        id: "pythagoras-trigonometry-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "A right-angled triangle has sides {{5 cm}}, {{12 cm}}, and {{13 cm}}. Acute angle {{theta}} is opposite the {{12 cm}} side. What is the exact value of {{cos(theta)}}?",
        options: ["{{12/13}}", "{{5/13}}", "{{5/12}}", "{{12/5}}"],
        answerIndex: 1,
        hints: [
          "Since {{12 cm}} is Opposite to {{theta}} and {{13 cm}} is the Hypotenuse, the Adjacent side must be {{5 cm}}.",
          "Use **CAH**: {{cos(theta) = A / H}}.",
        ],
        explanation:
          "Relative to {{theta}}, {{H = 13}}, {{O = 12}}, and {{A = 5}}, so {{cos(theta) = A / H = 5/13}}. Writing {{12/13}} gives {{sin(theta)}} instead.",
      },
      {
        id: "pythagoras-trigonometry-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "A right-angled triangle has sides {{8 cm}}, {{15 cm}}, and {{17 cm}}. Angle {{theta}} is opposite the {{15 cm}} side. What is the exact value of {{tan(theta)}}?",
        options: ["{{15/17}}", "{{8/15}}", "{{15/8}}", "{{8/17}}"],
        answerIndex: 2,
        hints: [
          "Identify {{O = 15}} and {{A = 8}} (ignore {{H = 17}} for tan).",
          "Use **TOA**: {{tan(theta) = O / A}}.",
        ],
        explanation:
          "{{tan(theta) = O / A = 15/8}}. Note that {{tan(theta)}} CAN be greater than {{1}} whenever the opposite side is longer than the adjacent side!",
      },
      {
        id: "pythagoras-trigonometry-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "A right-angled triangle has sides {{9 cm}}, {{12 cm}}, and {{15 cm}}. Angle {{theta}} lies between the {{12 cm}} and {{15 cm}} sides. What is {{tan(theta)}} in simplest form?",
        options: ["{{3/4}}", "{{4/5}}", "{{3/5}}", "{{4/3}}"],
        answerIndex: 0,
        hints: [
          "Angle {{theta}} touches {{15 cm}} ({{H}}) and {{12 cm}} ({{A}}), so {{O = 9 cm}}.",
          "Write {{tan(theta) = 9 / 12}} and simplify by dividing top and bottom by {{3}}.",
        ],
        explanation:
          "Since {{O = 9}} and {{A = 12}}, {{tan(theta) = 9/12 = 3/4}}. Flipping the fraction to {{4/3}} uses {{A / O}} by mistake.",
      },
      {
        id: "pythagoras-trigonometry-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "For any acute angle {{theta}} ({{0° < theta < 90°}}) in a right-angled triangle, which statement is ALWAYS true?",
        options: [
          "{{tan(theta)}} is always strictly less than {{1}}",
          "{{sin(theta)}} is always larger than {{cos(theta)}}",
          "{{cos(theta)}} is always strictly larger than {{1}}",
          "{{sin(theta)}} and {{cos(theta)}} are both less than {{1}}",
        ],
        answerIndex: 3,
        hints: [
          "Compare the lengths of {{O}} and {{A}} against the hypotenuse {{H}}.",
          "Because {{H}} is strictly the longest side, both {{O / H}} and {{A / H}} must be less than {{1}}.",
        ],
        explanation:
          "Since {{O < H}} and {{A < H}}, both {{sin(theta) = O/H}} and {{cos(theta) = A/H}} are strictly less than {{1}}. By contrast, {{tan(theta)}} exceeds {{1}} whenever {{theta > 45°}}.",
      },
      {
        id: "pythagoras-trigonometry-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "What is the exact value of {{tan(45°)}}?",
        options: ["{{0.5}}", "{{1}}", "{{2}}", "{{0.7}}"],
        answerIndex: 1,
        hints: [
          "A right-angled triangle with a {{45°}} angle has angles {{45°, 45°, 90°}} — it is ISOSCELES!",
          "Because the opposite and adjacent legs have equal lengths ({{O = A}}), what is {{O / A}}?",
        ],
        explanation:
          "In a {{45°–45°–90°}} triangle, {{O = A}}, so {{tan(45°) = O / A = 1}} exactly.",
      },
      {
        id: "pythagoras-trigonometry-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "In a right-angled triangle, you know an acute angle is {{36°}} and the **opposite** side is {{11 cm}}. You want to find the **hypotenuse**. Which trig ratio should you use?",
        options: ["Cosine (CAH)", "Tangent (TOA)", "Sine (SOH)", "Pythagoras only"],
        answerIndex: 2,
        hints: [
          "List the two sides involved: **Opposite (O)** and **Hypotenuse (H)**.",
          "Match **O** and **H** inside **SOH · CAH · TOA**.",
        ],
        explanation:
          "The known side is **O** and the target side is **H**, which matches **SOH** → **Sine** ({{sin(36°) = 11 / H}}).",
      },
      {
        id: "pythagoras-trigonometry-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "In a right-angled triangle, you know an acute angle is {{52°}} and the **adjacent** side is {{14 cm}}. You want to calculate the **opposite** side. Which trig ratio should you use?",
        options: ["Tangent (TOA)", "Cosine (CAH)", "Sine (SOH)", "Inverse sine"],
        answerIndex: 0,
        hints: [
          "The two sides involved are **Adjacent (A)** and **Opposite (O)**; the hypotenuse is not involved.",
          "Which of SOH, CAH, TOA uses **O** and **A**?",
        ],
        explanation:
          "**O** and **A** belong to **TOA** → **Tangent** ({{tan(52°) = O / 14}}). Inverse sine is for finding angles, not lengths.",
      },
      {
        id: "pythagoras-trigonometry-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "A right-angled triangle has adjacent side {{9 cm}} and hypotenuse {{15 cm}} relative to acute angle {{theta}}. Which equation correctly finds {{theta}}?",
        options: [
          "{{sin(theta) = 9 / 15}}",
          "{{tan(theta) = 9 / 15}}",
          "{{cos(theta) = 15 / 9}}",
          "{{cos(theta) = 9 / 15}}",
        ],
        answerIndex: 3,
        hints: [
          "The Adjacent side and Hypotenuse use **CAH** ({{cos}}).",
          "Check which side goes on top: {{cos(theta) = A / H}}, which must be less than {{1}}.",
        ],
        explanation:
          "Using **CAH**, {{cos(theta) = A / H = 9 / 15}}. Note that {{15 / 9 > 1}} is impossible for cosine!",
      },
      {
        id: "pythagoras-trigonometry-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "In a right-angled triangle, the two acute angles are {{alpha}} and {{beta}}. If {{sin(alpha) = 7/25}}, what is the exact value of {{cos(beta)}}?",
        options: ["{{24/25}}", "{{7/25}}", "{{7/24}}", "{{18/25}}"],
        answerIndex: 1,
        hints: [
          "Sketch the triangle: the side opposite {{alpha}} has length {{7}} and the hypotenuse is {{25}}.",
          "Now stand at the OTHER acute angle {{beta}} — what is the label of that exact {{7}} side relative to {{beta}}?",
        ],
        explanation:
          "The side opposite {{alpha}} is the exact same side that is **adjacent** to {{beta}}! Therefore {{cos(beta) = A_beta / H = O_alpha / H = sin(alpha) = 7/25}}.",
      },
      {
        id: "pythagoras-trigonometry-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "Two similar right-angled triangles both contain acute angle {{theta}}. The smaller triangle has {{O = 4 cm}} and {{A = 5 cm}}. The larger triangle has {{A = 15 cm}}. What is the value of {{tan(theta)}} in the larger triangle?",
        options: ["{{12/5}}", "{{4/15}}", "{{4/5}}", "{{5/4}}"],
        answerIndex: 2,
        hints: [
          "First find {{O}} in the larger triangle using scale factor {{15 / 5 = 3}}: {{O = 4 * 3 = 12 cm}}.",
          "Now compute {{tan(theta) = O / A = 12 / 15}} and simplify — notice how it matches the smaller triangle!",
        ],
        explanation:
          "The scale factor is {{15 / 5 = 3}}, so {{O = 4 * 3 = 12 cm}} and {{tan(theta) = 12 / 15 = 4/5}} — identical to the smaller triangle because all similar right-angled triangles share the exact same trig ratios!",
      },
      {
        id: "pythagoras-trigonometry-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "similar-right-triangles-ratios",
        question: "In a right-angled triangle, acute angle {{theta}} satisfies {{sin(theta) = 3/5}}. Using Pythagoras' theorem, find the exact value of {{tan(theta)}}.",
        options: ["{{3/4}}", "{{4/5}}", "{{4/3}}", "{{5/4}}"],
        answerIndex: 0,
        hints: [
          "Draw a right-angled triangle with {{O = 3}} and {{H = 5}}.",
          "Use Pythagoras to find the missing adjacent leg {{A = sqrt(5^2 - 3^2) = 4}}.",
          "Now compute {{tan(theta) = O / A}}.",
        ],
        explanation:
          "Setting {{O = 3}} and {{H = 5}} gives {{A = sqrt(25 - 9) = 4}}. Therefore {{tan(theta) = O / A = 3/4}}.",
      },
      {
        id: "pythagoras-trigonometry-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "In a right-angled triangle with acute angles {{30°}} and {{60°}}, the side opposite {{30°}} is half the length of the hypotenuse ({{sin(30°) = 0.5}}). What is the exact value of {{cos(60°)}}?",
        options: ["{{1}}", "{{0.25}}", "{{0.87}}", "{{0.5}}"],
        answerIndex: 3,
        hints: [
          "Label the side opposite {{30°}} as {{1}} and the hypotenuse as {{2}}.",
          "Now stand at the {{60°}} angle — that exact same side of length {{1}} is **adjacent** to {{60°}}!",
        ],
        explanation:
          "In a {{30°–60°–90°}} triangle, the side opposite {{30°}} is the exact same side adjacent to {{60°}}, so {{cos(60°) = A / H = sin(30°) = 0.5}}. Choosing {{1}} falls for the common trap of doubling {{0.5}} just because {{60°}} is double {{30°}}.",
      },
      {
        id: "pythagoras-trigonometry-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "A student writes four statements about an acute angle {{theta}} ({{0° < theta < 90°}}) in a right-angled triangle. Which statement is mathematically **IMPOSSIBLE**?",
        options: [
          "{{tan(theta) = 2.4}}",
          "{{cos(theta) = 1.25}}",
          "{{sin(theta) = 0.99}}",
          "{{tan(theta) = 0.15}}",
        ],
        answerIndex: 1,
        hints: [
          "Recall that the hypotenuse {{H}} is strictly the longest side of any right-angled triangle.",
          "Which ratio divides a shorter leg by {{H}}, forcing its value to stay strictly below {{1}}?",
        ],
        explanation:
          "Because {{cos(theta) = A / H}} and the adjacent leg {{A}} is always strictly shorter than the hypotenuse {{H}}, {{cos(theta)}} can NEVER exceed {{1}}, making {{cos(theta) = 1.25}} impossible. A common misconception is rejecting {{tan(theta) = 2.4}}, even though {{tan(theta) = O / A}} exceeds {{1}} whenever {{theta > 45°}}.",
      },
      {
        id: "pythagoras-trigonometry-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "Right-angled triangle {{KLM}} has {{∠L = 90°}}, {{KL = 14 cm}}, {{LM = 48 cm}}, and {{KM = 50 cm}}. What is the exact value of {{sin(∠M)}} in simplest form?",
        options: ["{{7/25}}", "{{24/25}}", "{{7/24}}", "{{25/7}}"],
        answerIndex: 0,
        hints: [
          "Identify the hypotenuse {{KM = 50 cm}} (opposite {{∠L = 90°}}) and the side opposite {{∠M}}, which is {{KL = 14 cm}}.",
          "Write {{sin(∠M) = 14 / 50}} and simplify by dividing numerator and denominator by {{2}}.",
        ],
        explanation:
          "Relative to {{∠M}}, {{O = KL = 14 cm}} and {{H = KM = 50 cm}}, so {{sin(∠M) = 14 / 50 = 7/25}}. Choosing {{24/25}} finds {{cos(∠M)}} (adjacent over hypotenuse), while {{25/7}} flips the fraction to {{H / O > 1}}.",
      },
      {
        id: "pythagoras-trigonometry-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "similar-right-triangles-ratios",
        question: "In a right-angled triangle, acute angle {{theta}} satisfies {{cos(theta) = 8/17}}. What is the exact value of {{sin(theta)}}?",
        options: ["{{9/17}}", "{{8/15}}", "{{15/8}}", "{{15/17}}"],
        answerIndex: 3,
        hints: [
          "Sketch a right-angled triangle with adjacent leg {{A = 8}} and hypotenuse {{H = 17}}.",
          "Use Pythagoras' theorem to find the opposite leg: {{O = sqrt(17^2 - 8^2)}}.",
          "Now substitute into **SOH**: {{sin(theta) = O / H}}.",
        ],
        explanation:
          "With {{A = 8}} and {{H = 17}}, Pythagoras gives {{O = sqrt(17^2 - 8^2) = sqrt(289 - 64) = sqrt(225) = 15}}, so {{sin(theta) = 15/17}}. Choosing {{9/17}} falls for the classic trap of subtracting {{17 - 8 = 9}} instead of subtracting squares!",
      },
      {
        id: "pythagoras-trigonometry-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "similar-right-triangles-ratios",
        question: "Right-angled triangle {{P}} has hypotenuse {{13 cm}} and side {{5 cm}} opposite acute angle {{theta}}. A larger similar right-angled triangle {{Q}} also contains angle {{theta}} and has hypotenuse {{39 cm}}. What is the length of the side **adjacent** to {{theta}} in triangle {{Q}}?",
        options: ["{{15 cm}}", "{{12 cm}}", "{{36 cm}}", "{{34 cm}}"],
        answerIndex: 2,
        hints: [
          "First find the adjacent side in triangle {{P}} using Pythagoras: {{A_P = sqrt(13^2 - 5^2)}}.",
          "Find the enlargement scale factor from triangle {{P}} to triangle {{Q}}: {{39 / 13 = 3}}.",
          "Multiply the adjacent side of triangle {{P}} by the scale factor {{3}}.",
        ],
        explanation:
          "In triangle {{P}}, {{A = sqrt(13^2 - 5^2) = 12 cm}}. Because both right-angled triangles share angle {{theta}}, they are similar with scale factor {{39 / 13 = 3}}, so the adjacent side in triangle {{Q}} is {{12 * 3 = 36 cm}}. Choosing {{15 cm}} scales the opposite side ({{5 * 3}}) instead, and {{12 cm}} forgets to enlarge.",
      },
    ],
  },
  {
    id: "pythagoras-trigonometry-m3",
    title: "MCQ Paper 3 — Finding Missing Lengths, Angles & 2D Problems",
    questions: [
      {
        id: "pythagoras-trigonometry-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trig-finding-lengths",
        question: "A right-angled triangle has hypotenuse {{10 cm}} and acute angle {{30°}}. Given {{sin(30°) = 0.5}}, find the exact length of the side opposite {{30°}}.",
        options: ["{{20 cm}}", "{{8.7 cm}}", "{{6 cm}}", "{{5 cm}}"],
        answerIndex: 3,
        hints: [
          "Write {{sin(30°) = O / 10}}.",
          "Since the unknown is on top, multiply: {{O = 10 * 0.5}}.",
        ],
        explanation:
          "{{O = 10 * sin(30°) = 10 * 0.5 = 5 cm}}. Dividing {{10 / 0.5 = 20 cm}} wrongly makes a leg longer than the hypotenuse!",
      },
      {
        id: "pythagoras-trigonometry-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trig-finding-lengths",
        question: "In a right-angled triangle, the hypotenuse is {{16 cm}} and acute angle {{theta = 36°}}. Find the length of the **opposite** side to {{1}} decimal place.",
        options: ["{{12.9 cm}}", "{{9.4 cm}}", "{{27.2 cm}}", "{{11.6 cm}}"],
        answerIndex: 1,
        hints: [
          "We know **H = 16** and want **O** → use **sin**: {{sin(36°) = x / 16}}.",
          "Multiply: {{x = 16 * sin(36°)}} in DEG mode.",
        ],
        explanation:
          "{{x = 16 * sin(36°) = 9.4045... = 9.4 cm}} (to {{1}} d.p.). Using {{cos(36°)}} gives the adjacent side ({{12.9 cm}}), and dividing gives {{27.2 cm}}.",
      },
      {
        id: "pythagoras-trigonometry-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "In a right-angled triangle, the hypotenuse is {{15 cm}} and acute angle {{theta = 28°}}. Find the **adjacent** side to {{1}} decimal place.",
        options: ["{{7.0 cm}}", "{{17.0 cm}}", "{{13.2 cm}}", "{{8.0 cm}}"],
        answerIndex: 2,
        hints: [
          "We know **H = 15** and want **A** → use **cos**: {{cos(28°) = x / 15}}.",
          "Multiply: {{x = 15 * cos(28°)}}.",
        ],
        explanation:
          "{{x = 15 * cos(28°) = 13.244... = 13.2 cm}} (to {{1}} d.p.). Choosing {{7.0 cm}} finds the opposite side ({{15 * sin(28°)}}), while {{17.0 cm}} divides by {{cos(28°)}}.",
      },
      {
        id: "pythagoras-trigonometry-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "In a right-angled triangle, the **adjacent** side to {{52°}} is {{9 cm}}. Find the **opposite** side to {{1}} decimal place.",
        options: ["{{11.5 cm}}", "{{7.0 cm}}", "{{7.1 cm}}", "{{5.5 cm}}"],
        answerIndex: 0,
        hints: [
          "We know **A = 9** and want **O** → use **tan**: {{tan(52°) = x / 9}}.",
          "Unknown is on top → multiply: {{x = 9 * tan(52°)}}.",
        ],
        explanation:
          "{{x = 9 * tan(52°) = 11.519... = 11.5 cm}} (to {{1}} d.p.). Notice that because {{52° > 45°}}, the opposite side must be LONGER than the adjacent side {{9 cm}}!",
      },
      {
        id: "pythagoras-trigonometry-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "In a right-angled triangle, the side **opposite** {{40°}} is {{10 cm}}. Calculate the **hypotenuse** to {{1}} decimal place.",
        options: ["{{6.4 cm}}", "{{11.9 cm}}", "{{13.1 cm}}", "{{15.6 cm}}"],
        answerIndex: 3,
        hints: [
          "Write the SOH equation: {{sin(40°) = 10 / x}}.",
          "The unknown {{x}} is in the denominator, so swap and divide: {{x = 10 / sin(40°)}}.",
        ],
        explanation:
          "{{x = 10 / sin(40°) = 15.557... = 15.6 cm}} (to {{1}} d.p.). Multiplying {{10 * sin(40°) = 6.4 cm}} is impossible since the hypotenuse must exceed {{10 cm}}!",
      },
      {
        id: "pythagoras-trigonometry-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "In a right-angled triangle, the side **adjacent** to {{35°}} is {{12 cm}}. Calculate the **hypotenuse** to {{1}} decimal place.",
        options: ["{{9.8 cm}}", "{{14.6 cm}}", "{{20.9 cm}}", "{{8.4 cm}}"],
        answerIndex: 1,
        hints: [
          "Use **CAH**: {{cos(35°) = 12 / x}}.",
          "Unknown on bottom → divide: {{x = 12 / cos(35°)}}.",
        ],
        explanation:
          "{{x = 12 / cos(35°) = 14.649... = 14.6 cm}} (to {{1}} d.p.). Multiplying {{12 * cos(35°) = 9.8 cm}} fails the check because the hypotenuse must be greater than {{12 cm}}.",
      },
      {
        id: "pythagoras-trigonometry-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "In a right-angled triangle, the side **opposite** {{58°}} is {{15 cm}}. Calculate the **adjacent** side to {{1}} decimal place.",
        options: ["{{24.0 cm}}", "{{17.7 cm}}", "{{9.4 cm}}", "{{12.7 cm}}"],
        answerIndex: 2,
        hints: [
          "Write **TOA**: {{tan(58°) = 15 / x}}.",
          "Unknown {{x}} is on the bottom → divide: {{x = 15 / tan(58°)}}.",
        ],
        explanation:
          "{{x = 15 / tan(58°) = 9.373... = 9.4 cm}} (to {{1}} d.p.). Since {{58° > 45°}}, the adjacent side must be shorter than the opposite side {{15 cm}}!",
      },
      {
        id: "pythagoras-trigonometry-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "A student writes the correct trigonometry equation {{cos(42°) = 11 / x}}. Which rearrangement solves for {{x}} correctly?",
        options: [
          "{{x = 11 / cos(42°)}}",
          "{{x = 11 * cos(42°)}}",
          "{{x = cos(42°) / 11}}",
          "{{x = cos^(-1)(11 / 42)}}",
        ],
        answerIndex: 0,
        hints: [
          "Multiply both sides by {{x}}: {{x * cos(42°) = 11}}.",
          "Now divide both sides by {{cos(42°)}}.",
        ],
        explanation:
          "Multiplying by {{x}} and dividing by {{cos(42°)}} gives {{x = 11 / cos(42°)}} — whenever the unknown sits in the denominator, swap it with the trig ratio and divide!",
      },
      {
        id: "pythagoras-trigonometry-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* In a right-angled triangle, the side opposite acute angle {{theta}} is {{6 cm}} and the hypotenuse is {{10 cm}}. Find {{theta}} to {{1}} decimal place.",
        options: ["{{53.1°}}", "{{31.0°}}", "{{60.0°}}", "{{36.9°}}"],
        answerIndex: 3,
        hints: [
          "Write {{sin(theta) = 6 / 10 = 0.6}}.",
          "Press `SHIFT sin` to evaluate {{sin^(-1)(0.6)}} in DEG mode.",
        ],
        explanation:
          "{{theta = sin^(-1)(6 / 10) = 36.869... = 36.9°}} (to {{1}} d.p.). Using {{cos^(-1)(0.6)}} gives the complementary angle {{53.1°}}.",
      },
      {
        id: "pythagoras-trigonometry-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* A right-angled triangle has adjacent side {{7 cm}} and hypotenuse {{12 cm}} relative to acute angle {{theta}}. Find {{theta}} to {{1}} decimal place.",
        options: ["{{35.7°}}", "{{54.3°}}", "{{30.3°}}", "{{59.7°}}"],
        answerIndex: 1,
        hints: [
          "Adjacent and Hypotenuse → **CAH**: {{cos(theta) = 7 / 12}}.",
          "Evaluate {{cos^(-1)(7 / 12)}} in DEG mode.",
        ],
        explanation:
          "{{theta = cos^(-1)(7 / 12) = 54.314... = 54.3°}} (to {{1}} d.p.). Using {{sin^(-1)(7 / 12)}} gives {{35.7°}}, the other acute angle.",
      },
      {
        id: "pythagoras-trigonometry-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* In a right-angled triangle, the opposite side to {{theta}} is {{12 cm}} and the adjacent side is {{7 cm}}. Find {{theta}} to {{1}} decimal place.",
        options: ["{{30.3°}}", "{{54.3°}}", "{{59.7°}}", "{{35.7°}}"],
        answerIndex: 2,
        hints: [
          "Opposite and Adjacent → **TOA**: {{tan(theta) = 12 / 7}}.",
          "Evaluate {{tan^(-1)(12 / 7)}} — since {{O > A}}, expect an angle greater than {{45°}}!",
        ],
        explanation:
          "{{theta = tan^(-1)(12 / 7) = 59.743... = 59.7°}} (to {{1}} d.p.). Flipping the fraction to {{tan^(-1)(7 / 12)}} gives {{30.3°}}.",
      },
      {
        id: "pythagoras-trigonometry-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "From a point on level ground {{24 m}} from the base of a vertical tree, the angle of elevation of the top of the tree is {{38°}}. Calculate the height of the tree to {{1}} decimal place.",
        options: ["{{18.8 m}}", "{{30.7 m}}", "{{14.8 m}}", "{{18.9 m}}"],
        answerIndex: 0,
        hints: [
          "Sketch the right-angled triangle: ground distance {{24 m}} is **Adjacent**, tree height {{h}} is **Opposite**.",
          "Use **TOA**: {{tan(38°) = h / 24 => h = 24 * tan(38°)}}.",
        ],
        explanation:
          "{{h = 24 * tan(38°) = 18.7508... = 18.8 m}} (to {{1}} d.p.). Dividing by {{tan(38°)}} gives {{30.7 m}}.",
      },
      {
        id: "pythagoras-trigonometry-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "A kite flies at the end of a straight {{35 m}} string angled at {{54°}} above the horizontal. Calculate the vertical height of the kite above the holder's hand to {{1}} decimal place.",
        options: ["{{20.6 m}}", "{{43.3 m}}", "{{48.2 m}}", "{{28.3 m}}"],
        answerIndex: 3,
        hints: [
          "The {{35 m}} string is the slanted **Hypotenuse**, and vertical height is **Opposite** {{54°}}.",
          "Use **SOH**: {{sin(54°) = h / 35 => h = 35 * sin(54°)}}.",
        ],
        explanation:
          "{{h = 35 * sin(54°) = 28.315... = 28.3 m}} (to {{1}} d.p.). Using {{cos(54°)}} finds the horizontal distance ({{20.6 m}}) instead.",
      },
      {
        id: "pythagoras-trigonometry-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "From the top of a vertical {{45 m}} cliff, the angle of depression down to a boat at sea is {{27°}}. Calculate the horizontal distance from the foot of the cliff to the boat to {{1}} decimal place.",
        options: ["{{22.9 m}}", "{{88.3 m}}", "{{99.1 m}}", "{{50.5 m}}"],
        answerIndex: 1,
        hints: [
          "An angle of depression of {{27°}} from the horizontal at the top equals the angle of elevation of {{27°}} at the boat (alternate angles!).",
          "Cliff height {{45 m}} is **Opposite** {{27°}}, and sea distance {{d}} is **Adjacent** {{27°}}.",
          "Solve {{tan(27°) = 45 / d => d = 45 / tan(27°)}}.",
        ],
        explanation:
          "By alternate angles, the angle at the boat is {{27°}}, giving {{tan(27°) = 45 / d}} and {{d = 45 / tan(27°) = 88.317... = 88.3 m}} (to {{1}} d.p.).",
      },
      {
        id: "pythagoras-trigonometry-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* A straight wheelchair ramp has a sloped surface of length {{12 m}} and rises vertically by {{2 m}}. Calculate the angle the ramp makes with the horizontal ground to {{1}} decimal place.",
        options: ["{{9.5°}}", "{{80.4°}}", "{{9.6°}}", "{{10.2°}}"],
        answerIndex: 2,
        hints: [
          "The sloped ramp ({{12 m}}) is the **Hypotenuse**, and the vertical rise ({{2 m}}) is **Opposite** the ground angle {{theta}}.",
          "Solve {{sin(theta) = 2 / 12}} using {{sin^(-1)(2 / 12)}}.",
        ],
        explanation:
          "{{theta = sin^(-1)(2 / 12) = 9.594... = 9.6°}} (to {{1}} d.p.). Watch the rounding digit: {{9.594}} rounds up to {{9.6°}}, not {{9.5°}}!",
      },
      {
        id: "pythagoras-trigonometry-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* Which statement accurately explains what {{sin^(-1)(0.5)}} means in DEG mode?",
        options: [
          "The acute angle whose sine is {{0.5}}, which equals {{30°}}",
          "The reciprocal {{1 / sin(0.5°)}}, which equals {{114.6}}",
          "The side length equal to {{0.5 * sin(90°)}}, or {{0.5}}",
          "The negative sine value {{-sin(0.5°)}}, which is {{-0.01}}",
        ],
        answerIndex: 0,
        hints: [
          "On a scientific calculator, `SHIFT` + `sin` undoes the sine function to recover an angle.",
          "Remember that the superscript {{-1}} in {{sin^(-1)}} denotes the **inverse** function, NOT a reciprocal power!",
        ],
        explanation:
          "{{sin^(-1)(0.5)}} means the angle whose sine equals {{0.5}}, which is {{30°}} (since {{sin(30°) = 0.5}}). Writing {{1 / sin(0.5°)}} is a classic misconception that confuses inverse sine with the reciprocal power {{x^(-1) = 1/x}}.",
      },
      {
        id: "pythagoras-trigonometry-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "A zip-line wire descends at an angle of {{24°}} below the horizontal from a launch platform {{14 m}} higher than the landing pad. Calculate the straight length of the zip-line wire to {{1}} decimal place.",
        options: ["{{15.3 m}}", "{{31.4 m}}", "{{5.7 m}}", "{{34.4 m}}"],
        answerIndex: 3,
        hints: [
          "The vertical drop ({{14 m}}) is **opposite** the {{24°}} angle, and the zip-line wire {{L}} is the slanted **hypotenuse**.",
          "Write **SOH**: {{sin(24°) = 14 / L}}, then swap and divide because {{L}} is in the denominator.",
        ],
        explanation:
          "Since {{sin(24°) = 14 / L}}, dividing gives {{L = 14 / sin(24°) = 34.420... = 34.4 m}} (to {{1}} d.p.). Choosing {{5.7 m}} wrongly multiplies {{14 * sin(24°)}} (making the slanted wire shorter than the {{14 m}} drop!), while {{31.4 m}} uses {{tan}} to find the horizontal distance instead.",
      },
      {
        id: "pythagoras-trigonometry-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* A {{5.2 m}} ladder leans against a vertical wall with its foot {{1.9 m}} horizontally from the base of the wall. Calculate the angle the ladder makes with the **horizontal ground** to {{1}} decimal place.",
        options: ["{{21.4°}}", "{{68.6°}}", "{{20.1°}}", "{{69.9°}}"],
        answerIndex: 1,
        hints: [
          "Relative to the ground angle {{theta}}, the {{1.9 m}} ground distance is **adjacent** and the {{5.2 m}} ladder is the **hypotenuse**.",
          "Use **CAH** and inverse cosine: {{theta = cos^(-1)(1.9 / 5.2)}} in DEG mode.",
        ],
        explanation:
          "Using **CAH**, {{cos(theta) = 1.9 / 5.2}}, so {{theta = cos^(-1)(1.9 / 5.2) = 68.568... = 68.6°}} (to {{1}} d.p.). Choosing {{21.4°}} uses {{sin^(-1)(1.9 / 5.2)}}, which finds the angle between the ladder and the vertical wall instead of the ground.",
      },
      {
        id: "pythagoras-trigonometry-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "A rectangle has a diagonal of length {{22 cm}} that makes an angle of {{31°}} with its longer horizontal side. Calculate the **perimeter** of the rectangle to {{1}} decimal place.",
        options: ["{{60.4 cm}}", "{{30.2 cm}}", "{{66.7 cm}}", "{{75.4 cm}}"],
        answerIndex: 0,
        hints: [
          "The diagonal forms the hypotenuse ({{22 cm}}) of a right-angled triangle with the rectangle's length (adjacent) and width (opposite).",
          "Find length {{L = 22 * cos(31°)}} and width {{W = 22 * sin(31°)}}, keeping full calculator precision.",
          "Remember a rectangle has TWO lengths and TWO widths: Perimeter {{= 2 * (L + W)}}.",
        ],
        explanation:
          "Length {{L = 22 * cos(31°) = 18.8576... cm}} and width {{W = 22 * sin(31°) = 11.3308... cm}}, so Perimeter {{= 2 * (L + W) = 60.377... = 60.4 cm}} (to {{1}} d.p.). Choosing {{30.2 cm}} adds only one length and one width (forgetting to double), while {{66.7 cm}} uses the diagonal {{22 cm}} as a side.",
      },
      {
        id: "pythagoras-trigonometry-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "Right-angled triangles {{PQS}} and {{QRS}} share the vertical side {{QS}}, with {{∠QSP = ∠QSR = 90°}}. Given {{PS = 9 cm}}, {{PQ = 15 cm}}, and {{∠QRS = 38°}}, calculate the length of {{SR}} to {{1}} decimal place.",
        options: ["{{9.4 cm}}", "{{19.5 cm}}", "{{15.4 cm}}", "{{22.4 cm}}"],
        answerIndex: 2,
        hints: [
          "Start in {{△PQS}}: use Pythagoras to find the shared vertical side {{QS = sqrt(15^2 - 9^2)}}.",
          "Now move to {{△QRS}}: {{QS = 12 cm}} is **opposite** {{38°}}, and {{SR}} is **adjacent** to {{38°}}.",
          "Write **TOA**: {{tan(38°) = 12 / SR}}, then divide {{12 / tan(38°)}}.",
        ],
        explanation:
          "In {{△PQS}}, {{QS = sqrt(15^2 - 9^2) = sqrt(144) = 12 cm}}. In {{△QRS}}, {{tan(38°) = 12 / SR => SR = 12 / tan(38°) = 15.359... = 15.4 cm}} (to {{1}} d.p.). Choosing {{9.4 cm}} mistakenly multiplies {{12 * tan(38°)}}, while {{19.5 cm}} uses {{sin}} (finding hypotenuse {{QR}}) and {{22.4 cm}} wrongly adds {{15^2 + 9^2}} in the first step.",
      },
    ],
  },
  {
    id: "pythagoras-trigonometry-m4",
    title: "MCQ Paper 4 — Rotated Triangles, Coordinate Geometry & 2D Pythagoras",
    questions: [
      {
        id: "pythagoras-trigonometry-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "right-triangle-language",
        question: "Right-angled triangle {{LMN}} is drawn upside down with {{∠N = 90°}}. Relative to acute angle {{∠L}}, which side is the **adjacent** side?",
        options: ["Side {{LM}}", "Side {{MN}}", "Side {{LN}}", "Side {{LM}} or {{MN}}"],
        answerIndex: 2,
        hints: [
          "First locate the hypotenuse: side {{LM}} sits opposite {{∠N = 90°}}.",
          "The adjacent side to {{∠L}} connects vertex {{L}} directly to the right-angle vertex {{N}}.",
        ],
        explanation:
          "Side {{LN}} runs between angle {{∠L}} and the right angle at {{N}}, so {{LN}} is adjacent to {{∠L}} regardless of how the triangle is rotated. Side {{LM}} also touches {{L}}, but {{LM}} is always the hypotenuse (opposite {{90°}}), and {{MN}} is opposite {{∠L}}.",
      },
      {
        id: "pythagoras-trigonometry-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "right-triangle-language",
        question: "A right-angled triangle {{UVW}} has perpendicular sides {{UV}} and {{VW}} ({{UV ⊥ VW}}). Which angle MUST measure {{90°}}?",
        options: ["{{∠V}}", "{{∠U}}", "{{∠W}}", "Either {{∠U}} or {{∠W}}"],
        answerIndex: 0,
        hints: [
          "Two perpendicular sides meet at the right-angle vertex.",
          "Which single letter appears in BOTH side names {{UV}} and {{VW}}?",
        ],
        explanation:
          "Perpendicular sides {{UV}} and {{VW}} meet at their shared vertex {{V}}, so {{∠V = 90°}} and side {{UW}} is the hypotenuse. Choosing {{∠U}} or {{∠W}} ignores which vertex joins the two perpendicular legs.",
      },
      {
        id: "pythagoras-trigonometry-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "right-triangle-language",
        question: "Why is the hypotenuse ALWAYS strictly longer than either perpendicular leg in every right-angled triangle?",
        options: [
          "Because both acute angles are strictly larger than {{90°}}",
          "Because the hypotenuse always lies flat along the bottom",
          "Because the hypotenuse equals the sum of both legs",
          "Because it sits opposite the strictly largest angle ({{90°}})",
        ],
        answerIndex: 3,
        hints: [
          "Recall that angles in a triangle sum to {{180°}}, so the two acute angles add up to {{90°}}.",
          "In any triangle, how does side length relate to the size of the angle directly across from it?",
        ],
        explanation:
          "Since the two acute angles sum to {{90°}}, each is strictly less than {{90°}}, making the {{90°}} angle strictly the largest angle — and the longest side always sits opposite the largest angle. Claiming the hypotenuse equals the sum of both legs confuses {{c = a + b}} with Pythagoras' theorem {{c^2 = a^2 + b^2}}.",
      },
      {
        id: "pythagoras-trigonometry-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "right-triangle-language",
        question: "In a right-angled triangle, the two acute angles are in the ratio {{2 : 3}}. What is the size of the **smaller** acute angle?",
        options: ["{{18°}}", "{{36°}}", "{{54°}}", "{{72°}}"],
        answerIndex: 1,
        hints: [
          "The two acute angles in a right-angled triangle are complementary: they add up to {{90°}}.",
          "Share {{90°}} into {{2 + 3 = 5}} equal parts, then take {{2}} parts for the smaller angle.",
        ],
        explanation:
          "The two acute angles sum to {{90°}}, so {{1}} share is {{90° / 5 = 18°}} and the smaller angle is {{2 * 18° = 36°}}. Choosing {{72°}} falls for the classic trap of sharing {{180°}} instead of {{90°}}, while {{54°}} gives the larger acute angle.",
      },
      {
        id: "pythagoras-trigonometry-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A right-angled triangle has perpendicular legs {{16 cm}} and {{30 cm}}. What is the exact length of its hypotenuse?",
        options: ["{{34 cm}}", "{{46 cm}}", "{{25.4 cm}}", "{{32 cm}}"],
        answerIndex: 0,
        hints: [
          "Finding the hypotenuse → ADD the squares: {{c^2 = 16^2 + 30^2}}.",
          "Compute {{sqrt(256 + 900) = sqrt(1156)}} (notice {{16, 30}} is double {{8, 15}}!).",
        ],
        explanation:
          "{{c = sqrt(16^2 + 30^2) = sqrt(256 + 900) = sqrt(1156) = 34 cm}} (double the {{8–15–17}} triple!). Choosing {{46 cm}} simply adds {{16 + 30}} without squaring, and {{25.4 cm}} wrongly subtracts {{30^2 - 16^2}}.",
      },
      {
        id: "pythagoras-trigonometry-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A right-angled triangle has hypotenuse {{5.0 m}} and one shorter side {{4.8 m}}. Calculate the exact length of the other shorter side.",
        options: ["{{0.2 m}}", "{{6.9 m}}", "{{1.4 m}}", "{{1.96 m}}"],
        answerIndex: 2,
        hints: [
          "You are finding a shorter leg, so SUBTRACT squares: {{a^2 = 5.0^2 - 4.8^2}}.",
          "Calculate {{25 - 23.04 = 1.96}}, and don't forget to take the square root!",
        ],
        explanation:
          "{{a^2 = 5.0^2 - 4.8^2 = 25 - 23.04 = 1.96}}, giving {{a = sqrt(1.96) = 1.4 m}} (a {{0.2 * (7, 24, 25)}} triple). Leaving {{1.96 m}} forgets the final square root, while {{6.9 m}} mistakenly adds squares.",
      },
      {
        id: "pythagoras-trigonometry-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A right-angled triangle has perpendicular legs {{4.5 cm}} and {{7.2 cm}}. Find its hypotenuse to {{1}} decimal place.",
        options: ["{{5.6 cm}}", "{{8.5 cm}}", "{{11.7 cm}}", "{{8.4 cm}}"],
        answerIndex: 1,
        hints: [
          "Add squares: {{c^2 = 4.5^2 + 7.2^2 = 20.25 + 51.84}}.",
          "Evaluate {{sqrt(72.09)}} and round carefully to {{1}} decimal place.",
        ],
        explanation:
          "{{c = sqrt(20.25 + 51.84) = sqrt(72.09) = 8.4905... = 8.5 cm}} (to {{1}} d.p.). Choosing {{8.4 cm}} truncates {{8.49}} instead of rounding up, while {{5.6 cm}} subtracts squares and {{11.7 cm}} adds {{4.5 + 7.2}}.",
      },
      {
        id: "pythagoras-trigonometry-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A taut {{19 m}} steel guy cable runs from the top of a vertical lighting column to an anchor bolt {{11 m}} horizontally from the base of the column. How tall is the lighting column to {{1}} decimal place?",
        options: ["{{22.0 m}}", "{{8.0 m}}", "{{15.4 m}}", "{{15.5 m}}"],
        answerIndex: 3,
        hints: [
          "The slanted {{19 m}} cable is the hypotenuse, so subtract squares to find the vertical height: {{19^2 - 11^2 = 361 - 121}}.",
          "Evaluate {{sqrt(240)}} and check the second decimal digit before rounding to {{1}} d.p.",
        ],
        explanation:
          "{{h = sqrt(361 - 121) = sqrt(240) = 15.4919... = 15.5 m}} (to {{1}} d.p.). Choosing {{22.0 m}} wrongly adds squares (producing a column taller than the {{19 m}} slanted cable!), and {{15.4 m}} forgets to round {{15.49}} up.",
      },
      {
        id: "pythagoras-trigonometry-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "Three of the following sets of side lengths form exact right-angled triangles. Which set does **NOT** form a right-angled triangle?",
        options: [
          "{{10 cm, 24 cm, 26 cm}}",
          "{{15 cm, 20 cm, 25 cm}}",
          "{{12 cm, 18 cm, 22 cm}}",
          "{{12 cm, 35 cm, 37 cm}}",
        ],
        answerIndex: 2,
        hints: [
          "Apply the converse of Pythagoras: check whether {{a^2 + b^2 = c^2}} for each set, with {{c}} the longest side.",
          "Recognise scaled triples {{2 * (5, 12, 13)}} and {{5 * (3, 4, 5)}}, then carefully test the remaining two sets!",
        ],
        explanation:
          "For {{(12, 18, 22)}}, {{12^2 + 18^2 = 144 + 324 = 468}}, whereas {{22^2 = 484}}, so {{a^2 + b^2 != c^2}} and it is NOT right-angled. Meanwhile {{10^2 + 24^2 = 26^2}}, {{15^2 + 20^2 = 25^2}}, and {{12^2 + 35^2 = 144 + 1225 = 1369 = 37^2}} are all exact right-angled triangles (many students wrongly assume {{12, 35, 37}} fails without checking).",
      },
      {
        id: "pythagoras-trigonometry-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A square has a diagonal of length {{10 cm}}. What is the length of one side of the square to {{1}} decimal place?",
        options: ["{{7.1 cm}}", "{{14.1 cm}}", "{{5.0 cm}}", "{{7.0 cm}}"],
        answerIndex: 0,
        hints: [
          "Let each equal side of the square be {{s}}. The diagonal splits the square into a right-angled triangle with legs {{s}} and {{s}} and hypotenuse {{10 cm}}.",
          "Solve {{s^2 + s^2 = 10^2 => 2s^2 = 100 => s^2 = 50}}.",
        ],
        explanation:
          "Since {{s^2 + s^2 = 10^2}}, we have {{2s^2 = 100}}, so {{s^2 = 50}} and {{s = sqrt(50) = 7.071... = 7.1 cm}} (to {{1}} d.p.). Choosing {{14.1 cm}} treats {{10 cm}} as the side instead of the diagonal ({{sqrt(10^2 + 10^2)}}), and {{5.0 cm}} wrongly halves the diagonal.",
      },
      {
        id: "pythagoras-trigonometry-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A right-angled triangle has hypotenuse {{26 cm}} and one shorter side {{10 cm}}. What is its **area**?",
        options: ["{{130 cm^2}}", "{{120 cm^2}}", "{{240 cm^2}}", "{{60 cm^2}}"],
        answerIndex: 1,
        hints: [
          "The area of a right-angled triangle uses its two **perpendicular** legs — NOT the hypotenuse!",
          "First find the missing perpendicular leg: {{b = sqrt(26^2 - 10^2) = 24 cm}}, then calculate {{1/2 * 10 * 24}}.",
        ],
        explanation:
          "The missing perpendicular leg is {{sqrt(26^2 - 10^2) = sqrt(576) = 24 cm}}, so Area {{= 1/2 * 10 * 24 = 120 cm^2}}. Choosing {{130 cm^2}} mistakenly multiplies {{1/2 * 10 * 26}} using the hypotenuse, while {{240 cm^2}} forgets to halve {{10 * 24}}.",
      },
      {
        id: "pythagoras-trigonometry-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A rectangular sports pitch has length {{40 m}} and diagonal {{41 m}}. What is the exact **width** of the pitch?",
        options: ["{{1 m}}", "{{57.3 m}}", "{{81 m}}", "{{9 m}}"],
        answerIndex: 3,
        hints: [
          "The diagonal ({{41 m}}) is the hypotenuse of a right-angled triangle with legs {{40 m}} and the unknown width {{w}}.",
          "Subtract squares: {{w = sqrt(41^2 - 40^2) = sqrt(1681 - 1600)}}.",
        ],
        explanation:
          "{{w = sqrt(41^2 - 40^2) = sqrt(1681 - 1600) = sqrt(81) = 9 m}}. Leaving {{81 m}} forgets the square root, {{57.3 m}} mistakenly adds squares, and {{1 m}} subtracts {{41 - 40}} without squaring.",
      },
      {
        id: "pythagoras-trigonometry-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "On a rescue helicopter's grid map (where {{1}} unit represents {{1 km}}), base camp sits at {{M(-6, 5)}} and a stranded hiker is located at {{N(9, -3)}}. What is the exact straight-line flying distance from base camp to the hiker?",
        options: ["{{17 km}}", "{{23 km}}", "{{12.7 km}}", "{{3.6 km}}"],
        answerIndex: 0,
        hints: [
          "Find the horizontal step {{dx = |9 - (-6)| = 15 km}} and vertical step {{dy = |-3 - 5| = 8 km}}.",
          "Apply Pythagoras: {{d = sqrt(15^2 + 8^2)}}.",
        ],
        explanation:
          "With {{dx = 15 km}} and {{dy = 8 km}}, straight-line distance {{d = sqrt(15^2 + 8^2) = sqrt(225 + 64) = sqrt(289) = 17 km}} (an {{8–15–17}} triple!). Choosing {{3.6 km}} comes from adding coordinates instead of subtracting ({{9 + (-6) = 3}} and {{-3 + 5 = 2}}), while {{23 km}} adds {{15 + 8}}.",
      },
      {
        id: "pythagoras-trigonometry-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "An equilateral triangle has side length {{14 cm}}. Calculate its **area** to {{1}} decimal place.",
        options: ["{{98.0 cm^2}}", "{{169.7 cm^2}}", "{{84.9 cm^2}}", "{{42.4 cm^2}}"],
        answerIndex: 2,
        hints: [
          "Drop a perpendicular height to split the base into two equal halves of {{7 cm}}.",
          "Find perpendicular height {{h = sqrt(14^2 - 7^2) = sqrt(147)}} — keep full precision!",
          "Calculate Area {{= 1/2 * 14 * sqrt(147)}} and round to {{1}} d.p.",
        ],
        explanation:
          "Half-base is {{7 cm}}, so height {{h = sqrt(14^2 - 7^2) = sqrt(147) = 12.124... cm}}, giving Area {{= 1/2 * 14 * sqrt(147) = 84.870... = 84.9 cm^2}} (to {{1}} d.p.). Choosing {{98.0 cm^2}} wrongly uses the slanted side {{14 cm}} as height, {{169.7 cm^2}} forgets the {{1/2}}, and {{42.4 cm^2}} calculates only half the triangle.",
      },
      {
        id: "pythagoras-trigonometry-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A {{25 m}} ladder leans against a vertical wall with its foot {{7 m}} from the base of the wall. The foot is then pulled {{8 m}} farther away from the wall. By how much does the top of the ladder slip **down** the wall?",
        options: ["{{8 m}}", "{{20 m}}", "{{6 m}}", "{{4 m}}"],
        answerIndex: 3,
        hints: [
          "Calculate the starting height up the wall using Pythagoras: {{h_1 = sqrt(25^2 - 7^2)}}.",
          "Find the new ground distance ({{7 + 8 = 15 m}}) and new height: {{h_2 = sqrt(25^2 - 15^2)}}.",
          "Subtract {{h_1 - h_2}} to find how far the top slipped down!",
        ],
        explanation:
          "Initially {{h_1 = sqrt(25^2 - 7^2) = sqrt(576) = 24 m}}. After pulling the foot to {{7 + 8 = 15 m}}, the new height is {{h_2 = sqrt(25^2 - 15^2) = sqrt(400) = 20 m}}, so the top slips down by {{24 - 20 = 4 m}}. Choosing {{8 m}} wrongly assumes the top drops by the exact same distance the foot moved, while {{20 m}} gives the new height instead of the drop.",
      },
      {
        id: "pythagoras-trigonometry-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A circle of radius {{13 cm}} contains a straight chord of length {{24 cm}}. A perpendicular line from the centre splits the chord into two equal halves. What is the perpendicular distance from the centre to the chord?",
        options: ["{{11 cm}}", "{{5 cm}}", "{{17.7 cm}}", "{{1 cm}}"],
        answerIndex: 1,
        hints: [
          "Half the chord is {{24 / 2 = 12 cm}}, and the radius from the centre to an endpoint of the chord is the **hypotenuse** ({{13 cm}}).",
          "Subtract squares: {{d = sqrt(13^2 - 12^2)}}.",
        ],
        explanation:
          "Half the chord is {{12 cm}} and the radius is {{13 cm}}, forming a right-angled triangle with perpendicular distance {{d = sqrt(13^2 - 12^2) = sqrt(169 - 144) = sqrt(25) = 5 cm}}. Choosing {{17.7 cm}} mistakenly adds squares, while {{1 cm}} subtracts {{13 - 12}} without squaring.",
      },
      {
        id: "pythagoras-trigonometry-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        question: "A right-angled trapezium has parallel horizontal sides {{11 cm}} (top) and {{23 cm}} (bottom), and a vertical perpendicular side of {{9 cm}}. What is the **perimeter** of the trapezium?",
        options: ["{{43 cm}}", "{{55 cm}}", "{{15 cm}}", "{{58 cm}}"],
        answerIndex: 3,
        hints: [
          "Split the trapezium into an {{11 cm * 9 cm}} rectangle and a right-angled triangle at the side.",
          "The triangle's horizontal base is {{23 - 11 = 12 cm}} and vertical height is {{9 cm}}, giving slanted edge {{sqrt(12^2 + 9^2)}}.",
          "Add ALL FOUR outer edges of the trapezium together!",
        ],
        explanation:
          "The horizontal overhang is {{23 - 11 = 12 cm}}, so the slanted side is {{sqrt(12^2 + 9^2) = sqrt(225) = 15 cm}}. Adding all four outer edges gives perimeter {{11 + 23 + 9 + 15 = 58 cm}}. Choosing {{15 cm}} stops after finding the slanted side, and {{43 cm}} forgets to add the slanted side at all.",
      },
      {
        id: "pythagoras-trigonometry-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        question: "A rhombus has side length {{17 cm}} and one diagonal of length {{16 cm}}. Given that the diagonals bisect each other at {{90°}}, what is the **area** of the rhombus?",
        options: ["{{240 cm^2}}", "{{120 cm^2}}", "{{272 cm^2}}", "{{60 cm^2}}"],
        answerIndex: 0,
        hints: [
          "The diagonals split the rhombus into four congruent right-angled triangles, each with hypotenuse {{17 cm}} and one leg equal to HALF of {{16 cm}} ({{8 cm}}).",
          "Use Pythagoras to find half of the second diagonal: {{sqrt(17^2 - 8^2) = 15 cm}}.",
          "Find the total area of all four right-angled triangles: {{4 * (1/2 * 8 * 15)}}.",
        ],
        explanation:
          "Half of the first diagonal is {{8 cm}}, so half of the second diagonal is {{sqrt(17^2 - 8^2) = 15 cm}} (full diagonal {{30 cm}}). Total area is {{4 * (1/2 * 8 * 15) = 240 cm^2}} (equivalently {{1/2 * 16 * 30 = 240 cm^2}}). Choosing {{60 cm^2}} is the area of only one of the four triangles, while {{120 cm^2}} forgets to double the {{15 cm}} half-diagonal.",
      },
      {
        id: "pythagoras-trigonometry-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        question: "A rectangular room measures {{5 m}} long, {{4 m}} wide, and {{3 m}} high. A tight straight wire stretches from the bottom-front-left corner to the opposite top-back-right corner. Calculate the length of the wire to {{1}} decimal place.",
        options: ["{{6.4 m}}", "{{7.1 m}}", "{{12.0 m}}", "{{9.4 m}}"],
        answerIndex: 1,
        hints: [
          "First find the squared floor diagonal across the {{5 m * 4 m}} floor: {{d^2 = 5^2 + 4^2 = 41}}.",
          "The floor diagonal and vertical {{3 m}} wall meet at {{90°}}, so apply Pythagoras a second time: {{L = sqrt(41 + 3^2)}}.",
        ],
        explanation:
          "Floor diagonal squared is {{5^2 + 4^2 = 41}}, and combining with height {{3 m}} gives space diagonal {{L = sqrt(41 + 9) = sqrt(50) = 7.071... = 7.1 m}} (to {{1}} d.p.). Choosing {{6.4 m}} stops at the flat floor diagonal, while {{9.4 m}} adds the floor diagonal ({{6.4 m}}) and height ({{3 m}}) directly instead of applying Pythagoras a second time.",
      },
      {
        id: "pythagoras-trigonometry-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        question: "A right-angled triangle has perpendicular sides {{x cm}} and {{(x + 2) cm}}, and hypotenuse {{10 cm}}, where {{x > 0}}. What is the exact value of {{x}}?",
        options: ["{{4}}", "{{8}}", "{{6}}", "{{5}}"],
        answerIndex: 2,
        hints: [
          "Substitute into Pythagoras' theorem: {{x^2 + (x + 2)^2 = 10^2}}.",
          "Expand {{(x + 2)^2 = x^2 + 4x + 4}} to get {{2x^2 + 4x + 4 = 100}}, then simplify to {{x^2 + 2x - 48 = 0}}.",
          "Factorise {{(x + 8)(x - 6) = 0}} and pick the positive solution {{x > 0}}.",
        ],
        explanation:
          "Expanding {{x^2 + (x + 2)^2 = 100}} gives {{2x^2 + 4x - 96 = 0 => x^2 + 2x - 48 = 0 => (x + 8)(x - 6) = 0}}, so {{x = 6}} (making the {{6–8–10}} right-angled triangle). Choosing {{4}} mistakenly solves {{x + (x + 2) = 10}} without squaring, while {{8}} gives the longer leg {{x + 2}} instead of {{x}}.",
      },
    ],
  },
  {
    id: "pythagoras-trigonometry-m5",
    title: "MCQ Paper 5 — Trig Ratios, Similar Triangles & Finding Missing Lengths",
    questions: [
      {
        id: "pythagoras-trigonometry-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "similar-right-triangles-ratios",
        question: "Using the SOHCAHTOA mnemonic for an acute angle {{theta}} in a right-angled triangle, how is {{sin(theta)}} calculated from its side lengths?",
        options: [
          "{{(" + '"Adjacent"' + ")/(" + '"Hypotenuse"' + ")}}",
          "{{(" + '"Opposite"' + ")/(" + '"Hypotenuse"' + ")}}",
          "{{(" + '"Opposite"' + ")/(" + '"Adjacent"' + ")}}",
          "{{(" + '"Hypotenuse"' + ")/(" + '"Opposite"' + ")}}",
        ],
        answerIndex: 1,
        hints: [
          "Recall the first part of **SOH · CAH · TOA**.",
          "**S**ine = **O**pposite ÷ **H**ypotenuse.",
        ],
        explanation:
          "From **SOH**, {{sin(theta) = " + '"Opposite"' + " / " + '"Hypotenuse"' + "}}. Writing Adjacent ÷ Hypotenuse gives {{cos(theta)}}, while Hypotenuse ÷ Opposite is the reciprocal (which would be greater than {{1}}).",
      },
      {
        id: "pythagoras-trigonometry-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "similar-right-triangles-ratios",
        question: "To calculate side {{PQ}} in right-angled triangle {{PQR}} where {{∠Q = 90°}}, {{∠P = 41°}}, and hypotenuse {{PR = 18 cm}}, which trigonometric ratio connects the given side and {{PQ}}?",
        options: ["Sine (SOH)", "Tangent (TOA)", "Inverse cosine", "Cosine (CAH)"],
        answerIndex: 3,
        hints: [
          "Identify the roles of the two sides relative to {{∠P = 41°}}: {{PR = 18 cm}} is the **Hypotenuse (H)** and {{PQ}} is **Adjacent (A)**.",
          "Match **A** and **H** inside **SOH · CAH · TOA** — and remember you are finding a side length, not an angle.",
        ],
        explanation:
          "Adjacent (**A**, side {{PQ}}) and Hypotenuse (**H**, side {{PR}}) match **CAH** → **Cosine** ({{cos(41°) = PQ / 18}}). Choosing Inverse cosine confuses finding a missing side length with finding an unknown angle.",
      },
      {
        id: "pythagoras-trigonometry-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "similar-right-triangles-ratios",
        question: "A right-angled triangle with acute angle {{theta}} has {{cos(theta) = 0.6}}. Every side of the triangle is enlarged by a scale factor of {{4}}. What is the value of {{cos(theta)}} in the enlarged triangle?",
        options: ["{{0.6}}", "{{2.4}}", "{{0.15}}", "{{1.6}}"],
        answerIndex: 0,
        hints: [
          "Both the adjacent side {{A}} and the hypotenuse {{H}} get multiplied by {{4}}.",
          "What happens to the factor of {{4}} when you form the ratio {{(4A) / (4H)}}?",
        ],
        explanation:
          "Enlarging multiplies both {{A}} and {{H}} by {{4}}, so the {{4}} cancels in {{(4A) / (4H) = A / H = 0.6}} — trig ratios stay identical across all similar triangles! Choosing {{2.4}} mistakenly multiplies {{0.6 * 4}} (which also impossibly exceeds {{1}} for cosine!).",
      },
      {
        id: "pythagoras-trigonometry-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "similar-right-triangles-ratios",
        question: "In a right-angled triangle, acute angle {{theta = 62°}}. Without using a calculator, which statement MUST be true about {{tan(62°)}}?",
        options: [
          "{{tan(62°)}} is strictly less than {{1}}",
          "{{tan(62°)}} is equal to {{1}}",
          "{{tan(62°)}} is strictly greater than {{1}}",
          "{{tan(62°)}} is strictly less than {{0}}",
        ],
        answerIndex: 2,
        hints: [
          "Compare {{62°}} with the benchmark angle {{45°}}, where {{tan(45°) = 1}}.",
          "Since the other acute angle is {{90° - 62° = 28°}}, the side opposite {{62°}} ({{O}}) is LONGER than the side opposite {{28°}} ({{A}})!",
        ],
        explanation:
          "Because {{62° > 45°}}, the opposite side {{O}} is strictly longer than the adjacent side {{A}}, so {{tan(62°) = O / A > 1}}. Claiming {{tan(62°)}} is less than {{1}} confuses tangent with sine and cosine, which are always less than {{1}} for acute angles.",
      },
      {
        id: "pythagoras-trigonometry-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "A right-angled triangle has sides {{7 cm}}, {{24 cm}}, and {{25 cm}}. Acute angle {{theta}} lies between the {{7 cm}} and {{25 cm}} sides. What is the exact value of {{cos(theta)}}?",
        options: ["{{24/25}}", "{{7/24}}", "{{24/7}}", "{{7/25}}"],
        answerIndex: 3,
        hints: [
          "The longest side {{25 cm}} is the hypotenuse {{H}}, and the {{7 cm}} side touching {{theta}} is the adjacent side {{A}}.",
          "Use **CAH**: {{cos(theta) = A / H}}.",
        ],
        explanation:
          "Relative to {{theta}}, {{A = 7 cm}} and {{H = 25 cm}}, so {{cos(theta) = 7/25}}. Choosing {{24/25}} gives {{sin(theta)}} (using the opposite side {{24 cm}}), while {{24/7}} gives {{tan(theta)}}.",
      },
      {
        id: "pythagoras-trigonometry-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "In right-angled triangle {{XYZ}}, {{∠Y = 90°}}, {{∠X = 53°}}, {{XY = 13 cm}}, and hypotenuse {{XZ = k}}. Which equation correctly connects {{53°}}, {{13 cm}}, and {{k}}?",
        options: [
          "{{sin(53°) = 13 / k}}",
          "{{cos(53°) = 13 / k}}",
          "{{cos(53°) = k / 13}}",
          "{{tan(53°) = 13 / k}}",
        ],
        answerIndex: 1,
        hints: [
          "Relative to {{∠X = 53°}}, side {{XY = 13 cm}} connects {{X}} to {{∠Y = 90°}}, so {{XY}} is the **adjacent** side.",
          "Match Adjacent ({{13}}) and Hypotenuse ({{k}}) into **CAH**: {{cos(53°) = A / H}}.",
        ],
        explanation:
          "Side {{XY = 13 cm}} is adjacent to {{∠X = 53°}} and {{XZ = k}} is the hypotenuse, giving {{cos(53°) = 13 / k}}. Writing {{cos(53°) = k / 13}} puts the hypotenuse on top (upside-down ratio), and {{sin(53°) = 13 / k}} wrongly treats {{XY}} as the opposite side.",
      },
      {
        id: "pythagoras-trigonometry-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "A right-angled wooden wedge has an acute base angle {{theta}} whose tangent ratio is {{tan(theta) = 5/12}}. Without a calculator, find the exact simplified fraction for {{cos(theta)}}.",
        options: ["{{5/13}}", "{{12/5}}", "{{12/13}}", "{{13/12}}"],
        answerIndex: 2,
        hints: [
          "Sketch the right-angled wedge with opposite leg {{O = 5}} and adjacent leg {{A = 12}}.",
          "Find the hypotenuse via Pythagoras: {{H = sqrt(5^2 + 12^2) = 13}}, then write {{cos(theta) = A / H}}.",
        ],
        explanation:
          "With {{O = 5}} and {{A = 12}}, Pythagoras gives {{H = sqrt(25 + 144) = 13}}, so {{cos(theta) = A / H = 12/13}}. Choosing {{5/13}} gives {{sin(theta)}} instead, while {{13/12}} flips the fraction above {{1}}.",
      },
      {
        id: "pythagoras-trigonometry-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "Right-angled triangle {{FGH}} has {{∠G = 90°}}. If {{cos(∠F) = 15/17}}, what is the exact value of {{sin(∠H)}}?",
        options: ["{{15/17}}", "{{8/17}}", "{{15/8}}", "{{2/17}}"],
        answerIndex: 0,
        hints: [
          "The side adjacent to {{∠F}} is {{FG = 15}}, with hypotenuse {{FH = 17}}.",
          "Now stand at vertex {{H}} — what label does side {{FG = 15}} have relative to {{∠H}}?",
        ],
        explanation:
          "Side {{FG}} is adjacent to {{∠F}} and simultaneously **opposite** to {{∠H}}, so {{sin(∠H) = FG / FH = cos(∠F) = 15/17}}. Choosing {{8/17}} computes {{cos(∠H)}}, while {{2/17}} wrongly subtracts {{1 - 15/17}}.",
      },
      {
        id: "pythagoras-trigonometry-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "A right-angled triangle has hypotenuse {{18 cm}} and acute angle {{60°}}. Using {{cos(60°) = 0.5}}, find the exact length of the side **adjacent** to {{60°}}.",
        options: ["{{36 cm}}", "{{9 cm}}", "{{15.6 cm}}", "{{12 cm}}"],
        answerIndex: 1,
        hints: [
          "Write **CAH**: {{cos(60°) = A / 18}}.",
          "Unknown {{A}} is in the numerator, so multiply: {{A = 18 * 0.5}}.",
        ],
        explanation:
          "{{A = 18 * cos(60°) = 18 * 0.5 = 9 cm}}. Dividing {{18 / 0.5 = 36 cm}} wrongly makes a shorter leg longer than the {{18 cm}} hypotenuse, while {{15.6 cm}} uses {{sin(60°)}} to find the opposite side.",
      },
      {
        id: "pythagoras-trigonometry-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "In a right-angled triangle, the side opposite {{45°}} is {{13.5 cm}}. Using {{tan(45°) = 1}}, what is the exact length of the **adjacent** side?",
        options: ["{{6.75 cm}}", "{{19.1 cm}}", "{{13.5 cm}}", "{{27.0 cm}}"],
        answerIndex: 2,
        hints: [
          "Write **TOA**: {{tan(45°) = 13.5 / A}}, or recall that a {{45°–45°–90°}} triangle is isosceles!",
          "Solve {{1 = 13.5 / A}}.",
        ],
        explanation:
          "Since {{tan(45°) = 1 = 13.5 / A}}, the adjacent side equals {{A = 13.5 / 1 = 13.5 cm}} (both legs of a {{45°–45°–90°}} triangle are equal). Choosing {{19.1 cm}} calculates the hypotenuse ({{13.5 / sin(45°)}}), while {{6.75 cm}} wrongly halves {{13.5}}.",
      },
      {
        id: "pythagoras-trigonometry-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "A straight {{23 m}} crane boom is raised to an angle of {{64°}} above the horizontal deck. Calculate the vertical height of the tip of the boom above the deck to {{1}} decimal place.",
        options: ["{{10.1 m}}", "{{25.6 m}}", "{{47.2 m}}", "{{20.7 m}}"],
        answerIndex: 3,
        hints: [
          "The {{23 m}} boom is the slanted **Hypotenuse (H)** and the vertical height is **Opposite (O)** {{64°}} → use **SOH**: {{sin(64°) = h / 23}}.",
          "Unknown {{h}} sits on top, so multiply: {{h = 23 * sin(64°)}} in DEG mode.",
        ],
        explanation:
          "{{h = 23 * sin(64°) = 20.672... = 20.7 m}} (to {{1}} d.p.). Choosing {{10.1 m}} uses {{cos(64°)}} (finding the horizontal reach instead of height), while {{25.6 m}} divides by {{sin(64°)}} and exceeds the {{23 m}} boom.",
      },
      {
        id: "pythagoras-trigonometry-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "A straight {{27 m}} suspension cable slopes down from a bridge tower at an angle of {{41°}} to the horizontal road deck. Calculate the horizontal distance from the tower base to the cable anchor to {{1}} decimal place.",
        options: ["{{20.4 m}}", "{{17.7 m}}", "{{35.8 m}}", "{{23.5 m}}"],
        answerIndex: 0,
        hints: [
          "The {{27 m}} cable is the **Hypotenuse (H)** and the road distance is **Adjacent (A)** to {{41°}} → use **CAH**: {{cos(41°) = d / 27}}.",
          "Multiply: {{d = 27 * cos(41°)}} in DEG mode.",
        ],
        explanation:
          "{{d = 27 * cos(41°) = 20.377... = 20.4 m}} (to {{1}} d.p.). Choosing {{17.7 m}} uses {{sin(41°)}} (finding tower height instead of road distance), while {{35.8 m}} divides by {{cos(41°)}} and wrongly exceeds the {{27 m}} cable.",
      },
      {
        id: "pythagoras-trigonometry-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "In right-angled triangle {{GHI}}, {{∠H = 90°}}, horizontal base {{GH = 19 cm}}, and {{∠G = 27°}}. Calculate the vertical side {{HI}} to {{1}} decimal place.",
        options: ["{{37.3 cm}}", "{{8.6 cm}}", "{{9.7 cm}}", "{{16.9 cm}}"],
        answerIndex: 2,
        hints: [
          "Relative to {{∠G = 27°}}, {{GH = 19 cm}} is **Adjacent (A)** and {{HI}} is **Opposite (O)** → use **TOA**: {{tan(27°) = HI / 19}}.",
          "Unknown {{HI}} is on top → multiply: {{HI = 19 * tan(27°)}}.",
        ],
        explanation:
          "{{HI = 19 * tan(27°) = 9.680... = 9.7 cm}} (to {{1}} d.p.). Because {{27° < 45°}}, the opposite side must be shorter than the {{19 cm}} adjacent side — immediately ruling out {{37.3 cm}} (from dividing {{19 / tan(27°)}}).",
      },
      {
        id: "pythagoras-trigonometry-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "A painter leans a straight extension ladder against a vertical brick wall so it reaches a window sill {{16 m}} above the ground while making an angle of {{63°}} with the flat ground. Calculate the length of the ladder to {{1}} decimal place.",
        options: ["{{18.0 m}}", "{{14.3 m}}", "{{35.2 m}}", "{{8.2 m}}"],
        answerIndex: 0,
        hints: [
          "The {{16 m}} window height is **Opposite (O)** {{63°}}, and the ladder is the slanted **Hypotenuse (H)** → use **SOH**: {{sin(63°) = 16 / L}}.",
          "Unknown {{L}} is on the bottom → swap and divide: {{L = 16 / sin(63°)}}.",
        ],
        explanation:
          "{{L = 16 / sin(63°) = 17.957... = 18.0 m}} (to {{1}} d.p., noting {{17.957}} rounds up to {{18.0}}). Multiplying {{16 * sin(63°) = 14.3 m}} is impossible since the slanted ladder must be strictly longer than the {{16 m}} vertical wall height.",
      },
      {
        id: "pythagoras-trigonometry-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "A triangular sailing pennant {{DEF}} has {{∠E = 90°}}, {{∠D = 61°}}, and bottom edge {{DE = 14 cm}}. Calculate the length of its longest edge {{DF}} to {{1}} decimal place.",
        options: ["{{6.8 cm}}", "{{28.9 cm}}", "{{16.0 cm}}", "{{25.3 cm}}"],
        answerIndex: 1,
        hints: [
          "Relative to {{∠D = 61°}}, {{DE = 14 cm}} is **Adjacent (A)** and longest edge {{DF}} is the **Hypotenuse (H)** → use **CAH**: {{cos(61°) = 14 / DF}}.",
          "Unknown {{DF}} is in the denominator → divide: {{DF = 14 / cos(61°)}}.",
        ],
        explanation:
          "{{DF = 14 / cos(61°) = 28.877... = 28.9 cm}} (to {{1}} d.p.). Choosing {{6.8 cm}} multiplies {{14 * cos(61°)}}, which is impossible because the hypotenuse {{DF}} cannot be shorter than the {{14 cm}} adjacent edge.",
      },
      {
        id: "pythagoras-trigonometry-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "An architect designs a right-angled roof bracket {{UVW}} with {{∠V = 90°}}, vertical upright {{VW = 11 cm}}, and pitch angle {{∠U = 33°}}. Calculate the length of the horizontal arm {{UV}} to {{1}} decimal place.",
        options: ["{{7.1 cm}}", "{{20.2 cm}}", "{{13.1 cm}}", "{{16.9 cm}}"],
        answerIndex: 3,
        hints: [
          "Relative to {{∠U = 33°}}, upright {{VW = 11 cm}} is **Opposite (O)** and horizontal arm {{UV}} is **Adjacent (A)** → use **TOA**: {{tan(33°) = 11 / UV}}.",
          "Unknown {{UV}} is on the bottom → divide: {{UV = 11 / tan(33°)}} (and check: since {{33° < 45°}}, {{UV > 11 cm}}!).",
        ],
        explanation:
          "{{UV = 11 / tan(33°) = 16.938... = 16.9 cm}} (to {{1}} d.p.). Choosing {{7.1 cm}} wrongly multiplies {{11 * tan(33°)}}, while {{20.2 cm}} uses {{11 / sin(33°)}} to calculate the slanted hypotenuse {{UW}} instead.",
      },
      {
        id: "pythagoras-trigonometry-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "A student writes the correct equation {{tan(29°) = 17 / x}}. Which rearrangement and rounded value (to {{1}} d.p.) are BOTH correct?",
        options: [
          "{{x = 17 / tan(29°) = 30.7}}",
          "{{x = 17 * tan(29°) = 9.4}}",
          "{{x = tan(29°) / 17 = 0.03}}",
          "{{x = 17 / sin(29°) = 35.1}}",
        ],
        answerIndex: 0,
        hints: [
          "Multiply both sides by {{x}} to get {{x * tan(29°) = 17}}, then divide both sides by {{tan(29°)}}.",
          "Evaluate {{17 / tan(29°)}} in DEG mode and round to {{1}} d.p.",
        ],
        explanation:
          "Because {{x}} is in the denominator, swapping {{x}} with {{tan(29°)}} gives {{x = 17 / tan(29°) = 30.668... = 30.7}} (to {{1}} d.p.). Choosing {{17 * tan(29°) = 9.4}} multiplies when it should divide, and {{tan(29°) / 17}} divides upside down.",
      },
      {
        id: "pythagoras-trigonometry-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "A symmetrical pitched roof has a horizontal span of {{10 m}} and rises at an angle of {{28°}} to the horizontal on both sides. Calculate the length of ONE sloped roof rafter to {{1}} decimal place.",
        options: ["{{11.3 m}}", "{{4.4 m}}", "{{5.7 m}}", "{{2.7 m}}"],
        answerIndex: 2,
        hints: [
          "Split the symmetrical isosceles roof down the middle: the half-span is {{10 / 2 = 5 m}} (adjacent to {{28°}}).",
          "The sloped rafter is the **hypotenuse** {{L}}, so write **CAH**: {{cos(28°) = 5 / L}}.",
          "Divide: {{L = 5 / cos(28°)}}.",
        ],
        explanation:
          "Halving the span gives adjacent base {{5 m}}, so {{cos(28°) = 5 / L => L = 5 / cos(28°) = 5.662... = 5.7 m}} (to {{1}} d.p.). Choosing {{11.3 m}} forgets to halve the {{10 m}} span before applying trigonometry, while {{2.7 m}} calculates the roof ridge height ({{5 * tan(28°)}}).",
      },
      {
        id: "pythagoras-trigonometry-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "Right-angled triangle {{ABC}} has {{∠B = 90°}}, hypotenuse {{AC = 18 cm}}, and {{∠A = 34°}}. Calculate the **area** of triangle {{ABC}} to {{1}} decimal place.",
        options: ["{{150.2 cm^2}}", "{{90.6 cm^2}}", "{{134.3 cm^2}}", "{{75.1 cm^2}}"],
        answerIndex: 3,
        hints: [
          "Find both perpendicular legs first using {{AC = 18 cm}}: {{AB = 18 * cos(34°)}} and {{BC = 18 * sin(34°)}}.",
          "Keep full calculator accuracy and compute Area {{= 1/2 * AB * BC}}.",
        ],
        explanation:
          "The perpendicular legs are {{AB = 18 * cos(34°) = 14.922... cm}} and {{BC = 18 * sin(34°) = 10.065... cm}}, so Area {{= 1/2 * AB * BC = 75.101... = 75.1 cm^2}} (to {{1}} d.p.). Choosing {{150.2 cm^2}} forgets the {{1/2}} in the triangle area formula, while {{90.6 cm^2}} multiplies {{1/2 * 18 * BC}} using the hypotenuse instead of the perpendicular leg.",
      },
      {
        id: "pythagoras-trigonometry-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "A right-angled triangle has a side of length {{14 cm}} opposite an acute angle of {{26°}}. Calculate the **perimeter** of the triangle to {{1}} decimal place.",
        options: ["{{60.6 cm}}", "{{74.6 cm}}", "{{27.0 cm}}", "{{45.9 cm}}"],
        answerIndex: 1,
        hints: [
          "Find the adjacent side via **TOA**: {{A = 14 / tan(26°)}}, and the hypotenuse via **SOH**: {{H = 14 / sin(26°)}}.",
          "Keep full unrounded calculator values and add ALL THREE sides: {{14 + A + H}}.",
        ],
        explanation:
          "{{A = 14 / tan(26°) = 28.704... cm}} and {{H = 14 / sin(26°) = 31.936... cm}}, so Perimeter {{= 14 + 28.704... + 31.936... = 74.640... = 74.6 cm}} (to {{1}} d.p.). Choosing {{60.6 cm}} forgets to include the given {{14 cm}} side, while {{27.0 cm}} wrongly multiplies by {{tan(26°)}} and {{sin(26°)}} instead of dividing.",
      },
    ],
  },
  {
    id: "pythagoras-trigonometry-m6",
    title: "MCQ Paper 6 — Multi-Step Triangles, Angles, Modelling & Exam Mastery",
    questions: [
      {
        id: "pythagoras-trigonometry-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "right-triangle-language",
        question: "Right-angled triangle {{RST}} has {{∠T = 90°}}, {{RS = 29 cm}}, {{ST = 21 cm}}, and {{RT = 20 cm}}. Relative to angle {{∠S}}, which option lists **(H, O, A)** in that exact order?",
        options: [
          "{{(29 cm, 21 cm, 20 cm)}}",
          "{{(21 cm, 20 cm, 29 cm)}}",
          "{{(20 cm, 29 cm, 21 cm)}}",
          "{{(29 cm, 20 cm, 21 cm)}}",
        ],
        answerIndex: 3,
        hints: [
          "Follow the 3-step protocol: **H** is opposite {{∠T = 90°}} (longest side {{RS = 29 cm}}).",
          "Stand at vertex {{S}} and look across to find **O** ({{RT = 20 cm}}); the remaining side touching {{S}} is **A** ({{ST = 21 cm}}).",
        ],
        explanation:
          "Opposite {{∠T = 90°}} is {{H = RS = 29 cm}}, across from {{∠S}} is {{O = RT = 20 cm}}, and connecting {{S}} to {{T}} is {{A = ST = 21 cm}}, giving {{(29 cm, 20 cm, 21 cm)}}. Listing {{(29 cm, 21 cm, 20 cm)}} swaps opposite and adjacent relative to {{∠S}}.",
      },
      {
        id: "pythagoras-trigonometry-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trig-finding-lengths",
        question: "A student types {{sin(30)}} into a scientific calculator expecting {{0.5}}, but the screen displays {{-0.988}}. What caused this error?",
        options: [
          "They pressed the {{cos}} button instead of the {{sin}} button",
          "Their calculator is set to radians (RAD) instead of degrees (DEG)",
          "They forgot to press SHIFT before pressing the {{sin}} button",
          "The sine of {{30°}} is negative whenever the triangle is rotated",
        ],
        answerIndex: 1,
        hints: [
          "For any acute angle in degrees, {{sin(theta)}} is ALWAYS positive and between {{0}} and {{1}}.",
          "Check the top status bar of a scientific calculator: `D`/`DEG` vs `R`/`RAD`!",
        ],
        explanation:
          "In radians mode, {{sin(30 " + '"rad"' + ") = -0.988}}, whereas in degrees mode {{sin(30°) = 0.5}} — always check for `D` or `DEG` at the top of your calculator! Pressing `cos(30°)` in DEG mode would give {{+0.866}}, not a negative number.",
      },
      {
        id: "pythagoras-trigonometry-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* In a right-angled triangle, you know {{O = 11 cm}} and {{H = 19 cm}} relative to acute angle {{theta}}. Which exact calculator expression finds {{theta}}?",
        options: [
          "{{cos^(-1)(11 / 19)}}",
          "{{tan^(-1)(11 / 19)}}",
          "{{sin^(-1)(11 / 19)}}",
          "{{1 / sin(11 / 19)}}",
        ],
        answerIndex: 2,
        hints: [
          "Known **O** and **H** select **SOH**: {{sin(theta) = 11 / 19}}.",
          "To undo sine and recover the angle {{theta}}, apply the inverse sine button (`SHIFT` + `sin`).",
        ],
        explanation:
          "From **SOH**, {{sin(theta) = 11 / 19}}, so {{theta = sin^(-1)(11 / 19)}}. Choosing {{1 / sin(11 / 19)}} confuses inverse sine with taking a reciprocal.",
      },
      {
        id: "pythagoras-trigonometry-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* A straight {{16 m}} conveyor ramp lifts crates vertically by {{11 m}} to an upper loading bay. Calculate the angle the conveyor makes with the horizontal floor to {{1}} decimal place.",
        options: ["{{43.4°}}", "{{46.6°}}", "{{34.5°}}", "{{55.5°}}"],
        answerIndex: 0,
        hints: [
          "Vertical rise ({{11 m}}) is **Opposite** and the sloped conveyor ({{16 m}}) is the **Hypotenuse** → use **SOH**: {{sin(theta) = 11 / 16}}.",
          "Evaluate {{sin^(-1)(11 / 16)}} in DEG mode, keeping the exact fraction inside the brackets.",
        ],
        explanation:
          "{{theta = sin^(-1)(11 / 16) = 43.432... = 43.4°}} (to {{1}} d.p.). Choosing {{46.6°}} evaluates {{cos^(-1)(11 / 16)}} (the angle with the vertical wall), while {{34.5°}} wrongly uses {{tan^(-1)(11 / 16)}}.",
      },
      {
        id: "pythagoras-trigonometry-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* Right-angled triangle {{JKL}} has {{∠K = 90°}}, base {{JK = 13 cm}}, and hypotenuse {{JL = 22 cm}}. Calculate the size of angle {{∠J}} to {{1}} decimal place.",
        options: ["{{36.2°}}", "{{53.8°}}", "{{30.6°}}", "{{59.4°}}"],
        answerIndex: 1,
        hints: [
          "Relative to {{∠J}}, side {{JK = 13 cm}} is **Adjacent** and {{JL = 22 cm}} is the **Hypotenuse** → use **CAH**: {{cos(∠J) = 13 / 22}}.",
          "Evaluate {{cos^(-1)(13 / 22)}} in DEG mode.",
        ],
        explanation:
          "{{∠J = cos^(-1)(13 / 22) = 53.778... = 53.8°}} (to {{1}} d.p.). Choosing {{36.2°}} uses {{sin^(-1)(13 / 22)}} (finding {{∠L}} instead of {{∠J}}), while {{30.6°}} mistakenly uses {{tan^(-1)(13 / 22)}}.",
      },
      {
        id: "pythagoras-trigonometry-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* A vertical {{5 m}} garden lamp post casts a horizontal shadow {{13 m}} long across flat lawn. Calculate the angle of elevation of the sun above the ground to {{1}} decimal place.",
        options: ["{{69.0°}}", "{{22.6°}}", "{{67.4°}}", "{{21.0°}}"],
        answerIndex: 3,
        hints: [
          "Relative to the ground angle {{theta}} at the tip of the shadow, the {{5 m}} post is **Opposite** and the {{13 m}} shadow is **Adjacent** → **TOA**: {{tan(theta) = 5 / 13}}.",
          "Evaluate {{tan^(-1)(5 / 13)}} — notice {{O < A}}, so the angle must be less than {{45°}}!",
        ],
        explanation:
          "{{theta = tan^(-1)(5 / 13) = 21.037... = 21.0°}} (to {{1}} d.p.). Choosing {{69.0°}} flips the fraction to {{tan^(-1)(13 / 5)}}, while {{22.6°}} mistakenly uses {{sin^(-1)(5 / 13)}} as if the shadow were the hypotenuse.",
      },
      {
        id: "pythagoras-trigonometry-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "An engineer whose eyes are {{1.6 m}} above flat ground stands {{32 m}} horizontally from the base of a vertical flagpole. The angle of elevation from the engineer's eyes to the top of the flagpole is {{29°}}. What is the **total height** of the flagpole from the ground to {{1}} decimal place?",
        options: ["{{19.3 m}}", "{{17.7 m}}", "{{16.1 m}}", "{{59.3 m}}"],
        answerIndex: 0,
        hints: [
          "First find the vertical rise ABOVE eye level using **TOA**: {{h = 32 * tan(29°)}}.",
          "Don't forget to ADD the engineer's {{1.6 m}} eye height to get the total height from the ground!",
        ],
        explanation:
          "Height above eye level is {{32 * tan(29°) = 17.737... m}}, so adding the {{1.6 m}} eye height gives total height {{17.737... + 1.6 = 19.337... = 19.3 m}} (to {{1}} d.p.). Choosing {{17.7 m}} forgets to add the eye height, while {{59.3 m}} divides by {{tan(29°)}} instead of multiplying.",
      },
      {
        id: "pythagoras-trigonometry-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "From a cliff-top lookout {{52 m}} above sea level, the angle of depression down to a rescue buoy is {{34°}}. Calculate the straight **line-of-sight distance** from the lookout to the buoy to {{1}} decimal place.",
        options: ["{{77.1 m}}", "{{62.7 m}}", "{{93.0 m}}", "{{29.1 m}}"],
        answerIndex: 2,
        hints: [
          "By alternate angles, the angle of elevation at the buoy is {{34°}}, with vertical height {{52 m}} **opposite** {{34°}}.",
          "The straight line-of-sight distance {{d}} is the **hypotenuse** (not the horizontal sea distance!), so use **SOH**: {{sin(34°) = 52 / d}}.",
        ],
        explanation:
          "The line-of-sight distance is the hypotenuse, so {{sin(34°) = 52 / d => d = 52 / sin(34°) = 92.991... = 93.0 m}} (to {{1}} d.p.). Choosing {{77.1 m}} uses {{52 / tan(34°)}} to find the horizontal sea distance instead of the slanted line of sight, and {{29.1 m}} wrongly multiplies {{52 * sin(34°)}}.",
      },
      {
        id: "pythagoras-trigonometry-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "An aircraft takes off and climbs in a straight line for {{2.4 km}} at a constant angle of {{14°}} above the horizontal runway. What **horizontal distance** has it covered over the ground to {{2}} decimal places?",
        options: ["{{0.58 km}}", "{{2.47 km}}", "{{0.60 km}}", "{{2.33 km}}"],
        answerIndex: 3,
        hints: [
          "The {{2.4 km}} straight flight path is the slanted **hypotenuse**, and the ground distance is **adjacent** to {{14°}}.",
          "Use **CAH**: {{cos(14°) = d / 2.4 => d = 2.4 * cos(14°)}}.",
        ],
        explanation:
          "Using **CAH**, horizontal distance {{d = 2.4 * cos(14°) = 2.3287... = 2.33 km}} (to {{2}} d.p.). Choosing {{0.58 km}} uses {{2.4 * sin(14°)}} (finding vertical altitude instead of ground distance), while {{2.47 km}} divides by {{cos(14°)}} and exceeds the {{2.4 km}} flight path.",
      },
      {
        id: "pythagoras-trigonometry-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        question: "Right-angled triangle {{P}} has perpendicular legs {{6 cm}} and {{8 cm}}. Right-angled triangle {{Q}} is similar to {{P}} and has hypotenuse {{35 cm}}. What is the **perimeter** of triangle {{Q}}?",
        options: ["{{49 cm}}", "{{84 cm}}", "{{294 cm}}", "{{59 cm}}"],
        answerIndex: 1,
        hints: [
          "First find the hypotenuse and perimeter of triangle {{P}}: {{H_P = sqrt(6^2 + 8^2) = 10 cm}}, so perimeter {{= 24 cm}}.",
          "Find the length scale factor {{35 / 10 = 3.5}}, and multiply the perimeter of triangle {{P}} by {{3.5}}.",
        ],
        explanation:
          "Triangle {{P}} has sides {{6, 8, 10 cm}} (perimeter {{24 cm}}). Similar triangle {{Q}} has scale factor {{35 / 10 = 3.5}}, so its sides are {{21, 28, 35 cm}} and its perimeter is {{24 * 3.5 = 84 cm}}. Choosing {{49 cm}} adds only the two legs ({{21 + 28}}) and forgets the hypotenuse, while {{294 cm}} multiplies by {{3.5^2}} (area scale factor instead of length scale factor).",
      },
      {
        id: "pythagoras-trigonometry-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        question: "A vertical {{12 m}} tent pole is supported by two straight taut ropes tied from the top of the pole to pegs on level ground: one peg is {{5 m}} from the base and the second peg is {{9 m}} from the base. What is the **total length** of both ropes combined?",
        options: ["{{28 m}}", "{{26 m}}", "{{30 m}}", "{{18.4 m}}"],
        answerIndex: 0,
        hints: [
          "Calculate each slanted rope separately using Pythagoras with vertical height {{12 m}}.",
          "First rope {{= sqrt(12^2 + 5^2)}}; second rope {{= sqrt(12^2 + 9^2)}}; then add both rope lengths together!",
        ],
        explanation:
          "Rope 1 has length {{sqrt(12^2 + 5^2) = sqrt(169) = 13 m}} and Rope 2 has length {{sqrt(12^2 + 9^2) = sqrt(225) = 15 m}}, giving total rope length {{13 + 15 = 28 m}}. Choosing {{18.4 m}} wrongly combines {{5 + 9 = 14 m}} into a single triangle ({{sqrt(12^2 + 14^2)}}).",
      },
      {
        id: "pythagoras-trigonometry-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* An isosceles triangle has two equal sides of length {{15 cm}} and a base of length {{18 cm}}. Calculate the size of the **top (apex) angle** between the two equal sides to {{1}} decimal place.",
        options: ["{{36.9°}}", "{{53.1°}}", "{{73.7°}}", "{{106.3°}}"],
        answerIndex: 2,
        hints: [
          "Drop the line of symmetry to split the triangle into two right-angled triangles with hypotenuse {{15 cm}} and half-base {{9 cm}}.",
          "Find HALF the apex angle using **SOH**: {{sin(alpha) = 9 / 15 => alpha = sin^(-1)(9 / 15)}}.",
          "Double your unrounded value of {{alpha}} to get the full apex angle!",
        ],
        explanation:
          "In each right-angled half-triangle, half-base {{9 cm}} is opposite half the apex angle {{alpha}}, giving {{alpha = sin^(-1)(9 / 15) = 36.869...°}}. Doubling gives full apex angle {{2 * 36.869... = 73.739... = 73.7°}} (to {{1}} d.p.). Choosing {{36.9°}} forgets to double, while {{53.1°}} finds one of the base angles ({{cos^(-1)(9 / 15)}}) instead.",
      },
      {
        id: "pythagoras-trigonometry-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* A straight line segment joins the origin {{O(0, 0)}} to point {{A(7, 4)}} on a coordinate grid. Calculate the acute angle that {{OA}} makes with the positive {{x}}-axis to {{1}} decimal place.",
        options: ["{{60.3°}}", "{{29.7°}}", "{{34.8°}}", "{{55.2°}}"],
        answerIndex: 1,
        hints: [
          "Drop a vertical line from {{A(7, 4)}} to {{(7, 0)}}: horizontal adjacent leg {{= 7}}, vertical opposite leg {{= 4}}.",
          "Use **TOA**: {{tan(theta) = 4 / 7 => theta = tan^(-1)(4 / 7)}}.",
        ],
        explanation:
          "Opposite side is {{y = 4}} and adjacent side is {{x = 7}}, so {{theta = tan^(-1)(4 / 7) = 29.744... = 29.7°}} (to {{1}} d.p.). Choosing {{60.3°}} swaps {{x}} and {{y}} (evaluating {{tan^(-1)(7 / 4)}}), while {{34.8°}} wrongly uses {{sin^(-1)(4 / 7)}}.",
      },
      {
        id: "pythagoras-trigonometry-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "*(Extension)* Two right-angled triangles {{ABD}} and {{CBD}} share the vertical side {{BD}}, with {{∠ADB = ∠CDB = 90°}}. In {{△ABD}}, {{AD = 14 cm}} and {{∠BAD = 32°}}. In {{△CBD}}, {{CD = 11 cm}}. Keeping full precision for {{BD}}, calculate {{∠BCD}} to {{1}} decimal place.",
        options: ["{{51.5°}}", "{{52.7°}}", "{{37.3°}}", "{{38.5°}}"],
        answerIndex: 3,
        hints: [
          "First find the shared side {{BD}} in {{△ABD}} using **TOA**: {{BD = 14 * tan(32°)}} (keep full `ANS` accuracy!).",
          "Now move to {{△CBD}}: {{BD}} is **opposite** {{∠BCD}} and {{CD = 11 cm}} is **adjacent** to {{∠BCD}}.",
          "Evaluate {{∠BCD = tan^(-1)(BD / 11)}} using unrounded {{BD}}.",
        ],
        explanation:
          "In {{△ABD}}, {{BD = 14 * tan(32°) = 8.74817... cm}}. In {{△CBD}}, {{tan(∠BCD) = BD / 11}}, so {{∠BCD = tan^(-1)((8.74817...)/11) = 38.494... = 38.5°}} (to {{1}} d.p.). Choosing {{51.5°}} flips the fraction to {{tan^(-1)(11 / BD)}}, and {{52.7°}} wrongly uses {{sin^(-1)(BD / 11)}} (and rounding {{BD}} early to {{8.7}} would wrongly give {{38.3°}}!).",
      },
      {
        id: "pythagoras-trigonometry-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "A right-angled trapezium has top parallel side {{9 cm}}, bottom parallel side {{15 cm}}, and a slanted side that makes an angle of {{56°}} with the bottom base. Calculate the **area** of the trapezium to {{1}} decimal place.",
        options: ["{{48.6 cm^2}}", "{{213.5 cm^2}}", "{{106.7 cm^2}}", "{{128.8 cm^2}}"],
        answerIndex: 2,
        hints: [
          "Drop a perpendicular from the top-right corner to form a right-angled triangle with horizontal base {{15 - 9 = 6 cm}}.",
          "Find the perpendicular height {{h}} using **TOA**: {{h = 6 * tan(56°)}}.",
          "Substitute full-precision {{h}} into trapezium area {{1/2 * (9 + 15) * h}}.",
        ],
        explanation:
          "The horizontal overhang is {{15 - 9 = 6 cm}}, giving perpendicular height {{h = 6 * tan(56°) = 8.8953... cm}}. The area is {{1/2 * (9 + 15) * 8.8953... = 12 * 8.8953... = 106.744... = 106.7 cm^2}} (to {{1}} d.p.). Choosing {{48.6 cm^2}} divides {{6 / tan(56°)}} instead of multiplying, {{213.5 cm^2}} forgets the {{1/2}}, and {{128.8 cm^2}} uses the slanted edge ({{6 / cos(56°)}}) as the height.",
      },
      {
        id: "pythagoras-trigonometry-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "From a point on level ground {{30 m}} from the base of a vertical office building, the angle of elevation to the roof is {{34°}}, and the angle of elevation to the top of a vertical mast standing on the roof is {{46°}}. Calculate the height of the **mast** alone to {{1}} decimal place.",
        options: ["{{10.8 m}}", "{{6.4 m}}", "{{31.1 m}}", "{{20.2 m}}"],
        answerIndex: 0,
        hints: [
          "Work with TWO separate right-angled triangles sharing the {{30 m}} horizontal base — do NOT subtract angles inside {{tan}}!",
          "Roof height {{= 30 * tan(34°)}}; total height (roof + mast) {{= 30 * tan(46°)}}.",
          "Subtract the unrounded roof height from the unrounded total height.",
        ],
        explanation:
          "Roof height is {{30 * tan(34°) = 20.235... m}} and total height is {{30 * tan(46°) = 31.065... m}}, so the mast alone is {{31.065... - 20.235... = 10.830... = 10.8 m}} (to {{1}} d.p.). Choosing {{6.4 m}} falls for the classic trap of calculating {{30 * tan(46° - 34°) = 30 * tan(12°)}}, which fails because the {{12°}} wedge is NOT a right-angled triangle!",
      },
      {
        id: "pythagoras-trigonometry-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        question: "*(Extension)* A rectangular box has a flat base measuring {{12 cm}} by {{5 cm}} and a vertical height of {{8 cm}}. Calculate the angle that the **internal space diagonal** makes with the flat base to {{1}} decimal place.",
        options: ["{{33.7°}}", "{{58.4°}}", "{{31.6°}}", "{{38.0°}}"],
        answerIndex: 2,
        hints: [
          "First find the exact diagonal across the flat {{12 cm * 5 cm}} base using Pythagoras: {{d = sqrt(12^2 + 5^2)}}.",
          "Now form the vertical right-angled triangle with adjacent base {{d = 13 cm}} and opposite vertical height {{8 cm}}.",
          "Solve {{tan(theta) = 8 / 13}} using {{tan^(-1)(8 / 13)}}.",
        ],
        explanation:
          "The base diagonal is {{sqrt(12^2 + 5^2) = 13 cm}}. In the vertical triangle formed by the base diagonal ({{13 cm}}) and height ({{8 cm}}), {{tan(theta) = 8 / 13 => theta = tan^(-1)(8 / 13) = 31.607... = 31.6°}} (to {{1}} d.p.). Choosing {{33.7°}} uses the edge {{12 cm}} instead of the base diagonal {{13 cm}}, while {{38.0°}} wrongly uses {{sin^(-1)(8 / 13)}} (treating {{13 cm}} as the hypotenuse).",
      },
      {
        id: "pythagoras-trigonometry-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "similar-right-triangles-ratios",
        question: "In a right-angled triangle, acute angle {{theta}} satisfies {{sin(theta) = 24/25}}. What is the exact value of {{tan(theta)}}?",
        options: ["{{7/25}}", "{{24/7}}", "{{7/24}}", "{{24}}"],
        answerIndex: 1,
        hints: [
          "Label a right-angled triangle with opposite side {{O = 24}} and hypotenuse {{H = 25}}.",
          "Use Pythagoras' theorem to find the adjacent side: {{A = sqrt(25^2 - 24^2)}}.",
          "Now compute {{tan(theta) = O / A}}.",
        ],
        explanation:
          "With {{O = 24}} and {{H = 25}}, Pythagoras gives {{A = sqrt(625 - 576) = sqrt(49) = 7}}, so {{tan(theta) = O / A = 24/7}}. Choosing {{7/25}} gives {{cos(theta)}}, {{7/24}} flips the fraction to {{A / O}}, and {{24}} comes from mistakenly calculating {{A = 25 - 24 = 1}}.",
      },
      {
        id: "pythagoras-trigonometry-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        question: "A rhombus has side length {{16 cm}} and an acute interior angle of {{64°}}. Given that the diagonals bisect the angles and intersect at {{90°}}, calculate the length of the **shorter diagonal** to {{1}} decimal place.",
        options: ["{{17.0 cm}}", "{{8.5 cm}}", "{{27.1 cm}}", "{{14.4 cm}}"],
        answerIndex: 0,
        hints: [
          "The diagonals divide the rhombus into four right-angled triangles, each with hypotenuse {{16 cm}} and half-angle {{64° / 2 = 32°}}.",
          "Half of the shorter diagonal sits **opposite** {{32°}}, so half-diagonal {{= 16 * sin(32°)}}.",
          "Double your unrounded half-diagonal to find the full shorter diagonal!",
        ],
        explanation:
          "Halving the {{64°}} angle gives {{32°}} in each right-angled quarter-triangle. Half of the shorter diagonal is {{16 * sin(32°) = 8.4787... cm}}, so the full shorter diagonal is {{2 * 8.4787... = 16.957... = 17.0 cm}} (to {{1}} d.p.). Choosing {{8.5 cm}} forgets to double the half-diagonal, {{27.1 cm}} finds the longer diagonal ({{2 * 16 * cos(32°)}}), and {{14.4 cm}} uses {{16 * sin(64°)}} (forgetting both to halve {{64°}} and to double the result).",
      },
      {
        id: "pythagoras-trigonometry-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        question: "Points {{P(2, -1)}} and {{Q(10, k)}}, where {{k > -1}}, lie {{17}} units apart on a coordinate grid. What is the exact value of {{k}}?",
        options: ["{{15}}", "{{16}}", "{{8}}", "{{14}}"],
        answerIndex: 3,
        hints: [
          "Find the horizontal distance between {{P}} and {{Q}}: {{dx = 10 - 2 = 8}}.",
          "Use Pythagoras with distance (hypotenuse) {{17}} to find the vertical step {{dy = sqrt(17^2 - 8^2)}}.",
          "Since {{k > -1}}, solve {{k - (-1) = 15}} carefully!",
        ],
        explanation:
          "With {{dx = 10 - 2 = 8}} and distance {{17}}, the vertical step is {{dy = sqrt(17^2 - 8^2) = sqrt(225) = 15}}. Starting at {{y = -1}} and moving up {{15}} units gives {{k = -1 + 15 = 14}}. Choosing {{15}} stops at the vertical step {{dy}} without adjusting for {{y = -1}}, while {{16}} adds {{+1}} instead of subtracting {{1}}.",
      },
    ],
  },
];
