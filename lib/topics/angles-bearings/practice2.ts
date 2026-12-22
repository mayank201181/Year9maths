import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "angles-bearings-p3",
    title: "Written Paper 3 — Geometric Proofs, Polygons & Bearing Reasoning",
    questions: [
      {
        id: "angles-bearings-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "parallel-lines-angles",
        marks: 2,
        question:
          "Explain clearly the geometric difference between **alternate angles** and **co-interior (allied) angles** formed when a transversal cuts two parallel lines, stating both their positions and the numerical angle rule for each.",
        hints: [
          "Both pairs sit between the two parallel lines — compare which side of the transversal each pair occupies.",
          "State whether each pair is equal or adds up to {{180°}}.",
        ],
        modelAnswer:
          "Alternate angles sit on opposite sides of the transversal inside the parallel lines and are always equal in size. Co-interior (allied) angles sit on the same side of the transversal inside the parallel lines and always add up to 180°.",
        markScheme: [
          {
            point: "Describe alternate angles: opposite sides of the transversal between the parallels, and equal",
            keywords: ["opposite sides", "equal"],
          },
          {
            point: "Describe co-interior angles: same side of the transversal between the parallels, summing to 180°",
            keywords: ["same side", "180"],
          },
        ],
        commonError:
          "Writing informal nicknames like 'Z-angles' or 'C-angles' (which earn 0 exam marks), or claiming that co-interior angles are equal.",
      },
      {
        id: "angles-bearings-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        marks: 3,
        question:
          "Two parallel lines {{AB}} and {{CD}} are cut by a transversal. One interior angle measures {{(4x - 15)°}} and its **co-interior** angle measures {{(2x + 27)°}}. Form and solve an equation to find {{x}}, calculate both angles, and verify your answer.",
        hints: [
          "Co-interior angles between parallel lines sum to {{180°}}.",
          "Collect like terms in {{(4x - 15) + (2x + 27) = 180}} carefully, watching {{-15 + 27 = +12}}.",
          "Substitute your value of {{x}} into both expressions and check that they total {{180°}}.",
        ],
        modelAnswer:
          "Because co-interior angles sum to 180°, (4x − 15) + (2x + 27) = 180, which simplifies to 6x + 12 = 180. Subtracting 12 gives 6x = 168, so x = 28. Substituting back yields 4(28) − 15 = 97° and 2(28) + 27 = 83°. Check: 97° + 83° = 180°.",
        markScheme: [
          {
            point: "Form the equation (4x − 15) + (2x + 27) = 180 (simplified to 6x + 12 = 180)",
            keywords: ["6x + 12 = 180", "6x = 168", "= 180"],
          },
          {
            point: "Solve accurately to obtain x = 28",
            keywords: ["x = 28", "x=28", "28"],
          },
          {
            point: "Calculate both angles as 97° and 83° and verify 97° + 83° = 180°",
            keywords: ["97°", "83°", "97 + 83"],
          },
        ],
        commonError:
          "Setting {{4x - 15 = 2x + 27}} as if co-interior angles were equal, or stopping at {{x = 28}} without calculating the two angle sizes.",
      },
      {
        id: "angles-bearings-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        marks: 4,
        question:
          "In triangle {{ABC}}, side {{AB}} is extended straight through {{B}} to {{D}}, and ray {{BE}} is drawn parallel to side {{AC}} (lying between {{BC}} and {{BD}}). Given {{∠BAC = 54°}} and {{∠ACB = 67°}}, find {{∠CBE}}, {{∠EBD}}, and {{∠ABC}}, stating an exact geometric reason for each step.",
        hints: [
          "Because {{BE ∥ AC}}, spot the alternate angle to {{∠ACB}} and the corresponding angle to {{∠BAC}}.",
          "Once you have {{∠CBE}} and {{∠EBD}}, look at the three angles sitting on straight line {{ABD}} (or check triangle {{ABC}}).",
        ],
        modelAnswer:
          "Since BE is parallel to AC, ∠CBE = 67° because alternate angles on parallel lines are equal. Next, ∠EBD = 54° because corresponding angles on parallel lines are equal along transversal ABD. Finally, angles on a straight line sum to 180°, so ∠ABC = 180° − 67° − 54° = 59° (confirmed by angles in a triangle summing to 180°).",
        markScheme: [
          {
            point: "State ∠CBE = 67° with exact reason alternate angles",
            keywords: ["alternate", "67"],
          },
          {
            point: "State ∠EBD = 54° with exact reason corresponding angles",
            keywords: ["corresponding", "54"],
          },
          {
            point: "Calculate ∠ABC = 59° correctly",
            keywords: ["59°", "59 degrees", "= 59"],
          },
          {
            point: "Give a valid reason for ∠ABC (angles on a straight line or angles in a triangle sum to 180°)",
            keywords: ["straight line", "triangle"],
          },
        ],
        commonError:
          "Swapping the reasons 'alternate' and 'corresponding', or writing only numerical answers without formal geometric reasons.",
      },
      {
        id: "angles-bearings-p3-q04",
        kind: "written",
        difficulty: "warmup",
        guideRef: "polygon-angles",
        marks: 2,
        question:
          "Derive the interior angle sum formula {{(n - 2) * 180°}} for any convex {{n}}-sided polygon by explaining how diagonals drawn from a single vertex divide the polygon into triangles.",
        hints: [
          "From one vertex, how many other vertices cannot receive a diagonal (itself and its two immediate neighbours)?",
          "Count how many non-overlapping triangles are created and multiply by the angle sum of one triangle.",
        ],
        modelAnswer:
          "From one chosen vertex of an n-gon, you can draw diagonals to every other vertex except itself and its two adjacent neighbours, giving n − 3 diagonals. Those diagonals slice the polygon cleanly into n − 2 non-overlapping triangles. Because each triangle contains 180°, the total interior sum is (n − 2) × 180°.",
        markScheme: [
          {
            point: "Explain drawing diagonals from one vertex splits an n-gon into n − 2 non-overlapping triangles (using n − 3 diagonals)",
            keywords: ["n - 3", "n - 2", "non-overlapping"],
          },
          {
            point: "Multiply n − 2 triangles by 180° per triangle to obtain (n − 2) × 180°",
            keywords: ["180°", "180 degrees", "each triangle"],
          },
        ],
        commonError:
          "Writing {{n}} triangles instead of {{n - 2}} triangles (which wrongly gives {{n * 180°}}), or confusing the number of diagonals ({{n - 3}}) with the number of triangles ({{n - 2}}).",
      },
      {
        id: "angles-bearings-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "polygon-angles",
        marks: 3,
        question:
          "Use the exterior-angle shortcut to calculate one **interior** angle of a regular nonagon ({{9}} sides), and explain why a student who writes {{360° - 140° = 220°}} for the exterior angle is incorrect.",
        hints: [
          "Divide the exterior angle sum ({{360°}}) by {{9}} first, then subtract from {{180°}}.",
          "Name the {{220°}} angle the student found and recall what interior + exterior must equal at any vertex.",
        ],
        modelAnswer:
          "A regular nonagon has 9 equal exterior angles summing to 360°, so each exterior angle is 360° ÷ 9 = 40°. Because interior and exterior angles lie on a straight extended side, each interior angle is 180° − 40° = 140°. The student's 220° value is the reflex angle around the outside of the corner, not the exterior angle, because interior + exterior = 180°, not 360°.",
        markScheme: [
          {
            point: "Calculate one exterior angle as 360° ÷ 9 = 40°",
            keywords: ["40°", "40 degrees", "360 ÷ 9", "360 / 9"],
          },
          {
            point: "Calculate one interior angle as 180° − 40° = 140°",
            keywords: ["140°", "140 degrees", "180 - 40"],
          },
          {
            point: "Explain 220° is the reflex angle because interior and exterior lie on a straight line summing to 180°",
            keywords: ["reflex", "straight", "180"],
          },
        ],
        commonError:
          "Subtracting the interior angle from {{360°}} instead of {{180°}}, which produces the reflex angle outside the polygon rather than the exterior turning angle.",
      },
      {
        id: "angles-bearings-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "polygon-angles",
        marks: 4,
        question:
          "An irregular hexagon has interior angles {{(x + 20)°}}, {{(2x - 10)°}}, {{(x + 35)°}}, {{(2x + 5)°}}, {{(x + 15)°}}, and {{(x + 15)°}}. Form and solve an equation to find {{x}}, then calculate the size of the **largest** and **smallest** interior angles.",
        hints: [
          "First find the interior angle sum of a hexagon using {{(6 - 2) * 180°}}.",
          "Add all six algebraic terms carefully: check both the {{x}}-coefficients and the constant terms.",
          "Substitute your value of {{x}} into every angle expression to identify the largest and smallest.",
        ],
        modelAnswer:
          "The interior angles of a hexagon sum to (6 − 2) × 180° = 720°. Collecting all six expressions gives 8x + 80 = 720, so 8x = 640 and x = 80. Evaluating each expression gives 100°, 150°, 115°, 165°, 95°, and 95° (total 720°). Therefore the largest interior angle is 165° and the smallest interior angle is 95°.",
        markScheme: [
          {
            point: "Calculate the hexagon interior angle sum as (6 − 2) × 180° = 720°",
            keywords: ["720"],
          },
          {
            point: "Form and solve 8x + 80 = 720 to find x = 80",
            keywords: ["8x + 80", "8x = 640", "x = 80", "x=80"],
          },
          {
            point: "Identify the largest interior angle as 2(80) + 5 = 165°",
            keywords: ["165"],
          },
          {
            point: "Identify the smallest interior angle as 80 + 15 = 95°",
            keywords: ["95"],
          },
        ],
        commonError:
          "Using {{360°}} (the exterior sum) or {{6 * 180° = 1080°}} instead of {{720°}}, or forgetting to evaluate the smallest angle after finding {{x = 80}}.",
      },
      {
        id: "angles-bearings-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        marks: 3,
        question:
          "A navigator wants to plot Island {{K}} from Port {{P}} on a bearing of {{238°}} at an actual distance of {{27}} km, using a chart scale where {{1}} cm represents {{4.5}} km. Calculate the drawn length in centimetres and describe two accurate ways to measure {{238°}} with a {{180°}} protractor.",
        hints: [
          "Divide the real distance ({{27}} km) by {{4.5}} km per cm to find the map distance.",
          "For a {{180°}} protractor, either extend North straight down to South ({{180°}}) and turn clockwise, or measure anticlockwise from due North ({{360°}}).",
        ],
        modelAnswer:
          "At 1 cm = 4.5 km, the drawn segment length is 27 ÷ 4.5 = 6 cm. To draw 238° with a 180° protractor, one way is to extend the North line down to South (180°) and measure 238° − 180° = 58° clockwise past due South. A second way is to measure 360° − 238° = 122° anticlockwise from due North.",
        markScheme: [
          {
            point: "Calculate the drawn length as 27 ÷ 4.5 = 6 cm",
            keywords: ["6 cm", "6cm", "= 6"],
          },
          {
            point: "Describe measuring 238° − 180° = 58° clockwise past due South",
            keywords: ["58°", "58 degrees", "past due south", "past south"],
          },
          {
            point: "Describe measuring 360° − 238° = 122° anticlockwise from due North",
            keywords: ["122°", "122 degrees", "anticlockwise"],
          },
        ],
        commonError:
          "Multiplying {{27 * 4.5}} instead of dividing, or measuring {{122°}} **clockwise** from North (which points to {{122°}} SE instead of {{238°}} SW).",
      },
      {
        id: "angles-bearings-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        marks: 3,
        question:
          "The bearing of Lighthouse {{L}} from Boat {{B}} is {{294°}}. Explain why you must **subtract** {{180°}} rather than add {{180°}} to find the bearing of {{B}} from {{L}}, calculate the back bearing, and verify your result using parallel North lines at {{B}} and {{L}}.",
        hints: [
          "Check what happens if you add {{180°}} to {{294°}} — does that fit inside {{000°–359°}}?",
          "At {{B}}, find the acute angle anticlockwise from North to {{BL}} ({{360° - 294°}}), then apply co-interior angles between the two parallel North lines.",
        ],
        modelAnswer:
          "Adding 180° gives 294° + 180° = 474°, which exceeds 359° (valid bearings must stay between 000° and 359°), so because 294° ≥ 180° we subtract 180° to get 294° − 180° = 114°. Parallel-North check: at B, the angle anticlockwise from North to BL is 360° − 294° = 66°. Because the North lines at B and L are parallel, co-interior angles sum to 180°, so the clockwise bearing of B from L is 180° − 66° = 114°.",
        markScheme: [
          {
            point: "Explain adding 180° gives 474° which exceeds 359° / 360° (valid range 000°–359°)",
            keywords: ["474", "359", "exceeds", "between 000"],
          },
          {
            point: "Calculate the back bearing accurately as 114°",
            keywords: ["114°", "114 degrees", "= 114"],
          },
          {
            point: "Verify using parallel North lines: 360° − 294° = 66° and co-interior 180° − 66° = 114°",
            keywords: ["66°", "66 degrees", "co-interior", "allied"],
          },
        ],
        commonError:
          "Writing {{474°}} by blindly adding {{180°}}, or stopping at {{360° - 294° = 066°}} instead of subtracting {{66°}} from {{180°}}.",
      },
      {
        id: "angles-bearings-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        marks: 4,
        question:
          "A search boat sails from Port {{A}} to Buoy {{B}} on a bearing of {{112°}}, then turns at {{B}} to sail to Reef {{C}} on a bearing of {{236°}}. Showing full working and exact geometric reasons, calculate both the interior angle {{∠ABC}} and the clockwise turning angle at {{B}}.",
        hints: [
          "Draw parallel North lines at {{A}} and {{B}} to find the co-interior angle ({{180° - 112°}}) and back bearing of {{A}} from {{B}} ({{292°}}).",
          "Subtract the bearing of {{C}} from {{B}} ({{236°}}) from {{292°}} to find {{∠ABC}}.",
          "Check that the interior angle and the clockwise turning angle sit on a straight line summing to {{180°}}.",
        ],
        modelAnswer:
          "Because the North lines at A and B are parallel, the co-interior angle at B is 180° − 112° = 68°. Angles around point B sum to 360°, so the back bearing of A from B is 360° − 68° = 292° (matching 112° + 180°). Subtracting the bearing of C from B gives interior angle ∠ABC = 292° − 236° = 56°. Continuing straight past B would keep heading 112°, so the clockwise turning angle is 236° − 112° = 124° (check: 56° + 124° = 180° on a straight line).",
        markScheme: [
          {
            point: "Find co-interior angle 68° and/or back bearing of A from B as 292°",
            keywords: ["292", "68"],
          },
          {
            point: "State parallel North line / co-interior / angles around a point geometric reasons",
            keywords: ["co-interior", "parallel", "around point", "around a point"],
          },
          {
            point: "Calculate interior angle ∠ABC = 292° − 236° = 56°",
            keywords: ["56°", "56 degrees", "= 56"],
          },
          {
            point: "Calculate the clockwise turning angle as 236° − 112° = 124° (or 180° − 56° = 124°)",
            keywords: ["124°", "124 degrees", "= 124"],
          },
        ],
        commonError:
          "Subtracting {{236° - 112° = 124°}} and calling it the interior angle {{∠ABC}} instead of recognising that {{124°}} is the exterior clockwise turn.",
      },
      {
        id: "angles-bearings-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        marks: 4,
        question:
          "In a regular polygon, each interior angle is **{{5}} times** the size of each exterior angle. Form and solve an equation to find one exterior angle, the number of sides {{n}}, and the total sum of the interior angles.",
        hints: [
          "Let each exterior angle be {{e}}, so each interior angle is {{5e}}.",
          "Use {{interior + exterior = 180°}} to find {{e}}, then compute {{n = 360° / e}}.",
          "Finally apply {{(n - 2) * 180°}} (and double-check with {{n * \"interior\"}}).",
        ],
        modelAnswer:
          "Let the exterior angle be e, so the interior angle is 5e. Because interior + exterior = 180°, 5e + e = 180°, giving 6e = 180° and e = 30° (so each interior angle is 150°). The number of sides is n = 360° ÷ 30° = 12 (a regular dodecagon). Therefore the total interior angle sum is (12 − 2) × 180° = 10 × 180° = 1800° (check: 12 × 150° = 1800°).",
        markScheme: [
          {
            point: "Set up 5e + e = 180° (or 6e = 180°) using interior + exterior = 180°",
            keywords: ["5e + e", "6e = 180", "6e=180"],
          },
          {
            point: "Solve for the exterior angle e = 30°",
            keywords: ["30°", "30 degrees", "e = 30", "e=30"],
          },
          {
            point: "Calculate the number of sides n = 360° ÷ 30° = 12",
            keywords: ["n = 12", "n=12", "12 sides", "dodecagon"],
          },
          {
            point: "Calculate the interior angle sum as (12 − 2) × 180° = 1800°",
            keywords: ["1800"],
          },
        ],
        commonError:
          "Writing {{5e = 180°}} (forgetting to add the exterior angle {{e}} to make {{6e = 180°}}), which wrongly gives {{e = 36°}} and {{n = 10}}.",
      },
    ],
  },
  {
    id: "angles-bearings-p4",
    title: "Written Paper 4 — Multi-Step Proofs, Tilings & Navigation Problems",
    questions: [
      {
        id: "angles-bearings-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "three-figure-bearings",
        marks: 3,
        question:
          "A student records two bearings: `'45°'` for a boat sailing {{45°}} clockwise from due North, and `'040°'` for a ship sailing {{40°}} **anticlockwise** from due North. Identify the exact rule broken in each case and write both corrected three-figure bearings.",
        hints: [
          "Recall the three strict bearing rules: start at North, measure clockwise, write three digits.",
          "To convert an anticlockwise angle from North into a clockwise bearing, subtract from {{360°}}.",
        ],
        modelAnswer:
          "The first bearing '45°' breaks the three-digit rule because angles under 100° must have a leading zero; the corrected bearing is 045°. The second bearing '040°' was measured anticlockwise instead of clockwise from North; turning 40° anticlockwise from North equals 360° − 40° = 320° clockwise, so the corrected bearing is 320°.",
        markScheme: [
          {
            point: "Explain the missing leading zero / three-digit rule and correct the first bearing to 045°",
            keywords: ["045", "leading zero", "three-digit", "three digits"],
          },
          {
            point: "Explain the second mistake: bearings must be measured clockwise from North, not anticlockwise",
            keywords: ["clockwise", "instead of clockwise", "not anticlockwise"],
          },
          {
            point: "Calculate the corrected second bearing as 360° − 40° = 320°",
            keywords: ["320"],
          },
        ],
        commonError:
          "Subtracting {{40°}} from {{180°}} (giving {{140°}}) instead of subtracting from a full {{360°}} turn to convert anticlockwise to clockwise.",
      },
      {
        id: "angles-bearings-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        marks: 3,
        question:
          "Two straight lines {{EF}} and {{GH}} are crossed by a transversal. An angle at the upper crossing is {{(3x + 14)°}} and its **corresponding** angle at the lower crossing is {{(5x - 22)°}}. When {{x = 19}}, determine whether {{EF}} and {{GH}} are parallel, showing full working and the exact geometric reason.",
        hints: [
          "Substitute {{x = 19}} into BOTH expressions carefully.",
          "Compare the two values and recall the exact condition for corresponding angles on parallel lines.",
        ],
        modelAnswer:
          "Substituting x = 19 into the upper angle gives 3(19) + 14 = 57 + 14 = 71°. Substituting x = 19 into the lower angle gives 5(19) − 22 = 95 − 22 = 73°. If EF and GH were parallel, corresponding angles would have to be equal. Since 71° ≠ 73°, lines EF and GH are not parallel.",
        markScheme: [
          {
            point: "Evaluate both angles at x = 19 correctly: 71° and 73°",
            keywords: ["71", "73"],
          },
          {
            point: "State the geometric condition: corresponding angles on parallel lines must be equal",
            keywords: ["must be equal", "have to be equal", "are equal"],
          },
          {
            point: "Conclude that EF and GH are NOT parallel because 71° ≠ 73°",
            keywords: ["not parallel", "aren't parallel", "71° ≠ 73°", "unequal"],
          },
        ],
        commonError:
          "Solving {{3x + 14 = 5x - 22}} (which assumes the lines are already parallel and gives {{x = 18}}) instead of testing the given value {{x = 19}}.",
      },
      {
        id: "angles-bearings-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        marks: 4,
        question:
          "Horizontal parallel lines {{AB}} (top) and {{CD}} (bottom) are joined by a bent rod {{P → E → Q}}, with {{P}} on {{AB}}, {{Q}} on {{CD}}, and {{E}} to the right of {{P}} and {{Q}}. Given acute angle {{∠BPE = 37°}} and reflex angle {{∠PEQ = 264°}}, explain how a helper parallel line through {{E}} finds the acute angle {{∠DQE}}.",
        hints: [
          "First use angles around point {{E}} ({{360°}}) to find the obtuse interior bend angle {{∠PEQ}}.",
          "Draw a helper line through {{E}} parallel to both {{AB}} and {{CD}} to split that interior bend into two alternate angles.",
          "Subtract {{37°}} from the interior bend angle to get {{∠DQE}}.",
        ],
        modelAnswer:
          "Angles around point E sum to 360°, so the interior bend angle is 360° − 264° = 96°. Draw a horizontal helper line through E parallel to both AB and CD. By alternate angles on parallel lines, the upper part of the 96° bend equals ∠BPE = 37°. That leaves 96° − 37° = 59° for the lower part, and by alternate angles again, ∠DQE = 59° (verified by co-interior angles on the right: 143° + 121° = 264°, leaving 180° − 121° = 59°).",
        markScheme: [
          {
            point: "Find the interior bend angle 360° − 264° = 96° (or right-side co-interior angle 143°)",
            keywords: ["96°", "96 degrees", "= 96", "143"],
          },
          {
            point: "Introduce a helper line through E parallel to AB and CD",
            keywords: ["helper", "parallel to both", "parallel to ab"],
          },
          {
            point: "Use alternate angles to separate 37° and subtract 96° − 37° = 59°",
            keywords: ["alternate", "96 - 37", "96° - 37°"],
          },
          {
            point: "State the final angle ∠DQE = 59°",
            keywords: ["59°", "59 degrees", "= 59"],
          },
        ],
        commonError:
          "Subtracting {{264°}} from {{180°}} or adding {{37°}} to {{96°}} (getting {{133°}}) instead of recognising that {{96°}} is the sum of {{∠BPE}} and {{∠DQE}}.",
      },
      {
        id: "angles-bearings-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "polygon-angles",
        marks: 4,
        question:
          "A student claims that a regular polygon has every interior angle equal to {{152°}}. Prove mathematically why this is impossible, and determine the smallest integer greater than {{152°}} that **can** be the interior angle of a regular polygon (stating its number of sides).",
        hints: [
          "Calculate the exterior angle {{180° - 152° = 28°}} and test whether it divides {{360°}} cleanly.",
          "To make the interior angle larger than {{152°}}, the exterior angle must be **smaller** than {{28°}} and an exact factor of {{360°}}.",
        ],
        modelAnswer:
          "If each interior angle were 152°, each exterior angle would be 180° − 152° = 28°. Dividing 360° by 28° gives n = 360 / 28 = 12.86…, which is not a whole number of sides, so 152° is impossible. For a valid integer interior angle just above 152°, we need the largest factor of 360 below 28°, which is 24° (since 360 ÷ 24 = 15 sides). Subtracting from 180° gives 180° − 24° = 156° for a regular 15-sided polygon.",
        markScheme: [
          {
            point: "Find the exterior angle for 152° as 180° − 152° = 28°",
            keywords: ["28°", "28 degrees", "= 28"],
          },
          {
            point: "Show 360 ÷ 28 = 12.86 is not a whole number / integer, proving 152° is impossible",
            keywords: ["12.86", "12.85", "whole number", "integer", "not divide"],
          },
          {
            point: "Find the next valid exterior factor 24° giving n = 360 ÷ 24 = 15 sides",
            keywords: ["24°", "24 degrees", "15 sides", "= 15"],
          },
          {
            point: "State the smallest valid integer interior angle above 152° is 156°",
            keywords: ["156"],
          },
        ],
        commonError:
          "Dividing {{360°}} by the interior angle {{152°}} instead of the exterior angle {{28°}}, or picking {{n = 13}} without checking whether {{360° / 13}} is an integer angle.",
      },
      {
        id: "angles-bearings-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "polygon-angles",
        marks: 4,
        question:
          "A **regular octagon** and a **regular dodecagon** ({{12}} sides) share one complete edge on a flat surface without overlapping. Calculate the interior angle of each polygon and determine whether a third regular polygon can fit **exactly** into the remaining wedge gap at their shared vertex.",
        hints: [
          "Use {{180° - 360° / n}} to find the interior angle of both polygons.",
          "Subtract their sum from {{360°}} (angles around a point) to get the gap angle.",
          "Check whether the gap's exterior angle ({{180° - \"gap\"}}) divides {{360°}} evenly.",
        ],
        modelAnswer:
          "For a regular octagon, exterior = 360° ÷ 8 = 45°, so interior = 180° − 45° = 135°. For a regular dodecagon, exterior = 360° ÷ 12 = 30°, so interior = 180° − 30° = 150°. Angles around the shared vertex sum to 360°, leaving a gap of 360° − (135° + 150°) = 360° − 285° = 75°. A 75° interior angle requires an exterior angle of 180° − 75° = 105°, and 360 ÷ 105 = 3.43… (not an integer, sitting between 60° for a triangle and 90° for a square), so no regular polygon can fit exactly.",
        markScheme: [
          {
            point: "Calculate the regular octagon interior angle as 135°",
            keywords: ["135"],
          },
          {
            point: "Calculate the regular dodecagon interior angle as 150°",
            keywords: ["150"],
          },
          {
            point: "Find the remaining gap around the vertex as 360° − 285° = 75°",
            keywords: ["75°", "75 degrees", "= 75"],
          },
          {
            point: "Prove no regular polygon fits (180° − 75° = 105° does not divide 360°, or 75° lies between 60° and 90°)",
            keywords: ["105", "3.43", "no regular polygon", "cannot fit"],
          },
        ],
        commonError:
          "Subtracting {{285°}} from {{180°}} or stopping after finding {{75°}} without testing whether {{75°}} can be a regular polygon's interior angle.",
      },
      {
        id: "angles-bearings-p4-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        marks: 4,
        question:
          "One **regular {{18}}-sided polygon**, one **equilateral triangle**, and one **regular {{n}}-sided polygon** meet edge-to-edge around a single point with no gaps and no overlaps. Calculate the exact value of {{n}}, showing every stage clearly.",
        hints: [
          "Find one interior angle of the regular {{18}}-gon using {{180° - 360° / 18}}, and recall the interior angle of an equilateral triangle ({{60°}}).",
          "Subtract both interior angles from {{360°}} to get the interior angle of the regular {{n}}-gon.",
          "Convert that interior angle to its exterior angle ({{180° - \"interior\"}}) before dividing into {{360°}}.",
        ],
        modelAnswer:
          "The regular 18-gon has exterior angle 360° ÷ 18 = 20°, so its interior angle is 180° − 20° = 160°. An equilateral triangle has interior angle 60°. Since angles around a point sum to 360°, the interior angle of the n-gon is 360° − (160° + 60°) = 360° − 220° = 140°. Its exterior angle is 180° − 140° = 40°, giving n = 360° ÷ 40° = 9 sides (a regular nonagon).",
        markScheme: [
          {
            point: "Calculate the interior angle of the regular 18-gon as 160°",
            keywords: ["160"],
          },
          {
            point: "Use angles around a point (360°) with 60° to find the n-gon interior angle = 140°",
            keywords: ["140"],
          },
          {
            point: "Convert interior 140° to exterior angle 180° − 140° = 40°",
            keywords: ["40°", "40 degrees", "= 40"],
          },
          {
            point: "Divide 360° ÷ 40° to conclude n = 9 sides",
            keywords: ["n = 9", "n=9", "9 sides", "nonagon"],
          },
        ],
        commonError:
          "Dividing {{360°}} directly by the interior angle {{140°}} instead of finding the exterior angle {{40°}} first.",
      },
      {
        id: "angles-bearings-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        marks: 4,
        question:
          "In trapezium {{ABCD}}, side {{AB}} is parallel to side {{DC}}. Given {{∠DAB = (3x + 21)°}}, {{∠ADC = (2x - 1)°}}, and {{∠ABC = (4x - 16)°}}, calculate the size of all four interior angles of the trapezium and verify that they satisfy the quadrilateral angle sum.",
        hints: [
          "Because {{AB ∥ DC}}, {{∠DAB}} and {{∠ADC}} are co-interior angles summing to {{180°}}.",
          "Solve for {{x}}, then substitute {{x}} into {{∠DAB}}, {{∠ADC}}, and {{∠ABC}}.",
          "Use the second co-interior pair ({{∠ABC + ∠BCD = 180°}}) to find {{∠BCD}}, then add all four angles.",
        ],
        modelAnswer:
          "Because AB ∥ DC, ∠DAB and ∠ADC are co-interior angles summing to 180°: (3x + 21) + (2x − 1) = 180 → 5x + 20 = 180 → 5x = 160 → x = 32. Substituting x = 32 gives ∠DAB = 3(32) + 21 = 117°, ∠ADC = 2(32) − 1 = 63°, and ∠ABC = 4(32) − 16 = 112°. Using co-interior angles on AB ∥ DC again gives ∠BCD = 180° − 112° = 68°. Check: 117° + 63° + 112° + 68° = 360°, matching a quadrilateral's interior sum.",
        markScheme: [
          {
            point: "Set up co-interior equation 5x + 20 = 180 and solve x = 32",
            keywords: ["5x + 20", "x = 32", "x=32", "32"],
          },
          {
            point: "Calculate ∠DAB = 117° and ∠ADC = 63°",
            keywords: ["117", "63"],
          },
          {
            point: "Calculate ∠ABC = 112° and co-interior angle ∠BCD = 68°",
            keywords: ["112", "68"],
          },
          {
            point: "Verify the four interior angles sum to 360°",
            keywords: ["360"],
          },
        ],
        commonError:
          "Assuming the trapezium is symmetric (making {{∠ABC = ∠DAB}}) instead of using the two independent co-interior pairs between {{AB ∥ DC}}.",
      },
      {
        id: "angles-bearings-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        marks: 4,
        question:
          "A Coastguard vessel sails {{18}} km from Station {{A}} to Buoy {{B}} on a bearing of {{068°}}, then sails {{18}} km from {{B}} to Island {{C}} on a bearing of {{164°}}. Showing every step and geometric reason, calculate {{∠ABC}}, {{∠BAC}}, and the three-figure bearing of {{C}} from {{A}}.",
        hints: [
          "Find the back bearing of {{A}} from {{B}} ({{068° + 180°}}) and subtract {{164°}} to get {{∠ABC}}.",
          "Notice {{AB = BC = 18}} km makes triangle {{ABC}} isosceles — find the equal base angles {{∠BAC = ∠BCA}}.",
          "At {{A}}, ray {{AC}} sits clockwise from ray {{AB}} ({{068°}}) by {{∠BAC}}.",
        ],
        modelAnswer:
          "Using parallel North lines, the back bearing of A from B is 068° + 180° = 248°. Subtracting the bearing of C from B gives ∠ABC = 248° − 164° = 84°. Because AB = BC = 18 km, triangle ABC is isosceles with equal base angles, so ∠BAC = (180° − 84°) ÷ 2 = 96° ÷ 2 = 48°. Since C lies clockwise from ray AB as viewed from A, the bearing of C from A is 068° + 48° = 116°.",
        markScheme: [
          {
            point: "Find the back bearing of A from B as 068° + 180° = 248°",
            keywords: ["248"],
          },
          {
            point: "Calculate interior angle ∠ABC = 248° − 164° = 84°",
            keywords: ["84°", "84 degrees", "= 84"],
          },
          {
            point: "Identify isosceles triangle (AB = BC) and calculate ∠BAC = (180° − 84°) ÷ 2 = 48°",
            keywords: ["isosceles", "48°", "48 degrees", "= 48"],
          },
          {
            point: "Add 068° + 48° to get the bearing of C from A = 116°",
            keywords: ["116"],
          },
        ],
        commonError:
          "Forgetting to halve {{180° - 84° = 96°}} for the isosceles base angles, or subtracting {{48°}} from {{068°}} instead of turning clockwise.",
      },
      {
        id: "angles-bearings-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        marks: 5,
        question:
          "Two radar stations {{P}} and {{Q}} lie on an East–West line, with {{Q}} due East of {{P}}. A drone {{D}} is spotted on a bearing of {{042°}} from {{P}} and on a bearing of {{324°}} from {{Q}}. Calculate {{∠DPQ}}, {{∠DQP}}, {{∠PDQ}}, and the three-figure bearing of {{P}} from {{D}}, justifying each step.",
        hints: [
          "From {{P}}, {{Q}} is due East ({{090°}}); from {{Q}}, {{P}} is due West ({{270°}}).",
          "Use {{090°}} and {{270°}} to find interior angles {{∠DPQ}} and {{∠DQP}}, then use triangle angle sum ({{180°}}) for {{∠PDQ}}.",
          "For the bearing of {{P}} from {{D}}, apply the back-bearing rule to the bearing of {{D}} from {{P}} ({{042°}}).",
        ],
        modelAnswer:
          "Because Q is due East (090°) of P, ∠DPQ = 90° − 42° = 48°. Because P is due West (270°) of Q, ∠DQP = 324° − 270° = 54°. Angles in triangle PDQ sum to 180°, so ∠PDQ = 180° − 48° − 54° = 78°. Finally, using parallel North lines and the back-bearing rule on 042° (< 180°), the bearing of P from D is 042° + 180° = 222° (double-check at D: back bearing of Q from D is 324° − 180° = 144°, and 222° − 144° = 78°).",
        markScheme: [
          {
            point: "Calculate ∠DPQ = 90° − 42° = 48°",
            keywords: ["48°", "48 degrees", "= 48"],
          },
          {
            point: "Calculate ∠DQP = 324° − 270° = 54°",
            keywords: ["54°", "54 degrees", "= 54"],
          },
          {
            point: "Use triangle angle sum (180°) to find ∠PDQ = 180° − 48° − 54° = 78°",
            keywords: ["78°", "78 degrees", "= 78"],
          },
          {
            point: "Calculate the back bearing of P from D as 042° + 180° = 222°",
            keywords: ["222"],
          },
          {
            point: "Justify using cardinal bearings (090° / 270°), triangle angle sum, and parallel North / back-bearing rules",
            keywords: ["270", "triangle", "back-bearing", "back bearing", "parallel"],
          },
        ],
        commonError:
          "Using {{360° - 324° = 36°}} as {{∠DQP}} (that is the angle to North, not to West!), or subtracting {{180°}} from {{324°}} and calling {{144°}} the bearing of {{P}} from {{D}}.",
      },
      {
        id: "angles-bearings-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        marks: 5,
        question:
          "A regular **pentagon** {{ABCDE}} is drawn on a map with vertices labelled clockwise, and side {{AB}} runs on a bearing of {{038°}} (from {{A}} to {{B}}). Calculate one exterior angle and one interior angle of the pentagon, then find the three-figure bearings of {{C}} from {{B}}, {{D}} from {{C}}, and {{A}} from {{E}}.",
        hints: [
          "Find one exterior angle ({{360° / 5}}) and one interior angle ({{180° - \"exterior\"}}) of a regular pentagon.",
          "As you walk clockwise around vertices {{A → B → C → D → E → A}}, each side rotates clockwise by one **exterior** angle.",
          "Check {{A}} from {{E}} by continuing around the perimeter (or by reversing the bearing of {{E}} from {{A}}).",
        ],
        modelAnswer:
          "For a regular pentagon, each exterior angle is 360° ÷ 5 = 72° and each interior angle is 180° − 72° = 108°. Walking clockwise around the perimeter turns clockwise by one exterior angle (72°) at every vertex. Therefore: bearing of C from B = 038° + 72° = 110°; bearing of D from C = 110° + 72° = 182°; bearing of E from D = 182° + 72° = 254°; and bearing of A from E = 254° + 72° = 326° (check: turning one more 72° gives 398° − 360° = 038°, matching AB).",
        markScheme: [
          {
            point: "Calculate exterior angle = 72° and interior angle = 108°",
            keywords: ["72", "108"],
          },
          {
            point: "Add one exterior angle (72°) to the bearing at each clockwise corner (seen in the working, or implied by correct bearings)",
            keywords: ["exterior angle", "+ 72", "turns clockwise"],
          },
          {
            point: "Calculate the bearing of C from B as 038° + 72° = 110°",
            keywords: ["110"],
          },
          {
            point: "Calculate the bearing of D from C as 110° + 72° = 182°",
            keywords: ["182"],
          },
          {
            point: "Calculate the bearing of A from E as 326° (via 254° + 72° = 326°)",
            keywords: ["326"],
          },
        ],
        commonError:
          "Adding the **interior** angle ({{108°}}) instead of the **exterior** turning angle ({{72°}}) at each corner, or jumping straight from {{D}} to {{A}} while skipping side {{DE}} ({{254°}}).",
      },
    ],
  },
];
