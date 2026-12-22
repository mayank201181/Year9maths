import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: SHOW THAT, SPOT THE ERROR & PYTHAGORAS IN 2D
  // ===========================================================================
  {
    id: "pythagoras-trigonometry-p3",
    title: "Written Paper 3 — Show That, Spot the Error & Pythagoras in 2D",
    questions: [
      {
        id: "pythagoras-trigonometry-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "right-triangle-language",
        marks: 2,
        question:
          "Right-angled triangle {{KLM}} is rotated so that side {{KM}} lies flat along the bottom, with {{∠L = 90°}}, {{KL = 9 cm}}, {{LM = 40 cm}}, and {{KM = 41 cm}}. Relative to angle {{∠K}}, identify the **hypotenuse**, **opposite**, and **adjacent** sides (with their lengths), and explain briefly why the bottom horizontal side is NOT the adjacent side.",
        hints: [
          "Always follow the 3-step order: locate the side directly across from {{∠L = 90°}} first.",
          "Remember that orientation on the page never decides which side is adjacent — only the positions of {{90°}} and the marked acute angle {{∠K}} matter.",
        ],
        modelAnswer:
          "Relative to angle K: the hypotenuse is KM = 41 cm (opposite the 90° angle at L), the opposite side is LM = 40 cm (directly across from K), and the adjacent side is KL = 9 cm (connecting K to the right angle L). Side KM is NOT the adjacent side because it sits opposite the 90° angle and is the longest side, so it must always be the hypotenuse regardless of how the triangle is rotated.",
        markScheme: [
          {
            point: "Correctly identifies H = KM (41 cm), O = LM (40 cm), and A = KL (9 cm) relative to {{∠K}}",
            keywords: ["hypotenuse is km", "h = km", "h = 41", "opposite is lm", "adjacent is kl"],
          },
          {
            point: "Explains KM is opposite the {{90°}} angle (the longest side), so it is the hypotenuse regardless of rotation",
            keywords: ["opposite the 90", "opposite 90", "longest side", "rotated", "rotation"],
          },
        ],
        commonError:
          "Assuming the horizontal bottom side of a diagram is always the adjacent side instead of checking which side is opposite the {{90°}} angle.",
      },
      {
        id: "pythagoras-trigonometry-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "pythagoras-theorem",
        marks: 2,
        question:
          "To find the shorter leg {{a}} of a right-angled triangle with hypotenuse {{15 cm}} and known leg {{9 cm}}, Liam writes: {{a = sqrt(15^2 + 9^2) = sqrt(306) = 17.5 cm}}. Explain immediately why Liam's answer must be wrong, and calculate the correct exact length of {{a}}.",
        hints: [
          "Compare Liam's answer ({{17.5 cm}}) with the hypotenuse ({{15 cm}}) — can a shorter leg ever exceed the hypotenuse?",
          "When finding a shorter side, SUBTRACT the squares: {{a = sqrt(15^2 - 9^2)}}.",
        ],
        modelAnswer:
          "Liam's answer of 17.5 cm is impossible because a shorter leg can never be longer than the 15 cm hypotenuse — he mistakenly added squares instead of subtracting. Subtracting squares gives a² = 15² − 9² = 225 − 81 = 144, so a = √144 = 12 cm.",
        markScheme: [
          {
            point: "Explains {{17.5 cm}} is impossible because a leg cannot be longer than the {{15 cm}} hypotenuse (must subtract squares)",
            keywords: ["longer than", "greater than", "subtract", "shorter than 15"],
          },
          {
            point: "Calculates {{a = sqrt(225 - 81) = sqrt(144) = 12 cm}}",
            keywords: ["144", "12 cm", "= 12", "=12"],
          },
        ],
        commonError:
          "Always adding squares in Pythagoras' theorem instead of checking whether the unknown side is the hypotenuse or a shorter leg.",
      },
      {
        id: "pythagoras-trigonometry-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        marks: 3,
        question:
          "A triangular metal bracket has side lengths {{10 cm}}, {{24 cm}}, and {{27 cm}}. Use Pythagoras' theorem to determine whether the bracket contains a right angle. Show all working clearly and state a full conclusion.",
        hints: [
          "Square and add the two shorter sides separately: compute {{10^2 + 24^2}}.",
          "Compute the square of the longest side ({{27^2}}) and compare the two totals directly.",
        ],
        modelAnswer:
          "Sum of squares of the two shorter sides: 10² + 24² = 100 + 576 = 676. Square of the longest side: 27² = 729. Since 676 ≠ 729, a² + b² ≠ c². Every right-angled triangle fits a² + b² = c², so the bracket is NOT right-angled.",
        markScheme: [
          {
            point: "Calculates {{10^2 + 24^2 = 100 + 576 = 676}}",
            keywords: ["676"],
          },
          {
            point: "Calculates {{27^2 = 729}}",
            keywords: ["729"],
          },
          {
            point: "Concludes clearly that the bracket does NOT contain a right angle because {{676 != 729}}",
            keywords: ["not right-angled", "not a right angle", "not right angled", "does not contain"],
          },
        ],
        commonError:
          "Assuming {{10, 24, 27}} is a right-angled triangle without squaring (confusing it with {{10, 24, 26}}), or comparing {{10 + 24}} with {{27}}.",
      },
      {
        id: "pythagoras-trigonometry-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        marks: 3,
        question:
          "An isosceles triangle has two equal sides of length {{20 cm}} and a horizontal base of length {{24 cm}}. Show clearly how to calculate its perpendicular height and hence find the exact **area** of the triangle.",
        hints: [
          "Drop the perpendicular height from the apex to split the {{24 cm}} base cleanly in half ({{12 cm}} each side).",
          "Apply Pythagoras to one right-angled half-triangle (hypotenuse {{20 cm}}, leg {{12 cm}}), then compute Area {{= 1/2 * " + '"full base"' + " * h}}.",
        ],
        modelAnswer:
          "Splitting the isosceles triangle in half gives a half-base of 24 ÷ 2 = 12 cm. By Pythagoras' theorem, perpendicular height h = √(20² − 12²) = √(400 − 144) = √256 = 16 cm. Therefore the area is ½ × 24 × 16 = 192 cm².",
        markScheme: [
          {
            point: "Halves the base cleanly: {{24 / 2 = 12 cm}}",
            keywords: ["12 cm", "half-base", "half base", "24 ÷ 2", "24/2"],
          },
          {
            point: "Uses Pythagoras to find perpendicular height {{h = sqrt(400 - 144) = sqrt(256) = 16 cm}}",
            keywords: ["256", "16 cm", "= 16", "=16"],
          },
          {
            point: "Calculates exact area {{1/2 * 24 * 16 = 192 cm^2}}",
            keywords: ["192"],
          },
        ],
        commonError:
          "Forgetting to halve the {{24 cm}} base before applying Pythagoras, or finding only half the area ({{96 cm^2}}) by using {{12 cm}} in {{1/2 * " + '"base"' + " * " + '"height"' + "}}.",
      },
      {
        id: "pythagoras-trigonometry-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        marks: 3,
        question:
          "A carpenter checks whether a rectangular doorway frame measuring {{0.9 m}} wide by {{2.0 m}} tall has exact {{90°}} corners by measuring its diagonal. Calculate the required diagonal length (to {{2}} decimal places) if the corners are truly {{90°}}, and explain whether a measured diagonal of {{2.25 m}} confirms the frame is square.",
        hints: [
          "Apply Pythagoras' theorem to the perpendicular sides {{0.9 m}} and {{2.0 m}}: compute {{0.9^2 + 2.0^2}}.",
          "Take the square root to {{2}} decimal places and compare directly with the carpenter's measured diagonal of {{2.25 m}}.",
        ],
        modelAnswer:
          "If the corners are 90°, the diagonal satisfies d² = 0.9² + 2.0² = 0.81 + 4.00 = 4.81, so d = √4.81 = 2.193... = 2.19 m (to 2 d.p.). Because the measured diagonal 2.25 m does not equal 2.19 m (2.25² = 5.0625 ≠ 4.81), the doorway frame is NOT square and its corners are not 90°.",
        markScheme: [
          {
            point: "Computes {{0.9^2 + 2.0^2 = 0.81 + 4 = 4.81}}",
            keywords: ["4.81", "0.81"],
          },
          {
            point: "Evaluates {{sqrt(4.81) = 2.19 m}} (to {{2}} d.p.)",
            keywords: ["2.19"],
          },
          {
            point: "Concludes that {{2.25 m != 2.19 m}}, so the frame is NOT square (corners are not {{90°}})",
            keywords: ["not square", "not rectangular", "not 90", "does not confirm", "does not equal"],
          },
        ],
        commonError:
          "Calculating {{0.9^2}} as {{8.1}} instead of {{0.81}}, or forgetting to write a clear yes/no conclusion comparing {{2.19 m}} with {{2.25 m}}.",
      },
      {
        id: "pythagoras-trigonometry-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        marks: 4,
        question:
          "On a coordinate grid, triangle {{PQR}} has vertices {{P(-3, 2)}}, {{Q(3, 10)}}, and {{R(11, 4)}}. Calculate the squared length of every side using Pythagoras' theorem, and prove that triangle {{PQR}} is a **right-angled isosceles** triangle.",
        hints: [
          "Find horizontal and vertical steps for each side: for {{PQ}}, {{dx = 3 - (-3) = 6}} and {{dy = 10 - 2 = 8}}.",
          "Compute {{PQ^2}}, {{QR^2}}, and {{PR^2}} without rounding square roots!",
          "Show BOTH equal side lengths (isosceles) AND {{PQ^2 + QR^2 = PR^2}} (right-angled at {{Q}}).",
        ],
        modelAnswer:
          "Using coordinate Pythagoras: PQ² = (3 − (−3))² + (10 − 2)² = 6² + 8² = 36 + 64 = 100, so PQ = 10. Next, QR² = (11 − 3)² + (4 − 10)² = 8² + (−6)² = 64 + 36 = 100, so QR = 10. Finally, PR² = (11 − (−3))² + (4 − 2)² = 14² + 2² = 196 + 4 = 200. Since PQ = QR = 10, the triangle is isosceles; and since PQ² + QR² = 100 + 100 = 200 = PR², by the converse of Pythagoras' theorem ∠PQR = 90°, proving △PQR is a right-angled isosceles triangle.",
        markScheme: [
          {
            point: "Calculates {{PQ^2 = 6^2 + 8^2 = 100}} (so {{PQ = 10}})",
            keywords: ["pq² = 100", "pq^2 = 100", "pq = 10", "36 + 64 = 100"],
          },
          {
            point: "Calculates {{QR^2 = 8^2 + 6^2 = 100}} (so {{QR = 10}}), proving two sides are equal (isosceles)",
            keywords: ["qr = 10", "pq = qr", "two equal", "isosceles"],
          },
          {
            point: "Calculates {{PR^2 = 14^2 + 2^2 = 196 + 4 = 200}}",
            keywords: ["200", "196"],
          },
          {
            point: "Verifies {{100 + 100 = 200}} ({{PQ^2 + QR^2 = PR^2}}) to prove {{∠PQR = 90°}}",
            keywords: ["100 + 100 = 200", "100 + 100", "converse", "90°", "right-angled"],
          },
        ],
        commonError:
          "Rounding {{PR = sqrt(200) ≈ 14.1}} and then getting {{14.1^2 = 198.81 != 200}}, or proving only the right angle and forgetting to state why it is isosceles.",
      },
      {
        id: "pythagoras-trigonometry-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "similar-right-triangles-ratios",
        marks: 3,
        question:
          "In a right-angled triangle, acute angle {{theta}} satisfies {{cos(theta) = 5/13}}. Without using a calculator, show how to use Pythagoras' theorem to find the exact simplified fractions for {{sin(theta)}} and {{tan(theta)}}, and explain why {{tan(theta)}} can be greater than {{1}} while {{sin(theta)}} cannot.",
        hints: [
          "Draw a right-angled triangle with adjacent side {{A = 5}} and hypotenuse {{H = 13}}, and find the opposite leg {{O}} using Pythagoras.",
          "Substitute {{O}}, {{A}}, and {{H}} into **SOH** and **TOA**, then compare {{O}} and {{A}} against the hypotenuse {{H}}.",
        ],
        modelAnswer:
          "Setting adjacent A = 5 and hypotenuse H = 13, Pythagoras' theorem gives opposite O = √(13² − 5²) = √(169 − 25) = √144 = 12. Therefore sin(θ) = O / H = 12/13 and tan(θ) = O / A = 12/5. Because the hypotenuse H is strictly longer than O, sin(θ) = O / H must always be strictly less than 1, whereas O can be longer than A (here 12 > 5), allowing tan(θ) = O / A to exceed 1.",
        markScheme: [
          {
            point: "Uses Pythagoras to find {{O = sqrt(13^2 - 5^2) = sqrt(144) = 12}}",
            keywords: ["144", "o = 12", "= 12"],
          },
          {
            point: "States exact ratios {{sin(theta) = 12/13}} and {{tan(theta) = 12/5}}",
            keywords: ["12/13", "12/5"],
          },
          {
            point: "Explains {{H > O}} forces {{sin(theta) < 1}}, whereas {{O > A}} allows {{tan(theta) > 1}}",
            keywords: ["longer than o", "strictly less than 1", "hypotenuse is longest", "o > a", "longer than a"],
          },
        ],
        commonError:
          "Writing {{O = 13 - 5 = 8}} without squaring, or claiming {{tan(theta)}} must also be less than {{1}}.",
      },
      {
        id: "pythagoras-trigonometry-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "pythagoras-theorem",
        marks: 4,
        question:
          "A courtyard is shaped as a rhombus whose diagonals measure {{18 m}} and {{24 m}} and bisect each other at {{90°}}. Show clearly how to calculate: (a) the length of one outer edge, (b) the **perimeter** of the rhombus, and (c) the **area** of the rhombus.",
        hints: [
          "Halve BOTH diagonals first to get the legs of one of the four congruent right-angled triangles: {{9 m}} and {{12 m}}.",
          "Find one outer edge (the hypotenuse of a quarter-triangle), multiply by {{4}} for perimeter, and sum the areas of all four right-angled triangles!",
        ],
        modelAnswer:
          "The diagonals bisect at 90°, giving half-diagonals of 18 ÷ 2 = 9 m and 24 ÷ 2 = 12 m. (a) Each outer side is √(9² + 12²) = √(81 + 144) = √225 = 15 m. (b) Since all four sides are equal, the perimeter is 4 × 15 = 60 m. (c) The area of the four right-angled triangles is 4 × (½ × 9 × 12) = 216 m² (equivalently ½ × 18 × 24 = 216 m²).",
        markScheme: [
          {
            point: "Halves both diagonals to {{9 m}} and {{12 m}}",
            keywords: ["9 m", "12 m", "half-diagonals"],
          },
          {
            point: "Applies Pythagoras to find one edge {{sqrt(9^2 + 12^2) = sqrt(225) = 15 m}}",
            keywords: ["225", "15 m", "= 15"],
          },
          {
            point: "Calculates perimeter {{4 * 15 = 60 m}}",
            keywords: ["60 m", "= 60"],
          },
          {
            point: "Calculates total area {{216 m^2}}",
            keywords: ["216"],
          },
        ],
        commonError:
          "Applying Pythagoras directly to the full diagonals ({{sqrt(18^2 + 24^2) = 30 m}}) instead of halving them first, or computing {{18 * 24 = 432 m^2}} for the area.",
      },
      {
        id: "pythagoras-trigonometry-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        marks: 4,
        question:
          "A right-angled trapezium {{WXYZ}} has top parallel edge {{WX = 13 cm}}, bottom parallel edge {{ZY = 28 cm}}, vertical perpendicular edge {{WZ}}, and slanted edge {{XY = 17 cm}}. Show clearly how to find the perpendicular height {{WZ}}, and hence calculate both the **perimeter** and **area** of the trapezium.",
        hints: [
          "Drop a perpendicular from {{X}} down to {{ZY}} to split the trapezium into a rectangle of width {{13 cm}} and a right-angled triangle.",
          "Find the horizontal base of that right-angled triangle ({{28 - 13 = 15 cm}}), then subtract squares with hypotenuse {{17 cm}} to get height {{WZ}}.",
          "Use {{WZ}} to calculate Perimeter {{= 13 + 28 + WZ + 17}} and Area {{= 1/2 * (13 + 28) * WZ}}.",
        ],
        modelAnswer:
          "Dropping a perpendicular from X to ZY creates a right-angled triangle with horizontal overhang 28 − 13 = 15 cm and hypotenuse XY = 17 cm. By Pythagoras' theorem, perpendicular height WZ = √(17² − 15²) = √(289 − 225) = √64 = 8 cm. Therefore the perimeter is 13 + 28 + 8 + 17 = 66 cm, and the area is ½ × (13 + 28) × 8 = ½ × 41 × 8 = 164 cm².",
        markScheme: [
          {
            point: "Finds the horizontal overhang {{28 - 13 = 15 cm}}",
            keywords: ["15 cm", "28 - 13", "28 − 13"],
          },
          {
            point: "Applies Pythagoras to find perpendicular height {{WZ = sqrt(17^2 - 15^2) = sqrt(64) = 8 cm}}",
            keywords: ["64", "8 cm", "= 8"],
          },
          {
            point: "Calculates perimeter {{13 + 28 + 8 + 17 = 66 cm}}",
            keywords: ["66"],
          },
          {
            point: "Calculates area {{1/2 * (13 + 28) * 8 = 164 cm^2}}",
            keywords: ["164"],
          },
        ],
        commonError:
          "Using the slanted edge {{17 cm}} as the perpendicular height in the trapezium area formula, or forgetting to include {{WZ}} when finding the perimeter.",
      },
      {
        id: "pythagoras-trigonometry-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "pythagoras-theorem",
        marks: 5,
        question:
          "A right-angled triangle has perpendicular sides {{x cm}} and {{(2x - 1) cm}}, and hypotenuse {{(2x + 1) cm}}, where {{x > 0}}. Use Pythagoras' theorem to form and solve an equation for {{x}}, state all three side lengths, and calculate the exact **area** of the triangle.",
        hints: [
          "Substitute into {{a^2 + b^2 = c^2}}: {{x^2 + (2x - 1)^2 = (2x + 1)^2}}.",
          "Expand both squared brackets carefully using FOIL: {{(2x - 1)^2 = 4x^2 - 4x + 1}} and {{(2x + 1)^2 = 4x^2 + 4x + 1}}.",
          "Collect all terms onto one side to form {{x^2 - 8x = 0}}, factorise to find {{x > 0}}, then compute the three sides and Area {{= 1/2 * " + '"base"' + " * " + '"height"' + "}}.",
        ],
        modelAnswer:
          "By Pythagoras' theorem, x² + (2x − 1)² = (2x + 1)². Expanding both brackets gives x² + 4x² − 4x + 1 = 4x² + 4x + 1. Subtracting 4x² + 4x + 1 from both sides simplifies to x² − 8x = 0, which factorises as x(x − 8) = 0. Since x > 0, x = 8. The three side lengths are 8 cm, 2(8) − 1 = 15 cm, and 2(8) + 1 = 17 cm. The exact area is ½ × 8 × 15 = 60 cm².",
        markScheme: [
          {
            point: "Substitutes expressions into Pythagoras' theorem: {{x^2 + (2x - 1)^2 = (2x + 1)^2}}",
            keywords: ["(2x - 1)^2", "(2x − 1)²", "(2x + 1)^2", "(2x + 1)²"],
          },
          {
            point: "Expands both brackets accurately: {{4x^2 - 4x + 1}} and {{4x^2 + 4x + 1}}",
            keywords: ["4x² - 4x + 1", "4x² − 4x + 1", "4x^2 - 4x + 1", "4x² + 4x + 1", "4x^2 + 4x + 1"],
          },
          {
            point: "Simplifies to {{x^2 - 8x = 0}} and solves to obtain {{x = 8}} (rejecting {{x = 0}})",
            keywords: ["x² - 8x", "x² − 8x", "x^2 - 8x", "x = 8"],
          },
          {
            point: "States all three side lengths: {{8 cm}}, {{15 cm}}, and {{17 cm}}",
            keywords: ["15 cm", "17 cm"],
          },
          {
            point: "Calculates the exact area {{1/2 * 8 * 15 = 60 cm^2}}",
            keywords: ["60 cm", "= 60"],
          },
        ],
        commonError:
          "Expanding {{(2x - 1)^2}} as {{4x^2 + 1}} (dropping the middle {{-4x}} term) or using the hypotenuse {{17 cm}} in the area calculation.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: MULTI-STEP TRIGONOMETRY, PROOFS & REAL-WORLD MODELLING
  // ===========================================================================
  {
    id: "pythagoras-trigonometry-p4",
    title: "Written Paper 4 — Multi-Step Trigonometry, Proofs & Real-World Modelling",
    questions: [
      {
        id: "pythagoras-trigonometry-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "similar-right-triangles-ratios",
        marks: 2,
        question:
          "A right-angled triangle contains a {{30°}} angle and has hypotenuse {{24 cm}}. Without using a calculator, use the benchmark value {{sin(30°) = 0.5}} and similar right-angled triangles to show why the side opposite {{30°}} is {{12 cm}}, and state the exact value of {{cos(60°)}} with a brief reason.",
        hints: [
          "Write the **SOH** equation {{sin(30°) = O / 24}} and substitute {{sin(30°) = 0.5}}.",
          "Find the other acute angle ({{90° - 30° = 60°}}) and identify what label that {{12 cm}} side has relative to {{60°}}.",
        ],
        modelAnswer:
          "All right-angled triangles with a 30° angle are similar, so sin(30°) = O / 24 = 0.5, giving O = 24 × 0.5 = 12 cm. The other acute angle is 90° − 30° = 60°, and that same 12 cm side is adjacent to 60°, so cos(60°) = 12 / 24 = 0.5.",
        markScheme: [
          {
            point: "Writes {{O / 24 = 0.5}} (from similar triangles / {{sin(30°)}}) and shows {{O = 24 * 0.5 = 12 cm}}",
            keywords: ["24 × 0.5", "24 * 0.5", "o / 24", "o/24", "= 12"],
          },
          {
            point: "States {{cos(60°) = 0.5}} (or {{1/2}}) with a reason, e.g. the {{12 cm}} side is adjacent to {{60°}}, or {{cos(60°) = sin(30°)}} because {{30°}} and {{60°}} add up to {{90°}}",
            keywords: ["adjacent to 60", "12 / 24", "12/24", "= 0.5", "= 1/2"],
          },
        ],
        commonError:
          "Claiming {{cos(60°)}} must be double {{sin(30°)}} (writing {{1}}) instead of noticing that the opposite side to {{30°}} is adjacent to {{60°}}.",
      },
      {
        id: "pythagoras-trigonometry-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "trig-finding-lengths",
        marks: 2,
        question:
          "Maya needs to find side {{y}} in a right-angled triangle where {{cos(38°) = 14 / y}}. She rearranges this to {{y = 14 * cos(38°) = 11.0 cm}}. Identify Maya's algebraic error, write the correct rearrangement, and calculate {{y}} to {{1}} decimal place.",
        hints: [
          "Look at where the unknown {{y}} sits in {{cos(38°) = 14 / y}} — is it in the numerator or the denominator?",
          "Multiply both sides by {{y}} first, then divide by {{cos(38°)}} and evaluate in DEG mode.",
        ],
        modelAnswer:
          "Maya multiplied instead of dividing when y was in the denominator (which wrongly gave a hypotenuse of 11.0 cm, shorter than the 14 cm adjacent side). Multiplying by y and dividing by cos(38°) gives y = 14 / cos(38°) = 17.766... = 17.8 cm (to 1 d.p.).",
        markScheme: [
          {
            point: "Explains {{y}} is in the denominator so she must divide, giving {{y = 14 / cos(38°)}}",
            keywords: ["denominator", "divide", "14 / cos", "14/cos", "14 ÷ cos"],
          },
          {
            point: "Calculates {{y = 17.8 cm}} (to {{1}} d.p.)",
            keywords: ["17.8"],
          },
        ],
        commonError:
          "Multiplying blindly whenever rearranging a SOHCAHTOA equation without checking whether the unknown sits in the numerator or denominator.",
      },
      {
        id: "pythagoras-trigonometry-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        marks: 3,
        question:
          "A straight skateboard ramp rises at an angle of {{22°}} to the horizontal ground and reaches a vertical height of {{1.5 m}}. Show clearly how to calculate both the **horizontal base length** and the **sloped ramp length**, giving each answer to {{2}} decimal places.",
        hints: [
          "Relative to {{22°}}, the vertical height {{1.5 m}} is **opposite**, the horizontal ground base {{b}} is **adjacent**, and the sloped ramp {{L}} is the **hypotenuse**.",
          "Use **TOA** ({{tan(22°) = 1.5 / b}}) for the base and **SOH** ({{sin(22°) = 1.5 / L}}) for the sloped ramp — both unknowns are in the denominator!",
        ],
        modelAnswer:
          "Relative to 22°, vertical height 1.5 m is Opposite. For the adjacent horizontal base b, use TOA: tan(22°) = 1.5 / b, so b = 1.5 / tan(22°) = 3.7126... = 3.71 m (to 2 d.p.). For the slanted hypotenuse L, use SOH: sin(22°) = 1.5 / L, so L = 1.5 / sin(22°) = 4.0042... = 4.00 m (to 2 d.p.).",
        markScheme: [
          {
            point: "Writes correct trig equations {{tan(22°) = 1.5 / b}} and {{sin(22°) = 1.5 / L}} (or Pythagoras with exact {{b}})",
            keywords: ["1.5 / tan", "1.5/tan", "1.5 ÷ tan", "1.5 / sin", "1.5/sin", "1.5 ÷ sin"],
          },
          {
            point: "Calculates horizontal base {{3.71 m}} (to {{2}} d.p.)",
            keywords: ["3.71"],
          },
          {
            point: "Calculates sloped ramp length {{4.00 m}} (to {{2}} d.p.)",
            keywords: ["4.00", "4.0 m", "4 m"],
          },
        ],
        commonError:
          "Multiplying {{1.5 * tan(22°)}} instead of dividing, or rounding {{b}} early before using Pythagoras to find {{L}}.",
      },
      {
        id: "pythagoras-trigonometry-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        marks: 3,
        question:
          "*(Extension)* For safety, a straight {{6.4 m}} ladder leaning against a vertical wall must make an angle between {{70°}} and {{75°}} with the horizontal ground. A worker places the foot of the ladder {{1.8 m}} horizontally from the base of the wall. Use trigonometry to determine whether the ladder is positioned safely, showing clear calculations.",
        hints: [
          "Relative to the ground angle {{theta}}, the {{1.8 m}} ground distance is **adjacent** and the {{6.4 m}} ladder is the **hypotenuse**.",
          "Use **CAH** and inverse cosine: {{theta = cos^(-1)(1.8 / 6.4)}} in DEG mode, then compare with the {{70°}}–{{75°}} safety range.",
        ],
        modelAnswer:
          "Relative to the ground angle θ, Adjacent = 1.8 m and Hypotenuse = 6.4 m, so cos(θ) = 1.8 / 6.4. Applying inverse cosine in DEG mode gives θ = cos⁻¹(1.8 / 6.4) = 73.665... = 73.7° (to 1 d.p.). Since 73.7° lies between 70° and 75°, yes, the ladder is positioned safely.",
        markScheme: [
          {
            point: "Selects cosine (CAH) and writes {{cos(theta) = 1.8 / 6.4}}",
            keywords: ["cos", "1.8 / 6.4", "1.8/6.4", "0.28125"],
          },
          {
            point: "Evaluates {{theta = cos^(-1)(1.8 / 6.4) = 73.7°}} (to {{1}} d.p.)",
            keywords: ["73.7", "73.67"],
          },
          {
            point: "Concludes clearly that the ladder IS safe because {{73.7°}} is within {{70°}}–{{75°}}",
            keywords: ["yes", "is safe", "safely", "between 70"],
          },
        ],
        commonError:
          "Using {{sin^(-1)(1.8 / 6.4) = 16.3°}} (which finds the angle with the vertical wall instead of the ground) and falsely concluding the ladder is unsafe.",
      },
      {
        id: "pythagoras-trigonometry-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        marks: 3,
        question:
          "A surveyor whose eyes are {{1.7 m}} above flat ground stands {{45 m}} horizontally from the base of a vertical clock tower. The angle of elevation from the surveyor's eyes to the top of the tower is {{37°}}. Show all steps to calculate the **total height** of the clock tower from the ground to {{1}} decimal place.",
        hints: [
          "The right-angled triangle starts at the surveyor's **eye level**: horizontal adjacent side {{= 45 m}}, vertical opposite side {{= h}}.",
          "Find {{h = 45 * tan(37°)}}, then remember to ADD the surveyor's {{1.7 m}} eye height before rounding!",
        ],
        modelAnswer:
          "In the right-angled triangle above eye level, Adjacent = 45 m and Opposite = h, so tan(37°) = h / 45. Multiplying gives h = 45 × tan(37°) = 33.9099... m. Adding the surveyor's eye height of 1.7 m gives total height = 33.9099... + 1.7 = 35.6099... = 35.6 m (to 1 d.p.).",
        markScheme: [
          {
            point: "Sets up **TOA** and rearranges to {{h = 45 * tan(37°)}}",
            keywords: ["45 × tan", "45 * tan", "45 tan", "45tan"],
          },
          {
            point: "Calculates height above eye level {{33.91 m}} (or {{33.9 m}})",
            keywords: ["33.9"],
          },
          {
            point: "Adds {{1.7 m}} eye height to obtain total height {{35.6 m}}",
            keywords: ["35.6"],
          },
        ],
        commonError:
          "Stopping at {{33.9 m}} and forgetting to add the surveyor's {{1.7 m}} eye height, or dividing {{45 / tan(37°)}} instead of multiplying.",
      },
      {
        id: "pythagoras-trigonometry-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        marks: 4,
        question:
          "*(Extension)* An isosceles triangle has a horizontal base of {{22 cm}} and two equal sides of length {{19 cm}}. Split the triangle along its line of symmetry and show clearly how to calculate: (a) its perpendicular height to {{2}} decimal places, and (b) one of its equal base angles to {{1}} decimal place.",
        hints: [
          "Halve the {{22 cm}} base to form two congruent right-angled triangles with half-base {{11 cm}} and hypotenuse {{19 cm}}.",
          "For (a), use Pythagoras {{h = sqrt(19^2 - 11^2)}}; for (b), use the exact given sides in **CAH**: {{cos(theta) = 11 / 19}}.",
        ],
        modelAnswer:
          "Splitting along the line of symmetry gives a half-base of 22 ÷ 2 = 11 cm and hypotenuse 19 cm. (a) By Pythagoras' theorem, h = √(19² − 11²) = √(361 − 121) = √240 = 15.4919... = 15.49 cm (to 2 d.p.). (b) Relative to a base angle θ, Adjacent = 11 cm and Hypotenuse = 19 cm, so cos(θ) = 11 / 19, giving θ = cos⁻¹(11 / 19) = 54.623... = 54.6° (to 1 d.p.).",
        markScheme: [
          {
            point: "Halves the base to {{11 cm}}",
            keywords: ["11 cm", "22 ÷ 2", "22/2", "half-base"],
          },
          {
            point: "Calculates perpendicular height {{h = sqrt(361 - 121) = sqrt(240) = 15.49 cm}}",
            keywords: ["240", "15.49"],
          },
          {
            point: "Sets up exact inverse trig equation such as {{cos(theta) = 11 / 19}} (or {{sin(theta) = sqrt(240) / 19}})",
            keywords: ["11 / 19", "11/19", "cos⁻¹", "cos^(-1)", "sin⁻¹", "tan⁻¹"],
          },
          {
            point: "Finds base angle {{54.6°}} (to {{1}} d.p.)",
            keywords: ["54.6"],
          },
        ],
        commonError:
          "Forgetting to halve the {{22 cm}} base, or writing {{sin(theta) = 11 / 19}} (which finds half of the top apex angle {{35.4°}} instead of the base angle).",
      },
      {
        id: "pythagoras-trigonometry-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "trig-finding-lengths",
        marks: 4,
        question:
          "From the top of a vertical {{55 m}} coastal watchtower, a coastguard spots a yacht at an angle of depression of {{23°}}. Explain using parallel lines how the angle inside the right-angled triangle at the yacht is determined, then calculate both the **horizontal sea distance** from the tower to the yacht and the straight **line-of-sight distance**, each to {{1}} decimal place.",
        hints: [
          "The horizontal sightline at the top of the tower and the horizontal sea level are parallel — recall the Z-angle (alternate angle) rule!",
          "Relative to {{23°}} at the yacht, {{55 m}} is **opposite**: use **TOA** ({{tan(23°) = 55 / d}}) for horizontal distance and **SOH** ({{sin(23°) = 55 / s}}) for line of sight.",
        ],
        modelAnswer:
          "The horizontal line at the top of the watchtower is parallel to the horizontal sea surface, so by alternate angles the angle of elevation at the yacht equals 23°. Relative to 23°, height 55 m is Opposite. For horizontal sea distance d, tan(23°) = 55 / d, giving d = 55 / tan(23°) = 129.571... = 129.6 m (to 1 d.p.). For straight line-of-sight distance s (hypotenuse), sin(23°) = 55 / s, giving s = 55 / sin(23°) = 140.761... = 140.8 m (to 1 d.p.).",
        markScheme: [
          {
            point: "Explains that by alternate angles between parallel horizontal lines, the angle at the yacht is {{23°}}",
            keywords: ["alternate", "z-angle", "elevation"],
          },
          {
            point: "Sets up division equations {{d = 55 / tan(23°)}} and {{s = 55 / sin(23°)}}",
            keywords: ["55 / tan", "55/tan", "55 ÷ tan", "55 / sin", "55/sin", "55 ÷ sin"],
          },
          {
            point: "Calculates horizontal sea distance {{129.6 m}}",
            keywords: ["129.6"],
          },
          {
            point: "Calculates line-of-sight distance {{140.8 m}}",
            keywords: ["140.8"],
          },
        ],
        commonError:
          "Placing {{23°}} between the vertical tower wall and the line of sight instead of between the horizontal and the line of sight (getting {{67°}} at the yacht).",
      },
      {
        id: "pythagoras-trigonometry-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        marks: 4,
        question:
          "*(Extension)* Two right-angled triangles {{PQS}} and {{RQS}} share the vertical side {{QS}}, with {{∠QSP = ∠QSR = 90°}}. In {{△PQS}}, {{PS = 16 cm}} and {{∠QPS = 41°}}. In {{△RQS}}, hypotenuse {{QR = 21 cm}}. Keeping full unrounded accuracy for {{QS}}, show how to calculate: (a) {{QS}} (written to {{2}} d.p. for reference), and (b) angle {{∠QRS}} to {{1}} decimal place.",
        hints: [
          "Work in {{△PQS}} first: {{PS = 16 cm}} is **adjacent** to {{41°}} and shared side {{QS}} is **opposite** {{41°}} → use **TOA**.",
          "Store the full unrounded value of {{QS = 16 * tan(41°)}} in your calculator (`ANS`).",
          "Move to {{△RQS}}: {{QS}} is **opposite** {{∠QRS}} and {{QR = 21 cm}} is the **hypotenuse** → use {{sin^(-1)(QS / 21)}}.",
        ],
        modelAnswer:
          "(a) In right-angled △PQS, tan(41°) = QS / 16, so QS = 16 × tan(41°) = 13.908587... cm (13.91 cm to 2 d.p.). (b) Keeping full calculator precision in △RQS, QS is opposite ∠QRS and QR = 21 cm is the hypotenuse, so sin(∠QRS) = 13.908587... / 21. Taking inverse sine gives ∠QRS = sin⁻¹(13.908587... / 21) = 41.476... = 41.5° (to 1 d.p.).",
        markScheme: [
          {
            point: "Sets up **TOA** in {{△PQS}}: {{QS = 16 * tan(41°)}}",
            keywords: ["16 × tan", "16 * tan", "16 tan", "16tan"],
          },
          {
            point: "Finds {{QS = 13.91 cm}} (keeping unrounded {{13.9085...}})",
            keywords: ["13.91", "13.908"],
          },
          {
            point: "Sets up **SOH** in {{△RQS}}: {{sin(∠QRS) = QS / 21}}",
            keywords: ["sin", "/ 21", "/21", "÷ 21"],
          },
          {
            point: "Evaluates {{∠QRS = 41.5°}} (to {{1}} d.p.)",
            keywords: ["41.5"],
          },
        ],
        commonError:
          "Rounding {{QS}} early to {{14 cm}} (yielding {{41.8°}}) or using {{tan^(-1)(QS / 21)}} instead of {{sin^(-1)(QS / 21)}} despite {{QR = 21 cm}} being the hypotenuse.",
      },
      {
        id: "pythagoras-trigonometry-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        marks: 4,
        question:
          "Standing {{28 m}} horizontally from the base of a vertical apartment block, an observer measures an angle of elevation of {{36°}} to the roofline and {{47°}} to the top of a vertical lightning rod mounted directly on the roof. Show clearly how to calculate the height of the **lightning rod** alone to {{1}} decimal place, and explain why calculating {{28 * tan(47° - 36°)}} is mathematically invalid.",
        hints: [
          "Solve TWO overlapping right-angled triangles sharing the {{28 m}} horizontal base: one with {{36°}} (roof height) and one with {{47°}} (roof + rod).",
          "Subtract the unrounded roof height from the unrounded total height.",
          "For the explanation, check whether the {{11°}} wedge between the two sightlines is a right-angled triangle!",
        ],
        modelAnswer:
          "Roof height = 28 × tan(36°) = 20.34319... m. Total height to the top of the rod = 28 × tan(47°) = 30.02632... m. Subtracting gives lightning rod height = 30.02632... − 20.34319... = 9.6831... = 9.7 m (to 1 d.p.). Calculating 28 × tan(47° − 36°) = 28 × tan(11°) = 5.4 m is invalid because the 11° angle sits inside a non-right-angled triangle (and tangent is not linear: tan(47°) − tan(36°) ≠ tan(11°)).",
        markScheme: [
          {
            point: "Calculates roof height {{28 * tan(36°) = 20.34 m}}",
            keywords: ["20.34", "20.3"],
          },
          {
            point: "Calculates total height {{28 * tan(47°) = 30.03 m}}",
            keywords: ["30.03", "30.02", "30.0"],
          },
          {
            point: "Subtracts to find lightning rod height {{9.7 m}}",
            keywords: ["9.7"],
          },
          {
            point: "Explains {{28 * tan(11°)}} is invalid because the {{11°}} triangle is NOT right-angled (or {{tan(47°) - tan(36°) != tan(11°)}})",
            keywords: ["not right-angled", "non-right-angled", "not a right-angled", "not linear", "≠ tan"],
          },
        ],
        commonError:
          "Subtracting the angles first ({{47° - 36° = 11°}}) and writing {{28 * tan(11°) = 5.4 m}}, ignoring that SOHCAHTOA ONLY applies to right-angled triangles.",
      },
      {
        id: "pythagoras-trigonometry-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "trig-finding-lengths",
        marks: 5,
        question:
          "*(Extension)* A rectangular glass display case has internal dimensions {{15 cm}} long, {{8 cm}} wide, and {{10 cm}} high. A thin straight support rod runs diagonally through the interior from a bottom corner to the opposite top corner. Show clearly how to calculate: (a) the exact diagonal across the flat base, (b) the length of the 3D space diagonal rod to {{1}} decimal place, and (c) the angle the rod makes with the flat base to {{1}} decimal place.",
        hints: [
          "For (a), apply Pythagoras to the flat {{15 cm * 8 cm}} rectangle to find base diagonal {{d}}.",
          "For (b), form the vertical right-angled triangle with legs {{d}} (base diagonal) and {{10 cm}} (vertical height), and apply Pythagoras a second time.",
          "For (c), use **TOA** inside that same vertical right-angled triangle: {{tan(theta) = " + '"height"' + " / " + '"base diagonal"' + "}}.",
        ],
        modelAnswer:
          "(a) Across the flat 15 cm × 8 cm base, base diagonal d = √(15² + 8²) = √(225 + 64) = √289 = 17 cm. (b) Combining base diagonal 17 cm with vertical height 10 cm gives space diagonal L = √(17² + 10²) = √(289 + 100) = √389 = 19.723... = 19.7 cm (to 1 d.p.). (c) In this vertical right-angled triangle, Opposite = 10 cm and Adjacent = 17 cm, so tan(θ) = 10 / 17, giving θ = tan⁻¹(10 / 17) = 30.465... = 30.5° (to 1 d.p.).",
        markScheme: [
          {
            point: "Calculates exact flat base diagonal {{sqrt(15^2 + 8^2) = sqrt(289) = 17 cm}}",
            keywords: ["289", "17 cm", "= 17"],
          },
          {
            point: "Applies Pythagoras a second time: {{sqrt(17^2 + 10^2) = sqrt(389)}}",
            keywords: ["389"],
          },
          {
            point: "Gives the 3D space diagonal length {{19.7 cm}} (to {{1}} d.p.)",
            keywords: ["19.7"],
          },
          {
            point: "Sets up {{tan(theta) = 10 / 17}} (or {{sin(theta) = 10 / sqrt(389)}})",
            keywords: ["10 / 17", "10/17", "10 / √389", "10/√389", "tan⁻¹", "tan^(-1)"],
          },
          {
            point: "Evaluates the angle with the flat base as {{30.5°}} (to {{1}} d.p.)",
            keywords: ["30.5"],
          },
        ],
        commonError:
          "Using the side length {{15 cm}} instead of the base diagonal {{17 cm}} when computing {{tan(theta)}}. ({{sin^(-1)(10 / 19.7)}} happens to round to {{30.5°}} here too, but using a rounded length early can change the last digit.)",
      },
    ],
  },
];
