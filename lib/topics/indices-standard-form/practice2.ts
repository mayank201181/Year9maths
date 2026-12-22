import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: REASONING, ERRORS & CORE METHODS
  // =========================================================================
  {
    id: "indices-standard-form-p3",
    title: "Written Paper 3 — Reasoning, Errors & Core Methods",
    questions: [
      {
        id: "indices-standard-form-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "index-laws",
        question:
          "Noah simplifies {{(4x^3)^2}} and writes {{8x^6}}, while Priya writes {{4x^6}}. Explain the mistake each student made and show the full working to reach the correct simplified answer.",
        marks: 3,
        hints: [
          "Apply the power-of-a-product law: the outer square hits EVERY factor inside the bracket, including the numerical coefficient 4.",
          "Compare {{4^2}} with both {{4 * 2}} and leaving 4 untouched.",
        ],
        modelAnswer:
          "Noah multiplied the coefficient 4 by the exponent 2 (getting 8) instead of squaring 4. Priya left the coefficient 4 unchanged and forgot to apply the outer power 2 to it. Applying the square to every factor gives {{4^2 * (x^3)^2 = 16x^6}}.",
        markScheme: [
          {
            point: "Identify Noah's error: multiplied 4 by 2 instead of squaring 4",
            keywords: ["multiplied", "instead of squaring", "4 * 2", "4 × 2", "doubled"],
          },
          {
            point: "Identify Priya's error: forgot to square / left the coefficient 4 unchanged",
            keywords: ["unchanged", "forgot to apply", "forgot to square", "didn't square", "did not square"],
          },
          {
            point: "Show {{4^2 * (x^3)^2}} leading to the correct answer {{16x^6}}",
            keywords: ["16x^6", "4^2"],
          },
        ],
        commonError:
          "Squaring only the variable part {{(x^3)^2 = x^6}} or doubling the coefficient ({{4 * 2 = 8}}) instead of raising 4 to the power 2 ({{4^2 = 16}}).",
      },
      {
        id: "indices-standard-form-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "index-laws",
        question:
          "Show step-by-step how to simplify {{(15a^7b^2 * 4a^2b^5) / (10a^5b^3)}} completely.",
        marks: 3,
        hints: [
          "Tidy the numerator first: multiply the coefficients ({{15 * 4}}) and add the powers of {{a}} and {{b}} separately.",
          "Divide the simplified numerator by {{10a^5b^3}}, dividing numbers normally and subtracting matching indices.",
        ],
        modelAnswer:
          "First simplify the numerator: multiply coefficients {{15 * 4 = 60}} and add exponents for matching bases to get {{60a^(7+2)b^(2+5) = 60a^9b^7}}. Next divide by {{10a^5b^3}}: divide numbers {{60 / 10 = 6}} and subtract exponents {{a^(9-5) = a^4}} and {{b^(7-3) = b^4}}, giving the fully simplified answer {{6a^4b^4}}.",
        markScheme: [
          {
            point: "Multiply coefficients and add powers in the numerator to obtain {{60a^9b^7}}",
            keywords: ["60a^9b^7", "60"],
          },
          {
            point: "Divide {{60 / 10 = 6}} and subtract matching exponents ({{9 - 5}} and {{7 - 3}})",
            keywords: ["9-5", "9 - 5", "7-3", "7 - 3", "subtract"],
          },
          {
            point: "State the fully simplified final expression {{6a^4b^4}}",
            keywords: ["6a^4b^4"],
          },
        ],
        commonError:
          "Adding the coefficients ({{15 + 4 = 19}}) instead of multiplying them, or multiplying exponents ({{7 * 2 = 14}}) instead of adding them.",
      },
      {
        id: "indices-standard-form-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "zero-negative-indices",
        question:
          "Explain clearly why {{7y^0}} and {{(7y)^0}} give different values (for {{y != 0}}), and state the exact value of each.",
        marks: 2,
        hints: [
          "Check which part of each expression the exponent 0 actually acts on — pay close attention to the brackets!",
        ],
        modelAnswer:
          "Without brackets, the exponent 0 applies only to {{y}}, so {{7y^0 = 7 * 1 = 7}}. With brackets, the entire product {{7y}} is raised to the power 0, and any non-zero base to the power 0 equals 1, so {{(7y)^0 = 1}}.",
        markScheme: [
          {
            point: "Explain that in {{7y^0}} the power 0 acts only on {{y}}, giving {{7 * 1 = 7}}",
            keywords: ["only to y", "only on y", "7 * 1", "7 × 1", "= 7"],
          },
          {
            point: "Explain that brackets in {{(7y)^0}} raise the entire base to 0, giving 1",
            keywords: ["entire", "whole", "= 1", "equals 1"],
          },
        ],
        commonError:
          "Ignoring the brackets and claiming both equal 1, or writing {{y^0 = 0}} instead of {{y^0 = 1}}.",
      },
      {
        id: "indices-standard-form-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question:
          "Explain how to evaluate {{(3/5)^(-2) - 4^0}} without a calculator, giving your final answer as an improper fraction in its simplest form.",
        marks: 3,
        hints: [
          "For a fraction raised to a negative index, flip the fraction to make the index positive: {{(a/b)^(-n) = (b/a)^n}}.",
          "Remember {{4^0 = 1}}, then rewrite 1 with denominator 9 so you can subtract.",
        ],
        modelAnswer:
          "A negative index flips the fraction into its reciprocal, so {{(3/5)^(-2) = (5/3)^2 = 25/9}}. Any non-zero base to the power 0 equals 1, so {{4^0 = 1 = 9/9}}. Subtracting gives {{25/9 - 9/9 = 16/9}}.",
        markScheme: [
          {
            point: "Flip the fraction and square to get {{(5/3)^2 = 25/9}}",
            keywords: ["25/9", "5/3", "reciprocal", "flip"],
          },
          {
            point: "Evaluate {{4^0 = 1}} (which is {{9/9}})",
            keywords: ["9/9", "4^0 = 1", "equals 1"],
          },
          {
            point: "Subtract accurately to obtain the final improper fraction {{16/9}}",
            keywords: ["16/9"],
          },
        ],
        commonError:
          "Writing {{(3/5)^(-2) = -9/25}} (treating a negative exponent as a minus sign instead of a reciprocal) or taking {{4^0 = 0}}.",
      },
      {
        id: "indices-standard-form-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question:
          "Explain why the number `0` cannot be written in valid standard form, and explain why `0.00083` equals {{8.3 * 10^(-4)}} rather than {{8.3 * 10^(-3)}}.",
        marks: 3,
        hints: [
          "Recall the strict rule {{1 <= A < 10}} in {{A * 10^n}} — can {{A * 10^n}} ever equal 0 if {{A >= 1}}?",
          "For `0.00083`, count how many places the decimal point shifts right (including passing the zero before the decimal point).",
        ],
        modelAnswer:
          "Standard form requires {{A * 10^n}} with {{1 <= A < 10}}. Because {{A}} is at least 1 and {{10^n}} is always positive (never zero), their product can never equal 0. For `0.00083`, the decimal point moves 4 places right to sit after the 8 (matching all 4 leading zeros), giving {{8.3 * 10^(-4)}}; writing {{10^(-3)}} mistakenly counts only the 3 zeros after the decimal point.",
        markScheme: [
          {
            point: "State that {{A}} must be at least 1 ({{1 <= A < 10}}), so {{A * 10^n}} can never equal 0",
            keywords: ["1 <= a < 10", "at least 1", "never zero", "always positive", "between 1 and 10"],
          },
          {
            point: "Explain the decimal point shifts 4 places right (4 leading zeros in total)",
            keywords: ["4 places", "four places", "4 leading zeros", "four leading"],
          },
          {
            point: "Say why {{8.3 * 10^(-3)}} is wrong: it counts only the 3 zeros after the decimal point, or it equals `0.0083`, which is 10 times too big",
            keywords: ["3 zeros", "three zeros", "after the decimal"],
          },
        ],
        commonError:
          "Writing {{0 * 10^0}} as valid standard form, or counting only the zeros after the decimal point instead of total decimal-point shifts.",
      },
      {
        id: "indices-standard-form-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question:
          "Order the four numbers {{7.8 * 10^(-5)}}, `0.000 42`, {{3.9 * 10^(-4)}} and {{9.5 * 10^(-6)}} from **smallest to largest**, showing your method clearly.",
        marks: 3,
        hints: [
          "Convert the ordinary decimal `0.000 42` into standard form first so all four numbers share the same format.",
          "Compare the negative powers of 10 FIRST ({{ -6 < -5 < -4 }}), and only compare front numbers when powers tie.",
        ],
        modelAnswer:
          "First write `0.000 42` in standard form: {{4.2 * 10^(-4)}}. Comparing the exponents first gives {{ -6 < -5 < -4 }}, so {{9.5 * 10^(-6)}} is smallest and {{7.8 * 10^(-5)}} is second. Breaking the tie at {{10^(-4)}} using {{3.9 < 4.2}} gives the ascending order: {{9.5 * 10^(-6)}}, {{7.8 * 10^(-5)}}, {{3.9 * 10^(-4)}}, `0.000 42`.",
        markScheme: [
          {
            point: "Convert `0.000 42` into standard form as {{4.2 * 10^(-4)}}",
            keywords: ["4.2 * 10^(-4)", "4.2 × 10^(-4)", "4.2"],
          },
          {
            point: "Compare powers of 10 first ({{ -6 < -5 < -4 }}) and break the tie at {{10^(-4)}} via {{3.9 < 4.2}}",
            keywords: ["-6 < -5 < -4", "exponents first", "powers of 10", "3.9 < 4.2"],
          },
          {
            point: "State the exact ascending order starting with {{9.5 * 10^(-6)}} and ending with `0.000 42`",
            keywords: ["9.5 * 10^(-6), 7.8 * 10^(-5)", "9.5 × 10^(-6), 7.8 × 10^(-5)", "ascending order"],
          },
        ],
        commonError:
          "Thinking {{9.5 * 10^(-6)}} is the biggest because 9.5 is the largest front number, or ordering negative powers backwards as {{ -4 < -5 < -6 }}.",
      },
      {
        id: "indices-standard-form-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question:
          "Show full working to calculate {{(3.2 * 10^4) / (8 * 10^(-3))}}, giving your final answer in standard form.",
        marks: 4,
        hints: [
          "Divide the front numbers ({{3.2 / 8}}) and subtract the exponents carefully: watch the double negative {{4 - (-3)}}!",
          "Your intermediate result has a front number smaller than 1 — rewrite {{0.4 = 4 * 10^(-1)}} to adjust into valid standard form.",
        ],
        modelAnswer:
          "Divide the front numbers: {{3.2 / 8 = 0.4}}. Subtract the powers of 10 carefully: {{4 - (-3) = 4 + 3 = 7}}, giving {{0.4 * 10^7}}. Because 0.4 is less than 1, adjust by replacing {{0.4 = 4 * 10^(-1)}} so {{(4 * 10^(-1)) * 10^7 = 4 * 10^6}}.",
        markScheme: [
          {
            point: "Divide front numbers accurately: {{3.2 / 8 = 0.4}}",
            keywords: ["0.4"],
          },
          {
            point: "Subtract powers of 10 with the double negative: {{4 - (-3) = 7}} (giving {{0.4 * 10^7}})",
            keywords: ["4 - (-3)", "4 + 3", "10^7"],
          },
          {
            point: "Adjust {{0.4}} into standard form as {{4 * 10^(-1)}} (front ×10, exponent −1)",
            keywords: ["4 * 10^(-1)", "4 × 10^(-1)", "less than 1", "subtract 1"],
          },
          {
            point: "State the correct final answer {{4 * 10^6}}",
            keywords: ["4 * 10^6", "4 × 10^6", "10^6"],
          },
        ],
        commonError:
          "Computing {{4 - 3 = 1}} instead of {{4 - (-3) = 7}}, or adjusting {{0.4 * 10^7}} the wrong way to {{4 * 10^8}}.",
      },
      {
        id: "indices-standard-form-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question:
          "Aisha gets {{0.6 * 10^(-3)}} and adjusts it into standard form as {{6 * 10^(-2)}}. Explain why her adjustment goes in the wrong direction, show how to adjust it accurately, and verify using ordinary decimals.",
        marks: 3,
        hints: [
          "Use the see-saw balance rule: multiplying 0.6 by 10 makes the front 10 times bigger, so what must happen to the exponent −3?",
          "Write both {{0.6 * 10^(-3)}} and {{6 * 10^(-2)}} as ordinary decimals to expose the mismatch.",
        ],
        modelAnswer:
          "Multiplying 0.6 by 10 makes the front number 10 times larger, so we must divide {{10^(-3)}} by 10 by subtracting 1 from the exponent, not adding 1. Rewriting {{0.6 = 6 * 10^(-1)}} gives {{(6 * 10^(-1)) * 10^(-3) = 6 * 10^(-4)}} (since {{ -3 - 1 = -4 }}). Checking as ordinary decimals: {{0.6 * 0.001 = 0.0006 = 6 * 10^(-4)}}, whereas Aisha's {{6 * 10^(-2) = 0.06}} is 100 times too big.",
        markScheme: [
          {
            point: "Explain that making the front 10× larger requires subtracting 1 from the exponent (not adding 1)",
            keywords: ["subtracting 1", "subtract 1", "divide", "10 times larger"],
          },
          {
            point: "Show {{(6 * 10^(-1)) * 10^(-3) = 6 * 10^(-4)}} ({{ -3 - 1 = -4 }})",
            keywords: ["6 * 10^(-4)", "6 × 10^(-4)", "-3 - 1", "10^(-4)"],
          },
          {
            point: "Verify with ordinary decimals: `0.0006` vs `0.06`",
            keywords: ["0.0006", "0.06"],
          },
        ],
        commonError:
          "Thinking {{ -3 - 1 }} moves up to −2 instead of down to −4 along the negative number line.",
      },
      {
        id: "indices-standard-form-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "index-laws",
        question:
          "Explain why {{2^7 + 2^7}} equals {{2^8}} rather than {{2^14}} or {{4^7}}, showing an algebraic factorisation step.",
        marks: 3,
        hints: [
          "Factor out {{2^7}} from both terms: {{2^7 + 2^7 = 2^7(? + ?)}}.",
          "Rewrite the factor 2 as {{2^1}} and apply the multiplication law, then explain why {{2^14}} and {{4^7}} do not match.",
        ],
        modelAnswer:
          "Factor out the common power {{2^7}} to get {{2^7(1 + 1) = 2 * 2^7}}. Writing 2 as {{2^1}} and applying the multiplication law gives {{2^1 * 2^7 = 2^(1+7) = 2^8}}. Adding exponents to get {{2^14}} wrongly treats addition as multiplication ({{2^7 * 2^7}}), and adding the bases gives {{4^7 = (2^2)^7 = 2^14}}, which is also far too large ({{2^8 = 256}} whereas {{2^14 = 16,384}}).",
        markScheme: [
          {
            point: "Factor out {{2^7}} to obtain {{2^7(1 + 1) = 2 * 2^7}}",
            keywords: ["2^7(1 + 1)", "2^7(1+1)", "2 * 2^7", "2 × 2^7", "factor"],
          },
          {
            point: "Write 2 as {{2^1}} and add indices to reach {{2^(1+7) = 2^8}}",
            keywords: ["2^1", "1+7", "1 + 7"],
          },
          {
            point: "Explain why {{2^14}} and {{4^7}} are wrong (e.g. indices are added only when multiplying, and the bases are never added)",
            keywords: ["multiplication", "(2^2)^7", "256", "adding the bases"],
          },
        ],
        commonError:
          "Adding the exponents across a plus sign ({{7 + 7 = 14}}) or adding the bases ({{2 + 2 = 4}}).",
      },
      {
        id: "indices-standard-form-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question:
          "Solve {{9^(x + 1) = 27^x}} step-by-step using a common base, and check your solution by substituting back.",
        marks: 4,
        hints: [
          "Spot the shared prime base: both 9 and 27 are powers of **3** ({{9 = 3^2}} and {{27 = 3^3}}).",
          "Wrap substituted powers in brackets so you distribute the 2 onto BOTH {{x}} and 1 in {{(3^2)^(x + 1)}}.",
        ],
        modelAnswer:
          "Rewrite both bases as powers of 3 using brackets: {{(3^2)^(x + 1) = (3^3)^x}}. Applying the power-of-a-power law expands the exponents to {{3^(2x + 2) = 3^(3x)}}. Equating the exponents gives {{2x + 2 = 3x}}, so {{x = 2}}. Check by substituting back: LHS = {{9^(2+1) = 9^3 = 729}} and RHS = {{27^2 = 729}}, confirming both sides match.",
        markScheme: [
          {
            point: "Rewrite both sides in base 3 with brackets: {{(3^2)^(x+1) = (3^3)^x}}",
            keywords: ["(3^2)", "(3^3)", "base 3", "powers of 3"],
          },
          {
            point: "Expand the exponents correctly to {{3^(2x+2) = 3^(3x)}}",
            keywords: ["2x + 2", "2x+2", "3x"],
          },
          {
            point: "Equate exponents and solve to get {{x = 2}}",
            keywords: ["x = 2", "x=2"],
          },
          {
            point: "Verify by substituting back: {{9^3 = 729}} and {{27^2 = 729}}",
            keywords: ["729", "9^3", "27^2"],
          },
        ],
        commonError:
          "Forgetting to multiply the +1 by 2 when expanding {{(3^2)^(x + 1)}}, writing {{3^(2x + 1)}} instead of {{3^(2x + 2)}}.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: MULTI-STEP PROOFS & APPLICATIONS
  // =========================================================================
  {
    id: "indices-standard-form-p4",
    title: "Written Paper 4 — Multi-Step Proofs & Applications",
    questions: [
      {
        id: "indices-standard-form-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "index-laws",
        question:
          "Simplify {{((3p^2q^(-1))^3 * 4p^(-2)q^5) / (6p^3q^(-2))}} completely, writing your final answer with **positive indices**. Show every step clearly.",
        marks: 4,
        hints: [
          "Expand the cubed bracket first: cube 3 ({{3^3 = 27}}) and multiply every exponent inside by 3.",
          "Combine the numerator completely before dividing by {{6p^3q^(-2)}}, watching the double negative when dividing by {{q^(-2)}}.",
        ],
        modelAnswer:
          "First expand the bracket: {{(3p^2q^(-1))^3 = 27p^6q^(-3)}}. Multiply across the numerator: {{(27 * 4) * p^(6 + (-2)) * q^(-3 + 5) = 108p^4q^2}}. Now divide by {{6p^3q^(-2)}}: {{108 / 6 = 18}}, {{p^(4 - 3) = p}}, and {{q^(2 - (-2)) = q^4}}. The fully simplified answer is {{18pq^4}}.",
        markScheme: [
          {
            point: "Expand the cubed bracket accurately to {{27p^6q^(-3)}}",
            keywords: ["27p^6q^(-3)", "27"],
          },
          {
            point: "Simplify the full numerator to {{108p^4q^2}}",
            keywords: ["108p^4q^2", "108"],
          },
          {
            point: "Divide by {{6p^3q^(-2)}}, correctly computing {{q^(2 - (-2)) = q^4}}",
            keywords: ["2 - (-2)", "2-(-2)", "q^4"],
          },
          {
            point: "State the final simplified expression {{18pq^4}}",
            keywords: ["18pq^4", "18p^1q^4"],
          },
        ],
        commonError:
          "Computing {{3 * 3 = 9}} instead of {{3^3 = 27}}, or subtracting {{2 - 2 = 0}} for {{q}} instead of {{2 - (-2) = 4}}.",
      },
      {
        id: "indices-standard-form-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "zero-negative-indices",
        question:
          "Solve {{4^(2x + 1) * 8^x = 16^4}} for {{x}}, showing every change-of-base step clearly.",
        marks: 4,
        hints: [
          "Convert 4, 8 and 16 all into powers of 2: {{4 = 2^2}}, {{8 = 2^3}}, and {{16 = 2^4}}.",
          "Apply power-of-a-power to every bracket, add the exponents on the left, then equate to the exponent on the right.",
        ],
        modelAnswer:
          "Convert every base into base 2 with brackets: {{(2^2)^(2x + 1) * (2^3)^x = (2^4)^4}}. Applying the power-of-a-power rule gives {{2^(4x + 2) * 2^(3x) = 2^16}}. Combining the left side by adding exponents yields {{2^(7x + 2) = 2^16}}. Equating exponents gives {{7x + 2 = 16}} ⇒ {{7x = 14}} ⇒ {{x = 2}}.",
        markScheme: [
          {
            point: "Rewrite all three terms in base 2 using brackets: {{(2^2)^(2x+1) * (2^3)^x = (2^4)^4}}",
            keywords: ["(2^2)", "(2^3)", "(2^4)", "base 2"],
          },
          {
            point: "Apply power-of-a-power to obtain {{2^(4x+2) * 2^(3x) = 2^16}}",
            keywords: ["4x + 2", "4x+2", "2^16"],
          },
          {
            point: "Combine left-hand exponents and equate: {{7x + 2 = 16}}",
            keywords: ["7x + 2 = 16", "7x+2=16", "7x = 14", "7x=14"],
          },
          {
            point: "Solve to find {{x = 2}}",
            keywords: ["x = 2", "x=2"],
          },
        ],
        commonError:
          "Writing {{(2^2)^(2x + 1)}} as {{2^(4x + 1)}} (forgetting to multiply the +1 by 2), or multiplying {{4x + 2}} by {{3x}} instead of adding them.",
      },
      {
        id: "indices-standard-form-p4-q03",
        kind: "written",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question:
          "Evaluate {{(2^(-2) + 4^(-1)) / (2^(-3) - 4^(-2))}} without a calculator, showing all fraction working clearly.",
        marks: 4,
        hints: [
          "Convert every negative power into a positive unit fraction first: {{1/4}}, {{1/4}}, {{1/8}} and {{1/16}}.",
          "Simplify the numerator and denominator separately before dividing the two fractions.",
        ],
        modelAnswer:
          "Rewrite each negative power as a reciprocal fraction: {{2^(-2) = 1/4}}, {{4^(-1) = 1/4}}, {{2^(-3) = 1/8}}, and {{4^(-2) = 1/16}}. The numerator simplifies to {{1/4 + 1/4 = 2/4 = 1/2}}. Using common denominator 16, the denominator simplifies to {{2/16 - 1/16 = 1/16}}. Finally divide: {{(1/2) / (1/16) = (1/2) * 16 = 8}}.",
        markScheme: [
          {
            point: "Convert negative powers to exact fractions: {{1/4}}, {{1/8}}, and {{1/16}}",
            keywords: ["1/4", "1/8", "1/16"],
          },
          {
            point: "Simplify the numerator to {{1/2}} (or {{2/4}})",
            keywords: ["1/2", "2/4"],
          },
          {
            point: "Simplify the denominator using common denominator 16 to get {{1/16}}",
            keywords: ["2/16 - 1/16", "2/16-1/16", "denominator 16"],
          },
          {
            point: "Divide {{(1/2) / (1/16)}} by multiplying by 16 to reach the exact answer 8",
            keywords: ["= 8", "equals 8", "* 16", "× 16"],
          },
        ],
        commonError:
          "Attempting to cancel terms across addition and subtraction signs, or replacing negative exponents with negative integers (−4, −8, −16).",
      },
      {
        id: "indices-standard-form-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question:
          "Without a calculator, express {{N = 2^9 * 5^6}} in standard form, explaining how pairing factors of 2 and 5 produces powers of 10.",
        marks: 3,
        hints: [
          "Each pair of one 2 and one 5 multiplies to 10: split {{2^9}} so part of it has exponent 6 to match {{5^6}}.",
          "Use {{(ab)^n = a^n b^n}} in reverse on {{2^6 * 5^6}}.",
        ],
        modelAnswer:
          "Split {{2^9}} into {{2^3 * 2^6}} so the exponent 6 matches {{5^6}}. Because {{2 * 5 = 10}}, pair the matching factors using the power-of-a-product law: {{2^6 * 5^6 = (2 * 5)^6 = 10^6}}. Finally evaluate {{2^3 = 8}}, giving {{N = 8 * 10^6}} (which already satisfies {{1 <= 8 < 10}}).",
        markScheme: [
          {
            point: "Split {{2^9 = 2^3 * 2^6}} to match the smaller exponent 6",
            keywords: ["2^3 * 2^6", "2^3 × 2^6", "split"],
          },
          {
            point: "Pair matching factors: {{2^6 * 5^6 = (2 * 5)^6 = 10^6}}",
            keywords: ["(2 * 5)^6", "(2 × 5)^6", "10^6"],
          },
          {
            point: "Evaluate {{2^3 = 8}} and state the standard form result {{8 * 10^6}}",
            keywords: ["8 * 10^6", "8 × 10^6", "2^3 = 8"],
          },
        ],
        commonError:
          "Multiplying 2 and 5 while adding their exponents to write {{10^15}}, which breaks the same-base rule.",
      },
      {
        id: "indices-standard-form-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-form-conversions",
        question:
          "A biology textbook lists the widths of three objects: a dust mite at {{2.5 * 10^(-4)}} m, a red blood cell at `0.000 007 5` m, and a pollen grain at {{42 * 10^(-6)}} m. Convert all three into valid standard form and calculate the range (largest minus smallest) in standard form.",
        marks: 3,
        hints: [
          "Convert `0.000 007 5` (6 leading zeros) and adjust {{42 * 10^(-6)}} ({{42 = 4.2 * 10^1}}) into valid standard form first.",
          "Match the smallest measurement to {{10^(-4)}} before subtracting from {{2.5 * 10^(-4)}}.",
        ],
        modelAnswer:
          "In valid standard form: dust mite = {{2.5 * 10^(-4)}} m, red blood cell = {{7.5 * 10^(-6)}} m, and pollen grain = {{(4.2 * 10^1) * 10^(-6) = 4.2 * 10^(-5)}} m. The largest is {{2.5 * 10^(-4)}} m and the smallest is {{7.5 * 10^(-6)}} m = {{0.075 * 10^(-4)}} m. Subtracting gives the range: {{(2.5 - 0.075) * 10^(-4) = 2.425 * 10^(-4)}} m.",
        markScheme: [
          {
            point: "Convert both measurements accurately: {{7.5 * 10^(-6)}} m and {{4.2 * 10^(-5)}} m",
            keywords: ["7.5 * 10^(-6)", "7.5 × 10^(-6)", "4.2 * 10^(-5)", "4.2 × 10^(-5)"],
          },
          {
            point: "Identify largest and smallest and rewrite {{7.5 * 10^(-6) = 0.075 * 10^(-4)}}",
            keywords: ["0.075"],
          },
          {
            point: "Subtract accurately to give the range {{2.425 * 10^(-4)}} m",
            keywords: ["2.425 * 10^(-4)", "2.425 × 10^(-4)", "2.425"],
          },
        ],
        commonError:
          "Leaving {{42 * 10^(-6)}} unadjusted, or shifting {{7.5 * 10^(-6)}} by only 1 decimal place ({{0.75 * 10^(-4)}}) instead of 2 when matching to {{10^(-4)}}.",
      },
      {
        id: "indices-standard-form-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-form-calculations",
        question:
          "Given {{a = 6 * 10^6}} and {{b = 5 * 10^(-3)}}, work out both (a) {{a * b^2}} and (b) {{a / b}}, giving each answer in standard form.",
        marks: 4,
        hints: [
          "For (a), square {{b}} first: remember to square BOTH 5 and {{10^(-3)}}!",
          "For (b), divide {{6 / 5 = 1.2}} and watch the double negative in {{6 - (-3)}}.",
        ],
        modelAnswer:
          "(a) First square {{b}}: {{b^2 = (5 * 10^(-3))^2 = 25 * 10^(-6) = 2.5 * 10^(-5)}}. Multiply by {{a}}: {{(6 * 2.5) * 10^(6 + (-5)) = 15 * 10^1}}, which adjusts to {{1.5 * 10^2}}. (b) Divide front numbers {{6 / 5 = 1.2}} and subtract powers {{6 - (-3) = 9}}, giving {{1.2 * 10^9}}.",
        markScheme: [
          {
            point: "Square {{b}} correctly to obtain {{25 * 10^(-6)}} (or {{2.5 * 10^(-5)}})",
            keywords: ["25 * 10^(-6)", "25 × 10^(-6)", "2.5 * 10^(-5)", "2.5 × 10^(-5)"],
          },
          {
            point: "Multiply by {{a}} and adjust to obtain (a) {{1.5 * 10^2}}",
            keywords: ["1.5 * 10^2", "1.5 × 10^2"],
          },
          {
            point: "Divide {{6 / 5 = 1.2}} and subtract exponents with double negative {{6 - (-3) = 9}}",
            keywords: ["6 - (-3)", "6-(-3)", "1.2"],
          },
          {
            point: "State (b) {{1.2 * 10^9}} in valid standard form",
            keywords: ["1.2 * 10^9", "1.2 × 10^9", "10^9"],
          },
        ],
        commonError:
          "Forgetting to square 5 when computing {{b^2}} (writing {{5 * 10^(-6)}}), or subtracting {{6 - 3 = 3}} instead of {{6 - (-3) = 9}}.",
      },
      {
        id: "indices-standard-form-p4-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question:
          "A research probe travels {{1.8 * 10^9}} km during Phase 1 and {{4.5 * 10^8}} km during Phase 2. If the entire mission lasts {{5 * 10^4}} hours, calculate the probe's **average speed** in km/h, giving your answer in standard form.",
        marks: 4,
        hints: [
          "Match powers of 10 to add the two distances first: rewrite {{4.5 * 10^8}} using {{10^9}}.",
          "Divide the total distance by {{5 * 10^4}} hours and remember to adjust the result back into {{1 <= A < 10}}!",
        ],
        modelAnswer:
          "Rewrite Phase 2 distance with {{10^9}}: {{4.5 * 10^8 = 0.45 * 10^9}} km. Add to find total distance: {{(1.8 + 0.45) * 10^9 = 2.25 * 10^9}} km. Average speed = total distance ÷ total time = {{(2.25 / 5) * 10^(9 - 4) = 0.45 * 10^5}} km/h. Adjusting {{0.45 = 4.5 * 10^(-1)}} gives {{4.5 * 10^4}} km/h.",
        markScheme: [
          {
            point: "Match powers of 10: {{4.5 * 10^8 = 0.45 * 10^9}}",
            keywords: ["0.45 * 10^9", "0.45 × 10^9", "0.45"],
          },
          {
            point: "Add to find the total distance {{2.25 * 10^9}} km",
            keywords: ["2.25 * 10^9", "2.25 × 10^9", "2.25"],
          },
          {
            point: "Divide total distance by {{5 * 10^4}} to get {{0.45 * 10^5}}",
            keywords: ["0.45 * 10^5", "0.45 × 10^5", "10^5"],
          },
          {
            point: "Adjust into valid standard form to obtain {{4.5 * 10^4}} km/h",
            keywords: ["4.5 * 10^4", "4.5 × 10^4"],
          },
        ],
        commonError:
          "Adding {{1.8 + 4.5 = 6.3}} without matching powers of 10, or adjusting {{0.45 * 10^5}} upward to {{4.5 * 10^6}}.",
      },
      {
        id: "indices-standard-form-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "index-laws",
        question:
          "Prove algebraically without a calculator that {{3^50 + 3^49 - 3^48 = 11 * 3^48}}.",
        marks: 4,
        hints: [
          "Factor out the smallest power of 3 present in every term ({{3^48}}).",
          "Rewrite {{3^50 = 3^2 * 3^48}} and {{3^49 = 3^1 * 3^48}}, and remember {{3^48 = 1 * 3^48}}!",
        ],
        modelAnswer:
          "Factor out the smallest power {{3^48}} from all three terms: {{3^48(3^2 + 3^1 - 1)}}. Evaluate each power inside the bracket: {{3^2 = 9}} and {{3^1 = 3}}, giving {{3^48(9 + 3 - 1)}}. Simplifying inside the bracket gives {{9 + 3 - 1 = 11}}, which proves the left-hand side equals {{11 * 3^48}}.",
        markScheme: [
          {
            point: "Factor out the common smallest power {{3^48}}",
            keywords: ["factor", "3^48("],
          },
          {
            point: "Express the bracket using powers of 3: {{3^2 + 3^1 - 1}}",
            keywords: ["3^2 + 3^1 - 1", "3^2 + 3 - 1", "3^2"],
          },
          {
            point: "Evaluate inside the bracket: {{9 + 3 - 1 = 11}}",
            keywords: ["9 + 3 - 1", "9+3-1", "= 11"],
          },
          {
            point: "Conclude cleanly that the expression equals {{11 * 3^48}}",
            keywords: ["proves", "equals 11 * 3^48", "equals 11 × 3^48", "11 * 3^48", "11 × 3^48"],
          },
        ],
        commonError:
          "Trying to combine exponents directly ({{50 + 49 - 48 = 51}}), or dropping the −1 when factoring {{3^48}} out of itself.",
      },
      {
        id: "indices-standard-form-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "zero-negative-indices",
        question:
          "Given that {{2^x = 12}} and {{2^y = 3}}, use index laws without a calculator to find the exact value of (a) {{2^(x - y)}}, (b) {{4^y}}, and (c) {{2^(y - x)}}.",
        marks: 5,
        hints: [
          "You do NOT need to find {{x}} or {{y}} — rewrite each target expression using {{2^x}} and {{2^y}} via index laws!",
          "For (b), change base 4 into {{2^2}} so {{4^y = (2^2)^y = (2^y)^2}}.",
        ],
        modelAnswer:
          "(a) By the division law in reverse, {{2^(x - y) = 2^x / 2^y = 12 / 3}}, which equals 4. (b) Change base 4 to {{2^2}}: {{4^y = (2^2)^y = 2^(2y) = (2^y)^2}}. Substituting {{2^y = 3}} gives {{3^2}}, which equals 9. (c) Reversing the division gives {{2^(y - x) = 2^y / 2^x = 3 / 12 = 1/4}} (the reciprocal of part (a)).",
        markScheme: [
          {
            point: "Apply division law in reverse for (a): {{2^x / 2^y = 12 / 3}}",
            keywords: ["12 / 3", "12/3", "division law"],
          },
          {
            point: "Evaluate (a) to get 4",
            keywords: ["= 4", "equals 4", "is 4", "gives 4"],
          },
          {
            point: "Rewrite (b) in base 2 as {{(2^2)^y = (2^y)^2}}",
            keywords: ["(2^2)^y", "(2^y)^2", "2^(2y)"],
          },
          {
            point: "Substitute {{2^y = 3}} and square to get {{3^2 = 9}}",
            keywords: ["3^2", "= 9", "equals 9", "gives 9"],
          },
          {
            point: "Evaluate (c) as the reciprocal {{3/12 = 1/4}}",
            keywords: ["1/4", "3/12", "3 / 12", "reciprocal"],
          },
        ],
        commonError:
          "Subtracting {{12 - 3 = 9}} for {{2^(x - y)}} instead of dividing, or multiplying {{2 * 3 = 6}} for {{4^y}} instead of squaring 3.",
      },
      {
        id: "indices-standard-form-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "standard-form-calculations",
        question:
          "A cuboid water tank has length {{4 * 10^2}} cm, width {{2.5 * 10^2}} cm and height {{1.6 * 10^2}} cm. Find its volume in cm³ in standard form, and determine how many full bottles of capacity {{8 * 10^2}} cm³ can be filled from the tank when it is full (giving your final answer in standard form).",
        marks: 5,
        hints: [
          "Volume = length × width × height: multiply all three front numbers and add all three powers of 10.",
          "Adjust the volume into valid standard form, then divide by {{8 * 10^2}} and adjust the quotient once more!",
        ],
        modelAnswer:
          "Multiply front numbers ({{4 * 2.5 * 1.6 = 16}}) and add exponents ({{2 + 2 + 2 = 6}}) to get volume = {{16 * 10^6}} cm³. Adjusting {{16 = 1.6 * 10^1}} gives the volume in standard form: {{1.6 * 10^7}} cm³. Divide by one bottle's capacity: {{(1.6 * 10^7) / (8 * 10^2) = 0.2 * 10^5}}. Adjust {{0.2 = 2 * 10^(-1)}} (subtracting 1 from the exponent) to get {{2 * 10^4}} full bottles.",
        markScheme: [
          {
            point: "Multiply front numbers ({{4 * 2.5 * 1.6 = 16}}) and add powers ({{2 + 2 + 2 = 6}}) to get {{16 * 10^6}}",
            keywords: ["16 * 10^6", "16 × 10^6", "16"],
          },
          {
            point: "Adjust volume into valid standard form: {{1.6 * 10^7}} cm³",
            keywords: ["1.6 * 10^7", "1.6 × 10^7"],
          },
          {
            point: "Divide volume by {{8 * 10^2}} to obtain {{0.2 * 10^5}}",
            keywords: ["0.2 * 10^5", "0.2 × 10^5", "0.2"],
          },
          {
            point: "Adjust {{0.2}} by rewriting as {{2 * 10^(-1)}} (subtracting 1 from exponent)",
            keywords: ["2 * 10^(-1)", "2 × 10^(-1)", "subtracting 1", "subtract 1"],
          },
          {
            point: "State the final answer {{2 * 10^4}} full bottles",
            keywords: ["2 * 10^4", "2 × 10^4"],
          },
        ],
        commonError:
          "Multiplying the three exponents ({{2 * 2 * 2 = 8}}) instead of adding them, or adjusting {{0.2 * 10^5}} the wrong way to {{2 * 10^6}}.",
      },
    ],
  },
];
