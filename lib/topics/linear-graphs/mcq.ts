import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "linear-graphs-m1",
    title: "MCQ Paper 1 — Plotting, Gradients & Regions Basics",
    questions: [
      {
        id: "linear-graphs-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "explicit-implicit-graphs",
        question: "Find the value of {{y}} on the line {{y = 3x - 4}} when {{x = -2}}.",
        options: ["−10", "−2", "2", "10"],
        answerIndex: 0,
        hints: [
          "Substitute {{x = -2}} carefully into {{3x - 4}}.",
          "Remember that {{3 * (-2) = -6}}, then subtract {{4}}.",
        ],
        explanation:
          "Substituting {{x = -2}} gives {{y = 3(-2) - 4 = -6 - 4 = -10}}. Getting {{2}} comes from forgetting the minus sign on {{3(-2)}}, and getting {{-2}} comes from adding {{4}} instead of subtracting {{4}}.",
      },
      {
        id: "linear-graphs-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "explicit-implicit-graphs",
        question: "Which of these equations represents a **vertical** straight line?",
        options: ["{{y = -3}}", "{{x = -3}}", "{{y = -3x}}", "{{x + y = -3}}"],
        answerIndex: 1,
        hints: [
          "Every point on a vertical line has the exact same {{x}}-coordinate.",
          "Think of HOY–VUX: Vertical lines have equation {{x = k}}.",
        ],
        explanation:
          "On {{x = -3}}, every point has {{x}}-coordinate {{-3}} (such as {{(-3, 0), (-3, 2), (-3, 5)}}), which forms a vertical line. By contrast, {{y = -3}} is a horizontal line.",
      },
      {
        id: "linear-graphs-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "What are the coordinates of the **{{x}}-intercept** of the implicit line {{4x + 5y = 20}}?",
        options: ["(0, 4)", "(4, 0)", "(5, 0)", "(0, 5)"],
        answerIndex: 2,
        hints: [
          "Every point on the {{x}}-axis has {{y = 0}}.",
          "Cover up the {{5y}} term to solve {{4x = 20}}.",
        ],
        explanation:
          "Setting {{y = 0}} gives {{4x = 20}}, so {{x = 5}}, giving the {{x}}-intercept {{(5, 0)}}. The point {{(0, 4)}} is the {{y}}-intercept, not the {{x}}-intercept.",
      },
      {
        id: "linear-graphs-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "Which coordinate point lies on the straight line {{y = 2x + 5}}?",
        options: ["(3, 1)", "(2, 7)", "(−2, 9)", "(−3, −1)"],
        answerIndex: 3,
        hints: [
          "Substitute each point's {{x}}-coordinate into {{2x + 5}}.",
          "Check which point produces a result equal to its {{y}}-coordinate.",
        ],
        explanation:
          "For {{(-3, -1)}}: {{y = 2(-3) + 5 = -6 + 5 = -1}}, which matches! For {{(2, 7)}}, {{2(2) + 5 = 9 != 7}}, so it does not lie on the line.",
      },
      {
        id: "linear-graphs-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "equation-of-a-line",
        question: "State the gradient {{m}} and {{y}}-intercept {{c}} of the line {{y = 7 - 2x}}.",
        options: ["{{m = -2, c = 7}}", "{{m = 7, c = -2}}", "{{m = 2, c = 7}}", "{{m = -7, c = 2}}"],
        answerIndex: 0,
        hints: [
          "Rewrite the equation in the standard order {{y = mx + c}}.",
          "The gradient {{m}} is ALWAYS the coefficient multiplying {{x}}, including its sign.",
        ],
        explanation:
          "Rewriting {{y = 7 - 2x}} as {{y = -2x + 7}} shows {{m = -2}} and {{c = 7}}. Picking {{m = 7}} happens when you read the first number instead of the coefficient of {{x}}.",
      },
      {
        id: "linear-graphs-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "Calculate the gradient of the straight line joining {{(2, 3)}} and {{(6, 15)}}.",
        options: ["{{1/3}}", "3", "4", "−3"],
        answerIndex: 1,
        hints: [
          "Use {{m = (y_2 - y_1) / (x_2 - x_1)}} with vertical change on top.",
          "Compute {{(15 - 3) / (6 - 2)}}.",
        ],
        explanation:
          "{{m = (15 - 3) / (6 - 2) = 12 / 4 = 3}}. Getting {{1/3}} comes from flipping the formula upside down to run/rise instead of rise/run.",
      },
      {
        id: "linear-graphs-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "What is the gradient of the straight line {{3y = 12x - 9}}?",
        options: ["12", "−3", "4", "−9"],
        answerIndex: 2,
        hints: [
          "You cannot read {{m}} until {{y}} is completely on its own.",
          "Divide every term in {{3y = 12x - 9}} by {{3}}.",
        ],
        explanation:
          "Dividing every term by {{3}} gives {{y = 4x - 3}}, so the gradient is {{4}}. Reading {{12}} skips the vital step of isolating single {{y}}.",
      },
      {
        id: "linear-graphs-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "Which line is **parallel** to {{y = 5x - 1}}?",
        options: ["{{y = -5x - 1}}", "{{y = 5 - x}}", "{{y = 1/5 x - 1}}", "{{2y = 10x + 7}}"],
        answerIndex: 3,
        hints: [
          "Parallel lines must have the exact same gradient {{m = 5}}.",
          "Rearrange {{2y = 10x + 7}} by dividing both sides by {{2}}.",
        ],
        explanation:
          "Dividing {{2y = 10x + 7}} by {{2}} gives {{y = 5x + 3.5}}, which has gradient {{5}} — identical to {{y = 5x - 1}}. The other lines share the intercept {{-1}} or the digit {{5}}, not the gradient {{5}}.",
      },
      {
        id: "linear-graphs-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "gradients-intercepts-context",
        question: "A taxi fare {{C}} (in $) for a journey of {{d}} km is given by {{C = 2.5d + 3}}. What does the number {{3}} represent?",
        options: [
          "The fixed $3 flag-fall charge at 0 km",
          "The $3 charge added for every 1 km",
          "The 3 km distance before billing starts",
          "The total $3 discount on long journeys",
        ],
        answerIndex: 0,
        hints: [
          "Set {{d = 0}} km in the equation {{C = 2.5d + 3}}.",
          "The {{y}}-intercept represents the starting or fixed value when the horizontal variable is zero.",
        ],
        explanation:
          "When {{d = 0}}, {{C = 3}}, so {{3}} is the fixed $3 flag-fall (standing) charge before travelling any distance. The rate per km is the gradient {{2.5}}, not {{3}}.",
      },
      {
        id: "linear-graphs-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "On a distance–time graph, what does a **horizontal** line segment represent?",
        options: [
          "The object is moving at constant speed",
          "The object is completely stationary",
          "The object is returning to the start",
          "The object is accelerating steadily",
        ],
        answerIndex: 1,
        hints: [
          "What is the gradient of a horizontal line?",
          "On a distance–time graph, gradient equals speed.",
        ],
        explanation:
          "A horizontal segment has gradient {{0}}, meaning distance is not changing as time passes — so speed is {{0}} and the object is stationary. Constant non-zero speed is shown by a straight sloped line.",
      },
      {
        id: "linear-graphs-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A straight-line conversion graph passes through {{(0, 0)}} and {{(8, 5)}}, converting kilometres ({{x}}) to miles ({{y}}). How many miles is {{24}} km?",
        options: ["12 miles", "14 miles", "15 miles", "16 miles"],
        answerIndex: 2,
        hints: [
          "Since the line passes through {{(0, 0)}}, miles and km are in direct proportion.",
          "Compare {{24}} km to {{8}} km — multiply {{5}} miles by the same scale factor.",
        ],
        explanation:
          "The gradient is {{5/8}} miles per km (or simply note {{24 = 3 * 8}}), so {{24}} km {{= 3 * 5 = 15}} miles.",
      },
      {
        id: "linear-graphs-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "inequality-regions",
        question: "How should the boundary line {{y = 2x + 1}} be drawn when plotting the inequality region {{y < 2x + 1}}?",
        options: [
          "A solid line with boundary points included",
          "A solid line with boundary points excluded",
          "A dashed line with boundary points included",
          "A dashed line with boundary points excluded",
        ],
        answerIndex: 3,
        hints: [
          "Check whether {{<}} allows 'or equal to'.",
          "Strict inequalities ({{<, >}}) exclude points on the line.",
        ],
        explanation:
          "Because {{<}} is a strict inequality, points lying directly on {{y = 2x + 1}} do not satisfy {{y < 2x + 1}}, so the boundary is drawn as a **dashed** line with boundary points excluded.",
      },
      {
        id: "linear-graphs-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Which coordinate point satisfies the inequality {{2x + y > 7}}?",
        options: ["(3, 2)", "(2, 3)", "(1, 4)", "(4, −2)"],
        answerIndex: 0,
        hints: [
          "Substitute each {{(x, y)}} into {{2x + y}}.",
          "Remember {{>}} means strictly greater than {{7}} — equalling {{7}} is not enough!",
        ],
        explanation:
          "For {{(3, 2)}}: {{2(3) + 2 = 8 > 7}} ✓. Watch out for {{(2, 3)}}: {{2(2) + 3 = 7}}, which fails the strict {{>}} sign.",
      },
      {
        id: "linear-graphs-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Which inequality describes the region to the **left** of and **including** the vertical line through {{(-2, 0)}}?",
        options: ["{{y <= -2}}", "{{x <= -2}}", "{{x < -2}}", "{{x >= -2}}"],
        answerIndex: 1,
        hints: [
          "A vertical line through {{(-2, 0)}} has equation {{x = -2}}.",
          "'To the left' means smaller {{x}}-values, and 'including' means use {{<=}}.",
        ],
        explanation:
          "The vertical boundary is {{x = -2}}. Points to the left have {{x}}-coordinates less than {{-2}}, and including the boundary gives {{x <= -2}}.",
      },
      {
        id: "linear-graphs-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "A straight line has gradient {{-3}} and crosses the {{y}}-axis at {{(0, 4)}}. What is its equation?",
        options: ["{{y = 4x - 3}}", "{{y = 3x + 4}}", "{{y = -3x + 4}}", "{{y = -3x - 4}}"],
        answerIndex: 2,
        hints: [
          "Use {{y = mx + c}} where {{m}} is the gradient and {{c}} is the {{y}}-intercept.",
          "Substitute {{m = -3}} and {{c = 4}}.",
        ],
        explanation:
          "Substituting {{m = -3}} and {{c = 4}} into {{y = mx + c}} gives {{y = -3x + 4}}. Writing {{y = 4x - 3}} swaps {{m}} and {{c}}.",
      },
      {
        id: "linear-graphs-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "explicit-implicit-graphs",
        question: "Why is it best practice to plot at least **three** points rather than just two when drawing a straight-line graph?",
        options: [
          "Three points are needed to find the y-intercept",
          "Two points cannot define a single straight line",
          "Three points guarantee the line passes through (0, 0)",
          "The third point acts as a check for arithmetic slips",
        ],
        answerIndex: 3,
        hints: [
          "Any two distinct points already determine a unique straight line.",
          "Think about what happens if you make a calculation error on one point when you only plot two.",
        ],
        explanation:
          "Two points always join to form a line even if one is wrong, so plotting a third point acts as a built-in error detector — if the three points do not line up along one ruler edge, you catch an arithmetic slip immediately. Claiming two points cannot define a line confuses geometry with error checking.",
      },
      {
        id: "linear-graphs-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "A straight line slopes **downhill** from left to right and crosses the {{y}}-axis below the origin. Which equation could describe this line?",
        options: ["{{y = -2x - 5}}", "{{y = 2x - 5}}", "{{y = -2x + 5}}", "{{y = 5x - 2}}"],
        answerIndex: 0,
        hints: [
          "Downhill from left to right means the gradient {{m}} is negative.",
          "Crossing the {{y}}-axis below the origin means the {{y}}-intercept {{c}} is negative.",
        ],
        explanation:
          "A line sloping downhill has a negative gradient ({{m < 0}}) and crossing below the origin means a negative {{y}}-intercept ({{c < 0}}), which matches {{y = -2x - 5}}. Choosing {{y = -2x + 5}} gets the downhill slope right but puts the {{y}}-intercept above the origin.",
      },
      {
        id: "linear-graphs-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A gym membership graph plots total cost {{C}} (in £) on the vertical axis against months {{m}} on the horizontal axis. What are the units of the graph's gradient?",
        options: ["months per £", "£ multiplied by months", "£ per month", "£ only"],
        answerIndex: 2,
        hints: [
          "Gradient is always change in vertical quantity divided by change in horizontal quantity.",
          "Divide the vertical axis unit (£) by the horizontal axis unit (months).",
        ],
        explanation:
          "Because gradient equals vertical change divided by horizontal change, its unit is always (vertical unit) per (horizontal unit), which here is £ per month. Choosing £ only describes the {{y}}-intercept (joining fee), while months per £ reverses the fraction.",
      },
      {
        id: "linear-graphs-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Which inequality describes the region strictly **above** the horizontal line through {{(0, 3)}}?",
        options: ["{{x > 3}}", "{{y >= 3}}", "{{y < 3}}", "{{y > 3}}"],
        answerIndex: 3,
        hints: [
          "A horizontal line through {{(0, 3)}} has equation {{y = 3}}.",
          "'Strictly above' means greater than {{3}} without including the boundary line.",
        ],
        explanation:
          "The horizontal boundary through {{(0, 3)}} is {{y = 3}}, and points strictly above it have {{y}}-coordinates strictly greater than {{3}}, giving {{y > 3}}. Picking {{y >= 3}} mistakenly includes the boundary line, while {{x > 3}} describes the region right of a vertical line.",
      },
      {
        id: "linear-graphs-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "A student completes a table of values for {{y = 4 - x}} and writes the coordinates {{(-2, 6)}}, {{(0, 4)}}, {{(3, 7)}}, and {{(5, -1)}}. Which point is **incorrect**?",
        options: ["(−2, 6)", "(3, 7)", "(0, 4)", "(5, −1)"],
        answerIndex: 1,
        hints: [
          "Substitute each {{x}}-coordinate into {{4 - x}} and compare with the given {{y}}-value.",
          "Check {{x = 3}}: compute {{4 - 3}} carefully.",
        ],
        explanation:
          "When {{x = 3}}, {{y = 4 - 3 = 1}}, not {{7}}, so {{(3, 7)}} is incorrect (it comes from adding {{4 + 3}} instead of subtracting). Watch out for {{(-2, 6)}}: it IS correct because {{4 - (-2) = 4 + 2 = 6}}.",
      },
    ],
  },
  {
    id: "linear-graphs-m2",
    title: "MCQ Paper 2 — Finding Equations, Real-Life Rates & Regions",
    questions: [
      {
        id: "linear-graphs-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "Find the {{y}}-intercept of the implicit line {{3x - 4y = 24}}.",
        options: ["(0, 6)", "(8, 0)", "(0, −8)", "(0, −6)"],
        answerIndex: 3,
        hints: [
          "On the {{y}}-axis, {{x = 0}}.",
          "Watch the minus sign when covering up {{3x}}: you are left with {{-4y = 24}}.",
        ],
        explanation:
          "Setting {{x = 0}} gives {{-4y = 24}}, so {{y = -6}} and the {{y}}-intercept is {{(0, -6)}}. Getting {{(0, 6)}} forgets the negative sign in front of {{4y}}.",
      },
      {
        id: "linear-graphs-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "Calculate the gradient of the line through {{(-3, 5)}} and {{(1, -7)}}.",
        options: ["−3", "3", "−1", "{{-1/3}}"],
        answerIndex: 0,
        hints: [
          "Compute {{m = (-7 - 5) / (1 - (-3))}}.",
          "Be careful with double negatives: {{1 - (-3) = 1 + 3 = 4}}.",
        ],
        explanation:
          "{{m = (-7 - 5) / (1 - (-3)) = -12 / 4 = -3}}. Getting {{3}} comes from subtracting in opposite orders top and bottom.",
      },
      {
        id: "linear-graphs-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "A line has gradient {{2}} and passes through {{(3, 11)}}. What is its equation?",
        options: ["{{y = 2x + 11}}", "{{y = 2x + 5}}", "{{y = 2x - 5}}", "{{y = 3x + 2}}"],
        answerIndex: 1,
        hints: [
          "Start with {{y = 2x + c}}.",
          "Substitute {{x = 3}} and {{y = 11}} to solve for {{c}}.",
        ],
        explanation:
          "Substituting {{(3, 11)}} into {{y = 2x + c}} gives {{11 = 6 + c}}, so {{c = 5}} and the line is {{y = 2x + 5}}. Writing {{y = 2x + 11}} mistakes the point's {{y}}-value for the {{y}}-intercept.",
      },
      {
        id: "linear-graphs-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "Find the equation of the straight line passing through {{(0, -2)}} and {{(4, 6)}}.",
        options: ["{{y = 4x - 2}}", "{{y = -2x + 6}}", "{{y = 2x - 2}}", "{{y = 2x + 6}}"],
        answerIndex: 2,
        hints: [
          "Notice that {{(0, -2)}} immediately tells you {{c = -2}}.",
          "Find the gradient {{m = (6 - (-2)) / (4 - 0)}}.",
        ],
        explanation:
          "Gradient {{m = (6 - (-2)) / (4 - 0) = 8 / 4 = 2}} and {{y}}-intercept {{c = -2}}, giving {{y = 2x - 2}}.",
      },
      {
        id: "linear-graphs-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "Which pair of equations represents two **parallel** straight lines?",
        options: [
          "{{y = 3x + 2}} and {{3y = x + 6}}",
          "{{2x + y = 5}} and {{y = 2x - 1}}",
          "{{y = 4x - 3}} and {{y = -4x - 3}}",
          "{{4x - 2y = 6}} and {{y = 2x + 9}}",
        ],
        answerIndex: 3,
        hints: [
          "Rearrange each implicit equation into {{y = mx + c}} to read its true gradient.",
          "Check {{4x - 2y = 6}}: move {{-2y}} to get {{2y = 4x - 6}}.",
        ],
        explanation:
          "Rearranging {{4x - 2y = 6}} gives {{2y = 4x - 6}}, so {{y = 2x - 3}}, which shares gradient {{m = 2}} with {{y = 2x + 9}}. In {{2x + y = 5}}, the gradient is {{-2}}, not {{2}}.",
      },
      {
        id: "linear-graphs-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "At what coordinates does the line {{y = 3x - 12}} cross the **{{x}}-axis**?",
        options: ["(4, 0)", "(0, 4)", "(0, −12)", "(−4, 0)"],
        answerIndex: 0,
        hints: [
          "Every point on the {{x}}-axis has {{y = 0}}.",
          "Solve {{0 = 3x - 12}} for {{x}}.",
        ],
        explanation:
          "Setting {{y = 0}} gives {{3x = 12}}, so {{x = 4}} and the crossing point is {{(4, 0)}}. The point {{(0, -12)}} is the {{y}}-intercept.",
      },
      {
        id: "linear-graphs-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "The volume {{V}} (litres) of water in a tank after {{t}} minutes is {{V = 500 - 20t}}. What does the gradient {{-20}} mean?",
        options: [
          "The tank starts with 20 litres remaining",
          "The tank drains by 20 litres every minute",
          "The tank fills by 20 litres every minute",
          "The tank empties completely in 20 minutes",
        ],
        answerIndex: 1,
        hints: [
          "The gradient has units of (vertical unit) per (horizontal unit) = litres per minute.",
          "A negative gradient means the volume is decreasing over time.",
        ],
        explanation:
          "The gradient {{-20}} means the volume decreases (drains) at a constant rate of {{20}} litres per minute. Note it actually empties after {{500 / 20 = 25}} minutes.",
      },
      {
        id: "linear-graphs-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A runner's distance–time graph is a straight line from {{(0, 0)}} to {{(1.5, 18)}}, where time is in hours and distance is in km. What is the runner's constant speed?",
        options: ["9 km/h", "10 km/h", "12 km/h", "27 km/h"],
        answerIndex: 2,
        hints: [
          "Speed equals the gradient of a distance–time graph: distance ÷ time.",
          "Calculate {{18 / 1.5}} (equivalent to {{36 / 3}}).",
        ],
        explanation:
          "Gradient {{= (18 - 0) / (1.5 - 0) = 18 / 1.5 = 12}} km/h. Multiplying {{18 * 1.5 = 27}} uses the formula backwards.",
      },
      {
        id: "linear-graphs-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "Electrician A charges {{C = 30h + 50}} and Electrician B charges {{C = 40h + 20}} (in £, for {{h}} hours). For how many hours do both electricians charge the exact same total?",
        options: ["2 hours", "2.5 hours", "3.5 hours", "3 hours"],
        answerIndex: 3,
        hints: [
          "The same cost corresponds to the intersection of the two graphs.",
          "Set {{30h + 50 = 40h + 20}} and solve for {{h}}.",
        ],
        explanation:
          "Setting {{30h + 50 = 40h + 20}} gives {{30 = 10h}}, so {{h = 3}} hours (both cost £140 at {{h = 3}}).",
      },
      {
        id: "linear-graphs-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A cyclist rides {{20}} km away from home in {{1}} hour, rests for {{30}} minutes, then rides straight back home in {{1}} hour. What is the gradient of the return section on the distance–time graph?",
        options: ["−20 km/h", "20 km/h", "−10 km/h", "0 km/h"],
        answerIndex: 0,
        hints: [
          "On the return journey, distance from home drops from {{20}} km down to {{0}} km.",
          "Divide the change in distance ({{0 - 20 = -20}} km) by the time taken ({{1}} hour).",
        ],
        explanation:
          "Because distance decreases by {{20}} km over {{1}} hour, the gradient is {{-20 / 1 = -20}} km/h (the minus sign indicates moving back toward home).",
      },
      {
        id: "linear-graphs-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Substituting the test point {{(0, 0)}} into {{3x + 2y <= 12}} produces {{0 <= 12}}, which is true. What does this tell you?",
        options: [
          "The boundary line must be drawn dashed",
          "The wanted region includes the origin side",
          "The wanted region excludes the origin side",
          "The boundary line passes through the origin",
        ],
        answerIndex: 1,
        hints: [
          "A test point that makes the inequality TRUE lies inside the wanted region.",
          "The origin is {{(0, 0)}}.",
        ],
        explanation:
          "Because {{(0, 0)}} satisfies {{3x + 2y <= 12}}, the entire half-plane containing the origin {{(0, 0)}} is the wanted region (with a solid boundary because of {{<=}}).",
      },
      {
        id: "linear-graphs-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Which inequality is equivalent to {{2x - y < 6}} when rearranged with {{y}} as the subject?",
        options: ["{{y < 2x - 6}}", "{{y <= 2x - 6}}", "{{y > 2x - 6}}", "{{y > 6 - 2x}}"],
        answerIndex: 2,
        hints: [
          "Add {{y}} to both sides first to make {{y}} positive: {{2x < y + 6}}.",
          "Now subtract {{6}} from both sides, or remember to flip {{<}} to {{>}} if you divide by {{-1}}.",
        ],
        explanation:
          "Adding {{y}} and subtracting {{6}} gives {{2x - 6 < y}}, which reads {{y > 2x - 6}}. Writing {{y < 2x - 6}} forgets to reverse the inequality sign when clearing the minus on {{-y}}.",
      },
      {
        id: "linear-graphs-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "How many integer coordinate points {{(x, y)}} satisfy BOTH {{1 <= x <= 3}} and {{2 < y <= 4}}?",
        options: ["9", "4", "8", "6"],
        answerIndex: 3,
        hints: [
          "List the valid integers for {{x}} first, then the valid integers for {{y}}.",
          "Watch the strict inequality {{2 < y}}: {{y = 2}} is NOT included!",
        ],
        explanation:
          "Valid {{x}}-integers are {{1, 2, 3}} ({{3}} choices) and valid {{y}}-integers are {{3, 4}} ({{2}} choices, since {{y > 2}} excludes {{2}}). That gives {{3 * 2 = 6}} integer points.",
      },
      {
        id: "linear-graphs-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "Find the equation of the straight line with gradient {{1/2}} passing through {{(-4, 3)}}.",
        options: ["{{y = 1/2 x + 5}}", "{{y = 1/2 x + 1}}", "{{y = 1/2 x - 1}}", "{{y = 2x + 11}}"],
        answerIndex: 0,
        hints: [
          "Write {{y = 1/2 x + c}} and substitute {{x = -4, y = 3}}.",
          "Calculate {{1/2 * (-4) = -2}}, then solve {{3 = -2 + c}}.",
        ],
        explanation:
          "Substituting {{(-4, 3)}} into {{y = 1/2 x + c}} gives {{3 = -2 + c}}, so {{c = 5}} and the equation is {{y = 1/2 x + 5}}. Getting {{c = 1}} comes from forgetting the minus sign in {{-4}}.",
      },
      {
        id: "linear-graphs-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "Which point lies inside the region defined by ALL three inequalities {{x > 1}}, {{y <= 4}}, and {{x + y < 6}}?",
        options: ["(1, 3)", "(2, 3)", "(2, 4)", "(3, 3)"],
        answerIndex: 1,
        hints: [
          "Check every point against ALL three inequalities — one failure rules it out.",
          "Pay close attention to strict signs ({{>}} and {{<}}): equality fails!",
        ],
        explanation:
          "For {{(2, 3)}}: {{2 > 1}} ✓, {{3 <= 4}} ✓, and {{2 + 3 = 5 < 6}} ✓. Note {{(1, 3)}} fails {{x > 1}}, while {{(2, 4)}} and {{(3, 3)}} both sum to {{6}}, failing {{x + y < 6}}.",
      },
      {
        id: "linear-graphs-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "At what coordinates does the vertical line {{x = -2}} intersect the line {{y = 3x + 11}}?",
        options: ["(−2, 17)", "(5, −2)", "(−2, 5)", "(−2, 8)"],
        answerIndex: 2,
        hints: [
          "At the intersection, both equations hold at once, so {{x}} must equal {{-2}}.",
          "Substitute {{x = -2}} into {{y = 3x + 11}}, watching the negative sign.",
        ],
        explanation:
          "Substituting {{x = -2}} gives {{y = 3(-2) + 11 = -6 + 11 = 5}}, so the lines intersect at {{(-2, 5)}}. Getting {{(-2, 17)}} treats {{3(-2)}} as {{+6}}, and writing {{(5, -2)}} swaps the {{x}}- and {{y}}-coordinates.",
      },
      {
        id: "linear-graphs-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "On a coordinate grid, 1 vertical grid square represents {{5}} units and 1 horizontal grid square represents {{2}} units. A straight line goes up {{3}} squares for every {{1}} square right. What is its gradient?",
        options: ["7.5", "3", "1.5", "15"],
        answerIndex: 0,
        hints: [
          "Convert the grid squares into real axis units before dividing rise by run.",
          "True vertical rise is {{3 * 5 = 15}} units and true horizontal run is {{1 * 2 = 2}} units.",
        ],
        explanation:
          "Using the axis scales, rise {{= 3 * 5 = 15}} units and run {{= 1 * 2 = 2}} units, giving gradient {{m = 15 / 2 = 7.5}}. Answering {{3}} falls into the classic trap of counting raw grid squares ({{3 / 1}}) and ignoring the axis scales.",
      },
      {
        id: "linear-graphs-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A tablet battery starts at {{100%}} charge and drains steadily at {{8%}} per hour during video playback. After how many hours will the battery reach {{36%}}?",
        options: ["4.5 hours", "6 hours", "12.5 hours", "8 hours"],
        answerIndex: 3,
        hints: [
          "Model the remaining charge as {{B = 100 - 8t}}.",
          "Find how much charge is lost ({{100 - 36 = 64%}}), then divide by {{8%}} per hour.",
        ],
        explanation:
          "Setting {{100 - 8t = 36}} gives {{8t = 64}}, so {{t = 8}} hours. Choosing {{4.5}} hours mistakenly divides the remaining {{36%}} by {{8}} instead of the {{64%}} used up, while {{12.5}} hours is when the battery hits {{0%}}.",
      },
      {
        id: "linear-graphs-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "An exam question instructs you to leave the wanted region {{R}} **unshaded** and shade out all unwanted regions for {{y <= 2x - 1}}. Testing {{(0, 0)}} gives {{0 <= -1}}, which is false. What should you do?",
        options: [
          "Draw a dashed line and shade the origin side",
          "Draw a solid line and leave the origin side unshaded",
          "Draw a solid line and shade the origin side",
          "Draw a dashed line and shade away from the origin",
        ],
        answerIndex: 2,
        hints: [
          "Check whether {{<=}} requires a solid or dashed boundary line.",
          "Since {{(0, 0)}} is FALSE, the origin side is unwanted — and here you must shade the unwanted side!",
        ],
        explanation:
          "The inclusive sign {{<=}} requires a **solid** line, and because {{(0, 0)}} makes {{0 <= -1}} false, the origin side is unwanted — so shading out unwanted regions means shading the origin side. Leaving the origin side unshaded forgets that {{R}} is on the true side.",
      },
      {
        id: "linear-graphs-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "Which of these four straight lines is the **steepest**?",
        options: ["{{y = 3x + 12}}", "{{y = 5 - 4x}}", "{{2y = 7x - 1}}", "{{y = 2.5x + 20}}"],
        answerIndex: 1,
        hints: [
          "Write every line in the form {{y = mx + c}} to find its exact gradient {{m}}.",
          "Steepness depends on the size (magnitude) of {{m}}, ignoring whether it slopes uphill or downhill.",
        ],
        explanation:
          "The gradients are {{3}}, {{-4}}, {{3.5}} (from {{y = 3.5x - 0.5}}), and {{2.5}}. Steepness depends on the size of the gradient without its sign, and {{4}} is the largest, so {{y = 5 - 4x}} is steepest. Picking {{y = 2.5x + 20}} mistakes a large {{y}}-intercept for steepness, and picking {{2y = 7x - 1}} forgets to divide {{7}} by {{2}}.",
      },
    ],
  },
  {
    id: "linear-graphs-m3",
    title: "MCQ Paper 3 — Exam Mastery & Multi-Step Reasoning",
    questions: [
      {
        id: "linear-graphs-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "The straight line {{ax + 3y = 18}} passes through the point {{(2, 4)}}. Find the value of {{a}}.",
        options: ["2", "4", "3", "6"],
        answerIndex: 2,
        hints: [
          "Substitute {{x = 2}} and {{y = 4}} into {{ax + 3y = 18}}.",
          "Solve the resulting linear equation {{2a + 12 = 18}}.",
        ],
        explanation:
          "Substituting {{(2, 4)}} gives {{2a + 3(4) = 18}} → {{2a + 12 = 18}} → {{2a = 6}} → {{a = 3}}.",
      },
      {
        id: "linear-graphs-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "Find the equation of the straight line passing through {{(-1, -4)}} and {{(3, 8)}}.",
        options: ["{{y = 3x + 1}}", "{{y = 4x - 4}}", "{{y = 2x + 2}}", "{{y = 3x - 1}}"],
        answerIndex: 3,
        hints: [
          "First find the gradient: {{m = (8 - (-4)) / (3 - (-1))}}.",
          "Substitute {{m = 3}} and {{(3, 8)}} into {{y = mx + c}} to find {{c}}.",
        ],
        explanation:
          "Gradient {{m = (8 + 4) / (3 + 1) = 12 / 4 = 3}}. Using {{(3, 8)}}: {{8 = 3(3) + c}} → {{c = -1}}, giving {{y = 3x - 1}}. Check with {{(-1, -4)}}: {{3(-1) - 1 = -4}} ✓.",
      },
      {
        id: "linear-graphs-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "What is the gradient of the implicit straight line {{5x + 2y = 14}}?",
        options: ["−2.5", "2.5", "−5", "7"],
        answerIndex: 0,
        hints: [
          "Rearrange {{5x + 2y = 14}} to isolate {{y}}.",
          "Subtract {{5x}} to get {{2y = -5x + 14}}, then divide by {{2}}.",
        ],
        explanation:
          "Rearranging gives {{2y = -5x + 14}}, so {{y = -2.5x + 7}}. The gradient is {{-2.5}} (not {{2.5}} or {{-5}}).",
      },
      {
        id: "linear-graphs-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "Line B is parallel to {{3x - y = 7}} and passes through {{(-2, 1)}}. What is the {{y}}-intercept of Line B?",
        options: ["−7", "7", "−5", "5"],
        answerIndex: 1,
        hints: [
          "Rewrite {{3x - y = 7}} as {{y = 3x - 7}} to find its gradient.",
          "Use {{m = 3}} and substitute {{(-2, 1)}} into {{y = 3x + c}}.",
        ],
        explanation:
          "Since {{3x - y = 7}} rearranges to {{y = 3x - 7}}, its gradient is {{3}}. For parallel Line B through {{(-2, 1)}}: {{1 = 3(-2) + c}} → {{1 = -6 + c}} → {{c = 7}}.",
      },
      {
        id: "linear-graphs-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "At what coordinates does the horizontal line {{y = 4}} intersect the line {{2x + y = 10}}?",
        options: ["(4, 3)", "(7, 4)", "(3, 4)", "(5, 4)"],
        answerIndex: 2,
        hints: [
          "At the intersection, both equations are true at once, so {{y}} must equal {{4}}.",
          "Substitute {{y = 4}} into {{2x + y = 10}} and solve for {{x}}.",
        ],
        explanation:
          "Substituting {{y = 4}} gives {{2x + 4 = 10}} → {{2x = 6}} → {{x = 3}}, so the intersection point is {{(3, 4)}}. Remember coordinates are always written {{(x, y)}}.",
      },
      {
        id: "linear-graphs-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A car hire cost graph is a straight line passing through {{(2, 110)}} and {{(5, 215)}}, where {{x}} is days hired and {{y}} is total cost in $. What is the fixed booking fee?",
        options: ["$35", "$30", "$50", "$40"],
        answerIndex: 3,
        hints: [
          "First find the daily rate (gradient): {{m = (215 - 110) / (5 - 2)}}.",
          "Then substitute {{m}} and {{(2, 110)}} into {{y = mx + c}} to find the fixed fee {{c}}.",
        ],
        explanation:
          "Daily rate {{m = 105 / 3 = $35}} per day. Using {{(2, 110)}}: {{110 = 35(2) + c}} → {{c = $40}}. Choosing $35 gives the daily rate instead of the fixed fee.",
      },
      {
        id: "linear-graphs-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "On a distance–time graph, Segment P rises {{6}} km in {{20}} minutes and Segment Q rises {{10}} km in {{30}} minutes. Which comparison is correct?",
        options: [
          "Segment Q is faster at 20 km/h than P",
          "Segment P is faster at 18 km/h than Q",
          "Both segments have the exact same speed",
          "Segment P is faster because 20 is less",
        ],
        answerIndex: 0,
        hints: [
          "Convert both times to hours: {{20}} min {{= 1/3}} h and {{30}} min {{= 1/2}} h.",
          "Compute each speed as distance ÷ time in hours.",
        ],
        explanation:
          "Speed on P {{= 6 / (1/3) = 18}} km/h, while speed on Q {{= 10 / (1/2) = 20}} km/h. Therefore Segment Q has the steeper gradient and faster speed.",
      },
      {
        id: "linear-graphs-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        question: "A candle is {{24}} cm tall when lit and burns down at a steady rate of {{1.5}} cm per hour. After how many hours is its height {{9}} cm?",
        options: ["6 hours", "10 hours", "12 hours", "16 hours"],
        answerIndex: 1,
        hints: [
          "Write the linear model {{h = 24 - 1.5t}}.",
          "Set {{h = 9}} and solve {{24 - 1.5t = 9}}.",
        ],
        explanation:
          "The candle must burn {{24 - 9 = 15}} cm. At {{1.5}} cm/h, this takes {{15 / 1.5 = 10}} hours. Getting {{6}} hours divides {{9}} by {{1.5}} instead of the height burned.",
      },
      {
        id: "linear-graphs-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "What is the area of the triangular region defined by {{x >= 0}}, {{y >= 0}}, and {{x + y <= 4}}?",
        options: ["4 square units", "6 square units", "8 square units", "16 square units"],
        answerIndex: 2,
        hints: [
          "Find where {{x + y = 4}} crosses both axes: {{(4, 0)}} and {{(0, 4)}}.",
          "The region is a right-angled triangle with base {{4}} and height {{4}}.",
        ],
        explanation:
          "The three vertices are {{(0, 0)}}, {{(4, 0)}}, and {{(0, 4)}}, forming a right-angled triangle of area {{1/2 * 4 * 4 = 8}} square units. Forgetting the {{1/2}} gives {{16}}.",
      },
      {
        id: "linear-graphs-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "Which point can be used as a valid test point for {{y > 2x}} AND lies **inside** the wanted region {{y > 2x}}?",
        options: ["(0, 0)", "(3, 4)", "(2, 4)", "(1, 5)"],
        answerIndex: 3,
        hints: [
          "A valid test point cannot lie on the boundary line {{y = 2x}}.",
          "Check which remaining point makes {{y > 2x}} true.",
        ],
        explanation:
          "{{(0, 0)}} and {{(2, 4)}} both lie ON the boundary {{y = 2x}}, so neither can test which side to shade. For {{(3, 4)}}, {{4 > 6}} is false. For {{(1, 5)}}, {{5 > 2(1) = 2}} is true!",
      },
      {
        id: "linear-graphs-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "A straight line with gradient {{2}} passes through {{(k, 5)}} and {{(4, 11)}}. Find the value of {{k}}.",
        options: ["1", "−1", "7", "2"],
        answerIndex: 0,
        hints: [
          "Substitute the coordinates into the gradient formula: {{(11 - 5) / (4 - k) = 2}}.",
          "Simplify the numerator to {{6}}, so {{6 / (4 - k) = 2}}, which means {{4 - k = 3}}.",
        ],
        explanation:
          "{{(11 - 5) / (4 - k) = 2}} → {{6 = 2(4 - k)}} → {{3 = 4 - k}} → {{k = 1}}. Check: from {{(1, 5)}} to {{(4, 11)}} is rise {{6}} over run {{3}}, giving gradient {{2}} ✓.",
      },
      {
        id: "linear-graphs-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "explicit-implicit-graphs",
        question: "Which implicit equation represents the exact same straight line as {{y = -2/3 x + 4}}?",
        options: ["{{3x + 2y = 12}}", "{{2x + 3y = 12}}", "{{2x - 3y = 12}}", "{{2x + 3y = 4}}"],
        answerIndex: 1,
        hints: [
          "Multiply EVERY term in {{y = -2/3 x + 4}} by {{3}} to clear the fraction.",
          "Move the {{-2x}} term to the left-hand side by adding {{2x}}.",
        ],
        explanation:
          "Multiplying every term by {{3}} gives {{3y = -2x + 12}}, and adding {{2x}} yields {{2x + 3y = 12}}. Getting {{2x + 3y = 4}} forgets to multiply the constant {{4}} by {{3}}.",
      },
      {
        id: "linear-graphs-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "A shaded triangle {{R}} has vertices {{(0, 0)}}, {{(0, 6)}}, and {{(3, 0)}}, with all three boundary edges drawn **solid**. Which set of inequalities defines {{R}}?",
        options: [
          "{{x >= 0, y >= 0, x + 2y <= 6}}",
          "{{x >= 0, y >= 0, 2x + y >= 6}}",
          "{{x >= 0, y >= 0, 2x + y <= 6}}",
          "{{x > 0, y > 0, 2x + y < 6}}",
        ],
        answerIndex: 2,
        hints: [
          "Find the slanted boundary through {{(0, 6)}} and {{(3, 0)}}: gradient {{m = -6 / 3 = -2}} and {{c = 6}}.",
          "Rewrite {{y = -2x + 6}} as {{2x + y = 6}}, then test an interior point like {{(1, 1)}}.",
        ],
        explanation:
          "The slanted boundary is {{y = -2x + 6}}, i.e. {{2x + y = 6}}. Testing {{(1, 1)}} gives {{2(1) + 1 = 3 <= 6}}, and solid edges require {{>=}} and {{<=}}, giving {{x >= 0, y >= 0, 2x + y <= 6}}.",
      },
      {
        id: "linear-graphs-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        question: "Mobile Plan A costs {{A = 0.10m + 15}} and Plan B costs {{B = 0.25m + 6}} (in £, for {{m}} minutes). For which values of {{m}} is Plan A strictly cheaper than Plan B?",
        options: ["{{m < 60}} minutes", "{{m > 40}} minutes", "{{m < 40}} minutes", "{{m > 60}} minutes"],
        answerIndex: 3,
        hints: [
          "First find the break-even intersection where {{0.10m + 15 = 0.25m + 6}}.",
          "Plan A has the smaller gradient ({{0.10}} vs {{0.25}}), so it becomes cheaper AFTER the intersection.",
        ],
        explanation:
          "Solving {{0.10m + 15 < 0.25m + 6}} gives {{9 < 0.15m}}, so {{m > 60}} minutes. Beyond {{60}} minutes, Plan A's lower per-minute rate outweighs its higher monthly fee.",
      },
      {
        id: "linear-graphs-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "What is the greatest possible value of {{x + y}} for an integer point {{(x, y)}} satisfying {{x >= 0}}, {{y >= 0}}, {{x <= 3}}, and {{y < 4}}?",
        options: ["6", "7", "5", "8"],
        answerIndex: 0,
        hints: [
          "Find the largest integer {{x}} allowed by {{x <= 3}}, and the largest integer {{y}} allowed by {{y < 4}}.",
          "Be careful: {{y < 4}} is strict, so {{y = 4}} is NOT allowed!",
        ],
        explanation:
          "The largest allowed integer {{x}} is {{3}} (since {{x <= 3}} is inclusive), and the largest allowed integer {{y}} is {{3}} (since {{y < 4}} is strict). Thus the maximum sum is {{3 + 3 = 6}} at {{(3, 3)}}.",
      },
      {
        id: "linear-graphs-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "A straight line has equation {{3x - 5y = -15}}. What are its {{x}}-intercept and {{y}}-intercept?",
        options: [
          "{{x}}-intercept {{(5, 0)}} and {{y}}-intercept {{(0, -3)}}",
          "{{x}}-intercept {{(-5, 0)}} and {{y}}-intercept {{(0, 3)}}",
          "{{x}}-intercept {{(-5, 0)}} and {{y}}-intercept {{(0, -3)}}",
          "{{x}}-intercept {{(3, 0)}} and {{y}}-intercept {{(0, -5)}}",
        ],
        answerIndex: 1,
        hints: [
          "Cover up {{-5y}} (set {{y = 0}}) to solve {{3x = -15}} for the {{x}}-intercept.",
          "Cover up {{3x}} (set {{x = 0}}) to solve {{-5y = -15}}, watching the double negative.",
        ],
        explanation:
          "Setting {{y = 0}} gives {{3x = -15}} → {{x = -5}}, so the {{x}}-intercept is {{(-5, 0)}}. Setting {{x = 0}} gives {{-5y = -15}} → {{y = 3}}, so the {{y}}-intercept is {{(0, 3)}}. Getting {{(0, -3)}} misses that dividing a negative by a negative produces a positive.",
      },
      {
        id: "linear-graphs-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "Line {{L}} has equation {{kx + 4y = 20}} and is parallel to {{y = -1.5x + 7}}. What is the value of {{k}}?",
        options: ["−6", "−1.5", "3", "6"],
        answerIndex: 3,
        hints: [
          "Rearrange {{kx + 4y = 20}} into {{y = mx + c}} by subtracting {{kx}} and dividing by {{4}}.",
          "Set the gradient {{-k / 4}} equal to {{-1.5}} and solve for {{k}}.",
        ],
        explanation:
          "Rearranging gives {{4y = -kx + 20}}, so {{y = (-k/4)x + 5}}. Parallel lines have equal gradients, so {{-k / 4 = -1.5}} → {{k = 6}}. Choosing {{-6}} forgets the sign change when moving {{kx}} to the right-hand side.",
      },
      {
        id: "linear-graphs-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        question: "A delivery van leaves a warehouse {{15}} km from a customer and drives directly toward the customer at a steady {{45}} km/h. Which equation gives its distance {{d}} (km) from the customer after {{t}} hours?",
        options: ["{{d = 15 - 45t}}", "{{d = 45t + 15}}", "{{d = 45 - 15t}}", "{{d = 15t - 45}}"],
        answerIndex: 0,
        hints: [
          "At {{t = 0}}, how far is the van from the customer? That is the {{y}}-intercept.",
          "As the van drives toward the customer, does {{d}} increase or decrease at {{45}} km/h?",
        ],
        explanation:
          "At {{t = 0}}, the initial distance is {{15}} km, and driving toward the customer reduces this distance by {{45}} km every hour, giving {{d = 15 - 45t}}. Writing {{d = 45t + 15}} describes driving away from the customer, while {{d = 45 - 15t}} swaps the starting distance and speed.",
      },
      {
        id: "linear-graphs-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "How many integer coordinate points {{(x, y)}} satisfy ALL three inequalities {{x >= 0}}, {{y >= 0}}, and {{x + y < 3}}?",
        options: ["3", "10", "6", "4"],
        answerIndex: 2,
        hints: [
          "Because {{x + y < 3}} is strict and {{x, y}} are integers, we need {{x + y <= 2}}.",
          "Test each valid integer {{x = 0, 1, 2}} in turn and count the allowed integer values of {{y}}.",
        ],
        explanation:
          "With {{x >= 0}}, {{y >= 0}}, and {{x + y <= 2}}: for {{x = 0}}, {{y}} can be {{0, 1, 2}} (3 points); for {{x = 1}}, {{y}} can be {{0, 1}} (2 points); for {{x = 2}}, {{y}} can only be {{0}} (1 point). That totals {{3 + 2 + 1 = 6}} points. Getting {{10}} wrongly includes the four points on the dashed boundary {{x + y = 3}}.",
      },
      {
        id: "linear-graphs-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "What is the area of the rectangular region defined by {{-1 <= x <= 4}} and {{2 < y < 6}}?",
        options: ["12 square units", "20 square units", "15 square units", "24 square units"],
        answerIndex: 1,
        hints: [
          "Find the width of the rectangle from {{x = -1}} to {{x = 4}}: calculate {{4 - (-1)}}.",
          "Find the height from {{y = 2}} to {{y = 6}} — remember dashed edges exclude boundary lines but do not change geometric area.",
        ],
        explanation:
          "The width is {{4 - (-1) = 5}} units and the height is {{6 - 2 = 4}} units, so the area is {{5 * 4 = 20}} square units. Getting {{12}} comes from computing {{4 - 1 = 3}} instead of {{4 - (-1) = 5}}, and getting {{15}} shrinks the height to {{3}} thinking strict edges reduce area.",
      },
    ],
  },
  {
    id: "linear-graphs-m4",
    title: "MCQ Paper 4 — Coordinates, Gradients & Parallel Lines",
    questions: [
      {
        id: "linear-graphs-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "explicit-implicit-graphs",
        question: "What is the equation of the **{{x}}-axis**?",
        options: ["{{x = 0}}", "{{y = x}}", "{{y = 0}}", "{{x + y = 0}}"],
        answerIndex: 2,
        hints: [
          "Pick several points lying directly on the {{x}}-axis, such as {{(-2, 0)}}, {{(0, 0)}}, and {{(5, 0)}}.",
          "Notice which coordinate stays fixed at {{0}} for every single point.",
        ],
        explanation:
          "Every point on the {{x}}-axis has a {{y}}-coordinate of {{0}}, so its equation is the horizontal line {{y = 0}}. Picking {{x = 0}} is a common mix-up — {{x = 0}} is the vertical {{y}}-axis.",
      },
      {
        id: "linear-graphs-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "explicit-implicit-graphs",
        question: "A table of values is built for {{y = 6 - 4x}} from {{x = -3}} to {{x = 2}}. What are the first and last {{y}}-values in the table?",
        options: ["18 and −2", "−6 and −2", "18 and 14", "−6 and 14"],
        answerIndex: 0,
        hints: [
          "Substitute {{x = -3}} into {{6 - 4x}}, remembering that {{-4 * (-3) = +12}}.",
          "Then substitute {{x = 2}} into {{6 - 4x}}: compute {{6 - 8}}.",
        ],
        explanation:
          "At {{x = -3}}, {{y = 6 - 4(-3) = 6 + 12 = 18}}; at {{x = 2}}, {{y = 6 - 4(2) = 6 - 8 = -2}}. Getting {{-6}} for {{x = -3}} forgets that multiplying two negatives gives a positive, and getting {{14}} for {{x = 2}} adds {{6 + 8}} instead of subtracting.",
      },
      {
        id: "linear-graphs-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "equation-of-a-line",
        question: "What is the gradient of the horizontal straight line {{y = -8}}?",
        options: ["−8", "8", "Undefined", "0"],
        answerIndex: 3,
        hints: [
          "A horizontal line is completely flat — how much does {{y}} rise when {{x}} increases by {{1}}?",
          "Compare {{y = -8}} with {{y = 0x - 8}}.",
        ],
        explanation:
          "Because a horizontal line neither rises nor falls, its rise is {{0}} and its gradient is {{0}}. Choosing {{-8}} mistakes the {{y}}-intercept for the gradient, while 'Undefined' applies to vertical lines like {{x = -8}}.",
      },
      {
        id: "linear-graphs-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "inequality-regions",
        question: "Which inequality has a **solid** boundary line when plotted on a coordinate grid?",
        options: ["{{y > 4x - 1}}", "{{3x + y >= 6}}", "{{2x - y < 5}}", "{{x < -3}}"],
        answerIndex: 1,
        hints: [
          "Solid boundary lines include points lying directly on the line.",
          "Look for an inclusive inequality symbol ({{<=}} or {{>=}}).",
        ],
        explanation:
          "Only {{3x + y >= 6}} uses an inclusive inequality sign ({{>=}}), meaning points on the boundary line satisfy the condition and the line must be drawn solid. The symbols {{<}} and {{>}} always require dashed boundaries.",
      },
      {
        id: "linear-graphs-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "The straight line {{y = 3x - 7}} passes through the point {{(p, 8)}}. Find the value of {{p}}.",
        options: ["5", "17", "{{1/3}}", "−5"],
        answerIndex: 0,
        hints: [
          "In {{(p, 8)}}, the unknown {{p}} is the {{x}}-coordinate and {{8}} is the {{y}}-coordinate.",
          "Substitute {{x = p}} and {{y = 8}} into {{y = 3x - 7}} and solve {{8 = 3p - 7}}.",
        ],
        explanation:
          "Substituting {{(p, 8)}} gives {{8 = 3p - 7}} → {{15 = 3p}} → {{p = 5}}. Getting {{17}} comes from accidentally substituting {{x = 8}} ({{3(8) - 7 = 17}}) instead of setting {{y = 8}}.",
      },
      {
        id: "linear-graphs-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "Use the cover-up method to find BOTH axis intercepts of {{2x - 7y = 14}}.",
        options: [
          "{{(7, 0)}} and {{(0, 2)}}",
          "{{(2, 0)}} and {{(0, -7)}}",
          "{{(-7, 0)}} and {{(0, 2)}}",
          "{{(7, 0)}} and {{(0, -2)}}",
        ],
        answerIndex: 3,
        hints: [
          "Set {{y = 0}} to solve {{2x = 14}} for the {{x}}-intercept.",
          "Set {{x = 0}} to solve {{-7y = 14}} — keep the minus sign attached to {{7y}}!",
        ],
        explanation:
          "Setting {{y = 0}} gives {{2x = 14}} → {{(7, 0)}}; setting {{x = 0}} gives {{-7y = 14}} → {{y = -2}}, giving {{(0, -2)}}. Picking {{(7, 0)}} and {{(0, 2)}} drops the minus sign in front of {{7y}}, while {{(2, 0)}} and {{(0, -7)}} reads coefficients directly instead of dividing into {{14}}.",
      },
      {
        id: "linear-graphs-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "A straight line passes through the points in a table where {{x = -2, 1, 4}} give {{y = 11, 5, -1}}. What is the gradient of this line?",
        options: ["−6", "2", "−2", "{{-1/2}}"],
        answerIndex: 2,
        hints: [
          "Pick any two coordinate pairs from the table, such as {{(-2, 11)}} and {{(1, 5)}}.",
          "Divide the change in {{y}} ({{-6}}) by the change in {{x}} ({{+3}}), not by {{1}}!",
        ],
        explanation:
          "Between {{(-2, 11)}} and {{(1, 5)}}, {{y}} drops by {{6}} while {{x}} increases by {{3}}, giving gradient {{m = -6 / 3 = -2}} (confirmed by {{(-1 - 5) / (4 - 1) = -2}}). Picking {{-6}} reads the drop in {{y}} without dividing by the {{x}}-step of {{3}}.",
      },
      {
        id: "linear-graphs-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "A straight line has gradient {{-2}} and crosses the {{x}}-axis at {{(4, 0)}}. What is its equation?",
        options: ["{{y = -2x + 4}}", "{{y = -2x + 8}}", "{{y = -2x - 8}}", "{{y = 4x - 2}}"],
        answerIndex: 1,
        hints: [
          "Careful: {{(4, 0)}} is the {{x}}-intercept, NOT the {{y}}-intercept!",
          "Write {{y = -2x + c}} and substitute {{x = 4, y = 0}} to find {{c}}.",
        ],
        explanation:
          "Substituting {{(4, 0)}} into {{y = -2x + c}} gives {{0 = -2(4) + c}} → {{0 = -8 + c}} → {{c = 8}}, so the equation is {{y = -2x + 8}}. Writing {{y = -2x + 4}} falls into the trap of treating the {{x}}-intercept {{4}} as the {{y}}-intercept {{c}}.",
      },
      {
        id: "linear-graphs-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "What are the gradient {{m}} and {{y}}-intercept {{c}} of the line {{2y + 8x = 10}}?",
        options: ["{{m = 8, c = 10}}", "{{m = 4, c = 5}}", "{{m = -8, c = 10}}", "{{m = -4, c = 5}}"],
        answerIndex: 3,
        hints: [
          "Isolate {{y}} on the left-hand side before reading off {{m}} and {{c}}.",
          "Subtract {{8x}} from both sides to get {{2y = -8x + 10}}, then divide every term by {{2}}.",
        ],
        explanation:
          "Subtracting {{8x}} gives {{2y = -8x + 10}}, and dividing by {{2}} yields {{y = -4x + 5}}, so {{m = -4}} and {{c = 5}}. Choosing {{m = 4, c = 5}} forgets to negate {{8x}} when moving it to the other side, while {{m = 8, c = 10}} forgets to rearrange at all.",
      },
      {
        id: "linear-graphs-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "Find the equation of the straight line parallel to {{y = -3x + 2}} that passes through {{(2, -1)}}.",
        options: ["{{y = -3x + 5}}", "{{y = -3x - 7}}", "{{y = -3x - 1}}", "{{y = 3x - 7}}"],
        answerIndex: 0,
        hints: [
          "Parallel lines have identical gradients, so use {{m = -3}}.",
          "Substitute {{x = 2, y = -1}} into {{y = -3x + c}} and solve carefully for {{c}}.",
        ],
        explanation:
          "Using {{m = -3}} and substituting {{(2, -1)}} gives {{-1 = -3(2) + c}} → {{-1 = -6 + c}} → {{c = 5}}, so the equation is {{y = -3x + 5}}. Getting {{y = -3x - 7}} subtracts {{6}} from {{-1}} instead of adding {{6}} to both sides.",
      },
      {
        id: "linear-graphs-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A conversion graph from Singapore dollars ({{x}}) to British pounds ({{y}}) is a straight line through {{(0, 0)}} and {{(50, 30)}}. How many Singapore dollars equal {{£42}}?",
        options: ["$25.20", "$70", "$62", "$84"],
        answerIndex: 1,
        hints: [
          "Find the direct-proportion equation {{y = kx}} using the gradient {{k = 30 / 50 = 0.6}}.",
          "Substitute {{y = 42}} (pounds, NOT dollars!) into {{y = 0.6x}} and solve for {{x}}.",
        ],
        explanation:
          "The conversion rule is {{y = 0.6x}} ({{£0.60}} per SGD). Setting {{0.6x = 42}} gives {{x = 42 / 0.6 = $70}}. Getting {{$25.20}} multiplies {{42 * 0.6}}, converting in the wrong direction.",
      },
      {
        id: "linear-graphs-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A swimming pool contains {{1200}} litres of water and is filled at a constant rate of {{75}} litres per minute. Which equation models the volume {{V}} (litres) after {{t}} minutes?",
        options: ["{{V = 1200t + 75}}", "{{V = 1200 - 75t}}", "{{V = 75t + 1200}}", "{{V = 75t - 1200}}"],
        answerIndex: 2,
        hints: [
          "The starting volume when {{t = 0}} is the {{y}}-intercept {{c = 1200}}.",
          "Because the pool is filling, the rate of change (gradient) is positive: {{m = +75}} litres/min.",
        ],
        explanation:
          "Starting at {{1200}} litres and adding {{75}} litres every minute gives {{V = 75t + 1200}}. Writing {{V = 1200t + 75}} swaps the rate of change and initial volume, while {{V = 1200 - 75t}} models draining rather than filling.",
      },
      {
        id: "linear-graphs-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A cyclist's distance–time graph shows a straight segment from {{(0.5, 6)}} to {{(2, 33)}}, where time is in hours and distance is in km. What is the cyclist's speed during this stage?",
        options: ["18 km/h", "16.5 km/h", "13.5 km/h", "27 km/h"],
        answerIndex: 0,
        hints: [
          "Calculate the change in distance and the change in time between the two endpoints.",
          "Use {{m = (33 - 6) / (2 - 0.5)}}.",
        ],
        explanation:
          "The cyclist covers {{33 - 6 = 27}} km in {{2 - 0.5 = 1.5}} hours, so speed {{= 27 / 1.5 = 18}} km/h. Getting {{16.5}} km/h divides {{33 / 2}} ignoring the start of the segment, and {{13.5}} km/h forgets to subtract {{0.5}} hours from {{2}}.",
      },
      {
        id: "linear-graphs-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "Temperature in Fahrenheit ({{F}}) is linked to Celsius ({{C}}) by {{F = 1.8C + 32}}. Why does this linear graph **not** show direct proportion?",
        options: [
          "Its gradient 1.8 is not a whole number",
          "Temperature cannot take negative values",
          "The line slopes uphill from left to right",
          "The line does not pass through the origin (0, 0)",
        ],
        answerIndex: 3,
        hints: [
          "Check the form of every direct-proportion graph: {{y = kx}}.",
          "Substitute {{C = 0}} into {{F = 1.8C + 32}} to see where the line crosses the vertical axis.",
        ],
        explanation:
          "Direct proportion requires a straight line through the origin {{(0, 0)}} ({{y = kx}}). Because {{F = 1.8C + 32}} has a non-zero intercept at {{(0, 32)}}, it is linear but not directly proportional. Having a decimal gradient like {{1.8}} does not prevent direct proportion.",
      },
      {
        id: "linear-graphs-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Which coordinate point does **not** satisfy the inequality {{3x - 2y >= 4}}?",
        options: ["(2, 1)", "(4, 3)", "(1, 0)", "(0, −2)"],
        answerIndex: 2,
        hints: [
          "Substitute each {{(x, y)}} pair into {{3x - 2y}} and test whether the result is at least {{4}}.",
          "Remember that points making {{3x - 2y = 4}} ARE allowed because {{>=}} is inclusive.",
        ],
        explanation:
          "For {{(1, 0)}}: {{3(1) - 2(0) = 3}}, which is NOT {{>= 4}}. Watch out for {{(2, 1)}} ({{6 - 2 = 4 >= 4}} ✓) and {{(0, -2)}} ({{0 - 2(-2) = +4 >= 4}} ✓), both of which satisfy the inclusive boundary.",
      },
      {
        id: "linear-graphs-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Which compound inequality describes the horizontal strip strictly **above** {{y = -2}} and on or **below** {{y = 5}}?",
        options: ["{{-2 <= y < 5}}", "{{-2 < y <= 5}}", "{{-2 < x <= 5}}", "{{-2 <= y <= 5}}"],
        answerIndex: 1,
        hints: [
          "Horizontal boundaries control the {{y}}-coordinate, not {{x}}.",
          "'Strictly above {{-2}}' uses {{<}} ({{-2 < y}}), and 'on or below {{5}}' uses {{<=}} ({{y <= 5}}).",
        ],
        explanation:
          "Points strictly above {{y = -2}} satisfy {{y > -2}}, and points on or below {{y = 5}} satisfy {{y <= 5}}, combining to {{-2 < y <= 5}}. Picking {{-2 <= y < 5}} attaches the inclusive sign to the wrong end, while {{-2 < x <= 5}} describes a vertical strip.",
      },
      {
        id: "linear-graphs-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "explicit-implicit-graphs",
        question: "The straight line {{y = -2x + 6}} is plotted on axes. Which of the four quadrants does this line **never** pass through?",
        options: [
          "Quadrant I (x > 0, y > 0)",
          "Quadrant II (x < 0, y > 0)",
          "Quadrant IV (x > 0, y < 0)",
          "Quadrant III (x < 0, y < 0)",
        ],
        answerIndex: 3,
        hints: [
          "Find where {{y = -2x + 6}} crosses the axes: {{(0, 6)}} and {{(3, 0)}}.",
          "Check what happens to {{y = -2x + 6}} whenever {{x}} is negative.",
        ],
        explanation:
          "Whenever {{x < 0}}, {{-2x > 0}}, so {{y = -2x + 6 > 6 > 0}} — thus {{x}} and {{y}} can never both be negative, meaning the line never enters Quadrant III ({{x < 0, y < 0}}). Because its intercepts {{(0, 6)}} and {{(3, 0)}} are both positive, it passes through Quadrants II, I, and IV.",
      },
      {
        id: "linear-graphs-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "A straight line has gradient {{-3/4}} and passes through {{(8, -1)}}. What is its {{y}}-intercept?",
        options: ["5", "−7", "7", "−5"],
        answerIndex: 0,
        hints: [
          "Start with {{y = -3/4 x + c}} and substitute {{x = 8, y = -1}}.",
          "Calculate {{-3/4 * 8 = -6}}, then solve {{-1 = -6 + c}}.",
        ],
        explanation:
          "Substituting {{(8, -1)}} gives {{-1 = -3/4 (8) + c}} → {{-1 = -6 + c}} → {{c = 5}}. Getting {{-7}} comes from subtracting {{6}} from {{-1}} instead of adding {{6}} to both sides.",
      },
      {
        id: "linear-graphs-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        question: "Courier X charges {{C = 4w + 10}} and Courier Y charges {{C = 4w + 16}} (in £, for a parcel of mass {{w}} kg). What do their graphs look like?",
        options: [
          "They intersect at w = 1.5 kg where costs match",
          "They are parallel, so Courier X is always £6 cheaper",
          "They are parallel, so Courier Y is always £4 cheaper",
          "They intersect at w = 6 kg where costs match",
        ],
        answerIndex: 1,
        hints: [
          "Compare the gradients of {{C = 4w + 10}} and {{C = 4w + 16}}.",
          "Since both have the exact same rate per kg, compare their fixed starting charges.",
        ],
        explanation:
          "Both lines have gradient {{4}} (£4 per kg), so they are parallel and never intersect. Because Courier X starts at £10 while Courier Y starts at £16, Courier X stays exactly £6 cheaper for every parcel mass. Thinking they meet at {{w = 1.5}} divides the £6 difference by {{4}} as if the gradients differed.",
      },
      {
        id: "linear-graphs-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "Which inequality is equivalent to {{5 - 2y <= 6x + 1}} when rearranged with {{y}} as the subject?",
        options: ["{{y <= -3x + 2}}", "{{y >= 3x - 2}}", "{{y >= -3x + 2}}", "{{y <= 3x + 2}}"],
        answerIndex: 2,
        hints: [
          "Subtract {{5}} from both sides first: {{-2y <= 6x - 4}}.",
          "When you divide both sides by {{-2}}, remember to FLIP the inequality sign!",
        ],
        explanation:
          "Subtracting {{5}} gives {{-2y <= 6x - 4}}. Dividing every term by {{-2}} reverses {{<=}} to {{>=}}, yielding {{y >= -3x + 2}}. Picking {{y <= -3x + 2}} falls into the classic trap of dividing by a negative number without flipping the sign.",
      },
    ],
  },
  {
    id: "linear-graphs-m5",
    title: "MCQ Paper 5 — Context Models, Axis Scales & Systems",
    questions: [
      {
        id: "linear-graphs-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "explicit-implicit-graphs",
        question: "Where do the vertical line {{x = 4}} and the horizontal line {{y = -5}} intersect?",
        options: ["(−5, 4)", "(4, −5)", "(4, 0)", "(0, −5)"],
        answerIndex: 1,
        hints: [
          "At the intersection point, BOTH {{x = 4}} and {{y = -5}} are true at the same time.",
          "Remember coordinates are always written in the order {{(x, y)}}.",
        ],
        explanation:
          "The point satisfying both {{x = 4}} and {{y = -5}} is {{(4, -5)}}. Writing {{(-5, 4)}} swaps the {{x}}- and {{y}}-coordinates, while {{(4, 0)}} and {{(0, -5)}} are only the axis crossings.",
      },
      {
        id: "linear-graphs-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "equation-of-a-line",
        question: "A straight line has gradient {{4}}. As {{x}} increases by {{3}} units along the line, by how much does {{y}} change?",
        options: ["Increases by 7", "Increases by 1.33", "Decreases by 12", "Increases by 12"],
        answerIndex: 3,
        hints: [
          "Gradient {{4}} means {{y}} increases by {{4}} for every {{+1}} step in {{x}}.",
          "Multiply the gradient {{4}} by the horizontal step of {{3}} units.",
        ],
        explanation:
          "Since gradient {{= " + '"rise" / "run"' + "}}, rise {{= 4 * 3 = +12}}, so {{y}} increases by {{12}}. Choosing 'Increases by 7' mistakenly adds {{4 + 3}} instead of multiplying.",
      },
      {
        id: "linear-graphs-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "gradients-intercepts-context",
        question: "A hiker's distance–time graph starts at {{(0, 4)}} (distance from home in km, time in hours). What does the {{y}}-intercept {{4}} tell you?",
        options: [
          "The hiker starts 4 km away from home",
          "The hiker walks at a speed of 4 km/h",
          "The hiker rests for 4 hours at the start",
          "The entire hike lasts a total of 4 hours",
        ],
        answerIndex: 0,
        hints: [
          "Read the coordinates {{(0, 4)}}: time is {{0}} hours and distance is {{4}} km.",
          "The {{y}}-intercept always gives the starting value of the vertical axis quantity.",
        ],
        explanation:
          "At {{t = 0}}, the distance from home is {{4}} km, so the hiker begins {{4}} km away from home. Confusing {{4}} with a speed of {{4}} km/h mixes up the {{y}}-intercept with the gradient.",
      },
      {
        id: "linear-graphs-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "The implicit line {{4x + by = 28}} crosses the {{y}}-axis at {{(0, -4)}}. Find the value of {{b}}.",
        options: ["7", "−4", "−7", "4"],
        answerIndex: 2,
        hints: [
          "Substitute {{x = 0}} and {{y = -4}} directly into {{4x + by = 28}}.",
          "Solve {{-4b = 28}} carefully, keeping track of the negative sign.",
        ],
        explanation:
          "Substituting {{(0, -4)}} gives {{4(0) + b(-4) = 28}} → {{-4b = 28}} → {{b = -7}}. Picking {{7}} forgets the negative sign when dividing {{28}} by {{-4}}.",
      },
      {
        id: "linear-graphs-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "Which implicit equation has an {{x}}-intercept of {{(6, 0)}} and a {{y}}-intercept of {{(0, 3)}}?",
        options: ["{{2x + y = 6}}", "{{x + 2y = 6}}", "{{3x + 2y = 18}}", "{{x - 2y = 6}}"],
        answerIndex: 1,
        hints: [
          "Test each equation using the cover-up method: set {{y = 0}} for the {{x}}-intercept and {{x = 0}} for the {{y}}-intercept.",
          "Check which equation is satisfied by BOTH {{(6, 0)}} and {{(0, 3)}}.",
        ],
        explanation:
          "For {{x + 2y = 6}}: setting {{y = 0}} gives {{x = 6}} ({{(6, 0)}} ✓) and setting {{x = 0}} gives {{2y = 6}} → {{y = 3}} ({{(0, 3)}} ✓). Picking {{2x + y = 6}} swaps the two intercepts, giving {{(3, 0)}} and {{(0, 6)}} instead.",
      },
      {
        id: "linear-graphs-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "What is the gradient of the straight line {{y = (6x - 9) / 3}}?",
        options: ["2", "6", "−3", "3"],
        answerIndex: 0,
        hints: [
          "Divide BOTH terms in the numerator by {{3}} to write the equation in {{y = mx + c}} form.",
          "Simplify {{6x / 3 - 9 / 3}}.",
        ],
        explanation:
          "Dividing each term by {{3}} gives {{y = 2x - 3}}, so the gradient is {{2}}. Choosing {{6}} reads the numerator coefficient before dividing by {{3}}, while {{-3}} is the {{y}}-intercept.",
      },
      {
        id: "linear-graphs-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "A straight line passes through the origin {{(0, 0)}} and the point {{(6, -4)}}. What is its equation?",
        options: ["{{y = -3/2 x}}", "{{y = 2/3 x}}", "{{y = -2/3 x + 6}}", "{{y = -2/3 x}}"],
        answerIndex: 3,
        hints: [
          "Because the line passes through {{(0, 0)}}, its {{y}}-intercept is {{c = 0}}.",
          "Calculate {{m = (-4 - 0) / (6 - 0)}} and simplify the fraction fully.",
        ],
        explanation:
          "Gradient {{m = (-4 - 0) / (6 - 0) = -4/6 = -2/3}} and {{c = 0}}, giving {{y = -2/3 x}}. Choosing {{y = -3/2 x}} flips the fraction to run/rise, and adding {{+6}} forgets that a line through the origin has {{c = 0}}.",
      },
      {
        id: "linear-graphs-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "Line {{A}} has equation {{2x - 5y = 10}}. Which line is **parallel** to Line {{A}}?",
        options: ["{{y = -2/5 x + 1}}", "{{y = 5/2 x - 2}}", "{{y = 2/5 x + 4}}", "{{y = 2x - 5}}"],
        answerIndex: 2,
        hints: [
          "Rearrange {{2x - 5y = 10}} to make {{y}} positive first: {{2x - 10 = 5y}}.",
          "Divide by {{5}} to find the gradient {{m}}, then match that exact gradient.",
        ],
        explanation:
          "Rearranging {{2x - 5y = 10}} gives {{5y = 2x - 10}}, so {{y = 2/5 x - 2}} with gradient {{2/5}}. Therefore {{y = 2/5 x + 4}} is parallel. Picking {{y = -2/5 x + 1}} drops the negative sign on {{-5y}}, and {{y = 5/2 x - 2}} inverts the fraction.",
      },
      {
        id: "linear-graphs-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A train covers {{105}} km at constant speed in {{1}} hour {{45}} minutes. What is the gradient of its distance–time graph in km/h?",
        options: ["60 km/h", "72.4 km/h", "52.5 km/h", "70 km/h"],
        answerIndex: 0,
        hints: [
          "Convert {{1}} hour {{45}} minutes accurately into hours: {{45 / 60 = 0.75}}, so {{1.75}} hours (NOT {{1.45}}!).",
          "Divide {{105}} km by {{1.75}} hours (or multiply {{105}} by {{4/7}}).",
        ],
        explanation:
          "{{1}} hour {{45}} minutes equals {{1.75 = 7/4}} hours, so speed {{= 105 / (7/4) = 15 * 4 = 60}} km/h. Getting {{72.4}} km/h comes from the classic exam mistake of writing {{1}} h {{45}} min as {{1.45}} hours.",
      },
      {
        id: "linear-graphs-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "On a fuel-consumption graph, a lorry starts with {{240}} litres and uses fuel steadily until its tank is empty after {{6}} hours. What is the gradient of this volume–time graph?",
        options: ["40 litres/hour", "−40 litres/hour", "−60 litres/hour", "240 litres/hour"],
        answerIndex: 1,
        hints: [
          "The graph runs from {{(0, 240)}} down to {{(6, 0)}}.",
          "Use {{m = (0 - 240) / (6 - 0)}} — pay close attention to the sign!",
        ],
        explanation:
          "Because volume falls from {{240}} L to {{0}} L in {{6}} hours, the gradient is {{(0 - 240) / (6 - 0) = -40}} litres/hour. Choosing {{40}} litres/hour omits the minus sign that indicates the tank is draining rather than filling.",
      },
      {
        id: "linear-graphs-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Why can you **not** use {{(0, 0)}} as a test point when shading the inequality region {{3x - 2y > 0}}?",
        options: [
          "Negative coefficients prevent testing with zero",
          "The inequality sign is strict rather than inclusive",
          "Zero cannot be substituted into implicit equations",
          "The point (0, 0) lies directly on the boundary line",
        ],
        answerIndex: 3,
        hints: [
          "Substitute {{x = 0, y = 0}} into the boundary equation {{3x - 2y = 0}}.",
          "A test point must sit strictly on one side of the line, never ON the line itself.",
        ],
        explanation:
          "Substituting {{(0, 0)}} into {{3x - 2y = 0}} gives {{0 = 0}}, so the origin lies directly on the boundary line and cannot distinguish which side is wanted — pick an off-line point like {{(1, 0)}} instead. Strict signs or negative coefficients never block using {{(0, 0)}} when the line misses the origin.",
      },
      {
        id: "linear-graphs-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Which inequality defines the region **above** and **including** the line passing through {{(0, -3)}} with gradient {{2}}?",
        options: ["{{y > 2x - 3}}", "{{y <= 2x - 3}}", "{{y >= 2x - 3}}", "{{y >= -3x + 2}}"],
        answerIndex: 2,
        hints: [
          "First write the boundary line equation {{y = mx + c}} with {{m = 2}} and {{c = -3}}.",
          "'Above' means greater than, and 'including' requires the inclusive sign {{>=}}.",
        ],
        explanation:
          "The boundary line is {{y = 2x - 3}}. The region above and including this solid line is {{y >= 2x - 3}}. Choosing {{y > 2x - 3}} excludes the boundary line, while {{y >= -3x + 2}} swaps the gradient and {{y}}-intercept.",
      },
      {
        id: "linear-graphs-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Which boundary point is **included** inside the rectangular region defined by {{-2 < x <= 1}} and {{0 <= y < 3}}?",
        options: ["(−2, 1)", "(1, 0)", "(1, 3)", "(0, 3)"],
        answerIndex: 1,
        hints: [
          "A boundary point is included only when BOTH of its coordinates satisfy the inequalities.",
          "Check which boundaries are solid ({{<=}}) and which are dashed ({{<}}).",
        ],
        explanation:
          "At {{(1, 0)}}, {{-2 < 1 <= 1}} ✓ and {{0 <= 0 < 3}} ✓, because {{x = 1}} and {{y = 0}} are both solid inclusive boundaries. By contrast, {{(-2, 1)}} lies on the dashed edge {{x = -2}}, while {{(1, 3)}} and {{(0, 3)}} lie on the dashed edge {{y = 3}} and are excluded.",
      },
      {
        id: "linear-graphs-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "Find the coordinates of the intersection of {{y = 2x - 3}} and {{y = -x + 9}}.",
        options: ["(4, 5)", "(2, 1)", "(4, 13)", "(5, 4)"],
        answerIndex: 0,
        hints: [
          "At the intersection, both expressions for {{y}} are equal: set {{2x - 3 = -x + 9}}.",
          "Solve for {{x}}, then substitute back into either equation to find {{y}}.",
        ],
        explanation:
          "Setting {{2x - 3 = -x + 9}} gives {{3x = 12}} → {{x = 4}}, and {{y = 2(4) - 3 = 5}} (check: {{-4 + 9 = 5}} ✓), so the lines meet at {{(4, 5)}}. Writing {{(5, 4)}} reverses the coordinate order, and {{(2, 1)}} subtracts {{3}} from {{9}} instead of adding {{3}}.",
      },
      {
        id: "linear-graphs-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "The three points {{A(1, 3)}}, {{B(3, 7)}}, and {{C(6, k)}} all lie on the same straight line. Find the value of {{k}}.",
        options: ["11", "10", "15", "13"],
        answerIndex: 3,
        hints: [
          "Find the gradient between {{A(1, 3)}} and {{B(3, 7)}}.",
          "Set the gradient from {{B(3, 7)}} to {{C(6, k)}} equal to that same gradient.",
        ],
        explanation:
          "Gradient of {{AB}} is {{(7 - 3) / (3 - 1) = 4 / 2 = 2}}. Moving from {{B(3, 7)}} to {{C(6, k)}} increases {{x}} by {{3}}, so {{y}} increases by {{2 * 3 = 6}}, giving {{k = 7 + 6 = 13}}. Answering {{11}} mistakenly adds {{4}} again without noticing {{x}} jumped by {{3}} instead of {{2}}.",
      },
      {
        id: "linear-graphs-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        question: "A hot-air balloon rises steadily from a height of {{120}} m at {{10:00}} to {{450}} m at {{10:15}}. What is its rate of ascent in metres per minute?",
        options: ["30 m/min", "28 m/min", "22 m/min", "18 m/min"],
        answerIndex: 2,
        hints: [
          "First find the CHANGE in height from {{120}} m to {{450}} m.",
          "Divide that vertical change by the elapsed time of {{15}} minutes.",
        ],
        explanation:
          "The balloon gains {{450 - 120 = 330}} m in {{15}} minutes, giving a rate (gradient) of {{330 / 15 = 22}} m/min. Getting {{30}} m/min divides the final height {{450}} by {{15}}, forgetting to subtract the initial height of {{120}} m.",
      },
      {
        id: "linear-graphs-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        question: "Printing Company P charges {{C = 0.08n + 24}} and Company Q charges {{C = 0.14n + 9}} (in £, for {{n}} flyers). At what quantity {{n}} do both companies charge the same, and which is cheaper for {{300}} flyers?",
        options: [
          "Same at 250 flyers; Company P is cheaper at 300",
          "Same at 250 flyers; Company Q is cheaper at 300",
          "Same at 150 flyers; Company P is cheaper at 300",
          "Same at 150 flyers; Company Q is cheaper at 300",
        ],
        answerIndex: 0,
        hints: [
          "Solve {{0.08n + 24 = 0.14n + 9}} for the break-even quantity {{n}}.",
          "After the break-even intersection, the line with the smaller gradient (lower per-flyer rate) is cheaper.",
        ],
        explanation:
          "Solving {{0.08n + 24 = 0.14n + 9}} gives {{15 = 0.06n}} → {{n = 250}} flyers (both cost £44). Beyond {{250}} flyers, Company P's shallower gradient ({{0.08 < 0.14}}) makes it cheaper (£48 vs £51 at {{300}} flyers). Picking Company Q forgets that the lower starting fee only wins before break-even.",
      },
      {
        id: "linear-graphs-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "A triangular region {{R}} is enclosed by {{x >= 0}}, {{y >= 0}}, and {{2x + 5y <= 20}}. What is the area of {{R}}?",
        options: ["40 square units", "14 square units", "10 square units", "20 square units"],
        answerIndex: 3,
        hints: [
          "Use the cover-up method on {{2x + 5y = 20}} to find where it meets both axes.",
          "Calculate the area of the resulting right-angled triangle using {{1/2 * \"base\" * \"height\"}}.",
        ],
        explanation:
          "The intercepts of {{2x + 5y = 20}} are {{(10, 0)}} and {{(0, 4)}}, forming a right-angled triangle of base {{10}} and height {{4}}, so Area {{= 1/2 * 10 * 4 = 20}} square units. Answering {{40}} forgets to divide by {{2}} for a triangle.",
      },
      {
        id: "linear-graphs-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "Which coordinate point lies inside the region defined by ALL three inequalities {{y > x}}, {{x >= -1}}, and {{y <= 3}}?",
        options: ["(2, 2)", "(−2, 1)", "(0, 3)", "(1, 4)"],
        answerIndex: 2,
        hints: [
          "Test every point against all three inequalities — failing even one eliminates it.",
          "Watch out for strict {{y > x}} vs inclusive {{x >= -1}} and {{y <= 3}}.",
        ],
        explanation:
          "For {{(0, 3)}}: {{3 > 0}} ✓, {{0 >= -1}} ✓, and {{3 <= 3}} ✓ (inclusive boundary counts!). Note {{(2, 2)}} fails strict {{y > x}}, {{(-2, 1)}} fails {{x >= -1}}, and {{(1, 4)}} fails {{y <= 3}}.",
      },
      {
        id: "linear-graphs-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "explicit-implicit-graphs",
        question: "Rewrite the explicit equation {{y = 3/4 x - 2}} in implicit form {{ax + by = c}} with integer coefficients.",
        options: ["{{3x + 4y = 8}}", "{{3x - 4y = 8}}", "{{3x - 4y = 2}}", "{{4x - 3y = 8}}"],
        answerIndex: 1,
        hints: [
          "Multiply EVERY term on both sides by {{4}} to clear the denominator.",
          "Rearrange {{4y = 3x - 8}} to group {{x}} and {{y}} on the same side.",
        ],
        explanation:
          "Multiplying every term by {{4}} gives {{4y = 3x - 8}}, which rearranges to {{3x - 4y = 8}}. Choosing {{3x - 4y = 2}} forgets to multiply {{-2}} by {{4}}, while {{3x + 4y = 8}} makes a sign error when moving {{4y}}.",
      },
    ],
  },
  {
    id: "linear-graphs-m6",
    title: "MCQ Paper 6 — Higher-Tier Applications & Feasible Regions",
    questions: [
      {
        id: "linear-graphs-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "explicit-implicit-graphs",
        question: "Every point on a certain straight line has coordinates of the form {{(t, 4)}}, where {{t}} can be any real number. What is the equation of this line?",
        options: ["{{x = 4}}", "{{y = 4x}}", "{{x + y = 4}}", "{{y = 4}}"],
        answerIndex: 3,
        hints: [
          "Try picking a few values for {{t}}: {{(-1, 4)}}, {{(0, 4)}}, {{(5, 4)}}.",
          "Ask yourself: which coordinate stays fixed at {{4}} for every single point?",
        ],
        explanation:
          "Because the {{y}}-coordinate is always {{4}} regardless of {{x}}, the line is the horizontal line {{y = 4}}. Choosing {{x = 4}} describes points like {{(4, t)}} on a vertical line instead.",
      },
      {
        id: "linear-graphs-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "equation-of-a-line",
        question: "What is the {{y}}-intercept of the straight line {{5y = 15x - 20}}?",
        options: ["(0, −20)", "(0, −4)", "(0, 4)", "(0, 3)"],
        answerIndex: 1,
        hints: [
          "Isolate single {{y}} by dividing every term by {{5}} (or substitute {{x = 0}}).",
          "Keep track of the minus sign in {{-20 / 5}}.",
        ],
        explanation:
          "Dividing every term by {{5}} gives {{y = 3x - 4}}, so the {{y}}-intercept is {{(0, -4)}}. Picking {{(0, -20)}} forgets to divide {{-20}} by {{5}}, while {{(0, 3)}} reads the gradient instead of the intercept.",
      },
      {
        id: "linear-graphs-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "The straight line {{5x - 3y = 15}} crosses the {{x}}-axis at {{A}} and the {{y}}-axis at {{B}}. What is the length of the vertical segment from the origin to {{B}}?",
        options: ["3 units", "15 units", "5 units", "8 units"],
        answerIndex: 2,
        hints: [
          "Point {{B}} is the {{y}}-intercept, so substitute {{x = 0}} into {{5x - 3y = 15}}.",
          "Remember length is always a positive distance from {{(0, 0)}} to {{B}}.",
        ],
        explanation:
          "Setting {{x = 0}} gives {{-3y = 15}} → {{y = -5}}, so {{B}} is at {{(0, -5)}}, which is {{5}} units below the origin. Choosing {{3}} units accidentally finds the distance to the {{x}}-intercept {{A(3, 0)}} instead.",
      },
      {
        id: "linear-graphs-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "Find the equation of the straight line that passes through {{(0, 5)}} and is parallel to {{3x + y = 8}}.",
        options: ["{{y = -3x + 5}}", "{{y = 3x + 5}}", "{{y = -3x + 8}}", "{{y = -1/3 x + 5}}"],
        answerIndex: 0,
        hints: [
          "Rearrange {{3x + y = 8}} into {{y = mx + c}} to find its gradient.",
          "Passing through {{(0, 5)}} directly tells you the {{y}}-intercept {{c = 5}}.",
        ],
        explanation:
          "Rearranging {{3x + y = 8}} gives {{y = -3x + 8}}, so the parallel gradient is {{-3}}. With {{y}}-intercept {{c = 5}}, the equation is {{y = -3x + 5}}. Choosing {{y = 3x + 5}} reads {{3}} as the gradient without moving {{3x}} across the equals sign.",
      },
      {
        id: "linear-graphs-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "equation-of-a-line",
        question: "A distance–time graph has a scale where 1 horizontal square = {{4}} seconds and 1 vertical square = {{10}} metres. A straight line rises {{2}} squares while moving {{5}} squares to the right. What is the speed?",
        options: ["0.4 m/s", "2.5 m/s", "1 m/s", "2 m/s"],
        answerIndex: 2,
        hints: [
          "Convert grid squares into actual metres and seconds using the two axis scales.",
          "Vertical rise {{= 2 * 10 = 20}} m; horizontal run {{= 5 * 4 = 20}} s.",
        ],
        explanation:
          "Using the axis scales, distance {{= 2 * 10 = 20}} m and time {{= 5 * 4 = 20}} s, so speed (gradient) {{= 20 / 20 = 1}} m/s. Answering {{0.4}} m/s counts raw grid squares ({{2 / 5}}) without applying the axis scales.",
      },
      {
        id: "linear-graphs-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A baker's daily profit {{P}} (in £) from selling {{n}} loaves is modelled by {{P = 2.5n - 90}}. How many loaves must be sold just to break even ({{P = 0}})?",
        options: ["225 loaves", "36 loaves", "45 loaves", "32 loaves"],
        answerIndex: 1,
        hints: [
          "Break-even occurs at the horizontal intercept where profit {{P = 0}}.",
          "Solve {{2.5n - 90 = 0}} by adding {{90}} and dividing by {{2.5}}.",
        ],
        explanation:
          "Setting {{2.5n - 90 = 0}} gives {{2.5n = 90}} → {{n = 90 / 2.5 = 36}} loaves. Getting {{225}} loaves multiplies {{90 * 2.5}} instead of dividing by {{2.5}}.",
      },
      {
        id: "linear-graphs-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A conversion graph from inches ({{x}}) to centimetres ({{y}}) passes through {{(0, 0)}} and {{(10, 25.4)}}. What is the length in centimetres of a {{35}}-inch screen?",
        options: ["88.9 cm", "76.2 cm", "13.8 cm", "90.4 cm"],
        answerIndex: 0,
        hints: [
          "Find the gradient (conversion factor): {{25.4 / 10 = 2.54}} cm per inch.",
          "Multiply {{35}} inches by {{2.54}} cm/inch.",
        ],
        explanation:
          "Since the line passes through {{(0, 0)}}, {{y = 2.54x}}. At {{x = 35}}, {{y = 35 * 2.54 = 88.9}} cm. Answering {{13.8}} cm divides {{35 / 2.54}}, converting in the reverse direction.",
      },
      {
        id: "linear-graphs-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "Which inequality describes the region strictly **below** and excluding the boundary line {{3x + 2y = 12}}?",
        options: ["{{3x + 2y <= 12}}", "{{3x + 2y > 12}}", "{{2x + 3y < 12}}", "{{3x + 2y < 12}}"],
        answerIndex: 3,
        hints: [
          "The origin {{(0, 0)}} lies below the line {{3x + 2y = 12}} (which has {{y}}-intercept {{6}}).",
          "Check which strict inequality is TRUE at {{(0, 0)}} and matches the boundary {{3x + 2y = 12}}.",
        ],
        explanation:
          "Rearranging {{3x + 2y < 12}} gives {{y < -1.5x + 6}}, which is strictly below the dashed boundary (confirmed by testing {{(0, 0)}}: {{0 < 12}} ✓). Picking {{3x + 2y <= 12}} wrongly includes the boundary line.",
      },
      {
        id: "linear-graphs-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "inequality-regions",
        question: "A shaded rectangle {{R}} has vertices {{(1, -2)}}, {{(5, -2)}}, {{(5, 3)}}, and {{(1, 3)}}. The vertical edges are **solid** and the horizontal edges are **dashed**. Which inequalities define {{R}}?",
        options: [
          "{{1 < x < 5}} and {{-2 <= y <= 3}}",
          "{{1 <= x <= 5}} and {{-2 < y < 3}}",
          "{{-2 <= x <= 3}} and {{1 < y < 5}}",
          "{{1 <= x <= 5}} and {{-2 <= y <= 3}}",
        ],
        answerIndex: 1,
        hints: [
          "Vertical edges are equations of the form {{x = k}} — here {{x = 1}} and {{x = 5}} (solid → inclusive).",
          "Horizontal edges are equations of the form {{y = k}} — here {{y = -2}} and {{y = 3}} (dashed → strict).",
        ],
        explanation:
          "The solid vertical edges {{x = 1}} and {{x = 5}} give {{1 <= x <= 5}}, while the dashed horizontal edges {{y = -2}} and {{y = 3}} give {{-2 < y < 3}}. Picking {{1 < x < 5}} and {{-2 <= y <= 3}} confuses which equations represent vertical vs horizontal lines.",
      },
      {
        id: "linear-graphs-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "explicit-implicit-graphs",
        question: "Two lines {{y = 4x - 5}} and {{y = k - 2x}} intersect at the point where {{x = 2}}. Find the value of {{k}}.",
        options: ["3", "−1", "11", "7"],
        answerIndex: 3,
        hints: [
          "First substitute {{x = 2}} into {{y = 4x - 5}} to find the intersection's {{y}}-coordinate.",
          "Now substitute both {{x = 2}} and that {{y}}-value into {{y = k - 2x}} to solve for {{k}}.",
        ],
        explanation:
          "At {{x = 2}}, {{y = 4(2) - 5 = 3}}, so the intersection is {{(2, 3)}}. Substituting into {{y = k - 2x}} gives {{3 = k - 4}} → {{k = 7}}. Getting {{-1}} subtracts {{4}} from {{3}} instead of adding {{4}}.",
      },
      {
        id: "linear-graphs-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "gradients-intercepts-context",
        question: "A water butt holds {{85}} litres at {{09:00}}. Steady rain adds water until it holds {{145}} litres at {{11:30}}. What is the inflow rate in litres per hour?",
        options: ["24 litres/hour", "26.1 litres/hour", "58 litres/hour", "30 litres/hour"],
        answerIndex: 0,
        hints: [
          "Calculate the volume added: {{145 - 85 = 60}} litres.",
          "Convert {{09:00}} to {{11:30}} into decimal hours: {{2.5}} hours (NOT {{2.3}} hours!).",
        ],
        explanation:
          "Volume increases by {{145 - 85 = 60}} litres in {{2.5}} hours, giving an inflow rate of {{60 / 2.5 = 24}} litres/hour. Getting {{26.1}} uses {{2.3}} hours instead of {{2.5}}, and {{58}} divides {{145}} by {{2.5}} forgetting the starting {{85}} litres.",
      },
      {
        id: "linear-graphs-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "Line {{M}} passes through {{(-4, -5)}} and {{(6, 0)}}. What is the equation of Line {{M}}?",
        options: ["{{y = 2x - 12}}", "{{y = 1/2 x + 3}}", "{{y = 1/2 x - 3}}", "{{y = -1/2 x + 3}}"],
        answerIndex: 2,
        hints: [
          "Compute the gradient carefully: {{m = (0 - (-5)) / (6 - (-4))}}.",
          "Substitute {{m = 1/2}} and {{(6, 0)}} into {{y = mx + c}} to solve for {{c}}.",
        ],
        explanation:
          "Gradient {{m = (0 - (-5)) / (6 - (-4)) = 5 / 10 = 1/2}}. Using {{(6, 0)}}: {{0 = 1/2 (6) + c}} → {{0 = 3 + c}} → {{c = -3}}, giving {{y = 1/2 x - 3}}. Choosing {{y = 2x - 12}} puts run over rise ({{10 / 5 = 2}}), and {{y = 1/2 x + 3}} misses the sign change solving {{0 = 3 + c}}.",
      },
      {
        id: "linear-graphs-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "Line {{P}} is parallel to {{4x + 6y = 15}} and has the same {{y}}-intercept as {{y = 5x - 3}}. What is the equation of Line {{P}}?",
        options: [
          "{{y = 2/3 x - 3}}",
          "{{y = -3/2 x - 3}}",
          "{{y = -2/3 x + 2.5}}",
          "{{y = -2/3 x - 3}}",
        ],
        answerIndex: 3,
        hints: [
          "Rearrange {{4x + 6y = 15}} into {{y = mx + c}} to find the gradient of Line {{P}}.",
          "Read the {{y}}-intercept {{c = -3}} from {{y = 5x - 3}}.",
        ],
        explanation:
          "From {{6y = -4x + 15}}, {{y = -2/3 x + 2.5}}, so parallel Line {{P}} has gradient {{-2/3}}. Combining this with {{c = -3}} gives {{y = -2/3 x - 3}}. Choosing {{y = -2/3 x + 2.5}} keeps the original {{y}}-intercept instead of using {{-3}}.",
      },
      {
        id: "linear-graphs-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "explicit-implicit-graphs",
        question: "For which value of {{c}} do the two equations {{3x - 2y = 8}} and {{6x - 4y = c}} represent the **exact same** straight line?",
        options: ["8", "16", "4", "−16"],
        answerIndex: 1,
        hints: [
          "Compare the coefficients of {{x}} and {{y}} in {{6x - 4y}} with those in {{3x - 2y}}.",
          "Every term on the left was multiplied by {{2}} — do the same to the right-hand side!",
        ],
        explanation:
          "Multiplying every term of {{3x - 2y = 8}} by {{2}} produces the identical equation {{6x - 4y = 16}}, so {{c = 16}}. Choosing {{c = 8}} leaves the right-hand side unscaled, creating a distinct parallel line instead of the same line.",
      },
      {
        id: "linear-graphs-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        question: "A gardener's quote is a linear function of hours worked. A {{3}}-hour job costs {{£115}} and an {{8}}-hour job costs {{£240}}. How much will a {{5}}-hour job cost?",
        options: ["£165", "£150", "£175", "£190"],
        answerIndex: 0,
        hints: [
          "Find the hourly rate (gradient) from {{(3, 115)}} and {{(8, 240)}}: {{(240 - 115) / (8 - 3)}}.",
          "Find the fixed call-out charge {{c}}, then substitute {{h = 5}} into {{C = mh + c}}.",
        ],
        explanation:
          "Hourly rate {{m = 125 / 5 = £25}}/hour. Using {{(3, 115)}}: {{115 = 25(3) + c}} → {{c = £40}}. Thus a {{5}}-hour job costs {{25(5) + 40 = £165}}. Answering {{£150}} computes {{5/8}} of {{£240}}, wrongly assuming there is no fixed call-out fee.",
      },
      {
        id: "linear-graphs-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "gradients-intercepts-context",
        question: "On a distance–time graph, a coach leaves a depot, drives {{45}} km in {{30}} minutes, stops for {{30}} minutes, and returns {{45}} km to the depot in {{1}} hour {{30}} minutes. What is its average speed for the **entire** round trip (including the stop)?",
        options: ["45 km/h", "60 km/h", "36 km/h", "18 km/h"],
        answerIndex: 2,
        hints: [
          "Find TOTAL distance travelled (outbound + return) and TOTAL elapsed time in hours (including the stop!).",
          "Total distance is {{90}} km and total time is {{0.5 + 0.5 + 1.5 = 2.5}} hours.",
        ],
        explanation:
          "Total distance {{= 45 + 45 = 90}} km and total time {{= 0.5 + 0.5 + 1.5 = 2.5}} hours, so average speed {{= 90 / 2.5 = 36}} km/h. Getting {{45}} km/h wrongly ignores the {{30}}-minute stop, while {{60}} km/h naively averages the two speeds ({{90}} and {{30}} km/h).",
      },
      {
        id: "linear-graphs-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "A region {{R}} is bounded by {{x >= 0}}, {{y <= 4}}, and {{y > 2x}}. How many integer lattice points lie inside {{R}}?",
        options: ["9", "6", "4", "8"],
        answerIndex: 1,
        hints: [
          "Test each integer {{x = 0, 1, 2, ...}} systematically and list integer {{y}}-values with {{2x < y <= 4}}.",
          "Watch the strict sign in {{y > 2x}}: points ON the line {{y = 2x}} like {{(0, 0)}}, {{(1, 2)}}, and {{(2, 4)}} are EXCLUDED!",
        ],
        explanation:
          "For {{x = 0}}, {{0 < y <= 4}} gives {{y = 1, 2, 3, 4}} (4 points). For {{x = 1}}, {{2 < y <= 4}} gives {{y = 3, 4}} (2 points). For {{x >= 2}}, {{2x >= 4}} leaves no integer {{y <= 4}}. Total {{= 6}} points. Choosing {{9}} wrongly counts the three excluded points on the dashed line {{y = 2x}}.",
      },
      {
        id: "linear-graphs-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "A region {{R}} is defined by {{x >= 1}}, {{x <= 5}}, {{y >= 0}}, and {{y <= x + 1}}. What is the area of {{R}}?",
        options: ["16 square units", "20 square units", "12 square units", "24 square units"],
        answerIndex: 0,
        hints: [
          "Find the height of the slanted boundary {{y = x + 1}} at the left edge {{x = 1}} and right edge {{x = 5}}.",
          "The region is a trapezium of width {{5 - 1 = 4}} with parallel vertical sides {{2}} and {{6}}.",
        ],
        explanation:
          "At {{x = 1}}, {{y = 2}}; at {{x = 5}}, {{y = 6}}. The region is a trapezium with parallel sides {{2}} and {{6}} and width {{5 - 1 = 4}}, so Area {{= 1/2 * (2 + 6) * 4 = 16}} square units. Answering {{24}} multiplies {{4 * 6}}, calculating the enclosing rectangle instead.",
      },
      {
        id: "linear-graphs-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "equation-of-a-line",
        question: "Line {{L}} passes through {{(2, -1)}} and crosses the {{y}}-axis at {{(0, 7)}}. Find the value of {{y}} on Line {{L}} when {{x = 5}}.",
        options: ["−27", "27", "−11", "−13"],
        answerIndex: 3,
        hints: [
          "First find the gradient between {{(0, 7)}} and {{(2, -1)}}: {{m = (-1 - 7) / (2 - 0)}}.",
          "Write the equation {{y = -4x + 7}} and substitute {{x = 5}}.",
        ],
        explanation:
          "The gradient is {{(-1 - 7) / (2 - 0) = -4}} and {{c = 7}}, so {{y = -4x + 7}}. Substituting {{x = 5}} gives {{y = -4(5) + 7 = -20 + 7 = -13}}. Getting {{27}} uses a positive gradient {{+4}}, while {{-27}} subtracts {{7}} instead of adding {{7}}.",
      },
      {
        id: "linear-graphs-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "inequality-regions",
        question: "An integer point {{(x, y)}} lies in the region defined by {{x >= 0}}, {{y >= 0}}, {{x <= 4}}, and {{x + 2y <= 8}}. What is the **maximum** possible value of {{2x + 3y}}?",
        options: ["12", "16", "14", "18"],
        answerIndex: 2,
        hints: [
          "Find the corners of the region {{R}}: {{(0, 0)}}, {{(4, 0)}}, {{(4, 2)}}, and {{(0, 4)}}.",
          "Evaluate {{2x + 3y}} at each corner (especially {{(4, 2)}} and {{(0, 4)}}) to see which is largest.",
        ],
        explanation:
          "The vertices of {{R}} are {{(0, 0)}}, {{(4, 0)}}, {{(4, 2)}} (since {{4 + 2(2) = 8}}), and {{(0, 4)}}. Evaluating {{2x + 3y}} gives {{0}}, {{8}}, {{2(4) + 3(2) = 14}}, and {{12}}, so the maximum is {{14}} at {{(4, 2)}}. Getting {{12}} only tests {{(0, 4)}}, while {{16}} tests {{(8, 0)}} which violates {{x <= 4}}.",
      },
    ],
  },
];
