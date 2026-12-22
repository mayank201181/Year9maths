import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1: CORE FLUENCY
  // =========================================================================
  {
    id: "indices-standard-form-m1",
    title: "MCQ Paper 1 — Core Fluency",
    questions: [
      {
        id: "indices-standard-form-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "index-laws",
        question: "Simplify {{x^5 * x^3}}.",
        options: ["{{x^8}}", "{{x^15}}", "{{2x^8}}", "{{x^2}}"],
        answerIndex: 0,
        hints: [
          "When multiplying powers with the same base, keep the base and **add** the indices.",
        ],
        explanation:
          "{{x^5 * x^3 = x^(5+3) = x^8}}. Multiplying the exponents wrongly gives {{x^15}}, and there is no coefficient 2 in front of {{x^8}}.",
      },
      {
        id: "indices-standard-form-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "index-laws",
        question: "Simplify {{y^9 / y^3}}.",
        options: ["{{y^3}}", "{{y^6}}", "{{y^12}}", "{{3y^3}}"],
        answerIndex: 1,
        hints: [
          "When dividing powers with the same base, **subtract** the bottom index from the top index.",
        ],
        explanation:
          "{{y^9 / y^3 = y^(9-3) = y^6}}. Dividing the exponents ({{9 / 3 = 3}}) is a classic error — only subtract them!",
      },
      {
        id: "indices-standard-form-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "index-laws",
        question: "Simplify {{(p^4)^3}}.",
        options: ["{{p^7}}", "{{3p^4}}", "{{p^12}}", "{{p^64}}"],
        answerIndex: 2,
        hints: [
          "{{(p^4)^3}} means {{p^4 * p^4 * p^4}} — multiply the exponents together.",
        ],
        explanation:
          "{{(p^4)^3 = p^(4*3) = p^12}}. Adding the exponents gives {{p^7}} (that would be {{p^4 * p^3}}), while {{p^64}} wrongly computes {{4^3}}.",
      },
      {
        id: "indices-standard-form-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{(2a^3)^3}} completely.",
        options: ["{{6a^9}}", "{{2a^9}}", "{{8a^6}}", "{{8a^9}}"],
        answerIndex: 3,
        hints: [
          "Apply the cube (power 3) to BOTH the number 2 AND {{a^3}}.",
          "Remember {{2^3 = 2 * 2 * 2 = 8}} (not {{2 * 3 = 6}}!).",
        ],
        explanation:
          "{{(2a^3)^3 = 2^3 * (a^3)^3 = 8a^9}}. Multiplying {{2 * 3 = 6}} or leaving 2 untouched are the two most frequent exam slips.",
      },
      {
        id: "indices-standard-form-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "zero-negative-indices",
        question: "What is the value of {{9^0}}?",
        options: ["1", "0", "9", "−1"],
        answerIndex: 0,
        hints: [
          "Recall the zero-index rule: {{a^0 = a^n / a^n}} for any non-zero {{a}}.",
        ],
        explanation:
          "Any non-zero number raised to the power 0 equals **1**, because {{9^0 = 9^2 / 9^2 = 81 / 81 = 1}}. It is never 0.",
      },
      {
        id: "indices-standard-form-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{5^(-2)}} as an exact value.",
        options: ["−25", "{{1/25}}", "−10", "{{1/10}}"],
        answerIndex: 1,
        hints: [
          "A negative index means reciprocal: {{a^(-n) = 1/(a^n)}}.",
        ],
        explanation:
          "{{5^(-2) = 1/(5^2) = 1/25}}. A negative power never creates a negative number like −25 or −10.",
      },
      {
        id: "indices-standard-form-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Write {{8^5}} as a single power of 2.",
        options: ["{{2^8}}", "{{2^10}}", "{{2^15}}", "{{2^24}}"],
        answerIndex: 2,
        hints: [
          "Rewrite 8 as a power of 2: {{8 = 2^3}}.",
          "Substitute into {{(2^3)^5}} and multiply the indices.",
        ],
        explanation:
          "{{8^5 = (2^3)^5 = 2^(3*5) = 2^15}}. Adding the exponents ({{3 + 5 = 8}}) wrongly gives {{2^8}}.",
      },
      {
        id: "indices-standard-form-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{6x^0}} (where {{x != 0}}).",
        options: ["0", "1", "{{6x}}", "6"],
        answerIndex: 3,
        hints: [
          "Look carefully at brackets: only {{x}} has the power 0, NOT the 6.",
          "Replace {{x^0}} with 1, then multiply by 6.",
        ],
        explanation:
          "Because there are no brackets around {{6x}}, the power 0 applies only to {{x}}: {{6 * x^0 = 6 * 1 = 6}}. By contrast, {{(6x)^0}} would equal 1.",
      },
      {
        id: "indices-standard-form-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "standard-form-conversions",
        question: "Which of these numbers is written in **valid standard form**?",
        options: ["{{3.4 * 10^5}}", "{{34 * 10^4}}", "{{0.34 * 10^6}}", "{{3.4 * 5^10}}"],
        answerIndex: 0,
        hints: [
          "Standard form must look like {{A * 10^n}} with {{1 <= A < 10}} and base 10.",
        ],
        explanation:
          "{{3.4 * 10^5}} has base 10 and {{1 <= 3.4 < 10}}. Neither 34 nor 0.34 satisfies {{1 <= A < 10}}, and {{5^10}} uses the wrong base.",
      },
      {
        id: "indices-standard-form-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "standard-form-conversions",
        question: "Write `82,000` in standard form.",
        options: ["{{8.2 * 10^3}}", "{{8.2 * 10^4}}", "{{82 * 10^3}}", "{{8.2 * 10^5}}"],
        answerIndex: 1,
        hints: [
          "Place the decimal point after the 8 to get 8.2, then count how many places it moved left from `82,000.`.",
        ],
        explanation:
          "The decimal point shifts 4 places left from `82,000.` to `8.2`, giving {{8.2 * 10^4}}. Counting only the 3 trailing zeros wrongly produces {{10^3}}.",
      },
      {
        id: "indices-standard-form-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Write `0.00059` in standard form.",
        options: ["{{5.9 * 10^(-3)}}", "{{5.9 * 10^(-5)}}", "{{5.9 * 10^(-4)}}", "{{59 * 10^(-5)}}"],
        answerIndex: 2,
        hints: [
          "This number is smaller than 1, so the power of 10 is negative.",
          "Count how many places the decimal point shifts right to sit after the 5 (matching the 4 leading zeros in `0.00059`).",
        ],
        explanation:
          "Moving the decimal point 4 places right gives 5.9, so `0.00059` = {{5.9 * 10^(-4)}}. Counting only the 3 zeros after the decimal point is a common trap.",
      },
      {
        id: "indices-standard-form-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Convert {{4.07 * 10^(-3)}} into an ordinary decimal.",
        options: ["0.000407", "0.0407", "−4,070", "0.00407"],
        answerIndex: 3,
        hints: [
          "Multiplying by {{10^(-3)}} shifts the decimal point 3 places to the **left**.",
          "Check: a power of {{ -3 }} produces 3 leading zeros before the 4 (including the `0.` at the front).",
        ],
        explanation:
          "Shifting the decimal point 3 places left turns 4.07 into `0.00407`. Remember a negative exponent makes a small positive decimal, never a negative number like −4,070.",
      },
      {
        id: "indices-standard-form-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{(2 * 10^4) * (3 * 10^5)}} in standard form.",
        options: ["{{6 * 10^9}}", "{{6 * 10^20}}", "{{5 * 10^9}}", "{{6 * 10^10}}"],
        answerIndex: 0,
        hints: [
          "Multiply the front numbers ({{2 * 3}}) and add the powers of 10 ({{4 + 5}}).",
          "Check whether the front number is already between 1 and 10.",
        ],
        explanation:
          "{{2 * 3 = 6}} and {{10^4 * 10^5 = 10^9}}, giving {{6 * 10^9}}. Multiplying the exponents wrongly produces {{10^20}}, and adding 2 + 3 wrongly gives 5.",
      },
      {
        id: "indices-standard-form-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{(8 * 10^7) / (2 * 10^3)}} in standard form.",
        options: ["{{4 * 10^10}}", "{{4 * 10^4}}", "{{6 * 10^4}}", "{{4 * 10^21}}"],
        answerIndex: 1,
        hints: [
          "Divide the front numbers ({{8 / 2}}) and subtract the powers of 10 ({{7 - 3}}).",
          "Verify {{1 <= 4 < 10}} so no final adjustment is needed.",
        ],
        explanation:
          "{{8 / 2 = 4}} and {{10^7 / 10^3 = 10^(7-3) = 10^4}}, giving {{4 * 10^4}}. Subtracting the front numbers ({{8 - 2 = 6}}) or adding the powers are common slips.",
      },
      {
        id: "indices-standard-form-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Adjust {{45 * 10^6}} into valid standard form.",
        options: ["{{4.5 * 10^5}}", "{{0.45 * 10^8}}", "{{4.5 * 10^7}}", "{{4.5 * 10^8}}"],
        answerIndex: 2,
        hints: [
          "Rewrite 45 itself in standard form: {{45 = 4.5 * 10^1}}.",
          "Combine {{(4.5 * 10^1) * 10^6}} by adding the powers of 10.",
        ],
        explanation:
          "{{45 * 10^6 = (4.5 * 10^1) * 10^6 = 4.5 * 10^7}}. Dividing 45 by 10 must be balanced by multiplying {{10^6}} by 10 (raising the power to 7, not lowering it to 5).",
      },
      {
        id: "indices-standard-form-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "index-laws",
        question: "Simplify {{2^4 * 2^5}}, leaving your answer as a single power.",
        options: ["{{4^9}}", "{{2^20}}", "{{4^20}}", "{{2^9}}"],
        answerIndex: 3,
        hints: [
          "The bases are both 2 — keep the base unchanged and **add** the indices.",
        ],
        explanation:
          "{{2^4 * 2^5 = 2^(4+5) = 2^9}}. Multiplying the bases together wrongly gives {{4^9}}, and multiplying the indices wrongly gives {{2^20}}.",
      },
      {
        id: "indices-standard-form-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "zero-negative-indices",
        question: "What is the value of {{(7m)^0}} (where {{m != 0}})?",
        options: ["1", "7", "0", "{{7m}}"],
        answerIndex: 0,
        hints: [
          "The brackets put the entire expression {{7m}} inside the zero power.",
        ],
        explanation:
          "Because the brackets wrap both 7 and {{m}}, the whole non-zero base is raised to the power 0, so {{(7m)^0 = 1}}. By contrast, {{7m^0}} without brackets would equal 7, and a zero power never equals 0.",
      },
      {
        id: "indices-standard-form-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "standard-form-conversions",
        question: "Convert {{6.3 * 10^4}} into an ordinary number.",
        options: ["6,300", "630,000", "0.00063", "63,000"],
        answerIndex: 3,
        hints: [
          "Multiplying by {{10^4}} shifts the decimal point 4 places to the right (one jump past the 3, then three trailing zeros).",
        ],
        explanation:
          "Shifting the decimal point 4 places right turns 6.3 into `63,000`. Simply sticking 4 zeros onto 63 wrongly gives `630,000`, while shifting left wrongly makes a tiny decimal `0.00063`.",
      },
      {
        id: "indices-standard-form-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Adjust {{0.7 * 10^5}} into valid standard form.",
        options: ["{{7 * 10^6}}", "{{7 * 10^4}}", "{{70 * 10^3}}", "{{7 * 10^(-4)}}"],
        answerIndex: 1,
        hints: [
          "Rewrite 0.7 itself in standard form: {{0.7 = 7 * 10^(-1)}}.",
          "Combine {{(7 * 10^(-1)) * 10^5}} by adding the powers of 10.",
        ],
        explanation:
          "{{0.7 * 10^5 = (7 * 10^(-1)) * 10^5 = 7 * 10^4}}. Multiplying the front number by 10 must be balanced by reducing the exponent by 1 (from 5 down to 4, not up to 6).",
      },
      {
        id: "indices-standard-form-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{x * x^6}}.",
        options: ["{{x^6}}", "{{2x^6}}", "{{x^7}}", "{{2x^7}}"],
        answerIndex: 2,
        hints: [
          "A variable with no written exponent has an invisible exponent of **1**: {{x = x^1}}.",
          "Now apply the multiplication law {{x^1 * x^6 = x^(1+6)}}.",
        ],
        explanation:
          "Since {{x = x^1}}, multiplying gives {{x^1 * x^6 = x^(1+6) = x^7}}. Dropping the invisible index 1 wrongly leaves {{x^6}}, and multiplying variables never adds a coefficient 2.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2: EXAM APPLICATIONS
  // =========================================================================
  {
    id: "indices-standard-form-m2",
    title: "MCQ Paper 2 — Exam Applications",
    questions: [
      {
        id: "indices-standard-form-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{(4x^3y^2) * (5x^4y)}}.",
        options: ["{{9x^7y^3}}", "{{20x^12y^2}}", "{{20x^7y^2}}", "{{20x^7y^3}}"],
        answerIndex: 3,
        hints: [
          "Multiply the coefficients ({{4 * 5}}) and add powers for each letter separately.",
          "Remember that {{y}} on its own means {{y^1}}!",
        ],
        explanation:
          "{{4 * 5 = 20}}, {{x^(3+4) = x^7}}, and {{y^(2+1) = y^3}}, giving {{20x^7y^3}}. Forgetting the hidden index 1 on {{y}} wrongly leaves {{y^2}}.",
      },
      {
        id: "indices-standard-form-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{(18m^8n^5)/(6m^2n^2)}}.",
        options: ["{{3m^6n^3}}", "{{3m^4n^3}}", "{{12m^6n^3}}", "{{3m^10n^7}}"],
        answerIndex: 0,
        hints: [
          "Divide the numbers ({{18 / 6 = 3}}), then subtract the indices of {{m}} and {{n}}.",
          "Check carefully: {{m^8 / m^2 = m^(8-2)}} (not {{m^(8/2)}}!).",
        ],
        explanation:
          "{{18 / 6 = 3}}, {{m^(8-2) = m^6}}, and {{n^(5-2) = n^3}}, giving {{3m^6n^3}}. Dividing 8 by 2 wrongly produces {{m^4}}, while subtracting 18 − 6 wrongly gives 12.",
      },
      {
        id: "indices-standard-form-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{(5p^2q^4)^2}}.",
        options: ["{{10p^4q^8}}", "{{25p^4q^8}}", "{{5p^4q^8}}", "{{25p^4q^6}}"],
        answerIndex: 1,
        hints: [
          "Square every factor inside the bracket: {{5^2}}, {{(p^2)^2}}, and {{(q^4)^2}}.",
          "Multiply the powers of {{p}} and {{q}} by 2.",
        ],
        explanation:
          "{{5^2 = 25}}, {{(p^2)^2 = p^4}}, and {{(q^4)^2 = q^8}}, giving {{25p^4q^8}}. Doubling 5 to get 10 instead of squaring 5 is a very common error.",
      },
      {
        id: "indices-standard-form-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{(3/4)^(-2)}} as a fraction.",
        options: ["{{ -9/16}}", "{{9/16}}", "{{16/9}}", "{{8/6}}"],
        answerIndex: 2,
        hints: [
          "A negative index flips a fraction upside down: {{(3/4)^(-2) = (4/3)^2}}.",
          "Now square both the numerator 4 and the denominator 3.",
        ],
        explanation:
          "Flipping the fraction removes the minus in the exponent: {{(4/3)^2 = 16/9}}. A negative exponent never puts a minus sign in front of {{9/16}}.",
      },
      {
        id: "indices-standard-form-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Write {{1/27}} as a single power of 3.",
        options: ["{{3^3}}", "{{ -3^3}}", "{{3^(-9)}}", "{{3^(-3)}}"],
        answerIndex: 3,
        hints: [
          "First write 27 as a power of 3: {{27 = 3^3}}.",
          "Now apply the reciprocal rule {{1/(a^n) = a^(-n)}}.",
        ],
        explanation:
          "Since {{27 = 3^3}}, its reciprocal {{1/27 = 1/(3^3) = 3^(-3)}}. Remember {{ -3^3 = -27}}, which is completely different from {{1/27}}.",
      },
      {
        id: "indices-standard-form-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Write {{16^3 * 4^2}} as a single power of 2.",
        options: ["{{2^16}}", "{{2^10}}", "{{2^48}}", "{{2^11}}"],
        answerIndex: 0,
        hints: [
          "Change both 16 and 4 into powers of 2: {{16 = 2^4}} and {{4 = 2^2}}.",
          "Simplify {{(2^4)^3 * (2^2)^2}} using power-of-a-power, then add the exponents.",
        ],
        explanation:
          "{{(2^4)^3 * (2^2)^2 = 2^12 * 2^4 = 2^(12+4) = 2^16}}. Multiplying 12 and 4 instead of adding wrongly yields {{2^48}}.",
      },
      {
        id: "indices-standard-form-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Find the value of {{n}} if {{3^n = 9^5}}.",
        options: ["7", "10", "15", "25"],
        answerIndex: 1,
        hints: [
          "Rewrite 9 as {{3^2}} so both sides have the same base 3.",
          "Simplify {{(3^2)^5}} and compare exponents on both sides.",
        ],
        explanation:
          "{{9^5 = (3^2)^5 = 3^10}}, so {{3^n = 3^10}} ⇒ {{n = 10}}. Adding 2 + 5 = 7 confuses the power-of-a-power rule with the multiplication rule.",
      },
      {
        id: "indices-standard-form-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Which of these four numbers is the **smallest**?",
        options: ["{{8.9 * 10^(-5)}}", "{{1.4 * 10^(-4)}}", "{{6.2 * 10^(-6)}}", "{{2.1 * 10^(-5)}}"],
        answerIndex: 2,
        hints: [
          "Compare the powers of 10 FIRST — ignore the front numbers until powers tie.",
          "Which negative integer is smallest: −4, −5 or −6?",
        ],
        explanation:
          "Since {{ -6 < -5 < -4 }}, {{6.2 * 10^(-6)}} (= `0.0000062`) is smaller than anything with {{10^(-5)}} (over three times smaller than {{2.1 * 10^(-5)}}) and over twenty times smaller than {{1.4 * 10^(-4)}}.",
      },
      {
        id: "indices-standard-form-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Rewrite {{0.072 * 10^(-3)}} in valid standard form.",
        options: ["{{7.2 * 10^(-1)}}", "{{7.2 * 10^(-4)}}", "{{7.2 * 10^(-6)}}", "{{7.2 * 10^(-5)}}"],
        answerIndex: 3,
        hints: [
          "First write `0.072` itself in standard form: {{7.2 * 10^(-2)}}.",
          "Now combine {{(7.2 * 10^(-2)) * 10^(-3)}} by adding the indices.",
        ],
        explanation:
          "{{0.072 = 7.2 * 10^(-2)}}, so {{7.2 * 10^(-2) * 10^(-3) = 7.2 * 10^(-5)}}. Adding 2 instead of subtracting 2 wrongly shifts the power up to {{10^(-1)}}.",
      },
      {
        id: "indices-standard-form-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Write `4.5 million` in standard form.",
        options: ["{{4.5 * 10^6}}", "{{4.5 * 10^5}}", "{{45 * 10^5}}", "{{4.5 * 10^7}}"],
        answerIndex: 0,
        hints: [
          "One million is `1,000,000` = {{10^6}}.",
          "Check that 4.5 already satisfies {{1 <= 4.5 < 10}}.",
        ],
        explanation:
          "Since 1 million = {{10^6}}, `4.5 million` = {{4.5 * 10^6}}. Note that {{45 * 10^5}} has the same value but fails the rule {{1 <= A < 10}}.",
      },
      {
        id: "indices-standard-form-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{(5 * 10^6) * (4 * 10^3)}} and give your answer in standard form.",
        options: ["{{2 * 10^9}}", "{{2 * 10^10}}", "{{2 * 10^8}}", "{{20 * 10^9}}"],
        answerIndex: 1,
        hints: [
          "Multiply the front numbers ({{5 * 4 = 20}}) and add the powers ({{6 + 3 = 9}}).",
          "Adjust {{20 * 10^9}} by replacing {{20 = 2 * 10^1}}.",
        ],
        explanation:
          "{{20 * 10^9 = (2 * 10^1) * 10^9 = 2 * 10^10}}. Leaving {{20 * 10^9}} is incomplete because 20 ≥ 10, while {{2 * 10^8}} adjusts the exponent in the wrong direction.",
      },
      {
        id: "indices-standard-form-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{(3 * 10^5) / (6 * 10^2)}} and give your answer in standard form.",
        options: ["{{0.5 * 10^3}}", "{{5 * 10^4}}", "{{5 * 10^2}}", "{{2 * 10^3}}"],
        answerIndex: 2,
        hints: [
          "Divide {{3 / 6 = 0.5}} and subtract powers {{5 - 2 = 3}}, giving {{0.5 * 10^3}}.",
          "Rewrite {{0.5 = 5 * 10^(-1)}} and combine with {{10^3}}.",
        ],
        explanation:
          "{{(3/6) * 10^(5-2) = 0.5 * 10^3 = (5 * 10^(-1)) * 10^3 = 5 * 10^2}} (= 500). Check: `300,000 ÷ 600 = 500` ✓. Multiplying 0.5 by 10 requires lowering the power from 3 to 2, not raising it to 4.",
      },
      {
        id: "indices-standard-form-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{(8 * 10^4) / (2 * 10^(-3))}} in standard form.",
        options: ["{{4 * 10^1}}", "{{4 * 10^(-1)}}", "{{4 * 10^(-7)}}", "{{4 * 10^7}}"],
        answerIndex: 3,
        hints: [
          "Divide {{8 / 2 = 4}}, then carefully subtract the exponents: {{4 - (-3)}}.",
          "Remember subtracting a negative adds: {{4 - (-3) = 4 + 3}}.",
        ],
        explanation:
          "{{8 / 2 = 4}} and {{10^4 / 10^(-3) = 10^(4 - (-3)) = 10^7}}, giving {{4 * 10^7}}. Computing {{4 - 3 = 1}} misses the double negative.",
      },
      {
        id: "indices-standard-form-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{4.3 * 10^5 + 6 * 10^4}} in standard form.",
        options: ["{{4.9 * 10^5}}", "{{1.03 * 10^10}}", "{{1.03 * 10^6}}", "{{4.9 * 10^9}}"],
        answerIndex: 0,
        hints: [
          "You cannot add front numbers directly when the powers of 10 differ!",
          "Rewrite {{6 * 10^4}} as {{0.6 * 10^5}}, then add {{4.3 + 0.6}}.",
        ],
        explanation:
          "{{4.3 * 10^5 + 0.6 * 10^5 = 4.9 * 10^5}} (check: `430,000 + 60,000 = 490,000`). Adding 4.3 + 6 = 10.3 wrongly treats {{10^5}} and {{10^4}} as equal units.",
      },
      {
        id: "indices-standard-form-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{7.2 * 10^6 - 5 * 10^5}} in standard form.",
        options: ["{{2.2 * 10^1}}", "{{6.7 * 10^6}}", "{{2.2 * 10^6}}", "{{6.7 * 10^5}}"],
        answerIndex: 1,
        hints: [
          "Match both numbers to {{10^6}}: {{5 * 10^5 = 0.5 * 10^6}}.",
          "Subtract {{7.2 - 0.5}} while keeping {{10^6}} unchanged.",
        ],
        explanation:
          "{{7.2 * 10^6 - 0.5 * 10^6 = 6.7 * 10^6}} (check: `7,200,000 − 500,000 = 6,700,000`). Subtracting {{7.2 - 5 = 2.2}} ignores the different place values.",
      },
      {
        id: "indices-standard-form-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{(6k^5 * 4k^3) / (8k^2)}}.",
        options: ["{{3k^4}}", "{{16k^6}}", "{{3k^6}}", "{{3k^13}}"],
        answerIndex: 2,
        hints: [
          "Tidy the numerator first: multiply {{6 * 4 = 24}} and add indices {{5 + 3 = 8}}.",
          "Divide {{24k^8}} by {{8k^2}} by dividing coefficients and subtracting exponents.",
        ],
        explanation:
          "The numerator is {{24k^8}}, and dividing by {{8k^2}} gives {{(24/8) * k^(8-2) = 3k^6}}. Dividing the exponents ({{8 / 2 = 4}}) wrongly produces {{3k^4}}, while subtracting {{24 - 8}} wrongly gives 16.",
      },
      {
        id: "indices-standard-form-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{3^0 + 2^(-2)}} as a single improper fraction.",
        options: ["{{5/4}}", "{{1/4}}", "−3", "{{3/4}}"],
        answerIndex: 0,
        hints: [
          "Evaluate each term separately: {{3^0 = 1}} and {{2^(-2) = 1/(2^2) = 1/4}}.",
          "Add {{1 + 1/4}} by rewriting 1 as {{4/4}}.",
        ],
        explanation:
          "{{3^0 = 1}} and {{2^(-2) = 1/4}}, so {{1 + 1/4 = 5/4}}. Treating {{3^0}} as 0 wrongly leaves {{1/4}}, while mistaking {{2^(-2)}} for −4 wrongly produces −3.",
      },
      {
        id: "indices-standard-form-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Write {{27^4 / 9^3}} as a single power of 3.",
        options: ["{{3^2}}", "{{3^18}}", "{{3^6}}", "{{3^1}}"],
        answerIndex: 2,
        hints: [
          "Rewrite 27 and 9 in base 3: {{27 = 3^3}} and {{9 = 3^2}}.",
          "Simplify {{(3^3)^4 / (3^2)^3 = 3^12 / 3^6}}, then subtract the exponents.",
        ],
        explanation:
          "{{27^4 / 9^3 = (3^3)^4 / (3^2)^3 = 3^12 / 3^6 = 3^(12-6) = 3^6}}. Dividing 12 by 6 wrongly yields {{3^2}}, and adding the exponents wrongly produces {{3^18}}.",
      },
      {
        id: "indices-standard-form-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "How many zeros appear in total when {{5.07 * 10^6}} is written as an ordinary number?",
        options: ["6", "4", "7", "5"],
        answerIndex: 3,
        hints: [
          "Convert {{5.07 * 10^6}} into an ordinary number by shifting the decimal point 6 places right.",
          "Write out every digit of `5,070,000` and count ALL zeros, including the zero between 5 and 7.",
        ],
        explanation:
          "{{5.07 * 10^6 = 5,070,000}}, which contains 1 internal zero plus 4 trailing zeros — **5** zeros in total. Assuming the exponent 6 equals the number of zeros is a classic trap, and counting only trailing zeros gives 4.",
      },
      {
        id: "indices-standard-form-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{(2.5 * 10^(-2)) * (6 * 10^5)}} in standard form.",
        options: ["{{1.5 * 10^2}}", "{{1.5 * 10^4}}", "{{1.5 * 10^3}}", "{{15 * 10^3}}"],
        answerIndex: 1,
        hints: [
          "Multiply {{2.5 * 6 = 15}} and add powers {{ -2 + 5 = 3 }}, giving {{15 * 10^3}}.",
          "Rewrite {{15 = 1.5 * 10^1}} and combine with {{10^3}}.",
        ],
        explanation:
          "{{(2.5 * 6) * 10^(-2+5) = 15 * 10^3 = (1.5 * 10^1) * 10^3 = 1.5 * 10^4}}. Leaving {{15 * 10^3}} fails {{1 <= A < 10}}, while {{1.5 * 10^2}} adjusts the exponent in the wrong direction.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3: HIGHER & PROBLEM SOLVING
  // =========================================================================
  {
    id: "indices-standard-form-m3",
    title: "MCQ Paper 3 — Higher & Problem Solving",
    questions: [
      {
        id: "indices-standard-form-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "index-laws",
        question: "Simplify {{((2x^3)^4 * x^2) / (4x^5)}} completely.",
        options: ["{{2x^9}}", "{{4x^11}}", "{{4x^9}}", "{{8x^9}}"],
        answerIndex: 2,
        hints: [
          "Expand the power of a bracket first: {{(2x^3)^4 = 2^4 * x^12 = 16x^12}}.",
          "Multiply by {{x^2}} to get {{16x^14}} on top, then divide by {{4x^5}}.",
        ],
        explanation:
          "Numerator = {{16x^12 * x^2 = 16x^14}}. Dividing by {{4x^5}} gives {{(16/4) * x^(14-5) = 4x^9}}. Multiplying {{2 * 4 = 8}} instead of raising 2 to the 4th power wrongly leads to {{2x^9}}.",
      },
      {
        id: "indices-standard-form-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "index-laws",
        question: "Express {{3^8 + 3^8 + 3^8}} as a single power of 3.",
        options: ["{{3^24}}", "{{9^8}}", "{{9^24}}", "{{3^9}}"],
        answerIndex: 3,
        hints: [
          "Remember index laws for adding powers apply to *multiplication*, not addition!",
          "Factor out {{3^8}}: you have 3 identical copies of {{3^8}}, i.e. {{3 * 3^8}}.",
        ],
        explanation:
          "Adding three copies of {{3^8}} equals {{3 * 3^8 = 3^1 * 3^8 = 3^9}}. Adding the exponents ({{8 + 8 + 8 = 24}}) mistakenly treats addition as multiplication ({{3^8 * 3^8 * 3^8}}).",
      },
      {
        id: "indices-standard-form-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{(6a^2b^(-3)) * (2a^(-5)b^7)}} and write your answer with **positive indices**.",
        options: ["{{(12b^4)/(a^3)}}", "{{(12a^3)/(b^4)}}", "{{12a^3b^4}}", "{{(8b^4)/(a^3)}}"],
        answerIndex: 0,
        hints: [
          "Multiply coefficients ({{6 * 2 = 12}}) and add indices: {{a^(2 + (-5))}} and {{b^(-3 + 7)}}.",
          "Move the negative power {{a^(-3)}} to the denominator as {{a^3}}.",
        ],
        explanation:
          "{{12 * a^(-3) * b^4 = (12b^4)/(a^3)}}. Only {{a^(-3)}} has a negative exponent, so {{12}} and {{b^4}} stay in the numerator.",
      },
      {
        id: "indices-standard-form-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "Solve {{2^(3x - 1) = 32}}.",
        options: ["{{x = 3}}", "{{x = 2}}", "{{x = 5}}", "{{x = 4}}"],
        answerIndex: 1,
        hints: [
          "Write 32 as a power of 2: {{32 = 2^5}}.",
          "Equate the exponents: {{3x - 1 = 5}} and solve for {{x}}.",
        ],
        explanation:
          "{{2^(3x - 1) = 2^5}} ⇒ {{3x - 1 = 5}} ⇒ {{3x = 6}} ⇒ {{x = 2}}. Check: {{2^(3*2 - 1) = 2^5 = 32}} ✓.",
      },
      {
        id: "indices-standard-form-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "Solve {{9^x = 1/27}}.",
        options: ["{{x = -3}}", "{{x = 3/2}}", "{{x = -3/2}}", "{{x = -1/3}}"],
        answerIndex: 2,
        hints: [
          "Rewrite BOTH sides as powers of 3: {{9 = 3^2}} and {{1/27 = 3^(-3)}}.",
          "Equate exponents in {{3^(2x) = 3^(-3)}}.",
        ],
        explanation:
          "{{(3^2)^x = 3^(-3)}} ⇒ {{3^(2x) = 3^(-3)}} ⇒ {{2x = -3}} ⇒ {{x = -3/2}}. Forgetting the negative sign on {{1/27}} wrongly gives {{3/2}}.",
      },
      {
        id: "indices-standard-form-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "Write {{(25^3) / (5^(-2))}} as a single power of 5.",
        options: ["{{5^4}}", "{{5^7}}", "{{5^12}}", "{{5^8}}"],
        answerIndex: 3,
        hints: [
          "Change 25 to {{5^2}}: {{25^3 = (5^2)^3 = 5^6}}.",
          "Now divide {{5^6 / 5^(-2)}} by subtracting exponents: {{6 - (-2)}}.",
        ],
        explanation:
          "{{(5^2)^3 / 5^(-2) = 5^6 / 5^(-2) = 5^(6 - (-2)) = 5^8}}. Subtracting {{6 - 2 = 4}} misses the double negative when dividing by {{5^(-2)}}.",
      },
      {
        id: "indices-standard-form-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{2^(-1) + 2^(-2) + 2^(-3)}} as a single fraction.",
        options: ["{{7/8}}", "{{1/64}}", "{{3/8}}", "{{ -1/8}}"],
        answerIndex: 0,
        hints: [
          "Convert each negative power to a fraction: {{1/2}}, {{1/4}} and {{1/8}}.",
          "Add them using common denominator 8.",
        ],
        explanation:
          "{{1/2 + 1/4 + 1/8 = 4/8 + 2/8 + 1/8 = 7/8}}. Adding the exponents to get {{2^(-6) = 1/64}} wrongly treats addition like multiplication.",
      },
      {
        id: "indices-standard-form-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Which ordinary decimal lies strictly between {{4 * 10^(-3)}} and {{5 * 10^(-3)}}?",
        options: ["0.046", "0.0046", "0.00046", "0.46"],
        answerIndex: 1,
        hints: [
          "Convert {{4 * 10^(-3)}} and {{5 * 10^(-3)}} into ordinary decimals first.",
          "{{4 * 10^(-3) = 0.004}} and {{5 * 10^(-3) = 0.005}}.",
        ],
        explanation:
          "`0.0046` (= {{4.6 * 10^(-3)}}) lies right between `0.004` and `0.005`. Meanwhile `0.046` is {{4.6 * 10^(-2)}} (10× too big) and `0.00046` is {{4.6 * 10^(-4)}} (10× too small).",
      },
      {
        id: "indices-standard-form-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-conversions",
        question: "Write {{1 / (4 * 10^3)}} in standard form.",
        options: ["{{2.5 * 10^(-3)}}", "{{4 * 10^(-3)}}", "{{2.5 * 10^(-4)}}", "{{2.5 * 10^(-2)}}"],
        answerIndex: 2,
        hints: [
          "Split the fraction as {{(1/4) * (1 / 10^3) = 0.25 * 10^(-3)}}.",
          "Adjust {{0.25 * 10^(-3)}} into valid standard form by writing {{0.25 = 2.5 * 10^(-1)}}.",
        ],
        explanation:
          "{{1 / 4000 = 0.00025 = 2.5 * 10^(-4)}}. Equivalently, {{0.25 * 10^(-3) = (2.5 * 10^(-1)) * 10^(-3) = 2.5 * 10^(-4)}}. Adjusting to {{10^(-2)}} shifts the exponent the wrong way.",
      },
      {
        id: "indices-standard-form-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{(3 * 10^(-4)) * (8 * 10^(-5))}} in standard form.",
        options: ["{{2.4 * 10^(-10)}}", "{{2.4 * 10^(-9)}}", "{{2.4 * 10^20}}", "{{2.4 * 10^(-8)}}"],
        answerIndex: 3,
        hints: [
          "Multiply {{3 * 8 = 24}} and add the negative powers: {{ -4 + (-5) = -9 }}.",
          "Rewrite {{24 = 2.4 * 10^1}} and compute {{1 + (-9)}} carefully!",
        ],
        explanation:
          "{{24 * 10^(-9) = (2.4 * 10^1) * 10^(-9) = 2.4 * 10^(-8)}}. A classic trap is writing {{10^(-10)}}: adding +1 to −9 moves UP the number line to −8, not down to −10!",
      },
      {
        id: "indices-standard-form-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{(2.4 * 10^(-3)) / (6 * 10^2)}} in standard form.",
        options: ["{{4 * 10^(-6)}}", "{{4 * 10^(-4)}}", "{{4 * 10^(-5)}}", "{{4 * 10^(-2)}}"],
        answerIndex: 0,
        hints: [
          "Divide {{2.4 / 6 = 0.4}} and subtract powers {{ -3 - 2 = -5 }}, giving {{0.4 * 10^(-5)}}.",
          "Replace {{0.4 = 4 * 10^(-1)}} and combine with {{10^(-5)}}.",
        ],
        explanation:
          "{{0.4 * 10^(-5) = (4 * 10^(-1)) * 10^(-5) = 4 * 10^(-6)}}. Adjusting −5 up to −4 moves the exponent in the wrong direction.",
      },
      {
        id: "indices-standard-form-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{(5 * 10^4)^2}} in standard form.",
        options: ["{{2.5 * 10^8}}", "{{2.5 * 10^9}}", "{{5 * 10^8}}", "{{2.5 * 10^16}}"],
        answerIndex: 1,
        hints: [
          "Square BOTH parts inside the bracket: {{5^2 = 25}} and {{(10^4)^2 = 10^8}}.",
          "Adjust {{25 * 10^8}} into valid standard form.",
        ],
        explanation:
          "{{(5 * 10^4)^2 = 25 * 10^8 = (2.5 * 10^1) * 10^8 = 2.5 * 10^9}}. Squaring the exponent 4 to get 16 wrongly confuses {{(10^4)^2}} with {{10^(4^2)}}.",
      },
      {
        id: "indices-standard-form-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{8.4 * 10^(-4) + 3 * 10^(-5)}} in standard form.",
        options: ["{{1.14 * 10^(-8)}}", "{{8.7 * 10^(-5)}}", "{{8.7 * 10^(-4)}}", "{{1.14 * 10^(-4)}}"],
        answerIndex: 2,
        hints: [
          "Notice {{10^(-4)}} is larger than {{10^(-5)}}! Rewrite {{3 * 10^(-5)}} using {{10^(-4)}}.",
          "{{3 * 10^(-5) = 0.3 * 10^(-4)}}, then add {{8.4 + 0.3}}.",
        ],
        explanation:
          "{{8.4 * 10^(-4) + 0.3 * 10^(-4) = 8.7 * 10^(-4)}} (check: `0.00084 + 0.00003 = 0.00087`). Adding 8.4 + 3 = 11.4 ignores that {{10^(-5)}} is ten times smaller than {{10^(-4)}}.",
      },
      {
        id: "indices-standard-form-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Light travels at {{3 * 10^8}} m/s. How far does light travel in {{2 * 10^3}} seconds, in standard form?",
        options: ["{{6 * 10^24}} m", "{{1.5 * 10^5}} m", "{{5 * 10^11}} m", "{{6 * 10^11}} m"],
        answerIndex: 3,
        hints: [
          "Use {{Distance = Speed * Time}}.",
          "Multiply {{3 * 2 = 6}} and add exponents {{8 + 3 = 11}}.",
        ],
        explanation:
          "{{Distance = (3 * 10^8) * (2 * 10^3) = 6 * 10^11}} m. Dividing speed by time wrongly gives {{1.5 * 10^5}} m, and multiplying the exponents wrongly produces {{10^24}}.",
      },
      {
        id: "indices-standard-form-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "If {{a = 4 * 10^5}} and {{b = 8 * 10^3}}, find {{a / b}} as an ordinary number.",
        options: ["50", "500", "200", "5"],
        answerIndex: 0,
        hints: [
          "Divide front numbers ({{4 / 8 = 0.5}}) and subtract exponents ({{5 - 3 = 2}}).",
          "Convert {{0.5 * 10^2}} into an ordinary number.",
        ],
        explanation:
          "{{(4 * 10^5) / (8 * 10^3) = 0.5 * 10^2 = 50}}. Check directly: `400,000 ÷ 8,000 = 400 ÷ 8 = 50` ✓.",
      },
      {
        id: "indices-standard-form-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "index-laws",
        question: "Find the value of {{k}} if {{(3x^k)^3 = 27x^15}}.",
        options: ["12", "5", "45", "3"],
        answerIndex: 1,
        hints: [
          "Expand the left side using power-of-a-power: {{3^3 * (x^k)^3 = 27x^(3k)}}.",
          "Match the exponents of {{x}} on both sides: {{3k = 15}}.",
        ],
        explanation:
          "{{(3x^k)^3 = 27x^(3k) = 27x^15}}, so {{3k = 15}} ⇒ {{k = 5}}. Subtracting {{15 - 3 = 12}} wrongly thinks powers add inside brackets, while {{15 * 3 = 45}} multiplies instead of dividing by 3.",
      },
      {
        id: "indices-standard-form-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "Solve {{4^(2x - 3) = 1/8}}.",
        options: ["{{x = 9/4}}", "{{x = 3/2}}", "{{x = -3/4}}", "{{x = 3/4}}"],
        answerIndex: 3,
        hints: [
          "Rewrite both sides in base 2: {{4 = 2^2}} and {{1/8 = 2^(-3)}}.",
          "Expand {{(2^2)^(2x - 3) = 2^(4x - 6)}} carefully (multiply both {{2x}} and {{ -3 }} by 2), then equate {{4x - 6 = -3}}.",
        ],
        explanation:
          "{{(2^2)^(2x - 3) = 2^(-3)}} ⇒ {{2^(4x - 6) = 2^(-3)}} ⇒ {{4x - 6 = -3}} ⇒ {{4x = 3}} ⇒ {{x = 3/4}}. Dropping the negative sign on {{1/8}} wrongly gives {{4x - 6 = 3}} ⇒ {{x = 9/4}}.",
      },
      {
        id: "indices-standard-form-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-conversions",
        question: "Without a calculator, write {{2^6 * 5^8}} in standard form.",
        options: ["{{2.5 * 10^6}}", "{{2.5 * 10^7}}", "{{2.5 * 10^8}}", "{{1 * 10^14}}"],
        answerIndex: 1,
        hints: [
          "Split {{5^8 = 5^6 * 5^2}} so you can pair {{2^6 * 5^6 = (2 * 5)^6 = 10^6}}.",
          "Evaluate {{5^2 = 25}}, then adjust {{25 * 10^6}} into valid standard form!",
        ],
        explanation:
          "{{2^6 * 5^8 = (2^6 * 5^6) * 5^2 = 25 * 10^6 = (2.5 * 10^1) * 10^6 = 2.5 * 10^7}}. Forgetting to add 1 to the exponent when adjusting 25 to 2.5 wrongly leaves {{2.5 * 10^6}}, and adding exponents across different bases wrongly produces {{1 * 10^14}}.",
      },
      {
        id: "indices-standard-form-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{4.2 * 10^(-5) - 7 * 10^(-6)}} in standard form.",
        options: ["{{3.5 * 10^(-6)}}", "{{2.8 * 10^(-5)}}", "{{3.5 * 10^(-5)}}", "{{ -2.8 * 10^1}}"],
        answerIndex: 2,
        hints: [
          "Notice {{10^(-5)}} is larger than {{10^(-6)}}! Rewrite {{7 * 10^(-6)}} as {{0.7 * 10^(-5)}}.",
          "Compute {{(4.2 - 0.7) * 10^(-5)}}.",
        ],
        explanation:
          "{{4.2 * 10^(-5) - 0.7 * 10^(-5) = 3.5 * 10^(-5)}} (check: `0.000042 − 0.000007 = 0.000035`). Keeping the smaller power {{10^(-6)}} makes the answer ten times too small, and subtracting 4.2 − 7 directly ignores place value.",
      },
      {
        id: "indices-standard-form-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "A human hair is {{7 * 10^(-5)}} m thick and a DNA helix is {{2.5 * 10^(-9)}} m wide. How many times wider is the hair than the DNA helix, in standard form?",
        options: ["{{2.8 * 10^4}}", "{{2.8 * 10^(-14)}}", "{{2.8 * 10^(-4)}}", "{{2.8 * 10^5}}"],
        answerIndex: 0,
        hints: [
          "Divide the hair thickness by the DNA width: {{(7 * 10^(-5)) / (2.5 * 10^(-9))}}.",
          "Divide {{7 / 2.5 = 2.8}} and watch the double negative in {{ -5 - (-9) }}.",
        ],
        explanation:
          "{{(7 / 2.5) * 10^(-5 - (-9)) = 2.8 * 10^4}} (= 28,000 times wider). Adding the negative exponents wrongly gives {{10^(-14)}}, while subtracting backwards ({{ -9 - (-5) }}) wrongly gives {{10^(-4)}}.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4: INDEX LAWS & BASE TRANSFORMATIONS
  // =========================================================================
  {
    id: "indices-standard-form-m4",
    title: "MCQ Paper 4 — Index Laws & Base Transformations",
    questions: [
      {
        id: "indices-standard-form-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "index-laws",
        question: "Simplify {{(a^7 * a^4) / a^2}}.",
        options: ["{{a^13}}", "{{a^5}}", "{{a^9}}", "{{a^14}}"],
        answerIndex: 2,
        hints: [
          "Add the exponents in the numerator first ({{7 + 4 = 11}}), then subtract the denominator's exponent 2.",
        ],
        explanation:
          "{{a^(7+4) / a^2 = a^11 / a^2 = a^(11-2) = a^9}}. Adding 2 instead of subtracting wrongly gives {{a^13}}, while computing {{7 - 4 + 2}} wrongly produces {{a^5}}.",
      },
      {
        id: "indices-standard-form-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Which expression is **NOT** equivalent to {{x^12}}?",
        options: ["{{(x^6)^6}}", "{{(x^3)^4}}", "{{x^15 / x^3}}", "{{x^5 * x^7}}"],
        answerIndex: 0,
        hints: [
          "Apply the appropriate index law to each of the four expressions.",
          "Remember power-of-a-power **multiplies** the indices rather than adding them!",
        ],
        explanation:
          "{{(x^6)^6 = x^(6*6) = x^36}}, NOT {{x^12}} — confusing {{(x^6)^6}} with {{x^6 * x^6}} is a classic error. Meanwhile {{(x^3)^4}}, {{x^15 / x^3}}, and {{x^5 * x^7}} all equal {{x^12}}.",
      },
      {
        id: "indices-standard-form-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{(4c^3d)^2}} completely.",
        options: ["{{8c^6d^2}}", "{{16c^5d^2}}", "{{4c^6d^2}}", "{{16c^6d^2}}"],
        answerIndex: 3,
        hints: [
          "Square EVERY factor inside the bracket: {{4^2}}, {{(c^3)^2}}, and {{d^2}}.",
          "Remember {{4^2 = 16}} (not {{4 * 2 = 8}}) and multiply the exponent of {{c}} by 2.",
        ],
        explanation:
          "{{(4c^3d)^2 = 4^2 * (c^3)^2 * d^2 = 16c^6d^2}}. Doubling 4 to get 8, leaving 4 unsquared, or adding {{3 + 2 = 5}} on {{c}} are all common traps.",
      },
      {
        id: "indices-standard-form-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "A rectangle has length {{5x^3y}} cm and width {{3xy^4}} cm. What is its area in cm²?",
        options: ["{{8x^4y^5}}", "{{15x^4y^5}}", "{{15x^3y^4}}", "{{15x^4y^4}}"],
        answerIndex: 1,
        hints: [
          "Area = length × width: multiply coefficients ({{5 * 3}}) and add exponents for {{x}} and {{y}}.",
          "Don't forget the hidden exponent 1 on lone letters ({{x = x^1}} and {{y = y^1}})!",
        ],
        explanation:
          "{{(5x^3y) * (3xy^4) = (5 * 3) * x^(3+1) * y^(1+4) = 15x^4y^5}} cm². Adding 5 + 3 = 8 wrongly treats coefficients like exponents, while dropping invisible 1s wrongly leaves {{15x^3y^4}}.",
      },
      {
        id: "indices-standard-form-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Which of these simplifications is **correct**?",
        options: ["{{2^3 * 3^4 = 6^7}}", "{{5^6 / 5^2 = 5^3}}", "{{(7^2)^5 = 7^10}}", "{{4^3 + 4^3 = 4^6}}"],
        answerIndex: 2,
        hints: [
          "Check whether the bases match and whether the correct operation (add, subtract or multiply) is applied to the exponents.",
          "You can only add or subtract indices when the bases are the same, and there is no index law for a sum of powers.",
        ],
        explanation:
          "{{(7^2)^5 = 7^(2*5) = 7^10}} correctly multiplies exponents for a power of a power. By contrast, {{2^3 * 3^4}} has different bases, {{5^6 / 5^2 = 5^4}} (subtract, don't divide exponents), and {{4^3 + 4^3 = 2 * 4^3}} (not {{4^6}}).",
      },
      {
        id: "indices-standard-form-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "zero-negative-indices",
        question: "What is the value of {{(-4)^0}}?",
        options: ["−1", "1", "0", "−4"],
        answerIndex: 1,
        hints: [
          "The brackets include the minus sign inside the base, and {{a^0 = 1}} for ANY non-zero base {{a}}.",
        ],
        explanation:
          "Because −4 is inside the brackets, the entire non-zero base −4 is raised to the power 0: {{(-4)^0 = 1}}. A minus sign outside brackets ({{ -4^0 = -1 }}) would be different, and a zero power is never 0.",
      },
      {
        id: "indices-standard-form-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{(1/3)^(-3)}}.",
        options: ["{{1/27}}", "−27", "9", "27"],
        answerIndex: 3,
        hints: [
          "Flip the fraction to remove the negative sign in the exponent: {{(1/3)^(-3) = (3/1)^3}}.",
          "Evaluate {{3^3 = 3 * 3 * 3}}.",
        ],
        explanation:
          "{{(1/3)^(-3) = 3^3 = 27}}. A negative power creates the reciprocal rather than a negative answer like −27, and computing {{3 * 3 = 9}} confuses cubing with multiplying by 3.",
      },
      {
        id: "indices-standard-form-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{2^(-3) * 2^5}} as an exact value.",
        options: ["4", "{{1/4}}", "256", "−4"],
        answerIndex: 0,
        hints: [
          "The bases are both 2 — keep the base and add the indices: {{ -3 + 5 }}.",
          "Evaluate the resulting positive power of 2.",
        ],
        explanation:
          "{{2^(-3) * 2^5 = 2^(-3+5) = 2^2 = 4}}. Ignoring the minus sign to get {{2^8 = 256}} or placing a minus in front to get −4 are classic negative-index traps.",
      },
      {
        id: "indices-standard-form-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Write {{64^2}} as a single power of 2.",
        options: ["{{2^8}}", "{{2^10}}", "{{2^12}}", "{{2^36}}"],
        answerIndex: 2,
        hints: [
          "Express 64 as a power of 2: {{2^5 = 32}}, so {{2^6 = 64}}.",
          "Substitute into {{(2^6)^2}} and multiply the indices.",
        ],
        explanation:
          "Since {{64 = 2^6}}, we get {{64^2 = (2^6)^2 = 2^(6*2) = 2^12}}. Adding {{6 + 2 = 8}} wrongly gives {{2^8}}, while squaring 6 wrongly gives {{2^36}}.",
      },
      {
        id: "indices-standard-form-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "Write {{5^9 / 125^2}} as a single power of 5.",
        options: ["{{5^3}}", "{{5^4}}", "{{5^15}}", "{{5^7}}"],
        answerIndex: 0,
        hints: [
          "Rewrite 125 as a power of 5: {{125 = 5^3}}.",
          "Simplify {{125^2 = (5^3)^2 = 5^6}}, then divide {{5^9 / 5^6}}.",
        ],
        explanation:
          "{{125^2 = (5^3)^2 = 5^6}}, so {{5^9 / 5^6 = 5^(9-6) = 5^3}}. Writing {{(5^3)^2}} as {{5^5}} wrongly leaves {{5^4}}, while adding exponents wrongly produces {{5^15}}.",
      },
      {
        id: "indices-standard-form-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "standard-form-conversions",
        question: "Write `7,050,000` in standard form.",
        options: ["{{7.05 * 10^5}}", "{{7.05 * 10^4}}", "{{70.5 * 10^5}}", "{{7.05 * 10^6}}"],
        answerIndex: 3,
        hints: [
          "Place the decimal point after the 7 to get 7.05, and count how many places it moved left from `7,050,000.`.",
        ],
        explanation:
          "Moving the decimal point 6 places left gives {{7.05 * 10^6}}. Counting only the 4 trailing zeros wrongly yields {{10^4}}, and {{70.5 * 10^5}} violates {{1 <= A < 10}}.",
      },
      {
        id: "indices-standard-form-m4-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "standard-form-conversions",
        question: "Write `0.00804` in standard form.",
        options: ["{{8.04 * 10^(-2)}}", "{{8.04 * 10^(-3)}}", "{{8.04 * 10^(-4)}}", "{{8.04 * 10^3}}"],
        answerIndex: 1,
        hints: [
          "Count ALL leading zeros before the 8 (including the `0.` in front) to find the negative power of 10.",
        ],
        explanation:
          "The decimal point shifts 3 places right (matching the 3 leading zeros in `0.00804`), giving {{8.04 * 10^(-3)}}. Counting only the 2 zeros after the decimal point wrongly gives {{10^(-2)}}.",
      },
      {
        id: "indices-standard-form-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Which of these numbers is **NOT** in valid standard form?",
        options: ["{{10 * 10^5}}", "{{1 * 10^7}}", "{{9.98 * 10^(-4)}}", "{{4.02 * 10^(-1)}}"],
        answerIndex: 0,
        hints: [
          "Check the strict inequality on the front number {{A}}: {{1 <= A < 10}}.",
          "Notice 1 IS allowed, whereas 10 is NOT allowed!",
        ],
        explanation:
          "Standard form requires {{1 <= A < 10}} — strictly less than 10 — so {{10 * 10^5}} is invalid (it should be written as {{1 * 10^6}}). By contrast, {{1 * 10^7}} is valid because 1 is included in {{1 <= A < 10}}.",
      },
      {
        id: "indices-standard-form-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Rewrite {{380 * 10^4}} in valid standard form.",
        options: ["{{3.8 * 10^2}}", "{{3.8 * 10^5}}", "{{3.8 * 10^6}}", "{{3.8 * 10^7}}"],
        answerIndex: 2,
        hints: [
          "First write 380 itself in standard form: {{380 = 3.8 * 10^2}}.",
          "Combine {{(3.8 * 10^2) * 10^4}} by adding the powers of 10.",
        ],
        explanation:
          "{{380 * 10^4 = (3.8 * 10^2) * 10^4 = 3.8 * 10^6}}. Dividing 380 by 100 must be balanced by adding 2 to the exponent (reaching 6, not subtracting 2 to get 2).",
      },
      {
        id: "indices-standard-form-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Write `3.2 billion` in standard form (using 1 billion = {{10^9}}).",
        options: ["{{3.2 * 10^6}}", "{{32 * 10^8}}", "{{3.2 * 10^8}}", "{{3.2 * 10^9}}"],
        answerIndex: 3,
        hints: [
          "Replace `billion` with {{10^9}}.",
          "Check whether 3.2 already satisfies {{1 <= A < 10}}.",
        ],
        explanation:
          "`3.2 billion` = {{3.2 * 10^9}}, and 3.2 already satisfies {{1 <= 3.2 < 10}}. Confusing billion with million wrongly gives {{10^6}}, while {{32 * 10^8}} fails {{A < 10}}.",
      },
      {
        id: "indices-standard-form-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "standard-form-calculations",
        question: "Work out {{(9 * 10^8) / (3 * 10^2)}} in standard form.",
        options: ["{{3 * 10^4}}", "{{3 * 10^6}}", "{{6 * 10^6}}", "{{3 * 10^10}}"],
        answerIndex: 1,
        hints: [
          "Divide the front numbers ({{9 / 3}}) and subtract the powers of 10 ({{8 - 2}}).",
        ],
        explanation:
          "{{(9 / 3) * 10^(8-2) = 3 * 10^6}}. Dividing the exponents ({{8 / 2 = 4}}) wrongly gives {{3 * 10^4}}, while subtracting {{9 - 3 = 6}} wrongly treats the front numbers like exponents.",
      },
      {
        id: "indices-standard-form-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{(6 * 10^3) * (8 * 10^4)}} in standard form.",
        options: ["{{4.8 * 10^8}}", "{{4.8 * 10^7}}", "{{4.8 * 10^6}}", "{{48 * 10^7}}"],
        answerIndex: 0,
        hints: [
          "Multiply {{6 * 8 = 48}} and add exponents {{3 + 4 = 7}}, giving {{48 * 10^7}}.",
          "Adjust {{48 = 4.8 * 10^1}} and combine with {{10^7}}.",
        ],
        explanation:
          "{{48 * 10^7 = (4.8 * 10^1) * 10^7 = 4.8 * 10^8}}. Leaving {{48 * 10^7}} is unfinished, while {{4.8 * 10^6}} shifts the exponent in the wrong direction.",
      },
      {
        id: "indices-standard-form-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "Work out {{(2 * 10^6) / (5 * 10^2)}} in standard form.",
        options: ["{{0.4 * 10^4}}", "{{4 * 10^5}}", "{{2.5 * 10^4}}", "{{4 * 10^3}}"],
        answerIndex: 3,
        hints: [
          "Divide {{2 / 5 = 0.4}} and subtract powers {{6 - 2 = 4}}, giving {{0.4 * 10^4}}.",
          "Rewrite {{0.4 = 4 * 10^(-1)}} and combine with {{10^4}}.",
        ],
        explanation:
          "{{(2 / 5) * 10^(6-2) = 0.4 * 10^4 = (4 * 10^(-1)) * 10^4 = 4 * 10^3}} (= 4,000). Dividing the wrong way ({{5 / 2 = 2.5}}) or adding 1 to the power ({{4 * 10^5}}) are frequent errors.",
      },
      {
        id: "indices-standard-form-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{6.4 * 10^5 + 5.8 * 10^5}} in standard form.",
        options: ["{{1.22 * 10^11}}", "{{1.22 * 10^6}}", "{{12.2 * 10^5}}", "{{1.22 * 10^5}}"],
        answerIndex: 1,
        hints: [
          "The powers of 10 already match! Add {{6.4 + 5.8 = 12.2}} and keep {{10^5}}.",
          "Adjust {{12.2 * 10^5}} because 12.2 is greater than or equal to 10.",
        ],
        explanation:
          "{{(6.4 + 5.8) * 10^5 = 12.2 * 10^5 = (1.22 * 10^1) * 10^5 = 1.22 * 10^6}}. Adding the powers of 10 during addition wrongly gives {{10^11}}, and leaving {{12.2 * 10^5}} violates {{A < 10}}.",
      },
      {
        id: "indices-standard-form-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{(3 * 10^(-3))^2}} in standard form.",
        options: ["{{6 * 10^(-6)}}", "{{9 * 10^9}}", "{{9 * 10^(-6)}}", "{{9 * 10^(-5)}}"],
        answerIndex: 2,
        hints: [
          "Square BOTH factors inside the bracket: {{3^2}} and {{(10^(-3))^2}}.",
          "Multiply the exponents for the power of 10: {{ -3 * 2 }}.",
        ],
        explanation:
          "{{3^2 * (10^(-3))^2 = 9 * 10^(-6)}} (check: `0.003² = 0.000009`). Doubling 3 to get 6 instead of squaring it, or squaring −3 to get +9 in the exponent, are common traps.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5: REAL-WORLD & MULTI-STEP APPLICATIONS
  // =========================================================================
  {
    id: "indices-standard-form-m5",
    title: "MCQ Paper 5 — Real-World & Multi-Step Applications",
    questions: [
      {
        id: "indices-standard-form-m5-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{(35p^7q^4) / (7p^2q^4)}}.",
        options: ["{{5p^5q}}", "{{5p^5}}", "{{28p^5}}", "{{5p^5q^8}}"],
        answerIndex: 1,
        hints: [
          "Divide {{35 / 7 = 5}} and subtract indices for {{p}} and {{q}} separately.",
          "Remember {{q^(4-4) = q^0 = 1}}, so {{q}} cancels out completely!",
        ],
        explanation:
          "{{35 / 7 = 5}}, {{p^(7-2) = p^5}}, and {{q^4 / q^4 = q^0 = 1}}, leaving {{5p^5}}. Leaving a stray {{q}} wrongly assumes {{q^0 = q}}, while subtracting {{35 - 7}} wrongly gives 28.",
      },
      {
        id: "indices-standard-form-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "A cube has side length {{2a^2}} cm. What is its volume in cm³?",
        options: ["{{6a^6}}", "{{2a^6}}", "{{8a^5}}", "{{8a^6}}"],
        answerIndex: 3,
        hints: [
          "Volume of a cube = {{(side)^3 = (2a^2)^3}}.",
          "Cube BOTH the coefficient 2 ({{2^3 = 8}}) and the power {{(a^2)^3}}.",
        ],
        explanation:
          "{{(2a^2)^3 = 2^3 * (a^2)^3 = 8a^6}} cm³. Multiplying {{2 * 3 = 6}} wrongly gives {{6a^6}}, and adding the indices {{2 + 3 = 5}} wrongly gives {{8a^5}}.",
      },
      {
        id: "indices-standard-form-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Find the missing exponent {{m}} so that {{(x^m)^3 * x^6 = x^24}}.",
        options: ["6", "8", "10", "15"],
        answerIndex: 0,
        hints: [
          "Simplify the left side using index laws: {{(x^m)^3 * x^6 = x^(3m) * x^6 = x^(3m + 6)}}.",
          "Equate the exponents: {{3m + 6 = 24}} and solve for {{m}}.",
        ],
        explanation:
          "{{x^(3m + 6) = x^24}} ⇒ {{3m + 6 = 24}} ⇒ {{3m = 18}} ⇒ {{m = 6}}. Adding {{m + 3 + 6 = 24}} wrongly gives 15, while ignoring {{x^6}} and computing {{24 / 3}} wrongly gives 8.",
      },
      {
        id: "indices-standard-form-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "index-laws",
        question: "Simplify {{(2a^3b^2)^3 * (3ab^4)}}.",
        options: ["{{18a^10b^10}}", "{{24a^9b^10}}", "{{24a^10b^10}}", "{{24a^7b^9}}"],
        answerIndex: 2,
        hints: [
          "Expand the cubed bracket first: {{(2a^3b^2)^3 = 8a^9b^6}}.",
          "Now multiply {{8a^9b^6 * 3a^1b^4}} — remember the lone {{a}} has exponent 1!",
        ],
        explanation:
          "{{8a^9b^6 * 3a^1b^4 = (8 * 3) * a^(9+1) * b^(6+4) = 24a^10b^10}}. Computing {{2 * 3 = 6}} instead of {{2^3 = 8}} wrongly leads to 18, and dropping the exponent 1 on {{a}} wrongly leaves {{a^9}}.",
      },
      {
        id: "indices-standard-form-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "index-laws",
        question: "Simplify {{(10x^4y^(-2)) / (2x^(-1)y^3)}} and write your answer with **positive indices**.",
        options: ["{{(5x^5)/(y^5)}}", "{{(5x^3)/(y^5)}}", "{{5x^5y}}", "{{(5x^3)/y}}"],
        answerIndex: 0,
        hints: [
          "Divide {{10 / 2 = 5}} and subtract indices carefully: {{x^(4 - (-1))}} and {{y^(-2 - 3)}}.",
          "Convert the negative power {{y^(-5)}} into {{1/(y^5)}} in the denominator.",
        ],
        explanation:
          "{{5 * x^(4 - (-1)) * y^(-2 - 3) = 5x^5y^(-5) = (5x^5)/(y^5)}}. Missing the double negative in {{4 - (-1)}} wrongly gives {{x^3}}, while computing {{ -2 + 3 = 1 }} wrongly puts {{y}} on top.",
      },
      {
        id: "indices-standard-form-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{4 * 2^(-3) + 5^0}} as an improper fraction.",
        options: ["{{1/2}}", "−31", "{{11/2}}", "{{3/2}}"],
        answerIndex: 3,
        hints: [
          "Evaluate each power first: {{2^(-3) = 1/8}} and {{5^0 = 1}}.",
          "Multiply {{4 * (1/8) = 1/2}}, then add 1.",
        ],
        explanation:
          "{{4 * (1/8) + 1 = 1/2 + 1 = 3/2}}. Thinking {{5^0 = 0}} wrongly leaves {{1/2}}, thinking {{5^0 = 5}} wrongly gives {{11/2}}, and writing {{2^(-3) = -8}} wrongly yields −31.",
      },
      {
        id: "indices-standard-form-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{(2/3)^(-3)}} as an improper fraction.",
        options: ["{{8/27}}", "{{27/8}}", "{{ -8/27}}", "{{9/6}}"],
        answerIndex: 1,
        hints: [
          "A negative index flips the fraction: {{(2/3)^(-3) = (3/2)^3}}.",
          "Cube both 3 and 2: {{3^3 = 27}} and {{2^3 = 8}}.",
        ],
        explanation:
          "{{(2/3)^(-3) = (3/2)^3 = 27/8}}. Leaving the fraction unflipped wrongly gives {{8/27}}, putting a minus sign in front wrongly gives {{ -8/27}}, and multiplying by 3 instead of cubing wrongly produces {{9/6}}.",
      },
      {
        id: "indices-standard-form-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Solve {{5^(x - 2) = 1/25}}.",
        options: ["{{x = 4}}", "{{x = -4}}", "{{x = 0}}", "{{x = -2}}"],
        answerIndex: 2,
        hints: [
          "Write {{1/25}} as a negative power of 5: {{1/25 = 5^(-2)}}.",
          "Equate the exponents: {{x - 2 = -2}} and solve for {{x}}.",
        ],
        explanation:
          "{{5^(x - 2) = 5^(-2)}} ⇒ {{x - 2 = -2}} ⇒ {{x = 0}} (check: {{5^(0 - 2) = 5^(-2) = 1/25}} ✓). Dropping the minus sign on {{1/25}} wrongly gives {{x = 4}}, while subtracting 2 instead of adding 2 wrongly yields {{x = -4}}.",
      },
      {
        id: "indices-standard-form-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Write {{8^3 * 16^(-1)}} as a single power of 2.",
        options: ["{{2^5}}", "{{2^13}}", "{{2^2}}", "{{2^(-36)}}"],
        answerIndex: 0,
        hints: [
          "Rewrite 8 and 16 as powers of 2: {{8 = 2^3}} and {{16 = 2^4}}.",
          "Simplify {{(2^3)^3 * (2^4)^(-1) = 2^9 * 2^(-4)}} and add the exponents.",
        ],
        explanation:
          "{{(2^3)^3 * (2^4)^(-1) = 2^9 * 2^(-4) = 2^(9 + (-4)) = 2^5}} (check: `512 ÷ 16 = 32 = 2^5` ✓). Ignoring the minus sign wrongly gives {{2^13}}, and multiplying 9 by −4 wrongly yields {{2^(-36)}}.",
      },
      {
        id: "indices-standard-form-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "In binary computing, 1 kibibyte equals {{2^10}} bytes. How many kibibytes are in {{4^12}} bytes, written as a power of 2?",
        options: ["{{2^2}}", "{{2^4}}", "{{2^34}}", "{{2^14}}"],
        answerIndex: 3,
        hints: [
          "First convert {{4^12}} bytes into base 2: {{4^12 = (2^2)^12 = 2^24}} bytes.",
          "Divide total bytes by {{2^10}} bytes per kibibyte using the division law.",
        ],
        explanation:
          "{{4^12 = (2^2)^12 = 2^24}} bytes, and {{2^24 / 2^10 = 2^(24-10) = 2^14}} kibibytes. Subtracting {{12 - 10 = 2}} forgets to change base 4 to base 2, while adding {{24 + 10}} wrongly gives {{2^34}}.",
      },
      {
        id: "indices-standard-form-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Earth is approximately `150,000,000` km from the Sun. Write this distance in standard form.",
        options: ["{{1.5 * 10^7}} km", "{{1.5 * 10^8}} km", "{{15 * 10^7}} km", "{{1.5 * 10^9}} km"],
        answerIndex: 1,
        hints: [
          "Place the decimal point after the 1 to get 1.5.",
          "Count how many places the decimal point shifts left from `150,000,000.` to `1.5`.",
        ],
        explanation:
          "The decimal point shifts 8 places left from `150,000,000.` to `1.5`, giving {{1.5 * 10^8}} km. Counting only the 7 trailing zeros wrongly gives {{1.5 * 10^7}} km, and {{15 * 10^7}} km fails {{1 <= A < 10}}.",
      },
      {
        id: "indices-standard-form-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "A red blood cell is `0.000 007 5` m wide. Write this width in standard form.",
        options: ["{{7.5 * 10^(-5)}} m", "{{7.5 * 10^(-7)}} m", "{{7.5 * 10^(-6)}} m", "{{75 * 10^(-7)}} m"],
        answerIndex: 2,
        hints: [
          "The width is less than 1, so the power of 10 is negative.",
          "Count ALL leading zeros before the 7 (including the `0.` at the start).",
        ],
        explanation:
          "There are 6 leading zeros before the 7, so shifting the decimal point 6 places right gives {{7.5 * 10^(-6)}} m. Counting only the 5 zeros after the decimal point wrongly gives {{10^(-5)}}.",
      },
      {
        id: "indices-standard-form-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Rewrite {{0.0042 * 10^5}} in valid standard form.",
        options: ["{{4.2 * 10^8}}", "{{4.2 * 10^3}}", "{{4.2 * 10^(-2)}}", "{{4.2 * 10^2}}"],
        answerIndex: 3,
        hints: [
          "First write `0.0042` itself in standard form: {{4.2 * 10^(-3)}}.",
          "Combine {{(4.2 * 10^(-3)) * 10^5}} by adding {{ -3 + 5 }}.",
        ],
        explanation:
          "{{0.0042 * 10^5 = (4.2 * 10^(-3)) * 10^5 = 4.2 * 10^2}} (= 420). Adding 3 instead of subtracting 3 wrongly produces {{4.2 * 10^8}}, while counting only 2 zeros after the decimal point wrongly gives {{4.2 * 10^3}}.",
      },
      {
        id: "indices-standard-form-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Which of these four numbers is the **second largest**?",
        options: ["0.0024", "{{6.1 * 10^(-3)}}", "{{8.9 * 10^(-4)}}", "{{9.7 * 10^(-5)}}"],
        answerIndex: 0,
        hints: [
          "Convert `0.0024` into standard form ({{2.4 * 10^(-3)}}) so all four are in the same format.",
          "Compare powers of 10 first ({{ -3 > -4 > -5 }}), then break the tie at {{10^(-3)}}.",
        ],
        explanation:
          "In descending order: {{6.1 * 10^(-3)}} > {{2.4 * 10^(-3)}} (`0.0024`) > {{8.9 * 10^(-4)}} > {{9.7 * 10^(-5)}}, so `0.0024` is the second largest. Focusing on the big front digits 8.9 or 9.7 instead of the powers of 10 is the main trap.",
      },
      {
        id: "indices-standard-form-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Convert {{9.04 * 10^(-5)}} into an ordinary decimal.",
        options: ["0.00000904", "0.000904", "0.0000904", "904,000"],
        answerIndex: 2,
        hints: [
          "Multiplying by {{10^(-5)}} shifts the decimal point 5 places to the left.",
          "Check: power −5 produces 5 leading zeros in total (`0.0000…`).",
        ],
        explanation:
          "Shifting 5 places left gives `0.0000904` (5 leading zeros: one before the decimal point and four after it). Putting 5 zeros *after* the decimal point wrongly gives `0.00000904`, which is ten times too small.",
      },
      {
        id: "indices-standard-form-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "A spacecraft travels {{4.5 * 10^8}} km at a steady speed of {{1.5 * 10^4}} km/h. How many hours does the journey take, in standard form?",
        options: ["{{3 * 10^4}} hours", "{{3 * 10^2}} hours", "{{6.75 * 10^12}} hours", "{{3 * 10^12}} hours"],
        answerIndex: 0,
        hints: [
          "Use {{Time = Distance / Speed}}.",
          "Divide {{4.5 / 1.5 = 3}} and subtract exponents {{8 - 4 = 4}}.",
        ],
        explanation:
          "{{Time = (4.5 * 10^8) / (1.5 * 10^4) = 3 * 10^4}} hours. Dividing the exponents ({{8 / 4 = 2}}) wrongly yields {{3 * 10^2}} hours, while multiplying distance by speed wrongly gives {{6.75 * 10^12}} hours.",
      },
      {
        id: "indices-standard-form-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "A factory makes {{2.5 * 10^6}} microchips per day, each of mass {{4 * 10^(-3)}} g. What is the total daily mass in grams, in standard form?",
        options: ["{{10 * 10^3}} g", "{{1 * 10^3}} g", "{{1 * 10^2}} g", "{{1 * 10^4}} g"],
        answerIndex: 3,
        hints: [
          "Multiply {{2.5 * 4 = 10}} and add exponents {{6 + (-3) = 3}}, giving {{10 * 10^3}} g.",
          "Remember 10 is NOT strictly less than 10 — adjust {{10 = 1 * 10^1}}!",
        ],
        explanation:
          "{{(2.5 * 4) * 10^(6 + (-3)) = 10 * 10^3 = (1 * 10^1) * 10^3 = 1 * 10^4}} g (= 10,000 g). Leaving {{10 * 10^3}} g fails {{1 <= A < 10}}, and dropping the factor of 10 wrongly gives {{1 * 10^3}} g.",
      },
      {
        id: "indices-standard-form-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question: "City X has population {{3.4 * 10^6}} and City Y has population {{8.5 * 10^5}}. Find the difference between their populations in standard form.",
        options: ["{{5.1 * 10^5}}", "{{2.55 * 10^6}}", "{{2.55 * 10^5}}", "{{4.25 * 10^6}}"],
        answerIndex: 1,
        hints: [
          "Match both populations to the larger power {{10^6}}: {{8.5 * 10^5 = 0.85 * 10^6}}.",
          "Subtract {{3.4 - 0.85}} while keeping {{10^6}}.",
        ],
        explanation:
          "{{3.4 * 10^6 - 0.85 * 10^6 = 2.55 * 10^6}} (`3,400,000 − 850,000 = 2,550,000`). Subtracting {{8.5 - 3.4 = 5.1}} ignores the different powers of 10, while adding instead of subtracting gives {{4.25 * 10^6}}.",
      },
      {
        id: "indices-standard-form-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{5 * 10^7 + 6 * 10^5}} in standard form.",
        options: ["{{5.6 * 10^7}}", "{{1.1 * 10^13}}", "{{5.06 * 10^7}}", "{{5.06 * 10^5}}"],
        answerIndex: 2,
        hints: [
          "Notice the powers differ by **2** ({{10^7}} vs {{10^5}})!",
          "Rewrite {{6 * 10^5 = 0.06 * 10^7}}, then add {{5 + 0.06}}.",
        ],
        explanation:
          "{{5 * 10^7 + 0.06 * 10^7 = 5.06 * 10^7}} (`50,000,000 + 600,000 = 50,600,000`). Shifting the decimal point only 1 place instead of 2 wrongly gives {{5.6 * 10^7}}, and adding exponents wrongly yields {{1.1 * 10^13}}.",
      },
      {
        id: "indices-standard-form-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "To evaluate {{(6 * 10^8) / (3 * 10^2)}}, Liam types `6 × 10^8 ÷ 3 × 10^2` into his calculator without brackets. What wrong result does the calculator display?",
        options: ["{{2 * 10^6}}", "{{2 * 10^10}}", "{{2 * 10^4}}", "{{1.8 * 10^11}}"],
        answerIndex: 1,
        hints: [
          "Without brackets, a calculator evaluates multiplication and division strictly left to right.",
          "Compute {{(6 * 10^8 / 3) * 10^2}}.",
        ],
        explanation:
          "Working left to right gives {{(6 * 10^8 / 3) * 10^2 = (2 * 10^8) * 10^2 = 2 * 10^10}}, which is {{10^4}} times larger than the true quotient {{2 * 10^6}}! Always wrap the denominator in brackets or use the `×10ˣ` key.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6: MASTERY & CHALLENGE
  // =========================================================================
  {
    id: "indices-standard-form-m6",
    title: "MCQ Paper 6 — Mastery & Challenge",
    questions: [
      {
        id: "indices-standard-form-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "index-laws",
        question: "Express {{5^6 + 5^6 + 5^6 + 5^6 + 5^6}} as a single power of 5.",
        options: ["{{5^30}}", "{{25^6}}", "{{5^11}}", "{{5^7}}"],
        answerIndex: 3,
        hints: [
          "You are **adding** 5 identical copies of {{5^6}}, not multiplying them.",
          "Factor out {{5^6}}: five copies equal {{5 * 5^6 = 5^1 * 5^6}}.",
        ],
        explanation:
          "Five identical copies of {{5^6}} equal {{5 * 5^6 = 5^1 * 5^6 = 5^7}}. Adding the five 6s to get {{5^30}} mistakenly applies the multiplication law to addition.",
      },
      {
        id: "indices-standard-form-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "index-laws",
        question: "Simplify {{((3m^2n)^3) / (9m^4n^5)}} and write your answer with **positive indices**.",
        options: ["{{(m^2)/(n^2)}}", "{{(3m^2)/(n^2)}}", "{{3m^2n^2}}", "{{(3m^10)/(n^2)}}"],
        answerIndex: 1,
        hints: [
          "Expand the numerator first: {{(3m^2n)^3 = 3^3 * m^6 * n^3 = 27m^6n^3}}.",
          "Divide by {{9m^4n^5}} and move any negative power to the denominator.",
        ],
        explanation:
          "{{(27m^6n^3) / (9m^4n^5) = 3m^(6-4)n^(3-5) = 3m^2n^(-2) = (3m^2)/(n^2)}}. Computing {{3 * 3 = 9}} instead of {{3^3 = 27}} wrongly cancels the coefficient to 1, while putting {{n^2}} on top ignores the minus sign in {{3 - 5 = -2}}.",
      },
      {
        id: "indices-standard-form-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "index-laws",
        question: "Given that {{2^m = 5}} and {{2^n = 3}}, what is the exact value of {{2^(m + n)}}?",
        options: ["15", "8", "30", "125"],
        answerIndex: 0,
        hints: [
          "Use the multiplication law in reverse: {{2^(m + n) = 2^m * 2^n}}.",
          "Substitute the given values of {{2^m}} and {{2^n}} directly — you don't need to find {{m}} or {{n}}!",
        ],
        explanation:
          "By the multiplication law, {{2^(m + n) = 2^m * 2^n = 5 * 3 = 15}}. Adding {{5 + 3 = 8}} wrongly replaces multiplication with addition, while {{5^3 = 125}} uses 3 as the index, but 3 is the value of {{2^n}}, not of {{n}}.",
      },
      {
        id: "indices-standard-form-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "index-laws",
        question: "Given that {{3^p = 7}}, what is the exact value of {{3^(2p)}}?",
        options: ["14", "21", "49", "63"],
        answerIndex: 2,
        hints: [
          "Use the power-of-a-power law in reverse: {{3^(2p) = (3^p)^2}}.",
          "Substitute {{3^p = 7}} into the bracket and square it.",
        ],
        explanation:
          "{{3^(2p) = (3^p)^2 = 7^2 = 49}}. Doubling 7 to get 14 wrongly confuses multiplying the exponent by 2 with multiplying the whole power by 2, while 63 corresponds to {{3^(p + 2) = 9 * 7}}.",
      },
      {
        id: "indices-standard-form-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "index-laws",
        question: "Which expression equals {{2^12 - 2^11}}?",
        options: ["{{2^1}}", "{{0^1}}", "{{2^10}}", "{{2^11}}"],
        answerIndex: 3,
        hints: [
          "Never subtract exponents across a minus sign — factor out the smaller power {{2^11}} instead.",
          "Rewrite {{2^12 = 2 * 2^11}}, so {{2^12 - 2^11 = 2^11(2 - 1)}}.",
        ],
        explanation:
          "Factoring out {{2^11}} gives {{2^11(2 - 1) = 1 * 2^11 = 2^11}} (check: `4096 − 2048 = 2048`). Subtracting exponents ({{12 - 11 = 1}}) wrongly treats subtraction as division.",
      },
      {
        id: "indices-standard-form-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{(2x)^(-3)}} when {{x = 1/4}}.",
        options: ["8", "{{1/8}}", "128", "−8"],
        answerIndex: 0,
        hints: [
          "Substitute {{x = 1/4}} inside the bracket first: {{2x = 2 * (1/4) = 1/2}}.",
          "Now flip the fraction for the negative index: {{(1/2)^(-3) = 2^3}}.",
        ],
        explanation:
          "Inside the bracket, {{2 * (1/4) = 1/2}}, so {{(1/2)^(-3) = 2^3 = 8}}. Applying the power −3 only to {{x}} wrongly gives {{2 * 64 = 128}}, while forgetting to invert wrongly gives {{1/8}}.",
      },
      {
        id: "indices-standard-form-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "Solve {{27^x = 9^(x + 2)}} for {{x}}.",
        options: ["{{x = 2}}", "{{x = 6}}", "{{x = 4}}", "{{x = 1}}"],
        answerIndex: 2,
        hints: [
          "Rewrite both sides in base 3: {{27 = 3^3}} and {{9 = 3^2}}.",
          "Expand {{(3^2)^(x + 2) = 3^(2x + 4)}} carefully, then equate {{3x = 2x + 4}}.",
        ],
        explanation:
          "{{(3^3)^x = (3^2)^(x + 2)}} ⇒ {{3^(3x) = 3^(2x + 4)}} ⇒ {{3x = 2x + 4}} ⇒ {{x = 4}} (check: {{27^4 = 3^12 = 9^6}} ✓). Forgetting to multiply the +2 by 2 wrongly yields {{3x = 2x + 2}} ⇒ {{x = 2}}.",
      },
      {
        id: "indices-standard-form-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "Solve {{(1/4)^x = 32}} for {{x}}.",
        options: ["{{x = 5/2}}", "{{x = -5/2}}", "{{x = -8}}", "{{x = -2/5}}"],
        answerIndex: 1,
        hints: [
          "Rewrite both sides in base 2: {{1/4 = 2^(-2)}} and {{32 = 2^5}}.",
          "Simplify {{(2^(-2))^x = 2^(-2x)}} and equate {{ -2x = 5 }}.",
        ],
        explanation:
          "{{(2^(-2))^x = 2^5}} ⇒ {{ -2x = 5 }} ⇒ {{x = -5/2}}. Dropping the minus sign on {{1/4 = 2^(-2)}} wrongly gives {{x = 5/2}}, while inverting the fraction wrongly gives {{ -2/5 }}.",
      },
      {
        id: "indices-standard-form-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question: "Evaluate {{(1/2)^(-3) + (-2)^3}}.",
        options: ["16", "−16", "{{ -63/8}}", "0"],
        answerIndex: 3,
        hints: [
          "Evaluate each term carefully: a negative index flips {{1/2}} into 2, whereas an odd power of −2 stays negative.",
          "Compute {{2^3}} and {{(-2) * (-2) * (-2)}}, then add them.",
        ],
        explanation:
          "{{(1/2)^(-3) = 2^3 = 8}} and {{(-2)^3 = -8}}, so {{8 + (-8) = 0}}. Confusing the negative exponent with a negative sign gives −16, while forgetting that a negative base cubed stays negative gives 16.",
      },
      {
        id: "indices-standard-form-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question: "Write {{(8^(-2)) / (4^(-5))}} as a single power of 2.",
        options: ["{{2^(-16)}}", "{{2^4}}", "{{2^(-4)}}", "{{2^3}}"],
        answerIndex: 1,
        hints: [
          "Rewrite 8 and 4 in base 2: {{(2^3)^(-2) = 2^(-6)}} and {{(2^2)^(-5) = 2^(-10)}}.",
          "Divide by subtracting exponents carefully: {{ -6 - (-10) }}.",
        ],
        explanation:
          "{{2^(-6) / 2^(-10) = 2^(-6 - (-10)) = 2^(-6 + 10) = 2^4}} (= 16). Missing the double negative gives {{2^(-16)}}, while forgetting to change bases and computing {{ -2 - (-5) }} wrongly yields {{2^3}}.",
      },
      {
        id: "indices-standard-form-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "How many zeros lie **between** the decimal point and the first non-zero digit of {{6.4 * 10^(-7)}} when written as an ordinary decimal?",
        options: ["6", "7", "8", "5"],
        answerIndex: 0,
        hints: [
          "Convert {{6.4 * 10^(-7)}} into an ordinary decimal: there are 7 leading zeros in total, INCLUDING the zero before the decimal point.",
          "Write `0.00000064` and count only the zeros *after* the decimal point.",
        ],
        explanation:
          "{{6.4 * 10^(-7) = 0.00000064}}, which has 7 leading zeros in total: 1 before the decimal point and **6** between the decimal point and the 6. Answering 7 confuses total leading zeros with zeros after the decimal point.",
      },
      {
        id: "indices-standard-form-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "A number {{N}} is written in valid standard form as {{A * 10^5}}. Which inequality MUST be true for {{N}}?",
        options: [
          "{{10000 <= N < 100000}}",
          "{{100000 < N <= 1000000}}",
          "{{1000000 <= N < 10000000}}",
          "{{100000 <= N < 1000000}}",
        ],
        answerIndex: 3,
        hints: [
          "Start from the standard form condition {{1 <= A < 10}}.",
          "Multiply every part of that inequality by {{10^5 = 100,000}}.",
        ],
        explanation:
          "Multiplying {{1 <= A < 10}} by {{10^5 = 100,000}} gives {{100000 <= N < 1000000}}. Swapping the strict and inclusive signs ({{100000 < N <= 1000000}}) wrongly allows {{A = 10}} and excludes {{A = 1}}.",
      },
      {
        id: "indices-standard-form-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-conversions",
        question: "Write {{1 / (8 * 10^(-4))}} in standard form.",
        options: ["{{1.25 * 10^5}}", "{{1.25 * 10^(-5)}}", "{{1.25 * 10^3}}", "{{8 * 10^4}}"],
        answerIndex: 2,
        hints: [
          "Split the fraction: {{(1/8) * (1 / 10^(-4)) = 0.125 * 10^4}}.",
          "Adjust {{0.125 = 1.25 * 10^(-1)}} and combine with {{10^4}}.",
        ],
        explanation:
          "{{1 / (8 * 10^(-4)) = 0.125 * 10^4 = (1.25 * 10^(-1)) * 10^4 = 1.25 * 10^3}} (= 1,250). Adjusting 0.125 upward to {{10^5}} shifts the exponent in the wrong direction, and leaving 8 on top forgets to take the reciprocal of 8.",
      },
      {
        id: "indices-standard-form-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-conversions",
        question: "Which of these numbers is **closest** in value to `0.0005`?",
        options: ["{{5.01 * 10^(-5)}}", "{{4.8 * 10^(-4)}}", "{{5.1 * 10^(-3)}}", "{{6.2 * 10^(-4)}}"],
        answerIndex: 1,
        hints: [
          "Write `0.0005` in standard form first: {{5 * 10^(-4)}}.",
          "Compare powers of 10 before looking at the front digits — numbers with {{10^(-3)}} or {{10^(-5)}} are ten times too big or too small!",
        ],
        explanation:
          "`0.0005` = {{5 * 10^(-4)}}. Both {{4.8 * 10^(-4)}} (`0.00048`) and {{6.2 * 10^(-4)}} (`0.00062`) share the right scale, and `0.00048` is only `0.00002` away. Choosing {{5.01 * 10^(-5)}} (`0.0000501`) falls for matching front digits while ignoring the exponent!",
      },
      {
        id: "indices-standard-form-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question: "Rewrite {{0.0065 * 10^(-4)}} in valid standard form.",
        options: ["{{6.5 * 10^(-7)}}", "{{6.5 * 10^(-1)}}", "{{6.5 * 10^(-6)}}", "{{6.5 * 10^(-8)}}"],
        answerIndex: 0,
        hints: [
          "Rewrite `0.0065` itself in standard form: {{6.5 * 10^(-3)}}.",
          "Combine {{(6.5 * 10^(-3)) * 10^(-4)}} by adding {{ -3 + (-4) }}.",
        ],
        explanation:
          "{{0.0065 = 6.5 * 10^(-3)}}, so {{(6.5 * 10^(-3)) * 10^(-4) = 6.5 * 10^(-7)}}. Adding 3 instead of subtracting 3 wrongly produces {{6.5 * 10^(-1)}}, while counting only 2 zeros after the decimal point wrongly yields {{6.5 * 10^(-6)}}.",
      },
      {
        id: "indices-standard-form-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{(2 * 10^(-3))^4}} in standard form.",
        options: ["{{1.6 * 10^(-13)}}", "{{8 * 10^(-12)}}", "{{1.6 * 10^(-11)}}", "{{1.6 * 10^(-7)}}"],
        answerIndex: 2,
        hints: [
          "Raise both parts to the power 4: {{2^4 = 16}} and {{(10^(-3))^4 = 10^(-12)}}.",
          "Adjust {{16 * 10^(-12) = (1.6 * 10^1) * 10^(-12)}} — watch {{1 + (-12)}} carefully!",
        ],
        explanation:
          "{{16 * 10^(-12) = (1.6 * 10^1) * 10^(-12) = 1.6 * 10^(-11)}}. Adding 1 to −12 moves UP to −11 (not down to −13!), and computing {{2 * 4 = 8}} forgets to raise 2 to the 4th power.",
      },
      {
        id: "indices-standard-form-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Work out {{3.4 * 10^6 - 3.35 * 10^6}} in standard form.",
        options: ["{{5 * 10^4}}", "{{5 * 10^5}}", "{{5 * 10^8}}", "{{0.05 * 10^6}}"],
        answerIndex: 0,
        hints: [
          "The powers of 10 match, so subtract {{3.4 - 3.35 = 0.05}}, giving {{0.05 * 10^6}}.",
          "Rewrite {{0.05 = 5 * 10^(-2)}} and combine with {{10^6}}.",
        ],
        explanation:
          "{{(3.4 - 3.35) * 10^6 = 0.05 * 10^6 = (5 * 10^(-2)) * 10^6 = 5 * 10^4}} (`50,000`). Shifting only one place wrongly gives {{5 * 10^5}}, while shifting the exponent upward wrongly produces {{5 * 10^8}}.",
      },
      {
        id: "indices-standard-form-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "If {{m = 4 * 10^(-3)}} and {{n = 2 * 10^(-5)}}, find {{m^2 / n}} in standard form.",
        options: ["{{8 * 10^(-11)}}", "{{8 * 10^1}}", "{{4 * 10^(-1)}}", "{{8 * 10^(-1)}}"],
        answerIndex: 3,
        hints: [
          "First square {{m}}: {{m^2 = (4 * 10^(-3))^2 = 16 * 10^(-6)}}.",
          "Divide {{16 * 10^(-6)}} by {{2 * 10^(-5)}}: divide {{16 / 2 = 8}} and compute {{ -6 - (-5) }}.",
        ],
        explanation:
          "{{m^2 / n = (16 * 10^(-6)) / (2 * 10^(-5)) = 8 * 10^(-6 - (-5)) = 8 * 10^(-1)}} (= 0.8). Adding the exponents wrongly gives {{10^(-11)}}, while doubling 4 instead of squaring wrongly gives {{4 * 10^(-1)}}.",
      },
      {
        id: "indices-standard-form-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "One mole of water contains {{6 * 10^23}} molecules, and a single water molecule has mass {{3 * 10^(-23)}} g. Using these rounded values, what is the mass of one mole of water?",
        options: ["{{1.8 * 10^47}} g", "18 g", "1.8 g", "180 g"],
        answerIndex: 1,
        hints: [
          "Multiply the number of molecules by the mass of one molecule: {{(6 * 10^23) * (3 * 10^(-23))}}.",
          "Combine the powers of 10: {{10^23 * 10^(-23) = 10^0 = 1}}!",
        ],
        explanation:
          "{{(6 * 3) * 10^(23 + (-23)) = 18 * 10^0 = 18 * 1 = 18}} g. Adding {{23 + 23 = 46}} ignores the negative exponent and wrongly yields {{1.8 * 10^47}} g.",
      },
      {
        id: "indices-standard-form-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question: "Given {{x = 3 * 10^4}} and {{y = 6 * 10^3}}, work out {{(x + y) / (x - y)}} as a fraction in its simplest form.",
        options: ["3", "{{2/3}}", "{{3/2}}", "5"],
        answerIndex: 2,
        hints: [
          "Match both numbers to {{10^4}}: {{y = 0.6 * 10^4}} (or use `30,000` and `6,000`).",
          "Find {{x + y = 3.6 * 10^4}} and {{x - y = 2.4 * 10^4}}, then divide and simplify.",
        ],
        explanation:
          "{{x + y = 3.6 * 10^4}} and {{x - y = 2.4 * 10^4}}, so {{(x + y) / (x - y) = 3.6 / 2.4 = 36 / 24 = 3/2}}. Inverting the fraction gives {{2/3}}, while ignoring the different powers of 10 wrongly gives {{(3 + 6)/(3 - 6) = -3}}, and dropping the sign gives 3.",
      },
    ],
  },
];
