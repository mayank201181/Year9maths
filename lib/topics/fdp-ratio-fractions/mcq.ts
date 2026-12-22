import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1: CORE FLUENCY
  // =========================================================================
  {
    id: "fdp-ratio-fractions-m1",
    title: "MCQ Paper 1 — Core Fluency",
    questions: [
      {
        id: "fdp-ratio-fractions-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "recurring-decimals",
        question: "Which of these fractions converts to a **terminating** decimal?",
        options: ["{{7/20}}", "{{7/12}}", "{{7/15}}", "{{7/18}}"],
        answerIndex: 0,
        hints: [
          "All four fractions are already in simplest form, so check the prime factors of each denominator.",
          "A simplified fraction terminates only if its denominator has no prime factors other than 2 and 5.",
        ],
        explanation:
          "{{20 = 2^2 * 5}} has only prime factors 2 and 5, so {{7/20 = 0.35}} terminates. Each of 12, 15 and 18 contains a factor of 3 that does not cancel with 7, so those three all recur.",
      },
      {
        id: "fdp-ratio-fractions-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "recurring-decimals",
        question: "Write {{2/9}} as a recurring decimal using dot notation.",
        options: ["0.2", "0.2̇", "0.02̇", "0.2̇9̇"],
        answerIndex: 1,
        hints: [
          "Divide 2 by 9 using short division: 9 goes into 20 twice with remainder 2.",
        ],
        explanation:
          "Dividing 2 by 9 gives 0.2222… forever, written as 0.2̇. Writing 0.2 stops too early (that is {{1/5}}), while 0.2̇9̇ means 0.2929… = {{29/99}}.",
      },
      {
        id: "fdp-ratio-fractions-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Convert 0.6̇ (0.6666…) to a fraction in its **simplest** form.",
        options: ["{{3/5}}", "{{6/9}}", "{{2/3}}", "{{6/11}}"],
        answerIndex: 2,
        hints: [
          "Let {{x = 0.6666...}} and multiply by 10 to get {{10x = 6.6666...}}.",
          "Subtract {{x}} from {{10x}} to find {{9x = 6}}, then simplify the resulting fraction.",
        ],
        explanation:
          "{{10x - x = 9x = 6}}, so {{x = 6/9}}. Dividing numerator and denominator by 3 gives {{2/3}}. Notice {{6/9}} is equal in value but not fully simplified, and {{3/5 = 0.6}} terminates.",
      },
      {
        id: "fdp-ratio-fractions-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Which fraction in simplest form is equal to 0.1̇5̇ (0.151515…)?",
        options: ["{{3/20}}", "{{15/90}}", "{{5/30}}", "{{5/33}}"],
        answerIndex: 3,
        hints: [
          "Because two digits repeat, multiply {{x = 0.151515...}} by 100 so the repeating digits align.",
          "Subtract {{100x - x = 99x = 15}}, then divide top and bottom by their HCF.",
        ],
        explanation:
          "{{100x - x = 99x = 15}}, so {{x = 15/99 = 5/33}}. A common slip is dividing by 90 instead of 99 — {{15/90 = 1/6}} = 0.16̇ only has one repeating digit.",
      },
      {
        id: "fdp-ratio-fractions-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "percentage-multipliers",
        question: "What single decimal multiplier increases an amount by **7%**?",
        options: ["1.07", "1.7", "0.93", "0.07"],
        answerIndex: 0,
        hints: [
          "Add 7% to 100% and convert the resulting percentage to a decimal by dividing by 100.",
        ],
        explanation:
          "{{100% + 7% = 107% = 1.07}}. The tempting distractor 1.7 actually represents a 70% increase, while 0.93 is a 7% decrease.",
      },
      {
        id: "fdp-ratio-fractions-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "percentage-multipliers",
        question: "What single decimal multiplier decreases an amount by **14%**?",
        options: ["1.14", "0.86", "0.14", "0.84"],
        answerIndex: 1,
        hints: [
          "Subtract 14% from 100%, then convert to a decimal.",
        ],
        explanation:
          "{{100% - 14% = 86% = 0.86}}. Multiplying by 0.14 finds the 14% removed rather than the 86% remaining, and 0.84 comes from mis-subtracting {{100 - 14}}.",
      },
      {
        id: "fdp-ratio-fractions-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A jacket's price rises from £80 to £92. What is the percentage increase?",
        options: ["12%", "13%", "15%", "18%"],
        answerIndex: 2,
        hints: [
          "Find the change in price first: {{92 - 80}}.",
          "Divide the change by the **original** price (£80), then multiply by 100.",
        ],
        explanation:
          "Change = £12. Percentage increase = {{(12/80) * 100 = 0.15 * 100 = 15}}%. Answering 12% forgets to divide by £80, and 13% comes from dividing by the new price £92.",
      },
      {
        id: "fdp-ratio-fractions-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "After a 20% discount, a coat costs £64. What was its original price before the discount?",
        options: ["£76.80", "£78.00", "£84.00", "£80.00"],
        answerIndex: 3,
        hints: [
          "A 20% discount leaves 80% of the original price, so the multiplier is 0.8.",
          "Work backwards: divide the sale price (£64) by 0.8.",
        ],
        explanation:
          "{{Original * 0.8 = 64}}, so {{Original = 64 / 0.8 = 80}}, i.e. £80.00. Adding 20% onto £64 wrongly gives £76.80 because 20% of £64 is smaller than 20% of £80.",
      },
      {
        id: "fdp-ratio-fractions-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ratio-problems",
        question: "Simplify the ratio `36 : 48` fully.",
        options: ["3 : 4", "6 : 8", "9 : 12", "4 : 3"],
        answerIndex: 0,
        hints: [
          "Divide both parts of the ratio by their highest common factor, 12.",
        ],
        explanation:
          "{{HCF(36, 48) = 12}}, so {{36/12 : 48/12 = 3 : 4}}. Both `6 : 8` and `9 : 12` are not fully simplified, and `4 : 3` reverses the order.",
      },
      {
        id: "fdp-ratio-fractions-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ratio-problems",
        question: "£72 is shared in the ratio `5 : 3`. What is the **larger** share?",
        options: ["£27", "£45", "£48", "£54"],
        answerIndex: 1,
        hints: [
          "Add the ratio parts ({{5 + 3 = 8}}) to find the value of 1 part.",
        ],
        explanation:
          "Total parts = {{5 + 3 = 8}}. One part = {{72 / 8 = 9}} pounds. The larger share has 5 parts: {{5 * 9 = 45}} pounds (£27 is the smaller share).",
      },
      {
        id: "fdp-ratio-fractions-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Write the ratio `45 cm : 1.5 m` in its simplest form.",
        options: ["30 : 1", "9 : 3", "3 : 10", "3 : 100"],
        answerIndex: 2,
        hints: [
          "Convert both lengths into the same unit first: {{1.5 m = 150 cm}}.",
          "Now simplify `45 : 150` by dividing both sides by their HCF (15).",
        ],
        explanation:
          "Converting to centimetres gives `45 : 150`. Dividing both parts by 15 gives `3 : 10`. Ignoring the units and dividing 45 by 1.5 wrongly produces `30 : 1`.",
      },
      {
        id: "fdp-ratio-fractions-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Dan and Eva share counters in the ratio `3 : 7`. Eva gets 24 more counters than Dan. How many counters does **Dan** receive?",
        options: ["6", "12", "42", "18"],
        answerIndex: 3,
        hints: [
          "Find how many more parts Eva has than Dan: {{7 - 3 = 4}} parts.",
          "Those 4 parts equal 24 counters — find 1 part, then multiply by Dan's 3 parts.",
        ],
        explanation:
          "Difference = {{7 - 3 = 4}} parts = 24 counters, so 1 part = 6 counters. Dan gets {{3 * 6 = 18}} counters (42 is Eva's share, and 6 is just one part).",
      },
      {
        id: "fdp-ratio-fractions-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(12x^3)/(4x)}} fully.",
        options: ["{{3x^2}}", "{{3x^3}}", "{{8x^2}}", "{{3x^4}}"],
        answerIndex: 0,
        hints: [
          "Divide the numbers ({{12 / 4}}) and subtract the powers of {{x}} ({{x^3 / x^1}}).",
        ],
        explanation:
          "{{12 / 4 = 3}} and {{x^3 / x = x^(3-1) = x^2}}, giving {{3x^2}}. Subtracting the coefficients ({{12 - 4 = 8}}) or forgetting that {{x = x^1}} causes the wrong choices.",
      },
      {
        id: "fdp-ratio-fractions-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(5x + 15)/5}} fully.",
        options: ["{{x + 15}}", "{{x + 3}}", "{{5x + 3}}", "{{3x}}"],
        answerIndex: 1,
        hints: [
          "Factorise the numerator by taking out the common factor 5 first.",
          "Cancel the common factor 5 from the entire numerator and denominator.",
        ],
        explanation:
          "Factorise first: {{(5(x + 3))/5 = x + 3}}. Writing {{x + 15}} illegally cancels 5 from only one term of the sum instead of both terms.",
      },
      {
        id: "fdp-ratio-fractions-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Work out {{(2x)/3 * 9/(4x)}} and give your answer in its simplest form.",
        options: ["{{(3x)/2}}", "{{2/3}}", "{{3/2}}", "{{6/(4x)}}"],
        answerIndex: 2,
        hints: [
          "Multiply top × top and bottom × bottom, or cross-cancel common factors first.",
          "Notice that {{x}} appears as a factor on both top and bottom, so {{x/x = 1}}.",
        ],
        explanation:
          "Cross-cancelling {{x}} with {{x}}, 2 with 4 (leaving 1 and 2), and 9 with 3 (leaving 3 and 1) gives {{(1 * 3)/(1 * 2) = 3/2}}. Keeping {{x}} on top forgets to cancel the variable factor.",
      },
      {
        id: "fdp-ratio-fractions-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "recurring-decimals",
        question: "What does the recurring decimal `0.38̇` mean when written out in full?",
        options: ["0.383838…", "0.380000…", "0.333888…", "0.388888…"],
        answerIndex: 3,
        hints: [
          "Look carefully at which digit sits directly beneath the dot.",
        ],
        explanation:
          "The dot sits only above the 8, so the 3 does not repeat and only the 8 repeats forever: 0.388888…. Writing 0.383838… confuses 0.38̇ with 0.3̇8̇, which has dots over both digits.",
      },
      {
        id: "fdp-ratio-fractions-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "percentage-multipliers",
        question: "A measurement is multiplied by `1.06`. What percentage change does this represent?",
        options: ["60% increase", "6% increase", "6% decrease", "106% increase"],
        answerIndex: 1,
        hints: [
          "Compare 1.06 against 1.00 (which represents 100%, or no change).",
        ],
        explanation:
          "{{1.06 = 106% = 100% + 6%}}, so multiplying by 1.06 produces a **6% increase**. Saying 60% increase mistakes 1.06 for 1.6, while saying 106% increase forgets to subtract the original 100%.",
      },
      {
        id: "fdp-ratio-fractions-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ratio-problems",
        question: "In a fruit bowl, the ratio of apples to oranges is `3 : 5`. What fraction of all the fruit are **apples**?",
        options: ["{{3/8}}", "{{3/5}}", "{{5/8}}", "{{5/3}}"],
        answerIndex: 0,
        hints: [
          "Find the total number of equal parts in the bowl first: {{3 + 5}}.",
        ],
        explanation:
          "Total parts = {{3 + 5 = 8}}, so apples make up **{{3/8}}** of all the fruit. Writing {{3/5}} is a classic ratio trap — it compares apples to oranges rather than apples to the whole bowl.",
      },
      {
        id: "fdp-ratio-fractions-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(x + 7)/(4x + 28)}} fully (for {{x != -7}}).",
        options: ["4", "{{1/7}}", "{{x/4}}", "{{1/4}}"],
        answerIndex: 3,
        hints: [
          "Factorise the denominator by taking out the common factor 4.",
          "When the entire numerator cancels with a matching bracket below, remember a factor of 1 remains on top.",
        ],
        explanation:
          "Factorising gives {{(1(x + 7))/(4(x + 7)) = 1/4}}. Answering 4 drops the remaining factor of 1 in the numerator when {{(x + 7)}} cancels out.",
      },
      {
        id: "fdp-ratio-fractions-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A train ticket costing £180 increases in price by **5%**. What is the new price?",
        options: ["£270", "£171", "£189", "£185"],
        answerIndex: 2,
        hints: [
          "Write the decimal multiplier for a 5% increase carefully: {{1 + 5/100}}.",
          "Multiply £180 by 1.05.",
        ],
        explanation:
          "A 5% increase uses multiplier 1.05 (not 1.5), giving {{180 * 1.05 = 189}} (£189). Getting £270 uses 1.5 (a 50% increase), and £185 simply adds £5 instead of 5%.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2: EXAM APPLICATIONS
  // =========================================================================
  {
    id: "fdp-ratio-fractions-m2",
    title: "MCQ Paper 2 — Exam Applications",
    questions: [
      {
        id: "fdp-ratio-fractions-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Which of these fractions produces a **terminating** decimal?",
        options: ["{{5/18}}", "{{4/15}}", "{{7/22}}", "{{9/24}}"],
        answerIndex: 3,
        hints: [
          "Never inspect the denominator before checking if the fraction simplifies!",
          "Simplify each fraction fully, then check which reduced denominator has only 2s and 5s as prime factors.",
        ],
        explanation:
          "Although 24 has a factor of 3, {{9/24}} simplifies to {{3/8}}, and {{8 = 2^3}} only uses the prime factor 2, so {{9/24 = 0.375}} terminates. The other three are already simplified and contain prime factors 3 or 11.",
      },
      {
        id: "fdp-ratio-fractions-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Write {{5/11}} as a recurring decimal using dot notation.",
        options: ["0.4̇5̇", "0.45̇", "0.5̇4̇", "0.04̇5̇"],
        answerIndex: 0,
        hints: [
          "Scale {{5/11}} so the denominator is 99, or divide 5 by 11 using short division.",
          "Remember that two digits over 99 simply repeat, e.g. {{23/99 = 0.232323...}}, with dots over both repeating digits.",
        ],
        explanation:
          "Multiply top and bottom by 9: {{5/11 = 45/99 = 0.454545...}} = 0.4̇5̇. Be careful: 0.45̇ means 0.4555… (which is {{41/90}}), not 0.4545….",
      },
      {
        id: "fdp-ratio-fractions-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Convert 0.16̇ (0.16666…) to a fraction in its simplest form.",
        options: ["{{16/99}}", "{{1/6}}", "{{4/25}}", "{{8/45}}"],
        answerIndex: 1,
        hints: [
          "Let {{x = 0.16666...}}. Multiply by 10 and by 100 so both have the same `.6666…` tail.",
          "Solve {{100x - 10x = 16.666... - 1.666...}} and simplify fully.",
        ],
        explanation:
          "{{90x = 15}}, so {{x = 15/90 = 1/6}}. Writing {{16/99}} mistakenly treats the 1 as part of the repeating block (that would be 0.1̇6̇).",
      },
      {
        id: "fdp-ratio-fractions-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Express 0.34̇ (0.34444…) as a fraction in its simplest form.",
        options: ["{{34/99}}", "{{17/45}}", "{{31/90}}", "{{31/99}}"],
        answerIndex: 2,
        hints: [
          "Set {{x = 0.34444...}}, so {{10x = 3.4444...}} and {{100x = 34.4444...}}.",
          "Subtract {{10x}} from {{100x}} — do not forget to subtract 3 from 34!",
        ],
        explanation:
          "{{100x - 10x = 90x = 34 - 3 = 31}}, so {{x = 31/90}}. Dividing 34 by 90 (giving {{17/45}}) forgets to subtract the non-repeating digit 3.",
      },
      {
        id: "fdp-ratio-fractions-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "£500 is invested at **4% compound interest** per year for 3 years. Which calculation gives the final amount?",
        options: ["{{500 * 1.12}}", "{{500 * 1.4^3}}", "{{500 * 0.96^3}}", "{{500 * 1.04^3}}"],
        answerIndex: 3,
        hints: [
          "Find the decimal multiplier for a 4% increase: {{1 + 4/100}}.",
          "Compound interest multiplies by that same factor once every year for 3 years.",
        ],
        explanation:
          "A 4% increase has multiplier 1.04, applied three times gives {{500 * 1.04^3}}. Multiplying by 1.12 computes simple interest instead of compound, while {{1.4^3}} uses 40% instead of 4%.",
      },
      {
        id: "fdp-ratio-fractions-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A laptop worth £800 loses 10% of its value every year. What is its value after 2 years?",
        options: ["£648", "£640", "£720", "£656"],
        answerIndex: 0,
        hints: [
          "A 10% decrease uses multiplier {{0.9}}.",
          "Apply the multiplier twice: {{800 * 0.9^2}}.",
        ],
        explanation:
          "{{800 * 0.9^2 = 800 * 0.81 = 648}}, so £648. Answering £640 wrongly subtracts 20% directly ({{800 * 0.8}}) instead of taking 10% off the reduced Year 1 value of £720.",
      },
      {
        id: "fdp-ratio-fractions-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A restaurant bill including **9% GST** comes to $163.50. What was the bill **before** GST was added?",
        options: ["$148.79", "$150.00", "$154.50", "$149.00"],
        answerIndex: 1,
        hints: [
          "Adding 9% GST multiplies the pre-GST bill by {{1.09}}.",
          "Reverse the multiplication by dividing $163.50 by 1.09.",
        ],
        explanation:
          "Pre-GST bill = {{163.50 / 1.09 = 150}}, i.e. $150.00. Finding 9% of $163.50 and subtracting gives the wrong value $148.79 because 9% was calculated on the pre-GST bill, not the final total.",
      },
      {
        id: "fdp-ratio-fractions-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A village's population fell from 2,500 to 2,150. What was the percentage decrease?",
        options: ["16.3%", "12%", "14%", "35%"],
        answerIndex: 2,
        hints: [
          "Find the decrease: {{2500 - 2150 = 350}}.",
          "Divide the decrease by the **original** population (2,500), then multiply by 100.",
        ],
        explanation:
          "{{(350 / 2500) * 100 = 0.14 * 100 = 14}}%. Dividing 350 by the new population 2,150 wrongly produces 16.3%.",
      },
      {
        id: "fdp-ratio-fractions-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Given `a : b = 3 : 4` and `b : c = 6 : 5`, find `a : b : c` in its simplest form.",
        options: ["3 : 10 : 5", "18 : 24 : 20", "9 : 24 : 10", "9 : 12 : 10"],
        answerIndex: 3,
        hints: [
          "Find the LCM of the two values for the shared letter {{b}}: {{LCM(4, 6) = 12}}.",
          "Scale `3 : 4` by 3 and `6 : 5` by 2 so both ratios have {{b = 12}}.",
        ],
        explanation:
          "Scaling `3 : 4` by 3 gives `9 : 12`, and scaling `6 : 5` by 2 gives `12 : 10`, so `a : b : c = 9 : 12 : 10`. Notice `18 : 24 : 20` is proportional but not fully simplified.",
      },
      {
        id: "fdp-ratio-fractions-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Pack A contains 400 g of oats for £1.80. Pack B contains 650 g of oats for £2.60. Which pack is better value for money?",
        options: [
          "Pack B, costing 40p per 100 g vs 45p for Pack A",
          "Pack A, costing 45p per 100 g vs 50p for Pack B",
          "Pack B, costing 35p per 100 g vs 45p for Pack A",
          "Pack A, costing 40p per 100 g vs 45p for Pack B",
        ],
        answerIndex: 0,
        hints: [
          "Convert each pack's price into pence per 100 g so the amounts match.",
          "For Pack A divide 180p by 4; for Pack B divide 260p by 6.5.",
        ],
        explanation:
          "Pack A costs {{180 / 4 = 45}}p per 100 g, while Pack B costs {{260 / 6.5 = 40}}p per 100 g. Pack B has the lower cost per 100 g, so Pack B is better value.",
      },
      {
        id: "fdp-ratio-fractions-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Green paint is made by mixing blue and yellow paint in the ratio `2 : 5`. If you use 350 ml of yellow paint, how much **green paint in total** do you make?",
        options: ["140 ml", "490 ml", "525 ml", "875 ml"],
        answerIndex: 1,
        hints: [
          "The 350 ml represents only the **yellow** share (5 parts), not the total.",
          "Find 1 part ({{350 / 5}}), then multiply by total parts ({{2 + 5 = 7}}).",
        ],
        explanation:
          "5 parts = 350 ml ⇒ 1 part = 70 ml. Blue paint = {{2 * 70 = 140}} ml, so total green paint = {{140 + 350 = 490}} ml (140 ml is only the blue paint, not the total).",
      },
      {
        id: "fdp-ratio-fractions-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(6x^2y)/(15xy^3)}} fully.",
        options: ["{{(2x^2)/(5y^2)}}", "{{(2y^2)/(5x)}}", "{{(2x)/(5y^2)}}", "{{(3x)/(5y^2)}}"],
        answerIndex: 2,
        hints: [
          "Simplify the numerical fraction {{6/15}} by dividing top and bottom by 3.",
          "Cancel one {{x}} from top and bottom (leaving {{x}} on top) and one {{y}} from top and bottom (leaving {{y^2}} on the bottom).",
        ],
        explanation:
          "{{6/15 = 2/5}}, {{x^2/x = x}}, and {{y/y^3 = 1/y^2}}, giving {{(2x)/(5y^2)}}. Watch where the higher power lives: {{y^3}} is on the bottom, so {{y^2}} stays in the denominator.",
      },
      {
        id: "fdp-ratio-fractions-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(2x + 10)/(x^2 + 5x)}} fully (for {{x != 0, -5}}).",
        options: ["{{2 + 10/(x^2)}}", "{{(2x + 2)/x}}", "{{x/2}}", "{{2/x}}"],
        answerIndex: 3,
        hints: [
          "Factorise the numerator by taking out 2, and factorise the denominator by taking out {{x}}.",
          "Look for an identical bracket factor on top and bottom to cancel.",
        ],
        explanation:
          "Factorising gives {{(2(x + 5))/(x(x + 5))}}. Cancelling the shared bracket {{(x + 5)}} leaves {{2/x}}. Cancelling {{x}} directly across the `+` sign is invalid.",
      },
      {
        id: "fdp-ratio-fractions-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Work out {{(3a)/4 ÷ (9a^2)/8}} in its simplest form.",
        options: ["{{2/(3a)}}", "{{(3a)/2}}", "{{(27a^3)/32}}", "{{(2a)/3}}"],
        answerIndex: 0,
        hints: [
          "Use Keep–Change–Flip: rewrite as {{(3a)/4 * 8/(9a^2)}}.",
          "Cross-cancel 3 with 9, 8 with 4, and {{a}} with {{a^2}}.",
        ],
        explanation:
          "Flipping the second fraction gives {{(3a)/4 * 8/(9a^2) = (24a)/(36a^2) = 2/(3a)}}. Multiplying without flipping wrongly produces {{(27a^3)/32}}, and {{(3a)/2}} flips the first fraction instead.",
      },
      {
        id: "fdp-ratio-fractions-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(x^2 - 16)/(x + 4)}} fully (for {{x != -4}}).",
        options: ["{{x + 4}}", "{{x - 4}}", "{{x - 12}}", "{{x^2 - 4}}"],
        answerIndex: 1,
        hints: [
          "Recognise {{x^2 - 16}} as a difference of two squares: {{x^2 - 4^2}}.",
          "Factorise the numerator into two brackets before cancelling {{(x + 4)}}.",
        ],
        explanation:
          "{{x^2 - 16 = (x - 4)(x + 4)}}. Dividing by {{(x + 4)}} cancels the matching bracket and leaves {{x - 4}}. Trying to divide term-by-term wrongly gives {{x^2 - 4}} or {{x - 4}} for the wrong reason.",
      },
      {
        id: "fdp-ratio-fractions-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Write {{7/12}} as a recurring decimal using dot notation.",
        options: ["0.5̇83̇", "0.58̇3̇", "0.583̇", "0.583"],
        answerIndex: 2,
        hints: [
          "Divide 7 by 12 using short division: 7.000… ÷ 12.",
          "Watch which remainder begins repeating — only the digits produced after that point get a dot.",
        ],
        explanation:
          "Short division gives {{7 / 12 = 0.583333...}}, where only the 3 repeats, written as **0.583̇**. Putting dots over 5 and 3 (0.5̇83̇) would mean 0.583583…, and 0.583 terminates too early.",
      },
      {
        id: "fdp-ratio-fractions-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "What single decimal multiplier decreases an amount by **3.5%**?",
        options: ["0.965", "0.65", "0.975", "1.035"],
        answerIndex: 0,
        hints: [
          "Subtract 3.5% from 100%, being careful with the decimal part.",
          "Convert {{96.5%}} into a decimal by dividing by 100.",
        ],
        explanation:
          "{{100% - 3.5% = 96.5% = 0.965}}. Choosing 0.65 applies a 35% decrease instead of 3.5%, while 0.975 comes from mis-subtracting {{100 - 3.5}}.",
      },
      {
        id: "fdp-ratio-fractions-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Write the ratio `40 minutes : 2.5 hours` in its simplest whole-number form.",
        options: ["16 : 1", "8 : 5", "4 : 25", "4 : 15"],
        answerIndex: 3,
        hints: [
          "Convert 2.5 hours into minutes first using 60 minutes per hour.",
          "Simplify `40 : 150` by dividing both parts by their HCF (10).",
        ],
        explanation:
          "{{2.5 * 60 = 150}} minutes, so the ratio is `40 : 150 = 4 : 15`. Getting `16 : 1` ignores the different units, while `4 : 25` wrongly treats 1 hour as 100 minutes.",
      },
      {
        id: "fdp-ratio-fractions-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Which of these algebraic fractions is **already** in its simplest form?",
        options: ["{{(2x + 6)/2}}", "{{(3x)/(x^2)}}", "{{(x + 6)/x}}", "{{(x^2 - 9)/(x + 3)}}"],
        answerIndex: 2,
        hints: [
          "Try to factorise the numerator and denominator of each fraction to see if a common factor exists.",
          "Remember you can never cancel a single term across a `+` sign.",
        ],
        explanation:
          "In {{(x + 6)/x}}, the numerator {{x + 6}} cannot be factorised to share a common factor of {{x}}, so it is already simplified. The others all simplify: {{(2x + 6)/2 = x + 3}}, {{(3x)/(x^2) = 3/x}} and {{(x^2 - 9)/(x + 3) = x - 3}}.",
      },
      {
        id: "fdp-ratio-fractions-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Work out {{(8m^3n)/(12mn^4) * (3n^2)/(2m)}} in its simplest form.",
        options: ["{{m^2/n^2}}", "{{m/n}}", "{{(2m)/(3n)}}", "{{n/m}}"],
        answerIndex: 1,
        hints: [
          "Multiply the numerical coefficients top and bottom ({{8 * 3}} over {{12 * 2}}), or cross-cancel first.",
          "Combine powers of {{m}} ({{m^3}} over {{m * m}}) and powers of {{n}} ({{n * n^2}} over {{n^4}}).",
        ],
        explanation:
          "Multiplying across gives {{(24m^3n^3)/(24m^2n^4)}}. The 24s cancel completely, {{m^3/m^2 = m}}, and {{n^3/n^4 = 1/n}}, leaving **{{m/n}}**. Getting {{n/m}} puts the remaining power of {{n}} on top instead of the bottom.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3: HIGHER & PROBLEM SOLVING
  // =========================================================================
  {
    id: "fdp-ratio-fractions-m3",
    title: "MCQ Paper 3 — Higher & Problem Solving",
    questions: [
      {
        id: "fdp-ratio-fractions-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "recurring-decimals",
        question: "Convert 0.24̇5̇ (0.2454545…) to a fraction in its **simplest** form.",
        options: ["{{49/200}}", "{{243/999}}", "{{27/110}}", "{{49/198}}"],
        answerIndex: 2,
        hints: [
          "Let {{x = 0.2454545...}}. Shift the non-repeating 2 past the point: {{10x = 2.454545...}}.",
          "Shift one 2-digit cycle further: {{1000x = 245.454545...}}.",
          "Subtract {{1000x - 10x = 990x = 243}} and simplify by dividing top and bottom by 9.",
        ],
        explanation:
          "{{1000x - 10x = 990x = 243}}, so {{x = 243/990}}. Dividing both by 9 gives {{27/110}} (since {{HCF(27, 110) = 1}}). Using 999 as denominator wrongly ignores the non-repeating digit 2.",
      },
      {
        id: "fdp-ratio-fractions-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "recurring-decimals",
        question: "Work out `0.4̇ + 0.2̇7̇` as an exact fraction in its simplest form.",
        options: ["{{71/90}}", "{{7/10}}", "{{31/45}}", "{{71/99}}"],
        answerIndex: 3,
        hints: [
          "Convert each recurring decimal to a fraction first: 0.4̇ = {{4/9}} and 0.2̇7̇ = {{27/99}}.",
          "Give both fractions a common denominator of 99 before adding.",
        ],
        explanation:
          "{{4/9 = 44/99}}, so {{44/99 + 27/99 = 71/99}} (71 is prime, so it cannot simplify further). You can also add the decimals column-by-column: 0.4444… + 0.2727… = 0.7171… = {{71/99}}.",
      },
      {
        id: "fdp-ratio-fractions-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "How many decimal places does the terminating decimal for {{3/160}} have?",
        options: ["5 decimal places", "3 decimal places", "4 decimal places", "6 decimal places"],
        answerIndex: 0,
        hints: [
          "Prime factorise the denominator: {{160 = 32 * 5 = 2^5 * 5^1}}.",
          "The number of decimal places equals the highest power of 2 or 5 needed to build a power of 10.",
        ],
        explanation:
          "Since {{160 = 2^5 * 5^1}}, multiplying top and bottom by {{5^4 = 625}} turns the denominator into {{10^5 = 100000}}, giving {{1875/100000 = 0.01875}} — exactly 5 decimal places.",
      },
      {
        id: "fdp-ratio-fractions-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question: "A ticket price increases by 25% and is later decreased by 20%. What is the overall percentage change from the original price?",
        options: ["5% increase", "0% (no change)", "5% decrease", "4% decrease"],
        answerIndex: 1,
        hints: [
          "Multiply the two decimal multipliers together: {{1.25 * 0.80}}.",
          "Compare the combined multiplier to 1.00 (which represents 100%, or no change).",
        ],
        explanation:
          "{{1.25 * 0.80 = 1.00}}, meaning the final price is 100% of the original — a **0% (no change)** net effect! Simply subtracting {{25% - 20% = +5%}} ignores that the 20% decrease acts on the larger 125% value.",
      },
      {
        id: "fdp-ratio-fractions-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question: "A car loses 20% of its value in Year 1 and 15% of its remaining value in Year 2. After 2 years it is worth £10,200. What was its original price?",
        options: ["£13,770", "£15,692", "£15,000", "£14,200"],
        answerIndex: 2,
        hints: [
          "Find the combined two-year multiplier: {{0.80 * 0.85}}.",
          "Divide £10,200 by this combined multiplier to work backwards to the original price.",
        ],
        explanation:
          "Combined multiplier = {{0.80 * 0.85 = 0.68}}. Original price = {{10200 / 0.68 = 15000}} (£15,000). Adding 20% + 15% = 35% and dividing by 0.65 wrongly yields £15,692.",
      },
      {
        id: "fdp-ratio-fractions-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question: "An investment grows by 10% compound interest each year. What is the **least** whole number of years needed for its value to exceed 1.5 times its starting value?",
        options: ["3 years", "4 years", "6 years", "5 years"],
        answerIndex: 3,
        hints: [
          "After {{n}} years the value is multiplied by {{1.1^n}}. We need {{1.1^n > 1.5}}.",
          "Test powers of 1.1: {{1.1^3 = 1.331}}, {{1.1^4 = 1.4641}}, and check {{1.1^5}}.",
        ],
        explanation:
          "{{1.1^4 = 1.4641}} (still under 1.5), whereas {{1.1^5 = 1.61051 > 1.5}}. Therefore it takes at least **5 years**, as 4 years falls slightly short. Simple interest would only reach exactly 1.5 times (5 × 10% = 50%) after 5 years, without exceeding it.",
      },
      {
        id: "fdp-ratio-fractions-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A retailer increases a wholesale cost by 40%, then discounts the retail price by 25%. What single multiplier converts the wholesale cost directly to the sale price?",
        options: ["1.05", "1.15", "0.95", "1.10"],
        answerIndex: 0,
        hints: [
          "Write the two multipliers separately: +40% is 1.40, and −25% is 0.75.",
          "Multiply the two multipliers together rather than subtracting the percentages.",
        ],
        explanation:
          "{{1.40 * 0.75 = 1.05}} (a net 5% profit). Subtracting {{40% - 25% = 15%}} wrongly gives 1.15 because the 25% discount applies to the marked-up price.",
      },
      {
        id: "fdp-ratio-fractions-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question: "Mia and Leo share tokens in the ratio `2 : 3`. Mia gives 6 tokens to Leo, changing the ratio to `1 : 4`. How many tokens do they have **altogether**?",
        options: ["24", "30", "36", "45"],
        answerIndex: 1,
        hints: [
          "Notice the total number of tokens does NOT change when Mia hands tokens to Leo.",
          "Compare total parts before ({{2 + 3 = 5}}) and after ({{1 + 4 = 5}}) — the part sizes are already identical!",
          "Mia's share dropped from 2 parts to 1 part, so 1 part = 6 tokens.",
        ],
        explanation:
          "Both `2 : 3` and `1 : 4` sum to 5 equal parts. Giving away 6 tokens reduced Mia from 2 parts to 1 part, so 1 part = 6 tokens and total = {{5 * 6 = 30}} tokens (originally 12 and 18; afterwards 6 and 24).",
      },
      {
        id: "fdp-ratio-fractions-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question: "In a bag of red, blue and green beads, `red : blue = 3 : 5` and `blue : green = 2 : 3`. What fraction of all the beads are **green**?",
        options: ["{{3/10}}", "{{3/11}}", "{{15/31}}", "{{10/31}}"],
        answerIndex: 2,
        hints: [
          "Combine the two ratios by scaling blue to {{LCM(5, 2) = 10}}.",
          "Add all three parts of `red : blue : green` to get the denominator of the fraction.",
        ],
        explanation:
          "Scaling `3 : 5` by 2 gives `6 : 10`, and scaling `2 : 3` by 5 gives `10 : 15`, so `red : blue : green = 6 : 10 : 15`. Total parts = {{6 + 10 + 15 = 31}}, so green is {{15/31}} ({{10/31}} is blue).",
      },
      {
        id: "fdp-ratio-fractions-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Write the ratio `0.6 : 1.5` in the unit-ratio form `1 : n`.",
        options: ["1 : 0.4", "1 : 1.5", "1 : 3", "1 : 2.5"],
        answerIndex: 3,
        hints: [
          "To make the first number equal to 1, divide BOTH sides of the ratio by 0.6.",
          "{{1.5 / 0.6 = 15 / 6}} — simplify that fraction to a decimal.",
        ],
        explanation:
          "Dividing both sides by 0.6 gives {{0.6/0.6 : 1.5/0.6 = 1 : 2.5}}. Dividing the wrong way round ({{0.6 / 1.5}}) gives the distractor 0.4.",
      },
      {
        id: "fdp-ratio-fractions-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question: "The three interior angles of a triangle are in the ratio `2 : 3 : 7`. What is the size of the **largest** angle?",
        options: ["105°", "90°", "120°", "75°"],
        answerIndex: 0,
        hints: [
          "Recall that the interior angles of any triangle add up to 180°.",
          "Divide 180° by total parts ({{2 + 3 + 7 = 12}}), then multiply by 7.",
        ],
        explanation:
          "Total parts = 12, so 1 part = {{180 / 12 = 15}}°. The largest angle is {{7 * 15 = 105}}° (the three angles are 30°, 45° and 105°, summing to 180°).",
      },
      {
        id: "fdp-ratio-fractions-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(3x^2 - 27)/(6x + 18)}} fully (for {{x != -3}}).",
        options: ["{{(x + 3)/2}}", "{{(x - 3)/2}}", "{{(x - 9)/2}}", "{{(x - 3)/6}}"],
        answerIndex: 1,
        hints: [
          "Take out the common factor 3 from the numerator first: {{3(x^2 - 9)}}.",
          "Now factorise {{x^2 - 9}} as a difference of two squares, and factorise {{6x + 18 = 6(x + 3)}}.",
          "Cancel both the numerical factor 3 and the bracket {{(x + 3)}}.",
        ],
        explanation:
          "{{(3(x^2 - 9))/(6(x + 3)) = (3(x - 3)(x + 3))/(6(x + 3)) = (x - 3)/2}}. Forgetting to cancel 3 against 6 leaves 6 on the bottom, while missing the difference of two squares leaves {{x - 9}}.",
      },
      {
        id: "fdp-ratio-fractions-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(x^2 + 5x + 6)/(x^2 - 4)}} fully (for {{x != 2, -2}}).",
        options: ["{{(x + 3)/(x + 2)}}", "{{(5x + 6)/(-4)}}", "{{(x + 3)/(x - 2)}}", "{{(x - 3)/(x - 2)}}"],
        answerIndex: 2,
        hints: [
          "Factorise the quadratic numerator {{x^2 + 5x + 6}} into two brackets.",
          "Factorise the denominator {{x^2 - 4}} as a difference of two squares.",
          "Cancel the common factor {{(x + 2)}}.",
        ],
        explanation:
          "Top factorises as {{(x + 2)(x + 3)}} and bottom as {{(x - 2)(x + 2)}}. Cancelling {{(x + 2)}} leaves {{(x + 3)/(x - 2)}}. Crossing out {{x^2}} directly is illegal because it is added, not multiplied.",
      },
      {
        id: "fdp-ratio-fractions-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Work out {{(x^2 - 9)/(4x) ÷ (x - 3)/(2x^2)}} in its simplest form.",
        options: ["{{(x + 3)/(2x)}}", "{{(x(x - 3))/2}}", "{{2x(x + 3)}}", "{{(x(x + 3))/2}}"],
        answerIndex: 3,
        hints: [
          "Flip the second fraction first: {{(x^2 - 9)/(4x) * (2x^2)/(x - 3)}}.",
          "Factorise {{x^2 - 9 = (x - 3)(x + 3)}} so {{(x - 3)}} cancels cleanly.",
          "Cancel {{2x}} from {{2x^2}} on top and {{4x}} on the bottom.",
        ],
        explanation:
          "{{((x - 3)(x + 3))/(4x) * (2x^2)/(x - 3) = (2x^2(x + 3))/(4x) = (x(x + 3))/2}}. Test with {{x = 5}}: {{(16/20) ÷ (2/50) = 0.8 ÷ 0.04 = 20}}, matching {{(5 * 8)/2 = 20}}.",
      },
      {
        id: "fdp-ratio-fractions-m3-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(4 - x)/(x - 4)}} (for {{x != 4}}).",
        options: ["−1", "1", "0", "−4"],
        answerIndex: 0,
        hints: [
          "Factor out {{ -1 }} from the numerator: {{4 - x = -(x - 4)}}.",
          "Now cancel the identical bracket {{(x - 4)}} from top and bottom.",
        ],
        explanation:
          "Since {{4 - x = -1(x - 4)}}, dividing by {{(x - 4)}} leaves **−1** for every value of {{x != 4}}. Test {{x = 7}}: {{(4 - 7)/(7 - 4) = -3/3 = -1}}.",
      },
      {
        id: "fdp-ratio-fractions-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "recurring-decimals",
        question: "For which of these values of {{k}} does the fraction {{k/28}} convert to a **terminating** decimal?",
        options: ["{{k = 4}}", "{{k = 21}}", "{{k = 10}}", "{{k = 18}}"],
        answerIndex: 1,
        hints: [
          "Write the denominator 28 as a product of prime factors: {{28 = 2^2 * 7}}.",
          "For {{k/28}} to terminate, the unwanted prime factor 7 in the denominator must cancel with {{k}}.",
        ],
        explanation:
          "{{28 = 2^2 * 7}}, so the decimal terminates only when {{k}} is a multiple of 7 to cancel the 7. With {{k = 21}}, {{21/28 = 3/4 = 0.75}} terminates. Choosing {{k = 4}} cancels the 4 instead, leaving {{1/7}} which still recurs.",
      },
      {
        id: "fdp-ratio-fractions-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question: "After two consecutive equal annual percentage increases, a house's value is `1.44` times its starting value. What was the annual percentage increase?",
        options: ["22%", "44%", "12%", "20%"],
        answerIndex: 3,
        hints: [
          "If the annual decimal multiplier is {{m}}, then two years multiply the value by {{m^2}}.",
          "Solve {{m^2 = 1.44}} by taking the square root, then convert {{m}} to a percentage increase.",
        ],
        explanation:
          "{{m^2 = 1.44}} gives {{m = sqrt(1.44) = 1.2}}, which represents a **20%** annual increase. Halving 44% to get 22% mistakenly treats the growth as simple interest rather than compound growth.",
      },
      {
        id: "fdp-ratio-fractions-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question: "In a workshop, `wood : metal = 2 : 5` and `wood : plastic = 3 : 4`. What is the ratio `wood : metal : plastic` in its simplest form?",
        options: ["6 : 10 : 8", "2 : 15 : 4", "6 : 15 : 8", "5 : 15 : 8"],
        answerIndex: 2,
        hints: [
          "Look carefully for which material appears in **both** ratios — here it is `wood` (2 and 3), not the middle term.",
          "Scale both ratios so `wood` equals {{LCM(2, 3) = 6}}.",
        ],
        explanation:
          "The shared item is wood, with {{LCM(2, 3) = 6}}. Scaling `2 : 5` by 3 gives `wood : metal = 6 : 15`, and scaling `3 : 4` by 2 gives `wood : plastic = 6 : 8`, so `wood : metal : plastic = 6 : 15 : 8`. Writing `6 : 10 : 8` scales wood by 3 but only scales metal by 2.",
      },
      {
        id: "fdp-ratio-fractions-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(4x^2 - 9)/(6x + 9)}} fully (for {{x != -3/2}}).",
        options: ["{{(2x - 3)/6}}", "{{(2x - 3)/3}}", "{{(2x + 3)/3}}", "{{(4x - 3)/6}}"],
        answerIndex: 1,
        hints: [
          "Factorise {{4x^2 - 9}} as a difference of two squares: {{(2x)^2 - 3^2}}.",
          "Factorise 3 out of the denominator {{6x + 9}} and cancel the shared bracket {{(2x + 3)}}.",
        ],
        explanation:
          "{{((2x - 3)(2x + 3))/(3(2x + 3)) = (2x - 3)/3}}. Keeping 6 on the bottom fails to factor 3 out of {{6x + 9}} properly, and testing {{x = 2}} confirms {{(16 - 9)/(12 + 9) = 7/21 = 1/3}} matches {{(4 - 3)/3}}.",
      },
      {
        id: "fdp-ratio-fractions-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Work out {{(x^2 - 25)/(x + 2) * (2x + 4)/(5x - 25)}} in its simplest form (for {{x != -2, 5}}).",
        options: ["{{(2(x + 5))/5}}", "{{(2(x - 5))/5}}", "{{(x + 5)/5}}", "{{(2(x + 5))/x}}"],
        answerIndex: 0,
        hints: [
          "Factorise every polynomial first: {{x^2 - 25 = (x - 5)(x + 5)}}, {{2x + 4 = 2(x + 2)}}, and {{5x - 25 = 5(x - 5)}}.",
          "Cross-cancel both shared brackets {{(x - 5)}} and {{(x + 2)}} before multiplying across.",
        ],
        explanation:
          "Factorising gives {{((x - 5)(x + 5))/(x + 2) * (2(x + 2))/(5(x - 5))}}. Cancelling {{(x - 5)}} and {{(x + 2)}} leaves **{{(2(x + 5))/5}}**. Dropping the factor 2 from {{2x + 4}} wrongly leaves {{(x + 5)/5}}.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4: MIXED FLUENCY & TRAPS
  // =========================================================================
  {
    id: "fdp-ratio-fractions-m4",
    title: "MCQ Paper 4 — Mixed Fluency & Traps",
    questions: [
      {
        id: "fdp-ratio-fractions-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "recurring-decimals",
        question: "Without dividing, why does {{11/40}} convert to a **terminating** decimal?",
        options: [
          "Because 11 is a prime number and does not divide 40",
          "Because 40 is an even number divisible by 4",
          "Because the only prime factors of 40 are 2 and 5",
          "Because 40 is smaller than 100 and ends in zero",
        ],
        answerIndex: 2,
        hints: [
          "Check the prime factorisation of the reduced denominator 40: {{40 = 2^3 * 5}}.",
        ],
        explanation:
          "{{11/40}} is already in simplest form and {{40 = 2^3 * 5}} has **only prime factors of 2 and 5**, so it scales cleanly to {{275/1000 = 0.275}}. Being even or ending in zero is not enough — for example {{1/30}} ends in zero yet recurs because 30 has a factor of 3.",
      },
      {
        id: "fdp-ratio-fractions-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "recurring-decimals",
        question: "Express `0.4̇` (0.4444…) as an exact fraction in its simplest form.",
        options: ["{{4/9}}", "{{2/5}}", "{{4/11}}", "{{4/99}}"],
        answerIndex: 0,
        hints: [
          "Let {{x = 0.4444...}} and subtract {{x}} from {{10x = 4.4444...}}.",
        ],
        explanation:
          "{{10x - x = 9x = 4}}, so {{x = 4/9}}. Choosing {{2/5}} treats 0.4̇ as the terminating decimal 0.4, while {{4/99}} represents 0.0̇4̇ (0.0404…).",
      },
      {
        id: "fdp-ratio-fractions-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Convert `0.2̇1̇` (0.212121…) to a fraction in its **simplest** form.",
        options: ["{{21/100}}", "{{7/30}}", "{{21/99}}", "{{7/33}}"],
        answerIndex: 3,
        hints: [
          "Two digits repeat, so compute {{100x - x = 99x = 21}}.",
          "Simplify {{21/99}} by dividing numerator and denominator by their HCF.",
        ],
        explanation:
          "{{99x = 21}} gives {{x = 21/99}}. Dividing top and bottom by 3 simplifies this to **{{7/33}}**. Leaving {{21/99}} forgets to simplify, and {{7/30 = 21/90}} wrongly uses 90 instead of 99.",
      },
      {
        id: "fdp-ratio-fractions-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "What is the **8th digit** after the decimal point in the recurring decimal `0.1̇42857̇`?",
        options: ["1", "4", "2", "8"],
        answerIndex: 1,
        hints: [
          "Count how many digits are in the repeating cycle from the first dot to the last dot: `142857` has 6 digits.",
          "Continue writing the cycle past the 6th digit to reach the 7th and 8th digits.",
        ],
        explanation:
          "The dots mark the start and end of the 6-digit repeating block `142857`: positions 1–6 are `1, 4, 2, 8, 5, 7`, position 7 is `1`, and position 8 is **4**. Answering 1 stops at the 7th digit instead of the 8th.",
      },
      {
        id: "fdp-ratio-fractions-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Convert `0.45̇` (0.45555…) into a fraction in its simplest form.",
        options: ["{{5/11}}", "{{41/90}}", "{{9/20}}", "{{45/99}}"],
        answerIndex: 1,
        hints: [
          "Only the 5 repeats! Set {{10x = 4.5555...}} and {{100x = 45.5555...}}.",
          "Subtract {{100x - 10x = 90x = 45 - 4}}.",
        ],
        explanation:
          "{{100x - 10x = 90x = 41}}, so {{x = 41/90}} (41 is prime, so it cannot simplify). Writing {{5/11 = 45/99}} mistakenly assumes both 4 and 5 repeat (0.4̇5̇).",
      },
      {
        id: "fdp-ratio-fractions-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "percentage-multipliers",
        question: "What single decimal multiplier increases an amount by **2.5%**?",
        options: ["1.25", "2.5", "0.975", "1.025"],
        answerIndex: 3,
        hints: [
          "Divide 2.5 by 100 to get {{0.025}}, then add it to 1.",
        ],
        explanation:
          "{{1 + 2.5/100 = 1 + 0.025 = 1.025}}. Choosing 1.25 is a classic place-value trap that increases by 25%, while 0.975 decreases by 2.5%.",
      },
      {
        id: "fdp-ratio-fractions-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "percentage-multipliers",
        question: "A price is multiplied by `0.78`. What percentage change has taken place?",
        options: ["22% decrease", "78% decrease", "22% increase", "78% increase"],
        answerIndex: 0,
        hints: [
          "Since 0.78 is less than 1, the price has decreased — find {{100% - 78%}}.",
        ],
        explanation:
          "Multiplying by 0.78 leaves 78% of the original price, which means {{100% - 78% = 22%}} was removed — a **22% decrease**. Saying 78% decrease confuses the percentage remaining with the percentage lost.",
      },
      {
        id: "fdp-ratio-fractions-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A concert ticket rises in price from £64 to £76.80. What is the percentage increase?",
        options: ["12.8%", "16.7%", "20%", "25%"],
        answerIndex: 2,
        hints: [
          "Find the increase in pounds: {{76.80 - 64}}.",
          "Divide the increase by the **original** price (£64), then multiply by 100.",
        ],
        explanation:
          "Increase = £12.80. Percentage increase = {{(12.80 / 64) * 100 = 0.20 * 100 = 20%}}. Giving 12.8% omits dividing by £64, while 16.7% wrongly divides by the new price £76.80.",
      },
      {
        id: "fdp-ratio-fractions-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "After a **12% pay rise**, Sam earns £2,800 per month. What was Sam's monthly pay **before** the rise?",
        options: ["£2,500", "£2,464", "£2,680", "£3,136"],
        answerIndex: 0,
        hints: [
          "A 12% increase has multiplier {{1.12}}, so {{Original * 1.12 = 2800}}.",
          "Invert the multiplier by dividing £2,800 by 1.12.",
        ],
        explanation:
          "Original pay = {{2800 / 1.12 = 2500}} (£2,500). Multiplying £2,800 by 0.88 wrongly gives £2,464 because the 12% rise was calculated on the unknown original salary, not on £2,800.",
      },
      {
        id: "fdp-ratio-fractions-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "£2,000 is placed in a savings account paying **5% compound interest** per year for 3 years. How much **interest** is earned altogether?",
        options: ["£300.00", "£2,315.25", "£315.25", "£310.50"],
        answerIndex: 2,
        hints: [
          "First find the total final balance using {{2000 * 1.05^3}}.",
          "Subtract the original £2,000 deposit to leave only the interest earned.",
        ],
        explanation:
          "Final balance = {{2000 * 1.05^3 = 2000 * 1.157625 = 2315.25}} pounds, so interest earned = {{2315.25 - 2000 = 315.25}} (£315.25). Choosing £2,315.25 gives the total balance instead of interest, and £300.00 uses simple interest.",
      },
      {
        id: "fdp-ratio-fractions-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ratio-problems",
        question: "Simplify the ratio `75p : £3` into its simplest whole-number form.",
        options: ["25 : 1", "1 : 4", "3 : 12", "1 : 40"],
        answerIndex: 1,
        hints: [
          "Convert £3 into pence first ({{3 * 100 = 300p}}) so both sides use the same unit.",
        ],
        explanation:
          "Converting to pence gives `75 : 300`, and dividing both sides by 75 gives **1 : 4**. Writing `25 : 1` ignores the unit difference by dividing 75 by 3 directly.",
      },
      {
        id: "fdp-ratio-fractions-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "In a biscuit recipe, flour, sugar and butter are mixed in the ratio `5 : 2 : 3`. If you use 120 g of **butter**, what is the total mass of the mixture?",
        options: ["200 g", "280 g", "360 g", "400 g"],
        answerIndex: 3,
        hints: [
          "Butter corresponds to 3 parts, so find 1 part from {{120 / 3}}.",
          "Multiply the value of 1 part by the total number of parts ({{5 + 2 + 3 = 10}}).",
        ],
        explanation:
          "3 parts = 120 g ⇒ 1 part = 40 g. Total parts = {{5 + 2 + 3 = 10}}, so total mass = {{10 * 40 = 400}} g. Getting 280 g adds only flour and sugar while forgetting to include the butter.",
      },
      {
        id: "fdp-ratio-fractions-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Two angles on a straight line are in the ratio `4 : 5`. What is the size of the **smaller** angle?",
        options: ["40°", "100°", "80°", "160°"],
        answerIndex: 2,
        hints: [
          "Recall that angles on a straight line add up to 180°.",
          "Divide 180° by {{4 + 5 = 9}} parts, then multiply by 4.",
        ],
        explanation:
          "Total parts = 9, so 1 part = {{180 / 9 = 20}}°. The smaller angle is {{4 * 20 = 80}}° (100° is the larger angle, and 40° wrongly uses 90° instead of 180°).",
      },
      {
        id: "fdp-ratio-fractions-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Simplify the fractional ratio {{1/3}} : {{1/5}} into its simplest whole-number form.",
        options: ["3 : 5", "5 : 3", "1 : 15", "3 : 15"],
        answerIndex: 1,
        hints: [
          "Multiply both sides of the ratio by {{LCM(3, 5) = 15}} to clear the denominators.",
          "Check which fraction is larger: {{1/3}} is larger than {{1/5}}, so the first number must be larger!",
        ],
        explanation:
          "Multiplying both sides by 15 gives {{(15/3) : (15/5) = 5 : 3}}. Writing `3 : 5` simply copies the denominators in order, reversing which side is larger.",
      },
      {
        id: "fdp-ratio-fractions-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question: "At a cinema, `adults : children = 3 : 7`. If 60% of the **adults** buy popcorn, what percentage of the **entire audience** are adults who buy popcorn?",
        options: ["18%", "42%", "20%", "25.7%"],
        answerIndex: 0,
        hints: [
          "First find what percentage of the entire audience are adults using {{3/(3 + 7)}}.",
          "Then calculate 60% of that adult percentage ({{0.6 * 30%}}).",
        ],
        explanation:
          "Adults make up {{3/(3 + 7) = 3/10 = 30%}} of the audience. Taking 60% of 30% gives {{0.6 * 30% = 18%}}. Getting 25.7% uses {{3/7}} instead of {{3/10}}, and 42% calculates 60% of the children instead.",
      },
      {
        id: "fdp-ratio-fractions-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(18p^4q^2)/(24p^2q^5)}} fully.",
        options: ["{{(3p^2q^3)/4}}", "{{(3p^6)/(4q^7)}}", "{{(9p^2)/(12q^3)}}", "{{(3p^2)/(4q^3)}}"],
        answerIndex: 3,
        hints: [
          "Divide 18 and 24 by their HCF (6) to simplify the numerical fraction.",
          "Subtract exponents of matching letters: {{p^4 / p^2}} stays on top while {{q^2 / q^5}} leaves {{q^3}} on the bottom.",
        ],
        explanation:
          "{{18/24 = 3/4}}, {{p^4/p^2 = p^2}}, and {{q^2/q^5 = 1/q^3}}, giving **{{(3p^2)/(4q^3)}}**. Writing {{(3p^2q^3)/4}} places {{q^3}} in the numerator instead of the denominator where the higher power started.",
      },
      {
        id: "fdp-ratio-fractions-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(3a^2 - 12a)/(a^2 - 4a)}} fully (for {{a != 0, 4}}).",
        options: ["{{3a}}", "3", "{{3/a}}", "{{(3a - 12)/a}}"],
        answerIndex: 1,
        hints: [
          "Factorise {{3a}} out of the numerator and {{a}} out of the denominator.",
          "Cancel both the shared factor {{a}} and the shared bracket {{(a - 4)}}.",
        ],
        explanation:
          "Factorising gives {{(3a(a - 4))/(a(a - 4))}}. Both {{a}} and {{(a - 4)}} cancel completely, leaving **3**. Answering {{3a}} forgets to cancel the common factor {{a}}.",
      },
      {
        id: "fdp-ratio-fractions-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Work out {{(6x^2)/7 ÷ (3x)}} in its simplest form (for {{x != 0}}).",
        options: ["{{(18x^3)/7}}", "{{(2x^2)/7}}", "{{7/(2x)}}", "{{(2x)/7}}"],
        answerIndex: 3,
        hints: [
          "Rewrite the divisor {{3x}} as a fraction {{(3x)/1}} before flipping it.",
          "Multiply {{(6x^2)/7 * 1/(3x)}} and cancel 3 and {{x}}.",
        ],
        explanation:
          "Using Keep–Change–Flip with {{3x = (3x)/1}} gives {{(6x^2)/7 * 1/(3x) = (6x^2)/(21x) = (2x)/7}}. Multiplying by {{3x}} instead of its reciprocal wrongly gives {{(18x^3)/7}}.",
      },
      {
        id: "fdp-ratio-fractions-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(x - 6)/(x^2 - 36)}} fully (for {{x != 6, -6}}).",
        options: ["{{1/(x + 6)}}", "{{x + 6}}", "{{1/(x - 6)}}", "{{-1/(x + 6)}}"],
        answerIndex: 0,
        hints: [
          "Factorise the denominator {{x^2 - 36}} as a difference of two squares: {{(x - 6)(x + 6)}}.",
          "Cancel {{(x - 6)}}, keeping a 1 in the numerator.",
        ],
        explanation:
          "{{(x - 6)/((x - 6)(x + 6)) = 1/(x + 6)}}. Writing {{x + 6}} drops the numerator 1 when the entire top cancels out, turning the fraction upside down.",
      },
      {
        id: "fdp-ratio-fractions-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(x^2 + 6x + 9)/(2x + 6)}} fully (for {{x != -3}}).",
        options: ["{{(x + 9)/2}}", "{{(x - 3)/2}}", "{{(x + 3)/2}}", "{{(x^2 + 3)/2}}"],
        answerIndex: 2,
        hints: [
          "Factorise the quadratic numerator {{x^2 + 6x + 9}} as a perfect square {{(x + 3)(x + 3)}}.",
          "Factorise {{2x + 6 = 2(x + 3)}} and cancel one bracket {{(x + 3)}}.",
        ],
        explanation:
          "{{((x + 3)(x + 3))/(2(x + 3)) = (x + 3)/2}}. Crossing out {{6x}} and {{6}} directly across the `+` signs leads to invalid forms like {{(x^2 + 3)/2}}.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5: APPLIED REASONING
  // =========================================================================
  {
    id: "fdp-ratio-fractions-m5",
    title: "MCQ Paper 5 — Applied Reasoning",
    questions: [
      {
        id: "fdp-ratio-fractions-m5-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Which list arranges `0.54`, `0.54̇`, `0.5̇4̇` and {{5/9}} in order from **smallest to largest**?",
        options: [
          "0.54, 0.5̇4̇, 0.54̇, {{5/9}}",
          "0.54, 0.54̇, 0.5̇4̇, {{5/9}}",
          "0.54̇, 0.54, 0.5̇4̇, {{5/9}}",
          "0.54, 0.54̇, {{5/9}}, 0.5̇4̇",
        ],
        answerIndex: 1,
        hints: [
          "Write all four numbers out to 4 decimal places so you can compare digit by digit.",
          "Check the 3rd decimal place carefully: `0.54 = 0.5400`, `0.54̇ = 0.5444…`, `0.5̇4̇ = 0.5454…`, and {{5/9 = 0.5555...}}.",
        ],
        explanation:
          "Expanding to 4 decimal places gives `0.5400 < 0.5444… < 0.5454… < 0.5555…`, so the exact ascending order is **0.54, 0.54̇, 0.5̇4̇, {{5/9}}**. A common error is swapping 0.54̇ and 0.5̇4̇ without comparing the thousandths digit (4 vs 5).",
      },
      {
        id: "fdp-ratio-fractions-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "To convert {{x}} = `0.31̇4̇` (`0.3141414…`) into an exact fraction, which subtraction cancels the repeating decimal tail completely?",
        options: ["{{10x - x}}", "{{1000x - x}}", "{{100x - 10x}}", "{{1000x - 10x}}"],
        answerIndex: 3,
        hints: [
          "First multiply {{x}} by 10 to push the non-repeating 3 past the decimal point: {{10x = 3.141414...}}.",
          "Now multiply {{10x}} by 100 (one full 2-digit cycle) so the `.141414…` tails match identically.",
        ],
        explanation:
          "{{10x = 3.141414...}} and {{1000x = 314.141414...}} share the exact same `.141414…` tail, so **{{1000x - 10x}}** cancels every repeating digit cleanly (giving {{990x = 311}}). Subtracting {{1000x - x}} fails because `.1414…` and `.3141…` do not align.",
      },
      {
        id: "fdp-ratio-fractions-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Convert `0.1̇08̇` (0.108108108…) to a fraction in its **simplest** form.",
        options: ["{{4/37}}", "{{12/111}}", "{{27/250}}", "{{108/990}}"],
        answerIndex: 0,
        hints: [
          "Three digits repeat (`108`), so compute {{1000x - x = 999x = 108}}.",
          "Divide top and bottom of {{108/999}} by 9, then check if the result simplifies again by 3.",
        ],
        explanation:
          "{{1000x - x = 999x = 108}}, so {{x = 108/999}}. Dividing numerator and denominator by {{HCF(108, 999) = 27}} gives **{{4/37}}**. Leaving {{12/111}} stops after dividing by 9 and misses a further factor of 3, while {{27/250 = 0.108}} terminates.",
      },
      {
        id: "fdp-ratio-fractions-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Write {{4/15}} as a recurring decimal using dot notation.",
        options: ["0.2̇6̇", "0.26", "0.26̇", "0.026̇"],
        answerIndex: 2,
        hints: [
          "Divide 4 by 15 using short division: 15 goes into 40 twice (remainder 10), then into 100 six times (remainder 10).",
          "Only place a dot above the digit that repeats forever.",
        ],
        explanation:
          "Short division yields {{4 / 15 = 0.26666...}}, where the 2 does not repeat and only the 6 repeats, written as **0.26̇**. Writing 0.2̇6̇ means 0.262626… = {{26/99}} instead.",
      },
      {
        id: "fdp-ratio-fractions-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "recurring-decimals",
        question: "Work out `0.83̇ − 0.16̇` as an exact fraction in its simplest form.",
        options: ["{{67/99}}", "{{67/90}}", "{{3/4}}", "{{2/3}}"],
        answerIndex: 3,
        hints: [
          "Convert each recurring decimal to an exact fraction first: 0.83̇ = {{(83 - 8)/90}} and 0.16̇ = {{(16 - 1)/90}}.",
          "Subtract the two fractions and simplify the result fully.",
        ],
        explanation:
          "0.83̇ = {{75/90 = 5/6}} and 0.16̇ = {{15/90 = 1/6}}, so {{5/6 - 1/6 = 4/6 = 2/3}}. Subtracting `83 - 16 = 67` to write {{67/90}} or {{67/99}} forgets to subtract the non-repeating digits 8 and 1 when converting.",
      },
      {
        id: "fdp-ratio-fractions-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "percentage-multipliers",
        question: "An investor's portfolio value is multiplied by `2.35` over five years. What overall percentage **increase** does this represent?",
        options: ["235%", "135%", "35%", "1.35%"],
        answerIndex: 1,
        hints: [
          "Convert 2.35 to a percentage (235%) and subtract the starting 100%.",
        ],
        explanation:
          "A multiplier of 2.35 gives 235% of the starting value, which is {{235% - 100% = 135%}} above the original — a **135% increase**. Answering 235% forgets to subtract the original 100%, while 35% ignores the extra whole 100%.",
      },
      {
        id: "fdp-ratio-fractions-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A cycle shop sells a helmet for £69, making a **15% profit** on its cost price. How much **profit** in pounds does the shop make?",
        options: ["£10.35", "£60.00", "£9.00", "£8.50"],
        answerIndex: 2,
        hints: [
          "First recover the original cost price by dividing £69 by the 15% increase multiplier {{1.15}}.",
          "Subtract the cost price from the selling price £69 to find the profit.",
        ],
        explanation:
          "Cost price = {{69 / 1.15 = 60}} pounds, so profit = {{69 - 60 = 9}} (£9.00). Giving £60.00 stops at the cost price, while £10.35 wrongly calculates 15% of the £69 selling price instead of the cost price.",
      },
      {
        id: "fdp-ratio-fractions-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A ball is dropped from a height of 4 m. On each bounce it rebounds to **75%** of its previous height. What height does it reach after its **3rd** bounce?",
        options: ["1.6875 m", "2.25 m", "1.00 m", "1.75 m"],
        answerIndex: 0,
        hints: [
          "Rebounding to 75% multiplies the height by {{0.75}} on every bounce.",
          "Evaluate {{4 * 0.75^3}} step by step: 4 m → 3 m → 2.25 m → …",
        ],
        explanation:
          "After 3 bounces the height is {{4 * 0.75^3 = 4 * 0.421875 = 1.6875}} m. Stopping at 2.25 m only counts 2 bounces, while 1.00 m subtracts 1 m three times instead of multiplying by 0.75 each bounce.",
      },
      {
        id: "fdp-ratio-fractions-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question: "A 3D printer loses **20%** of its value each year. What is the **least** whole number of years before its value falls below **half** of its original price?",
        options: ["2 years", "4 years", "3 years", "5 years"],
        answerIndex: 1,
        hints: [
          "A 20% yearly decrease uses multiplier {{0.8}}, so after {{n}} years the fraction of value left is {{0.8^n}}.",
          "Calculate powers of 0.8 until the value drops below 0.5: check {{0.8^2}}, {{0.8^3}}, and {{0.8^4}}.",
        ],
        explanation:
          "{{0.8^3 = 0.512}} (still above 0.5), while {{0.8^4 = 0.4096 < 0.5}}, so it takes at least **4 years**. Choosing 3 years uses simple depreciation ({{3 * 20% = 60%}} lost), ignoring that each 20% cut applies to a smaller remaining value.",
      },
      {
        id: "fdp-ratio-fractions-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question: "After a 20% discount, a pair of trainers is reduced by a further 25% in a clearance sale. The final clearance price is £72. What was the **original** price?",
        options: ["£120.00", "£130.91", "£108.00", "£104.40"],
        answerIndex: 0,
        hints: [
          "Find the combined multiplier for −20% followed by −25%: {{0.80 * 0.75}}.",
          "Divide the final price £72 by this combined multiplier to recover the original price.",
        ],
        explanation:
          "Combined multiplier = {{0.80 * 0.75 = 0.60}}, so original price = {{72 / 0.60 = 120}} (£120.00). Adding {{20% + 25% = 45%}} off and dividing by 0.55 wrongly gives £130.91.",
      },
      {
        id: "fdp-ratio-fractions-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ratio-problems",
        question: "A map has a scale of `1 : 25,000`. Two villages are `6 cm` apart on the map. What is the real distance between them in **kilometres**?",
        options: ["150 km", "15 km", "0.15 km", "1.5 km"],
        answerIndex: 3,
        hints: [
          "Multiply 6 cm by 25,000 to get the real distance in centimetres, then convert cm → m → km ({{100,000 cm = 1 km}}).",
        ],
        explanation:
          "Real distance = {{6 * 25000 = 150000}} cm. Dividing by 100 gives 1,500 m, and dividing by 1,000 gives **1.5 km**. Answering 15 km divides by 10,000 instead of 100,000 when converting centimetres to kilometres.",
      },
      {
        id: "fdp-ratio-fractions-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Of all the students in Year 9, {{5/12}} travel to school by bus and the rest do not. What is the ratio `bus : not bus`?",
        options: ["5 : 12", "7 : 5", "5 : 7", "7 : 12"],
        answerIndex: 2,
        hints: [
          "If 5 out of 12 equal parts take the bus, find how many parts do NOT take the bus: {{12 - 5}}.",
          "Match the requested order `bus : not bus` carefully.",
        ],
        explanation:
          "Out of 12 equal parts, 5 take the bus and {{12 - 5 = 7}} do not, giving **5 : 7**. Writing `5 : 12` confuses a part-to-whole fraction with a part-to-part ratio, while `7 : 5` reverses the order.",
      },
      {
        id: "fdp-ratio-fractions-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "A recipe for **6** pancakes uses 150 g flour, 2 eggs and 240 ml milk. Maya has 500 g flour, 7 eggs and 600 ml milk. What is the **maximum** number of whole pancakes she can make?",
        options: ["15", "18", "20", "21"],
        answerIndex: 0,
        hints: [
          "Find how many pancakes each ingredient can make on its own by scaling the 6-pancake recipe.",
          "For 1 pancake you need 25 g flour, {{1/3}} egg, and 40 ml milk — whichever ingredient yields the fewest pancakes limits the total.",
        ],
        explanation:
          "Flour allows {{500 / 25 = 20}} pancakes, eggs allow {{7 * 3 = 21}}, and milk allows {{600 / 40 = 15}}. Milk runs out first, so Maya can make at most **15** pancakes (choosing 20 or 21 ignores the limiting ingredient).",
      },
      {
        id: "fdp-ratio-fractions-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Priya, Sam and Tessa share marbles in the ratio `3 : 5 : 9`. Tessa receives 42 more marbles than Priya. How many marbles does **Sam** receive?",
        options: ["21", "49", "63", "35"],
        answerIndex: 3,
        hints: [
          "Find the difference in parts between Tessa and Priya: {{9 - 3 = 6}} parts.",
          "Divide 42 by 6 to get 1 part, then multiply by Sam's 5 parts.",
        ],
        explanation:
          "Tessa has {{9 - 3 = 6}} more parts than Priya, so 6 parts = 42 ⇒ 1 part = 7 marbles. Sam receives {{5 * 7 = 35}} marbles (21 is Priya's share and 63 is Tessa's share).",
      },
      {
        id: "fdp-ratio-fractions-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question: "A cereal box normally contains 500 g for £2.50. Shop P offers **20% off** the price, while Shop Q offers **25% extra free** at the normal £2.50 price. Which deal gives the lower cost per 100 g?",
        options: [
          "Shop P is better value (40p vs 42p per 100 g)",
          "Both cost exactly the same (40p per 100 g)",
          "Shop Q is better value (37.5p vs 40p per 100 g)",
          "Shop P is better value (38p vs 40p per 100 g)",
        ],
        answerIndex: 1,
        hints: [
          "Work out the exact price per 100 g for Shop P (500 g at £2.00) and for Shop Q (625 g at £2.50).",
          "Compare {{200 / 5}} pence per 100 g against {{250 / 6.25}} pence per 100 g.",
        ],
        explanation:
          "Shop P sells 500 g for {{2.50 * 0.8 = 2.00}} pounds, which is {{200 / 5 = 40}}p per 100 g. Shop Q sells {{500 * 1.25 = 625}} g for £2.50, which is {{250 / 6.25 = 40}}p per 100 g. **Both cost exactly the same (40p per 100 g)** — assuming 25% extra free beats 20% off ignores that {{0.80 = 1 / 1.25}}.",
      },
      {
        id: "fdp-ratio-fractions-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(4ab + 12a)/(6b + 18)}} fully (for {{b != -3}}).",
        options: ["{{(2ab)/3}}", "{{(4a)/6}}", "{{(2a)/3}}", "{{(2a + 2)/3}}"],
        answerIndex: 2,
        hints: [
          "Factorise {{4a}} out of the numerator and 6 out of the denominator.",
          "Cancel the common bracket {{(b + 3)}}, then simplify the numerical fraction {{4/6}}.",
        ],
        explanation:
          "{{(4a(b + 3))/(6(b + 3)) = (4a)/6 = (2a)/3}}. Leaving {{(4a)/6}} forgets to simplify the numbers by 2, while keeping {{b}} fails to cancel the entire bracket {{(b + 3)}}.",
      },
      {
        id: "fdp-ratio-fractions-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(2x - 10)/(5 - x)}} fully (for {{x != 5}}).",
        options: ["2", "{{-2x}}", "{{2/(5 - x)}}", "−2"],
        answerIndex: 3,
        hints: [
          "Factorise 2 from the numerator to get {{2(x - 5)}}, and rewrite the denominator as {{-(x - 5)}}.",
          "Cancel {{(x - 5)}} from top and bottom, keeping track of the minus sign.",
        ],
        explanation:
          "{{(2(x - 5))/(-1(x - 5)) = -2}}. Answering +2 misses that {{x - 5}} and {{5 - x}} are negatives of each other (test {{x = 8}}: {{6/(-3) = -2}}).",
      },
      {
        id: "fdp-ratio-fractions-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Work out {{(x + 4)/3 * 9/(x^2 + 4x)}} in its simplest form (for {{x != 0, -4}}).",
        options: ["{{3/x}}", "{{3x}}", "{{3/(x + 4)}}", "{{(3x)/(x + 4)}}"],
        answerIndex: 0,
        hints: [
          "Factorise the denominator {{x^2 + 4x = x(x + 4)}} before multiplying.",
          "Cross-cancel the bracket {{(x + 4)}} and simplify {{9/3}}.",
        ],
        explanation:
          "{{(x + 4)/3 * 9/(x(x + 4)) = 9/(3x) = 3/x}}. Writing {{3x}} puts the remaining factor {{x}} in the numerator instead of the denominator where it belongs.",
      },
      {
        id: "fdp-ratio-fractions-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(x^2 - x - 12)/(x^2 - 16)}} fully (for {{x != 4, -4}}).",
        options: ["{{(x - 3)/(x + 4)}}", "{{(x + 3)/(x - 4)}}", "{{(x + 3)/(x + 4)}}", "{{(x + 12)/16}}"],
        answerIndex: 2,
        hints: [
          "Factorise {{x^2 - x - 12}} by finding two numbers that multiply to −12 and add to −1.",
          "Factorise {{x^2 - 16 = (x - 4)(x + 4)}} and cancel the shared bracket.",
        ],
        explanation:
          "{{((x - 4)(x + 3))/((x - 4)(x + 4)) = (x + 3)/(x + 4)}}. Crossing out {{x^2}} across subtraction to get {{(x + 12)/16}} is invalid, and a sign slip that factorises the top as {{(x - 4)(x - 3)}} wrongly gives {{(x - 3)/(x + 4)}}.",
      },
      {
        id: "fdp-ratio-fractions-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Work out {{(x^2 - 4)/(3x) ÷ (x + 2)/6}} in its simplest form (for {{x != 0, -2}}).",
        options: ["{{(x - 2)/(2x)}}", "{{(2(x - 2))/x}}", "{{(2(x + 2))/x}}", "{{(2x - 2)/x}}"],
        answerIndex: 1,
        hints: [
          "Keep–Change–Flip first: {{(x^2 - 4)/(3x) * 6/(x + 2)}}.",
          "Factorise {{x^2 - 4 = (x - 2)(x + 2)}}, then cancel {{(x + 2)}} and simplify {{6/(3x)}}.",
        ],
        explanation:
          "Flipping and factorising gives {{((x - 2)(x + 2))/(3x) * 6/(x + 2) = (2(x - 2))/x}}. Expanding {{2(x - 2)}} carelessly as {{2x - 2}} forgets to multiply the −2 by 2.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6: MASTERY & EXAM STRETCH
  // =========================================================================
  {
    id: "fdp-ratio-fractions-m6",
    title: "MCQ Paper 6 — Mastery & Exam Stretch",
    questions: [
      {
        id: "fdp-ratio-fractions-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "Convert `0.13̇6̇` (0.1363636…) into a fraction in its **simplest** form.",
        options: ["{{15/110}}", "{{136/999}}", "{{17/125}}", "{{3/22}}"],
        answerIndex: 3,
        hints: [
          "Set {{10x = 1.363636...}} and {{1000x = 136.363636...}} so the `.3636…` tails align.",
          "Subtract to get {{990x = 135}}, then simplify completely by dividing by 45 (or by 9 then by 5).",
        ],
        explanation:
          "{{1000x - 10x = 990x = 135}}, so {{x = 135/990 = 15/110 = 3/22}}. Stopping at {{15/110}} misses the common factor 5, while {{136/999}} ignores the non-repeating 1.",
      },
      {
        id: "fdp-ratio-fractions-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "recurring-decimals",
        question: "Work out `0.6̇ × 0.4̇5̇` as an exact fraction in its simplest form.",
        options: ["{{27/100}}", "{{10/33}}", "{{3/10}}", "{{1/3}}"],
        answerIndex: 1,
        hints: [
          "Convert each recurring decimal to an exact fraction before multiplying: 0.6̇ = {{2/3}} and 0.4̇5̇ = {{45/99}}.",
          "Simplify {{45/99}} to {{5/11}}, then multiply {{2/3 * 5/11}}.",
        ],
        explanation:
          "0.6̇ = {{2/3}} and 0.4̇5̇ = {{45/99 = 5/11}}, so the exact product is {{(2/3) * (5/11) = 10/33}}. Truncating to `0.6 × 0.45` wrongly gives the terminating fraction {{27/100}}.",
      },
      {
        id: "fdp-ratio-fractions-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question: "How many decimal places does the terminating decimal for {{13/250}} have?",
        options: ["2 decimal places", "4 decimal places", "3 decimal places", "5 decimal places"],
        answerIndex: 2,
        hints: [
          "Prime factorise the denominator 250: {{250 = 2 * 5^3}}.",
          "Scale top and bottom by {{2^2 = 4}} to turn 250 into a power of 10.",
        ],
        explanation:
          "Since {{250 = 2^1 * 5^3}}, multiplying top and bottom by {{2^2 = 4}} gives {{52/1000 = 0.052}}, which has **3 decimal places** (matching the highest power of 2 or 5 in the reduced denominator). Guessing 2 decimal places ignores the leading zero in `0.052`.",
      },
      {
        id: "fdp-ratio-fractions-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "recurring-decimals",
        question: "Find the exact difference `0.45̇ − 0.4̇5̇` as a fraction in its simplest form.",
        options: ["{{1/990}}", "{{1/99}}", "0", "{{1/900}}"],
        answerIndex: 0,
        hints: [
          "Convert both carefully: 0.45̇ = {{(45 - 4)/90 = 41/90}} while 0.4̇5̇ = {{45/99 = 5/11}}.",
          "Subtract using the common denominator 990: {{451/990 - 450/990}}.",
        ],
        explanation:
          "0.45̇ = {{41/90 = 451/990}} and 0.4̇5̇ = {{5/11 = 450/990}}, so the exact difference is **{{1/990}}** (`0.0010101…`). Answering 0 falls into the classic dot-notation trap of treating 0.45̇ and 0.4̇5̇ as identical.",
      },
      {
        id: "fdp-ratio-fractions-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "recurring-decimals",
        question: "What is the **12th digit** after the decimal point of `0.27̇35̇` (`0.2735735735…`)?",
        options: ["2", "7", "3", "5"],
        answerIndex: 2,
        hints: [
          "Notice the 1st digit after the decimal point (`2`) does NOT repeat; the 3-digit cycle `735` begins at position 2.",
          "After position 1, there are 11 digits left in the repeating `735` cycle — find the remainder when 11 is divided by 3.",
        ],
        explanation:
          "Position 1 is `2`, followed by repeating 3-digit blocks of `735`: positions 2–4 (`735`), 5–7 (`735`), 8–10 (`735`), 11 (`7`), and position 12 is **3**. Answering 5 forgets the non-repeating `2` and divides 12 by 3 directly.",
      },
      {
        id: "fdp-ratio-fractions-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question: "A painting drops in value by **20%**. By what percentage must the new value increase to return to its **exact** original price?",
        options: ["20%", "16.7%", "24%", "25%"],
        answerIndex: 3,
        hints: [
          "After a 20% drop, the value is multiplied by {{0.8}}. Solve {{0.8 * m = 1}} for the recovery multiplier {{m}}.",
          "Convert {{m = 1 / 0.8 = 1.25}} into a percentage increase.",
        ],
        explanation:
          "We need {{0.8 * m = 1}}, giving {{m = 1 / 0.8 = 1.25}}, which is a **25%** increase. Answering 20% fails because {{0.8 * 1.2 = 0.96}} leaves the painting 4% below its original price.",
      },
      {
        id: "fdp-ratio-fractions-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question: "After two equal annual percentage decreases, a delivery van retains **64%** of its original value. What is its annual percentage depreciation?",
        options: ["18%", "20%", "32%", "36%"],
        answerIndex: 1,
        hints: [
          "Let the yearly multiplier be {{m}}. After two years, {{m^2 = 0.64}}.",
          "Take the square root to find {{m}}, then work out {{1 - m}} as a percentage.",
        ],
        explanation:
          "{{m^2 = 0.64}} gives {{m = 0.8}}, meaning the van keeps 80% each year — an annual depreciation of **20%**. Answering 18% wrongly halves the 36% total drop using simple depreciation.",
      },
      {
        id: "fdp-ratio-fractions-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "A colony of 1,500 bacteria increases by **8% every hour**. Which calculation gives the number of bacteria after **5 hours**?",
        options: ["{{1500 * 1.08^5}}", "{{1500 * 1.40}}", "{{1500 * 1.8^5}}", "{{1500 * 0.92^5}}"],
        answerIndex: 0,
        hints: [
          "Write the hourly multiplier for an 8% increase carefully: {{1 + 8/100 = 1.08}}.",
          "For 5 consecutive hours of compound growth, raise the multiplier to the power 5.",
        ],
        explanation:
          "Each hour multiplies the colony by 1.08, so after 5 hours there are **{{1500 * 1.08^5}}** bacteria. Using {{1500 * 1.40}} wrongly applies simple growth ({{5 * 8% = 40%}}), and {{1.8^5}} uses 80% per hour instead of 8%.",
      },
      {
        id: "fdp-ratio-fractions-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question: "Account A pays **6% compound interest** per year for 2 years. Account B pays **12%** total interest over 2 years. On a £1,000 deposit, how much **more** does Account A earn than Account B?",
        options: ["£0.00", "£6.00", "£36.00", "£3.60"],
        answerIndex: 3,
        hints: [
          "Find Account A's final balance using {{1000 * 1.06^2}} and Account B's balance using {{1000 * 1.12}}.",
          "Subtract the two balances carefully, watching the decimal place.",
        ],
        explanation:
          "Account A reaches {{1000 * 1.06^2 = 1000 * 1.1236 = 1123.60}} pounds while Account B reaches £1,120.00, so Account A earns **£3.60** more (the extra 6% earned on Year 1's £60 interest). Answering £0.00 assumes two 6% compound rises equal 12%.",
      },
      {
        id: "fdp-ratio-fractions-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question: "A smartphone's price increases by **15%** in March and then decreases by **12%** in April. What is the single overall percentage change?",
        options: ["3% increase", "1.2% increase", "1.2% decrease", "1.8% increase"],
        answerIndex: 1,
        hints: [
          "Multiply the March multiplier ({{1.15}}) by the April multiplier ({{0.88}}).",
          "Compare the combined multiplier against 1.00 to read off the net percentage change.",
        ],
        explanation:
          "{{1.15 * 0.88 = 1.012}}, which is 101.2% of the original — a **1.2% increase**. Subtracting {{15% - 12% = 3%}} ignores that the 12% cut acts on the higher March price.",
      },
      {
        id: "fdp-ratio-fractions-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "Write the ratio `2.4 : 0.8 : 3.6` in its simplest whole-number form.",
        options: ["6 : 2 : 9", "12 : 4 : 18", "3 : 1 : 4.5", "6 : 1 : 9"],
        answerIndex: 0,
        hints: [
          "Multiply all three numbers by 10 to remove decimals (`24 : 8 : 36`).",
          "Divide all three numbers by their highest common factor (4).",
        ],
        explanation:
          "Multiplying by 10 gives `24 : 8 : 36`, and dividing all three by 4 gives **6 : 2 : 9** (since {{HCF(6, 2, 9) = 1}}). Leaving `12 : 4 : 18` is not fully simplified, and `3 : 1 : 4.5` is not in whole numbers.",
      },
      {
        id: "fdp-ratio-fractions-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ratio-problems",
        question: "The four interior angles of a quadrilateral are in the ratio `3 : 4 : 5 : 6`. What is the **difference** between the largest and smallest angles?",
        options: ["30°", "120°", "60°", "40°"],
        answerIndex: 2,
        hints: [
          "Remember that the interior angles of any quadrilateral sum to 360°.",
          "Find 1 part from {{360 / (3 + 4 + 5 + 6)}}, then multiply by the difference in parts ({{6 - 3}}).",
        ],
        explanation:
          "Total parts = {{3 + 4 + 5 + 6 = 18}}, so 1 part = {{360 / 18 = 20}}°. Difference = {{(6 - 3) * 20 = 60}}° (the angles are 60°, 80°, 100°, 120°). Answering 30° uses 180° (a triangle's angle sum) instead of 360°.",
      },
      {
        id: "fdp-ratio-fractions-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question: "A jar contains red and yellow sweets in the ratio `2 : 3`. After **10** more red sweets are added (with no yellow sweets added), the ratio becomes `4 : 3`. How many **yellow** sweets are in the jar?",
        options: ["10", "15", "20", "25"],
        answerIndex: 1,
        hints: [
          "Notice the number of **yellow** sweets never changed — and yellow is already 3 parts in both ratios!",
          "Red increased from 2 parts to 4 parts (+2 parts = 10 sweets), so find 1 part and multiply by yellow's 3 parts.",
        ],
        explanation:
          "Because yellow stays unchanged at 3 parts in both `2 : 3` and `4 : 3`, one part has the same size before and after. Red rose by {{4 - 2 = 2}} parts = 10 sweets, so 1 part = 5 sweets and yellow = {{3 * 5 = 15}} sweets (10 was the starting number of red sweets).",
      },
      {
        id: "fdp-ratio-fractions-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question: "Zara and Hugo share money in the ratio `3 : 4`. They each receive an **extra £10**, and the new ratio of their money becomes `4 : 5`. How much did **Zara** have originally?",
        options: ["£20", "£40", "£30", "£70"],
        answerIndex: 2,
        hints: [
          "When both people receive the same £10, the **difference** between their amounts stays unchanged!",
          "Compare the difference in parts before ({{4 - 3 = 1}} part) and after ({{5 - 4 = 1}} part) — both ratios use the exact same part size.",
        ],
        explanation:
          "Since the difference stays 1 part in both `3 : 4` and `4 : 5`, each person increased by 1 part = £10. Zara originally had {{3 * 10 = 30}} (£30), and Hugo had £40 (after +£10 each, they have £40 and £50, ratio `4 : 5`). Choosing £40 gives Zara's amount *after* the £10 gift instead of originally.",
      },
      {
        id: "fdp-ratio-fractions-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question: "Smoothie A mixes mango, banana and yogurt in the ratio `2 : 3 : 5`. Smoothie B mixes them in the ratio `3 : 5 : 7`. Both smoothies have a total volume of **300 ml**. How many **more** millilitres of yogurt are in Smoothie A than in Smoothie B?",
        options: ["20 ml", "15 ml", "30 ml", "10 ml"],
        answerIndex: 3,
        hints: [
          "Find the exact volume of yogurt in Smoothie A: {{(5 / (2 + 3 + 5)) * 300}}.",
          "Find the exact volume of yogurt in Smoothie B: {{(7 / (3 + 5 + 7)) * 300}}, then subtract.",
        ],
        explanation:
          "Smoothie A contains {{(5/10) * 300 = 150}} ml of yogurt, whereas Smoothie B contains {{(7/15) * 300 = 140}} ml of yogurt, giving a difference of **10 ml**. Simply comparing the ratio numbers 5 and 7 overlooks that Smoothie B has 15 total parts instead of 10.",
      },
      {
        id: "fdp-ratio-fractions-m6-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "Simplify {{((3x^2)/(2y))^2}} fully.",
        options: ["{{(9x^4)/(4y^2)}}", "{{(6x^4)/(4y^2)}}", "{{(3x^4)/(2y^2)}}", "{{(9x^2)/(4y^2)}}"],
        answerIndex: 0,
        hints: [
          "Squaring a fraction squares every factor in the numerator AND every factor in the denominator.",
          "Check {{3^2}}, {{(x^2)^2}}, {{2^2}}, and {{y^2}} separately.",
        ],
        explanation:
          "{{((3x^2)/(2y))^2 = (3^2 * x^(2*2))/(2^2 * y^2) = (9x^4)/(4y^2)}}. Writing {{(6x^4)/(4y^2)}} doubles 3 instead of squaring it, and {{(3x^4)/(2y^2)}} forgets to square the numerical coefficients.",
      },
      {
        id: "fdp-ratio-fractions-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question: "For which values of {{x}} can the algebraic fraction {{(x + 3)/(x^2 - 49)}} **not** be evaluated?",
        options: [
          "{{x = 7}} and {{x = -7}}",
          "{{x = 7}} only (one root)",
          "{{x = -3}} only (top zero)",
          "{{x = 49}} and {{x = -49}}",
        ],
        answerIndex: 0,
        hints: [
          "A fraction cannot be evaluated whenever its **denominator** equals zero (division by zero is impossible).",
          "Factorise {{x^2 - 49 = (x - 7)(x + 7) = 0}} to find BOTH excluded values.",
        ],
        explanation:
          "Division by zero occurs when {{x^2 - 49 = (x - 7)(x + 7) = 0}}, so the fraction cannot be evaluated at **{{x = 7}} and {{x = -7}}**. Listing only {{x = 7}} forgets the negative square root, while {{x = -3}} simply makes the numerator zero (which is completely valid, giving 0).",
      },
      {
        id: "fdp-ratio-fractions-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(9 - y^2)/(2y - 6)}} fully (for {{y != 3}}).",
        options: ["{{(y + 3)/2}}", "{{(3 - y)/2}}", "{{-(y + 3)/2}}", "{{-(y - 3)/2}}"],
        answerIndex: 2,
        hints: [
          "Factorise the numerator as {{(3 - y)(3 + y)}} and the denominator as {{2(y - 3)}}.",
          "Remember that {{(3 - y)/(y - 3) = -1}} because the subtraction is reversed!",
        ],
        explanation:
          "{{((3 - y)(3 + y))/(2(y - 3)) = (-1(y - 3)(y + 3))/(2(y - 3)) = -(y + 3)/2}}. Answering {{(y + 3)/2}} drops the minus sign from reversing {{3 - y}} into {{y - 3}} (test {{y = 5}}: {{(-16)/4 = -4}}).",
      },
      {
        id: "fdp-ratio-fractions-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "Simplify {{(2x^2 + 10x + 12)/(x^2 + 2x - 3)}} fully (for {{x != 1, -3}}).",
        options: [
          "{{(2(x + 3))/(x - 1)}}",
          "{{(2(x + 2))/(x + 1)}}",
          "{{(x + 2)/(x - 1)}}",
          "{{(2(x + 2))/(x - 1)}}",
        ],
        answerIndex: 3,
        hints: [
          "First factor out 2 from the numerator: {{2(x^2 + 5x + 6)}}, then factorise the quadratic inside.",
          "Factorise the denominator {{x^2 + 2x - 3 = (x + 3)(x - 1)}} and cancel the shared bracket.",
        ],
        explanation:
          "Top = {{2(x + 2)(x + 3)}} and bottom = {{(x + 3)(x - 1)}}. Cancelling {{(x + 3)}} leaves **{{(2(x + 2))/(x - 1)}}**. Writing {{(x + 2)/(x - 1)}} drops the common factor 2 taken out at the start.",
      },
      {
        id: "fdp-ratio-fractions-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question: "A rectangle has area {{(x^2 - 36)/(2x)}} and width {{(x - 6)/4}} (for {{x > 6}}). Find an expression for its **length** in simplest form.",
        options: ["{{(x + 6)/(2x)}}", "{{(2(x + 6))/x}}", "{{(2(x - 6))/x}}", "{{(x + 6)/(8x)}}"],
        answerIndex: 1,
        hints: [
          "Use {{Length = Area ÷ Width}} and flip the width fraction to multiply by {{4/(x - 6)}}.",
          "Factorise {{x^2 - 36 = (x - 6)(x + 6)}}, then cancel {{(x - 6)}} and simplify {{4/(2x)}}.",
        ],
        explanation:
          "{{Length = ((x - 6)(x + 6))/(2x) * 4/(x - 6) = (4(x + 6))/(2x) = (2(x + 6))/x}}. Getting {{(x + 6)/(8x)}} divides by 4 instead of multiplying by 4 after cancelling {{(x - 6)}}.",
      },
    ],
  },
];
