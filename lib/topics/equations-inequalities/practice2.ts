import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: STRUCTURED EQUATIONS, ERROR ANALYSIS & GRAPH LINKS
  // ===========================================================================
  {
    id: "equations-inequalities-p3",
    title: "Written Paper 3 — Structured Equations, Error Analysis & Graph Links",
    questions: [
      {
        id: "equations-inequalities-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "linear-equations-brackets-fractions",
        question:
          "Solve {{4(2x - 3) - (x - 5) = 21}}, showing each step clearly, and verify your answer by substituting back into the original equation.",
        marks: 3,
        hints: [
          "Expand BOTH brackets carefully — treat {{-(x - 5)}} as {{-1(x - 5) = -x + 5}}.",
          "Collect like terms on the left to obtain {{7x - 7 = 21}}, then solve for {{x}}.",
          "Substitute your value of {{x}} into the original left-hand side to confirm it equals {{21}}.",
        ],
        modelAnswer:
          "Expanding both brackets gives {{8x - 12 - x + 5 = 21}}. Collecting like terms gives {{7x - 7 = 21}}, so adding {{7}} yields {{7x = 28}} and dividing by {{7}} gives {{x = 4}}. Check by substituting into the original left-hand side: {{4(2(4) - 3) - (4 - 5) = 4(5) - (-1) = 20 + 1 = 21}}, which matches the right-hand side.",
        markScheme: [
          {
            point:
              "Expands both brackets accurately, including {{-1(-5) = +5}}, giving {{8x - 12 - x + 5 = 21}}",
            keywords: ["8x - 12", "-x + 5", "- x + 5", "7x - 7"],
          },
          {
            point: "Simplifies to {{7x = 28}} and finds {{x = 4}}",
            keywords: ["7x = 28", "7x=28", "x = 4", "x=4"],
          },
          {
            point:
              "Substitutes {{x = 4}} back into the left-hand side to confirm {{4(5) - (-1) = 20 + 1 = 21}}",
            keywords: ["4(5)", "20 + 1", "20+1", "check"],
          },
        ],
        commonError:
          "Expanding {{-(x - 5)}} as {{-x - 5}} instead of {{-x + 5}}, which gives {{7x - 17 = 21}} and a wrong fractional answer.",
      },
      {
        id: "equations-inequalities-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question:
          "Solve the fractional equation {{(3x + 1)/4 - (x - 2)/3 = 3}}, showing every step clearly.",
        marks: 4,
        hints: [
          "Find the Lowest Common Multiple (LCM) of {{4}} and {{3}} ({{12}}), and multiply EVERY term on both sides by {{12}}.",
          "Protect both numerators with brackets: {{3(3x + 1) - 4(x - 2) = 36}}.",
          "Watch the double negative when expanding {{-4(x - 2) = -4x + 8}}.",
        ],
        modelAnswer:
          "The LCM of {{4}} and {{3}} is {{12}}. Multiplying every term on both sides by {{12}} gives {{3(3x + 1) - 4(x - 2) = 36}}. Expanding cleanly gives {{9x + 3 - 4x + 8 = 36}}. Simplifying gives {{5x + 11 = 36}}, so subtracting {{11}} yields {{5x = 25}} and dividing by {{5}} gives {{x = 5}}. Check: {{(15 + 1)/4 - (5 - 2)/3 = 16/4 - 3/3 = 4 - 1 = 3}}.",
        markScheme: [
          {
            point:
              "Multiplies every term on both sides by LCM {{12}} to get {{3(3x + 1) - 4(x - 2) = 36}}",
            keywords: ["12", "3(3x + 1)", "36"],
          },
          {
            point:
              "Expands both brackets accurately, including {{(-4)(-2) = +8}}, giving {{9x + 3 - 4x + 8 = 36}}",
            keywords: ["9x + 3", "- 4x + 8", "-4x + 8", "9x+3"],
          },
          {
            point: "Collects like terms to obtain {{5x + 11 = 36}} and {{5x = 25}}",
            keywords: ["5x + 11", "5x+11", "5x = 25", "5x=25"],
          },
          {
            point: "States the correct final answer {{x = 5}}",
            keywords: ["x = 5", "x=5"],
          },
        ],
        commonError:
          "Forgetting to multiply the right-hand constant {{3}} by {{12}}, or expanding {{-4(x - 2)}} as {{-4x - 8}} instead of {{-4x + 8}}.",
      },
      {
        id: "equations-inequalities-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "simple-quadratics",
        question:
          "Maya solves {{3(x - 4)^2 = 75}} and writes: 'Divide by {{3}} to get {{(x - 4)^2 = 25}}, take the square root to get {{x - 4 = 5}}, so the only answer is {{x = 9}}.' Explain what Maya missed and find BOTH solutions.",
        marks: 3,
        hints: [
          "What TWO real numbers square to give {{25}}?",
          "Write {{x - 4 = +-5}} and solve BOTH resulting linear equations.",
        ],
        modelAnswer:
          "Maya forgot the negative square root when taking the square root of {{25}}: because both {{5^2 = 25}} and {{(-5)^2 = 25}}, we must write {{x - 4 = +-5}}. Solving {{x - 4 = 5}} gives {{x = 9}}, and solving {{x - 4 = -5}} gives {{x = -1}}. Check {{-1}}: {{3(-1 - 4)^2 = 3(-5)^2 = 75}}.",
        markScheme: [
          {
            point:
              "Explains that Maya omitted the negative square root ({{-5}} / {{+-5}}) of {{25}}",
            keywords: ["negative", "plus or minus", "+-5", "-5"],
          },
          {
            point: "Sets up the second linear equation {{x - 4 = -5}}",
            keywords: ["x - 4 = -5", "x-4=-5", "(-5)^2"],
          },
          {
            point: "Finds BOTH solutions {{x = 9}} and {{x = -1}}",
            keywords: ["x = -1", "x=-1", "-1"],
          },
        ],
        commonError:
          "Writing {{x = -9}} as the second solution by assuming roots are opposites, instead of applying {{+-5}} before adding {{4}}.",
      },
      {
        id: "equations-inequalities-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question:
          "Rearrange and solve {{x^2 + 12 = 7x}} to find ALL solutions. Show how you factorise and check BOTH solutions in the original equation.",
        marks: 4,
        hints: [
          "The Zero-Product Property requires {{0}} on one side: subtract {{7x}} from both sides first.",
          "Factorise {{x^2 - 7x + 12 = 0}} by finding two integers that multiply to {{+12}} and add to {{-7}}.",
          "Substitute each solution back into both {{x^2 + 12}} and {{7x}}.",
        ],
        modelAnswer:
          "Subtracting {{7x}} from both sides gives {{x^2 - 7x + 12 = 0}}. Two numbers multiplying to {{+12}} and adding to {{-7}} are {{-3}} and {{-4}}, so factorising gives {{(x - 3)(x - 4) = 0}}. By the zero-product property, {{x - 3 = 0 => x = 3}} or {{x - 4 = 0 => x = 4}}. Check {{x = 3}}: {{3^2 + 12 = 21}} and {{7(3) = 21}}. Check {{x = 4}}: {{4^2 + 12 = 28}} and {{7(4) = 28}}.",
        markScheme: [
          {
            point: "Rearranges to equal zero: {{x^2 - 7x + 12 = 0}}",
            keywords: ["x^2 - 7x + 12", "x^2-7x+12"],
          },
          {
            point: "Factorises cleanly into {{(x - 3)(x - 4) = 0}}",
            keywords: ["(x - 3)(x - 4)", "(x-3)(x-4)", "(x - 4)(x - 3)", "(x-4)(x-3)"],
          },
          {
            point: "States BOTH solutions {{x = 3}} and {{x = 4}}",
            keywords: ["x = 3", "x = 4", "x=3", "x=4"],
          },
          {
            point:
              "Checks both solutions in the original equation ({{21 = 21}} and {{28 = 28}})",
            keywords: ["21", "28"],
          },
        ],
        commonError:
          "Reading the signs straight out of {{(x - 3)(x - 4) = 0}} to write {{x = -3}} and {{x = -4}}, or attempting to factorise before setting the right-hand side to {{0}}.",
      },
      {
        id: "equations-inequalities-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question:
          "Solve the simultaneous equations {{5x + 3y = 26}} and {{2x - y = 6}} using the **elimination** method. Show clearly how you scale an equation, eliminate one unknown, find BOTH unknowns, and check your answer in the other original equation.",
        marks: 4,
        hints: [
          "Multiply the second equation by {{3}} (ALL three terms!) so the {{y}}-coefficients match at {{+3y}} and {{-3y}}.",
          "Different signs ({{+3y}} and {{-3y}}) → ADD the two equations to eliminate {{y}}.",
          "Substitute your value of {{x}} into one original equation to find {{y}}, then verify in the OTHER original equation.",
        ],
        modelAnswer:
          "Label (1) {{5x + 3y = 26}} and (2) {{2x - y = 6}}. Multiply equation (2) by {{3}} to obtain {{6x - 3y = 18}}. Because {{+3y}} and {{-3y}} have different signs, add this to equation (1) to eliminate {{y}}: {{11x = 44}}, so {{x = 4}}. Substituting {{x = 4}} into (2) gives {{2(4) - y = 6 => 8 - y = 6 => y = 2}}. Check in equation (1): {{5(4) + 3(2) = 20 + 6 = 26}}.",
        markScheme: [
          {
            point:
              "Scales equation (2) by {{3}} to {{6x - 3y = 18}} (or scales both equations to match {{10x}})",
            keywords: ["6x - 3y = 18", "6x-3y=18", "10x + 6y = 52", "18"],
          },
          {
            point:
              "Adds the equations (DSA) to eliminate {{y}} and obtains {{11x = 44 => x = 4}}",
            keywords: ["11x = 44", "11x=44", "x = 4", "x=4"],
          },
          {
            point: "Substitutes back cleanly to find {{y = 2}}",
            keywords: ["y = 2", "y=2"],
          },
          {
            point:
              "Checks {{(4, 2)}} in the unused original equation ({{20 + 6 = 26}})",
            keywords: ["20 + 6", "20+6", "5(4) + 3(2)"],
          },
        ],
        commonError:
          "Forgetting to multiply the right-hand side constant {{6}} by {{3}} when scaling {{2x - y = 6}}, or subtracting instead of adding when eliminating {{+3y}} and {{-3y}}.",
      },
      {
        id: "equations-inequalities-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question:
          "Solve the simultaneous equations {{y = 5x - 11}} and {{3x + 2y = 17}} using the **substitution** method. Show every step clearly.",
        marks: 4,
        hints: [
          "Replace {{y}} in {{3x + 2y = 17}} with {{(5x - 11)}} wrapped in brackets.",
          "Expand {{2(5x - 11) = 10x - 22}} and solve the resulting linear equation for {{x}}.",
          "Substitute your {{x}}-value back into {{y = 5x - 11}} so you give BOTH unknowns.",
        ],
        modelAnswer:
          "Substituting {{y = 5x - 11}} in brackets into {{3x + 2y = 17}} gives {{3x + 2(5x - 11) = 17}}. Expanding gives {{3x + 10x - 22 = 17}}, which simplifies to {{13x - 22 = 17}}. Adding {{22}} gives {{13x = 39}}, so {{x = 3}}. Substituting {{x = 3}} back into {{y = 5x - 11}} yields {{y = 5(3) - 11 = 15 - 11}}, so {{y = 4}}. Check in the second equation: {{3(3) + 2(4) = 9 + 8 = 17}}.",
        markScheme: [
          {
            point:
              "Substitutes {{(5x - 11)}} accurately in brackets: {{3x + 2(5x - 11) = 17}}",
            keywords: ["3x + 2(5x - 11)", "2(5x - 11)", "2(5x-11)"],
          },
          {
            point:
              "Expands and simplifies to {{13x - 22 = 17}} and {{13x = 39}}",
            keywords: ["10x - 22", "13x = 39", "13x=39", "39"],
          },
          {
            point: "Solves for {{x = 3}}",
            keywords: ["x = 3", "x=3"],
          },
          {
            point: "Substitutes back to find {{y = 4}}",
            keywords: ["y = 4", "y=4"],
          },
        ],
        commonError:
          "Forgetting to multiply {{-11}} by {{2}} when expanding {{2(5x - 11)}}, or stopping after finding {{x = 3}} without calculating {{y}}.",
      },
      {
        id: "equations-inequalities-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "Explain geometrically what the **solution** of a pair of linear simultaneous equations represents on a coordinate grid, and find the exact intersection point of the lines {{y = 4x - 5}} and {{y = 13 - 2x}}.",
        marks: 3,
        hints: [
          "Think about what each linear equation draws on a coordinate grid and where BOTH equations are true at once.",
          "Equate the two {{y}}-expressions ({{4x - 5 = 13 - 2x}}) to find {{x}}, then substitute back to get {{y}}.",
        ],
        modelAnswer:
          "Geometrically, each linear equation defines a straight line, and their simultaneous solution is the coordinate pair {{(x, y)}} of the point where the two lines cross (intersect), because that point lies on both lines. Setting {{4x - 5 = 13 - 2x}} gives {{6x = 18}}, so {{x = 3}}. Substituting into {{y = 4(3) - 5}} gives {{y = 7}} (check: {{13 - 2(3) = 7}}), so the intersection point is {{(3, 7)}}.",
        markScheme: [
          {
            point:
              "Explains that the solution represents the point where the two straight lines cross/meet (satisfying both equations)",
            keywords: ["cross", "meet", "both lines", "lies on both"],
          },
          {
            point: "Equates {{4x - 5 = 13 - 2x}} and solves {{6x = 18 => x = 3}}",
            keywords: ["6x = 18", "6x=18", "x = 3", "x=3"],
          },
          {
            point: "Finds {{y = 7}} and gives the coordinate pair {{(3, 7)}}",
            keywords: ["(3, 7)", "(3,7)", "y = 7"],
          },
        ],
        commonError:
          "Reversing the coordinates to write {{(7, 3)}} instead of {{(3, 7)}}, or only solving algebraically without explaining the geometric meaning.",
      },
      {
        id: "equations-inequalities-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "The graph of {{y = x^2 - 4x - 5}} is drawn on a grid. (a) Find the exact {{x}}-intercepts of the graph. (b) State which horizontal straight line you would draw on the same grid to solve {{x^2 - 4x - 5 = 7}}, and find both solutions algebraically.",
        marks: 4,
        hints: [
          "For part (a), set {{y = 0}} and factorise {{x^2 - 4x - 5 = 0}}.",
          "For part (b), compare {{y = x^2 - 4x - 5}} with {{x^2 - 4x - 5 = 7}} to read off the horizontal line {{y = k}}.",
          "To solve {{x^2 - 4x - 5 = 7}} algebraically, subtract {{7}} FIRST so the right-hand side is {{0}}!",
        ],
        modelAnswer:
          "(a) On the {{x}}-axis, {{y = 0}}, so {{x^2 - 4x - 5 = 0}}, which factorises to {{(x - 5)(x + 1) = 0}}. Thus the {{x}}-intercepts are {{x = 5}} and {{x = -1}}, i.e. {{(5, 0)}} and {{(-1, 0)}}. (b) Draw the horizontal straight line {{y = 7}}. Algebraically, {{x^2 - 4x - 5 = 7}} rearranges to {{x^2 - 4x - 12 = 0}}, which factorises to {{(x - 6)(x + 2) = 0}}, giving solutions {{x = 6}} and {{x = -2}}.",
        markScheme: [
          {
            point:
              "Factorises {{(x - 5)(x + 1) = 0}} and finds {{x}}-intercepts {{x = 5}} and {{x = -1}} (or {{(5, 0)}} and {{(-1, 0)}})",
            keywords: ["(x - 5)(x + 1)", "(x-5)(x+1)", "-1"],
          },
          {
            point: "States the horizontal line {{y = 7}}",
            keywords: ["y = 7", "y=7"],
          },
          {
            point:
              "Rearranges to {{x^2 - 4x - 12 = 0}} and factorises into {{(x - 6)(x + 2) = 0}}",
            keywords: ["x^2 - 4x - 12", "(x - 6)(x + 2)", "(x-6)(x+2)"],
          },
          {
            point: "Finds both solutions {{x = 6}} and {{x = -2}}",
            keywords: ["x = 6", "x = -2", "x=6", "x=-2"],
          },
        ],
        commonError:
          "Drawing the vertical line {{x = 7}} instead of the horizontal line {{y = 7}}, or forgetting to subtract {{7}} to make the right-hand side {{0}} before factorising.",
      },
      {
        id: "equations-inequalities-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "inequalities",
        question:
          "Solve the inequality {{17 - 3x <= 2x + 42}}, keeping the inequality symbol on every line of working, and describe precisely how to draw the solution on a number line.",
        marks: 3,
        hints: [
          "Collect {{x}} on the right by adding {{3x}} (keeping the coefficient positive), OR collect on the left and flip the symbol when dividing by {{-5}}.",
          "For the number line, state BOTH the circle type (open vs closed/filled) AND the direction of the arrow.",
        ],
        modelAnswer:
          "Adding {{3x}} to both sides gives {{17 <= 5x + 42}}. Subtracting {{42}} gives {{-25 <= 5x}}, and dividing by positive {{5}} gives {{-5 <= x}}, which reads {{x >= -5}} (equivalently, {{-5x <= 25}} divides by {{-5}} and flips to {{x >= -5}}). On a number line, draw a solid (filled) circle at {{-5}} with an arrow extending to the right.",
        markScheme: [
          {
            point:
              "Collects terms cleanly while keeping the inequality symbol to reach {{-25 <= 5x}} or {{-5x <= 25}}",
            keywords: ["-25 <= 5x", "-5x <= 25", "5x", "25"],
          },
          {
            point: "Reaches the correct final inequality {{x >= -5}} (or {{-5 <= x}})",
            keywords: ["x >= -5", "x>=-5", "-5 <= x"],
          },
          {
            point:
              "Describes a solid/filled/closed circle at {{-5}} with an arrow pointing to the right",
            keywords: ["solid", "filled", "closed", "right"],
          },
        ],
        commonError:
          "Dividing {{-5x <= 25}} by {{-5}} without reversing {{<=}} to {{>=}} (giving {{x <= -5}}), or drawing an open circle instead of a solid circle for {{>=}}.",
      },
      {
        id: "equations-inequalities-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "inequalities",
        question:
          "Solve the double inequality {{-8 < 4 - 3n <= 13}}, clearly showing how you handle the negative multiplier, and list ALL integer values of {{n}} that satisfy it.",
        marks: 4,
        hints: [
          "Subtract {{4}} from ALL THREE sections simultaneously: {{-12 < -3n <= 9}}.",
          "Divide ALL THREE sections by {{-3}} and FLIP BOTH inequality symbols!",
          "Rewrite the solution in ascending order from smallest to largest, checking carefully which endpoint is inclusive and which is strict.",
        ],
        modelAnswer:
          "Subtracting {{4}} from all three parts gives {{-12 < -3n <= 9}}. Dividing all three parts by {{-3}} reverses BOTH inequality signs to give {{4 > n >= -3}}. Rewriting in ascending order gives {{-3 <= n < 4}}. Because {{-3}} is included ({{<=}}) while {{4}} is excluded ({{<}}), the complete list of integer solutions is {{-3, -2, -1, 0, 1, 2, 3}}.",
        markScheme: [
          {
            point: "Subtracts {{4}} from all three parts to reach {{-12 < -3n <= 9}}",
            keywords: ["-12 < -3n <= 9", "-12", "9"],
          },
          {
            point:
              "Divides all three parts by {{-3}} and explicitly reverses BOTH inequality signs to {{4 > n >= -3}}",
            keywords: ["revers", "flip", "4 > n >= -3"],
          },
          {
            point: "Gives the solution as {{-3 <= n < 4}} ({{4 > n >= -3}} is equally correct)",
            keywords: ["-3 <= n < 4", "-3<=n<4", "4 > n >= -3"],
          },
          {
            point:
              "Lists all seven integer solutions {{-3, -2, -1, 0, 1, 2, 3}}",
            keywords: ["-3, -2, -1, 0, 1, 2, 3", "-3,-2,-1,0,1,2,3"],
          },
        ],
        commonError:
          "Swapping the endpoints without preserving which one is inclusive, wrongly writing {{-3 < n <= 4}} and including {{4}} while missing {{-3}}.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: EXTENDED MODELLING, SIMULTANEOUS SYSTEMS & INEQUALITIES
  // ===========================================================================
  {
    id: "equations-inequalities-p4",
    title: "Written Paper 4 — Extended Modelling, Simultaneous Systems & Inequalities",
    questions: [
      {
        id: "equations-inequalities-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "linear-equations-brackets-fractions",
        question:
          "Solve {{(2x + 3)/3 - (x - 1)/5 = 4}}, giving full algebraic working, and check your final answer in the original equation.",
        marks: 4,
        hints: [
          "The LCM of {{3}} and {{5}} is {{15}} — multiply EVERY term on both sides by {{15}}.",
          "Wrap both numerators in brackets: {{5(2x + 3) - 3(x - 1) = 60}}, and watch {{-3(-1) = +3}}!",
          "After solving for {{x}}, substitute back into {{(2x + 3)/3 - (x - 1)/5}} to verify you get {{4}}.",
        ],
        modelAnswer:
          "The LCM of {{3}} and {{5}} is {{15}}. Multiplying every term on both sides by {{15}} gives {{5(2x + 3) - 3(x - 1) = 60}}. Expanding carefully gives {{10x + 15 - 3x + 3 = 60}}, which simplifies to {{7x + 18 = 60}}. Subtracting {{18}} gives {{7x = 42}}, so {{x = 6}}. Check in the original left-hand side: {{(2(6) + 3)/3 - (6 - 1)/5 = 15/3 - 5/5 = 5 - 1 = 4}}.",
        markScheme: [
          {
            point:
              "Multiplies every term by LCM {{15}} to get {{5(2x + 3) - 3(x - 1) = 60}}",
            keywords: ["15", "5(2x + 3)", "60"],
          },
          {
            point:
              "Expands accurately including {{(-3)(-1) = +3}} to get {{10x + 15 - 3x + 3 = 60}} (or {{7x + 18 = 60}})",
            keywords: ["10x + 15", "- 3x + 3", "-3x + 3", "7x + 18"],
          },
          {
            point: "Solves {{7x = 42}} to obtain {{x = 6}}",
            keywords: ["7x = 42", "7x=42", "x = 6", "x=6"],
          },
          {
            point:
              "Checks {{x = 6}} in the original equation: {{15/3 - 5/5 = 5 - 1 = 4}}",
            keywords: ["15/3", "5/5", "5 - 1"],
          },
        ],
        commonError:
          "Expanding {{-3(x - 1)}} as {{-3x - 3}} instead of {{-3x + 3}}, or forgetting to multiply the right-hand side {{4}} by {{15}}.",
      },
      {
        id: "equations-inequalities-p4-q02",
        kind: "written",
        difficulty: "challenge",
        guideRef: "linear-equations-brackets-fractions",
        question:
          "A pentagon has five interior angles of {{(2x + 10)°}}, {{(3x - 15)°}}, {{(2x + 25)°}}, {{(x + 45)°}}, and {{(4x - 5)°}}. Given that the interior angles of a pentagon sum to {{540°}}, form and solve an equation for {{x}}, and determine the size of the **largest** interior angle.",
        marks: 4,
        hints: [
          "Add all five angle expressions together and set the total equal to {{540}}.",
          "Collect the {{x}}-terms and constant terms carefully: {{12x + 60 = 540}}.",
          "Once you find {{x}}, substitute into each angle expression — do NOT stop at {{x}}!",
        ],
        modelAnswer:
          "Summing all five interior angles gives {{(2x + 10) + (3x - 15) + (2x + 25) + (x + 45) + (4x - 5) = 540}}. Collecting like terms gives {{12x + 60 = 540}}. Subtracting {{60}} gives {{12x = 480}}, so {{x = 40}}. Substituting {{x = 40}} gives angles {{90°}}, {{105°}}, {{105°}}, {{85°}}, and {{4(40) - 5 = 160 - 5 = 155°}}. Therefore the largest interior angle is {{155°}} (check: {{90 + 105 + 105 + 85 + 155 = 540°}}).",
        markScheme: [
          {
            point:
              "Forms the angle-sum equation and simplifies cleanly to {{12x + 60 = 540}}",
            keywords: ["12x + 60", "12x+60", "12x = 480"],
          },
          {
            point: "Solves {{12x = 480}} to find {{x = 40}}",
            keywords: ["x = 40", "x=40", "480"],
          },
          {
            point: "Substitutes {{x = 40}} into {{4x - 5}} ({{4(40) - 5 = 160 - 5}})",
            keywords: ["4(40)", "160 - 5", "160-5"],
          },
          {
            point: "States the largest interior angle is {{155°}}",
            keywords: ["155"],
          },
        ],
        commonError:
          "Stopping after finding {{x = 40}} without substituting back to find the largest angle, or dropping a minus sign when combining the five constants.",
      },
      {
        id: "equations-inequalities-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "simple-quadratics",
        question:
          "Solve {{2(x + 3)^2 - 14 = 84}} without expanding the bracket, showing all steps clearly, and check BOTH solutions.",
        marks: 4,
        hints: [
          "Isolate {{(x + 3)^2}} first: add {{14}} to both sides, then divide by {{2}}.",
          "Take {{+-sqrt(49)}} so you write BOTH {{x + 3 = 7}} and {{x + 3 = -7}}.",
          "Check each solution back in {{2(x + 3)^2 - 14}}.",
        ],
        modelAnswer:
          "Adding {{14}} to both sides gives {{2(x + 3)^2 = 98}}. Dividing by {{2}} gives {{(x + 3)^2 = 49}}. Taking both square roots gives {{x + 3 = +-7}}, so either {{x + 3 = 7 => x = 4}} or {{x + 3 = -7 => x = -10}}. Check {{x = 4}}: {{2(7)^2 - 14 = 98 - 14 = 84}}. Check {{x = -10}}: {{2(-7)^2 - 14 = 98 - 14 = 84}}.",
        markScheme: [
          {
            point:
              "Isolates the squared bracket to get {{2(x + 3)^2 = 98}} and {{(x + 3)^2 = 49}}",
            keywords: ["98", "49"],
          },
          {
            point: "Applies {{+-sqrt(49)}} to obtain {{x + 3 = 7}} and {{x + 3 = -7}}",
            keywords: ["-7", "+-7", "plus or minus 7"],
          },
          {
            point: "Finds BOTH solutions {{x = 4}} and {{x = -10}}",
            keywords: ["x = 4", "x = -10", "x=4", "x=-10", "-10"],
          },
          {
            point: "Checks both solutions back in the original equation ({{98 - 14 = 84}})",
            keywords: ["98 - 14", "98-14", "check"],
          },
        ],
        commonError:
          "Taking the square root before dividing by {{2}}, or writing {{x = -4}} as the second root instead of solving {{x + 3 = -7}}.",
      },
      {
        id: "equations-inequalities-p4-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "simple-quadratics",
        question:
          "A square flowerbed of side length {{x}} metres is surrounded by a paved path {{2}} metres wide on ALL FOUR sides. The total area of the flowerbed and path combined is {{121}} {{m^2}}. (a) Write an expression in terms of {{x}} for the side length of the outer square. (b) Form a quadratic equation and solve it to find BOTH algebraic solutions. (c) State the true side length of the flowerbed and explain why you reject the other solution.",
        marks: 5,
        hints: [
          "The {{2}} m path runs along BOTH the left and right edges (and both top and bottom), so how much is added to {{x}}?",
          "Set the outer square's area {{(x + 4)^2 = 121}} and take {{+-sqrt(121)}} to find BOTH roots.",
          "Think about whether a physical side length can be negative.",
        ],
        modelAnswer:
          "(a) Adding {{2}} m on both opposite sides gives an outer square side length of {{(x + 4)}} metres. (b) Setting the outer area equal to {{121}} gives {{(x + 4)^2 = 121}}. Taking both square roots gives {{x + 4 = +-11}}, so either {{x + 4 = 11 => x = 7}} or {{x + 4 = -11 => x = -15}}. (c) The true side length of the flowerbed is {{7}} m; we reject {{x = -15}} because a physical length must be positive (cannot be negative).",
        markScheme: [
          {
            point:
              "Writes the outer side length as {{x + 4}} (adding {{2}} m on both sides)",
            keywords: ["x + 4", "x+4"],
          },
          {
            point:
              "Forms the quadratic equation {{(x + 4)^2 = 121}} (or {{x^2 + 8x - 105 = 0}})",
            keywords: ["(x + 4)^2 = 121", "(x+4)^2=121", "x^2 + 8x - 105"],
          },
          {
            point:
              "Takes both roots {{x + 4 = +-11}} (or factorises {{(x - 7)(x + 15) = 0}})",
            keywords: ["-11", "+-11", "(x - 7)(x + 15)"],
          },
          {
            point: "States BOTH algebraic solutions {{x = 7}} and {{x = -15}}",
            keywords: ["x = 7", "x=7", "-15"],
          },
          {
            point:
              "Concludes side length is {{7}} m and rejects {{-15}} because length must be positive",
            keywords: ["positive", "cannot be negative", "must be greater than 0"],
          },
        ],
        commonError:
          "Writing the outer side length as {{x + 2}} instead of {{x + 4}}, forgetting that the path adds {{2}} m on BOTH opposite edges of the square.",
      },
      {
        id: "equations-inequalities-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "simultaneous-equations",
        question:
          "Solve the simultaneous equations {{4x + 3y = 11}} and {{3x - 2y = 21}} by scaling BOTH equations before eliminating. Show all steps clearly and check your solution.",
        marks: 4,
        hints: [
          "Match the {{y}}-terms at {{6y}} by multiplying (1) by {{2}} and (2) by {{3}} — remember to multiply EVERY term including the constants!",
          "Different signs on {{+6y}} and {{-6y}} → ADD the scaled equations to eliminate {{y}}.",
          "Substitute {{x}} back into an original equation to find {{y}}, then verify in the OTHER original equation.",
        ],
        modelAnswer:
          "Multiply (1) {{4x + 3y = 11}} by {{2}} to get {{8x + 6y = 22}}, and multiply (2) {{3x - 2y = 21}} by {{3}} to get {{9x - 6y = 63}}. Because {{+6y}} and {{-6y}} have different signs, add the scaled equations: {{17x = 85}}, giving {{x = 5}}. Substituting {{x = 5}} into (1) gives {{4(5) + 3y = 11 => 20 + 3y = 11 => 3y = -9 => y = -3}}. Check in (2): {{3(5) - 2(-3) = 15 + 6 = 21}}.",
        markScheme: [
          {
            point:
              "Scales both equations accurately (e.g. {{8x + 6y = 22}} and {{9x - 6y = 63}}, or {{12x + 9y = 33}} and {{12x - 8y = 84}})",
            keywords: ["8x + 6y = 22", "9x - 6y = 63", "12x + 9y = 33", "63", "84"],
          },
          {
            point: "Eliminates cleanly ({{17x = 85}}) to find {{x = 5}}",
            keywords: ["17x = 85", "85", "x = 5", "x=5"],
          },
          {
            point: "Substitutes back carefully to find {{y = -3}}",
            keywords: ["y = -3", "y=-3", "-3"],
          },
          {
            point:
              "Checks {{(5, -3)}} in the other original equation ({{15 + 6 = 21}} or {{20 - 9 = 11}})",
            keywords: ["15 + 6", "15+6", "20 - 9"],
          },
        ],
        commonError:
          "Subtracting instead of adding when eliminating {{+6y}} and {{-6y}}, or dropping the negative sign when solving {{20 + 3y = 11}}.",
      },
      {
        id: "equations-inequalities-p4-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "simultaneous-equations",
        question:
          "A sports shop sells packs of shuttlecocks and badminton rackets. Team A buys {{3}} rackets and {{5}} packs of shuttlecocks for {{£135}}. Team B buys {{2}} rackets and {{7}} packs of shuttlecocks for {{£123}}. Form a pair of simultaneous equations, solve them to find the price of one racket and one pack of shuttlecocks, and calculate the cost of {{1}} racket and {{2}} packs of shuttlecocks.",
        marks: 4,
        hints: [
          "Let {{r}} be the price of one racket and {{s}} be the price of one pack: {{3r + 5s = 135}} and {{2r + 7s = 123}}.",
          "Scale both equations to {{6r}} (multiply (1) by {{2}} and (2) by {{3}}), then subtract to find {{s}}.",
          "Once you have both {{r}} and {{s}}, don't forget to evaluate {{r + 2s}} for the final part!",
        ],
        modelAnswer:
          "Let {{r}} be the price of one racket and {{s}} be the price of one pack of shuttlecocks: {{3r + 5s = 135}} and {{2r + 7s = 123}}. Multiply the first equation by {{2}} to get {{6r + 10s = 270}} and the second by {{3}} to get {{6r + 21s = 369}}. Subtracting gives {{11s = 99}}, so {{s = 9}} ({{£9}} per pack). Substituting back gives {{3r + 5(9) = 135 => 3r = 90 => r = 30}} ({{£30}} per racket). Check: {{2(30) + 7(9) = 123}}. Therefore one racket plus two packs total {{30 + 2(9) = 30 + 18 = £48}} altogether.",
        markScheme: [
          {
            point:
              "Forms both correct equations: {{3r + 5s = 135}} and {{2r + 7s = 123}} (any letters)",
            keywords: ["3r + 5s = 135","2r + 7s = 123","3x + 5y = 135","2x + 7y = 123","3r+5s=135","3x+5y=135","270","369"],
          },
          {
            point: "Solves correctly, by elimination or substitution, to find that one pack of shuttlecocks costs {{£9}} ({{s = 9}})",
            keywords: ["s = 9", "y = 9", "£9"],
          },
          {
            point: "Finds the price of one racket is {{£30}} ({{r = 30}})",
            keywords: ["r = 30", "x = 30", "£30"],
          },
          {
            point:
              "Calculates the total cost of {{1}} racket and {{2}} packs as {{£48}}",
            keywords: ["£48", "48", "30 + 18"],
          },
        ],
        commonError:
          "Forgetting to multiply the totals {{135}} and {{123}} when scaling both equations, or stopping after finding {{r}} and {{s}} without computing the final cost of {{£48}}.",
      },
      {
        id: "equations-inequalities-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "equations-and-graphs",
        question:
          "Consider the three pairs of straight lines below. Without plotting any graphs, determine for EACH pair whether the simultaneous system has **one solution**, **no solution**, or **infinitely many solutions**, justifying every answer using gradients and {{y}}-intercepts.\n\n(a) {{y = 3x - 2}} and {{6x - 2y = 4}}\n(b) {{y = 3x - 2}} and {{6x - 2y = 10}}\n(c) {{y = 3x - 2}} and {{2x + y = 8}}",
        marks: 4,
        hints: [
          "Rearrange each second equation into {{y = mx + c}} form so you can compare gradients {{m}} and {{y}}-intercepts {{c}} directly.",
          "Remember the three cases: same {{m}} + same {{c}} (identical line); same {{m}} + different {{c}} (parallel); different {{m}} (cross at one point).",
        ],
        modelAnswer:
          "Rearranging each second equation into {{y = mx + c}} form: (a) {{6x - 2y = 4 => 2y = 6x - 4 => y = 3x - 2}}. Both lines have the same gradient ({{3}}) and the same {{y}}-intercept ({{-2}}), so they are identical (the same line) and have infinitely many solutions. (b) {{6x - 2y = 10 => 2y = 6x - 10 => y = 3x - 5}}. Both lines share gradient {{3}} but have different {{y}}-intercepts ({{-2}} and {{-5}}), so they are parallel and never meet, giving no solution. (c) {{2x + y = 8 => y = -2x + 8}}. The lines have different gradients ({{3}} and {{-2}}), so they cross at one unique point {{(2, 4)}}, giving one solution.",
        markScheme: [
          {
            point:
              "Rearranges the equations accurately into {{y = mx + c}} form, including {{y = 3x - 5}}",
            keywords: ["y = 3x - 5", "y=3x-5", "3x - 5"],
          },
          {
            point:
              "Justifies (a): identical/same line (same gradient {{3}} and same {{y}}-intercept {{-2}}) → infinitely many solutions",
            keywords: ["identical", "same line", "coincident"],
          },
          {
            point:
              "Justifies (b): parallel lines (same gradient {{3}}, different {{y}}-intercepts) that never meet → no solution",
            keywords: ["parallel", "never meet", "never intersect"],
          },
          {
            point:
              "Justifies (c): rearranges to {{y = -2x + 8}} with different gradients ({{3}} and {{-2}}) → one solution",
            keywords: ["y = -2x + 8", "y=-2x+8", "-2x + 8", "different gradients"],
          },
        ],
        commonError:
          "Seeing matching gradients in part (a) and calling the lines parallel without checking that their {{y}}-intercepts are actually identical.",
      },
      {
        id: "equations-inequalities-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "equations-and-graphs",
        question:
          "The parabola {{y = x^2 - 5x + 6}} and the straight line {{y = x + 1}} are drawn on the same coordinate grid. Find the exact coordinates of ALL intersection points between the parabola and the line, showing your algebraic method clearly.",
        marks: 4,
        hints: [
          "At any intersection point, both {{y}}-expressions are equal: set {{x^2 - 5x + 6 = x + 1}}.",
          "Collect all terms on the left so the right-hand side is {{0}}: {{x^2 - 6x + 5 = 0}}, then factorise.",
          "Substitute EACH {{x}}-value into {{y = x + 1}} to obtain the full {{(x, y)}} coordinates!",
        ],
        modelAnswer:
          "Equating the two expressions for {{y}} gives {{x^2 - 5x + 6 = x + 1}}. Subtracting {{x}} and {{1}} from both sides gives {{x^2 - 6x + 5 = 0}}. Factorising gives {{(x - 1)(x - 5) = 0}}, so {{x = 1}} or {{x = 5}}. Substituting each {{x}}-value into {{y = x + 1}} gives {{y = 2}} when {{x = 1}} and {{y = 6}} when {{x = 5}}. Therefore the two intersection points are {{(1, 2)}} and {{(5, 6)}} (both also satisfy {{y = x^2 - 5x + 6}}).",
        markScheme: [
          {
            point: "Equates {{y}}-expressions and rearranges cleanly to {{x^2 - 6x + 5 = 0}}",
            keywords: ["x^2 - 6x + 5", "x^2-6x+5"],
          },
          {
            point: "Factorises accurately into {{(x - 1)(x - 5) = 0}}",
            keywords: ["(x - 1)(x - 5)", "(x-1)(x-5)", "(x - 5)(x - 1)", "(x-5)(x-1)"],
          },
          {
            point: "Finds both {{x}}-coordinates: {{x = 1}} and {{x = 5}}",
            keywords: ["x = 1", "x = 5", "x=1", "x=5"],
          },
          {
            point: "Finds the corresponding {{y}}-values and states both coordinates {{(1, 2)}} and {{(5, 6)}}",
            keywords: ["(1, 2)", "(5, 6)", "(1,2)", "(5,6)"],
          },
        ],
        commonError:
          "Stopping after finding {{x = 1}} and {{x = 5}} without calculating the {{y}}-coordinates, or forgetting to subtract BOTH {{x}} and {{1}} when moving {{x + 1}} across.",
      },
      {
        id: "equations-inequalities-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "inequalities",
        question:
          "Solve the fractional inequality {{(5 - 2x)/3 > (x + 14)/4}} cleanly, showing every step and explaining where the inequality symbol changes direction (or how you avoid a negative coefficient).",
        marks: 4,
        hints: [
          "Multiply both sides by the positive LCM of {{3}} and {{4}} ({{12}}) — does multiplying by positive {{12}} change the sign?",
          "Expand {{4(5 - 2x) > 3(x + 14)}} carefully to get {{20 - 8x > 3x + 42}}.",
          "Either collect {{x}} on the left to get {{-11x > 22}} and flip when dividing by {{-11}}, OR add {{8x}} to get {{-22 > 11x}}.",
        ],
        modelAnswer:
          "Multiply both sides by the positive LCM {{12}} (sign stays {{>}}): {{4(5 - 2x) > 3(x + 14)}}. Expanding gives {{20 - 8x > 3x + 42}}. Subtracting {{3x}} and {{20}} gives {{-11x > 22}}. Dividing both sides by the negative number {{-11}} reverses the inequality symbol from {{>}} to {{<}}, giving {{x < -2}} (equivalently, adding {{8x}} and subtracting {{42}} avoids dividing by a negative: {{-22 > 11x => -2 > x}}, which is {{x < -2}}).",
        markScheme: [
          {
            point:
              "Multiplies both sides by positive LCM {{12}} to reach {{4(5 - 2x) > 3(x + 14)}}",
            keywords: ["12", "4(5 - 2x)", "3(x + 14)"],
          },
          {
            point: "Expands both brackets cleanly: {{20 - 8x > 3x + 42}}",
            keywords: ["20 - 8x", "3x + 42", "20-8x", "3x+42"],
          },
          {
            point: "Collects terms cleanly to {{-11x > 22}} or {{-22 > 11x}}",
            keywords: ["-11x > 22", "-22 > 11x", "11x", "22"],
          },
          {
            point:
              "Reaches {{x < -2}} and clearly explains flipping the sign on dividing by {{-11}} (or reading {{-2 > x}})",
            keywords: ["x < -2", "x<-2", "-2 > x"],
          },
        ],
        commonError:
          "Dividing {{-11x > 22}} by {{-11}} without flipping {{>}} to {{<}} (writing {{x > -2}}), or forgetting to multiply {{14}} by {{3}} when expanding.",
      },
      {
        id: "equations-inequalities-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "inequalities",
        question:
          "A school robotics club is ordering {{n}} sensor kits at {{£18}} each plus a fixed delivery fee of {{£24}}. The club has a total budget of at most {{£220}}, and needs to spend strictly more than {{£100}} on the kits themselves (excluding delivery) to qualify for a free spare battery. Form a double inequality for {{n}}, solve it clearly, and list ALL possible whole numbers of kits the club can order.",
        marks: 4,
        hints: [
          "Write the two constraints separately first: {{18n > 100}} and {{18n + 24 <= 220}}.",
          "Subtract {{24}} in the second inequality so both constraints bound {{18n}}, then combine into {{100 < 18n <= 196}}.",
          "Divide all three parts by {{18}} and list only whole numbers strictly inside the range — check whether {{11}} fits the budget!",
        ],
        modelAnswer:
          "The two constraints are {{18n > 100}} (kits strictly over {{£100}}) and {{18n + 24 <= 220}} (total cost at most {{£220}}). Subtracting {{24}} from the budget inequality gives {{18n <= 196}}, forming the double inequality {{100 < 18n <= 196}}. Dividing all three parts by {{18}} gives {{50/9 < n <= 98/9}}, or {{5.56 < n <= 10.89}}. Since {{n}} must be a whole number, the possible numbers of kits are {{6, 7, 8, 9, 10}} (note {{5}} kits cost only {{£90}}, and {{11}} kits plus delivery cost {{£222}}, exceeding the budget).",
        markScheme: [
          {
            point:
              "Forms both inequalities accurately: {{18n > 100}} and {{18n + 24 <= 220}}",
            keywords: ["18n > 100", "18n>100", "18n + 24 <= 220", "18n+24<=220"],
          },
          {
            point:
              "Subtracts {{24}} to get {{18n <= 196}} and combines into {{100 < 18n <= 196}}",
            keywords: ["196", "18n <= 196", "18n<=196"],
          },
          {
            point:
              "Divides all three parts by {{18}} to obtain {{50/9 < n <= 98/9}} (or {{5.56 < n <= 10.89}})",
            keywords: ["50/9", "98/9", "5.5", "10.8"],
          },
          {
            point: "Lists all five valid whole numbers {{6, 7, 8, 9, 10}}",
            keywords: ["6, 7, 8, 9, 10", "6,7,8,9,10"],
          },
        ],
        commonError:
          "Rounding {{10.89}} UP to {{11}} kits (which costs {{£222}} and exceeds the {{£220}} budget) or subtracting {{24}} from {{100}} even though the {{£100}} condition excludes delivery.",
      },
    ],
  },
];
