import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: CORE FOUNDATIONS & FLUENCY
  // ===========================================================================
  {
    id: "algebraic-expressions-m1",
    title: "MCQ Paper 1 — Expanding, Substituting & Factorising Foundations",
    questions: [
      {
        id: "algebraic-expressions-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x + 4)(x + 6)}}.",
        options: [
          "{{x^2 + 10x + 24}}",
          "{{x^2 + 24x + 10}}",
          "{{x^2 + 10x + 10}}",
          "{{x^2 + 2x + 24}}",
        ],
        answerIndex: 0,
        hints: [
          "Multiply every term in the first bracket by every term in the second bracket.",
          "The {{x}}-terms are {{6x}} and {{4x}}, and the constant term is {{4 * 6}}.",
        ],
        explanation:
          "Using FOIL or an area grid: {{x * x + 6x + 4x + 4 * 6 = x^2 + 10x + 24}}. Swapping sum and product gives the tempting distractor {{x^2 + 24x + 10}}, while adding {{4 + 6}} instead of multiplying gives the wrong constant {{10}}.",
      },
      {
        id: "algebraic-expressions-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x + 7)(x - 3)}}.",
        options: [
          "{{x^2 - 4x - 21}}",
          "{{x^2 + 4x - 21}}",
          "{{x^2 + 10x - 21}}",
          "{{x^2 + 4x + 21}}",
        ],
        answerIndex: 1,
        hints: [
          "Keep the minus sign attached to the {{3}}: multiply {{x}} and {{+7}} by {{-3}}.",
          "Collect {{7x - 3x}} for the middle term, and multiply {{(+7)(-3)}} for the constant.",
        ],
        explanation:
          "{{(x + 7)(x - 3) = x^2 - 3x + 7x - 21 = x^2 + 4x - 21}}. A positive times a negative is negative ({{-21}}), and {{+7 - 3 = +4}}, not {{-4}} or {{+10}}.",
      },
      {
        id: "algebraic-expressions-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x - 5)(x - 2)}}.",
        options: [
          "{{x^2 - 7x - 10}}",
          "{{x^2 - 3x + 10}}",
          "{{x^2 - 7x + 10}}",
          "{{x^2 + 7x + 10}}",
        ],
        answerIndex: 2,
        hints: [
          "Multiply each pair carefully: {{x * x}}, {{x(-2)}}, {{(-5)x}}, and {{(-5)(-2)}}.",
          "Remember that a negative multiplied by a negative gives a positive.",
        ],
        explanation:
          "{{(x - 5)(x - 2) = x^2 - 2x - 5x + 10 = x^2 - 7x + 10}}. Many students mistakenly write {{-10}} at the end, forgetting that {{(-5) * (-2) = +10}}.",
      },
      {
        id: "algebraic-expressions-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x + 6)(x - 6)}}.",
        options: [
          "{{x^2 + 36}}",
          "{{x^2 - 12x - 36}}",
          "{{x^2 + 12x - 36}}",
          "{{x^2 - 36}}",
        ],
        answerIndex: 3,
        hints: [
          "Look at the Outer and Inner terms: {{-6x}} and {{+6x}}.",
          "This is a difference of two squares: {{(x + k)(x - k) = x^2 - k^2}}.",
        ],
        explanation:
          "{{(x + 6)(x - 6) = x^2 - 6x + 6x - 36 = x^2 - 36}}. The middle terms {{-6x}} and {{+6x}} cancel to {{0}}, and {{(+6)(-6) = -36}}.",
      },
      {
        id: "algebraic-expressions-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x - 4)^2}}.",
        options: [
          "{{x^2 - 16}}",
          "{{x^2 + 16}}",
          "{{x^2 - 8x + 16}}",
          "{{x^2 - 8x - 16}}",
        ],
        answerIndex: 2,
        hints: [
          "Rewrite {{(x - 4)^2}} as {{(x - 4)(x - 4)}} before expanding.",
          "There are four products: {{x^2}}, {{-4x}}, {{-4x}}, and {{(-4)(-4)}}.",
        ],
        explanation:
          "{{(x - 4)^2 = (x - 4)(x - 4) = x^2 - 4x - 4x + 16 = x^2 - 8x + 16}}. Dropping the middle term to get {{x^2 - 16}} or {{x^2 + 16}} is the classic squaring-a-bracket mistake.",
      },
      {
        id: "algebraic-expressions-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "geometric-algebra",
        question:
          "A rectangle has length {{(x + 5)}} cm and width {{(x + 2)}} cm. Which expression gives its **perimeter** in cm?",
        options: [
          "{{4x + 14}}",
          "{{2x + 7}}",
          "{{4x + 7}}",
          "{{x^2 + 7x + 10}}",
        ],
        answerIndex: 0,
        hints: [
          "Perimeter adds all four sides around the outside: two lengths plus two widths.",
          "Add {{(x + 5) + (x + 2)}} first, then double the whole result.",
        ],
        explanation:
          "Perimeter {{= 2((x + 5) + (x + 2)) = 2(2x + 7) = 4x + 14}} cm. Leaving it as {{2x + 7}} counts only half the perimeter, and {{x^2 + 7x + 10}} is the area rather than the perimeter.",
      },
      {
        id: "algebraic-expressions-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A rectangle has length {{(x + 8)}} cm and width {{(x - 3)}} cm. Which expression gives its **area** in {{cm^2}}?",
        options: [
          "{{4x + 10}}",
          "{{x^2 - 5x - 24}}",
          "{{x^2 + 5x + 24}}",
          "{{x^2 + 5x - 24}}",
        ],
        answerIndex: 3,
        hints: [
          "Area of a rectangle equals length multiplied by width.",
          "Expand {{(x + 8)(x - 3)}} carefully, paying attention to the signs.",
        ],
        explanation:
          "Area {{= (x + 8)(x - 3) = x^2 - 3x + 8x - 24 = x^2 + 5x - 24}} {{cm^2}}. Note {{4x + 10}} is the perimeter, while {{x^2 - 5x - 24}} reverses the sign of {{+8x - 3x}}.",
      },
      {
        id: "algebraic-expressions-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{2x^2}} when {{x = 3}}.",
        options: ["{{12}}", "{{18}}", "{{36}}", "{{24}}"],
        answerIndex: 1,
        hints: [
          "Follow BIDMAS: apply the index (squaring) BEFORE multiplying by {{2}}.",
          "Compute {{3^2}} first, then double it.",
        ],
        explanation:
          "{{2x^2 = 2 * 3^2 = 2 * 9 = 18}}. Multiplying first to get {{(2 * 3)^2 = 36}} evaluates {{(2x)^2}} instead of {{2x^2}}.",
      },
      {
        id: "algebraic-expressions-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{x^2}} when {{x = -5}}.",
        options: ["{{25}}", "{{-25}}", "{{-10}}", "{{10}}"],
        answerIndex: 0,
        hints: [
          "Put brackets around the substituted negative number before squaring.",
          "Evaluate {{(-5) * (-5)}}.",
        ],
        explanation:
          "Replacing {{x}} with {{(-5)}} gives {{(-5)^2 = (-5) * (-5) = 25}}. Getting {{-25}} happens if you forget brackets and calculate {{-5^2}} instead.",
      },
      {
        id: "algebraic-expressions-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{-x^2}} when {{x = 4}}.",
        options: ["{{16}}", "{{-8}}", "{{-16}}", "{{8}}"],
        answerIndex: 2,
        hints: [
          "Indices have higher priority than a leading minus sign.",
          "Rewrite {{-x^2}} as {{-(x^2)}} before substituting {{x = 4}}.",
        ],
        explanation:
          "{{-x^2 = -(4^2) = -16}}. The square acts only on {{x}}, not on the minus sign in front; {{+16}} would be the value of {{(-x)^2}}.",
      },
      {
        id: "algebraic-expressions-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{x^3}} when {{x = -3}}.",
        options: ["{{27}}", "{{-9}}", "{{9}}", "{{-27}}"],
        answerIndex: 3,
        hints: [
          "Cubing means multiplying {{-3}} by itself three times: {{(-3) * (-3) * (-3)}}.",
          "First {{(-3) * (-3) = +9}}, then multiply by {{-3}} once more.",
        ],
        explanation:
          "{{(-3)^3 = (-3) * (-3) * (-3) = 9 * (-3) = -27}}. An odd power preserves a negative sign, and multiplying by {{3}} instead of cubing gives the common error {{-9}}.",
      },
      {
        id: "algebraic-expressions-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{12x + 18}}.",
        options: [
          "{{3(4x + 6)}}",
          "{{6(2x + 3)}}",
          "{{2(6x + 9)}}",
          "{{6(2x + 18)}}",
        ],
        answerIndex: 1,
        hints: [
          "Find the HIGHEST common factor of {{12}} and {{18}}.",
          "Divide both terms by {{6}} to see what goes inside the bracket.",
        ],
        explanation:
          "The HCF of {{12}} and {{18}} is {{6}}, giving {{6(2x + 3)}}. Both {{3(4x + 6)}} and {{2(6x + 9)}} are only partially factorised because a common factor remains inside the bracket.",
      },
      {
        id: "algebraic-expressions-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{8x^2 - 12x}}.",
        options: [
          "{{4(2x^2 - 3x)}}",
          "{{x(8x - 12)}}",
          "{{4x(2x - 3)}}",
          "{{2x(4x - 6)}}",
        ],
        answerIndex: 2,
        hints: [
          "Take out the HCF of the numbers ({{8}} and {{12}}) AND the highest shared power of {{x}}.",
          "The full HCF is {{4x}} — check nothing common remains inside the bracket.",
        ],
        explanation:
          "The HCF of {{8x^2}} and {{12x}} is {{4x}}, so {{8x^2 - 12x = 4x(2x - 3)}}. All other expressions still have either a number or an {{x}} common to both terms inside the bracket.",
      },
      {
        id: "algebraic-expressions-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{x^2 + 9x + 20}}.",
        options: [
          "{{(x + 4)(x + 5)}}",
          "{{(x + 2)(x + 10)}}",
          "{{(x - 4)(x - 5)}}",
          "{{(x + 1)(x + 20)}}",
        ],
        answerIndex: 0,
        hints: [
          "Find two integers that multiply to {{+20}} and add to {{+9}}.",
          "Check the factor pairs of {{20}}: {{1 * 20}}, {{2 * 10}}, and {{4 * 5}}.",
        ],
        explanation:
          "Since {{4 * 5 = 20}} and {{4 + 5 = 9}}, {{x^2 + 9x + 20 = (x + 4)(x + 5)}}. Using {{2}} and {{10}} gives {{12x}} in the middle, while {{-4}} and {{-5}} gives {{-9x}}.",
      },
      {
        id: "algebraic-expressions-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Make {{x}} the subject of the formula {{y = 3x - 7}}.",
        options: [
          "{{x = (y - 7)/3}}",
          "{{x = y/3 + 7}}",
          "{{x = 3y + 7}}",
          "{{x = (y + 7)/3}}",
        ],
        answerIndex: 3,
        hints: [
          "Undo the operations applied to {{x}} in reverse order: undo {{-7}} first, then undo {{* 3}}.",
          "Add {{7}} to both sides to get {{y + 7 = 3x}}, then divide the WHOLE left-hand side by {{3}}.",
        ],
        explanation:
          "Adding {{7}} gives {{y + 7 = 3x}}, and dividing both sides by {{3}} gives {{x = (y + 7)/3}}. Writing {{y/3 + 7}} forgets to divide the {{7}} by {{3}} as well.",
      },
      {
        id: "algebraic-expressions-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x + 8)^2}}.",
        options: [
          "{{x^2 + 64}}",
          "{{x^2 + 16x + 64}}",
          "{{x^2 + 8x + 64}}",
          "{{x^2 + 16x + 16}}",
        ],
        answerIndex: 1,
        hints: [
          "Rewrite {{(x + 8)^2}} as {{(x + 8)(x + 8)}} before multiplying.",
          "Both the Outer and Inner products equal {{8x}}, and {{8 * 8 = 64}}.",
        ],
        explanation:
          "{{(x + 8)^2 = (x + 8)(x + 8) = x^2 + 8x + 8x + 64 = x^2 + 16x + 64}}. Writing {{x^2 + 64}} drops the middle term, and writing {{x^2 + 8x + 64}} forgets to double the cross-term.",
      },
      {
        id: "algebraic-expressions-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A square has side length {{(x + 5)}} cm. Which expression gives its **area** in {{cm^2}}?",
        options: [
          "{{x^2 + 10x + 25}}",
          "{{x^2 + 25}}",
          "{{4x + 20}}",
          "{{x^2 + 5x + 25}}",
        ],
        answerIndex: 0,
        hints: [
          "Area of a square equals side multiplied by side: {{(x + 5)(x + 5)}}.",
          "Expand all four products and collect {{5x + 5x}}.",
        ],
        explanation:
          "Area {{= (x + 5)^2 = (x + 5)(x + 5) = x^2 + 5x + 5x + 25 = x^2 + 10x + 25}} {{cm^2}}. Note that {{4x + 20}} is the perimeter, while {{x^2 + 25}} mistakenly omits the middle {{10x}} term.",
      },
      {
        id: "algebraic-expressions-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{(2x)^2}} when {{x = -4}}.",
        options: ["{{32}}", "{{-64}}", "{{-32}}", "{{64}}"],
        answerIndex: 3,
        hints: [
          "Evaluate inside the brackets first: multiply {{2}} by {{-4}}.",
          "Then square the result: {{(-8) * (-8)}}.",
        ],
        explanation:
          "Working inside the brackets first gives {{(2 * (-4))^2 = (-8)^2 = 64}}. Getting {{32}} evaluates {{2x^2}} instead of {{(2x)^2}}, and getting {{-64}} forgets that squaring a negative number gives a positive result.",
      },
      {
        id: "algebraic-expressions-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{x^2 - 10x + 21}}.",
        options: [
          "{{(x + 3)(x + 7)}}",
          "{{(x - 3)(x - 7)}}",
          "{{(x - 21)(x + 1)}}",
          "{{(x - 7)(x + 3)}}",
        ],
        answerIndex: 1,
        hints: [
          "Find two integers whose product is {{+21}} and whose sum is {{-10}}.",
          "Because the constant is positive and the {{x}}-term is negative, BOTH integers must be negative.",
        ],
        explanation:
          "{{(-3) * (-7) = +21}} and {{-3 + (-7) = -10}}, so {{x^2 - 10x + 21 = (x - 3)(x - 7)}}. Using {{+3}} and {{+7}} produces {{+10x}} in the middle instead of {{-10x}}.",
      },
      {
        id: "algebraic-expressions-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Make {{x}} the subject of the formula {{m = (x + 4)/3}}.",
        options: [
          "{{x = 3m + 4}}",
          "{{x = 3(m - 4)}}",
          "{{x = 3m - 4}}",
          "{{x = m/3 - 4}}",
        ],
        answerIndex: 2,
        hints: [
          "The division by {{3}} applies to the whole numerator {{(x + 4)}}, so undo {{÷ 3}} first.",
          "Multiply both sides by {{3}} to get {{3m = x + 4}}, then subtract {{4}}.",
        ],
        explanation:
          "Multiplying both sides by {{3}} clears the fraction: {{3m = x + 4}}. Subtracting {{4}} gives {{x = 3m - 4}}. Writing {{x = 3(m - 4)}} reverses the order of operations by subtracting {{4}} before clearing the denominator.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: APPLIED & EXAM PRACTICE
  // ===========================================================================
  {
    id: "algebraic-expressions-m2",
    title: "MCQ Paper 2 — Coefficients, Geometry & Tricky Signs",
    questions: [
      {
        id: "algebraic-expressions-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(2x + 3)(x + 5)}}.",
        options: [
          "{{2x^2 + 8x + 15}}",
          "{{2x^2 + 13x + 15}}",
          "{{2x^2 + 11x + 15}}",
          "{{3x^2 + 13x + 15}}",
        ],
        answerIndex: 1,
        hints: [
          "Draw a 2 × 2 grid with {{2x, +3}} across the top and {{x, +5}} down the side.",
          "Outer gives {{2x * 5 = 10x}} and Inner gives {{3 * x = 3x}}.",
        ],
        explanation:
          "{{(2x + 3)(x + 5) = 2x^2 + 10x + 3x + 15 = 2x^2 + 13x + 15}}. Simply adding {{3 + 5 = 8}} forgets that the {{5}} multiplies {{2x}}, not {{x}}.",
      },
      {
        id: "algebraic-expressions-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(3x - 4)(2x + 1)}}.",
        options: [
          "{{6x^2 + 5x - 4}}",
          "{{6x^2 - 11x - 4}}",
          "{{6x^2 - 5x + 4}}",
          "{{6x^2 - 5x - 4}}",
        ],
        answerIndex: 3,
        hints: [
          "Compute all four products: {{3x(2x)}}, {{3x(1)}}, {{(-4)(2x)}}, and {{(-4)(1)}}.",
          "Combine {{+3x - 8x}} carefully.",
        ],
        explanation:
          "{{(3x - 4)(2x + 1) = 6x^2 + 3x - 8x - 4 = 6x^2 - 5x - 4}}. Mixing up the signs on Outer and Inner leads to {{+5x}} or {{-11x}}.",
      },
      {
        id: "algebraic-expressions-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(4x - 3)^2}}.",
        options: [
          "{{16x^2 - 24x + 9}}",
          "{{16x^2 - 12x + 9}}",
          "{{16x^2 - 9}}",
          "{{4x^2 - 24x + 9}}",
        ],
        answerIndex: 0,
        hints: [
          "Rewrite as {{(4x - 3)(4x - 3)}}.",
          "Both Outer and Inner equal {{-12x}}, and {{4x * 4x = 16x^2}}.",
        ],
        explanation:
          "{{(4x - 3)(4x - 3) = 16x^2 - 12x - 12x + 9 = 16x^2 - 24x + 9}}. Writing {{-12x}} forgets to double the cross-term, and writing {{4x^2}} forgets to square the coefficient {{4}}.",
      },
      {
        id: "algebraic-expressions-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(5x + 2)(5x - 2)}}.",
        options: [
          "{{5x^2 - 4}}",
          "{{25x^2 + 4}}",
          "{{25x^2 - 4}}",
          "{{25x^2 - 20x - 4}}",
        ],
        answerIndex: 2,
        hints: [
          "Recognise the difference of two squares: {{(p + q)(p - q) = p^2 - q^2}}.",
          "Here {{p = 5x}} and {{q = 2}} — remember to square BOTH the {{5}} and the {{x}}.",
        ],
        explanation:
          "{{(5x + 2)(5x - 2) = (5x)^2 - 2^2 = 25x^2 - 4}}. The middle terms {{-10x}} and {{+10x}} cancel, and {{(5x)^2 = 25x^2}}, not {{5x^2}}.",
      },
      {
        id: "algebraic-expressions-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A triangle has base {{(2x + 4)}} cm and perpendicular height {{(x + 3)}} cm. What is its expanded area in {{cm^2}}?",
        options: [
          "{{2x^2 + 10x + 12}}",
          "{{x^2 + 5x + 6}}",
          "{{x^2 + 7x + 12}}",
          "{{2x^2 + 5x + 6}}",
        ],
        answerIndex: 1,
        hints: [
          "Area of a triangle is {{(1/2) * base * height}}.",
          "Halve {{(2x + 4)}} first to get {{(x + 2)}}, then expand {{(x + 2)(x + 3)}}.",
        ],
        explanation:
          "Area {{= (1/2)(2x + 4)(x + 3) = (x + 2)(x + 3) = x^2 + 5x + 6}} {{cm^2}}. Forgetting the {{1/2}} gives {{2x^2 + 10x + 12}}.",
      },
      {
        id: "algebraic-expressions-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A square of side {{(x + 4)}} cm has a smaller square of side {{x}} cm cut away from one corner. Which expression gives the remaining area in {{cm^2}}?",
        options: [
          "{{16}}",
          "{{4x + 16}}",
          "{{2x^2 + 8x + 16}}",
          "{{8x + 16}}",
        ],
        answerIndex: 3,
        hints: [
          "Remaining area = Outer square area minus inner square area: {{(x + 4)^2 - x^2}}.",
          "Expand {{(x + 4)^2}} completely — do not drop the {{8x}} middle term!",
        ],
        explanation:
          "{{(x + 4)^2 - x^2 = (x^2 + 8x + 16) - x^2 = 8x + 16}} {{cm^2}}. Answering {{16}} happens when you wrongly expand {{(x + 4)^2}} as {{x^2 + 16}}.",
      },
      {
        id: "algebraic-expressions-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A rectangular lawn measures {{(2x + 3)}} m by {{(x + 2)}} m. A path of uniform width {{1}} m is built all around the outside. What are the **outer** dimensions of the lawn plus path?",
        options: [
          "{{(2x + 5)}} m by {{(x + 4)}} m",
          "{{(2x + 4)}} m by {{(x + 3)}} m",
          "{{(2x + 5)}} m by {{(x + 3)}} m",
          "{{(2x + 7)}} m by {{(x + 6)}} m",
        ],
        answerIndex: 0,
        hints: [
          "Sketch the lawn with a {{1}} m strip on the left, right, top, AND bottom.",
          "Each side grows by {{1}} m at BOTH ends, so add {{2}} m to the length and {{2}} m to the width.",
        ],
        explanation:
          "A uniform {{1}} m border adds {{1 + 1 = 2}} m to both the length and the width: {{(2x + 3) + 2 = 2x + 5}} m and {{(x + 2) + 2 = x + 4}} m. Adding {{1}} only once gives the common trap {{(2x + 4)}} by {{(x + 3)}}.",
      },
      {
        id: "algebraic-expressions-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{3x^2 - 4x + 1}} when {{x = -2}}.",
        options: ["{{5}}", "{{-19}}", "{{21}}", "{{29}}"],
        answerIndex: 2,
        hints: [
          "Substitute {{(-2)}} inside brackets: {{3(-2)^2 - 4(-2) + 1}}.",
          "Remember {{(-2)^2 = +4}} and {{-4 * (-2) = +8}}.",
        ],
        explanation:
          "{{3(-2)^2 - 4(-2) + 1 = 3(4) + 8 + 1 = 12 + 8 + 1 = 21}}. Writing {{-4(-2) = -8}} produces {{5}}, while writing {{3(-2)^2 = -12}} produces {{-3}} or {{-19}}.",
      },
      {
        id: "algebraic-expressions-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question:
          "Let {{A = (3x)^2}} and {{B = 3x^2}}. When {{x = -2}}, what is the value of {{A - B}}?",
        options: ["{{0}}", "{{24}}", "{{48}}", "{{-24}}"],
        answerIndex: 1,
        hints: [
          "Evaluate {{A = (3 * (-2))^2}} and {{B = 3 * (-2)^2}} separately.",
          "{{A = (-6)^2 = 36}} while {{B = 3 * 4 = 12}}.",
        ],
        explanation:
          "{{A = (3 * (-2))^2 = (-6)^2 = 36}} and {{B = 3 * (-2)^2 = 3 * 4 = 12}}, so {{A - B = 36 - 12 = 24}}. Assuming {{(3x)^2 = 3x^2}} wrongly gives {{0}}.",
      },
      {
        id: "algebraic-expressions-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Evaluate {{4a^2 - b^3}} when {{a = -3}} and {{b = -2}}.",
        options: ["{{44}}", "{{28}}", "{{-28}}", "{{-44}}"],
        answerIndex: 0,
        hints: [
          "Evaluate {{a^2 = (-3)^2 = 9}} and {{b^3 = (-2)^3 = -8}} first.",
          "Now calculate {{4(9) - (-8)}} — subtracting a negative adds!",
        ],
        explanation:
          "{{4(-3)^2 - (-2)^3 = 4(9) - (-8) = 36 + 8 = 44}}. Forgetting the double negative in {{-(-8)}} gives {{36 - 8 = 28}}.",
      },
      {
        id: "algebraic-expressions-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{8x^2 + 6x}} when {{x = -1/2}}.",
        options: ["{{-5}}", "{{5}}", "{{1}}", "{{-1}}"],
        answerIndex: 3,
        hints: [
          "Square the negative fraction carefully: {{(-1/2)^2 = +1/4}}.",
          "Multiply {{8 * (1/4)}} and {{6 * (-1/2)}}, then add the two results.",
        ],
        explanation:
          "{{8(-1/2)^2 + 6(-1/2) = 8(1/4) - 3 = 2 - 3 = -1}}. Treating {{(-1/2)^2}} as {{-1/4}} gives {{-2 - 3 = -5}}.",
      },
      {
        id: "algebraic-expressions-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{15a^3b - 10a^2b^2}}.",
        options: [
          "{{5ab(3a^2 - 2ab)}}",
          "{{5a^2(3ab - 2b^2)}}",
          "{{5a^2b(3a - 2b)}}",
          "{{a^2b(15a - 10b)}}",
        ],
        answerIndex: 2,
        hints: [
          "Find the HCF of {{15}} and {{10}}, the lowest power of {{a}}, and the lowest power of {{b}}.",
          "HCF is {{5a^2b}} — divide each term by {{5a^2b}}.",
        ],
        explanation:
          "The full HCF is {{5a^2b}}, leaving {{3a - 2b}} inside the bracket: {{5a^2b(3a - 2b)}}. Every other choice leaves an extra common factor ({{a}}, {{b}}, or {{5}}) unextracted inside the bracket.",
      },
      {
        id: "algebraic-expressions-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{x^2 - 4x - 21}}.",
        options: [
          "{{(x + 7)(x - 3)}}",
          "{{(x - 7)(x + 3)}}",
          "{{(x - 7)(x - 3)}}",
          "{{(x - 21)(x + 1)}}",
        ],
        answerIndex: 1,
        hints: [
          "Find two integers that multiply to {{-21}} and add to {{-4}}.",
          "Because their sum is negative, the factor with the larger magnitude must be negative.",
        ],
        explanation:
          "{{(-7) * (+3) = -21}} and {{-7 + 3 = -4}}, so {{x^2 - 4x - 21 = (x - 7)(x + 3)}}. Swapping the signs to {{(x + 7)(x - 3)}} expands to {{x^2 + 4x - 21}}.",
      },
      {
        id: "algebraic-expressions-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{x^2 - 81}}.",
        options: [
          "{{(x - 9)^2}}",
          "{{(x + 9)^2}}",
          "{{(x - 81)(x + 1)}}",
          "{{(x + 9)(x - 9)}}",
        ],
        answerIndex: 3,
        hints: [
          "Notice both {{x^2}} and {{81 = 9^2}} are perfect squares separated by a minus sign.",
          "Apply difference of two squares: {{a^2 - b^2 = (a + b)(a - b)}}.",
        ],
        explanation:
          "{{x^2 - 81 = x^2 - 9^2 = (x + 9)(x - 9)}}. Writing {{(x - 9)^2}} is wrong because {{(x - 9)^2 = x^2 - 18x + 81}}.",
      },
      {
        id: "algebraic-expressions-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question:
          "Make {{r}} the subject of the circle area formula {{A = pi r^2}} (where {{r > 0}}).",
        options: [
          "{{r = sqrt(A/pi)}}",
          "{{r = (sqrt(A))/pi}}",
          "{{r = A/(2pi)}}",
          "{{r = sqrt(pi A)}}",
        ],
        answerIndex: 0,
        hints: [
          "What happened to {{r}} LAST when building {{pi r^2}}? It was squared first, THEN multiplied by {{pi}}.",
          "Undo in reverse order: divide by {{pi}} FIRST, then take the square root of the whole fraction.",
        ],
        explanation:
          "Dividing by {{pi}} gives {{r^2 = A/pi}}, and taking the positive square root gives {{r = sqrt(A/pi)}}. Square-rooting only the {{A}} and then dividing by {{pi}} gives the wrong formula {{(sqrt(A))/pi}}.",
      },
      {
        id: "algebraic-expressions-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(3x - 5)(4x - 2)}}.",
        options: [
          "{{12x^2 - 26x - 10}}",
          "{{12x^2 - 14x + 10}}",
          "{{12x^2 - 26x + 10}}",
          "{{12x^2 + 26x + 10}}",
        ],
        answerIndex: 2,
        hints: [
          "Compute all four products: {{3x(4x)}}, {{3x(-2)}}, {{(-5)(4x)}}, and {{(-5)(-2)}}.",
          "Combine {{-6x - 20x = -26x}} and check the sign of {{(-5) * (-2)}}.",
        ],
        explanation:
          "{{(3x - 5)(4x - 2) = 12x^2 - 6x - 20x + 10 = 12x^2 - 26x + 10}}. Writing {{-10}} at the end is a classic sign mistake because multiplying two negatives gives {{+10}}.",
      },
      {
        id: "algebraic-expressions-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A right-angled triangle has base {{(4x + 6)}} cm and perpendicular height {{(2x - 1)}} cm. What is its expanded area in {{cm^2}}?",
        options: [
          "{{4x^2 + 4x - 3}}",
          "{{8x^2 + 8x - 6}}",
          "{{4x^2 - 4x - 3}}",
          "{{4x^2 + 8x - 3}}",
        ],
        answerIndex: 0,
        hints: [
          "Use the triangle area formula {{A = (1/2) * base * height}}.",
          "Halve the even bracket {{(4x + 6)}} to {{(2x + 3)}}, then expand {{(2x + 3)(2x - 1)}}.",
        ],
        explanation:
          "Area {{= (1/2)(4x + 6)(2x - 1) = (2x + 3)(2x - 1) = 4x^2 - 2x + 6x - 3 = 4x^2 + 4x - 3}} {{cm^2}}. Forgetting the factor of {{1/2}} gives {{8x^2 + 8x - 6}}.",
      },
      {
        id: "algebraic-expressions-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{-2x^2 - 5x + 3}} when {{x = -3}}.",
        options: ["{{36}}", "{{-30}}", "{{6}}", "{{0}}"],
        answerIndex: 3,
        hints: [
          "Substitute {{(-3)}} inside brackets: {{-2(-3)^2 - 5(-3) + 3}}.",
          "Square {{-3}} first to get {{9}}, so {{-2(9) = -18}}, and remember {{-5(-3) = +15}}.",
        ],
        explanation:
          "{{-2(-3)^2 - 5(-3) + 3 = -2(9) + 15 + 3 = -18 + 15 + 3 = 0}}. Writing {{-2(-3)^2 = +18}} gives {{36}}, while writing {{-5(-3) = -15}} gives {{-30}}.",
      },
      {
        id: "algebraic-expressions-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{x^2 + 2x - 35}}.",
        options: [
          "{{(x - 7)(x + 5)}}",
          "{{(x + 7)(x + 5)}}",
          "{{(x + 7)(x - 5)}}",
          "{{(x - 7)(x - 5)}}",
        ],
        answerIndex: 2,
        hints: [
          "Find two integers that multiply to {{-35}} and add to {{+2}}.",
          "Since the product is negative and the sum is positive, the factor with larger magnitude is positive.",
        ],
        explanation:
          "{{(+7) * (-5) = -35}} and {{7 + (-5) = +2}}, so {{x^2 + 2x - 35 = (x + 7)(x - 5)}}. Swapping the signs to {{(x - 7)(x + 5)}} gives {{-2x}} instead of {{+2x}}.",
      },
      {
        id: "algebraic-expressions-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Make {{h}} the subject of the cylinder volume formula {{V = pi r^2 h}}.",
        options: [
          "{{h = V - pi r^2}}",
          "{{h = V/(pi r^2)}}",
          "{{h = sqrt(V/(pi r))}}",
          "{{h = (pi r^2)/V}}",
        ],
        answerIndex: 1,
        hints: [
          "Notice that {{h}} is NOT squared — it is simply multiplied by {{pi r^2}}.",
          "Divide both sides by the entire coefficient {{pi r^2}}.",
        ],
        explanation:
          "Because {{h}} is multiplied by {{pi r^2}}, dividing both sides by {{pi r^2}} isolates {{h = V/(pi r^2)}}. Taking a square root to get {{sqrt(V/(pi r))}} is a common trap triggered by seeing {{r^2}} even though {{h}} is linear.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: MASTERY, REASONING & STRETCH
  // ===========================================================================
  {
    id: "algebraic-expressions-m3",
    title: "MCQ Paper 3 — Mastery, Identities & Two-Step Rearranging",
    questions: [
      {
        id: "algebraic-expressions-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x + 5)^2 - (x + 2)(x + 8)}}.",
        options: ["{{41}}", "{{20x + 9}}", "{{9}}", "{{-9}}"],
        answerIndex: 2,
        hints: [
          "Expand both products separately first, keeping brackets around the second result.",
          "{{(x^2 + 10x + 25) - (x^2 + 10x + 16)}} — watch both {{x^2}} and {{10x}} cancel!",
        ],
        explanation:
          "{{(x^2 + 10x + 25) - (x^2 + 10x + 16) = x^2 + 10x + 25 - x^2 - 10x - 16 = 9}}. Forgetting to flip the sign on {{+16}} wrongly gives {{25 + 16 = 41}}.",
      },
      {
        id: "algebraic-expressions-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(2x - 3)(x + 4) - (x - 5)(x + 2)}}.",
        options: [
          "{{x^2 + 8x - 2}}",
          "{{x^2 + 2x - 22}}",
          "{{x^2 + 8x - 22}}",
          "{{3x^2 + 2x - 2}}",
        ],
        answerIndex: 0,
        hints: [
          "Expand {{(2x - 3)(x + 4) = 2x^2 + 5x - 12}} and {{(x - 5)(x + 2) = x^2 - 3x - 10}}.",
          "Wrap the second quadratic in brackets before subtracting: {{(2x^2 + 5x - 12) - (x^2 - 3x - 10)}}.",
          "Flip EVERY sign inside the subtracted bracket: {{-x^2 + 3x + 10}}.",
        ],
        explanation:
          "{{(2x^2 + 5x - 12) - (x^2 - 3x - 10) = 2x^2 + 5x - 12 - x^2 + 3x + 10 = x^2 + 8x - 2}}. Failing to negate {{-3x}} and {{-10}} gives {{x^2 + 2x - 22}}.",
      },
      {
        id: "algebraic-expressions-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question:
          "For all values of {{x}}, {{(x + p)(x - 6) = x^2 - 2x - 24}}. What is the value of {{p}}?",
        options: ["{{-4}}", "{{-8}}", "{{8}}", "{{4}}"],
        answerIndex: 3,
        hints: [
          "Expand the left-hand side in terms of {{p}}: {{x^2 + (p - 6)x - 6p}}.",
          "Match either the {{x}}-coefficient ({{p - 6 = -2}}) or the constant ({{-6p = -24}}).",
        ],
        explanation:
          "Comparing coefficients gives {{p - 6 = -2}}, so {{p = 4}}. Checking the constant term confirms {{4 * (-6) = -24}}.",
      },
      {
        id: "algebraic-expressions-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "expanding-double-brackets",
        question:
          "Using the difference of two squares identity, what is the exact value of {{103^2 - 97^2}}?",
        options: ["{{600}}", "{{1200}}", "{{360}}", "{{2400}}"],
        answerIndex: 1,
        hints: [
          "Write {{a^2 - b^2 = (a + b)(a - b)}} with {{a = 103}} and {{b = 97}}.",
          "Compute {{(103 + 97) * (103 - 97)}} mentally.",
        ],
        explanation:
          "{{103^2 - 97^2 = (103 + 97)(103 - 97) = 200 * 6 = 1200}}. Computing {{100 * 6 = 600}} halves the sum {{103 + 97 = 200}} by mistake.",
      },
      {
        id: "algebraic-expressions-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "An L-shape is formed by cutting a rectangle {{(x - 2)}} cm by {{3}} cm out of a larger rectangle {{(2x + 1)}} cm by {{(x + 4)}} cm. What is the area of the L-shape in {{cm^2}}?",
        options: [
          "{{2x^2 + 6x + 10}}",
          "{{2x^2 + 6x - 2}}",
          "{{2x^2 + 12x + 10}}",
          "{{2x^2 + 6x - 10}}",
        ],
        answerIndex: 0,
        hints: [
          "Find the large rectangle area: {{(2x + 1)(x + 4) = 2x^2 + 9x + 4}}.",
          "Find the cutout area: {{3(x - 2) = 3x - 6}}.",
          "Subtract with brackets: {{(2x^2 + 9x + 4) - (3x - 6)}}.",
        ],
        explanation:
          "Outer area is {{2x^2 + 9x + 4}} and cutout area is {{3x - 6}}. Subtracting gives {{2x^2 + 9x + 4 - 3x + 6 = 2x^2 + 6x + 10}} {{cm^2}}. Forgetting to flip {{-6}} to {{+6}} produces {{2x^2 + 6x - 2}}.",
      },
      {
        id: "algebraic-expressions-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A square of side {{(x + 3)}} cm has the same perimeter as a rectangle of length {{(x + 5)}} cm and width {{w}} cm. Express {{w}} in terms of {{x}}.",
        options: ["{{x - 1}}", "{{x + 3}}", "{{x + 1}}", "{{2x + 1}}"],
        answerIndex: 2,
        hints: [
          "The square's perimeter is {{4(x + 3) = 4x + 12}}, so its semi-perimeter (length + width) is {{2x + 6}}.",
          "Set {{(x + 5) + w = 2x + 6}} and solve for {{w}}.",
        ],
        explanation:
          "The square has perimeter {{4(x + 3) = 4x + 12}}, so the rectangle's length plus width is half of that: {{2x + 6}}. Subtracting the length gives {{w = (2x + 6) - (x + 5) = x + 1}}.",
      },
      {
        id: "algebraic-expressions-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "A rectangular picture of width {{w}} cm and height {{h}} cm is placed inside a uniform border of width {{2}} cm on all four sides. By how many cm does the **outer perimeter** exceed the **inner perimeter**?",
        options: ["{{8}} cm", "{{16}} cm", "{{4}} cm", "{{12}} cm"],
        answerIndex: 1,
        hints: [
          "The outer dimensions are {{(w + 4)}} cm and {{(h + 4)}} cm (add {{2}} cm to BOTH ends of each side).",
          "Calculate {{2((w + 4) + (h + 4)) - 2(w + h)}}.",
        ],
        explanation:
          "Outer perimeter {{= 2(w + 4 + h + 4) = 2w + 2h + 16}}, while inner perimeter {{= 2w + 2h}}. The difference is always {{16}} cm regardless of {{w}} and {{h}}. Answering {{8}} cm comes from adding {{2}} cm only once per dimension.",
      },
      {
        id: "algebraic-expressions-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Which statement is ALWAYS true when {{x}} is any negative number?",
        options: [
          "{{(-x)^2}} is negative",
          "{{-x^2}} is positive",
          "{{(-x)^3}} is negative",
          "{{x^3}} is negative",
        ],
        answerIndex: 3,
        hints: [
          "Test a concrete negative number such as {{x = -2}} in every option.",
          "Check carefully: if {{x = -2}}, then {{-x = +2}}!",
        ],
        explanation:
          "For any negative {{x}}, cubing multiplies three negatives so {{x^3}} is always negative. Meanwhile {{-x}} is positive, so {{(-x)^2}} and {{(-x)^3}} are both positive, and {{-x^2 = -(x^2)}} is always negative.",
      },
      {
        id: "algebraic-expressions-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "evaluating-expressions",
        question:
          "Find the value of {{(2p^2 - q^3)/(p - q)}} when {{p = -2}} and {{q = -1}}.",
        options: ["{{9}}", "{{-7}}", "{{-9}}", "{{7}}"],
        answerIndex: 2,
        hints: [
          "Substitute with brackets: numerator is {{2(-2)^2 - (-1)^3}} and denominator is {{(-2) - (-1)}}.",
          "Remember {{(-1)^3 = -1}}, so subtracting it adds {{1}}.",
          "Numerator is {{8 - (-1) = 9}} and denominator is {{-2 + 1 = -1}}.",
        ],
        explanation:
          "Numerator {{= 2(-2)^2 - (-1)^3 = 2(4) - (-1) = 8 + 1 = 9}}. Denominator {{= -2 - (-1) = -2 + 1 = -1}}. Dividing gives {{9 / (-1) = -9}}. Dropping the double negative on {{-(-1)}} gives {{7 / (-1) = -7}}.",
      },
      {
        id: "algebraic-expressions-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{9x^2 - 16y^2}}.",
        options: [
          "{{(9x + 16y)(9x - 16y)}}",
          "{{(3x + 4y)(3x - 4y)}}",
          "{{(3x - 4y)^2}}",
          "{{(3x + 8y)(3x - 2y)}}",
        ],
        answerIndex: 1,
        hints: [
          "Rewrite each term as a square: {{9x^2 = (3x)^2}} and {{16y^2 = (4y)^2}}.",
          "Apply the difference of two squares: {{a^2 - b^2 = (a + b)(a - b)}}.",
        ],
        explanation:
          "{{9x^2 - 16y^2 = (3x)^2 - (4y)^2 = (3x + 4y)(3x - 4y)}}. Forgetting to square-root {{9}} and {{16}} produces the distractor {{(9x + 16y)(9x - 16y)}}.",
      },
      {
        id: "algebraic-expressions-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{3x^2 - 27}}.",
        options: [
          "{{3(x + 3)(x - 3)}}",
          "{{3(x^2 - 9)}}",
          "{{(3x + 9)(x - 3)}}",
          "{{3(x - 3)^2}}",
        ],
        answerIndex: 0,
        hints: [
          "ALWAYS take out the highest common factor first: pull out {{3}}.",
          "Look at what stays inside the bracket: {{x^2 - 9}} is a difference of two squares!",
        ],
        explanation:
          "First take out the common factor {{3}} to get {{3(x^2 - 9)}}, then factorise the difference of two squares: {{3(x + 3)(x - 3)}}. Stopping at {{3(x^2 - 9)}} or leaving {{3}} inside {{(3x + 9)}} is not completely factorised.",
      },
      {
        id: "algebraic-expressions-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{2x^2 + 10x + 12}}.",
        options: [
          "{{2(x^2 + 5x + 6)}}",
          "{{(2x + 4)(x + 3)}}",
          "{{2(x + 1)(x + 6)}}",
          "{{2(x + 2)(x + 3)}}",
        ],
        answerIndex: 3,
        hints: [
          "Pull out the numerical common factor {{2}} from all three terms first.",
          "Then factorise the monic quadratic {{x^2 + 5x + 6}}.",
        ],
        explanation:
          "Factor out {{2}} first: {{2(x^2 + 5x + 6)}}. Since {{2 * 3 = 6}} and {{2 + 3 = 5}}, this becomes {{2(x + 2)(x + 3)}}. Note {{(2x + 4)(x + 3)}} is incomplete because {{2x + 4}} still shares a factor of {{2}}.",
      },
      {
        id: "algebraic-expressions-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question:
          "Make {{v}} the subject of the kinetic energy formula {{E = (1/2)mv^2}} (where {{v > 0}}).",
        options: [
          "{{v = sqrt((2E)/m)}}",
          "{{v = sqrt(E/(2m))}}",
          "{{v = (2sqrt(E))/m}}",
          "{{v = (2E)/m^2}}",
        ],
        answerIndex: 0,
        hints: [
          "Clear the fraction {{1/2}} first by multiplying both sides by {{2}}: {{2E = mv^2}}.",
          "Divide both sides by {{m}}, then take the square root of the whole expression.",
        ],
        explanation:
          "Multiply by {{2}} to get {{2E = mv^2}}, divide by {{m}} to get {{v^2 = (2E)/m}}, then square-root: {{v = sqrt((2E)/m)}}. Dividing by {{2}} instead of multiplying gives {{sqrt(E/(2m))}}.",
      },
      {
        id: "algebraic-expressions-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Make {{x}} the subject of {{y = 3x + kx - 4}}.",
        options: [
          "{{x = (y - 4)/(3 + k)}}",
          "{{x = (y + 4)/(3k)}}",
          "{{x = (y + 4)/(3 + k)}}",
          "{{x = (y + 4 - kx)/3}}",
        ],
        answerIndex: 2,
        hints: [
          "Add {{4}} to both sides so all {{x}}-terms are isolated on the right.",
          "Factorise {{x}} out of {{3x + kx}} before dividing.",
        ],
        explanation:
          "Add {{4}}: {{y + 4 = 3x + kx}}. Factorise {{x}}: {{y + 4 = x(3 + k)}}. Divide by {{(3 + k)}}: {{x = (y + 4)/(3 + k)}}. Writing {{(y + 4 - kx)/3}} leaves {{x}} on both sides, so {{x}} is not yet the subject.",
      },
      {
        id: "algebraic-expressions-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Make {{x}} the subject of {{a(x + 2) = bx + 5}}.",
        options: [
          "{{x = (5 + 2a)/(a - b)}}",
          "{{x = (5 - 2a)/(a - b)}}",
          "{{x = (5 - 2a)/(a + b)}}",
          "{{x = (5 - 2)/(a - b)}}",
        ],
        answerIndex: 1,
        hints: [
          "Expand the bracket on the left-hand side first: {{ax + 2a = bx + 5}}.",
          "Collect all {{x}}-terms on the left and non-{{x}} terms on the right: {{ax - bx = 5 - 2a}}.",
          "Factorise {{x}} out of {{ax - bx}}, then divide by {{(a - b)}}.",
        ],
        explanation:
          "Expanding gives {{ax + 2a = bx + 5}}. Collecting {{x}}-terms gives {{ax - bx = 5 - 2a}}, factorising out {{x}} gives {{(a - b)x = 5 - 2a}}, and dividing gives {{x = (5 - 2a)/(a - b)}}. Forgetting to multiply {{2}} by {{a}} gives the wrong numerator {{5 - 2}}.",
      },
      {
        id: "algebraic-expressions-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{3(x - 2)^2 - (x + 1)(x - 4)}}.",
        options: [
          "{{2x^2 - 15x + 8}}",
          "{{2x^2 - 9x + 8}}",
          "{{2x^2 + 3x + 16}}",
          "{{2x^2 - 9x + 16}}",
        ],
        answerIndex: 3,
        hints: [
          "Expand {{(x - 2)^2 = x^2 - 4x + 4}} first, then multiply every term by {{3}}.",
          "Expand {{(x + 1)(x - 4) = x^2 - 3x - 4}} and keep brackets around it when subtracting.",
          "Flip EVERY sign inside {{- (x^2 - 3x - 4)}} to get {{-x^2 + 3x + 4}}.",
        ],
        explanation:
          "{{3(x^2 - 4x + 4) - (x^2 - 3x - 4) = 3x^2 - 12x + 12 - x^2 + 3x + 4 = 2x^2 - 9x + 16}}. Forgetting to negate {{-3x}} and {{-4}} gives {{2x^2 - 15x + 8}}, while dropping the middle term of {{(x - 2)^2}} yields {{2x^2 + 3x + 16}}.",
      },
      {
        id: "algebraic-expressions-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "A rectangular sheet of card measures {{(3x + 4)}} cm by {{(2x + 1)}} cm. A square of side {{x}} cm is cut out from each of the two top corners. Which expression gives the remaining area in {{cm^2}}?",
        options: [
          "{{4x^2 + 11x + 4}}",
          "{{5x^2 + 11x + 4}}",
          "{{4x^2 + 11x - 4}}",
          "{{2x^2 + 11x + 4}}",
        ],
        answerIndex: 0,
        hints: [
          "Find the full area of the rectangular sheet by expanding {{(3x + 4)(2x + 1)}}.",
          "TWO squares of side {{x}} cm are removed, so subtract {{2x^2}} from the full area.",
        ],
        explanation:
          "Full card area {{= (3x + 4)(2x + 1) = 6x^2 + 3x + 8x + 4 = 6x^2 + 11x + 4}}. Subtracting both corner squares ({{2x^2}}) gives {{4x^2 + 11x + 4}} {{cm^2}}. Subtracting only one corner square gives the trap {{5x^2 + 11x + 4}}.",
      },
      {
        id: "algebraic-expressions-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "evaluating-expressions",
        question: "Evaluate {{(-2x)^3 + 4x^2 - (-5)^0}} when {{x = -1}}.",
        options: ["{{-5}}", "{{13}}", "{{11}}", "{{3}}"],
        answerIndex: 2,
        hints: [
          "Compute inside the first bracket carefully: {{-2 * (-1) = +2}}, then cube {{2}}.",
          "Remember {{(-1)^2 = +1}} and ANY non-zero number raised to the power {{0}} equals {{1}}.",
          "Combine {{8 + 4 - 1}} carefully without cancelling the minus in front of {{(-5)^0}}.",
        ],
        explanation:
          "At {{x = -1}}: {{(-2(-1))^3 = 2^3 = 8}}, {{4(-1)^2 = 4(1) = 4}}, and {{(-5)^0 = 1}}, giving {{8 + 4 - 1 = 11}}. Treating {{-(-5)^0}} as {{+1}} wrongly produces {{13}}, while keeping a negative sign inside {{(-2x)^3}} gives {{-5}}.",
      },
      {
        id: "algebraic-expressions-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{27x^3 - 9x^2 + 3x}} when {{x = -1/3}}.",
        options: ["{{-1}}", "{{1}}", "{{-5}}", "{{-3}}"],
        answerIndex: 3,
        hints: [
          "Evaluate each power of {{-1/3}}: {{(-1/3)^3 = -1/27}} and {{(-1/3)^2 = +1/9}}.",
          "Multiply each term: {{27(-1/27) = -1}}, {{-9(1/9) = -1}}, and {{3(-1/3) = -1}}.",
        ],
        explanation:
          "{{27(-1/27) - 9(1/9) + 3(-1/3) = -1 - 1 - 1 = -3}}. Treating {{(-1/3)^3}} as positive or turning {{-9(1/9)}} into {{+1}} produces the distractor {{-1}}.",
      },
      {
        id: "algebraic-expressions-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Make {{x}} the subject of {{m = (2x + 3)/(x + 1)}}.",
        options: [
          "{{x = (3 + m)/(m - 2)}}",
          "{{x = (3 - m)/(m - 2)}}",
          "{{x = (3 - m)/(m + 2)}}",
          "{{x = 2/(m - 2)}}",
        ],
        answerIndex: 1,
        hints: [
          "Multiply both sides by {{(x + 1)}} and expand: {{mx + m = 2x + 3}}.",
          "Collect all {{x}}-terms on the left and other terms on the right: {{mx - 2x = 3 - m}}.",
          "Factorise {{x}} out of {{mx - 2x}}, then divide by {{(m - 2)}}.",
        ],
        explanation:
          "Clearing the denominator gives {{mx + m = 2x + 3}}, collecting {{x}}-terms gives {{x(m - 2) = 3 - m}}, and dividing gives {{x = (3 - m)/(m - 2)}}. Forgetting to multiply the {{1}} by {{m}} leads to the trap {{2/(m - 2)}}.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: BRACKETS, SHAPES & NEGATIVE POWERS
  // ===========================================================================
  {
    id: "algebraic-expressions-m4",
    title: "MCQ Paper 4 — Brackets, Shapes & Negative Powers",
    questions: [
      {
        id: "algebraic-expressions-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x + 2)(x + 9)}}.",
        options: [
          "{{x^2 + 18x + 11}}",
          "{{x^2 + 11x + 11}}",
          "{{x^2 + 11x + 18}}",
          "{{x^2 + 7x + 18}}",
        ],
        answerIndex: 2,
        hints: [
          "The {{x}}-coefficient is the sum {{2 + 9}}, and the constant is the product {{2 * 9}}.",
          "Collect {{9x + 2x}} and multiply {{2 * 9}}.",
        ],
        explanation:
          "{{(x + 2)(x + 9) = x^2 + 9x + 2x + 18 = x^2 + 11x + 18}}. Swapping sum and product produces {{x^2 + 18x + 11}}, while adding instead of multiplying for the constant gives {{x^2 + 11x + 11}}.",
      },
      {
        id: "algebraic-expressions-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x - 8)(x + 3)}}.",
        options: [
          "{{x^2 - 5x - 24}}",
          "{{x^2 + 5x - 24}}",
          "{{x^2 - 11x - 24}}",
          "{{x^2 - 5x + 24}}",
        ],
        answerIndex: 0,
        hints: [
          "Attach the minus sign permanently to the {{8}}: compute {{x(3)}} and {{(-8)(x)}}.",
          "Combine {{+3x - 8x = -5x}} and compute {{(-8)(+3)}}.",
        ],
        explanation:
          "{{(x - 8)(x + 3) = x^2 + 3x - 8x - 24 = x^2 - 5x - 24}}. Reversing the middle sign gives {{+5x}}, and forgetting that a negative times a positive is negative gives {{+24}}.",
      },
      {
        id: "algebraic-expressions-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(2x - 7)(3x + 2)}}.",
        options: [
          "{{6x^2 + 17x - 14}}",
          "{{6x^2 - 25x - 14}}",
          "{{6x^2 - 17x + 14}}",
          "{{6x^2 - 17x - 14}}",
        ],
        answerIndex: 3,
        hints: [
          "Multiply Outer {{2x(2) = 4x}} and Inner {{(-7)(3x) = -21x}}.",
          "Combine {{+4x - 21x}} and find {{(-7)(2)}}.",
        ],
        explanation:
          "{{(2x - 7)(3x + 2) = 6x^2 + 4x - 21x - 14 = 6x^2 - 17x - 14}}. Adding {{-21}} and {{-4}} by mistake produces {{-25x}}, while flipping the sign of {{+4x - 21x}} gives {{+17x}}.",
      },
      {
        id: "algebraic-expressions-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(3x + 5)^2}}.",
        options: [
          "{{9x^2 + 25}}",
          "{{9x^2 + 30x + 25}}",
          "{{9x^2 + 15x + 25}}",
          "{{3x^2 + 30x + 25}}",
        ],
        answerIndex: 1,
        hints: [
          "Rewrite {{(3x + 5)^2}} as {{(3x + 5)(3x + 5)}}.",
          "Square BOTH {{3}} and {{x}} for {{9x^2}}, and add BOTH cross-terms: {{15x + 15x}}.",
        ],
        explanation:
          "{{(3x + 5)(3x + 5) = 9x^2 + 15x + 15x + 25 = 9x^2 + 30x + 25}}. Missing the middle term gives {{9x^2 + 25}}, forgetting to double {{15x}} gives {{9x^2 + 15x + 25}}, and failing to square {{3}} gives {{3x^2 + 30x + 25}}.",
      },
      {
        id: "algebraic-expressions-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(6x - 5)(6x + 5)}}.",
        options: [
          "{{36x^2 - 25}}",
          "{{6x^2 - 25}}",
          "{{36x^2 + 25}}",
          "{{36x^2 - 60x - 25}}",
        ],
        answerIndex: 0,
        hints: [
          "Spot the difference of two squares: {{(p - q)(p + q) = p^2 - q^2}}.",
          "Compute {{(6x)^2 = 36x^2}} and subtract {{5^2 = 25}}.",
        ],
        explanation:
          "{{(6x - 5)(6x + 5) = (6x)^2 - 5^2 = 36x^2 - 25}} because {{+30x - 30x = 0}}. Writing {{6x^2 - 25}} forgets to square the coefficient {{6}}.",
      },
      {
        id: "algebraic-expressions-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "geometric-algebra",
        question:
          "A rectangle has length {{(4x - 1)}} cm and width {{(2x + 3)}} cm. Which expression gives its **perimeter** in cm?",
        options: [
          "{{6x + 2}}",
          "{{12x + 2}}",
          "{{8x^2 + 10x - 3}}",
          "{{12x + 4}}",
        ],
        answerIndex: 3,
        hints: [
          "Add length and width first: {{(4x - 1) + (2x + 3) = 6x + 2}}.",
          "Multiply the ENTIRE sum by {{2}} to include all four sides.",
        ],
        explanation:
          "Perimeter {{= 2((4x - 1) + (2x + 3)) = 2(6x + 2) = 12x + 4}} cm. Leaving {{6x + 2}} counts only two sides, {{12x + 2}} forgets to double the {{+2}}, and {{8x^2 + 10x - 3}} is the area.",
      },
      {
        id: "algebraic-expressions-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A rectangular flowerbed measures {{(3x - 2)}} m by {{(x + 6)}} m. Which expression gives its **area** in {{m^2}}?",
        options: [
          "{{3x^2 + 20x - 12}}",
          "{{3x^2 - 16x - 12}}",
          "{{3x^2 + 16x - 12}}",
          "{{8x + 8}}",
        ],
        answerIndex: 2,
        hints: [
          "Multiply length by width: {{(3x - 2)(x + 6)}}.",
          "Combine Outer {{+18x}} and Inner {{-2x}} carefully.",
        ],
        explanation:
          "Area {{= (3x - 2)(x + 6) = 3x^2 + 18x - 2x - 12 = 3x^2 + 16x - 12}} {{m^2}}. Adding {{18x + 2x}} produces {{20x}}, while {{8x + 8}} is the perimeter.",
      },
      {
        id: "algebraic-expressions-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A triangle has base {{(4x - 2)}} cm and perpendicular height {{(x + 7)}} cm. Which expression gives its area in {{cm^2}}?",
        options: [
          "{{4x^2 + 26x - 14}}",
          "{{2x^2 + 13x - 7}}",
          "{{2x^2 + 15x - 7}}",
          "{{2x^2 + 13x + 7}}",
        ],
        answerIndex: 1,
        hints: [
          "Triangle area is {{(1/2) * base * height}}.",
          "Halve {{(4x - 2)}} first to get {{(2x - 1)}}, then expand {{(2x - 1)(x + 7)}}.",
        ],
        explanation:
          "Area {{= (1/2)(4x - 2)(x + 7) = (2x - 1)(x + 7) = 2x^2 + 14x - x - 7 = 2x^2 + 13x - 7}} {{cm^2}}. Forgetting to multiply by {{1/2}} gives {{4x^2 + 26x - 14}}.",
      },
      {
        id: "algebraic-expressions-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "An L-shape is made by joining two non-overlapping rectangles: one measuring {{(x + 4)}} cm by {{x}} cm, and the other measuring {{3}} cm by {{(x + 2)}} cm. What is the total area of the L-shape in {{cm^2}}?",
        options: [
          "{{x^2 + 7x + 6}}",
          "{{x^2 + 7x + 2}}",
          "{{x^2 + 4x + 6}}",
          "{{2x^2 + 7x + 6}}",
        ],
        answerIndex: 0,
        hints: [
          "Use Split and Add: find each rectangle's area separately, then add them.",
          "Expand {{x(x + 4) = x^2 + 4x}} and {{3(x + 2) = 3x + 6}}.",
        ],
        explanation:
          "Total area {{= x(x + 4) + 3(x + 2) = x^2 + 4x + 3x + 6 = x^2 + 7x + 6}} {{cm^2}}. Forgetting to multiply the {{2}} inside {{3(x + 2)}} by {{3}} gives the common error {{x^2 + 7x + 2}}.",
      },
      {
        id: "algebraic-expressions-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "A rectangular mirror of length {{(2x + 5)}} cm and width {{(x + 3)}} cm is mounted in a uniform wooden frame of width {{2}} cm all the way around it. What is the **area of the wooden frame alone** in {{cm^2}}?",
        options: [
          "{{6x + 20}}",
          "{{12x + 32}}",
          "{{12x + 48}}",
          "{{12x + 78}}",
        ],
        answerIndex: 2,
        hints: [
          "A {{2}} cm border on ALL FOUR sides adds {{4}} cm to each dimension: outer dimensions are {{(2x + 9)}} cm by {{(x + 7)}} cm.",
          "Expand outer area {{(2x + 9)(x + 7)}} and inner area {{(2x + 5)(x + 3)}}.",
          "Subtract the inner area from the outer area carefully.",
        ],
        explanation:
          "Outer area {{= (2x + 9)(x + 7) = 2x^2 + 23x + 63}} and inner area {{= (2x + 5)(x + 3) = 2x^2 + 11x + 15}}. Subtracting gives {{12x + 48}} {{cm^2}}. Adding {{2}} cm only once per dimension gives {{6x + 20}}, and forgetting the four corner squares gives {{12x + 32}}.",
      },
      {
        id: "algebraic-expressions-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{5x^2}} when {{x = -2}}.",
        options: ["{{-20}}", "{{20}}", "{{100}}", "{{-100}}"],
        answerIndex: 1,
        hints: [
          "Substitute {{(-2)}} inside brackets and apply the index BEFORE multiplying by {{5}}.",
          "Evaluate {{5 * (-2)^2 = 5 * 4}}.",
        ],
        explanation:
          "{{5x^2 = 5(-2)^2 = 5 * 4 = 20}}. Multiplying first to compute {{(5 * (-2))^2 = 100}} evaluates {{(5x)^2}} instead, while dropping brackets on {{(-2)^2}} gives {{-20}}.",
      },
      {
        id: "algebraic-expressions-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{x^4 - x^3}} when {{x = -2}}.",
        options: ["{{8}}", "{{-8}}", "{{-24}}", "{{24}}"],
        answerIndex: 3,
        hints: [
          "An even power of a negative number is positive, and an odd power is negative.",
          "Evaluate {{(-2)^4 = +16}} and {{(-2)^3 = -8}}, then compute {{16 - (-8)}}.",
        ],
        explanation:
          "{{(-2)^4 - (-2)^3 = 16 - (-8) = 16 + 8 = 24}}. Forgetting the double negative in {{-(-8)}} gives {{16 - 8 = 8}}, while mis-evaluating {{(-2)^4}} as {{-16}} gives {{-8}} or {{-24}}.",
      },
      {
        id: "algebraic-expressions-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Evaluate {{2a^2 - 3ab - b^2}} when {{a = -3}} and {{b = -2}}.",
        options: ["{{-4}}", "{{4}}", "{{32}}", "{{40}}"],
        answerIndex: 0,
        hints: [
          "Substitute both values in brackets: {{2(-3)^2 - 3(-3)(-2) - (-2)^2}}.",
          "Track every sign: {{(-3)(-2) = +6}}, so {{-3(6) = -18}}, and {{-(-2)^2 = -(4) = -4}}.",
        ],
        explanation:
          "{{2(-3)^2 - 3(-3)(-2) - (-2)^2 = 2(9) - 3(6) - 4 = 18 - 18 - 4 = -4}}. Writing {{-(-2)^2 = +4}} gives {{+4}}, while mishandling the three minus signs in {{-3(-3)(-2)}} produces {{32}}.",
      },
      {
        id: "algebraic-expressions-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{16x^2 + 4x - 5}} when {{x = -1/4}}.",
        options: ["{{-7}}", "{{-3}}", "{{-5}}", "{{-2}}"],
        answerIndex: 2,
        hints: [
          "Square both numerator and denominator of {{-1/4}}: {{(-1/4)^2 = +1/16}}.",
          "Compute {{16(1/16) + 4(-1/4) - 5}}.",
        ],
        explanation:
          "{{16(-1/4)^2 + 4(-1/4) - 5 = 16(1/16) - 1 - 5 = 1 - 1 - 5 = -5}}. Treating {{(-1/4)^2}} as {{-1/16}} gives {{-7}}, while forgetting to square the denominator {{4}} produces {{-2}}.",
      },
      {
        id: "algebraic-expressions-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "evaluating-expressions",
        question: "Compare {{P = -6^0}} and {{Q = (-6)^0}}. What is the value of {{Q - P}}?",
        options: ["{{0}}", "{{-2}}", "{{1}}", "{{2}}"],
        answerIndex: 3,
        hints: [
          "By BIDMAS, the power {{0}} binds tighter than a leading minus sign.",
          "Evaluate {{P = -(6^0) = -1}} and {{Q = (-6)^0 = 1}}, then calculate {{Q - P}}.",
        ],
        explanation:
          "Any non-zero base to the power {{0}} equals {{1}}, so {{Q = (-6)^0 = 1}}, whereas {{P = -(6^0) = -1}}. Hence {{Q - P = 1 - (-1) = 2}}. Assuming {{-6^0 = 1}} wrongly produces {{0}}.",
      },
      {
        id: "algebraic-expressions-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{20x^3y^2 - 15x^2y^3}}.",
        options: [
          "{{5xy(4x^2y - 3xy^2)}}",
          "{{5x^2y^2(4x - 3y)}}",
          "{{5x^2y(4xy - 3y^2)}}",
          "{{x^2y^2(20x - 15y)}}",
        ],
        answerIndex: 1,
        hints: [
          "Find the HCF of {{20}} and {{15}}, the lowest power of {{x}}, and the lowest power of {{y}}.",
          "Pull out {{5x^2y^2}} and verify nothing common remains inside the bracket.",
        ],
        explanation:
          "The full HCF is {{5x^2y^2}}, leaving {{4x - 3y}} inside the bracket: {{5x^2y^2(4x - 3y)}}. Every other choice leaves an unextracted common factor ({{5}}, {{x}}, or {{y}}) inside the bracket.",
      },
      {
        id: "algebraic-expressions-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{x^2 - 6x - 27}}.",
        options: [
          "{{(x - 9)(x + 3)}}",
          "{{(x + 9)(x - 3)}}",
          "{{(x - 9)(x - 3)}}",
          "{{(x - 27)(x + 1)}}",
        ],
        answerIndex: 0,
        hints: [
          "Find two integers multiplying to {{-27}} and adding to {{-6}}.",
          "Because the sum is negative, the factor with the larger magnitude is negative.",
        ],
        explanation:
          "{{(-9) * (+3) = -27}} and {{-9 + 3 = -6}}, so {{x^2 - 6x - 27 = (x - 9)(x + 3)}}. Swapping the signs to {{(x + 9)(x - 3)}} gives {{+6x}} instead of {{-6x}}.",
      },
      {
        id: "algebraic-expressions-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{49a^2 - 36b^2}}.",
        options: [
          "{{(49a + 36b)(49a - 36b)}}",
          "{{(7a - 6b)^2}}",
          "{{(7a + 6b)(7a - 6b)}}",
          "{{(7a + 9b)(7a - 4b)}}",
        ],
        answerIndex: 2,
        hints: [
          "Write each term as a perfect square: {{49a^2 = (7a)^2}} and {{36b^2 = (6b)^2}}.",
          "Apply difference of two squares: {{p^2 - q^2 = (p + q)(p - q)}}.",
        ],
        explanation:
          "{{49a^2 - 36b^2 = (7a)^2 - (6b)^2 = (7a + 6b)(7a - 6b)}}. Failing to square-root {{49}} and {{36}} gives {{(49a + 36b)(49a - 36b)}}, while {{(7a - 6b)^2}} expands with a {{-84ab}} middle term.",
      },
      {
        id: "algebraic-expressions-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question:
          "Make {{r}} the subject of the sphere surface area formula {{S = 4pi r^2}} (where {{r > 0}}).",
        options: [
          "{{r = (sqrt(S))/(4pi)}}",
          "{{r = S/(4pi)}}",
          "{{r = sqrt(S)/(2pi)}}",
          "{{r = sqrt(S/(4pi))}}",
        ],
        answerIndex: 3,
        hints: [
          "Isolate {{r^2}} BEFORE taking a square root.",
          "Divide both sides by {{4pi}} to get {{r^2 = S/(4pi)}}, then square-root the whole fraction.",
        ],
        explanation:
          "Dividing by {{4pi}} gives {{r^2 = S/(4pi)}}, and taking the positive square root of the entire fraction gives {{r = sqrt(S/(4pi))}}. Square-rooting only the {{S}} and then dividing by {{4pi}} gives the classic error {{(sqrt(S))/(4pi)}}.",
      },
      {
        id: "algebraic-expressions-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Make {{t}} the subject of {{w = 5t - kt + 6}}.",
        options: [
          "{{t = (w + 6)/(5 - k)}}",
          "{{t = (w - 6)/(5 - k)}}",
          "{{t = (w - 6)/(5 + k)}}",
          "{{t = (w - 6 + kt)/5}}",
        ],
        answerIndex: 1,
        hints: [
          "Subtract {{6}} from both sides so every term on the right contains {{t}}.",
          "Factorise {{t}} out of {{5t - kt}} to get {{t(5 - k)}}, then divide both sides by {{(5 - k)}}.",
        ],
        explanation:
          "Subtracting {{6}} gives {{w - 6 = 5t - kt = t(5 - k)}}, and dividing by {{(5 - k)}} gives {{t = (w - 6)/(5 - k)}}. Writing {{(w - 6 + kt)/5}} leaves {{t}} on both sides, so {{t}} is not yet isolated.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: MULTI-STEP ALGEBRA, COMPOUND SHAPES & REARRANGING
  // ===========================================================================
  {
    id: "algebraic-expressions-m5",
    title: "MCQ Paper 5 — Multi-Step Algebra, Compound Shapes & Rearranging",
    questions: [
      {
        id: "algebraic-expressions-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x - 7)(x - 4)}}.",
        options: [
          "{{x^2 - 11x + 28}}",
          "{{x^2 - 11x - 28}}",
          "{{x^2 - 3x + 28}}",
          "{{x^2 + 11x + 28}}",
        ],
        answerIndex: 0,
        hints: [
          "Compute all four products: {{x^2}}, {{-4x}}, {{-7x}}, and {{(-7)(-4)}}.",
          "Remember that multiplying two negative numbers gives a positive constant.",
        ],
        explanation:
          "{{(x - 7)(x - 4) = x^2 - 4x - 7x + 28 = x^2 - 11x + 28}}. Writing {{-28}} forgets that {{(-7) * (-4) = +28}}, while subtracting {{7 - 4}} instead of adding {{-7 - 4}} gives {{-3x}}.",
      },
      {
        id: "algebraic-expressions-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(4x + 1)(2x - 9)}}.",
        options: [
          "{{8x^2 - 38x - 9}}",
          "{{8x^2 + 34x - 9}}",
          "{{8x^2 - 34x + 9}}",
          "{{8x^2 - 34x - 9}}",
        ],
        answerIndex: 3,
        hints: [
          "Use an area grid with {{4x, +1}} and {{2x, -9}}.",
          "Combine Outer {{-36x}} and Inner {{+2x}} carefully.",
        ],
        explanation:
          "{{(4x + 1)(2x - 9) = 8x^2 - 36x + 2x - 9 = 8x^2 - 34x - 9}}. Subtracting {{2x}} instead of adding it leads to the distractor {{-38x}}.",
      },
      {
        id: "algebraic-expressions-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(5x - 1)^2}}.",
        options: [
          "{{25x^2 - 1}}",
          "{{25x^2 - 10x + 1}}",
          "{{25x^2 - 5x + 1}}",
          "{{25x^2 - 10x - 1}}",
        ],
        answerIndex: 1,
        hints: [
          "Rewrite as {{(5x - 1)(5x - 1)}} before expanding.",
          "Include BOTH {{-5x}} cross-terms and check the sign of {{(-1)(-1)}}.",
        ],
        explanation:
          "{{(5x - 1)(5x - 1) = 25x^2 - 5x - 5x + 1 = 25x^2 - 10x + 1}}. Writing {{25x^2 - 1}} drops the middle term and mis-signs the constant, while {{25x^2 - 5x + 1}} forgets to double the cross-term.",
      },
      {
        id: "algebraic-expressions-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{3(2x - 1)(x + 5)}}.",
        options: [
          "{{18x^2 + 81x - 45}}",
          "{{6x^2 + 9x - 5}}",
          "{{6x^2 + 27x - 15}}",
          "{{6x^2 + 33x - 15}}",
        ],
        answerIndex: 2,
        hints: [
          "Expand the pair of brackets {{(2x - 1)(x + 5)}} FIRST, leaving the {{3}} outside.",
          "Then multiply EVERY term of {{2x^2 + 9x - 5}} by {{3}} once.",
        ],
        explanation:
          "First {{(2x - 1)(x + 5) = 2x^2 + 10x - x - 5 = 2x^2 + 9x - 5}}, then multiplying by {{3}} gives {{6x^2 + 27x - 15}}. Multiplying {{3}} into BOTH brackets mistakenly multiplies by {{9}}, giving {{18x^2 + 81x - 45}}.",
      },
      {
        id: "algebraic-expressions-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(x + 6)^2 - (x + 4)(x - 4)}}.",
        options: [
          "{{12x + 20}}",
          "{{52}}",
          "{{2x^2 + 12x + 20}}",
          "{{12x + 52}}",
        ],
        answerIndex: 3,
        hints: [
          "Expand {{(x + 6)^2 = x^2 + 12x + 36}} and use DOTS for {{(x + 4)(x - 4) = x^2 - 16}}.",
          "Wrap the second expression in brackets before subtracting: {{(x^2 + 12x + 36) - (x^2 - 16)}}.",
        ],
        explanation:
          "{{(x^2 + 12x + 36) - (x^2 - 16) = x^2 + 12x + 36 - x^2 + 16 = 12x + 52}}. Forgetting that {{-(-16) = +16}} produces the common trap {{12x + 20}}, while dropping {{12x}} gives {{52}}.",
      },
      {
        id: "algebraic-expressions-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A simple L-shape is made by cutting a small rectangle out of one corner of a rectangle of width {{(3x + 5)}} cm and height {{(2x + 4)}} cm. Using the push-out trick, what is the **perimeter** of the L-shape in cm?",
        options: [
          "{{5x + 9}}",
          "{{10x + 18}}",
          "{{6x^2 + 22x + 20}}",
          "{{10x + 9}}",
        ],
        answerIndex: 1,
        hints: [
          "Pushing the inward corner outward shows a simple L-shape has the EXACT same perimeter as its bounding rectangle.",
          "Compute {{2((3x + 5) + (2x + 4))}}.",
        ],
        explanation:
          "By the push-out trick, the L-shape perimeter equals the bounding rectangle perimeter: {{2((3x + 5) + (2x + 4)) = 2(5x + 9) = 10x + 18}} cm. Answering {{5x + 9}} counts only half the perimeter, and {{6x^2 + 22x + 20}} is the bounding area.",
      },
      {
        id: "algebraic-expressions-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A rectangle of length {{(2x + 7)}} cm and width {{(x + 1)}} cm has a smaller rectangle of length {{(x + 2)}} cm and width {{(x - 1)}} cm cut from its interior. What is the shaded remaining area in {{cm^2}}?",
        options: [
          "{{x^2 + 8x + 9}}",
          "{{x^2 + 8x + 5}}",
          "{{x^2 + 10x + 5}}",
          "{{x^2 + 10x + 9}}",
        ],
        answerIndex: 0,
        hints: [
          "Expand the outer area {{(2x + 7)(x + 1) = 2x^2 + 9x + 7}} and inner area {{(x + 2)(x - 1) = x^2 + x - 2}}.",
          "Wrap the inner area in brackets before subtracting so {{-(-2) = +2}}.",
        ],
        explanation:
          "Shaded area {{= (2x^2 + 9x + 7) - (x^2 + x - 2) = 2x^2 + 9x + 7 - x^2 - x + 2 = x^2 + 8x + 9}} {{cm^2}}. Forgetting to negate {{-2}} gives {{x^2 + 8x + 5}}, while forgetting to negate both {{+x}} and {{-2}} gives {{x^2 + 10x + 5}}.",
      },
      {
        id: "algebraic-expressions-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A T-shape is formed by a horizontal top bar measuring {{(3x + 2)}} cm by {{2}} cm joined cleanly onto a vertical stem measuring {{(x + 1)}} cm by {{(2x - 3)}} cm (with no overlap). What is the total area of the T-shape in {{cm^2}}?",
        options: [
          "{{2x^2 + 7x + 1}}",
          "{{2x^2 + 5x + 7}}",
          "{{2x^2 + 5x + 1}}",
          "{{2x^2 + 2x + 1}}",
        ],
        answerIndex: 2,
        hints: [
          "Use Split and Add: top bar area is {{2(3x + 2)}} and stem area is {{(x + 1)(2x - 3)}}.",
          "Expand both expressions carefully and collect like terms.",
        ],
        explanation:
          "Top bar area {{= 2(3x + 2) = 6x + 4}} and stem area {{= (x + 1)(2x - 3) = 2x^2 - x - 3}}. Adding gives {{2x^2 + 5x + 1}} {{cm^2}}. Writing {{+x}} instead of {{-x}} in the stem produces {{2x^2 + 7x + 1}}.",
      },
      {
        id: "algebraic-expressions-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "A rectangle of length {{(2x + 6)}} cm and width {{(x + 2)}} cm has the **same area** as a triangle of base {{(2x + 6)}} cm and perpendicular height {{h}} cm. Express {{h}} in terms of {{x}}.",
        options: [
          "{{x + 2}}",
          "{{2x + 4}}",
          "{{2x + 2}}",
          "{{(x + 2)/2}}",
        ],
        answerIndex: 1,
        hints: [
          "Write both areas without even needing to expand: Rectangle {{= (2x + 6)(x + 2)}} and Triangle {{= (1/2)(2x + 6)h}}.",
          "Cancel the common factor {{(2x + 6)}} from both sides and solve {{(1/2)h = x + 2}}.",
        ],
        explanation:
          "Equating areas gives {{(1/2)(2x + 6)h = (2x + 6)(x + 2)}}, so {{(1/2)h = x + 2}} and therefore {{h = 2(x + 2) = 2x + 4}}. Forgetting the {{1/2}} in the triangle area formula leads directly to the distractor {{x + 2}}.",
      },
      {
        id: "algebraic-expressions-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "A square patio of side {{(x + 2)}} m is surrounded by a uniform gravel path of width {{3}} m on all four sides. What is the **area of the gravel path alone** in {{m^2}}?",
        options: [
          "{{6x + 21}}",
          "{{12x + 24}}",
          "{{12x + 68}}",
          "{{12x + 60}}",
        ],
        answerIndex: 3,
        hints: [
          "Adding {{3}} m on BOTH sides increases the square's side length by {{6}} m: outer side is {{x + 8}}.",
          "Compute {{(x + 8)^2 - (x + 2)^2}} carefully with brackets.",
        ],
        explanation:
          "Outer area {{= (x + 8)^2 = x^2 + 16x + 64}} and patio area {{= (x + 2)^2 = x^2 + 4x + 4}}. Subtracting gives {{12x + 60}} {{m^2}}. Adding {{3}} m only once per side gives {{6x + 21}}, and omitting the four {{3 * 3}} corner squares gives {{12x + 24}}.",
      },
      {
        id: "algebraic-expressions-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{-3x^2}} when {{x = -2}}.",
        options: ["{{12}}", "{{36}}", "{{-12}}", "{{-36}}"],
        answerIndex: 2,
        hints: [
          "Indices act before multiplication: evaluate {{(-2)^2}} first.",
          "Then multiply the result by {{-3}}.",
        ],
        explanation:
          "{{-3(-2)^2 = -3 * 4 = -12}}. Multiplying {{-3 * (-2) = +6}} before squaring gives the trap {{36}}, while thinking two minus signs cancel before squaring gives {{+12}}.",
      },
      {
        id: "algebraic-expressions-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Evaluate {{x^3 + 4x^2 - 7x - 2}} when {{x = -3}}.",
        options: ["{{28}}", "{{-14}}", "{{-44}}", "{{82}}"],
        answerIndex: 0,
        hints: [
          "Replace {{x}} with {{(-3)}} in brackets: {{(-3)^3 + 4(-3)^2 - 7(-3) - 2}}.",
          "Compute each term separately: {{-27}}, {{+36}}, {{+21}}, and {{-2}}.",
        ],
        explanation:
          "{{(-3)^3 + 4(-3)^2 - 7(-3) - 2 = -27 + 4(9) + 21 - 2 = -27 + 36 + 21 - 2 = 28}}. Writing {{-7(-3) = -21}} gives {{-14}}, while writing {{4(-3)^2 = -36}} gives {{-44}}.",
      },
      {
        id: "algebraic-expressions-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Let {{M = (4x)^2}} and {{N = 4x^2}}. When {{x = -3}}, what is the value of {{M / N}}?",
        options: ["{{1}}", "{{4}}", "{{-4}}", "{{16}}"],
        answerIndex: 1,
        hints: [
          "Evaluate {{M = (4 * (-3))^2 = (-12)^2}} and {{N = 4 * (-3)^2 = 4 * 9}} separately.",
          "Divide {{144}} by {{36}} (or simplify {{(4x)^2 / (4x^2) = 16x^2 / (4x^2)}}).",
        ],
        explanation:
          "{{M = (-12)^2 = 144}} and {{N = 4(9) = 36}}, so {{M / N = 144 / 36 = 4}}. Assuming {{(4x)^2}} equals {{4x^2}} leads directly to the wrong answer {{1}}.",
      },
      {
        id: "algebraic-expressions-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "Evaluate {{(a - 2b)^2 - a^3}} when {{a = -2}} and {{b = 3}}.",
        options: ["{{56}}", "{{-56}}", "{{24}}", "{{72}}"],
        answerIndex: 3,
        hints: [
          "Work inside the bracket first: {{a - 2b = -2 - 2(3) = -8}}, then square it.",
          "Evaluate {{a^3 = (-2)^3 = -8}}, then compute {{64 - (-8)}}.",
        ],
        explanation:
          "{{(-2 - 6)^2 - (-2)^3 = (-8)^2 - (-8) = 64 + 8 = 72}}. Dropping the double negative in {{-(-8)}} gives {{64 - 8 = 56}}, while mis-squaring {{(-8)^2}} as {{-64}} gives {{-56}}.",
      },
      {
        id: "algebraic-expressions-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "evaluating-expressions",
        question: "Find the value of {{16x^3 + 12x^2 - 4x}} when {{x = -1/2}}.",
        options: ["{{3}}", "{{-1}}", "{{-3}}", "{{7}}"],
        answerIndex: 0,
        hints: [
          "Calculate {{(-1/2)^3 = -1/8}} and {{(-1/2)^2 = +1/4}}.",
          "Evaluate {{16(-1/8) + 12(1/4) - 4(-1/2)}} term by term.",
        ],
        explanation:
          "{{16(-1/8) + 12(1/4) - 4(-1/2) = -2 + 3 + 2 = 3}}. Missing the double negative in {{-4(-1/2)}} gives {{-1}}, while making {{12(-1/2)^2 = -3}} gives {{-3}}.",
      },
      {
        id: "algebraic-expressions-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{x^2 - 13x + 36}}.",
        options: [
          "{{(x + 4)(x + 9)}}",
          "{{(x - 6)(x - 6)}}",
          "{{(x - 4)(x - 9)}}",
          "{{(x - 12)(x - 3)}}",
        ],
        answerIndex: 2,
        hints: [
          "Find two negative integers whose product is {{+36}} and whose sum is {{-13}}.",
          "Test the factor pairs of {{36}}: {{(1, 36)}}, {{(2, 18)}}, {{(3, 12)}}, {{(4, 9)}}, and {{(6, 6)}}.",
        ],
        explanation:
          "{{(-4) * (-9) = +36}} and {{-4 + (-9) = -13}}, so {{x^2 - 13x + 36 = (x - 4)(x - 9)}}. Using {{-12}} and {{-3}} gives {{-15x}}, while {{+4}} and {{+9}} gives {{+13x}}.",
      },
      {
        id: "algebraic-expressions-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{4x^2 - 64}}.",
        options: [
          "{{4(x^2 - 16)}}",
          "{{(2x + 8)(2x - 8)}}",
          "{{4(x - 4)^2}}",
          "{{4(x + 4)(x - 4)}}",
        ],
        answerIndex: 3,
        hints: [
          "Always extract the highest numerical common factor FIRST: pull out {{4}}.",
          "Then factorise the difference of two squares {{x^2 - 16}} inside the bracket.",
        ],
        explanation:
          "Taking out {{4}} gives {{4(x^2 - 16)}}, and applying difference of two squares yields {{4(x + 4)(x - 4)}}. Both {{4(x^2 - 16)}} and {{(2x + 8)(2x - 8)}} are incomplete factorisations.",
      },
      {
        id: "algebraic-expressions-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{3x^2 - 15x + 18}}.",
        options: [
          "{{3(x^2 - 5x + 6)}}",
          "{{3(x - 2)(x - 3)}}",
          "{{3(x - 6)(x + 1)}}",
          "{{(3x - 6)(x - 3)}}",
        ],
        answerIndex: 1,
        hints: [
          "Extract the common factor {{3}} from all three terms first: {{3(x^2 - 5x + 6)}}.",
          "Now find two integers multiplying to {{+6}} (positive!) and adding to {{-5}}.",
        ],
        explanation:
          "Factor out {{3}} to get {{3(x^2 - 5x + 6)}}, then factorise using {{-2}} and {{-3}}: {{3(x - 2)(x - 3)}}. Choosing {{-6}} and {{+1}} is a classic sign trap because {{(-6)(+1) = -6}}, not {{+6}}.",
      },
      {
        id: "algebraic-expressions-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Make {{a}} the subject of the formula {{v^2 = u^2 + 2as}}.",
        options: [
          "{{a = (v^2 - u^2)/(2s)}}",
          "{{a = v^2/(2s) - u^2}}",
          "{{a = (v^2 + u^2)/(2s)}}",
          "{{a = (v - u)/(2s)}}",
        ],
        answerIndex: 0,
        hints: [
          "Subtract {{u^2}} from both sides first: {{v^2 - u^2 = 2as}}.",
          "Divide the ENTIRE left-hand side by {{2s}}.",
        ],
        explanation:
          "Subtracting {{u^2}} gives {{v^2 - u^2 = 2as}}, and dividing both sides by {{2s}} gives {{a = (v^2 - u^2)/(2s)}}. Writing {{v^2/(2s) - u^2}} forgets to divide {{u^2}} by {{2s}}.",
      },
      {
        id: "algebraic-expressions-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Make {{x}} the subject of {{k(x - 4) = 3x + 7}}.",
        options: [
          "{{x = (7 - 4k)/(k - 3)}}",
          "{{x = 11/(k - 3)}}",
          "{{x = (4k + 7)/(k - 3)}}",
          "{{x = (4k + 7)/(k + 3)}}",
        ],
        answerIndex: 2,
        hints: [
          "Expand the left-hand side first: {{kx - 4k = 3x + 7}}.",
          "Collect {{x}}-terms on the left and non-{{x}} terms on the right: {{kx - 3x = 4k + 7}}.",
          "Factorise {{x}} out and divide by {{(k - 3)}}.",
        ],
        explanation:
          "Expanding gives {{kx - 4k = 3x + 7}}, collecting gives {{x(k - 3) = 4k + 7}}, and dividing gives {{x = (4k + 7)/(k - 3)}}. Forgetting to multiply {{-4}} by {{k}} produces {{11/(k - 3)}}, while mishandling the sign of {{-4k}} gives {{7 - 4k}}.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: IDENTITIES, REASONING & EXAM MASTERY
  // ===========================================================================
  {
    id: "algebraic-expressions-m6",
    title: "MCQ Paper 6 — Identities, Reasoning & Exam Mastery",
    questions: [
      {
        id: "algebraic-expressions-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question:
          "Using the difference of two squares identity, what is the exact value of {{85^2 - 15^2}}?",
        options: ["{{4900}}", "{{1000}}", "{{700}}", "{{7000}}"],
        answerIndex: 3,
        hints: [
          "Rewrite {{a^2 - b^2}} as {{(a + b)(a - b)}} with {{a = 85}} and {{b = 15}}.",
          "Multiply {{(85 + 15) * (85 - 15) = 100 * 70}}.",
        ],
        explanation:
          "{{85^2 - 15^2 = (85 + 15)(85 - 15) = 100 * 70 = 7000}}. Computing {{(85 - 15)^2 = 70^2 = 4900}} wrongly replaces {{a^2 - b^2}} with {{(a - b)^2}}.",
      },
      {
        id: "algebraic-expressions-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question:
          "For all values of {{x}}, {{(2x + 3)(x - q) = 2x^2 - 7x - 15}}. What is the value of {{q}}?",
        options: ["{{-5}}", "{{5}}", "{{10}}", "{{-10}}"],
        answerIndex: 1,
        hints: [
          "Expand the left-hand side in terms of {{q}}: {{2x^2 + (3 - 2q)x - 3q}}.",
          "Match the constant term {{-3q = -15}} and verify against the {{x}}-coefficient {{3 - 2q = -7}}.",
        ],
        explanation:
          "Comparing constant terms gives {{-3q = -15}}, so {{q = 5}}, which also matches the middle term {{3 - 2(5) = -7}}. Mixing up the minus sign in {{(x - q)}} leads to {{-5}}.",
      },
      {
        id: "algebraic-expressions-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "expanding-double-brackets",
        question: "Expand and simplify {{(3x - 1)(x + 4) - (2x + 3)(x - 2)}}.",
        options: [
          "{{x^2 + 12x + 2}}",
          "{{x^2 + 10x - 10}}",
          "{{x^2 + 12x - 10}}",
          "{{5x^2 + 10x - 10}}",
        ],
        answerIndex: 0,
        hints: [
          "Expand both products first: {{3x^2 + 11x - 4}} and {{2x^2 - x - 6}}.",
          "Wrap the second quadratic in brackets before subtracting so EVERY sign flips.",
          "Calculate {{3x^2 + 11x - 4 - 2x^2 + x + 6}}.",
        ],
        explanation:
          "{{(3x^2 + 11x - 4) - (2x^2 - x - 6) = 3x^2 + 11x - 4 - 2x^2 + x + 6 = x^2 + 12x + 2}}. Forgetting to flip {{-x}} and {{-6}} produces the common trap {{x^2 + 10x - 10}}.",
      },
      {
        id: "algebraic-expressions-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "expanding-double-brackets",
        question:
          "If {{(2x - k)^2 = 4x^2 - 20x + m}} for all values of {{x}}, what is the value of {{m}}?",
        options: ["{{100}}", "{{-25}}", "{{25}}", "{{10}}"],
        answerIndex: 2,
        hints: [
          "Expand {{(2x - k)^2 = (2x - k)(2x - k) = 4x^2 - 4kx + k^2}}.",
          "Match the {{x}}-coefficient {{-4k = -20}} to find {{k}}, then compute {{m = k^2}}.",
        ],
        explanation:
          "Comparing coefficients gives {{-4k = -20 => k = 5}}, so {{m = k^2 = 25}}. Setting {{-2k = -20}} (forgetting the {{2}} in {{2x}}) leads to the tempting distractor {{10^2 = 100}}.",
      },
      {
        id: "algebraic-expressions-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "expanding-double-brackets",
        question: "Find the expanded, simplified form of {{(x + 3)(x - 1)(x - 4)}}.",
        options: [
          "{{x^3 - 2x^2 - 11x - 12}}",
          "{{x^3 - 2x^2 - 11x + 12}}",
          "{{x^3 + 2x^2 - 11x + 12}}",
          "{{x^3 - 2x^2 - 5x + 12}}",
        ],
        answerIndex: 1,
        hints: [
          "Expand the first two brackets first: {{(x + 3)(x - 1) = x^2 + 2x - 3}}.",
          "Multiply every term of {{(x^2 + 2x - 3)}} by {{x}} and by {{-4}}.",
          "Watch the constant term {{(-3)(-4) = +12}} and collect like powers carefully.",
        ],
        explanation:
          "{{(x^2 + 2x - 3)(x - 4) = x^3 - 4x^2 + 2x^2 - 8x - 3x + 12 = x^3 - 2x^2 - 11x + 12}}. Writing {{-12}} at the end forgets that {{(-3) * (-4) = +12}}, while adding {{-8x + 3x}} instead of {{-8x - 3x}} gives {{-5x}}.",
      },
      {
        id: "algebraic-expressions-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A rectangle of length {{(3x + 3)}} cm and width {{(x + 5)}} cm has the same perimeter as a square of side {{s}} cm. Express {{s}} in terms of {{x}}.",
        options: [
          "{{2x + 4}}",
          "{{4x + 8}}",
          "{{2x + 8}}",
          "{{x + 2}}",
        ],
        answerIndex: 0,
        hints: [
          "Find the rectangle's perimeter: {{2((3x + 3) + (x + 5)) = 8x + 16}}.",
          "Set {{4s = 8x + 16}} and divide BOTH terms by {{4}}.",
        ],
        explanation:
          "Rectangle perimeter {{= 2(4x + 8) = 8x + 16}}, so each of the {{4}} equal sides of the square is {{s = (8x + 16)/4 = 2x + 4}} cm. Dividing by {{2}} instead of {{4}} gives {{4x + 8}}, and dividing {{8x}} by {{4}} but {{16}} only by {{2}} gives {{2x + 8}}.",
      },
      {
        id: "algebraic-expressions-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A square of side {{(2x + 3)}} cm has a smaller square of side {{(x - 1)}} cm cut from its centre. What is the remaining shaded area in {{cm^2}}?",
        options: [
          "{{3x^2 + 10x + 8}}",
          "{{3x^2 + 14x + 10}}",
          "{{3x^2 + 8}}",
          "{{3x^2 + 14x + 8}}",
        ],
        answerIndex: 3,
        hints: [
          "Expand outer area {{(2x + 3)^2 = 4x^2 + 12x + 9}} and inner area {{(x - 1)^2 = x^2 - 2x + 1}}.",
          "Subtract using brackets: {{(4x^2 + 12x + 9) - (x^2 - 2x + 1)}}.",
        ],
        explanation:
          "Shaded area {{= (4x^2 + 12x + 9) - (x^2 - 2x + 1) = 4x^2 + 12x + 9 - x^2 + 2x - 1 = 3x^2 + 14x + 8}} {{cm^2}}. Forgetting to flip {{-2x}} to {{+2x}} gives {{3x^2 + 10x + 8}}, while dropping the middle terms altogether gives {{3x^2 + 8}}.",
      },
      {
        id: "algebraic-expressions-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "A rectangular courtyard has length {{(4x + 2)}} m and width {{(2x + 6)}} m. A central square fountain of side {{(x + 2)}} m is built inside it, and the rest is paved. Which expression gives the paved area in {{m^2}}?",
        options: [
          "{{7x^2 + 28x + 8}}",
          "{{7x^2 + 32x + 16}}",
          "{{7x^2 + 24x + 8}}",
          "{{7x^2 + 24x + 16}}",
        ],
        answerIndex: 2,
        hints: [
          "Courtyard area is {{(4x + 2)(2x + 6) = 8x^2 + 28x + 12}}.",
          "Fountain area is {{(x + 2)^2 = x^2 + 4x + 4}} — do not drop the {{+4x}} term!",
          "Subtract EVERY term of the fountain area from the courtyard area.",
        ],
        explanation:
          "Paved area {{= (8x^2 + 28x + 12) - (x^2 + 4x + 4) = 7x^2 + 24x + 8}} {{m^2}}. Omitting the middle term of {{(x + 2)^2}} leaves {{7x^2 + 28x + 8}}, and adding the {{4}} instead of subtracting it gives {{7x^2 + 24x + 16}}.",
      },
      {
        id: "algebraic-expressions-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "A rectangle of width {{w}} cm and height {{h}} cm has a uniform border of width {{3}} cm added all around its outside. By how many {{cm^2}} does the **outer area** exceed the **inner area**?",
        options: [
          "{{3w + 3h + 9}}",
          "{{6w + 6h + 9}}",
          "{{6w + 6h}}",
          "{{6w + 6h + 36}}",
        ],
        answerIndex: 3,
        hints: [
          "Add {{3}} cm on BOTH ends of each side: outer dimensions are {{(w + 6)}} cm and {{(h + 6)}} cm.",
          "Expand {{(w + 6)(h + 6) - wh}} carefully.",
        ],
        explanation:
          "Outer area minus inner area {{= (w + 6)(h + 6) - wh = wh + 6w + 6h + 36 - wh = 6w + 6h + 36}} {{cm^2}}. Adding {{3}} cm only once per dimension gives {{3w + 3h + 9}}, and forgetting the four {{3 * 3}} corner squares gives {{6w + 6h}}.",
      },
      {
        id: "algebraic-expressions-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "A triangle has a base of length {{(2x - 2)}} cm and perpendicular height {{(x + 4)}} cm, and its other two sides have a total length of {{(4x + 6)}} cm. What is the difference: **Area minus Perimeter** (numerically, ignoring units)?",
        options: [
          "{{x^2 - 3x - 8}}",
          "{{x^2 - 3x}}",
          "{{2x^2 - 12}}",
          "{{x^2 - x - 5}}",
        ],
        answerIndex: 0,
        hints: [
          "Find Area {{= (1/2)(2x - 2)(x + 4) = (x - 1)(x + 4) = x^2 + 3x - 4}}.",
          "Find Perimeter by adding ALL three sides: {{(4x + 6) + (2x - 2) = 6x + 4}}.",
          "Subtract with brackets: {{(x^2 + 3x - 4) - (6x + 4)}}.",
        ],
        explanation:
          "Area {{= (x - 1)(x + 4) = x^2 + 3x - 4}} and Perimeter {{= (4x + 6) + (2x - 2) = 6x + 4}}. Subtracting gives {{x^2 + 3x - 4 - 6x - 4 = x^2 - 3x - 8}}. Forgetting to negate {{+4}} gives {{x^2 - 3x}}, while omitting the {{1/2}} in triangle area yields {{2x^2 - 12}}.",
      },
      {
        id: "algebraic-expressions-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question:
          "Find the value of {{(a^2 - b^2)/(a + b)}} when {{a = -5}} and {{b = 3}}.",
        options: ["{{8}}", "{{-8}}", "{{17}}", "{{-2}}"],
        answerIndex: 1,
        hints: [
          "Substitute with brackets: numerator is {{(-5)^2 - 3^2}} and denominator is {{-5 + 3}}.",
          "Compute {{(25 - 9)/(-2)}} (or simplify using DOTS to {{a - b}} first!).",
        ],
        explanation:
          "{{((-5)^2 - 3^2)/(-5 + 3) = (25 - 9)/(-2) = 16/(-2) = -8}} (which matches {{a - b = -5 - 3 = -8}}). Dropping brackets to write {{-5^2 = -25}} gives the trap {{(-25 - 9)/(-2) = 17}}.",
      },
      {
        id: "algebraic-expressions-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question:
          "Given that {{a - b = 6}} and {{ab = 5}}, what is the value of {{a^2 + b^2}}?",
        options: ["{{26}}", "{{36}}", "{{46}}", "{{41}}"],
        answerIndex: 2,
        hints: [
          "Expand {{(a - b)^2 = a^2 - 2ab + b^2}}.",
          "Rearrange to isolate {{a^2 + b^2 = (a - b)^2 + 2ab}} — notice you ADD {{2ab}}!",
        ],
        explanation:
          "Since {{(a - b)^2 = a^2 - 2ab + b^2}}, adding {{2ab}} to both sides gives {{a^2 + b^2 = (a - b)^2 + 2ab = 6^2 + 2(5) = 36 + 10 = 46}}. Subtracting {{2ab}} instead of adding gives {{26}}, while dropping {{2ab}} gives {{36}}.",
      },
      {
        id: "algebraic-expressions-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question: "When {{x = -2/3}}, what is the value of {{9x^2 - 6x + 2}}?",
        options: ["{{10}}", "{{2}}", "{{-6}}", "{{18}}"],
        answerIndex: 0,
        hints: [
          "Square both parts of the fraction: {{(-2/3)^2 = +4/9}}.",
          "Compute {{9(4/9) - 6(-2/3) + 2}}, watching the double negative on {{-6(-2/3)}}.",
        ],
        explanation:
          "{{9(-2/3)^2 - 6(-2/3) + 2 = 9(4/9) + 4 + 2 = 4 + 4 + 2 = 10}}. Treating {{-6(-2/3)}} as {{-4}} gives {{2}}, while forgetting to square the denominator {{3}} gives {{18}}.",
      },
      {
        id: "algebraic-expressions-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "evaluating-expressions",
        question: "For which value of {{x}} is the expression {{-x^2 - 4x}} equal to {{4}}?",
        options: ["{{x = 2}}", "{{x = -2}}", "{{x = -4}}", "{{x = 4}}"],
        answerIndex: 1,
        hints: [
          "Remember {{-x^2}} means {{-(x^2)}}, so square {{x}} first and then apply the minus sign.",
          "Test each value carefully with brackets, e.g. {{-(-2)^2 - 4(-2)}}.",
        ],
        explanation:
          "At {{x = -2}}, {{-(-2)^2 - 4(-2) = -4 + 8 = 4}}. Trying {{x = 2}} gives {{-4 - 8 = -12}}, and trying {{x = -4}} gives {{-16 + 16 = 0}}.",
      },
      {
        id: "algebraic-expressions-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "evaluating-expressions",
        question:
          "If {{x}} is a negative integer, which of the following expressions ALWAYS has the **largest** value?",
        options: ["{{2x^2}}", "{{-2x^2}}", "{{(-x)^2}}", "{{(2x)^2}}"],
        answerIndex: 3,
        hints: [
          "Rewrite each expression in simplified form using {{x^2 > 0}} (for example, {{(2x)^2 = 4x^2}}).",
          "Test with a concrete negative integer like {{x = -3}} to compare all four values.",
        ],
        explanation:
          "For any negative integer {{x}}, {{x^2 >= 1}}, so {{(2x)^2 = 4x^2}} is strictly greater than {{2x^2}}, {{(-x)^2 = x^2}}, and {{-2x^2}} (which is always negative). Confusing {{(2x)^2}} with {{2x^2}} misses the factor of {{4}}.",
      },
      {
        id: "algebraic-expressions-m6-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{2x^3 - 32x}}.",
        options: [
          "{{2x(x^2 - 16)}}",
          "{{2(x^3 - 16x)}}",
          "{{2x(x + 4)(x - 4)}}",
          "{{2x(x - 4)^2}}",
        ],
        answerIndex: 2,
        hints: [
          "First pull out the full HCF of {{2x^3}} and {{32x}}, which is {{2x}}.",
          "Recognise {{x^2 - 16}} inside the bracket as a difference of two squares.",
        ],
        explanation:
          "Extracting {{2x}} gives {{2x(x^2 - 16)}}, and applying difference of two squares yields {{2x(x + 4)(x - 4)}}. Stopping at {{2x(x^2 - 16)}} is incomplete, and {{2x(x - 4)^2}} introduces an unwanted {{-16x^2}} term.",
      },
      {
        id: "algebraic-expressions-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question: "Factorise completely: {{4x^2 - 4x - 48}}.",
        options: [
          "{{4(x - 4)(x + 3)}}",
          "{{4(x + 4)(x - 3)}}",
          "{{4(x^2 - x - 12)}}",
          "{{(4x - 16)(x + 3)}}",
        ],
        answerIndex: 0,
        hints: [
          "Pull out the common numerical factor {{4}} first: {{4(x^2 - x - 12)}}.",
          "Find two integers multiplying to {{-12}} and adding to {{-1}}.",
        ],
        explanation:
          "Factor out {{4}} to get {{4(x^2 - x - 12)}}, then use {{-4}} and {{+3}} to get {{4(x - 4)(x + 3)}}. Swapping the signs to {{4(x + 4)(x - 3)}} gives {{+4x}}, while {{(4x - 16)(x + 3)}} leaves a factor of {{4}} unextracted.",
      },
      {
        id: "algebraic-expressions-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question:
          "Make {{r}} the subject of the cone volume formula {{V = (1/3)pi r^2 h}} (where {{r > 0}}).",
        options: [
          "{{r = sqrt(V/(3pi h))}}",
          "{{r = (3sqrt(V))/(pi h)}}",
          "{{r = (3V)/(pi h)}}",
          "{{r = sqrt((3V)/(pi h))}}",
        ],
        answerIndex: 3,
        hints: [
          "Clear the fraction {{1/3}} first by multiplying both sides by {{3}}: {{3V = pi r^2 h}}.",
          "Divide both sides by {{pi h}}, then take the positive square root of the whole fraction.",
        ],
        explanation:
          "Multiplying by {{3}} gives {{3V = pi r^2 h}}, dividing by {{pi h}} gives {{r^2 = (3V)/(pi h)}}, and square-rooting gives {{r = sqrt((3V)/(pi h))}}. Dividing by {{3}} instead of multiplying produces {{sqrt(V/(3pi h))}}.",
      },
      {
        id: "algebraic-expressions-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Make {{u}} the subject of {{f = (uv)/(u + v)}}.",
        options: [
          "{{u = (fv)/(v + f)}}",
          "{{u = (fv)/(v - f)}}",
          "{{u = (f + v)/(v - f)}}",
          "{{u = (fv)/(f - v)}}",
        ],
        answerIndex: 1,
        hints: [
          "Clear the denominator by multiplying both sides by {{(u + v)}}: {{fu + fv = uv}}.",
          "Collect all {{u}}-terms on one side: {{fv = uv - fu}}.",
          "Factorise {{u}} out of {{uv - fu}}, then divide by {{(v - f)}}.",
        ],
        explanation:
          "Expanding {{f(u + v) = uv}} gives {{fu + fv = uv}}, so {{fv = u(v - f)}} and {{u = (fv)/(v - f)}}. Reversing the subtraction in the denominator to {{(f - v)}} gives the negative of {{u}}.",
      },
      {
        id: "algebraic-expressions-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question: "Make {{x}} the subject of {{p = sqrt((x + a)/b)}}.",
        options: [
          "{{x = (bp)^2 - a}}",
          "{{x = b(p^2 - a)}}",
          "{{x = bp^2 - a}}",
          "{{x = bp^2 + a}}",
        ],
        answerIndex: 2,
        hints: [
          "Undo the outermost operation first: square both sides to remove the square root.",
          "From {{p^2 = (x + a)/b}}, multiply by {{b}} FIRST, then subtract {{a}}.",
        ],
        explanation:
          "Squaring both sides gives {{p^2 = (x + a)/b}}, multiplying by {{b}} gives {{bp^2 = x + a}}, and subtracting {{a}} gives {{x = bp^2 - a}}. Subtracting {{a}} before multiplying by {{b}} leads to {{b(p^2 - a)}}, while squaring {{b}} as well gives {{(bp)^2 - a}}.",
      },
    ],
  },
];
