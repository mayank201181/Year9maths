import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: CORE FOUNDATIONS
  // ===========================================================================
  {
    id: "equations-inequalities-m1",
    title: "MCQ Paper 1 — Linear, Quadratic, Simultaneous & Inequality Basics",
    questions: [
      {
        id: "equations-inequalities-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{3(x - 4) = 15}}.",
        options: ["{{x = 9}}", "{{x = 1}}", "{{x = 7}}", "{{x = 19}}"],
        answerIndex: 0,
        hints: [
          "You can either divide both sides by {{3}} first, or expand {{3(x - 4) = 3x - 12}}.",
          "If {{x - 4 = 5}}, add {{4}} to both sides.",
        ],
        explanation:
          "Dividing both sides by {{3}} gives {{x - 4 = 5}}, so {{x = 9}}. Check: {{3(9 - 4) = 3 * 5 = 15}}. Forgetting to multiply {{-4}} by {{3}} gives the wrong answer {{x = 19/3}} or subtracting {{4}} instead of adding gives {{x = 1}}.",
      },
      {
        id: "equations-inequalities-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{5x - 7 = 2x + 11}}.",
        options: ["{{x = 4/3}}", "{{x = 6}}", "{{x = 4}}", "{{x = 18/7}}"],
        answerIndex: 1,
        hints: [
          "Subtract the smaller {{x}}-term ({{2x}}) from both sides first.",
          "Then add {{7}} to both sides and divide by {{3}}.",
        ],
        explanation:
          "Subtracting {{2x}} gives {{3x - 7 = 11}}; adding {{7}} gives {{3x = 18}}, so {{x = 6}}. Adding {{2x}} instead of subtracting leads to {{7x = 18}}, while subtracting {{7}} instead of adding gives {{3x = 4}}.",
      },
      {
        id: "equations-inequalities-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(x + 5)/3 = 7}}.",
        options: ["{{x = 26}}", "{{x = 6}}", "{{x = 16}}", "{{x = 2}}"],
        answerIndex: 2,
        hints: [
          "Clear the denominator by multiplying both sides by {{3}}.",
          "Then solve {{x + 5 = 21}}.",
        ],
        explanation:
          "Multiplying both sides by {{3}} gives {{x + 5 = 21}}, and subtracting {{5}} gives {{x = 16}}. Check: {{(16 + 5)/3 = 21/3 = 7}}. Adding {{5}} instead of subtracting produces {{26}}.",
      },
      {
        id: "equations-inequalities-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "simple-quadratics",
        question: "Find ALL real solutions of {{x^2 = 64}}.",
        options: [
          "{{x = 8}} only",
          "{{x = 32}} or {{x = -32}}",
          "{{x = 4}} or {{x = -4}}",
          "{{x = 8}} or {{x = -8}}",
        ],
        answerIndex: 3,
        hints: [
          "Remember BOTH a positive number and its negative square to give {{64}}.",
          "Test both {{8^2}} and {{(-8)^2}}.",
        ],
        explanation:
          "Both {{8^2 = 64}} and {{(-8)^2 = 64}}, so {{x = 8}} or {{x = -8}}. Writing {{x = 8}} only misses the negative root, and halving {{64}} to {{32}} confuses squaring with doubling.",
      },
      {
        id: "equations-inequalities-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find both solutions of {{(x - 5)(x + 2) = 0}}.",
        options: [
          "{{x = -5}} or {{x = 2}}",
          "{{x = 5}} or {{x = -2}}",
          "{{x = 5}} or {{x = 2}}",
          "{{x = -5}} or {{x = -2}}",
        ],
        answerIndex: 1,
        hints: [
          "Use the Zero-Product Property: set EACH bracket equal to {{0}}.",
          "Solve {{x - 5 = 0}} and {{x + 2 = 0}} separately.",
        ],
        explanation:
          "Either {{x - 5 = 0}} (so {{x = 5}}) or {{x + 2 = 0}} (so {{x = -2}}). Reading the signs straight out of the brackets without solving wrongly gives {{x = -5}} or {{x = 2}}.",
      },
      {
        id: "equations-inequalities-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find both solutions of {{2x^2 = 72}}.",
        options: [
          "{{x = 18}} or {{x = -18}}",
          "{{x = 12}} or {{x = -12}}",
          "{{x = 6}} or {{x = -6}}",
          "{{x = 36}} or {{x = -36}}",
        ],
        answerIndex: 2,
        hints: [
          "Isolate {{x^2}} FIRST by dividing both sides by {{2}}.",
          "Then take {{+-sqrt(36)}}.",
        ],
        explanation:
          "Divide by {{2}} to get {{x^2 = 36}}, then take both square roots: {{x = 6}} or {{x = -6}}. Stopping before taking the square root leaves {{+-36}}.",
      },
      {
        id: "equations-inequalities-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{x + y = 11}} and {{x - y = 5}}.",
        options: [
          "{{x = 8, y = 3}}",
          "{{x = 3, y = 8}}",
          "{{x = 6, y = 5}}",
          "{{x = 9, y = 2}}",
        ],
        answerIndex: 0,
        hints: [
          "Notice {{+y}} and {{-y}} have DIFFERENT signs — add the two equations together!",
          "Adding gives {{2x = 16}}, then find {{y}} from {{x + y = 11}}.",
        ],
        explanation:
          "Adding the equations eliminates {{y}}: {{2x = 16 => x = 8}}. Substituting back gives {{8 + y = 11 => y = 3}}. Swapping to {{x = 3, y = 8}} fails the second equation because {{3 - 8 = -5 != 5}}.",
      },
      {
        id: "equations-inequalities-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{2x + y = 13}} and {{x + y = 8}}.",
        options: [
          "{{x = 7, y = 1}}",
          "{{x = 3, y = 5}}",
          "{{x = 4, y = 4}}",
          "{{x = 5, y = 3}}",
        ],
        answerIndex: 3,
        hints: [
          "Both equations have {{+y}} (Same Signs → Subtract!).",
          "Subtract the second equation from the first to find {{x}} immediately.",
        ],
        explanation:
          "Subtracting gives {{(2x - x) + (y - y) = 13 - 8 => x = 5}}. Substituting into {{x + y = 8}} gives {{y = 3}}. Check: {{2(5) + 3 = 13}}.",
      },
      {
        id: "equations-inequalities-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{y = 3x}} and {{x + y = 20}}.",
        options: [
          "{{x = 4, y = 16}}",
          "{{x = 15, y = 5}}",
          "{{x = 5, y = 15}}",
          "{{x = 6, y = 14}}",
        ],
        answerIndex: 2,
        hints: [
          "Use substitution: replace {{y}} with {{3x}} in {{x + y = 20}}.",
          "Solve {{x + 3x = 20}}, then calculate {{y = 3x}}.",
        ],
        explanation:
          "Substituting {{y = 3x}} gives {{x + 3x = 20 => 4x = 20 => x = 5}}, and {{y = 3(5) = 15}}. Note {{x = 15, y = 5}} reverses {{x}} and {{y}}.",
      },
      {
        id: "equations-inequalities-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "equations-and-graphs",
        question:
          "At what point do the straight lines {{y = x + 2}} and {{y = 8 - x}} intersect?",
        options: ["{{(3, 5)}}", "{{(5, 3)}}", "{{(4, 6)}}", "{{(2, 4)}}"],
        answerIndex: 0,
        hints: [
          "At the intersection point, both {{y}}-values are equal, so set {{x + 2 = 8 - x}}.",
          "Find {{x}}, then substitute into either line to get {{y}}.",
        ],
        explanation:
          "Setting {{x + 2 = 8 - x}} gives {{2x = 6 => x = 3}}, and {{y = 3 + 2 = 5}}, so the intersection is {{(3, 5)}}. Writing {{(5, 3)}} swaps the {{x}}- and {{y}}-coordinates.",
      },
      {
        id: "equations-inequalities-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "Which pair of straight lines is **parallel** and therefore has **no simultaneous solution**?",
        options: [
          "{{y = 3x + 2}} and {{y = -3x + 2}}",
          "{{y = 3x + 2}} and {{y = 2x + 3}}",
          "{{y = 3x + 2}} and {{2y = 6x + 4}}",
          "{{y = 3x + 2}} and {{y = 3x - 5}}",
        ],
        answerIndex: 3,
        hints: [
          "Parallel lines have the EXACT same gradient {{m}} but DIFFERENT {{y}}-intercepts {{c}}.",
          "Careful: check whether any pair is actually the EXACT SAME line doubled!",
        ],
        explanation:
          "{{y = 3x + 2}} and {{y = 3x - 5}} share gradient {{3}} with different intercepts ({{2}} and {{-5}}), so they never meet. Meanwhile {{2y = 6x + 4}} simplifies to {{y = 3x + 2}} (the same line: infinitely many solutions).",
      },
      {
        id: "equations-inequalities-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The curve {{y = x^2 - 9}} crosses the {{x}}-axis at two points. What are the {{x}}-coordinates of those two points?",
        options: [
          "{{x = 9}} and {{x = -9}}",
          "{{x = 3}} and {{x = -3}}",
          "{{x = 0}} and {{x = 9}}",
          "{{x = 0}} and {{x = -9}}",
        ],
        answerIndex: 1,
        hints: [
          "On the {{x}}-axis, {{y = 0}}.",
          "Solve {{x^2 - 9 = 0}} to find both {{x}}-intercepts.",
        ],
        explanation:
          "Setting {{y = 0}} gives {{x^2 - 9 = 0 => x^2 = 9 => x = 3}} or {{x = -3}}. The point {{(0, -9)}} is the {{y}}-intercept, not an {{x}}-intercept.",
      },
      {
        id: "equations-inequalities-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "inequalities",
        question: "Solve the inequality {{3x - 4 > 11}}.",
        options: ["{{x > 5}}", "{{x < 5}}", "{{x >= 5}}", "{{x > 7/3}}"],
        answerIndex: 0,
        hints: [
          "Add {{4}} to both sides, then divide by {{3}}.",
          "Because {{3}} is positive, the inequality sign stays unchanged.",
        ],
        explanation:
          "Adding {{4}} gives {{3x > 15}}, and dividing by positive {{3}} gives {{x > 5}}. Subtracting {{4}} instead of adding gives the wrong boundary {{7/3}}.",
      },
      {
        id: "equations-inequalities-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question:
          "A number line shows a hollow (open) circle at {{-3}}, a solid (filled) circle at {{2}}, and a line segment connecting them. Which inequality does this represent?",
        options: [
          "{{-3 <= x < 2}}",
          "{{-3 < x < 2}}",
          "{{-3 <= x <= 2}}",
          "{{-3 < x <= 2}}",
        ],
        answerIndex: 3,
        hints: [
          "Hollow circle = strict ({{<}}); solid circle = inclusive ({{<=}}).",
          "Match {{-3}} with {{<}} and {{2}} with {{<=}}.",
        ],
        explanation:
          "An open circle excludes {{-3}} (strict {{<}}) and a closed circle includes {{2}} (inclusive {{<=}}), giving {{-3 < x <= 2}}.",
      },
      {
        id: "equations-inequalities-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "Solve the inequality {{-2x >= 14}}.",
        options: ["{{x >= -7}}", "{{x <= 7}}", "{{x <= -7}}", "{{x >= 7}}"],
        answerIndex: 2,
        hints: [
          "You need to divide both sides by {{-2}} — a NEGATIVE number!",
          "Dividing by a negative FLIPS {{>=}} to {{<=}}.",
        ],
        explanation:
          "Dividing by {{-2}} flips {{>=}} to {{<=}}, giving {{x <= -7}}. Test {{x = -8}}: {{-2(-8) = 16 >= 14}} ✓, whereas forgetting to flip ({{x >= -7}}) wrongly includes {{x = 0}} where {{0 >= 14}} is false.",
      },
      {
        id: "equations-inequalities-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{x/4 - 3 = 2}}.",
        options: ["{{x = 11}}", "{{x = 20}}", "{{x = -4}}", "{{x = 5}}"],
        answerIndex: 1,
        hints: [
          "Undo the subtraction first by adding {{3}} to both sides: {{x/4 = 5}}.",
          "Now multiply both sides by {{4}} to isolate {{x}}.",
        ],
        explanation:
          "Adding {{3}} gives {{x/4 = 5}}, and multiplying by {{4}} gives {{x = 20}}. Check: {{20/4 - 3 = 5 - 3 = 2}}. Multiplying by {{4}} without scaling the {{-3}} produces the trap {{x - 3 = 8 => x = 11}}, while subtracting {{3}} instead of adding gives {{x = -4}}.",
      },
      {
        id: "equations-inequalities-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question:
          "How many real solutions does the quadratic equation {{x^2 + 16 = 0}} have?",
        options: [
          "Two solutions: {{x = 4}} and {{x = -4}}",
          "One solution: {{x = -4}} only",
          "One solution: {{x = 4}} only",
          "No real solutions (zero solutions)",
        ],
        answerIndex: 3,
        hints: [
          "Isolate {{x^2}} first by subtracting {{16}} from both sides.",
          "Can the square of ANY real number ever be negative?",
        ],
        explanation:
          "Subtracting {{16}} gives {{x^2 = -16}}. Because the square of any real number is always greater than or equal to {{0}}, no real number squares to {{-16}}, so there are no real solutions. Writing {{x = 4}} and {{x = -4}} confuses {{x^2 + 16 = 0}} with {{x^2 - 16 = 0}}.",
      },
      {
        id: "equations-inequalities-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{x = 2y + 1}} and {{x + y = 13}}.",
        options: [
          "{{x = 9, y = 4}}",
          "{{x = 4, y = 9}}",
          "{{x = 7, y = 6}}",
          "{{x = 8, y = 5}}",
        ],
        answerIndex: 0,
        hints: [
          "Since {{x}} is already isolated, substitute {{2y + 1}} for {{x}} in {{x + y = 13}}.",
          "Solve {{3y + 1 = 13}} for {{y}}, then substitute back into {{x = 2y + 1}}.",
        ],
        explanation:
          "Substituting {{x = 2y + 1}} into {{x + y = 13}} gives {{(2y + 1) + y = 13 => 3y + 1 = 13 => 3y = 12 => y = 4}}, and {{x = 2(4) + 1 = 9}}. Check: {{9 + 4 = 13}}. Writing {{x = 4, y = 9}} reverses the two variables because {{y}} was found first.",
      },
      {
        id: "equations-inequalities-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "Which pair of equations represents the **same straight line** and therefore has **infinitely many simultaneous solutions**?",
        options: [
          "{{y = 2x + 3}} and {{y = 2x - 3}}",
          "{{y = 2x + 3}} and {{y = 3x + 2}}",
          "{{y = 2x + 3}} and {{3y = 6x + 9}}",
          "{{y = 2x + 3}} and {{2y = 4x + 3}}",
        ],
        answerIndex: 2,
        hints: [
          "Rearrange each second equation into {{y = mx + c}} form by dividing by the coefficient of {{y}}.",
          "To be the exact same line, BOTH the gradient {{m}} AND the {{y}}-intercept {{c}} must match {{y = 2x + 3}}!",
        ],
        explanation:
          "Dividing {{3y = 6x + 9}} by {{3}} gives {{y = 2x + 3}}, which is identical to the first equation, so every point on the line solves both equations (infinitely many solutions). By contrast, {{2y = 4x + 3}} simplifies to {{y = 2x + 1.5}} (forgetting to double the constant {{3}}), making a parallel line with no solution.",
      },
      {
        id: "equations-inequalities-m1-q20",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "inequalities",
        question:
          "On a number line, a solid (filled) circle is drawn at {{-2}} with an arrow pointing to the **left**. Which inequality is shown?",
        options: ["{{x < -2}}", "{{x <= -2}}", "{{x >= -2}}", "{{x > -2}}"],
        answerIndex: 1,
        hints: [
          "A solid (filled) circle means the boundary value {{-2}} IS included ({{<=}} or {{>=}}).",
          "Numbers to the left on a number line are LESS than {{-2}}.",
        ],
        explanation:
          "An arrow to the left shows values less than {{-2}}, and a solid (filled) circle includes the endpoint {{-2}}, giving {{x <= -2}}. Choosing {{x < -2}} wrongly treats a filled circle as an open circle, while {{x >= -2}} reverses the arrow direction.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: APPLIED & EXAM PRACTICE
  // ===========================================================================
  {
    id: "equations-inequalities-m2",
    title: "MCQ Paper 2 — Fractions, Factorised Quadratics & Context Problems",
    questions: [
      {
        id: "equations-inequalities-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{4(2x - 1) = 3(x + 7)}}.",
        options: ["{{x = 3}}", "{{x = 17/5}}", "{{x = 2}}", "{{x = 5}}"],
        answerIndex: 3,
        hints: [
          "Expand both brackets first: {{8x - 4 = 3x + 21}}.",
          "Subtract {{3x}} and add {{4}} to both sides.",
        ],
        explanation:
          "Expanding gives {{8x - 4 = 3x + 21}}. Subtracting {{3x}} gives {{5x - 4 = 21}}, so {{5x = 25}} and {{x = 5}}. Subtracting {{4}} instead of adding gives {{5x = 17}}.",
      },
      {
        id: "equations-inequalities-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(3x - 2)/4 + 2 = 6}}.",
        options: ["{{x = 6}}", "{{x = 8}}", "{{x = 16/3}}", "{{x = 22/3}}"],
        answerIndex: 0,
        hints: [
          "Subtract {{2}} from both sides FIRST to isolate the fraction: {{(3x - 2)/4 = 4}}.",
          "Multiply by {{4}}, then solve {{3x - 2 = 16}}.",
        ],
        explanation:
          "Subtracting {{2}} gives {{(3x - 2)/4 = 4}}, multiplying by {{4}} gives {{3x - 2 = 16}}, so {{3x = 18}} and {{x = 6}}. Multiplying by {{4}} without multiplying the {{+2}} by {{4}} leads to the wrong answer {{x = 8}}.",
      },
      {
        id: "equations-inequalities-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{5 - 2(x - 3) = 17}}.",
        options: ["{{x = 3}}", "{{x = -3}}", "{{x = -9}}", "{{x = -6}}"],
        answerIndex: 1,
        hints: [
          "Watch the minus sign when expanding {{-2(x - 3)}}: negative × negative = positive!",
          "{{5 - 2x + 6 = 17}} simplifies to {{11 - 2x = 17}}.",
        ],
        explanation:
          "Expanding carefully gives {{5 - 2x + 6 = 17 => 11 - 2x = 17 => -2x = 6 => x = -3}}. Check: {{5 - 2(-3 - 3) = 5 - 2(-6) = 5 + 12 = 17}}. Writing {{-2(x - 3) = -2x - 6}} wrongly gives {{x = -9}}.",
      },
      {
        id: "equations-inequalities-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find both solutions of {{(x - 3)^2 = 16}}.",
        options: [
          "{{x = 7}} or {{x = -7}}",
          "{{x = 1}} or {{x = -7}}",
          "{{x = 7}} or {{x = -1}}",
          "{{x = 19}} or {{x = -13}}",
        ],
        answerIndex: 2,
        hints: [
          "Take {{+-sqrt(16)}} right away: {{x - 3 = +4}} or {{x - 3 = -4}}.",
          "Add {{3}} to BOTH {{+4}} and {{-4}}.",
        ],
        explanation:
          "{{x - 3 = 4 => x = 7}} and {{x - 3 = -4 => x = -1}}. Writing {{x = +-7}} assumes the two roots are negatives of each other, which is only true when the square is centred at {{0}}.",
      },
      {
        id: "equations-inequalities-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find ALL solutions of {{x^2 - 7x = 0}}.",
        options: [
          "{{x = 0}} or {{x = 7}}",
          "{{x = 7}} only",
          "{{x = 7}} or {{x = -7}}",
          "{{x = 0}} or {{x = -7}}",
        ],
        answerIndex: 0,
        hints: [
          "NEVER divide by {{x}}! Factorise {{x}} out instead.",
          "{{x(x - 7) = 0}} gives two factors that can each be zero.",
        ],
        explanation:
          "Factorising gives {{x(x - 7) = 0}}, so {{x = 0}} or {{x = 7}}. Dividing by {{x}} silently destroys the valid root {{x = 0}}.",
      },
      {
        id: "equations-inequalities-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Solve {{x^2 + 2x - 15 = 0}}.",
        options: [
          "{{x = 5}} or {{x = -3}}",
          "{{x = -5}} or {{x = -3}}",
          "{{x = 5}} or {{x = 3}}",
          "{{x = -5}} or {{x = 3}}",
        ],
        answerIndex: 3,
        hints: [
          "Factorise {{x^2 + 2x - 15}} using two numbers multiplying to {{-15}} and adding to {{+2}}.",
          "Once you have {{(x + 5)(x - 3) = 0}}, set each bracket equal to {{0}}.",
        ],
        explanation:
          "{{x^2 + 2x - 15 = (x + 5)(x - 3) = 0}}, giving {{x = -5}} or {{x = 3}}. Keeping the signs from inside the brackets gives the reversed distractor {{x = 5}} or {{x = -3}}.",
      },
      {
        id: "equations-inequalities-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{3x + 2y = 19}} and {{x + 2y = 9}}.",
        options: [
          "{{x = 4, y = 2.5}}",
          "{{x = 5, y = 2}}",
          "{{x = 2, y = 5}}",
          "{{x = 7, y = -1}}",
        ],
        answerIndex: 1,
        hints: [
          "Both equations contain {{+2y}} (Same Signs → Subtract!).",
          "Subtract the second equation from the first: {{2x = 10}}.",
        ],
        explanation:
          "Subtracting eliminates {{2y}}: {{2x = 10 => x = 5}}. Substituting into {{x + 2y = 9}} gives {{5 + 2y = 9 => y = 2}}. Adding instead of subtracting fails to eliminate {{y}}.",
      },
      {
        id: "equations-inequalities-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{2x + 3y = 17}} and {{5x - 3y = 11}}.",
        options: [
          "{{x = 3, y = 4}}",
          "{{x = 2, y = 4}}",
          "{{x = 4, y = 3}}",
          "{{x = 5, y = 2}}",
        ],
        answerIndex: 2,
        hints: [
          "Look at {{+3y}} and {{-3y}}: Different Signs → ADD the two equations!",
          "Adding gives {{7x = 28}}.",
        ],
        explanation:
          "Adding gives {{7x = 28 => x = 4}}. Substituting into {{2(4) + 3y = 17}} gives {{3y = 9 => y = 3}}. Check: {{5(4) - 3(3) = 20 - 9 = 11}}.",
      },
      {
        id: "equations-inequalities-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question:
          "At a museum, {{3}} adult tickets and {{2}} child tickets cost {{£44}}. {{1}} adult ticket and {{2}} child tickets cost {{£20}}. What is the cost of **one adult ticket**?",
        options: ["{{£4}}", "{{£8}}", "{{£16}}", "{{£12}}"],
        answerIndex: 3,
        hints: [
          "Write two equations: {{3A + 2C = 44}} and {{A + 2C = 20}}.",
          "Subtract the second equation from the first to eliminate {{2C}}.",
        ],
        explanation:
          "Subtracting {{A + 2C = 20}} from {{3A + 2C = 44}} gives {{2A = 24}}, so one adult ticket costs {{£12}} (and one child ticket costs {{£4}}).",
      },
      {
        id: "equations-inequalities-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "Find the coordinates of the intersection point of the lines {{y = 3x - 5}} and {{y = x + 3}}.",
        options: ["{{(7, 4)}}", "{{(4, 7)}}", "{{(2, 5)}}", "{{(1, 4)}}"],
        answerIndex: 1,
        hints: [
          "Equate the two {{y}}-expressions: {{3x - 5 = x + 3}}.",
          "Solve for {{x}}, then substitute back to get {{y}} (remember {{(x, y)}} order!).",
        ],
        explanation:
          "{{3x - 5 = x + 3 => 2x = 8 => x = 4}}, and {{y = 4 + 3 = 7}}, so the intersection is {{(4, 7)}}. Reversing coordinates gives the distractor {{(7, 4)}}.",
      },
      {
        id: "equations-inequalities-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The graph of {{y = x^2 - 2x - 3}} is drawn on a grid. Which straight line should you draw on the same grid to read off the solutions of {{x^2 - 2x - 3 = 5}}?",
        options: ["{{y = 5}}", "{{x = 5}}", "{{y = -5}}", "{{y = 2}}"],
        answerIndex: 0,
        hints: [
          "The curve already plots {{y = x^2 - 2x - 3}}.",
          "Compare {{y = x^2 - 2x - 3}} with {{x^2 - 2x - 3 = 5}}: what value must {{y}} equal?",
        ],
        explanation:
          "Where the parabola {{y = x^2 - 2x - 3}} meets the horizontal line {{y = 5}}, we have {{x^2 - 2x - 3 = 5}}. Drawing the vertical line {{x = 5}} only substitutes {{x = 5}} rather than solving for {{x}}.",
      },
      {
        id: "equations-inequalities-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The lines {{2x + y = 10}} and {{y = 2x - 2}} cross at point {{P}}. What are the coordinates of {{P}}?",
        options: ["{{(2, 6)}}", "{{(4, 2)}}", "{{(3, 4)}}", "{{(4, 3)}}"],
        answerIndex: 2,
        hints: [
          "Substitute {{y = 2x - 2}} directly into {{2x + y = 10}}.",
          "Solve {{2x + (2x - 2) = 10}} for {{x}}, then find {{y}}.",
        ],
        explanation:
          "Substituting gives {{4x - 2 = 10 => 4x = 12 => x = 3}}, then {{y = 2(3) - 2 = 4}}, giving {{P(3, 4)}}. Check: {{2(3) + 4 = 10}}.",
      },
      {
        id: "equations-inequalities-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "Solve the inequality {{15 - 3x < 6}}.",
        options: ["{{x < 3}}", "{{x > 3}}", "{{x > -3}}", "{{x < -3}}"],
        answerIndex: 1,
        hints: [
          "Subtract {{15}} from both sides to get {{-3x < -9}}.",
          "Divide by {{-3}} and remember to FLIP the inequality sign!",
        ],
        explanation:
          "Subtracting {{15}} gives {{-3x < -9}}. Dividing by {{-3}} reverses {{<}} to {{>}}, giving {{x > 3}}. Forgetting to flip gives {{x < 3}}, which fails at {{x = 0}} ({{15 < 6}} is false).",
      },
      {
        id: "equations-inequalities-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "How many **integer** values of {{n}} satisfy {{-4 < n <= 2}}?",
        options: ["{{5}}", "{{7}}", "{{6}}", "{{4}}"],
        answerIndex: 2,
        hints: [
          "List every integer carefully — is {{-4}} included? Is {{2}} included?",
          "Count the list: {{-3, -2, -1, 0, 1, 2}} (don't forget {{0}}!).",
        ],
        explanation:
          "Since {{-4}} is excluded ({{<}}) and {{2}} is included ({{<=}}), the integers are {{-3, -2, -1, 0, 1, 2}} — a total of {{6}} integers. Forgetting {{0}} gives {{5}}, and wrongly including {{-4}} gives {{7}}.",
      },
      {
        id: "equations-inequalities-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "Solve the double inequality {{-3 <= 2x + 1 < 7}}.",
        options: [
          "{{-2 <= x < 3}}",
          "{{-1 <= x < 4}}",
          "{{-2 < x <= 3}}",
          "{{-4 <= x < 6}}",
        ],
        answerIndex: 0,
        hints: [
          "Subtract {{1}} from ALL THREE parts first: {{-4 <= 2x < 6}}.",
          "Divide ALL THREE parts by {{2}} (positive, so signs stay the same).",
        ],
        explanation:
          "Subtracting {{1}} gives {{-4 <= 2x < 6}}, and dividing by {{2}} gives {{-2 <= x < 3}}. Adding {{1}} instead of subtracting gives the wrong range {{-1 <= x < 4}}.",
      },
      {
        id: "equations-inequalities-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(3x - 1)/5 = (x + 5)/3}}.",
        options: ["{{x = 2}}", "{{x = 11/2}}", "{{x = 5}}", "{{x = 7}}"],
        answerIndex: 3,
        hints: [
          "Multiply both sides by the LCM of {{5}} and {{3}} ({{15}}) to clear both denominators.",
          "Expand {{3(3x - 1) = 5(x + 5)}} and collect {{x}}-terms on the left.",
        ],
        explanation:
          "Multiplying both sides by {{15}} gives {{3(3x - 1) = 5(x + 5)}}, which expands to {{9x - 3 = 5x + 25}}. Subtracting {{5x}} and adding {{3}} gives {{4x = 28}}, so {{x = 7}}. Check: {{(21 - 1)/5 = 4}} and {{(7 + 5)/3 = 4}}. Forgetting to multiply the {{+5}} by {{5}} produces the trap {{9x - 3 = 5x + 5 => x = 2}}, while subtracting {{3}} from {{25}} gives {{x = 11/2}}.",
      },
      {
        id: "equations-inequalities-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{2(x + 4)^2 = 50}}.",
        options: [
          "{{x = 1}} or {{x = -1}}",
          "{{x = 1}} or {{x = -9}}",
          "{{x = -1}} or {{x = 9}}",
          "{{x = 21}} or {{x = -29}}",
        ],
        answerIndex: 1,
        hints: [
          "Isolate the squared bracket FIRST by dividing both sides by {{2}}: {{(x + 4)^2 = 25}}.",
          "Take {{+-sqrt(25)}} to write {{x + 4 = 5}} or {{x + 4 = -5}}, then subtract {{4}} from both.",
        ],
        explanation:
          "Dividing by {{2}} gives {{(x + 4)^2 = 25}}, so {{x + 4 = 5}} (giving {{x = 1}}) or {{x + 4 = -5}} (giving {{x = -9}}). Check: {{2(-9 + 4)^2 = 2(-5)^2 = 50}}. Writing {{x = 1}} or {{x = -1}} wrongly assumes the two roots are symmetric around {{0}}, while {{x = 21}} or {{x = -29}} forgets to take the square root of {{25}}.",
      },
      {
        id: "equations-inequalities-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{4x + 3y = 23}} and {{2x - y = 9}}.",
        options: [
          "{{x = 5, y = 1}}",
          "{{x = 5, y = -1}}",
          "{{x = 2, y = 5}}",
          "{{x = 1, y = 5}}",
        ],
        answerIndex: 0,
        hints: [
          "Multiply the second equation by {{3}} so the {{y}}-terms match at {{+3y}} and {{-3y}}: {{6x - 3y = 27}}.",
          "Different signs on {{+3y}} and {{-3y}} → ADD the two equations to find {{x}}, then substitute back to find {{y}}.",
        ],
        explanation:
          "Multiplying {{2x - y = 9}} by {{3}} gives {{6x - 3y = 27}}. Adding this to {{4x + 3y = 23}} gives {{10x = 50 => x = 5}}, and substituting into {{2(5) - y = 9}} gives {{y = 1}}. Check: {{4(5) + 3(1) = 23}}. Scaling to {{4x - 2y = 18}} and mishandling {{3y - (-2y)}} as {{3y - 2y = y}} leads to the trap {{x = 2, y = 5}}.",
      },
      {
        id: "equations-inequalities-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The graphs of {{y = x^2 - 3x}} and {{y = x + 5}} intersect at {{(-1, 4)}} and {{(5, 10)}}. What are the solutions of the equation {{x^2 - 3x = x + 5}}?",
        options: [
          "{{x = 4}} and {{x = 10}}",
          "{{x = -1}} and {{x = 4}}",
          "{{x = 1}} and {{x = -5}}",
          "{{x = -1}} and {{x = 5}}",
        ],
        answerIndex: 3,
        hints: [
          "The solutions of {{f(x) = g(x)}} are the {{x}}-coordinates where {{y = f(x)}} and {{y = g(x)}} intersect.",
          "Read off the FIRST coordinate ({{x}}) of each intersection point — NOT the {{y}}-coordinate!",
        ],
        explanation:
          "At each intersection point, both {{y}}-expressions are equal, so the solutions of {{x^2 - 3x = x + 5}} are the {{x}}-coordinates of {{(-1, 4)}} and {{(5, 10)}}: {{x = -1}} and {{x = 5}}. Writing {{x = 4}} and {{x = 10}} mistakenly reads the {{y}}-coordinates instead of the {{x}}-coordinates.",
      },
      {
        id: "equations-inequalities-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "Solve the inequality {{2(x + 5) <= 5x - 8}}.",
        options: [
          "{{x <= 6}}",
          "{{x >= 13/3}}",
          "{{x >= 6}}",
          "{{x <= 13/3}}",
        ],
        answerIndex: 2,
        hints: [
          "Expand the bracket first: {{2x + 10 <= 5x - 8}}.",
          "Collect {{x}} on the right-hand side by subtracting {{2x}} so the coefficient stays positive (or divide {{-3x <= -18}} by {{-3}} and FLIP the sign!).",
        ],
        explanation:
          "Expanding gives {{2x + 10 <= 5x - 8}}. Subtracting {{2x}} and adding {{8}} gives {{18 <= 3x}}, so {{6 <= x}}, i.e. {{x >= 6}}. Collecting {{x}} on the left gives {{-3x <= -18}}, where forgetting to flip when dividing by {{-3}} yields the trap {{x <= 6}}; forgetting to multiply {{5}} by {{2}} gives {{x >= 13/3}}.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: MASTERY & STRETCH
  // ===========================================================================
  {
    id: "equations-inequalities-m3",
    title: "MCQ Paper 3 — Mastery, Multi-Fraction Equations & Stretch Inequalities",
    questions: [
      {
        id: "equations-inequalities-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(x + 1)/2 + (x - 2)/3 = 4}}.",
        options: ["{{x = 3}}", "{{x = 5}}", "{{x = 7}}", "{{x = 23/5}}"],
        answerIndex: 1,
        hints: [
          "Multiply EVERY term on both sides by the LCM of {{2}} and {{3}}, which is {{6}}.",
          "You get {{3(x + 1) + 2(x - 2) = 24}} — now expand and solve.",
        ],
        explanation:
          "Multiplying by {{6}} gives {{3(x + 1) + 2(x - 2) = 24 => 3x + 3 + 2x - 4 = 24 => 5x - 1 = 24 => x = 5}}. Check: {{6/2 + 3/3 = 3 + 1 = 4}}.",
      },
      {
        id: "equations-inequalities-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(2x + 1)/3 - (x - 2)/2 = 3}}.",
        options: ["{{x = 22}}", "{{x = 14}}", "{{x = 10}}", "{{x = 2}}"],
        answerIndex: 2,
        hints: [
          "Multiply every term by {{6}} and keep brackets around both numerators: {{2(2x + 1) - 3(x - 2) = 18}}.",
          "Watch the double negative when expanding {{-3(x - 2)}}: it equals {{-3x + 6}}!",
        ],
        explanation:
          "Multiplying by {{6}} gives {{2(2x + 1) - 3(x - 2) = 18 => 4x + 2 - 3x + 6 = 18 => x + 8 = 18 => x = 10}}. Forgetting to flip {{-3(-2)}} to {{+6}} produces {{x - 4 = 18 => x = 22}}.",
      },
      {
        id: "equations-inequalities-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "linear-equations-brackets-fractions",
        question:
          "For which value of {{k}} does the linear equation {{3(2x - 1) = kx + 5}} have **no solution**?",
        options: ["{{k = 2}}", "{{k = 3}}", "{{k = -6}}", "{{k = 6}}"],
        answerIndex: 3,
        hints: [
          "Expand the left-hand side: {{6x - 3 = kx + 5}}.",
          "Collect {{x}}-terms: {{(6 - k)x = 8}}. For what {{k}} does this become {{0 = 8}} (impossible)?",
        ],
        explanation:
          "Expanding gives {{6x - 3 = kx + 5}}, so {{(6 - k)x = 8}}. When {{k = 6}}, the equation reduces to {{0 = 8}}, which is impossible — so there is no solution.",
      },
      {
        id: "equations-inequalities-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find both solutions of {{3(x + 2)^2 - 5 = 43}}.",
        options: [
          "{{x = 2}} or {{x = -6}}",
          "{{x = 6}} or {{x = -2}}",
          "{{x = 4}} or {{x = -4}}",
          "{{x = 2}} or {{x = -2}}",
        ],
        answerIndex: 0,
        hints: [
          "Add {{5}} and divide by {{3}} to isolate the squared bracket: {{(x + 2)^2 = 16}}.",
          "Take {{+-sqrt(16)}}: {{x + 2 = 4}} or {{x + 2 = -4}}.",
        ],
        explanation:
          "Adding {{5}} gives {{3(x + 2)^2 = 48}}, dividing by {{3}} gives {{(x + 2)^2 = 16}}, so {{x + 2 = +-4}}, yielding {{x = 2}} or {{x = -6}}.",
      },
      {
        id: "equations-inequalities-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simple-quadratics",
        question: "Find both solutions of {{x^2 - 5x = 14}}.",
        options: [
          "{{x = -7}} or {{x = 2}}",
          "{{x = 7}} or {{x = 2}}",
          "{{x = 0}} or {{x = 5}}",
          "{{x = 7}} or {{x = -2}}",
        ],
        answerIndex: 3,
        hints: [
          "Move {{14}} to the left so the right-hand side is {{0}}: {{x^2 - 5x - 14 = 0}}.",
          "Factorise into {{(x - 7)(x + 2) = 0}}.",
        ],
        explanation:
          "Rearranging gives {{x^2 - 5x - 14 = 0}}, which factorises to {{(x - 7)(x + 2) = 0}}, so {{x = 7}} or {{x = -2}}. Check {{-2}}: {{(-2)^2 - 5(-2) = 4 + 10 = 14}}.",
      },
      {
        id: "equations-inequalities-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simple-quadratics",
        question: "Solve the quadratic equation {{(x - 2)(x + 1) = 10}}.",
        options: [
          "{{x = 12}} or {{x = 9}}",
          "{{x = 4}} or {{x = -3}}",
          "{{x = -4}} or {{x = 3}}",
          "{{x = 2}} or {{x = -1}}",
        ],
        answerIndex: 1,
        hints: [
          "The RHS is {{10}}, NOT {{0}} — you MUST expand first and subtract {{10}}!",
          "Expand {{(x - 2)(x + 1) = x^2 - x - 2}}, subtract {{10}} to get {{x^2 - x - 12 = 0}}, then factorise.",
        ],
        explanation:
          "Expanding gives {{x^2 - x - 2 = 10 => x^2 - x - 12 = 0 => (x - 4)(x + 3) = 0}}, so {{x = 4}} or {{x = -3}}. Setting each bracket equal to {{10}} wrongly gives {{x = 12}} or {{x = 9}}.",
      },
      {
        id: "equations-inequalities-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{3x + 2y = 16}} and {{2x - 3y = 2}}.",
        options: [
          "{{x = 2, y = 4}}",
          "{{x = 4, y = -2}}",
          "{{x = 4, y = 2}}",
          "{{x = 6, y = -1}}",
        ],
        answerIndex: 2,
        hints: [
          "Eliminate {{y}} by multiplying the first equation by {{3}} and the second by {{2}}.",
          "Since {{+6y}} and {{-6y}} have different signs, ADD {{9x + 6y = 48}} and {{4x - 6y = 4}}.",
        ],
        explanation:
          "Scaling gives {{9x + 6y = 48}} and {{4x - 6y = 4}}. Adding gives {{13x = 52 => x = 4}}, and {{3(4) + 2y = 16 => y = 2}}. Check: {{2(4) - 3(2) = 2}}.",
      },
      {
        id: "equations-inequalities-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{4x - 3y = 17}} and {{3x - 2y = 12}}.",
        options: [
          "{{x = 2, y = -3}}",
          "{{x = 2, y = 3}}",
          "{{x = -2, y = -3}}",
          "{{x = 5, y = 1}}",
        ],
        answerIndex: 0,
        hints: [
          "Scale to match {{y}}-coefficients at {{-6y}}: multiply (1) by {{2}} and (2) by {{3}}.",
          "Same signs ({{-6y}} and {{-6y}}) → subtract {{8x - 6y = 34}} from {{9x - 6y = 36}}.",
        ],
        explanation:
          "{{9x - 6y = 36}} minus {{8x - 6y = 34}} gives {{x = 2}}. Substituting into {{3(2) - 2y = 12}} gives {{-2y = 6 => y = -3}}. Check: {{4(2) - 3(-3) = 8 + 9 = 17}}.",
      },
      {
        id: "equations-inequalities-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simultaneous-equations",
        question:
          "The sum of two numbers is {{23}} and their difference is {{9}}. What is the **product** of the two numbers?",
        options: ["{{126}}", "{{112}}", "{{105}}", "{{120}}"],
        answerIndex: 1,
        hints: [
          "Write {{x + y = 23}} and {{x - y = 9}}, then add them to find {{x}}.",
          "Once you have {{x = 16}} and {{y = 7}}, multiply them together.",
        ],
        explanation:
          "Adding {{x + y = 23}} and {{x - y = 9}} gives {{2x = 32 => x = 16}}, and {{y = 23 - 16 = 7}}. Their product is {{16 * 7 = 112}}.",
      },
      {
        id: "equations-inequalities-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "For what value of {{m}} are the lines {{y = mx + 4}} and {{6x - 2y = 5}} parallel?",
        options: ["{{m = 6}}", "{{m = -3}}", "{{m = 1/3}}", "{{m = 3}}"],
        answerIndex: 3,
        hints: [
          "Rearrange {{6x - 2y = 5}} into {{y = mx + c}} form first.",
          "{{2y = 6x - 5 => y = 3x - 2.5}} — read off the gradient!",
        ],
        explanation:
          "Rearranging {{6x - 2y = 5}} gives {{2y = 6x - 5}}, so {{y = 3x - 2.5}}, which has gradient {{3}}. Parallel lines have equal gradients, so {{m = 3}}.",
      },
      {
        id: "equations-inequalities-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equations-and-graphs",
        question:
          "The graph of {{y = x^2 - 4x + 1}} is drawn on a grid. Which horizontal line should you draw to find the solutions of {{x^2 - 4x - 4 = 0}}?",
        options: ["{{y = -4}}", "{{y = 4}}", "{{y = 5}}", "{{y = -5}}"],
        answerIndex: 2,
        hints: [
          "Rearrange {{x^2 - 4x - 4 = 0}} so the left-hand side matches {{x^2 - 4x + 1}}.",
          "Add {{5}} to both sides: {{x^2 - 4x + 1 = 5}}!",
        ],
        explanation:
          "Adding {{5}} to both sides of {{x^2 - 4x - 4 = 0}} produces {{x^2 - 4x + 1 = 5}}, which matches {{y = 5}} on the drawn curve {{y = x^2 - 4x + 1}}. Drawing {{y = -4}} solves {{x^2 - 4x + 1 = -4}} instead.",
      },
      {
        id: "equations-inequalities-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equations-and-graphs",
        question:
          "The straight lines {{y = 2x + c}} and {{y = -x + 7}} intersect at {{(2, 5)}}. What is the value of {{c}}?",
        options: ["{{c = 1}}", "{{c = 3}}", "{{c = 5}}", "{{c = -1}}"],
        answerIndex: 0,
        hints: [
          "Since {{(2, 5)}} lies on {{y = 2x + c}}, substitute {{x = 2}} and {{y = 5}} directly.",
          "Solve {{5 = 2(2) + c}} for {{c}}.",
        ],
        explanation:
          "Substituting {{(2, 5)}} into {{y = 2x + c}} gives {{5 = 4 + c}}, so {{c = 1}}. Check: at {{x = 2}}, both {{2(2) + 1 = 5}} and {{-2 + 7 = 5}}.",
      },
      {
        id: "equations-inequalities-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "Solve the inequality {{4 - 5x <= 2x + 25}}.",
        options: ["{{x <= -3}}", "{{x >= 3}}", "{{x <= 3}}", "{{x >= -3}}"],
        answerIndex: 3,
        hints: [
          "Add {{5x}} to both sides so the {{x}}-coefficient stays positive: {{4 <= 7x + 25}}.",
          "Subtract {{25}} and divide by {{7}}: {{-21 <= 7x}}.",
        ],
        explanation:
          "Adding {{5x}} gives {{4 <= 7x + 25}}, subtracting {{25}} gives {{-21 <= 7x}}, and dividing by {{7}} gives {{-3 <= x}}, i.e. {{x >= -3}}. Alternatively {{-7x <= 21}} divides by {{-7}} and flips to {{x >= -3}}.",
      },
      {
        id: "equations-inequalities-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequalities",
        question:
          "What is the **largest integer** {{x}} that satisfies {{3(2 - x) > 14}}?",
        options: ["{{-2}}", "{{-3}}", "{{-4}}", "{{-1}}"],
        answerIndex: 1,
        hints: [
          "Expand first: {{6 - 3x > 14}}, then subtract {{6}}: {{-3x > 8}}.",
          "Divide by {{-3}} AND flip the sign: {{x < -8/3}} ({{-2.66...}}).",
          "Which is the largest whole number strictly LESS than {{-2.66...}}?",
        ],
        explanation:
          "{{6 - 3x > 14 => -3x > 8 => x < -8/3 = -2 2/3}}. The largest integer strictly less than {{-2 2/3}} is {{-3}}. Check: at {{x = -3}}, {{3(5) = 15 > 14}} ✓, while at {{x = -2}}, {{3(4) = 12}} is NOT greater than {{14}}.",
      },
      {
        id: "equations-inequalities-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequalities",
        question: "Solve the double inequality {{-5 < 1 - 2x <= 7}}.",
        options: [
          "{{-3 < x <= 3}}",
          "{{3 < x <= -3}}",
          "{{-3 <= x < 3}}",
          "{{-4 <= x < 2}}",
        ],
        answerIndex: 2,
        hints: [
          "Subtract {{1}} from all three parts first: {{-6 < -2x <= 6}}.",
          "Divide all three parts by {{-2}} AND flip BOTH inequality symbols: {{3 > x >= -3}}.",
          "Rewrite in ascending order from left to right: {{-3 <= x < 3}}.",
        ],
        explanation:
          "Subtracting {{1}} gives {{-6 < -2x <= 6}}. Dividing by {{-2}} reverses both signs to {{3 > x >= -3}}, which in standard ascending order is {{-3 <= x < 3}}. Notice {{-3}} stays inclusive ({{<=}}) while {{3}} stays strict ({{<}}).",
      },
      {
        id: "equations-inequalities-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(3x - 1)/4 - (x - 5)/2 = 2}}.",
        options: ["{{x = -1}}", "{{x = 19}}", "{{x = -7}}", "{{x = 1}}"],
        answerIndex: 0,
        hints: [
          "Multiply EVERY term on both sides by the LCM of {{4}} and {{2}} ({{4}}), keeping brackets around both numerators.",
          "Watch the minus sign in {{(3x - 1) - 2(x - 5) = 8}}: remember {{(-2)(-5) = +10}}!",
        ],
        explanation:
          "Multiplying every term by {{4}} gives {{(3x - 1) - 2(x - 5) = 8 => 3x - 1 - 2x + 10 = 8 => x + 9 = 8 => x = -1}}. Check: {{(-3 - 1)/4 - (-1 - 5)/2 = -1 - (-3) = 2}}. Expanding {{-2(x - 5)}} as {{-2x - 10}} causes the sign trap {{x - 11 = 8 => x = 19}}, while forgetting to multiply the right-hand side {{2}} by {{4}} gives {{x = -7}}.",
      },
      {
        id: "equations-inequalities-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{2x^2 - 5x = x^2 + 6}}.",
        options: [
          "{{x = -6}} or {{x = 1}}",
          "{{x = 2}} or {{x = 3}}",
          "{{x = -2}} or {{x = -3}}",
          "{{x = 6}} or {{x = -1}}",
        ],
        answerIndex: 3,
        hints: [
          "Collect ALL terms on the left so the right-hand side is {{0}}: subtract {{x^2}} and subtract {{6}}.",
          "Factorise {{x^2 - 5x - 6 = 0}} into {{(x - 6)(x + 1) = 0}}, then set each bracket to {{0}}.",
        ],
        explanation:
          "Rearranging to {{= 0}} gives {{x^2 - 5x - 6 = 0}}, which factorises to {{(x - 6)(x + 1) = 0}}, giving {{x = 6}} or {{x = -1}}. Check {{-1}}: {{2(-1)^2 - 5(-1) = 7}} and {{(-1)^2 + 6 = 7}}. Moving {{+6}} across without changing its sign produces {{x^2 - 5x + 6 = 0}} (giving the trap {{x = 2}} or {{x = 3}}), while misreading the bracket signs gives {{x = -6}} or {{x = 1}}.",
      },
      {
        id: "equations-inequalities-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simultaneous-equations",
        question:
          "A rectangle has perimeter {{40}} cm. Its length {{L}} is {{5}} cm longer than twice its width {{W}}. What is the **area** of the rectangle?",
        options: [
          "{{50}} {{cm^2}}",
          "{{75}} {{cm^2}}",
          "{{96}} {{cm^2}}",
          "{{150}} {{cm^2}}",
        ],
        answerIndex: 1,
        hints: [
          "Write two simultaneous equations: {{2L + 2W = 40}} (so {{L + W = 20}}) and {{L = 2W + 5}}.",
          "Substitute {{L = 2W + 5}} into {{L + W = 20}} to find {{W}} and {{L}}, then multiply {{L * W}}.",
        ],
        explanation:
          "Halving the perimeter gives {{L + W = 20}}. Substituting {{L = 2W + 5}} gives {{3W + 5 = 20 => 3W = 15 => W = 5}} cm, so {{L = 2(5) + 5 = 15}} cm. Check perimeter: {{2(15 + 5) = 40}} cm. The area is {{15 * 5 = 75}} {{cm^2}}. Finding {{W = 5}} but then dropping the {{+5}} so that {{L = 2W = 10}} gives {{50}} {{cm^2}}, while doubling the final area gives {{150}} {{cm^2}}.",
      },
      {
        id: "equations-inequalities-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equations-and-graphs",
        question:
          "The curve {{y = x^2 - 2x - 1}} is drawn on a grid. Which straight line should you draw on the same grid to solve {{x^2 - 5x - 3 = 0}}?",
        options: [
          "{{y = 3x + 2}}",
          "{{y = -3x - 2}}",
          "{{y = 3x - 2}}",
          "{{y = -5x - 3}}",
        ],
        answerIndex: 0,
        hints: [
          "Rearrange {{x^2 - 5x - 3 = 0}} so the left-hand side becomes {{x^2 - 2x - 1}}.",
          "What must you add to {{-5x - 3}} to turn it into {{-2x - 1}}? Add that same expression to BOTH sides!",
        ],
        explanation:
          "Adding {{3x + 2}} to both sides of {{x^2 - 5x - 3 = 0}} gives {{x^2 - 2x - 1 = 3x + 2}}, so drawing {{y = 3x + 2}} intersects the curve {{y = x^2 - 2x - 1}} at the solutions of {{x^2 - 5x - 3 = 0}}. Subtracting in the wrong direction gives the sign-reversed trap {{y = -3x - 2}}, while {{y = -5x - 3}} simply copies the linear terms without matching the drawn curve.",
      },
      {
        id: "equations-inequalities-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequalities",
        question:
          "What is the **sum** of all integer values of {{x}} that satisfy {{-5 < 3 - 2x <= 7}}?",
        options: ["{{9}}", "{{7}}", "{{3}}", "{{5}}"],
        answerIndex: 2,
        hints: [
          "Subtract {{3}} from all three parts first: {{-8 < -2x <= 4}}.",
          "Divide all three parts by {{-2}} AND flip BOTH inequality symbols, keeping track of which endpoint is strict and which is inclusive!",
          "Write the inequality in ascending order, list every integer carefully, and add them.",
        ],
        explanation:
          "Subtracting {{3}} gives {{-8 < -2x <= 4}}. Dividing by {{-2}} flips both symbols to {{4 > x >= -2}}, i.e. {{-2 <= x < 4}}. The integer solutions are {{-2, -1, 0, 1, 2, 3}}, whose sum is {{-2 - 1 + 0 + 1 + 2 + 3 = 3}}. Flipping the numbers without keeping {{-2}} inclusive and {{4}} strict wrongly gives {{-2 < x <= 4}} (sum {{9}}), while including both endpoints gives {{7}}.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: MULTI-STEP EQUATIONS, QUADRATICS & GRAPH INTERPRETATION
  // ===========================================================================
  {
    id: "equations-inequalities-m4",
    title: "MCQ Paper 4 — Multi-Step Equations, Quadratics & Graph Interpretation",
    questions: [
      {
        id: "equations-inequalities-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{6(x + 2) = 42}}.",
        options: ["{{x = 9}}", "{{x = 20/3}}", "{{x = 5}}", "{{x = 6}}"],
        answerIndex: 2,
        hints: [
          "Divide both sides by {{6}} first, or expand {{6(x + 2) = 6x + 12}}.",
          "Solve {{x + 2 = 7}} by subtracting {{2}} from both sides.",
        ],
        explanation:
          "Dividing by {{6}} gives {{x + 2 = 7}}, so {{x = 5}}. Check: {{6(5 + 2) = 6 * 7 = 42}}. Adding {{2}} instead of subtracting gives the trap {{x = 9}}, while forgetting to multiply {{2}} by {{6}} gives {{6x + 2 = 42 => x = 20/3}}.",
      },
      {
        id: "equations-inequalities-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{3(2x - 5) + 4 = 2x + 17}}.",
        options: ["{{x = 7}}", "{{x = 9/2}}", "{{x = 3/2}}", "{{x = 7/2}}"],
        answerIndex: 0,
        hints: [
          "Expand the bracket first and simplify the left-hand side: {{6x - 15 + 4 = 6x - 11}}.",
          "Collect {{x}}-terms on the left by subtracting {{2x}}, then add {{11}} to both sides.",
        ],
        explanation:
          "Expanding gives {{6x - 15 + 4 = 2x + 17 => 6x - 11 = 2x + 17}}. Subtracting {{2x}} and adding {{11}} gives {{4x = 28}}, so {{x = 7}}. Check: {{3(14 - 5) + 4 = 31}} and {{2(7) + 17 = 31}}. Forgetting to multiply {{-5}} by {{3}} gives {{6x - 1 = 2x + 17 => x = 9/2}}, while subtracting {{11}} from {{17}} yields {{x = 3/2}}.",
      },
      {
        id: "equations-inequalities-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{9 - 4(x - 2) = 1}}.",
        options: ["{{x = 0}}", "{{x = -4}}", "{{x = 11/5}}", "{{x = 4}}"],
        answerIndex: 3,
        hints: [
          "Expand {{-4(x - 2)}} carefully BEFORE combining with {{9}} — remember negative × negative = positive!",
          "Simplify {{9 - 4x + 8 = 1}} to {{17 - 4x = 1}}, then solve for {{x}}.",
        ],
        explanation:
          "Expanding gives {{9 - 4x + 8 = 1 => 17 - 4x = 1 => 16 = 4x => x = 4}}. Check: {{9 - 4(4 - 2) = 9 - 8 = 1}}. Expanding {{-4(x - 2)}} as {{-4x - 8}} produces the common sign trap {{1 - 4x = 1 => x = 0}}, while wrongly subtracting {{9 - 4}} before multiplying gives {{5(x - 2) = 1 => x = 11/5}}.",
      },
      {
        id: "equations-inequalities-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(2x - 7)/3 - 1 = 4}}.",
        options: ["{{x = 10}}", "{{x = 11}}", "{{x = 8}}", "{{x = 4}}"],
        answerIndex: 1,
        hints: [
          "Add {{1}} to both sides FIRST to isolate the fraction: {{(2x - 7)/3 = 5}}.",
          "Multiply both sides by {{3}}, then solve {{2x - 7 = 15}}.",
        ],
        explanation:
          "Adding {{1}} gives {{(2x - 7)/3 = 5}}, multiplying by {{3}} gives {{2x - 7 = 15}}, so {{2x = 22}} and {{x = 11}}. Check: {{(22 - 7)/3 - 1 = 15/3 - 1 = 4}}. Multiplying by {{3}} without multiplying the {{-1}} produces the classic trap {{2x - 7 - 1 = 12 => x = 10}}.",
      },
      {
        id: "equations-inequalities-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{4x^2 = 100}}.",
        options: [
          "{{x = 25}} or {{x = -25}}",
          "{{x = 5}} or {{x = -5}}",
          "{{x = 10}} or {{x = -10}}",
          "{{x = 5}} only",
        ],
        answerIndex: 1,
        hints: [
          "Divide both sides by {{4}} BEFORE taking the square root.",
          "Once you have {{x^2 = 25}}, take {{+-sqrt(25)}} to capture both roots.",
        ],
        explanation:
          "Dividing by {{4}} gives {{x^2 = 25}}, and taking both square roots yields {{x = 5}} or {{x = -5}}. Taking {{sqrt(100) = 10}} without dividing by {{4}} gives {{x = 10}} or {{x = -10}}, while stopping before the square root gives {{x = 25}} or {{x = -25}}.",
      },
      {
        id: "equations-inequalities-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find ALL solutions of {{(2x - 3)(x + 4) = 0}}.",
        options: [
          "{{x = -3/2}} or {{x = 4}}",
          "{{x = 3}} or {{x = -4}}",
          "{{x = 2/3}} or {{x = -4}}",
          "{{x = 3/2}} or {{x = -4}}",
        ],
        answerIndex: 3,
        hints: [
          "Use the Zero-Product Property: set EACH bracket equal to {{0}}.",
          "Solve {{2x - 3 = 0}} carefully (don't forget to divide by {{2}}!) and {{x + 4 = 0}}.",
        ],
        explanation:
          "Setting each factor to {{0}} gives {{2x - 3 = 0 => 2x = 3 => x = 3/2}} and {{x + 4 = 0 => x = -4}}. Forgetting to divide by {{2}} gives the distractor {{x = 3}} or {{x = -4}}, while reading the signs straight from the brackets gives {{x = -3/2}} or {{x = 4}}.",
      },
      {
        id: "equations-inequalities-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{(x + 5)^2 - 9 = 40}}.",
        options: [
          "{{x = 2}} or {{x = -12}}",
          "{{x = 2}} or {{x = -2}}",
          "{{x = -2}} or {{x = 12}}",
          "{{x = 44}} or {{x = -54}}",
        ],
        answerIndex: 0,
        hints: [
          "Add {{9}} to both sides FIRST to isolate the squared bracket: {{(x + 5)^2 = 49}}.",
          "Take {{+-sqrt(49)}}: {{x + 5 = 7}} or {{x + 5 = -7}}, then subtract {{5}} from both.",
        ],
        explanation:
          "Adding {{9}} gives {{(x + 5)^2 = 49}}, so {{x + 5 = 7 => x = 2}} or {{x + 5 = -7 => x = -12}}. Check {{-12}}: {{(-12 + 5)^2 - 9 = 49 - 9 = 40}}. Writing {{x = 2}} or {{x = -2}} wrongly assumes symmetry about {{0}}, while forgetting the square root gives {{x = 44}} or {{x = -54}}.",
      },
      {
        id: "equations-inequalities-m4-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simple-quadratics",
        question: "Find ALL solutions of {{3x^2 = 12x}}.",
        options: [
          "{{x = 4}} only",
          "{{x = 2}} or {{x = -2}}",
          "{{x = 0}} or {{x = 4}}",
          "{{x = 0}} or {{x = -4}}",
        ],
        answerIndex: 2,
        hints: [
          "NEVER divide both sides by {{x}} — move {{12x}} to the left so the right-hand side is {{0}}.",
          "Factorise {{3x^2 - 12x = 0}} by pulling out the common factor {{3x}}.",
        ],
        explanation:
          "Rearranging gives {{3x^2 - 12x = 0}}, which factorises to {{3x(x - 4) = 0}}, giving {{x = 0}} or {{x = 4}}. Dividing both sides by {{x}} illegally assumes {{x != 0}} and silently deletes the valid root {{x = 0}}, leaving the trap {{x = 4}} only.",
      },
      {
        id: "equations-inequalities-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{3x + y = 17}} and {{2x - y = 8}}.",
        options: [
          "{{x = 2, y = 5}}",
          "{{x = 9, y = -10}}",
          "{{x = 5, y = -2}}",
          "{{x = 5, y = 2}}",
        ],
        answerIndex: 3,
        hints: [
          "Look at {{+y}} and {{-y}}: Different Signs → ADD the two equations!",
          "Adding gives {{5x = 25}}, then substitute {{x}} into {{3x + y = 17}} to find {{y}}.",
        ],
        explanation:
          "Adding the equations eliminates {{y}}: {{5x = 25 => x = 5}}. Substituting into {{3(5) + y = 17}} gives {{y = 2}}. Check: {{2(5) - 2 = 8}}. Subtracting instead of adding does not cancel {{y}} and leads to the trap {{x = 9, y = -10}}, while {{x = 2, y = 5}} reverses {{x}} and {{y}}.",
      },
      {
        id: "equations-inequalities-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{y = 2x + 3}} and {{5x - y = 12}}.",
        options: [
          "{{x = 3, y = 9}}",
          "{{x = 5, y = 13}}",
          "{{x = 13, y = 5}}",
          "{{x = 4, y = 11}}",
        ],
        answerIndex: 1,
        hints: [
          "Substitute {{(2x + 3)}} in BRACKETS for {{y}}: {{5x - (2x + 3) = 12}}.",
          "Watch the minus sign outside the bracket: {{-(2x + 3) = -2x - 3}}!",
        ],
        explanation:
          "Substituting with brackets gives {{5x - (2x + 3) = 12 => 5x - 2x - 3 = 12 => 3x = 15 => x = 5}}, and {{y = 2(5) + 3 = 13}}. Check: {{5(5) - 13 = 12}}. Omitting brackets and writing {{5x - 2x + 3 = 12}} produces the classic sign trap {{x = 3, y = 9}}.",
      },
      {
        id: "equations-inequalities-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{5x + 2y = 24}} and {{3x + 4y = 20}}.",
        options: [
          "{{x = 2, y = 7}}",
          "{{x = 2, y = 4}}",
          "{{x = 4, y = 2}}",
          "{{x = 6, y = -3}}",
        ],
        answerIndex: 2,
        hints: [
          "Double the first equation (all three terms!) so both equations have {{+4y}}: {{10x + 4y = 48}}.",
          "Same signs ({{+4y}} and {{+4y}}) → SUBTRACT {{3x + 4y = 20}} from {{10x + 4y = 48}}.",
        ],
        explanation:
          "Doubling the first equation gives {{10x + 4y = 48}}. Subtracting {{3x + 4y = 20}} gives {{7x = 28 => x = 4}}, and substituting into {{5(4) + 2y = 24}} gives {{2y = 4 => y = 2}}. Check: {{3(4) + 4(2) = 20}}. Notice {{x = 2, y = 7}} and {{x = 6, y = -3}} satisfy only the first equation, while {{x = 2, y = 4}} swaps {{x}} and {{y}}.",
      },
      {
        id: "equations-inequalities-m4-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simultaneous-equations",
        question:
          "In a stationery shop, {{5}} notebooks and {{2}} pens cost {{£23}}, while {{3}} notebooks and {{4}} pens cost {{£25}}. What is the cost of **one pen**?",
        options: ["{{£4}}", "{{£3}}", "{{£5}}", "{{£2}}"],
        answerIndex: 0,
        hints: [
          "Form two equations: {{5n + 2p = 23}} and {{3n + 4p = 25}}.",
          "Double the first equation to {{10n + 4p = 46}}, subtract the second to find {{n}}, then substitute back to get {{p}}!",
        ],
        explanation:
          "Doubling {{5n + 2p = 23}} gives {{10n + 4p = 46}}. Subtracting {{3n + 4p = 25}} gives {{7n = 21 => n = 3}} ({{£3}} per notebook). Substituting back gives {{5(3) + 2p = 23 => 2p = 8 => p = 4}}, so one pen costs {{£4}}. Stopping after finding {{n = 3}} wrongly reports the notebook price ({{£3}}) instead of the pen price.",
      },
      {
        id: "equations-inequalities-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The lines {{y = 4x - 7}} and {{y = 2x + 1}} intersect at point {{Q}}. What are the coordinates of {{Q}}?",
        options: ["{{(4, 9)}}", "{{(9, 4)}}", "{{(3, 7)}}", "{{(4, 7)}}"],
        answerIndex: 0,
        hints: [
          "At the intersection point, both {{y}}-expressions are equal: {{4x - 7 = 2x + 1}}.",
          "Solve for {{x}}, substitute into either line to find {{y}}, and write {{(x, y)}} with {{x}} FIRST.",
        ],
        explanation:
          "Setting {{4x - 7 = 2x + 1}} gives {{2x = 8 => x = 4}}, and {{y = 2(4) + 1 = 9}}, so {{Q = (4, 9)}}. Check: {{4(4) - 7 = 9}}. Writing {{(9, 4)}} reverses the {{(x, y)}} order, while subtracting {{1}} from {{7}} instead of adding gives {{2x = 6 => (3, 7)}}.",
      },
      {
        id: "equations-inequalities-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The graph of {{y = x^2 + x - 6}} crosses the {{x}}-axis at two points. What are their coordinates?",
        options: [
          "{{(3, 0)}} and {{(-2, 0)}}",
          "{{(0, -3)}} and {{(0, 2)}}",
          "{{(-3, 0)}} and {{(2, 0)}}",
          "{{(-6, 0)}} and {{(1, 0)}}",
        ],
        answerIndex: 2,
        hints: [
          "Every point on the {{x}}-axis has {{y = 0}}, so solve {{x^2 + x - 6 = 0}}.",
          "Factorise into {{(x + 3)(x - 2) = 0}}, solve each bracket, and write the coordinates as {{(x, 0)}}.",
        ],
        explanation:
          "Setting {{y = 0}} gives {{x^2 + x - 6 = (x + 3)(x - 2) = 0}}, so {{x = -3}} and {{x = 2}}, giving {{(-3, 0)}} and {{(2, 0)}}. Keeping the bracket signs unchanged gives the trap {{(3, 0)}} and {{(-2, 0)}}, while {{(0, -3)}} and {{(0, 2)}} wrongly place the points on the {{y}}-axis.",
      },
      {
        id: "equations-inequalities-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "How many solutions does the simultaneous system {{4x - 2y = 10}} and {{y = 2x - 3}} have, and why?",
        options: [
          "One solution, because the two lines have different gradients",
          "No solution, because the lines are parallel and never meet",
          "Infinitely many solutions, because both give the same line",
          "Two solutions, because each equation contains two unknowns",
        ],
        answerIndex: 1,
        hints: [
          "Rearrange {{4x - 2y = 10}} into {{y = mx + c}} form first.",
          "Compare both the gradient {{m}} AND the {{y}}-intercept {{c}} with {{y = 2x - 3}}.",
        ],
        explanation:
          "Rearranging {{4x - 2y = 10}} gives {{2y = 4x - 10 => y = 2x - 5}}. Both lines share gradient {{2}} but have different {{y}}-intercepts ({{-5}} and {{-3}}), so they are parallel and never meet — giving no solution. Confusing equal gradients with identical lines wrongly claims infinitely many solutions.",
      },
      {
        id: "equations-inequalities-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equations-and-graphs",
        question:
          "The curve {{y = x^2 - 6x + 5}} is drawn on a grid. A horizontal line {{y = k}} meets the curve at {{x = 7}}. What is the value of {{k}}, and what is the **other** {{x}}-value where {{y = k}} meets the curve?",
        options: [
          "{{k = 12}}, other solution {{x = 1}}",
          "{{k = 12}}, other solution {{x = -7}}",
          "{{k = 5}}, other solution {{x = 1}}",
          "{{k = 12}}, other solution {{x = -1}}",
        ],
        answerIndex: 3,
        hints: [
          "First substitute {{x = 7}} into {{y = x^2 - 6x + 5}} to find the height {{k}} of the horizontal line.",
          "Now solve {{x^2 - 6x + 5 = 12}} by rearranging to {{= 0}} and factorising to find BOTH {{x}}-values!",
        ],
        explanation:
          "At {{x = 7}}, {{k = 7^2 - 6(7) + 5 = 49 - 42 + 5 = 12}}. Solving {{x^2 - 6x + 5 = 12}} gives {{x^2 - 6x - 7 = 0 => (x - 7)(x + 1) = 0}}, so the other intersection is at {{x = -1}} (check: {{(-1)^2 - 6(-1) + 5 = 12}}). Misreading {{x + 1 = 0}} gives the trap {{x = 1}}, while assuming the parabola is symmetric about {{x = 0}} wrongly gives {{x = -7}}.",
      },
      {
        id: "equations-inequalities-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "inequalities",
        question: "Solve the inequality {{4x + 7 <= 23}}.",
        options: [
          "{{x >= 4}}",
          "{{x <= 4}}",
          "{{x < 4}}",
          "{{x <= 15/2}}",
        ],
        answerIndex: 1,
        hints: [
          "Subtract {{7}} from both sides to get {{4x <= 16}}.",
          "Divide both sides by positive {{4}} — does the inequality symbol flip?",
        ],
        explanation:
          "Subtracting {{7}} gives {{4x <= 16}}, and dividing by positive {{4}} keeps the sign unchanged: {{x <= 4}}. Flipping the sign to {{x >= 4}} wrongly reverses the inequality when dividing by a positive number, while adding {{7}} instead of subtracting gives {{x <= 15/2}}.",
      },
      {
        id: "equations-inequalities-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "Solve the inequality {{9 - 4x > 29}}.",
        options: [
          "{{x < -5}}",
          "{{x > -5}}",
          "{{x < 5}}",
          "{{x < -19/2}}",
        ],
        answerIndex: 0,
        hints: [
          "Subtract {{9}} from both sides to get {{-4x > 20}}.",
          "Divide by {{-4}} — a NEGATIVE number — and remember to FLIP {{>}} to {{<}}!",
        ],
        explanation:
          "Subtracting {{9}} gives {{-4x > 20}}. Dividing both sides by {{-4}} reverses {{>}} to {{<}}, giving {{x < -5}}. Check {{x = -6}}: {{9 - 4(-6) = 33 > 29}} ✓. Forgetting to flip the symbol gives {{x > -5}}, which fails at {{x = 0}} ({{9 > 29}} is false).",
      },
      {
        id: "equations-inequalities-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question:
          "Which list shows ALL integer values of {{n}} satisfying {{-5 <= 3n + 1 < 10}}?",
        options: [
          "{{-2, -1, 0, 1, 2, 3}}",
          "{{-1, 0, 1, 2}}",
          "{{-2, -1, 1, 2}}",
          "{{-2, -1, 0, 1, 2}}",
        ],
        answerIndex: 3,
        hints: [
          "Subtract {{1}} from ALL THREE parts first: {{-6 <= 3n < 9}}, then divide all three parts by {{3}}.",
          "Check both endpoints of {{-2 <= n < 3}}: {{-2}} is inclusive, {{3}} is strict, and don't forget {{0}}!",
        ],
        explanation:
          "Subtracting {{1}} gives {{-6 <= 3n < 9}}, and dividing by {{3}} gives {{-2 <= n < 3}}. Since {{-2}} IS included ({{<=}}) and {{3}} is NOT included ({{<}}), the complete integer list is {{-2, -1, 0, 1, 2}}. Including {{3}} ignores the strict {{<}}, while omitting {{0}} leaves only four integers.",
      },
      {
        id: "equations-inequalities-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequalities",
        question:
          "What is the **smallest integer** {{x}} that satisfies {{5 - 2(x - 3) < 4}}?",
        options: ["{{3}}", "{{-2}}", "{{4}}", "{{5}}"],
        answerIndex: 2,
        hints: [
          "Expand carefully watching the double negative: {{5 - 2x + 6 < 4}}, so {{11 - 2x < 4}}.",
          "Solve for {{x}} (remembering to flip when dividing by {{-2}}) to find {{x > 3.5}}.",
          "Pick the smallest whole number STRICTLY greater than {{3.5}}.",
        ],
        explanation:
          "Expanding gives {{5 - 2x + 6 < 4 => 11 - 2x < 4 => -2x < -7 => x > 3.5}}. The smallest integer strictly greater than {{3.5}} is {{4}}. Check {{x = 4}}: {{5 - 2(1) = 3 < 4}} ✓, while at {{x = 3}}, {{5 - 2(0) = 5}} is not less than {{4}}. Expanding {{-2(x - 3)}} as {{-2x - 6}} leads to the sign trap {{x > -2.5 => -2}}.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: APPLIED SIMULTANEOUS SYSTEMS & INEQUALITY REASONING
  // ===========================================================================
  {
    id: "equations-inequalities-m5",
    title: "MCQ Paper 5 — Applied Simultaneous Systems & Inequality Reasoning",
    questions: [
      {
        id: "equations-inequalities-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{7x + 4 = 3x + 28}}.",
        options: ["{{x = 8}}", "{{x = 6}}", "{{x = 12/5}}", "{{x = 4}}"],
        answerIndex: 1,
        hints: [
          "Subtract the smaller {{x}}-term ({{3x}}) from both sides so the coefficient stays positive.",
          "Then subtract {{4}} from both sides and divide by {{4}}.",
        ],
        explanation:
          "Subtracting {{3x}} gives {{4x + 4 = 28}}, subtracting {{4}} gives {{4x = 24}}, and dividing by {{4}} gives {{x = 6}}. Check: {{7(6) + 4 = 46}} and {{3(6) + 28 = 46}}. Adding {{4}} to {{28}} gives the trap {{4x = 32 => x = 8}}, while adding {{3x}} instead of subtracting gives {{10x = 24 => x = 12/5}}.",
      },
      {
        id: "equations-inequalities-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{2(3x - 4) - 5(x - 1) = 9}}.",
        options: ["{{x = 22}}", "{{x = 6}}", "{{x = 8}}", "{{x = 12}}"],
        answerIndex: 3,
        hints: [
          "Expand both brackets carefully, paying close attention to {{-5(x - 1) = -5x + 5}}.",
          "Collect like terms on the left to get {{x - 3 = 9}}, then add {{3}} to both sides.",
        ],
        explanation:
          "Expanding gives {{6x - 8 - 5x + 5 = 9 => x - 3 = 9 => x = 12}}. Check: {{2(32) - 5(11) = 64 - 55 = 9}}. Expanding {{-5(x - 1)}} wrongly as {{-5x - 5}} gives the sign trap {{x - 13 = 9 => x = 22}}, while subtracting {{3}} instead of adding gives {{x = 6}}.",
      },
      {
        id: "equations-inequalities-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(5x + 2)/4 - 3 = x}}.",
        options: ["{{x = 10}}", "{{x = 1}}", "{{x = 5/2}}", "{{x = -14}}"],
        answerIndex: 0,
        hints: [
          "Multiply EVERY term on BOTH sides by {{4}} — including the {{-3}} AND the {{x}}!",
          "Solve {{5x + 2 - 12 = 4x}} by simplifying the constants and subtracting {{4x}}.",
        ],
        explanation:
          "Multiplying every term by {{4}} gives {{5x + 2 - 12 = 4x => 5x - 10 = 4x => x = 10}}. Check: {{(50 + 2)/4 - 3 = 13 - 3 = 10}}. Forgetting to multiply {{-3}} by {{4}} produces the trap {{5x + 2 - 3 = 4x => x = 1}}, while forgetting to multiply the right-hand side {{x}} by {{4}} yields {{5x - 10 = x => x = 5/2}}.",
      },
      {
        id: "equations-inequalities-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "linear-equations-brackets-fractions",
        question:
          "Three consecutive integers have a sum that is {{14}} more than twice the largest integer. What is the **smallest** of the three integers?",
        options: ["{{17}}", "{{13}}", "{{15}}", "{{11}}"],
        answerIndex: 2,
        hints: [
          "Represent the three consecutive integers as {{n}}, {{n + 1}}, and {{n + 2}}.",
          "Set their sum {{3n + 3}} equal to {{2(n + 2) + 14}} and solve for {{n}}.",
        ],
        explanation:
          "Let the integers be {{n}}, {{n + 1}}, and {{n + 2}}. Their sum is {{3n + 3}}, and twice the largest plus {{14}} is {{2(n + 2) + 14 = 2n + 18}}. Solving {{3n + 3 = 2n + 18}} gives {{n = 15}} (check: {{15 + 16 + 17 = 48 = 2(17) + 14}}). Reporting {{17}} gives the largest integer instead of the smallest, while forgetting to multiply {{2}} by {{2}} in {{2(n + 2)}} gives {{13}}.",
      },
      {
        id: "equations-inequalities-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{5x^2 - 20 = 0}}.",
        options: [
          "{{x = 2}} or {{x = -2}}",
          "{{x = 4}} or {{x = -4}}",
          "{{x = 2}} only",
          "{{x = 10}} or {{x = -10}}",
        ],
        answerIndex: 0,
        hints: [
          "Add {{20}} and divide by {{5}} to isolate {{x^2}} first.",
          "Take {{+-sqrt(4)}} so you keep BOTH positive and negative solutions.",
        ],
        explanation:
          "Rearranging gives {{5x^2 = 20 => x^2 = 4}}, and taking {{+-sqrt(4)}} gives {{x = 2}} or {{x = -2}}. Stopping before taking the square root leaves {{x = 4}} or {{x = -4}}, and writing {{x = 2}} only drops the negative root.",
      },
      {
        id: "equations-inequalities-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{4(x - 1)^2 - 11 = 25}}.",
        options: [
          "{{x = 4}} or {{x = -4}}",
          "{{x = -4}} or {{x = 2}}",
          "{{x = 4}} or {{x = -2}}",
          "{{x = 10}} or {{x = -8}}",
        ],
        answerIndex: 2,
        hints: [
          "Add {{11}} to both sides, then divide by {{4}} to isolate {{(x - 1)^2}}.",
          "Take {{+-sqrt(9)}}: solve {{x - 1 = 3}} and {{x - 1 = -3}} separately.",
        ],
        explanation:
          "Adding {{11}} gives {{4(x - 1)^2 = 36}}, dividing by {{4}} gives {{(x - 1)^2 = 9}}, so {{x - 1 = 3 => x = 4}} or {{x - 1 = -3 => x = -2}}. Check {{-2}}: {{4(-3)^2 - 11 = 36 - 11 = 25}}. Writing {{x = 4}} or {{x = -4}} assumes symmetric roots around {{0}}, while forgetting to take the square root of {{9}} gives {{x = 10}} or {{x = -8}}.",
      },
      {
        id: "equations-inequalities-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{x^2 - 4x - 21 = 0}}.",
        options: [
          "{{x = -7}} or {{x = 3}}",
          "{{x = 7}} or {{x = 3}}",
          "{{x = -7}} or {{x = -3}}",
          "{{x = 7}} or {{x = -3}}",
        ],
        answerIndex: 3,
        hints: [
          "Find two integers that multiply to {{-21}} and add to {{-4}} to factorise the quadratic.",
          "Set each factor in {{(x - 7)(x + 3) = 0}} equal to {{0}}.",
        ],
        explanation:
          "Factorising gives {{(x - 7)(x + 3) = 0}}, so {{x - 7 = 0 => x = 7}} or {{x + 3 = 0 => x = -3}}. Check {{-3}}: {{(-3)^2 - 4(-3) - 21 = 9 + 12 - 21 = 0}}. Reading the constants directly out of the brackets without flipping signs produces the trap {{x = -7}} or {{x = 3}}.",
      },
      {
        id: "equations-inequalities-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{x(x + 6) = 16}}.",
        options: [
          "{{x = 16}} or {{x = 10}}",
          "{{x = -8}} or {{x = 2}}",
          "{{x = 8}} or {{x = -2}}",
          "{{x = 0}} or {{x = -6}}",
        ],
        answerIndex: 1,
        hints: [
          "The right-hand side is {{16}}, NOT {{0}} — expand {{x(x + 6)}} FIRST and subtract {{16}}!",
          "Factorise {{x^2 + 6x - 16 = 0}} into {{(x + 8)(x - 2) = 0}}.",
        ],
        explanation:
          "Expanding gives {{x^2 + 6x = 16}}, and subtracting {{16}} gives {{x^2 + 6x - 16 = 0}}. Factorising gives {{(x + 8)(x - 2) = 0}}, so {{x = -8}} or {{x = 2}}. Check {{-8}}: {{(-8)(-8 + 6) = (-8)(-2) = 16}}. Illegally setting each factor equal to {{16}} yields the trap {{x = 16}} or {{x = 10}}, while treating the right-hand side as {{0}} gives {{x = 0}} or {{x = -6}}.",
      },
      {
        id: "equations-inequalities-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{3x - 2y = 11}} and {{5x - 2y = 21}}.",
        options: [
          "{{x = 4, y = 0.5}}",
          "{{x = 5, y = -2}}",
          "{{x = 5, y = 2}}",
          "{{x = 2, y = 5}}",
        ],
        answerIndex: 2,
        hints: [
          "Both equations have {{-2y}} — Same Signs → SUBTRACT the first equation from the second!",
          "Solve {{2x = 10}}, then substitute carefully into {{3x - 2y = 11}} (watch the negative sign on {{-2y}}!).",
        ],
        explanation:
          "Subtracting {{3x - 2y = 11}} from {{5x - 2y = 21}} eliminates {{-2y}}: {{2x = 10 => x = 5}}. Substituting into {{3(5) - 2y = 11}} gives {{15 - 2y = 11 => -2y = -4 => y = 2}}. Check: {{5(5) - 2(2) = 21}}. Adding instead of subtracting fails to cancel {{-2y}} (leading to {{x = 4, y = 0.5}}), and mishandling {{-2y = -4}} gives {{x = 5, y = -2}}.",
      },
      {
        id: "equations-inequalities-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{x = 4y - 5}} and {{2x + 3y = 23}}.",
        options: [
          "{{x = 7, y = 3}}",
          "{{x = 3, y = 7}}",
          "{{x = 11, y = 4}}",
          "{{x = 3, y = 2}}",
        ],
        answerIndex: 0,
        hints: [
          "Substitute {{(4y - 5)}} in brackets for {{x}} in {{2x + 3y = 23}}.",
          "Solve {{8y - 10 + 3y = 23}} for {{y}}, then substitute back to get {{x}} — keep {{x}} and {{y}} in the right places!",
        ],
        explanation:
          "Substituting gives {{2(4y - 5) + 3y = 23 => 8y - 10 + 3y = 23 => 11y = 33 => y = 3}}, and {{x = 4(3) - 5 = 7}}. Check: {{2(7) + 3(3) = 23}}. Reversing the two values after finding {{y}} first leads to the common trap {{x = 3, y = 7}}.",
      },
      {
        id: "equations-inequalities-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{2x + 5y = 1}} and {{3x - 2y = 11}}.",
        options: [
          "{{x = 3, y = 1}}",
          "{{x = 3, y = -1}}",
          "{{x = -1, y = 3}}",
          "{{x = 5, y = 2}}",
        ],
        answerIndex: 1,
        hints: [
          "Scale BOTH equations to match {{y}} at {{10y}}: multiply (1) by {{2}} and (2) by {{5}}.",
          "Different signs on {{+10y}} and {{-10y}} → ADD {{4x + 10y = 2}} and {{15x - 10y = 55}}.",
        ],
        explanation:
          "Scaling gives {{4x + 10y = 2}} and {{15x - 10y = 55}}. Adding gives {{19x = 57 => x = 3}}, and substituting into {{2(3) + 5y = 1}} gives {{5y = -5 => y = -1}}. Check: {{3(3) - 2(-1) = 9 + 2 = 11}}. Losing the minus sign when solving {{6 + 5y = 1}} gives the trap {{x = 3, y = 1}}.",
      },
      {
        id: "equations-inequalities-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simultaneous-equations",
        question:
          "In a maths quiz of {{20}} questions, you gain {{4}} points for each correct answer and lose {{1}} point for each wrong answer (every question is answered). Maya scores {{55}} points. How many questions did she answer **correctly**?",
        options: ["{{5}}", "{{14}}", "{{11}}", "{{15}}"],
        answerIndex: 3,
        hints: [
          "Let {{c}} be the number of correct answers and {{w}} be the number of wrong answers: {{c + w = 20}} and {{4c - w = 55}}.",
          "Notice {{+w}} and {{-w}} have different signs — ADD the two equations to find {{c}} directly!",
        ],
        explanation:
          "Forming {{c + w = 20}} and {{4c - w = 55}} and adding them eliminates {{w}}: {{5c = 75 => c = 15}} (so {{w = 5}}). Check: {{4(15) - 5 = 55}}. Reporting {{5}} gives the number of wrong answers instead of correct ones, while dividing {{55}} by {{5}} without using the {{20}}-question total gives {{11}}.",
      },
      {
        id: "equations-inequalities-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The straight lines {{y = 3x + 2}} and {{y = k - 2x}} intersect at the point where {{x = 2}}. What is the value of {{k}}?",
        options: ["{{k = 4}}", "{{k = 8}}", "{{k = 10}}", "{{k = 12}}"],
        answerIndex: 3,
        hints: [
          "First find the {{y}}-coordinate of the intersection by substituting {{x = 2}} into {{y = 3x + 2}}.",
          "Substitute that intersection point {{(2, 8)}} into {{y = k - 2x}} and solve for {{k}}.",
        ],
        explanation:
          "When {{x = 2}}, the first line gives {{y = 3(2) + 2 = 8}}, so the lines cross at {{(2, 8)}}. Substituting {{(2, 8)}} into {{y = k - 2x}} gives {{8 = k - 4}}, so {{k = 12}}. Check: {{12 - 2(2) = 8}}. Subtracting {{4}} instead of adding gives {{k = 4}}, while stopping at the {{y}}-coordinate wrongly gives {{k = 8}}.",
      },
      {
        id: "equations-inequalities-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "Which value of {{a}} makes the lines {{y = ax - 3}} and {{10x + 2y = 7}} parallel?",
        options: ["{{a = 5}}", "{{a = -5}}", "{{a = -10}}", "{{a = 10}}"],
        answerIndex: 1,
        hints: [
          "Rearrange {{10x + 2y = 7}} into {{y = mx + c}} form by subtracting {{10x}} and dividing by {{2}}.",
          "Parallel lines have equal gradients — read off the coefficient of {{x}} carefully including its sign!",
        ],
        explanation:
          "Rearranging {{10x + 2y = 7}} gives {{2y = -10x + 7 => y = -5x + 3.5}}, which has gradient {{-5}}. For parallel lines, {{a = -5}} (and their {{y}}-intercepts {{-3}} and {{3.5}} are different). Forgetting the minus sign when moving {{10x}} across gives {{a = 5}}, while forgetting to divide by {{2}} gives {{a = -10}}.",
      },
      {
        id: "equations-inequalities-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The graph of {{y = x^2 - 5x + 4}} is drawn on a grid. Where does it cross the horizontal line {{y = -2}}?",
        options: [
          "{{(1, -2)}} and {{(4, -2)}}",
          "{{(-2, -2)}} and {{(-3, -2)}}",
          "{{(2, -2)}} and {{(3, -2)}}",
          "{{(-2, 2)}} and {{(-2, 3)}}",
        ],
        answerIndex: 2,
        hints: [
          "Set {{x^2 - 5x + 4 = -2}}, then add {{2}} to both sides so the right-hand side is {{0}}.",
          "Factorise {{x^2 - 5x + 6 = 0}} to find both {{x}}-values, and pair each with {{y = -2}}.",
        ],
        explanation:
          "Setting {{x^2 - 5x + 4 = -2}} gives {{x^2 - 5x + 6 = 0 => (x - 2)(x - 3) = 0}}, so {{x = 2}} and {{x = 3}}, giving intersection points {{(2, -2)}} and {{(3, -2)}}. Using the {{x}}-intercepts of {{x^2 - 5x + 4 = 0}} instead of solving {{= -2}} leads to the trap {{(1, -2)}} and {{(4, -2)}}, while {{(-2, 2)}} and {{(-2, 3)}} reverse {{(x, y)}}.",
      },
      {
        id: "equations-inequalities-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equations-and-graphs",
        question:
          "The line {{y = 2x + 1}} and the curve {{y = x^2 - 2x - 4}} intersect at two points. What are the {{x}}-coordinates of those two points?",
        options: [
          "{{x = 5}} and {{x = -1}}",
          "{{x = -5}} and {{x = 1}}",
          "{{x = 3}} and {{x = -1}}",
          "{{x = 5}} and {{x = 11}}",
        ],
        answerIndex: 0,
        hints: [
          "At any intersection point, both {{y}}-values are equal: set {{x^2 - 2x - 4 = 2x + 1}}.",
          "Move {{2x + 1}} to the left to form {{x^2 - 4x - 5 = 0}}, then factorise.",
        ],
        explanation:
          "Equating {{y}}-expressions gives {{x^2 - 2x - 4 = 2x + 1 => x^2 - 4x - 5 = 0 => (x - 5)(x + 1) = 0}}, so {{x = 5}} and {{x = -1}}. Check {{x = 5}}: both give {{y = 11}}; check {{x = -1}}: both give {{y = -1}}. Writing {{x = 5}} and {{x = 11}} gives the {{x}}- and {{y}}-coordinates of a single point instead of both {{x}}-values, while {{x = -5}} and {{x = 1}} flips the bracket signs.",
      },
      {
        id: "equations-inequalities-m5-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "inequalities",
        question:
          "Which inequality is represented by a number line with an **open circle** at {{4}} and an arrow pointing to the **right**?",
        options: ["{{x > 4}}", "{{x >= 4}}", "{{x < 4}}", "{{x <= 4}}"],
        answerIndex: 0,
        hints: [
          "An open (hollow) circle means {{4}} is NOT included (strict {{<}} or {{>}}).",
          "An arrow pointing to the right shows values GREATER than {{4}}.",
        ],
        explanation:
          "An open circle excludes {{4}} (strict inequality) and an arrow pointing right means greater than {{4}}, giving {{x > 4}}. Choosing {{x >= 4}} confuses an open circle with a closed circle, while {{x < 4}} points to the left.",
      },
      {
        id: "equations-inequalities-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "Solve the inequality {{7 - 3x >= x + 23}}.",
        options: [
          "{{x >= -4}}",
          "{{x <= -8}}",
          "{{x <= 4}}",
          "{{x <= -4}}",
        ],
        answerIndex: 3,
        hints: [
          "Add {{3x}} to both sides so the {{x}}-coefficient stays positive: {{7 >= 4x + 23}}.",
          "Subtract {{23}} and divide by {{4}}, then read the inequality starting from {{x}}!",
        ],
        explanation:
          "Adding {{3x}} gives {{7 >= 4x + 23}}, subtracting {{23}} gives {{-16 >= 4x}}, and dividing by {{4}} gives {{-4 >= x}}, which reads {{x <= -4}}. Alternatively, {{-4x >= 16}} divides by {{-4}} and flips {{>=}} to {{<=}}; forgetting to flip yields the trap {{x >= -4}}.",
      },
      {
        id: "equations-inequalities-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "Solve the inequality {{(2x - 5)/3 > x - 4}}.",
        options: ["{{x > 7}}", "{{x < 7}}", "{{x < -1}}", "{{x > -1}}"],
        answerIndex: 1,
        hints: [
          "Multiply EVERY term on BOTH sides by positive {{3}}: {{2x - 5 > 3(x - 4)}}.",
          "Expand to {{2x - 5 > 3x - 12}} and collect {{x}} on the right (or divide {{-x > -7}} by {{-1}} and FLIP!).",
        ],
        explanation:
          "Multiplying both sides by positive {{3}} gives {{2x - 5 > 3x - 12}}. Subtracting {{2x}} and adding {{12}} gives {{7 > x}}, i.e. {{x < 7}}. Check {{x = 6}}: {{7/3 > 2}} ✓. Forgetting to flip when dividing {{-x > -7}} by {{-1}} gives {{x > 7}}, while forgetting to multiply {{-4}} by {{3}} gives {{2x - 5 > 3x - 4 => x < -1}}.",
      },
      {
        id: "equations-inequalities-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequalities",
        question:
          "How many **integer** values of {{x}} satisfy BOTH {{2x + 3 >= -5}} AND {{18 - 3x > 3}}?",
        options: ["{{8}}", "{{10}}", "{{9}}", "{{7}}"],
        answerIndex: 2,
        hints: [
          "Solve each inequality separately first — watch the negative coefficient in {{18 - 3x > 3}}!",
          "Combine {{x >= -4}} and {{x < 5}} into {{-4 <= x < 5}}, then count EVERY integer including {{0}}.",
        ],
        explanation:
          "From {{2x + 3 >= -5}}, we get {{2x >= -8 => x >= -4}}. From {{18 - 3x > 3}}, we get {{-3x > -15 => x < 5}} (flipping the sign). Combining gives {{-4 <= x < 5}}, whose integer values are {{-4, -3, -2, -1, 0, 1, 2, 3, 4}} — exactly {{9}} integers. Forgetting {{0}} or excluding {{-4}} gives {{8}}, while wrongly including {{5}} gives {{10}}.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: EXAM MASTERY & NON-ROUTINE ALGEBRAIC PROBLEM SOLVING
  // ===========================================================================
  {
    id: "equations-inequalities-m6",
    title: "MCQ Paper 6 — Exam Mastery & Non-Routine Algebraic Problem Solving",
    questions: [
      {
        id: "equations-inequalities-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(3x + 4)/5 = 5}}.",
        options: ["{{x = 29/3}}", "{{x = 1/3}}", "{{x = 5}}", "{{x = 7}}"],
        answerIndex: 3,
        hints: [
          "Multiply both sides by {{5}} first to clear the denominator.",
          "Solve {{3x + 4 = 25}} by subtracting {{4}} and dividing by {{3}}.",
        ],
        explanation:
          "Multiplying both sides by {{5}} gives {{3x + 4 = 25}}, subtracting {{4}} gives {{3x = 21}}, and dividing by {{3}} gives {{x = 7}}. Check: {{(21 + 4)/5 = 25/5 = 5}}. Adding {{4}} instead of subtracting gives {{x = 29/3}}, while forgetting to multiply the right-hand side by {{5}} gives {{3x + 4 = 5 => x = 1/3}}.",
      },
      {
        id: "equations-inequalities-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question: "Solve {{(3x + 1)/4 + (x + 1)/6 = 5}}.",
        options: ["{{x = 0}}", "{{x = 5}}", "{{x = 65/11}}", "{{x = 4}}"],
        answerIndex: 1,
        hints: [
          "Multiply EVERY term on both sides by the LCM of {{4}} and {{6}} ({{12}}) — including the {{5}}!",
          "Expand {{3(3x + 1) + 2(x + 1) = 60}} and solve {{11x + 5 = 60}}.",
        ],
        explanation:
          "Multiplying every term by {{12}} gives {{3(3x + 1) + 2(x + 1) = 60 => 9x + 3 + 2x + 2 = 60 => 11x + 5 = 60 => 11x = 55 => x = 5}}. Check: {{16/4 + 6/6 = 4 + 1 = 5}}. Forgetting to multiply the right-hand side {{5}} by {{12}} gives the trap {{11x + 5 = 5 => x = 0}}, while adding {{5}} instead of subtracting gives {{x = 65/11}}.",
      },
      {
        id: "equations-inequalities-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "linear-equations-brackets-fractions",
        question:
          "For what value of {{a}} does the equation {{4(x + 2) - a = 2(2x + 5)}} have **infinitely many solutions**?",
        options: ["{{a = 2}}", "{{a = 3}}", "{{a = -2}}", "{{a = 18}}"],
        answerIndex: 2,
        hints: [
          "Expand BOTH sides of the equation first: {{4x + 8 - a = 4x + 10}}.",
          "Since the {{4x}}-terms already match, the constant terms on both sides must be IDENTICAL: {{8 - a = 10}}.",
        ],
        explanation:
          "Expanding both sides gives {{4x + 8 - a = 4x + 10}}. For infinitely many solutions, both sides must be identically equal, so {{8 - a = 10 => -a = 2 => a = -2}}. Check: {{4x + 8 - (-2) = 4x + 10}}. Dropping the negative sign when solving {{8 - a = 10}} gives {{a = 2}}, while forgetting to double {{5}} on the right gives {{8 - a = 5 => a = 3}}.",
      },
      {
        id: "equations-inequalities-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "linear-equations-brackets-fractions",
        question:
          "In an isosceles triangle, the two equal base angles are each {{(3x + 5)°}} and the top angle is {{(2x + 10)°}}. What is the size of the **top angle**?",
        options: ["{{50°}}", "{{65°}}", "{{20°}}", "{{76°}}"],
        answerIndex: 0,
        hints: [
          "The three angles in ANY triangle sum to {{180°}} — remember to include BOTH base angles: {{2(3x + 5) + (2x + 10) = 180}}.",
          "Solve for {{x}}, then substitute {{x}} into {{2x + 10}} to find the top angle!",
        ],
        explanation:
          "Summing all three angles gives {{2(3x + 5) + (2x + 10) = 180 => 8x + 20 = 180 => 8x = 160 => x = 20}}. The top angle is {{2(20) + 10 = 50°}} (check: {{65° + 65° + 50° = 180°}}). Stopping at {{20°}} reports {{x}} instead of the angle, {{65°}} gives a base angle, and including only one base angle gives {{5x + 15 = 180 => x = 33 => 76°}}.",
      },
      {
        id: "equations-inequalities-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{5(x - 4)^2 = 125}}.",
        options: [
          "{{x = 9}} or {{x = -9}}",
          "{{x = -9}} or {{x = 1}}",
          "{{x = 9}} or {{x = -1}}",
          "{{x = 29}} or {{x = -21}}",
        ],
        answerIndex: 2,
        hints: [
          "Divide both sides by {{5}} FIRST to isolate {{(x - 4)^2 = 25}}.",
          "Take {{+-sqrt(25)}}: solve {{x - 4 = 5}} and {{x - 4 = -5}}.",
        ],
        explanation:
          "Dividing by {{5}} gives {{(x - 4)^2 = 25}}, so {{x - 4 = 5 => x = 9}} or {{x - 4 = -5 => x = -1}}. Check {{-1}}: {{5(-5)^2 = 125}}. Writing {{x = 9}} or {{x = -9}} wrongly assumes symmetry about {{0}}, while forgetting to take the square root of {{25}} produces {{x = 29}} or {{x = -21}}.",
      },
      {
        id: "equations-inequalities-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question: "Find BOTH solutions of {{x^2 + 9x = 0}}.",
        options: [
          "{{x = 0}} or {{x = -9}}",
          "{{x = -9}} only",
          "{{x = 0}} or {{x = 9}}",
          "{{x = 3}} or {{x = -3}}",
        ],
        answerIndex: 0,
        hints: [
          "Factorise out the common factor {{x}} — NEVER divide both sides by {{x}}!",
          "Set each factor in {{x(x + 9) = 0}} equal to {{0}}.",
        ],
        explanation:
          "Factorising gives {{x(x + 9) = 0}}, so {{x = 0}} or {{x + 9 = 0 => x = -9}}. Check: {{(-9)^2 + 9(-9) = 81 - 81 = 0}}. Dividing by {{x}} loses the valid solution {{x = 0}} (giving {{x = -9}} only), while keeping the plus sign gives {{x = 0}} or {{x = 9}}.",
      },
      {
        id: "equations-inequalities-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simple-quadratics",
        question:
          "The square of a positive integer is {{20}} more than the integer itself. What is the integer?",
        options: ["{{4}}", "{{5}}", "{{6}}", "{{10}}"],
        answerIndex: 1,
        hints: [
          "Let the integer be {{n}} and write the equation {{n^2 = n + 20}}.",
          "Rearrange to {{n^2 - n - 20 = 0}}, factorise, and select the positive root!",
        ],
        explanation:
          "Writing {{n^2 = n + 20}} and rearranging gives {{n^2 - n - 20 = 0 => (n - 5)(n + 4) = 0}}, so {{n = 5}} or {{n = -4}}. Because the integer must be positive, {{n = 5}} (check: {{5^2 = 25 = 5 + 20}}). Choosing {{4}} mistakenly drops the negative sign on {{-4}} instead of taking the positive root {{5}}.",
      },
      {
        id: "equations-inequalities-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simple-quadratics",
        question:
          "A right-angled triangle has perpendicular sides of length {{x}} cm and {{(x + 2)}} cm, and an area of {{24}} {{cm^2}}. What is the value of {{x}}?",
        options: ["{{4}}", "{{8}}", "{{12}}", "{{6}}"],
        answerIndex: 3,
        hints: [
          "Remember the triangle area formula includes {{1/2}}: {{(1/2) * x(x + 2) = 24}}!",
          "Double both sides to get {{x^2 + 2x = 48}}, rearrange to {{= 0}}, factorise, and take the positive length.",
        ],
        explanation:
          "Using triangle area {{(1/2) * x(x + 2) = 24}} gives {{x(x + 2) = 48 => x^2 + 2x - 48 = 0 => (x + 8)(x - 6) = 0}}, so {{x = 6}} (rejecting {{-8}} since lengths are positive). Check: {{(1/2)(6)(8) = 24}} {{cm^2}}. Forgetting the {{1/2}} in the triangle area formula solves {{x(x + 2) = 24}} and lands on the trap {{4}}, while {{8}} gives the longer side {{x + 2}}.",
      },
      {
        id: "equations-inequalities-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{4x + 5y = 2}} and {{3x + 2y = 5}}.",
        options: [
          "{{x = 3, y = -2}}",
          "{{x = 3, y = 2}}",
          "{{x = -2, y = 3}}",
          "{{x = 1, y = 1}}",
        ],
        answerIndex: 0,
        hints: [
          "Scale both equations to match {{10y}}: multiply (1) by {{2}} → {{8x + 10y = 4}} and (2) by {{5}} → {{15x + 10y = 25}}.",
          "Same signs ({{+10y}} and {{+10y}}) → SUBTRACT to find {{x}}, then substitute carefully to find {{y}}.",
        ],
        explanation:
          "Scaling gives {{8x + 10y = 4}} and {{15x + 10y = 25}}. Subtracting gives {{7x = 21 => x = 3}}, and substituting into {{3(3) + 2y = 5}} gives {{2y = -4 => y = -2}}. Check: {{4(3) + 5(-2) = 12 - 10 = 2}}. Losing the negative sign when solving {{9 + 2y = 5}} gives {{x = 3, y = 2}}, while {{x = -2, y = 3}} swaps {{x}} and {{y}}.",
      },
      {
        id: "equations-inequalities-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question: "Solve simultaneously: {{2x - 3y = 14}} and {{y = 3x - 14}}.",
        options: [
          "{{x = -8, y = -38}}",
          "{{x = 4, y = 2}}",
          "{{x = -2, y = 4}}",
          "{{x = 4, y = -2}}",
        ],
        answerIndex: 3,
        hints: [
          "Substitute {{(3x - 14)}} in brackets for {{y}} into {{2x - 3y = 14}}.",
          "Watch the double negative in {{-3(3x - 14)}}: {{(-3)(-14) = +42}}!",
        ],
        explanation:
          "Substituting gives {{2x - 3(3x - 14) = 14 => 2x - 9x + 42 = 14 => -7x = -28 => x = 4}}, and {{y = 3(4) - 14 = -2}}. Check: {{2(4) - 3(-2) = 8 + 6 = 14}}. Expanding {{-3(3x - 14)}} as {{-9x - 42}} produces the sign trap {{-7x = 56 => x = -8, y = -38}}, while dropping the minus sign on {{y}} gives {{x = 4, y = 2}}.",
      },
      {
        id: "equations-inequalities-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simultaneous-equations",
        question:
          "Two numbers {{p}} and {{q}} satisfy {{3p + q = 26}} and {{p - q = 6}}. What is the value of {{p^2 - q^2}}?",
        options: ["{{36}}", "{{60}}", "{{68}}", "{{16}}"],
        answerIndex: 1,
        hints: [
          "Add the two equations (Different Signs on {{+q}} and {{-q}} → Add!) to find {{p}}, then find {{q}}.",
          "Once you have {{p = 8}} and {{q = 2}}, square EACH number first and subtract: {{p^2 - q^2}}.",
        ],
        explanation:
          "Adding the equations gives {{4p = 32 => p = 8}}, and {{8 - q = 6 => q = 2}}. Therefore {{p^2 - q^2 = 8^2 - 2^2 = 64 - 4 = 60}}. Computing {{(p - q)^2 = 6^2 = 36}} confuses {{p^2 - q^2}} with {{(p - q)^2}}, while adding instead of subtracting gives {{64 + 4 = 68}}.",
      },
      {
        id: "equations-inequalities-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "simultaneous-equations",
        question:
          "A taxi firm charges a fixed booking fee {{£F}} plus {{£r}} per kilometre. A {{5}} km journey costs {{£17}} and a {{9}} km journey costs {{£27}}. How much would a {{12}} km journey cost?",
        options: ["{{£30.00}}", "{{£36.00}}", "{{£34.50}}", "{{£32.00}}"],
        answerIndex: 2,
        hints: [
          "Write {{F + 5r = 17}} and {{F + 9r = 27}}, then subtract to find the rate {{r}} per kilometre.",
          "Find the fixed fee {{F}} as well, then evaluate {{F + 12r}} — don't forget to add {{F}}!",
        ],
        explanation:
          "Subtracting {{F + 5r = 17}} from {{F + 9r = 27}} gives {{4r = 10 => r = £2.50}} per km. Substituting back gives {{F = 17 - 5(2.50) = £4.50}}. Thus a {{12}} km trip costs {{4.50 + 12(2.50) = £34.50}}. Forgetting to add the booking fee gives {{£30.00}}, while wrongly assuming direct proportionality from {{£27 / 9 = £3}} per km gives {{£36.00}}.",
      },
      {
        id: "equations-inequalities-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The straight line {{y = 2x - 6}} crosses the {{x}}-axis at {{A}} and the {{y}}-axis at {{B}}. What are the coordinates of {{A}} and {{B}}?",
        options: [
          "{{A(-6, 0)}} and {{B(0, 3)}}",
          "{{A(3, 0)}} and {{B(0, -6)}}",
          "{{A(0, 3)}} and {{B(-6, 0)}}",
          "{{A(-3, 0)}} and {{B(0, -6)}}",
        ],
        answerIndex: 1,
        hints: [
          "On the {{x}}-axis, {{y = 0}} (solve {{2x - 6 = 0}}); on the {{y}}-axis, {{x = 0}}.",
          "Check coordinate order carefully: {{(x, 0)}} on the {{x}}-axis and {{(0, y)}} on the {{y}}-axis!",
        ],
        explanation:
          "Setting {{y = 0}} gives {{2x - 6 = 0 => x = 3}}, so {{A(3, 0)}}; setting {{x = 0}} gives {{y = -6}}, so {{B(0, -6)}}. Writing {{A(0, 3)}} and {{B(-6, 0)}} swaps the {{x}}- and {{y}}-coordinates of both points, while {{A(-6, 0)}} and {{B(0, 3)}} mixes up which intercept belongs to which axis.",
      },
      {
        id: "equations-inequalities-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The lines {{3x + 2y = 12}} and {{y = x + 1}} intersect at point {{M}}. What are the coordinates of {{M}}?",
        options: ["{{(3, 2)}}", "{{(4, 0)}}", "{{(2, 3)}}", "{{(1, 2)}}"],
        answerIndex: 2,
        hints: [
          "Substitute {{y = x + 1}} (in brackets!) into {{3x + 2y = 12}}.",
          "Solve {{3x + 2(x + 1) = 12}} for {{x}}, then compute {{y = x + 1}}.",
        ],
        explanation:
          "Substituting gives {{3x + 2(x + 1) = 12 => 5x + 2 = 12 => 5x = 10 => x = 2}}, and {{y = 2 + 1 = 3}}, giving {{M(2, 3)}}. Check: {{3(2) + 2(3) = 12}}. Reversing the coordinate pair gives {{(3, 2)}}, while {{(4, 0)}} is merely the {{x}}-intercept of the first line.",
      },
      {
        id: "equations-inequalities-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equations-and-graphs",
        question:
          "The graph of {{y = x^2 - 3x - 2}} is drawn on a grid. Which straight line must you draw on the same grid to solve {{x^2 - x - 5 = 0}}?",
        options: [
          "{{y = -2x + 3}}",
          "{{y = 2x - 3}}",
          "{{y = -2x - 3}}",
          "{{y = -x - 5}}",
        ],
        answerIndex: 0,
        hints: [
          "Adjust {{x^2 - x - 5 = 0}} so the left-hand side becomes identical to {{x^2 - 3x - 2}}.",
          "To change {{-x - 5}} into {{-3x - 2}}, subtract {{2x}} and add {{3}} to BOTH sides!",
        ],
        explanation:
          "Subtracting {{2x}} and adding {{3}} to both sides of {{x^2 - x - 5 = 0}} yields {{x^2 - 3x - 2 = -2x + 3}}. Drawing {{y = -2x + 3}} on the graph of {{y = x^2 - 3x - 2}} therefore solves {{x^2 - x - 5 = 0}}. Performing the operations with opposite signs gives the trap {{y = 2x - 3}}.",
      },
      {
        id: "equations-inequalities-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equations-and-graphs",
        question:
          "The three lines {{y = 0}}, {{y = 2x}}, and {{y = 12 - x}} form a triangle on a coordinate grid. What is the **area** of this triangle?",
        options: ["{{24}}", "{{96}}", "{{32}}", "{{48}}"],
        answerIndex: 3,
        hints: [
          "Find where {{y = 2x}} and {{y = 12 - x}} cross the {{x}}-axis ({{y = 0}}) to get the base length along the {{x}}-axis.",
          "Find the intersection point of {{y = 2x}} and {{y = 12 - x}} — its {{y}}-coordinate is the perpendicular height!",
          "Use {{Area = (1/2) * base * height}}.",
        ],
        explanation:
          "The lines meet {{y = 0}} at {{(0, 0)}} and {{(12, 0)}}, giving a base of {{12}} units. Setting {{2x = 12 - x}} gives {{x = 4}} and {{y = 8}}, so the apex is {{(4, 8)}} and the perpendicular height is {{8}} units. Area {{= (1/2) * 12 * 8 = 48}}. Forgetting the {{1/2}} gives {{96}}, while mistakenly using the {{x}}-coordinate {{4}} as the height gives {{24}}.",
      },
      {
        id: "equations-inequalities-m6-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "inequalities",
        question: "Solve the inequality {{-5x < 35}}.",
        options: [
          "{{x < -7}}",
          "{{x > 7}}",
          "{{x > -7}}",
          "{{x < 7}}",
        ],
        answerIndex: 2,
        hints: [
          "Divide both sides by {{-5}}.",
          "Dividing by a NEGATIVE number ALWAYS flips {{<}} to {{>}}!",
        ],
        explanation:
          "Dividing both sides by {{-5}} reverses {{<}} to {{>}}, giving {{x > -7}}. Check {{x = 0}}: {{-5(0) = 0 < 35}} ✓. Forgetting to flip the sign produces {{x < -7}}, which fails at {{x = -8}} because {{40 < 35}} is false.",
      },
      {
        id: "equations-inequalities-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequalities",
        question: "Solve the double inequality {{-8 < 3x - 2 <= 13}}.",
        options: [
          "{{-2 <= x < 5}}",
          "{{-2 < x <= 5}}",
          "{{-10/3 < x <= 11/3}}",
          "{{-6 < x <= 15}}",
        ],
        answerIndex: 1,
        hints: [
          "Add {{2}} to ALL THREE parts first: {{-6 < 3x <= 15}}.",
          "Divide all three parts by positive {{3}} — both symbols stay unchanged!",
        ],
        explanation:
          "Adding {{2}} to all three parts gives {{-6 < 3x <= 15}}, and dividing by positive {{3}} gives {{-2 < x <= 5}}. Stopping before dividing leaves {{-6 < x <= 15}}, subtracting {{2}} instead of adding gives {{-10/3 < x <= 11/3}}, and swapping strict/inclusive signs gives {{-2 <= x < 5}}.",
      },
      {
        id: "equations-inequalities-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequalities",
        question: "Solve the inequality {{(7 - x)/2 >= (x + 3)/3}}.",
        options: [
          "{{x >= 3}}",
          "{{x <= 27/5}}",
          "{{x >= -3}}",
          "{{x <= 3}}",
        ],
        answerIndex: 3,
        hints: [
          "Multiply both sides by the positive LCM {{6}}: {{3(7 - x) >= 2(x + 3)}}.",
          "Expand to {{21 - 3x >= 2x + 6}} and collect {{x}} on the right (or divide {{-5x >= -15}} by {{-5}} and FLIP!).",
        ],
        explanation:
          "Multiplying by positive {{6}} gives {{3(7 - x) >= 2(x + 3) => 21 - 3x >= 2x + 6}}. Adding {{3x}} and subtracting {{6}} gives {{15 >= 5x}}, so {{3 >= x}}, i.e. {{x <= 3}}. Check {{x = 2}}: {{5/2 >= 5/3}} ✓. Collecting on the left to get {{-5x >= -15}} and forgetting to flip gives the trap {{x >= 3}}.",
      },
      {
        id: "equations-inequalities-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequalities",
        question:
          "A streaming plan charges {{£12}} per month plus {{£3}} for each movie rented, while a second plan charges {{£25}} per month with {{£1}} per movie. What is the **smallest whole number** of movies {{m}} for which the second plan is **strictly cheaper** than the first?",
        options: ["{{7}}", "{{6}}", "{{8}}", "{{13}}"],
        answerIndex: 0,
        hints: [
          "Set the cost of the second plan strictly less than the first: {{25 + m < 12 + 3m}}.",
          "Solve for {{m}} to find {{m > 6.5}}, then choose the smallest whole number strictly above {{6.5}}.",
        ],
        explanation:
          "Solving {{25 + m < 12 + 3m}} gives {{13 < 2m => m > 6.5}}, so the smallest whole number of movies is {{7}}. Check {{m = 7}}: Plan 2 costs {{£32}} vs Plan 1 {{£33}} ✓, whereas at {{m = 6}}, Plan 2 costs {{£31}} vs Plan 1 {{£30}} (not cheaper). Rounding {{6.5}} down gives {{6}}, and forgetting to divide {{13}} by {{2}} gives {{13}}.",
      },
    ],
  },
];
