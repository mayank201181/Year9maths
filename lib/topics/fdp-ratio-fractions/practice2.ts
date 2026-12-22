import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: PROOF, MULTIPLIERS & RATIO
  // =========================================================================
  {
    id: "fdp-ratio-fractions-p3",
    title: "Written Paper 3 — Proof, Multipliers & Ratio",
    questions: [
      {
        id: "fdp-ratio-fractions-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "recurring-decimals",
        question: "**Prove algebraically** that `0.72̇` (`0.72222…`) is equal to {{13/18}}.",
        marks: 3,
        hints: [
          "Let {{x = 0.72222...}}, then write down {{10x}} and {{100x}} so both have the exact same `.2222…` tail.",
          "Subtract {{10x}} from {{100x}} to get an integer equation, divide by 90, and simplify fully.",
        ],
        modelAnswer:
          "Let x = 0.72222…. Multiplying by 10 gives 10x = 7.2222… and multiplying by 100 gives 100x = 72.2222…. Subtracting gives 90x = 72 − 7 = 65, so x = 65/90. Dividing numerator and denominator by 5 simplifies this to 13/18.",
        markScheme: [
          {
            point: "Form aligned multiples: 10x = 7.2222… and 100x = 72.2222…",
            keywords: ["100x", "72.22", "7.22"],
          },
          {
            point: "Subtract cleanly to eliminate the repeating tail: 90x = 65",
            keywords: ["90x", "65"],
          },
          {
            point: "Write x = 65/90 and simplify by dividing top and bottom by 5 to reach 13/18",
            keywords: ["65/90", "divide by 5", "dividing numerator and denominator by 5", "simplif"],
          },
        ],
        commonError:
          "Using 100x − x = 99x = 72 (confusing 0.72̇ with 0.7̇2̇), or forgetting to simplify 65/90 down to 13/18.",
      },
      {
        id: "fdp-ratio-fractions-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question:
          "Without using a calculator, determine whether {{21/56}} and {{21/60}} convert to terminating or recurring decimals. Give full prime-factor reasons for both.",
        marks: 3,
        hints: [
          "Always simplify both fractions completely before inspecting the denominators!",
          "Check the prime factorisation of each **reduced** denominator against the 2-and-5 rule.",
        ],
        modelAnswer:
          "First simplify both fractions: 21/56 divides top and bottom by 7 to give 3/8 (= 0.375), and 21/60 divides top and bottom by 3 to give 7/20 (= 0.35). Inspecting the reduced denominators gives 8 = 2³ and 20 = 2² × 5. Since neither reduced denominator has any prime factor other than 2 and 5, both fractions terminate.",
        markScheme: [
          {
            point: "Simplify 21/56 by 7 to get 3/8 (terminating decimal 0.375)",
            keywords: ["3/8", "0.375"],
          },
          {
            point: "Simplify 21/60 by 3 to get 7/20 (terminating decimal 0.35)",
            keywords: ["7/20", "0.35"],
          },
          {
            point: "Identify that 8 = 2³ and 20 = 2² × 5 contain only prime factors 2 and 5, so both terminate",
            keywords: ["both fractions terminate", "both terminate", "2 and 5"],
          },
        ],
        commonError:
          "Looking at 56 (a multiple of 7) and 60 (a multiple of 3) before cancelling common factors with 21, and wrongly concluding that both recur.",
      },
      {
        id: "fdp-ratio-fractions-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "percentage-multipliers",
        question:
          "A shop reduces a £320 coffee machine by 15% in a weekend sale. **Calculate** the sale price using a decimal multiplier, and **explain** with a calculation why increasing the sale price by 15% does not recover £320.",
        marks: 3,
        hints: [
          "A 15% reduction leaves 85%, so multiply £320 by the decimal multiplier {{0.85}}.",
          "Now apply the +15% multiplier {{1.15}} to the sale price and compare the result with £320.",
        ],
        modelAnswer:
          "The multiplier for a 15% decrease is 0.85, so the sale price is £320 × 0.85 = £272. Increasing £272 by 15% gives £272 × 1.15 = £312.80 (equivalently 0.85 × 1.15 = 0.9775, a net 2.25% drop). This falls £7.20 short of £320 because 15% of the smaller sale price (£40.80) is less than 15% of the original £320 (£48).",
        markScheme: [
          {
            point: "Use multiplier 0.85 to find the sale price £272 (£320 × 0.85)",
            keywords: ["0.85", "272"],
          },
          {
            point: "Apply +15% to £272 to get £312.80 (or show combined multiplier 0.85 × 1.15 = 0.9775)",
            keywords: ["312.80", "312.8", "0.9775"],
          },
          {
            point: "Explain that 15% of £272 (£40.80) is smaller than 15% of £320 (£48), so it does not return to £320",
            keywords: ["40.80", "smaller", "less than", "different base"],
          },
        ],
        commonError:
          "Assuming a 15% decrease and a 15% increase cancel each other out, or adding 15% to £272 instead of dividing by 0.85 to recover £320.",
      },
      {
        id: "fdp-ratio-fractions-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question:
          "Maya invests £4,000 for 3 years. Bank A pays **4% compound interest** per year. Bank B pays **4.2% simple interest** per year. **Calculate** the final balance in each bank (to the nearest penny) and **state** which bank pays more and by how much.",
        marks: 4,
        hints: [
          "For Bank A, multiply £4,000 by {{1.04^3}}.",
          "For Bank B, find 4.2% of £4,000 for one year, multiply that interest by 3, and add it to £4,000.",
          "Compare both final balances carefully — do not assume compound always beats simple without checking!",
        ],
        modelAnswer:
          "For Bank A (compound): £4,000 × 1.04³ = £4,000 × 1.124864 = £4,499.456, which rounds to £4,499.46. For Bank B (simple): yearly interest is £4,000 × 0.042 = £168, so 3 years of interest is 3 × £168 = £504, giving a final balance of £4,504.00. Comparing both, Bank B pays more by £4,504.00 − £4,499.46 = £4.54.",
        markScheme: [
          {
            point: "Set up Bank A compound calculation £4,000 × 1.04³ (multiplier 1.124864)",
            keywords: ["1.04", "1.124864"],
          },
          {
            point: "Find Bank A balance £4,499.46 (from 4499.456)",
            keywords: ["4,499.46", "4499.46", "4499.456"],
          },
          {
            point: "Calculate Bank B simple interest (£168/yr, £504 total) to get balance £4,504",
            keywords: ["4,504", "4504", "504"],
          },
          {
            point: "Conclude Bank B pays more by £4.54",
            keywords: ["4.54", "bank b pays more", "bank b is better"],
          },
        ],
        commonError:
          "Treating Bank B as compound interest (using 1.042³), or assuming Bank A must win simply because it uses compound interest.",
      },
      {
        id: "fdp-ratio-fractions-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "ratio-problems",
        question:
          "Concrete is mixed using cement, sand and gravel in the ratio `1 : 2 : 4`. A builder has **25 kg of cement**, **60 kg of sand** and **92 kg of gravel**. **Calculate** the maximum total mass of concrete the builder can make, showing clearly which ingredient runs out first.",
        marks: 3,
        hints: [
          "Find the maximum size of **1 part** each ingredient can supply by dividing each available mass by its ratio number.",
          "The smallest value of 1 part identifies the limiting ingredient; multiply that 1-part value by total parts ({{1 + 2 + 4 = 7}}).",
        ],
        modelAnswer:
          "Checking how much 1 part each ingredient can support: cement allows 25 ÷ 1 = 25 kg per part, sand allows 60 ÷ 2 = 30 kg per part, and gravel allows 92 ÷ 4 = 23 kg per part. Since 23 kg is the smallest, gravel runs out first and limits 1 part to 23 kg. Total parts = 1 + 2 + 4 = 7, so the maximum total mass of concrete is 7 × 23 = 161 kg (23 kg cement, 46 kg sand, 92 kg gravel).",
        markScheme: [
          {
            point: "Divide each supply by its ratio share to get 1-part limits: cement 25 kg, sand 30 kg, gravel 23 kg",
            keywords: ["30 kg", "23 kg", "23"],
          },
          {
            point: "Identify gravel as the limiting ingredient (runs out first at 23 kg per part)",
            keywords: ["gravel runs out", "gravel limits", "limiting"],
          },
          {
            point: "Multiply total 7 parts by 23 kg to obtain 161 kg of concrete",
            keywords: ["161"],
          },
        ],
        commonError:
          "Adding all available masses together (25 + 60 + 92 = 177 kg), or picking cement simply because 25 kg is the smallest raw supply without dividing by the ratio parts.",
      },
      {
        id: "fdp-ratio-fractions-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "ratio-problems",
        question:
          "In a school orchestra, `strings : woodwind = 5 : 3` and `woodwind : brass = 4 : 3`. There are **164** musicians altogether. **Calculate** how many more string players than brass players are in the orchestra.",
        marks: 4,
        hints: [
          "Merge the two ratios by scaling the shared section `woodwind` to {{LCM(3, 4) = 12}}.",
          "Sum all three parts of `strings : woodwind : brass` and divide 164 by that total to find 1 part.",
          "Find the difference between strings and brass (either subtract their player counts or multiply {{20 - 9}} by 1 part).",
        ],
        modelAnswer:
          "Match woodwind using LCM(3, 4) = 12: scale 5 : 3 by 4 to get 20 : 12, and scale 4 : 3 by 3 to get 12 : 9. Combined ratio strings : woodwind : brass = 20 : 12 : 9. Total parts = 20 + 12 + 9 = 41, so 1 part = 164 ÷ 41 = 4 musicians. Strings = 20 × 4 = 80 and brass = 9 × 4 = 36, so there are 80 − 36 = 44 more string players than brass players.",
        markScheme: [
          {
            point: "Scale both ratios to woodwind = 12 (LCM of 3 and 4) to form 20 : 12 : 9",
            keywords: ["20 : 12 : 9", "20:12:9", "lcm"],
          },
          {
            point: "Sum the combined ratio parts: 20 + 12 + 9 = 41",
            keywords: ["41"],
          },
          {
            point: "Find 1 part = 164 ÷ 41 = 4 (yielding 80 strings and 36 brass)",
            keywords: ["80", "36", "1 part = 4"],
          },
          {
            point: "Subtract to find 44 more string players than brass players",
            keywords: ["44"],
          },
        ],
        commonError:
          "Adding the two woodwind values (3 + 4 = 7) instead of finding LCM(3, 4) = 12, or stopping at the number of string players (80) instead of finding the difference (44).",
      },
      {
        id: "fdp-ratio-fractions-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "ratio-problems",
        question:
          "Three boxes of tea bags are on sale: Box A has 80 tea bags for £2.40, Box B has 120 tea bags for £3.36, and Box C has 200 tea bags for £5.80. **Show clearly** which box is the best value for money and which is the worst.",
        marks: 3,
        hints: [
          "Convert each box's price into **pence per tea bag** (or cost per 10 tea bags) so all three are compared fairly.",
          "Remember that for cost per tea bag, the **smallest** unit price is the best value and the **largest** is the worst.",
        ],
        modelAnswer:
          "Convert each price to pence per tea bag: Box A costs 240p ÷ 80 = 3.0p per tea bag; Box B costs 336p ÷ 120 = 2.8p per tea bag; Box C costs 580p ÷ 200 = 2.9p per tea bag. Comparing 2.8p < 2.9p < 3.0p, Box B is the best value for money and Box A is the worst value.",
        markScheme: [
          {
            point: "Find unit prices for Box A (3.0p per bag) and Box B (2.8p per bag)",
            keywords: ["2.8p", "0.028", "28p"],
          },
          {
            point: "Find unit price for Box C (2.9p per bag)",
            keywords: ["2.9p", "0.029", "29p"],
          },
          {
            point: "Compare all three unit prices to conclude Box B is best value and Box A is worst value",
            keywords: ["box b is the best", "box b is best", "b is best", "box a is the worst", "box a is worst"],
          },
        ],
        commonError:
          "Assuming the largest box (Box C) is automatically the cheapest per tea bag without calculating its exact unit price.",
      },
      {
        id: "fdp-ratio-fractions-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question:
          "**Simplify fully** {{(5x^2 - 45)/(10x - 30)}} (for {{x != 3}}), showing every factorisation step clearly.",
        marks: 3,
        hints: [
          "Factor out 5 from the numerator first to get {{5(x^2 - 9)}}, then factorise {{x^2 - 9}} as a difference of two squares.",
          "Factor out 10 from the denominator {{10x - 30}}, then cancel both the common bracket and the common numerical factor.",
        ],
        modelAnswer:
          "Factorise the numerator by taking out 5 and using difference of two squares: 5x² − 45 = 5(x² − 9) = 5(x − 3)(x + 3). Factorise the denominator: 10x − 30 = 10(x − 3). Cancelling the common bracket (x − 3) and dividing 5 and 10 by 5 gives the simplified fraction (x + 3)/2.",
        markScheme: [
          {
            point: "Factorise numerator completely: 5(x² − 9) = 5(x − 3)(x + 3)",
            keywords: ["(x - 3)(x + 3)", "(x-3)(x+3)", "(x + 3)(x - 3)", "(x+3)(x-3)"],
          },
          {
            point: "Factorise denominator as 10(x − 3)",
            keywords: ["10(x - 3)", "10(x-3)"],
          },
          {
            point: "Cancel (x − 3) and simplify 5/10 to reach (x + 3)/2",
            keywords: ["(x + 3)/2", "(x+3)/2"],
          },
        ],
        commonError:
          "Factoring out 5 to write 5(x² − 9) and stopping without recognising the difference of two squares, or leaving 5/10 unsimplified.",
      },
      {
        id: "fdp-ratio-fractions-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question:
          "**Work out** {{(x^2 + 3x - 10)/(4x^2) ÷ (x^2 - 4)/(6x)}} and write your answer in its simplest form (for {{x != 0, 2, -2}}).",
        marks: 4,
        hints: [
          "Use Keep–Change–Flip first so you multiply by {{(6x)/(x^2 - 4)}}.",
          "Factorise both quadratics: {{x^2 + 3x - 10}} into two brackets and {{x^2 - 4}} as a difference of two squares.",
          "Cancel the matching bracket {{(x - 2)}}, and cancel {{2x}} from {{6x}} and {{4x^2}}.",
        ],
        modelAnswer:
          "First apply Keep–Change–Flip to multiply by the reciprocal: ((x² + 3x − 10)/(4x²)) × (6x/(x² − 4)). Factorise both quadratics: x² + 3x − 10 = (x + 5)(x − 2) and x² − 4 = (x − 2)(x + 2). Substituting gives ((x + 5)(x − 2) × 6x) / (4x²(x − 2)(x + 2)). Cancelling (x − 2) and dividing 6x and 4x² by 2x leaves 3(x + 5)/(2x(x + 2)).",
        markScheme: [
          {
            point: "Flip the divisor fraction to multiply by 6x/(x² − 4)",
            keywords: ["6x/(x^2 - 4)", "6x/(x² - 4)", "reciprocal", "flip"],
          },
          {
            point: "Factorise x² + 3x − 10 = (x + 5)(x − 2)",
            keywords: ["(x + 5)(x - 2)", "(x+5)(x-2)", "(x - 2)(x + 5)", "(x-2)(x+5)"],
          },
          {
            point: "Factorise x² − 4 = (x − 2)(x + 2)",
            keywords: ["(x - 2)(x + 2)", "(x-2)(x+2)", "(x + 2)(x - 2)", "(x+2)(x-2)"],
          },
          {
            point: "Cancel (x − 2) and 2x cleanly to reach 3(x + 5)/(2x(x + 2))",
            keywords: ["3(x + 5)/(2x(x + 2))", "3(x+5)/(2x(x+2))", "3(x + 5)"],
          },
        ],
        commonError:
          "Cancelling factors between numerators and denominators before flipping the divisor, or mis-factorising x² + 3x − 10 with reversed signs as (x − 5)(x + 2).",
      },
      {
        id: "fdp-ratio-fractions-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "recurring-decimals",
        question:
          "**Prove algebraically** that `0.41̇8̇` (`0.4181818…`) = {{23/55}}, and use this exact fraction to write `1 − 0.41̇8̇` as a recurring decimal in dot notation.",
        marks: 4,
        hints: [
          "Let {{x = 0.4181818...}}, then align the repeating `.1818…` tails using {{10x}} and {{1000x}}.",
          "Subtract to get {{990x = 414}}, and simplify by dividing top and bottom by 18 (or by 9 then by 2).",
          "Compute {{1 - 23/55 = 32/55}} and convert {{32/55}} to a decimal using short division or scaling to denominator 990.",
        ],
        modelAnswer:
          "Let x = 0.4181818…. Then 10x = 4.181818… and 1000x = 418.181818…. Subtracting gives 990x = 418 − 4 = 414, so x = 414/990. Dividing numerator and denominator by 18 simplifies this to 23/55. Therefore 1 − 0.41̇8̇ = 1 − 23/55 = 32/55. Dividing 32 by 55 gives 0.581818…, written in dot notation as 0.58̇1̇.",
        markScheme: [
          {
            point: "Form aligned equations 10x = 4.1818… and 1000x = 418.1818…",
            keywords: ["1000x", "418.18", "4.18"],
          },
          {
            point: "Subtract to obtain 990x = 414",
            keywords: ["990x", "414"],
          },
          {
            point: "Write 414/990 and divide top and bottom by 18 to prove 23/55",
            keywords: ["414/990", "by 18", "dividing numerator and denominator by 18"],
          },
          {
            point: "Compute 1 − 23/55 = 32/55 and convert to 0.58̇1̇ (0.581818…)",
            keywords: ["32/55", "0.5818", "0.58̇1̇"],
          },
        ],
        commonError:
          "Dividing by 999 instead of 990 (ignoring the non-repeating 4), or writing 1 − 0.418 = 0.582 as 0.58̇2̇ without accounting for the repeating digits.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: EXTENDED PROBLEM SOLVING
  // =========================================================================
  {
    id: "fdp-ratio-fractions-p4",
    title: "Written Paper 4 — Extended Problem Solving",
    questions: [
      {
        id: "fdp-ratio-fractions-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "percentage-multipliers",
        question:
          "A tablet is sold for **£308**, which includes **10% VAT** added onto the pre-VAT price. **Calculate** the price before VAT and the exact amount of VAT paid, explaining why finding 10% of £308 gives the wrong VAT amount.",
        marks: 3,
        hints: [
          "Adding 10% VAT means £308 equals 110% of the pre-VAT price (multiplier {{1.10}}).",
          "Divide £308 by {{1.10}} to find the pre-VAT price, then subtract it from £308 to get the VAT.",
        ],
        modelAnswer:
          "Adding 10% VAT multiplies the original price by 1.10, so the pre-VAT price is £308 ÷ 1.10 = £280. The exact VAT paid is £308 − £280 = £28 (check: 10% of £280 is £28). Finding 10% of £308 wrongly gives £30.80 because £308 represents 110% of the original price, whereas VAT is 10% of the unknown 100% pre-VAT base.",
        markScheme: [
          {
            point: "Divide £308 by 1.10 to find the pre-VAT price £280",
            keywords: ["1.10", "1.1", "280"],
          },
          {
            point: "Subtract £308 − £280 to find exact VAT paid = £28",
            keywords: ["£28", "28", "vat is 28"],
          },
          {
            point: "Explain that £308 is 110% of the pre-VAT price, so 10% of £308 (£30.80) uses the wrong base",
            keywords: ["110%", "30.80", "wrong base", "100%"],
          },
        ],
        commonError:
          "Calculating 10% of £308 (£30.80) and subtracting it to get £277.20, instead of dividing by 1.10.",
      },
      {
        id: "fdp-ratio-fractions-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "recurring-decimals",
        question:
          "**Arrange** `0.73`, `0.73̇`, `0.7̇3̇` and {{8/11}} in ascending order (smallest to largest), **showing** every number to at least 5 decimal places to justify your order.",
        marks: 3,
        hints: [
          "Convert {{8/11}} to a recurring decimal by scaling to {{72/99}} or dividing 8 by 11.",
          "Expand each decimal out to 5 decimal places and compare column by column from left to right.",
        ],
        modelAnswer:
          "Convert 8/11 = 72/99 = 0.72727…. Expanding all four numbers to 5 decimal places gives: 8/11 = 0.72727…, 0.73 = 0.73000, 0.73̇ = 0.73333…, and 0.7̇3̇ = 0.73737…. Comparing digit by digit, 8/11 is smallest and 0.7̇3̇ is largest, giving the ascending order 8/11 < 0.73 < 0.73̇ < 0.7̇3̇.",
        markScheme: [
          {
            point: "Convert 8/11 accurately to 0.72727… (via 72/99 or short division)",
            keywords: ["0.72727", "72/99", "0.7272"],
          },
          {
            point: "Write 0.73 = 0.73000, 0.73̇ = 0.73333… and 0.7̇3̇ = 0.73737… cleanly",
            keywords: ["0.73333", "0.73737"],
          },
          {
            point: "State the exact ascending order: 8/11 < 0.73 < 0.73̇ < 0.7̇3̇",
            keywords: ["8/11 <", "8/11 is smallest", "smallest is 8/11", "0.72727 < 0.73000"],
          },
        ],
        commonError:
          "Mixing up 0.73̇ (0.73333…) with 0.7̇3̇ (0.73737…), or assuming 8/11 is larger than 0.73 without converting 8/11 = 72/99.",
      },
      {
        id: "fdp-ratio-fractions-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "percentage-multipliers",
        question:
          "A shopkeeper applies a **15% discount** and adds **20% tax** to a £250 jacket. Leo claims it is cheaper for the customer if the 15% discount is taken **after** the 20% tax is added, rather than before. **Test** both orders with decimal multipliers and **explain algebraically** why Leo is wrong.",
        marks: 4,
        hints: [
          "Calculate `£250 × 0.85 × 1.20` (discount first) and `£250 × 1.20 × 0.85` (tax first).",
          "Write the result for any general starting price {{P}} using the commutative law of multiplication.",
        ],
        modelAnswer:
          "Discount first, then tax: £250 × 0.85 = £212.50, then £212.50 × 1.20 = £255. Tax first, then discount: £250 × 1.20 = £300, then £300 × 0.85 = £255. Both orders give the exact same combined multiplier 0.85 × 1.20 = 1.02 (a net 2% increase). Algebraically, for any price P, P × 0.85 × 1.20 = P × 1.20 × 0.85 = 1.02P because multiplication is commutative, so the order makes no difference and Leo is wrong.",
        markScheme: [
          {
            point: "Calculate discount then tax: £250 × 0.85 = £212.50 → × 1.20 = £255",
            keywords: ["212.50", "212.5", "255"],
          },
          {
            point: "Calculate tax then discount: £250 × 1.20 = £300 → × 0.85 = £255 (same price)",
            keywords: ["300", "same"],
          },
          {
            point: "Write both orders for any price P: P × 0.85 × 1.20 and P × 1.20 × 0.85 (each is 1.02P)",
            keywords: ["1.02","p × 0.85","p x 0.85","p × 1.2","p x 1.2","0.85p","1.2p"],
          },
          {
            point: "Explain that these are equal, because numbers can be multiplied in any order (multiplication is commutative) or because both come to 1.02P, so Leo is wrong",
            keywords: ["commutat","any order","either order","order makes no difference","order does not matter"],
          },
        ],
        commonError:
          "Thinking that taking 15% off the bigger taxed price (£300) must yield a smaller final answer, forgetting that the larger base also scales up the remaining 85% equally.",
      },
      {
        id: "fdp-ratio-fractions-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "ratio-problems",
        question:
          "A rectangular garden has an area of **240 m²**. Its length and width are in the ratio `5 : 3`. **Calculate** the **perimeter** of the garden, showing full algebraic working.",
        marks: 3,
        hints: [
          "Let the length be {{5k}} and the width be {{3k}}, then multiply them to form an equation for the area.",
          "Solve for {{k^2}}, take the positive square root to get {{k}}, find the actual length and width, and compute {{2(length + width)}}.",
        ],
        modelAnswer:
          "Let length = 5k and width = 3k. Then Area = 5k × 3k = 15k² = 240, so k² = 240 ÷ 15 = 16 and k = 4 (since length is positive). Thus length = 5 × 4 = 20 m and width = 3 × 4 = 12 m (check: 20 × 12 = 240 m²). The perimeter is 2 × (20 + 12) = 64 m.",
        markScheme: [
          {
            point: "Set length = 5k and width = 3k to form 15k² = 240 and find k² = 16",
            keywords: ["15k", "k^2 = 16", "k² = 16", "16"],
          },
          {
            point: "Take the positive square root k = 4 to find length = 20 m and width = 12 m",
            keywords: ["20 m", "12 m", "20 and 12"],
          },
          {
            point: "Calculate the perimeter 2 × (20 + 12) = 64 m",
            keywords: ["64"],
          },
        ],
        commonError:
          "Sharing the area 240 directly in the ratio 5 : 3 (getting 150 and 90), forgetting that area scales by the square of the scale factor (k²), not linearly by k.",
      },
      {
        id: "fdp-ratio-fractions-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question:
          "A student simplifies {{(x^2 - 9)/(x^2 + 3x)}} by crossing out {{x^2}} to write {{(-9)/(3x) = -3/x}}. **Explain** what is wrong with the student's method, **substitute** {{x = 1}} to disprove their answer, and **show** the correct simplification.",
        marks: 3,
        hints: [
          "Explain why cancelling terms across `+` and `−` is illegal compared to cancelling common factors.",
          "Evaluate both {{(x^2 - 9)/(x^2 + 3x)}} and {{-3/x}} when {{x = 1}}, then factorise numerator and denominator properly.",
        ],
        modelAnswer:
          "You can only cancel common factors multiplied across the entire numerator and denominator, never individual terms separated by + or − signs, so crossing out x² is invalid. Substituting x = 1 into the original fraction gives (1 − 9)/(1 + 3) = −8/4 = −2, whereas the student's −3/x gives −3/1 = −3, which does not match. Factorising properly gives ((x − 3)(x + 3))/(x(x + 3)); cancelling the shared bracket (x + 3) simplifies to (x − 3)/x.",
        markScheme: [
          {
            point: "Explain that only common factors can be cancelled, not individual terms across + or − signs",
            keywords: ["common factor", "individual term", "cannot cancel"],
          },
          {
            point: "Substitute x = 1: original gives −8/4 = −2 whereas −3/x gives −3 (different values)",
            keywords: ["-8/4", "-2", "-3/1"],
          },
          {
            point: "Factorise as (x − 3)(x + 3) / [x(x + 3)] and cancel (x + 3) to reach (x − 3)/x",
            keywords: ["(x - 3)/x", "(x-3)/x"],
          },
        ],
        commonError:
          "Cancelling matching highest powers like x² from numerator and denominator without factorising sums and differences into products first.",
      },
      {
        id: "fdp-ratio-fractions-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        question:
          "**Work out** {{(3x^2 - 12)/(x^2 - x - 6) * (x - 3)/(6x + 12)}} and give your answer in its simplest form (for {{x != -2, 3}}), showing every factorisation clearly.",
        marks: 4,
        hints: [
          "Factorise {{3x^2 - 12}} in two steps: first take out 3, then use difference of two squares.",
          "Factorise {{x^2 - x - 6}} and {{6x + 12}} completely.",
          "Watch carefully how many factors of {{(x + 2)}} appear on top versus on the bottom — cancel only one-for-one!",
        ],
        modelAnswer:
          "Factorise every polynomial completely: 3x² − 12 = 3(x² − 4) = 3(x − 2)(x + 2); x² − x − 6 = (x − 3)(x + 2); and 6x + 12 = 6(x + 2). Rewriting the product gives [3(x − 2)(x + 2)(x − 3)] / [(x − 3)(x + 2) × 6(x + 2)]. Cancel (x − 3), cancel ONE factor of (x + 2) from top and bottom, and simplify 3/6 to 1/2, leaving (x − 2)/(2(x + 2)).",
        markScheme: [
          {
            point: "Factorise 3x² − 12 = 3(x − 2)(x + 2)",
            keywords: ["3(x - 2)(x + 2)", "3(x-2)(x+2)", "3(x + 2)(x - 2)", "3(x+2)(x-2)"],
          },
          {
            point: "Factorise x² − x − 6 = (x − 3)(x + 2) and 6x + 12 = 6(x + 2)",
            keywords: ["(x - 3)(x + 2)", "(x-3)(x+2)", "6(x + 2)", "6(x+2)"],
          },
          {
            point: "Cancel (x − 3), one factor of (x + 2), and simplify 3/6 to 1/2",
            keywords: ["3/6", "1/2", "one factor"],
          },
          {
            point: "Write the final simplified fraction (x − 2)/(2(x + 2)) (or (x − 2)/(2x + 4))",
            keywords: ["(x - 2)/(2(x + 2))", "(x-2)/(2(x+2))", "(x - 2)/(2x + 4)", "(x-2)/(2x+4)"],
          },
        ],
        commonError:
          "Cancelling the single (x + 2) in the numerator against BOTH (x + 2) brackets in the denominator, wrongly ending up with (x − 2)/2.",
      },
      {
        id: "fdp-ratio-fractions-p4-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "recurring-decimals",
        question:
          "**Prove algebraically** that `0.1̇8̇ + 0.23̇` = {{137/330}}, showing every conversion and simplification step.",
        marks: 4,
        hints: [
          "Convert `0.1̇8̇` (`0.181818…`) first using {{100x - x = 99x}} and simplify to denominator 11.",
          "Convert `0.23̇` (`0.23333…`) separately using {{100y - 10y = 90y}} and simplify to denominator 30.",
          "Combine {{2/11 + 7/30}} over their lowest common denominator 330.",
        ],
        modelAnswer:
          "First let x = 0.181818…, so 100x = 18.181818…. Subtracting gives 99x = 18, so x = 18/99 = 2/11. Next let y = 0.23333…, so 10y = 2.3333… and 100y = 23.3333…. Subtracting gives 90y = 21, so y = 21/90 = 7/30. Using the common denominator LCM(11, 30) = 330: 2/11 + 7/30 = 60/330 + 77/330 = 137/330.",
        markScheme: [
          {
            point: "Convert 0.1̇8̇ algebraically via 99x = 18 to get 18/99 = 2/11",
            keywords: ["99x", "18/99", "2/11"],
          },
          {
            point: "Convert 0.23̇ algebraically via 100y − 10y = 90y = 21 to get 21/90 = 7/30",
            keywords: ["90y", "21/90", "7/30"],
          },
          {
            point: "Rewrite both fractions over common denominator 330: 60/330 and 77/330",
            keywords: ["60/330", "77/330"],
          },
          {
            point: "Add numerators 60 + 77 = 137 to complete the proof of 137/330",
            keywords: ["60/330 + 77/330", "60 + 77"],
          },
        ],
        commonError:
          "Converting 0.23̇ as 23/99 instead of (23 − 2)/90 = 21/90, or adding numerators and denominators directly (2/11 + 7/30 = 9/41).",
      },
      {
        id: "fdp-ratio-fractions-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "percentage-multipliers",
        question:
          "A rare comic book rises in value by **12%** in Year 1 and falls by **15%** in Year 2. At the end of Year 2 it is worth **£1,428**. **Calculate** its original purchase price and the single overall percentage change across the two years.",
        marks: 4,
        hints: [
          "Multiply the Year 1 multiplier ({{1.12}}) and Year 2 multiplier ({{0.85}}) to get a single 2-year multiplier.",
          "Divide £1,428 by the combined multiplier to recover the original purchase price.",
          "Compare the combined multiplier to 1.00 to state the exact overall percentage increase or decrease.",
        ],
        modelAnswer:
          "The combined two-year multiplier is 1.12 × 0.85 = 0.952. To work backwards, divide the final value by this multiplier: original price = £1,428 ÷ 0.952 = £1,500 (check: £1,500 × 1.12 = £1,680, then £1,680 × 0.85 = £1,428). Since 0.952 = 95.2%, the comic book experienced an overall 4.8% decrease across the two years.",
        markScheme: [
          {
            point: "Compute combined multiplier 1.12 × 0.85 = 0.952",
            keywords: ["0.952", "1.12", "0.85"],
          },
          {
            point: "Divide £1,428 by 0.952 to reverse the two percentage changes",
            keywords: ["1,428 ÷ 0.952", "1428 / 0.952", "1428 ÷ 0.952", "divide"],
          },
          {
            point: "Obtain the exact original purchase price £1,500",
            keywords: ["1,500", "1500"],
          },
          {
            point: "Interpret 0.952 as an overall 4.8% decrease",
            keywords: ["4.8%", "4.8 percent"],
          },
        ],
        commonError:
          "Subtracting 12% − 15% = −3% and dividing £1,428 by 0.97 (which gives £1,472.16 instead of £1,500).",
      },
      {
        id: "fdp-ratio-fractions-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "ratio-problems",
        question:
          "At the start of a tournament, the ratio of Team A's points to Team B's points is `4 : 7`. Team A then wins **24 points** and Team B loses **12 points**, changing the ratio to `8 : 5`. **Calculate** how many points each team had at the start.",
        marks: 4,
        hints: [
          "Notice the total number of points is NOT constant here (+24 and −12 changes the total by +12), so use algebra!",
          "Let starting points be {{4k}} and {{7k}}, then form the equation {{(4k + 24)/(7k - 12) = 8/5}}.",
          "Cross-multiply to solve for {{k}}, then substitute back to find {{4k}} and {{7k}}.",
        ],
        modelAnswer:
          "Let Team A start with 4k points and Team B start with 7k points. After the changes, Team A has 4k + 24 and Team B has 7k − 12, giving (4k + 24)/(7k − 12) = 8/5. Cross-multiplying gives 5(4k + 24) = 8(7k − 12), which expands to 20k + 120 = 56k − 96. Rearranging gives 36k = 216, so k = 6. Therefore at the start Team A had 4 × 6 = 24 points and Team B had 7 × 6 = 42 points (check: 48 : 30 = 8 : 5).",
        markScheme: [
          {
            point: "Represent starting scores as 4k and 7k and form (4k + 24)/(7k − 12) = 8/5",
            keywords: ["4k + 24", "7k - 12", "4x + 24", "7x - 12"],
          },
          {
            point: "Cross-multiply and expand to 20k + 120 = 56k − 96",
            keywords: ["120", "96", "56k"],
          },
          {
            point: "Collect terms to 36k = 216 and solve k = 6",
            keywords: ["216", "36k", "k = 6", "x = 6"],
          },
          {
            point: "Substitute k = 6 to give Team A = 24 points and Team B = 42 points",
            keywords: ["42", "team a had 4 × 6 = 24", "24 and 42"],
          },
        ],
        commonError:
          "Assuming the total number of points stayed unchanged (trying to equate 4 + 7 = 11 parts with 8 + 5 = 13 parts), when total points actually increased by 12.",
      },
      {
        id: "fdp-ratio-fractions-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        question:
          "A triangle has area {{(2x^2 - 32)/(3x + 6)}} and base {{(x - 4)/(x + 2)}} (for {{x > 4}}). Using {{Area = 1/2 * \"base\" * \"height\"}}, **find** an expression for the **height** in its simplest form, and **verify** your answer by substituting {{x = 5}}.",
        marks: 5,
        hints: [
          "Rearrange the triangle area formula first: {{height = (2 * Area) ÷ base}} — do not forget the factor of 2!",
          "Factorise {{2x^2 - 32 = 2(x - 4)(x + 4)}} and {{3x + 6 = 3(x + 2)}} completely.",
          "Apply Keep–Change–Flip to multiply by {{(x + 2)/(x - 4)}}, cancel common brackets, then check all three values at {{x = 5}}.",
        ],
        modelAnswer:
          "Rearranging Area = 1/2 × base × height gives height = 2 × Area ÷ base. Factorise numerator and denominator of the area: 2x² − 32 = 2(x² − 16) = 2(x − 4)(x + 4) and 3x + 6 = 3(x + 2). Multiplying by 2 and applying Keep–Change–Flip gives height = [4(x − 4)(x + 4)/(3(x + 2))] × [(x + 2)/(x − 4)]. Cancelling both (x − 4) and (x + 2) leaves height = 4(x + 4)/3. Checking at x = 5: Area = (50 − 32)/21 = 18/21 = 6/7, base = 1/7, and height = 4(9)/3 = 12; indeed 1/2 × 1/7 × 12 = 6/7, confirming the formula.",
        markScheme: [
          {
            point: "Rearrange formula correctly to height = 2 × Area ÷ base",
            keywords: ["2 × area", "2 * area", "double", "multiply by 2"],
          },
          {
            point: "Factorise 2x² − 32 = 2(x − 4)(x + 4) and 3x + 6 = 3(x + 2)",
            keywords: ["(x - 4)(x + 4)", "(x-4)(x+4)", "3(x + 2)", "3(x+2)"],
          },
          {
            point: "Apply Keep–Change–Flip to multiply by (x + 2)/(x − 4)",
            keywords: ["(x + 2)/(x - 4)", "(x+2)/(x-4)", "flip", "reciprocal"],
          },
          {
            point: "Cancel (x − 4) and (x + 2) to obtain height = 4(x + 4)/3 (or (4x + 16)/3)",
            keywords: ["4(x + 4)/3", "4(x+4)/3", "(4x + 16)/3"],
          },
          {
            point: "Verify at x = 5: Area = 6/7, base = 1/7, height = 12, confirming 1/2 × 1/7 × 12 = 6/7",
            keywords: ["6/7", "12"],
          },
        ],
        commonError:
          "Forgetting to multiply the area by 2 when rearranging Area = 1/2 × base × height (obtaining 2(x + 4)/3 instead of 4(x + 4)/3), or failing to factorise 2x² − 32 using difference of two squares.",
      },
    ],
  },
];
