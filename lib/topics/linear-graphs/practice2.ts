import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "linear-graphs-p3",
    title: "Written Paper 3 — Justifying Equations, Contexts & Regions",
    questions: [
      {
        id: "linear-graphs-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "explicit-implicit-graphs",
        marks: 2,
        question:
          "Explain why {{y = -4}} is a **horizontal** straight line and {{x = -4}} is a **vertical** straight line, giving two sample coordinate points on each line.",
        hints: [
          "Ask which coordinate stays fixed for every point on {{y = -4}}, and pick two different {{x}}-values.",
          "Do the same for {{x = -4}}: keep {{x}} fixed at {{-4}} and let {{y}} vary.",
        ],
        modelAnswer:
          "On y = −4, every point keeps its y-coordinate fixed at −4 while x changes freely, such as (0, −4) and (3, −4). Plotting those points forms a flat horizontal path parallel to the x-axis. On x = −4, every point keeps its x-coordinate fixed at −4 while y varies, such as (−4, 0) and (−4, 2), stacking straight up and down parallel to the y-axis.",
        markScheme: [
          {
            point: "Explain y = −4 fixes the y-coordinate at −4 (parallel to x-axis) with two valid points",
            keywords: ["parallel to the x-axis", "(0, -4)", "(3, -4)", "y-coordinate fixed"],
          },
          {
            point: "Explain x = −4 fixes the x-coordinate at −4 (parallel to y-axis) with two valid points",
            keywords: ["parallel to the y-axis", "(-4, 0)", "(-4, 2)", "x-coordinate fixed"],
          },
        ],
        commonError:
          "Assuming {{x = -4}} is horizontal because the {{x}}-axis is horizontal, instead of checking which coordinate stays constant.",
      },
      {
        id: "linear-graphs-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        marks: 3,
        question:
          "Use the cover-up method to find both axis intercepts of {{5x - 4y = 20}}, then test algebraically whether the point {{(8, 5)}} lies on this line.",
        hints: [
          "Set {{y = 0}} to solve {{5x = 20}} for the {{x}}-intercept.",
          "Set {{x = 0}} to solve {{-4y = 20}} — keep the minus sign on {{-4y}}!",
          "Substitute {{x = 8}} and {{y = 5}} into {{5x - 4y}} and compare the result with {{20}}.",
        ],
        modelAnswer:
          "Setting y = 0 leaves 5x = 20, so x = 4 and the x-intercept is (4, 0). Setting x = 0 leaves −4y = 20, so y = −5 and the y-intercept is (0, −5). Substituting (8, 5) into the left side gives 5(8) − 4(5) = 40 − 20 = 20, which equals the right-hand side, confirming that (8, 5) does lie on the line.",
        markScheme: [
          {
            point: "Find the x-intercept correctly as (4, 0)",
            keywords: ["(4, 0)", "(4,0)", "x = 4"],
          },
          {
            point: "Find the y-intercept correctly as (0, −5)",
            keywords: ["(0, -5)", "(0,-5)", "y = -5"],
          },
          {
            point: "Substitute (8, 5) to obtain 40 − 20 = 20 and conclude the point lies on the line",
            keywords: ["40 - 20 = 20", "40 - 20", "equals the right-hand side", "does lie on"],
          },
        ],
        commonError:
          "Dropping the minus sign in {{-4y = 20}} to get {{(0, 5)}} instead of {{(0, -5)}}, or reversing coordinate order to {{(0, 4)}}.",
      },
      {
        id: "linear-graphs-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        marks: 3,
        question:
          "Find the equation of the straight line passing through {{(-4, 13)}} and {{(2, -5)}} in the form {{y = mx + c}}, showing how you verify your final equation.",
        hints: [
          "Compute the gradient {{m = (-5 - 13) / (2 - (-4))}}, watching the double negative in the denominator.",
          "Substitute {{m}} and {{(2, -5)}} into {{y = mx + c}} to solve for {{c}}.",
          "Check your equation by substituting the other point {{(-4, 13)}}.",
        ],
        modelAnswer:
          "Gradient m = (−5 − 13) / (2 − (−4)) = −18 / 6 = −3. Substituting (2, −5) into y = −3x + c gives −5 = −6 + c, so c = 1 and the equation is y = −3x + 1. Verification with (−4, 13): −3(−4) + 1 = 12 + 1 = 13, which matches the given y-coordinate.",
        markScheme: [
          {
            point: "Calculate the gradient accurately as m = −18 / 6 = −3",
            keywords: ["-18 / 6", "-18/6", "m = -3", "gradient is -3"],
          },
          {
            point: "Solve for c = 1 and state the equation y = −3x + 1",
            keywords: ["y = -3x + 1", "y=-3x+1", "c = 1"],
          },
          {
            point: "Verify using the other point: −3(−4) + 1 = 12 + 1 = 13",
            keywords: ["12 + 1 = 13", "-3(-4) + 1", "matches"],
          },
        ],
        commonError:
          "Computing {{2 - 4 = -2}} instead of {{2 - (-4) = 6}} in the denominator, or subtracting the coordinates in opposite orders top and bottom.",
      },
      {
        id: "linear-graphs-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        marks: 3,
        question:
          "Determine whether the two straight lines {{4x + 6y = 18}} and {{3y = -2x + 15}} are parallel. Show full algebraic working and explain what your result means geometrically.",
        hints: [
          "Rearrange {{4x + 6y = 18}} so that a single {{y}} is isolated on the left.",
          "Divide every term of {{3y = -2x + 15}} by {{3}} to read its gradient and {{y}}-intercept.",
          "Compare both gradients and both {{y}}-intercepts to describe the geometry.",
        ],
        modelAnswer:
          "Rearranging the first line gives 6y = −4x + 18, so y = −2/3 x + 3 (gradient −2/3, y-intercept 3). Dividing the second equation by 3 gives y = −2/3 x + 5 (gradient −2/3, y-intercept 5). Both lines share the exact same gradient of −2/3, proving they are parallel; because their y-intercepts 3 and 5 differ, they are distinct lines that stay 2 units apart vertically and never intersect.",
        markScheme: [
          {
            point: "Rearrange 4x + 6y = 18 correctly to y = −2/3 x + 3 (or divide by 2 to get 2x + 3y = 9)",
            keywords: ["-2/3 x + 3", "-2/3x + 3", "6y = -4x + 18"],
          },
          {
            point: "Rearrange 3y = −2x + 15 correctly to y = −2/3 x + 5 (or to 2x + 3y = 15)",
            keywords: ["-2/3 x + 5", "-2/3x + 5", "y-intercept 5"],
          },
          {
            point: "Conclude they are parallel (same gradient −2/3, or the same 2x + 3y) and never intersect (different intercepts, or different totals 9 and 15)",
            keywords: ["same gradient", "equal gradient", "never intersect", "never meet"],
          },
        ],
        commonError:
          "Reading the gradients directly as {{4}} and {{-2}} without rearranging both equations to isolate single {{y}} first.",
      },
      {
        id: "linear-graphs-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        marks: 3,
        question:
          "A student examines a distance–time graph where 1 horizontal grid square equals {{2}} seconds and 1 vertical grid square equals {{15}} metres. A straight line rises {{2}} squares and moves right {{3}} squares, so the student writes that the gradient is {{2/3}}. Explain the student's mistake and calculate the true gradient with units.",
        hints: [
          "What did the student forget to multiply the grid-square counts by?",
          "Convert {{2}} vertical squares into metres and {{3}} horizontal squares into seconds.",
          "Divide the true vertical change by the true horizontal change and include the unit.",
        ],
        modelAnswer:
          "The student counted raw grid squares instead of using the axis scales, forgetting that one square does not equal one unit. Using the scales, the true vertical rise is 2 × 15 = 30 metres and the true horizontal run is 3 × 2 = 6 seconds. Dividing rise by run gives a true gradient of 30 / 6 = 5 m/s.",
        markScheme: [
          {
            point: "Explain that the student counted raw grid squares and ignored the axis scales",
            keywords: ["axis scale", "raw grid", "ignored", "not equal one unit"],
          },
          {
            point: "Convert to true rise = 30 metres and true run = 6 seconds",
            keywords: ["30 metres", "30 m", "6 seconds", "6 s"],
          },
          {
            point: "Calculate the true gradient as 5 m/s with correct units",
            keywords: ["5 m/s", "30 / 6 = 5", "30/6 = 5"],
          },
        ],
        commonError:
          "Counting grid squares without converting using axis scales, or applying the scale factor to only one axis.",
      },
      {
        id: "linear-graphs-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        marks: 3,
        question:
          "The volume of fuel {{F}} (in litres) left in a generator's tank after {{t}} hours of running is modelled by {{F = 96 - 6t}}. Interpret both {{96}} and {{-6}} in context with units, and calculate how many hours it takes for the generator to run empty.",
        hints: [
          "Substitute {{t = 0}} to interpret the vertical intercept {{96}} with its unit.",
          "State what {{-6}} means in litres per hour — mention whether the fuel is rising or falling.",
          "The tank is empty when {{F = 0}}; solve {{96 - 6t = 0}}.",
        ],
        modelAnswer:
          "96 represents the initial volume of fuel in the tank at t = 0, which is 96 litres. −6 means the generator consumes fuel at a steady rate of 6 litres per hour (volume decreases by 6 L every hour). Setting F = 0 gives 96 − 6t = 0, so 6t = 96 and the tank runs empty after 16 hours.",
        markScheme: [
          {
            point: "Interpret 96 as the initial/starting fuel volume of 96 litres",
            keywords: ["initial volume", "starts with 96", "starting volume", "96 litres"],
          },
          {
            point: "Interpret −6 as decreasing/consuming fuel at 6 litres per hour",
            keywords: ["litres per hour", "6 l", "consumes", "decreases by 6", "burns 6"],
          },
          {
            point: "Solve 96 − 6t = 0 to find 16 hours until empty",
            keywords: ["16 hours", "t = 16", "6t = 96"],
          },
        ],
        commonError:
          "Writing only 'the gradient is −6' without naming the real-world quantity and units (litres per hour), or ignoring the negative sign.",
      },
      {
        id: "linear-graphs-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        marks: 4,
        question:
          "Scooter Hire Company A charges {{C = 1.5h + 8}} and Company B charges {{C = 3.5h + 2}} (cost {{C}} in £ for {{h}} hours). Find the break-even intersection point, interpret its coordinates in context, and state which company is cheaper before and after that time.",
        hints: [
          "Set {{1.5h + 8 = 3.5h + 2}} to find the number of hours {{h}} where costs match.",
          "Substitute {{h}} back into either formula to find the matching cost {{C}}.",
          "Compare starting fees for short hires and hourly gradients for longer hires.",
        ],
        modelAnswer:
          "Setting 1.5h + 8 = 3.5h + 2 gives 6 = 2h, so h = 3 hours. Substituting h = 3 yields C = 1.5(3) + 8 = 12.5, giving the intersection point (3, 12.5). In context, hiring a scooter for 3 hours costs exactly £12.50 with either company. For hires shorter than 3 hours, Company B is cheaper because of its lower £2 fixed fee; for hires longer than 3 hours, Company A is cheaper because of its smaller £1.50/hour gradient.",
        markScheme: [
          {
            point: "Solve 1.5h + 8 = 3.5h + 2 accurately to find h = 3 hours",
            keywords: ["h = 3", "2h = 6", "6 = 2h"],
          },
          {
            point: "Find the matching cost £12.50 / intersection coordinates (3, 12.5)",
            keywords: ["(3, 12.5)", "12.50", "£12.50", "c = 12.5"],
          },
          {
            point: "Interpret the intersection as both companies charging £12.50 for 3 hours",
            keywords: ["3 hours costs", "either company", "same total", "both cost"],
          },
          {
            point: "State Company B is cheaper for h < 3 and Company A is cheaper for h > 3",
            keywords: ["company b is cheaper", "company a is cheaper", "b is cheaper", "a is cheaper"],
          },
        ],
        commonError:
          "Assuming the company with the lower fixed starting fee (Company B) stays cheaper after the break-even point, instead of recognising that the shallower gradient wins after intersection.",
      },
      {
        id: "linear-graphs-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "inequality-regions",
        marks: 3,
        question:
          "A student says that to plot {{3x - y <= 6}}, they should draw a solid line and shade **below** it because the sign is {{<=}}. Explain why the student is wrong using BOTH algebraic rearrangement and the test point {{(0, 0)}}.",
        hints: [
          "Isolate positive {{y}} in {{3x - y <= 6}} by adding {{y}} to both sides and subtracting {{6}} (or remember to flip the sign when dividing by {{-1}}).",
          "Substitute {{(0, 0)}} into {{3x - y <= 6}} and check whether the statement is true or false.",
          "Check whether {{(0, 0)}} lies above or below the boundary line {{y = 3x - 6}}.",
        ],
        modelAnswer:
          "The sign only tells you above or below once y (not −y) is on its own. Adding y to both sides of 3x − y ≤ 6 and subtracting 6 gives 3x − 6 ≤ y, which is the same as y ≥ 3x − 6, so the wanted region lies ABOVE the solid line. (Dividing −y ≤ 6 − 3x by −1 gives the same result, because dividing by a negative number flips the sign.) Checking the test point (0, 0) gives 3(0) − 0 = 0 ≤ 6, which is true; since (0, 0) sits above the line y = 3x − 6 (whose y-intercept is at −6), this confirms the required region is above the line rather than below.",
        markScheme: [
          {
            point: "Rearrange correctly to y ≥ 3x − 6 (by adding y and subtracting 6, or by dividing by −1 and flipping the sign)",
            keywords: ["y >= 3x - 6", "y ≥ 3x - 6", "flips", "reverse"],
          },
          {
            point: "Test (0, 0) in 3x − y ≤ 6 to obtain 0 ≤ 6 (true)",
            keywords: ["0 <= 6", "0 ≤ 6", "is true"],
          },
          {
            point: "Conclude that (0, 0) and the wanted region lie ABOVE the solid line",
            keywords: ["above the solid line", "above the line", "sits above", "lies above"],
          },
        ],
        commonError:
          "Reading {{<=}} as 'shade below' before isolating positive {{y}}, forgetting that dividing by {{-1}} reverses the inequality direction.",
      },
      {
        id: "linear-graphs-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "inequality-regions",
        marks: 4,
        question:
          "List all integer coordinate pairs {{(x, y)}} that satisfy ALL three inequalities {{x >= 0}}, {{y <= 3}}, and {{y > x + 1}}. Show your systematic working and explain why {{(1, 2)}} is not on your list.",
        hints: [
          "Test each integer value of {{x}} starting at {{x = 0}} and find all integers {{y}} with {{x + 1 < y <= 3}}.",
          "Check {{x = 0}}, {{x = 1}}, and {{x = 2}} in order.",
          "Substitute {{(1, 2)}} into {{y > x + 1}} and notice whether the boundary line is solid or dashed.",
        ],
        modelAnswer:
          "For x = 0, we need 1 < y ≤ 3, giving integers y = 2 and y = 3, i.e., (0, 2) and (0, 3). For x = 1, we need 2 < y ≤ 3, giving only y = 3, i.e., (1, 3). For x ≥ 2, x + 1 ≥ 3 leaves no integer y with y > 3 and y ≤ 3. Thus there are exactly 3 valid integer pairs: (0, 2), (0, 3), and (1, 3). The point (1, 2) gives 2 > 1 + 1 (2 > 2), which is false because it lies on the dashed strict boundary and is therefore excluded.",
        markScheme: [
          {
            point: "Find valid points for x = 0: (0, 2) and (0, 3)",
            keywords: ["(0, 2)", "(0, 3)", "(0,2)", "(0,3)"],
          },
          {
            point: "Find valid point for x = 1: (1, 3), and note no solutions for x ≥ 2",
            keywords: ["(1, 3)", "(1,3)", "no integer"],
          },
          {
            point: "State the complete set of 3 integer coordinate pairs accurately",
            keywords: ["3 valid", "three", "(0, 2), (0, 3), and (1, 3)"],
          },
          {
            point: "Explain (1, 2) fails y > x + 1 because 2 > 2 is false (on the strict dashed boundary, excluded)",
            keywords: ["excluded", "dashed", "2 > 2", "strict"],
          },
        ],
        commonError:
          "Counting points lying on the dashed boundary {{y = x + 1}} such as {{(0, 1)}}, {{(1, 2)}}, and {{(2, 3)}} by treating {{>}} as {{>=}}.",
      },
      {
        id: "linear-graphs-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        marks: 4,
        question:
          "A courier leaves a hub at 10:00, drives steadily {{60}} km to a depot arriving at 11:15, unloads for {{45}} minutes, and drives back to the hub at a constant speed of {{40}} km/h. Calculate the outbound speed, the arrival time back at the hub, and the gradient of each of the three sections of the distance–time graph.",
        hints: [
          "Convert 10:00 to 11:15 carefully into decimal hours: {{1}} hour {{15}} minutes {{= 1.25}} hours (NOT {{1.15}}!).",
          "During the {{45}}-minute unloading stop (11:15 to 12:00), the distance does not change.",
          "Calculate return time {{= 60 / 40 = 1.5}} hours, add it to 12:00, and check the SIGN of the return gradient!",
        ],
        modelAnswer:
          "Stage 1 (10:00 to 11:15) lasts 1 hour 15 minutes = 1.25 hours, so the outbound speed is 60 / 1.25 = 48 km/h and the section gradient is +48 km/h. Stage 2 (11:15 to 12:00) is a horizontal stationary line with gradient 0 km/h while unloading. For Stage 3, returning 60 km at 40 km/h takes 60 / 40 = 1.5 hours (1 hour 30 minutes), so the courier arrives back at 13:30. Because distance drops from 60 km back to 0 km, the return gradient is negative: −40 km/h.",
        markScheme: [
          {
            point: "Convert 1 h 15 min to 1.25 hours and calculate outbound speed/gradient = +48 km/h",
            keywords: ["1.25", "48 km/h", "+48"],
          },
          {
            point: "State Stage 2 (11:15 to 12:00) is horizontal/stationary with gradient 0 km/h",
            keywords: ["gradient 0", "stationary", "horizontal", "12:00"],
          },
          {
            point: "Calculate return duration 1.5 hours and arrival time 13:30",
            keywords: ["1.5 hours", "13:30", "1:30"],
          },
          {
            point: "State the return section has negative gradient −40 km/h",
            keywords: ["-40", "negative"],
          },
        ],
        commonError:
          "Converting {{1}} hour {{15}} minutes into {{1.15}} hours instead of {{1.25}} hours, or writing {{+40}} km/h instead of {{-40}} km/h for the return gradient.",
      },
    ],
  },
  {
    id: "linear-graphs-p4",
    title: "Written Paper 4 — Multi-Step Proofs, Models & Feasible Regions",
    questions: [
      {
        id: "linear-graphs-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "explicit-implicit-graphs",
        marks: 3,
        question:
          "Explain step by step how to plot {{y = 2x - 5}} for {{x}} from {{-1}} to {{3}} using a table of values, giving at least three plotted coordinates and stating why using three points protects against mistakes.",
        hints: [
          "Substitute at least three easy {{x}}-values (such as {{-1, 0, 3}}) into {{y = 2x - 5}}.",
          "Describe plotting the coordinates and joining them with a ruled straight line from {{x = -1}} to {{x = 3}}.",
          "Explain how the third point checks whether your arithmetic is right.",
        ],
        modelAnswer:
          "Choose at least three x-values in the range and substitute each into 2x − 5: x = −1 gives (−1, −7), x = 0 gives (0, −5), and x = 3 gives (3, 1) (other valid points are (1, −3) and (2, −1)). Plot these points on coordinate axes and use a ruler to draw one straight line through all of them, from x = −1 to x = 3. Two points always join with a straight edge even if one is wrong, so the third point acts as an error detector: if all three dots do not line up, you immediately spot an arithmetic slip.",
        markScheme: [
          {
            point: "Compute at least three accurate coordinate pairs (e.g. (−1, −7), (0, −5), (3, 1))",
            keywords: ["(-1, -7)", "(0, -5)", "(3, 1)", "(1, -3)", "(2, -1)"],
          },
          {
            point: "Plot the points and join them with one ruled straight line (at least from x = −1 to x = 3)",
            keywords: ["ruler", "straight line", "continuous", "grid"],
          },
          {
            point: "Explain the third point detects arithmetic errors if the dots fail to line up",
            keywords: ["error detector", "line up", "arithmetic slip", "check"],
          },
        ],
        commonError:
          "Evaluating {{2(-1) - 5}} as {{-3}} instead of {{-7}}, or only plotting two points and missing an arithmetic error.",
      },
      {
        id: "linear-graphs-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        marks: 4,
        question:
          "Line {{L_1}} has equation {{3x - 2y = 12}}, and Line {{L_2}} passes through {{(-2, 5)}} and {{(4, 14)}}. Show algebraically that {{L_1}} and {{L_2}} are parallel, calculate the vertical distance between them, and write the equation of the parallel line sitting exactly halfway between them.",
        hints: [
          "Rearrange {{3x - 2y = 12}} to make {{y}} the subject and find both its gradient and {{y}}-intercept.",
          "Find the gradient and equation {{y = mx + c}} of {{L_2}} from {{(-2, 5)}} and {{(4, 14)}}.",
          "Subtract the two {{y}}-intercepts for the vertical distance, and average them to get the halfway line's {{y}}-intercept.",
        ],
        modelAnswer:
          "Rearranging L1: 2y = 3x − 12 gives y = 1.5x − 6 (gradient 1.5, y-intercept −6). For L2, gradient m = (14 − 5) / (4 − (−2)) = 9 / 6 = 1.5, and substituting (4, 14) gives 14 = 6 + c so c = 8, giving y = 1.5x + 8. Both lines have identical gradient 1.5 (or 3/2), proving they are parallel. The vertical gap between their y-intercepts is 8 − (−6) = 14 units. The midpoint of −6 and 8 is (−6 + 8) / 2 = 1, so the halfway parallel line is y = 1.5x + 1 (or y = 3/2 x + 1).",
        markScheme: [
          {
            point: "Rearrange L1 correctly to y = 1.5x − 6 (or y = 3/2 x − 6)",
            keywords: ["1.5x - 6", "3/2 x - 6", "3/2x - 6", "2y = 3x - 12"],
          },
          {
            point: "Find L2's gradient, 9/6 = 1.5 (3/2), and say it equals L1's gradient, so the lines are parallel",
            keywords: ["9 / 6","9/6","1.5x + 8","3/2 x + 8","3/2x + 8","same gradient","equal gradient","identical gradient"],
          },
          {
            point: "Find the vertical distance between the lines, 14 units, e.g. L2's y-intercept is 8, so 8 − (−6) = 14",
            keywords: ["14 units", "= 14", "8 - (-6)"],
          },
          {
            point: "Find the halfway parallel line y = 1.5x + 1 (or y = 3/2 x + 1)",
            keywords: ["1.5x + 1", "3/2 x + 1", "3/2x + 1"],
          },
        ],
        commonError:
          "Computing the vertical distance as {{8 - 6 = 2}} instead of {{8 - (-6) = 14}}, or forgetting the sign when rearranging {{-2y}}.",
      },
      {
        id: "linear-graphs-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        marks: 4,
        question:
          "Four points are given: {{A(-2, -1)}}, {{B(2, 7)}}, {{C(5, 13)}}, and {{D(8, 18)}}. Using gradients, prove that {{A}}, {{B}}, and {{C}} lie on one straight line, then show that {{D}} does **not** lie on that line.",
        hints: [
          "Calculate the gradient of segment {{AB}} and the gradient of segment {{BC}}.",
          "Explain why equal gradients plus sharing point {{B}} prove {{A, B, C}} are collinear.",
          "Calculate the gradient of {{CD}} (or check {{x = 8}} in the line's equation) and compare it with {{2}}.",
        ],
        modelAnswer:
          "Gradient of AB = (7 − (−1)) / (2 − (−2)) = 8 / 4 = 2. Gradient of BC = (13 − 7) / (5 − 2) = 6 / 3 = 2. Because AB and BC have identical gradients of 2 and share the common point B, points A, B, and C are collinear on one straight line (y = 2x + 3). However, gradient of CD = (18 − 13) / (8 − 5) = 5 / 3, which does not equal 2 (at x = 8 the line gives y = 19 instead of 18), proving D is not on the line.",
        markScheme: [
          {
            point: "Calculate gradient of AB = 8 / 4 = 2",
            keywords: ["8 / 4", "8/4", "ab = 2"],
          },
          {
            point: "Calculate gradient of BC = 6 / 3 = 2",
            keywords: ["6 / 3", "6/3", "bc = 2"],
          },
          {
            point: "Conclude A, B, C are collinear since gradients are equal and they share point B",
            keywords: ["collinear", "identical gradients", "equal gradients", "common point b", "share"],
          },
          {
            point: "Show gradient of CD = 5/3 (not equal to 2) or y = 19 ≠ 18, so D is off the line",
            keywords: ["5 / 3", "5/3", "y = 19", "1.67"],
          },
        ],
        commonError:
          "Checking only that {{y}} increases from point to point without verifying that the ratio rise/run is identical for every pair.",
      },
      {
        id: "linear-graphs-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        marks: 4,
        question:
          "A currency conversion graph between Euros ({{E}} on the horizontal axis) and Japanese Yen ({{Y}} on the vertical axis) is a straight line through {{(0, 0)}} and {{(40, 6400)}}. Find the equation linking {{Y}} and {{E}}, interpret the gradient in context, and calculate how many Euros equal {{10400}} Yen.",
        hints: [
          "Compute the gradient {{k = 6400 / 40}} and remember the line passes through {{(0, 0)}}.",
          "Include both the number and the unit (vertical unit per horizontal unit) when interpreting the gradient.",
          "Substitute {{Y = 10400}} into your equation and solve for {{E}} by dividing.",
        ],
        modelAnswer:
          "The gradient is k = (6400 − 0) / (40 − 0) = 160. Because the line passes through the origin (0, 0), it represents direct proportion with equation Y = 160E. In context, the gradient 160 means the exchange rate is 160 Yen per Euro. Setting Y = 10400 gives 160E = 10400, so E = 10400 / 160 = 65 Euros.",
        markScheme: [
          {
            point: "Calculate the gradient accurately as 160",
            keywords: ["= 160", "6400 / 40", "6400/40"],
          },
          {
            point: "Write the direct-proportion equation Y = 160E",
            keywords: ["y = 160e", "y=160e", "direct proportion"],
          },
          {
            point: "Interpret 160 as the exchange rate of 160 Yen per Euro",
            keywords: ["yen per euro", "exchange rate", "160 yen"],
          },
          {
            point: "Solve 160E = 10400 to find 65 Euros",
            keywords: ["65 euros", "e = 65", "65"],
          },
        ],
        commonError:
          "Multiplying {{10400}} by {{160}} instead of dividing by {{160}} when converting from the vertical axis back to the horizontal axis.",
      },
      {
        id: "linear-graphs-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "inequality-regions",
        marks: 4,
        question:
          "A shaded region {{R}} is a right-angled triangle with vertices {{(0, 0)}}, {{(6, 0)}}, and {{(0, 4)}}. The horizontal and vertical edges are **solid**, while the slanted hypotenuse is **dashed**. Find the three inequalities that define {{R}} and calculate the area of {{R}}.",
        hints: [
          "The solid edges along the axes give {{x >= 0}} and {{y >= 0}}.",
          "Find the equation of the slanted boundary through {{(0, 4)}} and {{(6, 0)}}.",
          "Test an interior point like {{(1, 1)}} to pick the strict inequality sign, then compute {{1/2 * \"base\" * \"height\"}}.",
        ],
        modelAnswer:
          "The solid vertical and horizontal axis edges give x ≥ 0 and y ≥ 0. The slanted boundary passes through (0, 4) and (6, 0), so its gradient is (0 − 4) / (6 − 0) = −2/3 and its equation is y = −2/3 x + 4 (or 2x + 3y = 12). Testing interior point (1, 1) gives 2(1) + 3(1) = 5 < 12; since the slanted edge is dashed, the third inequality is 2x + 3y < 12 (or y < −2/3 x + 4). The right-angled triangle has base 6 and height 4, so its area is 1/2 × 6 × 4 = 12 square units.",
        markScheme: [
          {
            point: "Write x ≥ 0 and y ≥ 0 for the two solid axis boundaries",
            keywords: ["x >= 0", "x ≥ 0", "y >= 0", "y ≥ 0"],
          },
          {
            point: "Find the equation of the slanted edge: y = −2/3 x + 4 or 2x + 3y = 12",
            keywords: ["-2/3 x + 4", "-2/3x + 4", "2x + 3y = 12", "-2/3"],
          },
          {
            point: "Write the strict inequality 2x + 3y < 12 (or y < −2/3 x + 4) for the dashed edge",
            keywords: ["2x + 3y < 12", "y < -2/3 x + 4", "y < -2/3x + 4"],
          },
          {
            point: "Calculate the area as 1/2 × 6 × 4 = 12 square units",
            keywords: ["12 square units", "= 12", "area is 12"],
          },
        ],
        commonError:
          "Using {{<=}} instead of {{<}} for the dashed hypotenuse, or forgetting the factor of {{1/2}} in the triangle area formula to get {{24}}.",
      },
      {
        id: "linear-graphs-p4-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "explicit-implicit-graphs",
        marks: 4,
        question:
          "Find the coordinates of all three vertices of the triangle enclosed by the lines {{y = 1}}, {{y = 3x - 2}}, and {{x + y = 10}}, and calculate the area of this triangle.",
        hints: [
          "Find the two bottom vertices by substituting {{y = 1}} into {{y = 3x - 2}} and into {{x + y = 10}}.",
          "Find the top vertex by solving {{y = 3x - 2}} and {{x + y = 10}} simultaneously.",
          "Remember the horizontal base lies on {{y = 1}}, NOT on the {{x}}-axis, when measuring the triangle's height!",
        ],
        modelAnswer:
          "Intersecting y = 1 with y = 3x − 2 gives 3x = 3, so x = 1 and vertex A is (1, 1). Intersecting y = 1 with x + y = 10 gives x = 9 and vertex B is (9, 1). Solving y = 3x − 2 and x + y = 10 simultaneously gives x + (3x − 2) = 10 → 4x = 12 → x = 3 and y = 7, so vertex C is (3, 7). The horizontal base AB runs from x = 1 to x = 9 (base = 8 units), and the vertical height from y = 1 up to y = 7 is 7 − 1 = 6 units, giving area = 1/2 × 8 × 6 = 24 square units.",
        markScheme: [
          {
            point: "Find both vertices on y = 1: (1, 1) and (9, 1)",
            keywords: ["(1, 1)", "(9, 1)", "(1,1)", "(9,1)"],
          },
          {
            point: "Solve simultaneously to find the top vertex (3, 7)",
            keywords: ["(3, 7)", "(3,7)", "4x = 12"],
          },
          {
            point: "Calculate horizontal base = 8 units and vertical height = 6 units",
            keywords: ["base = 8", "height = 6", "7 - 1 = 6", "8 units"],
          },
          {
            point: "Calculate triangle area = 1/2 × 8 × 6 = 24 square units",
            keywords: ["24 square units", "= 24", "area = 24"],
          },
        ],
        commonError:
          "Taking {{y = 7}} as the triangle's height instead of subtracting the base line {{y = 1}} (height {{= 6}}), or taking {{x = 9}} as the base instead of {{9 - 1 = 8}}.",
      },
      {
        id: "linear-graphs-p4-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        marks: 4,
        question:
          "A catering company's total bill is a linear function of the number of guests. Catering for {{20}} guests costs {{£490}}, and catering for {{50}} guests costs {{£1030}}. Find the linear cost equation {{C = mn + c}}, interpret both constants in context, and calculate the maximum number of guests that can be hosted on a budget of {{£760}}.",
        hints: [
          "Calculate the per-guest rate (gradient {{m}}) from the two points {{(20, 490)}} and {{(50, 1030)}}.",
          "Substitute {{m}} and {{(20, 490)}} into {{C = mn + c}} to find the fixed fee {{c}}.",
          "Set {{C = 760}} and solve for {{n}} — remember to subtract the fixed fee before dividing!",
        ],
        modelAnswer:
          "Gradient m = (1030 − 490) / (50 − 20) = 540 / 30 = 18. Substituting (20, 490) into C = 18n + c gives 490 = 360 + c, so c = 130 and the equation is C = 18n + 130. In context, £130 is the fixed booking/setup charge regardless of guest numbers, and £18 is the additional catering cost per guest. For a budget of £760: 18n + 130 = 760 → 18n = 630 → n = 35, so at most 35 guests can be hosted.",
        markScheme: [
          {
            point: "Find the gradient m = 540 / 30 = 18",
            keywords: ["540 / 30", "540/30", "= 18", "m = 18"],
          },
          {
            point: "Find the fixed fee c = 130 and state equation C = 18n + 130",
            keywords: ["c = 18n + 130", "c=18n+130", "c = 130"],
          },
          {
            point: "Interpret £130 as fixed charge and £18 as cost per guest with units",
            keywords: ["fixed", "per guest", "£130", "£18"],
          },
          {
            point: "Solve 18n + 130 = 760 to find a maximum of 35 guests",
            keywords: ["35 guests", "n = 35", "18n = 630"],
          },
        ],
        commonError:
          "Dividing {{760}} directly by {{18}} without subtracting the {{£130}} fixed charge first, or assuming direct proportion with zero fixed fee.",
      },
      {
        id: "linear-graphs-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        marks: 4,
        question:
          "The straight line {{ax + by = 36}} passes through {{(4, 3)}} and is parallel to the line joining {{(1, 5)}} and {{(5, -1)}}. Find the exact values of {{a}} and {{b}}.",
        hints: [
          "Calculate the gradient of the line through {{(1, 5)}} and {{(5, -1)}}.",
          "Find the explicit equation {{y = mx + c}} of the parallel line passing through {{(4, 3)}}.",
          "Convert that equation into implicit form and scale every term so the right-hand side equals {{36}}.",
        ],
        modelAnswer:
          "The gradient of the line through (1, 5) and (5, −1) is m = (−1 − 5) / (5 − 1) = −6 / 4 = −3/2. Since the required line is parallel and passes through (4, 3), substituting into y = −3/2 x + c gives 3 = −6 + c, so c = 9 and y = −3/2 x + 9. Multiplying by 2 and rearranging yields 3x + 2y = 18. Scaling every term by 2 so the constant matches 36 gives 6x + 4y = 36, therefore a = 6 and b = 4.",
        markScheme: [
          {
            point: "Calculate the parallel gradient m = −6 / 4 = −3/2 (or −1.5)",
            keywords: ["-3/2", "-1.5", "-6 / 4", "-6/4"],
          },
          {
            point: "Find the equation of the line through (4, 3): y = −3/2 x + 9 (or equivalent relationship)",
            keywords: ["c = 9", "y = -3/2 x + 9", "y = -1.5x + 9", "4a + 3b = 36"],
          },
          {
            point: "Convert to implicit form 3x + 2y = 18 and scale to right-hand side 36 (6x + 4y = 36)",
            keywords: ["3x + 2y = 18", "6x + 4y = 36"],
          },
          {
            point: "State the exact final values a = 6 and b = 4",
            keywords: ["a = 6", "b = 4"],
          },
        ],
        commonError:
          "Stopping at {{3x + 2y = 18}} and writing {{a = 3, b = 2}} without scaling the equation so the constant term equals {{36}}.",
      },
      {
        id: "linear-graphs-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        marks: 5,
        question:
          "A feasible region {{R}} is defined by {{x >= 0}}, {{y >= 0}}, {{x <= 5}}, and {{x + y <= 7}}. Find the coordinates of all four corners of {{R}}, determine the **maximum** possible value of {{3x + 2y}} inside {{R}}, and calculate the area of {{R}}.",
        hints: [
          "Find where the boundary lines {{x = 0}}, {{y = 0}}, {{x = 5}}, and {{x + y = 7}} intersect to get the four corners.",
          "Remember that {{(5, 7)}} is NOT a corner because {{5 + 7 = 12}} violates {{x + y <= 7}} — find {{y}} when {{x = 5}} on {{x + y = 7}}.",
          "Test {{3x + 2y}} at every corner, and recognise that {{R}} is a trapezium with vertical parallel sides.",
        ],
        modelAnswer:
          "The four corners of R are (0, 0), (5, 0), (5, 2) (where x = 5 meets x + y = 7), and (0, 7). Testing 3x + 2y at each corner gives: 0 at (0, 0); 15 at (5, 0); 3(5) + 2(2) = 19 at (5, 2); and 3(0) + 2(7) = 14 at (0, 7). Therefore the maximum value of 3x + 2y is 19, achieved at (5, 2). Geometrically, R is a trapezium of width 5 with vertical parallel sides of lengths 7 (along x = 0) and 2 (along x = 5), so its area is 1/2 × (7 + 2) × 5 = 22.5 square units.",
        markScheme: [
          {
            point: "Identify all four vertices accurately: (0, 0), (5, 0), (5, 2), and (0, 7)",
            keywords: ["(5, 2)", "(0, 7)", "(5, 0)", "(5,2)"],
          },
          {
            point: "Evaluate 3x + 2y at the relevant corners (15, 19, and 14)",
            keywords: ["15 at", "14 at", "3(5) + 2(2)", "15 + 4"],
          },
          {
            point: "State the maximum value is 19 at the corner (5, 2)",
            keywords: ["is 19", "= 19", "19, achieved"],
          },
          {
            point: "Identify R as a trapezium with parallel sides 7 and 2 and width 5 (or split rectangle + triangle)",
            keywords: ["trapezium", "7 + 2", "parallel sides", "24.5 - 2"],
          },
          {
            point: "Calculate the area accurately as 22.5 square units",
            keywords: ["22.5", "45/2"],
          },
        ],
        commonError:
          "Assuming the maximum occurs at {{(0, 7)}} because {{7}} is the tallest coordinate, or mistakenly using {{(5, 7)}} even though it violates {{x + y <= 7}}.",
      },
      {
        id: "linear-graphs-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        marks: 5,
        question:
          "At 09:00, Boat A is at a harbour ({{0}} km) and sails straight out at {{18}} km/h. At the exact same moment, Boat B is {{42}} km out along the same straight channel and sails back toward the harbour at {{12}} km/h. Write distance–time equations for both boats (with {{t}} in hours after 09:00), find the exact time and distance from the harbour where they pass each other, and verify both equations at that point.",
        hints: [
          "Boat A sails away from the harbour (positive gradient), whereas Boat B returns toward the harbour (negative gradient!).",
          "Set the two expressions for distance {{d}} equal to solve for {{t}} in hours.",
          "Convert the decimal part of {{t}} into minutes by multiplying by {{60}} (remember {{0.4}} hours is NOT {{40}} minutes!), then check {{d}} in both equations.",
        ],
        modelAnswer:
          "Boat A starts at 0 km and moves outward at 18 km/h, so d = 18t. Boat B starts at 42 km and returns toward the harbour at 12 km/h, giving a negative gradient: d = 42 − 12t. They pass when 18t = 42 − 12t, so 30t = 42 and t = 42 / 30 = 1.4 hours. Since 0.4 × 60 = 24 minutes, 1.4 hours is 1 hour 24 minutes, meaning they pass at 10:24. At t = 1.4, Boat A is at d = 18(1.4) = 25.2 km, and verifying with Boat B gives d = 42 − 12(1.4) = 42 − 16.8 = 25.2 km, confirming they meet 25.2 km from the harbour.",
        markScheme: [
          {
            point: "Write Boat A's equation correctly as d = 18t",
            keywords: ["d = 18t", "d=18t"],
          },
          {
            point: "Write Boat B's equation correctly with a negative gradient: d = 42 − 12t",
            keywords: ["d = 42 - 12t", "d=42-12t", "42 - 12t"],
          },
          {
            point: "Solve 18t = 42 − 12t to obtain t = 1.4 hours (or 7/5 hours)",
            keywords: ["30t = 42", "1.4 hours", "t = 1.4", "7/5"],
          },
          {
            point: "Convert 1.4 hours into 1 hour 24 minutes and state the passing time 10:24",
            keywords: ["10:24", "24 minutes"],
          },
          {
            point: "Find the meeting distance 25.2 km and verify in both equations",
            keywords: ["25.2 km", "25.2", "42 - 16.8"],
          },
        ],
        commonError:
          "Writing {{d = 42 + 12t}} instead of {{42 - 12t}} for the returning boat, or converting {{1.4}} hours into {{1}} hour {{40}} minutes (10:40) instead of {{1}} hour {{24}} minutes (10:24).",
      },
    ],
  },
];
