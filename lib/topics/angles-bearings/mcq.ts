import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "angles-bearings-m1",
    title: "MCQ Paper 1 — Parallel Lines, Polygons & Bearings Basics",
    questions: [
      {
        id: "angles-bearings-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "parallel-lines-angles",
        question: "Two parallel lines are cut by a transversal. One interior angle measures {{68°}}. What is the size of its **alternate** angle?",
        options: ["68°", "112°", "22°", "292°"],
        answerIndex: 0,
        hints: [
          "Recall the exact rule for alternate angles on parallel lines.",
          "Alternate angles (Z-shape) are equal — they do not sum to {{180°}}.",
        ],
        explanation:
          "Alternate angles on parallel lines are equal, so the alternate angle is also {{68°}}. Getting {{112°}} confuses alternate angles with co-interior angles.",
      },
      {
        id: "angles-bearings-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "parallel-lines-angles",
        question: "Two parallel lines are cut by a transversal. One interior angle measures {{73°}}. What is the size of its **co-interior (allied)** angle?",
        options: ["73°", "107°", "17°", "287°"],
        answerIndex: 1,
        hints: [
          "Co-interior angles lie between the parallel lines on the same side of the transversal.",
          "They add up to {{180°}}, so compute {{180° - 73°}}.",
        ],
        explanation:
          "Co-interior angles between parallel lines sum to {{180°}}, so the co-interior angle is {{180° - 73° = 107°}}. Choosing {{73°}} treats co-interior angles as equal.",
      },
      {
        id: "angles-bearings-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "Which exact geometric reason proves that two angles sitting in the **same relative corner** at two parallel-line intersections are equal?",
        options: [
          "Alternate angles on parallel lines",
          "Co-interior angles on parallel lines",
          "Corresponding angles on parallel lines",
          "Vertically opposite intersecting angles",
        ],
        answerIndex: 2,
        hints: [
          "Think of translating one intersection straight down the transversal onto the other.",
          "Angles in matching positions are called corresponding angles (never write 'F-angles').",
        ],
        explanation:
          "Angles occupying matching corners at two parallel-line intersections are **corresponding angles**, which are always equal. Alternate angles sit on opposite sides between the parallels, and co-interior angles sum to {{180°}}.",
      },
      {
        id: "angles-bearings-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "Two vertically opposite angles measure {{(3x + 12)°}} and {{78°}}. Find the value of {{x}}.",
        options: ["18", "24", "30", "22"],
        answerIndex: 3,
        hints: [
          "Vertically opposite angles are equal.",
          "Set up {{3x + 12 = 78}} and solve for {{x}}.",
        ],
        explanation:
          "Vertically opposite angles are equal, so {{3x + 12 = 78}} → {{3x = 66}} → {{x = 22}}. Getting {{30}} comes from adding {{12}} instead of subtracting {{12}}.",
      },
      {
        id: "angles-bearings-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polygon-angles",
        question: "What is the sum of the **interior angles** of a hexagon ({{6}} sides)?",
        options: ["720°", "540°", "900°", "1080°"],
        answerIndex: 0,
        hints: [
          "Use the interior angle sum formula {{(n - 2) * 180°}}.",
          "A hexagon splits into {{6 - 2 = 4}} triangles.",
        ],
        explanation:
          "For {{n = 6}}, interior angle sum {{= (6 - 2) * 180° = 4 * 180° = 720°}}. Note {{540°}} is a pentagon and {{1080°}} is an octagon (and also what you get if you forget to subtract {{2}}!).",
      },
      {
        id: "angles-bearings-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polygon-angles",
        question: "What is the sum of the **exterior angles** of an irregular {{15}}-sided convex polygon?",
        options: ["2340°", "360°", "540°", "2700°"],
        answerIndex: 1,
        hints: [
          "Imagine walking once around the outside of the polygon.",
          "Does the sum of exterior angles depend on the number of sides?",
        ],
        explanation:
          "The exterior angles of ANY convex polygon (regular or irregular, no matter how many sides) always sum to one full turn: {{360°}}. The value {{2340°}} is the interior angle sum.",
      },
      {
        id: "angles-bearings-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "Calculate the size of ONE **exterior angle** of a regular octagon ({{8}} sides).",
        options: ["36°", "40°", "45°", "135°"],
        answerIndex: 2,
        hints: [
          "All {{8}} exterior angles of a regular octagon are equal and sum to {{360°}}.",
          "Calculate {{360° / 8}}.",
        ],
        explanation:
          "One exterior angle of a regular octagon is {{360° / 8 = 45°}}. Note {{135°}} is the **interior** angle ({{180° - 45°}}).",
      },
      {
        id: "angles-bearings-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "Calculate the size of ONE **interior angle** of a regular decagon ({{10}} sides).",
        options: ["36°", "135°", "140°", "144°"],
        answerIndex: 3,
        hints: [
          "Find one exterior angle first: {{360° / 10 = 36°}}.",
          "Subtract the exterior angle from {{180°}}.",
        ],
        explanation:
          "Each exterior angle is {{360° / 10 = 36°}}, so each interior angle is {{180° - 36° = 144°}}.",
      },
      {
        id: "angles-bearings-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "three-figure-bearings",
        question: "What is the three-figure bearing for the compass direction **South-West (SW)**?",
        options: ["225°", "135°", "315°", "045°"],
        answerIndex: 0,
        hints: [
          "South is {{180°}} and West is {{270°}}.",
          "South-West sits halfway between {{180°}} and {{270°}}.",
        ],
        explanation:
          "South is {{180°}} and turning a further {{45°}} clockwise toward West gives {{180° + 45° = 225°}}. By comparison, {{135°}} is SE and {{315°}} is NW.",
      },
      {
        id: "angles-bearings-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "three-figure-bearings",
        question: "A ship sails at an angle of {{42°}} clockwise from North. How must this bearing be written?",
        options: ["42°", "042°", "318°", "132°"],
        answerIndex: 1,
        hints: [
          "Check the three rules of bearings: North, Clockwise, 3 digits.",
          "Any bearing under {{100°}} needs a leading zero.",
        ],
        explanation:
          "Three-figure bearings must always have three digits, so {{42°}} clockwise from North is written **{{042°}}**. Writing {{42°}} breaks the three-figure rule.",
      },
      {
        id: "angles-bearings-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "Boat {{B}} lies {{50°}} **anticlockwise** from North when viewed from Lighthouse {{A}}. What is the three-figure bearing of {{B}} from {{A}}?",
        options: ["050°", "130°", "310°", "230°"],
        answerIndex: 2,
        hints: [
          "Bearings are always measured **clockwise** from North.",
          "Subtract {{50°}} from a full circle ({{360°}}).",
        ],
        explanation:
          "Turning {{50°}} anticlockwise from North is the exact same direction as turning {{360° - 50° = 310°}} clockwise from North.",
      },
      {
        id: "angles-bearings-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "On a nautical chart with scale {{1}} cm represents {{5}} km, two islands are {{35}} km apart in real life. How far apart should they be drawn on the chart?",
        options: ["5 cm", "6 cm", "8 cm", "7 cm"],
        answerIndex: 3,
        hints: [
          "Divide the real distance in km by the number of km per cm.",
          "Compute {{35 / 5}}.",
        ],
        explanation:
          "At {{1}} cm = {{5}} km, a real distance of {{35}} km scales to {{35 / 5 = 7}} cm on the drawing.",
      },
      {
        id: "angles-bearings-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "back-bearings-angle-rules",
        question: "The bearing of {{B}} from {{A}} is {{075°}}. What is the bearing of {{A}} from {{B}}?",
        options: ["255°", "105°", "285°", "165°"],
        answerIndex: 0,
        hints: [
          "Since {{075° < 180°}}, add {{180°}} to find the back bearing.",
          "Compute {{75 + 180}}.",
        ],
        explanation:
          "Using the back-bearing rule ({{theta < 180°}} → add {{180°}}): {{075° + 180° = 255°}}. Choosing {{105°}} gives the co-interior angle at {{B}} instead of the clockwise bearing.",
      },
      {
        id: "angles-bearings-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "The bearing of {{Q}} from {{P}} is {{230°}}. What is the three-figure bearing of {{P}} from {{Q}}?",
        options: ["040°", "050°", "130°", "410°"],
        answerIndex: 1,
        hints: [
          "Because {{230° >= 180°}}, subtract {{180°}} to stay within {{000°–359°}}.",
          "Remember to pad your answer to three digits!",
        ],
        explanation:
          "Since {{230° >= 180°}}, subtract {{180°}}: {{230° - 180° = 50°}}, written with three digits as **{{050°}}**. Adding {{180°}} produces {{410°}}, which exceeds {{360°}}.",
      },
      {
        id: "angles-bearings-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "Each exterior angle of a regular polygon measures {{30°}}. How many sides does the polygon have?",
        options: ["6", "10", "12", "15"],
        answerIndex: 2,
        hints: [
          "The exterior angles of a regular polygon are all equal and sum to {{360°}}.",
          "Use {{n = 360° / \"exterior angle\"}}.",
        ],
        explanation:
          "{{n = 360° / 30° = 12}} sides (a regular dodecagon). Dividing {{180°}} by {{30°}} mistakenly gives {{6}}.",
      },
      {
        id: "angles-bearings-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "A straight transversal crosses two parallel lines. An obtuse angle at the upper crossing measures {{124°}}. What is the size of the acute angle sitting adjacent to its **corresponding** angle on the lower parallel line?",
        options: ["124°", "66°", "34°", "56°"],
        answerIndex: 3,
        hints: [
          "Corresponding angles on parallel lines are equal, so the corresponding angle at the lower crossing is also {{124°}}.",
          "Angles on a straight line sum to {{180°}}: compute {{180° - 124°}}.",
        ],
        explanation:
          "The corresponding angle at the lower crossing equals {{124°}}, and the adjacent angle on that straight line is {{180° - 124° = 56°}}. Choosing {{124°}} stops at the corresponding angle without subtracting from {{180°}}.",
      },
      {
        id: "angles-bearings-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polygon-angles",
        question: "One interior angle of a convex polygon measures {{132°}}. What is the size of the **exterior** angle at that exact same vertex?",
        options: ["48°", "228°", "132°", "58°"],
        answerIndex: 0,
        hints: [
          "An interior angle and its exterior angle lie side by side on a straight extended edge.",
          "Subtract {{132°}} from {{180°}}, not from {{360°}}.",
        ],
        explanation:
          "Because interior and exterior angles form a straight line, the exterior angle is {{180° - 132° = 48°}}. Choosing {{228°}} computes {{360° - 132°}}, which is the **reflex** angle rather than the exterior angle.",
      },
      {
        id: "angles-bearings-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "three-figure-bearings",
        question: "To measure the bearing of **Lighthouse {{L}} from Port {{P}}**, where should you draw the North arrow and in which sense must you turn?",
        options: [
          "At Lighthouse L, turning clockwise from North to P",
          "At Port P, turning anticlockwise from North to L",
          "At Port P, turning clockwise from North to L",
          "At Lighthouse L, turning anticlockwise from North to P",
        ],
        answerIndex: 2,
        hints: [
          "Circle the word **from** — you always stand at the 'FROM' point.",
          "Three-figure bearings always start at North and turn clockwise.",
        ],
        explanation:
          "The bearing of {{L}} **from {{P}}** is always measured at {{P}}, starting at North and turning **clockwise** until pointing at {{L}}. Starting at {{L}} finds the reverse bearing of {{P}} from {{L}} instead.",
      },
      {
        id: "angles-bearings-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "To draw a reflex bearing of {{245°}} accurately using a {{180°}} protractor, which angle measurement produces the exact right ray?",
        options: [
          "65° clockwise past due East",
          "65° clockwise past due South",
          "115° clockwise from due North",
          "65° anticlockwise from due North",
        ],
        answerIndex: 1,
        hints: [
          "Due South is {{180°}} clockwise from due North.",
          "Find how many degrees past {{180°}} you must continue turning clockwise to reach {{245°}}.",
        ],
        explanation:
          "Since due South is {{180°}}, turning {{245° - 180° = 65°}} clockwise past due South lands exactly on {{245°}}. Measuring {{115°}} clockwise from North gives {{115°}} instead (you would need {{115°}} **anticlockwise** from North).",
      },
      {
        id: "angles-bearings-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "The bearing of Buoy {{B}} from Pier {{A}} is {{009°}}. What is the three-figure bearing of Pier {{A}} from Buoy {{B}}?",
        options: ["171°", "099°", "351°", "189°"],
        answerIndex: 3,
        hints: [
          "Check whether {{009°}} is less than {{180°}} or at least {{180°}}.",
          "Because {{009° < 180°}}, add {{180°}} to find the back bearing.",
        ],
        explanation:
          "Since {{009° < 180°}}, the back bearing is {{009° + 180° = 189°}}. Getting {{171°}} calculates the co-interior angle ({{180° - 9°}}) rather than turning clockwise from North at {{B}}.",
      },
    ],
  },
  {
    id: "angles-bearings-m2",
    title: "MCQ Paper 2 — Algebraic Angles, Polygons & Multi-Leg Bearings",
    questions: [
      {
        id: "angles-bearings-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "Two **co-interior** angles between parallel lines measure {{(2x + 10)°}} and {{(3x + 20)°}}. Find the value of {{x}}.",
        options: ["10", "25", "36", "30"],
        answerIndex: 3,
        hints: [
          "Co-interior angles between parallel lines sum to {{180°}}.",
          "Solve {{(2x + 10) + (3x + 20) = 180}}.",
        ],
        explanation:
          "Setting the sum to {{180°}}: {{5x + 30 = 180}} → {{5x = 150}} → {{x = 30}} (angles are {{70°}} and {{110°}}). Setting them equal gives {{x = -10}}, which is wrong because co-interior angles are supplementary, not equal.",
      },
      {
        id: "angles-bearings-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "Two **corresponding** angles on parallel lines measure {{(5x - 14)°}} and {{(2x + 31)°}}. Find the value of {{x}}.",
        options: ["15", "17", "23", "5"],
        answerIndex: 0,
        hints: [
          "Corresponding angles on parallel lines are equal.",
          "Solve {{5x - 14 = 2x + 31}}.",
        ],
        explanation:
          "Equating corresponding angles gives {{5x - 14 = 2x + 31}} → {{3x = 45}} → {{x = 15}} (both angles equal {{61°}}).",
      },
      {
        id: "angles-bearings-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "A bent wire connects two horizontal parallel bars. The top segment makes an interior angle of {{42°}} with the top bar and the bottom segment makes an interior angle of {{53°}} with the bottom bar (pointing toward the bend). What is the interior bend angle?",
        options: ["85°", "95°", "11°", "138°"],
        answerIndex: 1,
        hints: [
          "Draw a helper line parallel to both bars straight through the bend vertex.",
          "Each half of the bend angle is alternate to one of the given angles, so add them!",
        ],
        explanation:
          "A helper parallel line splits the bend into two alternate angles of {{42°}} and {{53°}}, giving {{42° + 53° = 95°}}.",
      },
      {
        id: "angles-bearings-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "Four interior angles of an irregular pentagon are {{100°}}, {{112°}}, {{98°}}, and {{125°}}. Calculate the fifth interior angle.",
        options: ["95°", "115°", "105°", "125°"],
        answerIndex: 2,
        hints: [
          "First find the interior angle sum of a pentagon: {{(5 - 2) * 180° = 540°}}.",
          "Add the four known angles ({{435°}}) and subtract from {{540°}}.",
        ],
        explanation:
          "A pentagon's interior angles sum to {{540°}}. The four known angles add up to {{435°}}, leaving {{540° - 435° = 105°}}.",
      },
      {
        id: "angles-bearings-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "Each interior angle of a regular polygon is {{150°}}. How many sides does this polygon have?",
        options: ["8", "10", "15", "12"],
        answerIndex: 3,
        hints: [
          "Convert to the exterior angle first: {{180° - 150° = 30°}}.",
          "Now divide {{360°}} by the exterior angle.",
        ],
        explanation:
          "Exterior angle {{= 180° - 150° = 30°}}, so number of sides {{n = 360° / 30° = 12}}.",
      },
      {
        id: "angles-bearings-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "Calculate the sum of the interior angles of a {{9}}-sided polygon (nonagon).",
        options: ["1260°", "1080°", "1440°", "1620°"],
        answerIndex: 0,
        hints: [
          "Use {{(n - 2) * 180°}} with {{n = 9}}.",
          "Compute {{7 * 180°}}.",
        ],
        explanation:
          "For {{n = 9}}, interior angle sum {{= (9 - 2) * 180° = 7 * 180° = 1260°}}. Getting {{1620°}} multiplies {{9 * 180°}} without subtracting {{2}}.",
      },
      {
        id: "angles-bearings-m2-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "Which of the following angles **cannot** be the interior angle of a regular polygon?",
        options: ["120°", "145°", "160°", "162°"],
        answerIndex: 1,
        hints: [
          "Find the corresponding exterior angle ({{180° - \"interior\"}}) for each option.",
          "A regular polygon exists only if the exterior angle divides {{360°}} into an exact whole number {{n}}.",
        ],
        explanation:
          "For {{145°}}, the exterior angle is {{180° - 145° = 35°}}, and {{360 / 35 = 10.29…}}, which is not a whole number of sides! The others give exact integers: {{n = 6, 18, 20}}.",
      },
      {
        id: "angles-bearings-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "Town {{B}} lies {{28°}} **south of due East** as seen from Town {{A}}. What is the three-figure bearing of {{B}} from {{A}}?",
        options: ["062°", "152°", "118°", "208°"],
        answerIndex: 2,
        hints: [
          "Due East is {{090°}}.",
          "Moving south of East turns further **clockwise**, so add {{28°}} to {{090°}}.",
        ],
        explanation:
          "Due East is {{090°}}. Turning {{28°}} clockwise toward South gives {{090° + 28° = 118°}}. Subtracting {{28°}} gives {{062°}} (north of East).",
      },
      {
        id: "angles-bearings-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "Island {{Y}} lies {{18°}} **west of due South** as seen from Port {{X}}. What is the three-figure bearing of {{Y}} from {{X}}?",
        options: ["162°", "252°", "018°", "198°"],
        answerIndex: 3,
        hints: [
          "Due South has bearing {{180°}}.",
          "Turning toward West from South continues clockwise, so add {{18°}} to {{180°}}.",
        ],
        explanation:
          "South is {{180°}}, and {{18°}} clockwise past South toward West gives {{180° + 18° = 198°}}.",
      },
      {
        id: "angles-bearings-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "The bearing of Beacon {{M}} from Ship {{S}} is {{312°}}. What is the bearing of Ship {{S}} from Beacon {{M}}?",
        options: ["132°", "048°", "228°", "122°"],
        answerIndex: 0,
        hints: [
          "Since {{312° >= 180°}}, subtract {{180°}}.",
          "Compute {{312 - 180}}.",
        ],
        explanation:
          "Because {{312° >= 180°}}, the back bearing is {{312° - 180° = 132°}}. Notice the quadrants match opposites: NW ({{312°}}) reverses to SE ({{132°}}) ✓.",
      },
      {
        id: "angles-bearings-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "The bearing of Village {{B}} from Village {{A}} is {{184°}}. Write the three-figure bearing of {{A}} from {{B}}.",
        options: ["040°", "004°", "356°", "176°"],
        answerIndex: 1,
        hints: [
          "Since {{184° >= 180°}}, subtract {{180°}}.",
          "Pad single-digit bearings with TWO leading zeros so there are three figures!",
        ],
        explanation:
          "{{184° - 180° = 4°}}, which must be written with three digits as **{{004°}}**.",
      },
      {
        id: "angles-bearings-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "A ship sails from {{A}} to {{B}} on a bearing of {{050°}}, then turns at {{B}} to sail to {{C}} on a bearing of {{130°}}. Calculate the interior angle {{∠ABC}}.",
        options: ["80°", "130°", "100°", "110°"],
        answerIndex: 2,
        hints: [
          "Find the back bearing of {{A}} from {{B}}: {{050° + 180° = 230°}}.",
          "Subtract the bearing of {{C}} from {{B}} ({{130°}}) from {{230°}}.",
        ],
        explanation:
          "At {{B}}, the ray {{BA}} has bearing {{050° + 180° = 230°}} and the ray {{BC}} has bearing {{130°}}. Therefore {{∠ABC = 230° - 130° = 100°}}. (Check with co-interior angles: {{360° - (180° - 50°) - 130° = 100°}} ✓.)",
      },
      {
        id: "angles-bearings-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "A light aircraft flies from {{P}} to {{Q}} on a bearing of {{115°}}, then turns at {{Q}} to fly to {{R}} on a bearing of {{220°}}. Find the interior angle {{∠PQR}}.",
        options: ["105°", "65°", "115°", "75°"],
        answerIndex: 3,
        hints: [
          "First find the back bearing of {{P}} from {{Q}}.",
          "Compute the clockwise angle between the two rays leaving {{Q}}: {{QP}} (bearing {{295°}}) and {{QR}} (bearing {{220°}}).",
        ],
        explanation:
          "The back bearing of {{P}} from {{Q}} is {{115° + 180° = 295°}}. Since {{QR}} leaves {{Q}} on bearing {{220°}}, the interior angle is {{∠PQR = 295° - 220° = 75°}}.",
      },
      {
        id: "angles-bearings-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "In a regular polygon, each interior angle is **{{4}} times** the size of each exterior angle. How many sides does the polygon have?",
        options: ["10", "8", "12", "15"],
        answerIndex: 0,
        hints: [
          "Let the exterior angle be {{e}}, so the interior angle is {{4e}}.",
          "Use {{4e + e = 180°}} to find {{e}}, then compute {{n = 360° / e}}.",
        ],
        explanation:
          "With exterior angle {{e}} and interior angle {{4e}}, {{4e + e = 180°}} gives {{e = 36°}}, so {{n = 360° / 36° = 10}} sides (check: interior {{= 144° = 4 * 36°}} ✓).",
      },
      {
        id: "angles-bearings-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "In triangle {{ABC}}, a straight line through {{C}} parallel to base {{AB}} forms an angle of {{44°}} with side {{AC}} on one side and {{61°}} with side {{BC}} on the other side. Find {{∠ACB}}.",
        options: ["105°", "75°", "65°", "85°"],
        answerIndex: 1,
        hints: [
          "The three angles at vertex {{C}} sit along the straight parallel line.",
          "Angles on a straight line sum to {{180°}}: calculate {{180° - 44° - 61°}}.",
        ],
        explanation:
          "Because the three angles at {{C}} lie on a straight line, {{∠ACB = 180° - 44° - 61° = 75°}} (this is also the classic proof that triangle angles sum to {{180°}}, since {{44°}} and {{61°}} are alternate to {{∠A}} and {{∠B}}!).",
      },
      {
        id: "angles-bearings-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "Two straight lines {{AB}} and {{CD}} are cut by a transversal. Between the two lines on the same side of the transversal, the angles measure {{112°}} and {{68°}}. What can you conclude about {{AB}} and {{CD}}?",
        options: [
          "Not parallel because alternate angles must be equal",
          "Not parallel because 112° and 68° are unequal",
          "Parallel because co-interior angles sum to 180°",
          "Parallel because vertically opposite angles are equal",
        ],
        answerIndex: 2,
        hints: [
          "Angles between two lines on the same side of a transversal are a co-interior pair.",
          "Add {{112° + 68°}} and check whether the total equals {{180°}}.",
        ],
        explanation:
          "Since {{112° + 68° = 180°}}, the co-interior (allied) angles are supplementary, which proves {{AB}} and {{CD}} are parallel. Thinking they are not parallel because {{112° != 68°}} wrongly expects co-interior angles to be equal.",
      },
      {
        id: "angles-bearings-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "From a single vertex of an {{11}}-sided convex polygon, all possible diagonals are drawn to non-adjacent vertices. How many non-overlapping triangles are created inside the polygon?",
        options: ["8", "10", "11", "9"],
        answerIndex: 3,
        hints: [
          "An {{n}}-sided polygon always splits into {{n - 2}} triangles from one vertex.",
          "Substitute {{n = 11}} into {{n - 2}}.",
        ],
        explanation:
          "From one vertex of an {{n}}-gon, {{n - 3 = 8}} diagonals slice the shape into {{n - 2 = 11 - 2 = 9}} non-overlapping triangles. Choosing {{8}} counts the diagonals drawn rather than the triangles formed.",
      },
      {
        id: "angles-bearings-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "On a map with scale {{1}} cm represents {{6}} km, Town {{T}} is {{4.5}} cm from City {{C}} on a bearing of {{215°}}. What is the actual distance from {{C}} to {{T}} and in which compass quadrant does {{T}} lie from {{C}}?",
        options: [
          "27 km, South-West quadrant",
          "27 km, South-East quadrant",
          "24 km, South-West quadrant",
          "27 km, North-West quadrant",
        ],
        answerIndex: 0,
        hints: [
          "Multiply {{4.5}} cm by {{6}} km/cm to convert the map length.",
          "Check which two main compass points ({{180°}} South and {{270°}} West) bracket {{215°}}.",
        ],
        explanation:
          "The actual distance is {{4.5 * 6 = 27}} km, and because {{215°}} lies between South ({{180°}}) and West ({{270°}}), Town {{T}} sits in the **South-West quadrant**. Choosing South-East confuses {{215°}} with {{090°–180°}}.",
      },
      {
        id: "angles-bearings-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "The four interior angles of an irregular quadrilateral measure {{(2x + 10)°}}, {{(3x - 5)°}}, {{(x + 25)°}}, and {{(4x - 20)°}}. Calculate the size of the **largest** interior angle.",
        options: ["35°", "100°", "120°", "130°"],
        answerIndex: 2,
        hints: [
          "Interior angles of any quadrilateral sum to {{(4 - 2) * 180° = 360°}}.",
          "Collect like terms to solve {{10x + 10 = 360}}, then substitute {{x}} into every expression to find the largest.",
        ],
        explanation:
          "Summing all four angles gives {{10x + 10 = 360}} → {{10x = 350}} → {{x = 35}}. The four angles are {{80°}}, {{100°}}, {{60°}}, and {{4(35) - 20 = 120°}}, so the largest is {{120°}}. Selecting {{35°}} stops at {{x}} instead of substituting back.",
      },
      {
        id: "angles-bearings-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "A cyclist rides from {{A}} to {{B}} on a bearing of {{064°}}. At {{B}}, the cyclist makes a **clockwise** turn toward {{C}} so that the interior angle {{∠ABC = 110°}}. What is the three-figure bearing of {{C}} from {{B}}?",
        options: ["174°", "134°", "354°", "046°"],
        answerIndex: 1,
        hints: [
          "Find the back bearing of {{A}} from {{B}}: {{064° + 180° = 244°}}.",
          "Because the cyclist turned clockwise from {{064°}}, ray {{BC}} sits {{110°}} anticlockwise from ray {{BA}} ({{244°}}), so subtract {{110°}} from {{244°}}.",
        ],
        explanation:
          "The back bearing of {{A}} from {{B}} is {{064° + 180° = 244°}}. Turning clockwise from {{064°}} puts {{BC}} between {{064°}} and {{244°}}, so the bearing of {{C}} from {{B}} is {{244° - 110° = 134°}} (equivalently, turning clockwise by exterior angle {{180° - 110° = 70°}} gives {{064° + 70° = 134°}}). Getting {{174°}} wrongly adds the interior angle {{110°}} directly to {{064°}}.",
      },
    ],
  },
  {
    id: "angles-bearings-m3",
    title: "MCQ Paper 3 — Exam Mastery & Multi-Step Geometry",
    questions: [
      {
        id: "angles-bearings-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "In parallelogram {{ABCD}}, {{∠DAB = 64°}}. What is the size of {{∠ABC}}?",
        options: ["64°", "126°", "116°", "26°"],
        answerIndex: 2,
        hints: [
          "Opposite sides {{AD}} and {{BC}} of a parallelogram are parallel.",
          "{{∠DAB}} and {{∠ABC}} are co-interior angles, so they sum to {{180°}}.",
        ],
        explanation:
          "Since {{AD ∥ BC}}, {{∠DAB}} and {{∠ABC}} are co-interior angles summing to {{180°}}, giving {{∠ABC = 180° - 64° = 116°}}.",
      },
      {
        id: "angles-bearings-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "Lines {{AB}} and {{CD}} are parallel. Point {{E}} lies on {{AB}} and points {{F, G}} lie on {{CD}} with {{EF = EG}}. If the alternate angle {{∠AEF = 52°}} (with {{F}} between {{C}} and {{G}}), calculate {{∠FEG}}.",
        options: ["52°", "64°", "104°", "76°"],
        answerIndex: 3,
        hints: [
          "Use alternate angles on parallel lines to find {{∠EFG = 52°}}.",
          "Because {{EF = EG}}, triangle {{EFG}} is isosceles with equal base angles {{∠EFG = ∠EGF = 52°}}.",
        ],
        explanation:
          "Alternate angles give {{∠EFG = 52°}}. Because {{EF = EG}}, base angles of isosceles {{△EFG}} are equal, so {{∠EGF = 52°}}, leaving {{∠FEG = 180° - 52° - 52° = 76°}}.",
      },
      {
        id: "angles-bearings-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "The sum of the interior angles of a polygon is {{1440°}}. How many sides does the polygon have?",
        options: ["10", "8", "12", "9"],
        answerIndex: 0,
        hints: [
          "Set {{(n - 2) * 180 = 1440}}.",
          "Divide {{1440}} by {{180}} first to get {{n - 2}}, then add {{2}}!",
        ],
        explanation:
          "{{1440 / 180 = 8}}, so {{n - 2 = 8}} and {{n = 10}} sides. Forgetting to add {{2}} back gives the trap answer {{8}}.",
      },
      {
        id: "angles-bearings-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "A regular hexagon and a square share one complete side without overlapping. What is the angle of the remaining wedge gap at their shared vertex?",
        options: ["120°", "150°", "135°", "140°"],
        answerIndex: 1,
        hints: [
          "Find the interior angle of a regular hexagon ({{120°}}) and a square ({{90°}}).",
          "Angles around the shared vertex sum to {{360°}}.",
        ],
        explanation:
          "At the shared vertex, the hexagon contributes {{120°}} and the square contributes {{90°}}, leaving {{360° - 120° - 90° = 150°}} (an exact fit for a regular dodecagon!).",
      },
      {
        id: "angles-bearings-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "Two regular octagons are placed edge-to-edge on a flat floor without overlapping. What angle is left between their outer sides at the shared vertex?",
        options: ["45°", "60°", "90°", "135°"],
        answerIndex: 2,
        hints: [
          "First find one interior angle of a regular octagon: {{180° - 360° / 8 = 135°}}.",
          "Subtract both octagon angles from {{360°}}.",
        ],
        explanation:
          "Each regular octagon has interior angle {{135°}}. Two together take {{270°}}, leaving {{360° - 270° = 90°}} — which is why octagons and squares tile bathroom floors together!",
      },
      {
        id: "angles-bearings-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "Four exterior angles of an irregular pentagon are {{65°}}, {{78°}}, {{82°}}, and {{59°}}. Calculate the fifth **interior** angle of the pentagon.",
        options: ["76°", "84°", "114°", "104°"],
        answerIndex: 3,
        hints: [
          "All five exterior angles sum to {{360°}}, so find the fifth exterior angle first.",
          "Then subtract that exterior angle from {{180°}} to get the interior angle!",
        ],
        explanation:
          "The fifth exterior angle is {{360° - (65° + 78° + 82° + 59°) = 360° - 284° = 76°}}. Therefore the fifth **interior** angle is {{180° - 76° = 104°}}. Choosing {{76°}} stops one step too early.",
      },
      {
        id: "angles-bearings-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "From Base {{O}}, Camp {{A}} is {{6}} km due East ({{090°}}), and Camp {{B}} is {{6}} km due South of {{A}} ({{180°}} from {{A}}). What is the bearing of {{B}} from {{O}}?",
        options: ["135°", "045°", "225°", "120°"],
        answerIndex: 0,
        hints: [
          "Sketch {{OAB}}: {{OA = AB = 6}} km and {{∠OAB = 90°}}, making it a right-angled isosceles triangle.",
          "So {{∠AOB = 45°}} clockwise past East ({{090°}}).",
        ],
        explanation:
          "Because {{OA = AB}} with a {{90°}} turn at {{A}}, {{∠AOB = 45°}}. Turning {{45°}} clockwise from due East ({{090°}}) gives {{090° + 45° = 135°}} (due South-East).",
      },
      {
        id: "angles-bearings-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "A drone starts flying on a bearing of {{340°}} and rotates {{55°}} **clockwise**. What is its new three-figure bearing?",
        options: ["285°", "035°", "025°", "055°"],
        answerIndex: 1,
        hints: [
          "Add {{55°}} to {{340°}}.",
          "Whenever a clockwise bearing crosses {{360°}}, subtract {{360°}} and write three digits.",
        ],
        explanation:
          "{{340° + 55° = 395°}}, which wraps past North ({{360°}}) to {{395° - 360° = 35°}}, written as **{{035°}}**. Getting {{285°}} turned anticlockwise instead of clockwise.",
      },
      {
        id: "angles-bearings-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "The bearing of Station {{B}} from Station {{A}} is {{148°}}. What is the acute **co-interior** angle formed between the North line at {{B}} and the line segment {{BA}}?",
        options: ["328°", "148°", "32°", "58°"],
        answerIndex: 2,
        hints: [
          "The North lines at {{A}} and {{B}} are parallel.",
          "Co-interior angles sum to {{180°}}: compute {{180° - 148°}}.",
        ],
        explanation:
          "Because the North lines at {{A}} and {{B}} are parallel, the co-interior angle at {{B}} is {{180° - 148° = 32°}}. Note {{328°}} is the back bearing of {{A}} from {{B}}.",
      },
      {
        id: "angles-bearings-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "Three buoys {{A, B, C}} satisfy {{AB = AC}}. From {{A}}, the bearing of {{B}} is {{040°}} and the bearing of {{C}} is {{110°}}. Calculate the bearing of {{C}} from {{B}}.",
        options: ["110°", "145°", "275°", "165°"],
        answerIndex: 3,
        hints: [
          "First find {{∠BAC = 110° - 40° = 70°}}.",
          "Because {{AB = AC}}, base angles are equal: {{∠ABC = (180° - 70°) / 2 = 55°}}.",
          "Find the back bearing of {{A}} from {{B}} ({{220°}}) and subtract {{55°}} (turning anticlockwise from {{BA}} to {{BC}}).",
        ],
        explanation:
          "{{∠BAC = 70°}}, so in isosceles {{△ABC}}, {{∠ABC = (180° - 70°) / 2 = 55°}}. At {{B}}, the bearing of {{A}} is {{040° + 180° = 220°}}, and {{BC}} sits {{55°}} anticlockwise from {{BA}}, giving {{220° - 55° = 165°}}.",
      },
      {
        id: "angles-bearings-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "A ship sails from {{P}} to {{Q}} on bearing {{070°}} and then sails an equal distance from {{Q}} to {{R}} on bearing {{190°}} (so {{PQ = QR}}). Calculate the bearing of {{P}} from {{R}}.",
        options: ["310°", "070°", "290°", "320°"],
        answerIndex: 0,
        hints: [
          "Find {{∠PQR}}: back bearing of {{P}} from {{Q}} is {{250°}}, so {{∠PQR = 250° - 190° = 60°}}.",
          "With {{PQ = QR}} and {{∠PQR = 60°}}, {{△PQR}} is equilateral ({{∠QRP = 60°}})!",
          "Back bearing of {{Q}} from {{R}} is {{010°}}; turn {{60°}} anticlockwise from {{010°}} to face {{P}}.",
        ],
        explanation:
          "Back bearing of {{P}} from {{Q}} is {{250°}}, giving {{∠PQR = 250° - 190° = 60°}}. Because {{PQ = QR}}, {{△PQR}} is equilateral, so {{∠QRP = 60°}}. At {{R}}, {{RQ}} has bearing {{190° - 180° = 010°}}, and turning {{60°}} anticlockwise to {{RP}} gives {{010° - 60° + 360° = 310°}}.",
      },
      {
        id: "angles-bearings-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "The four exterior angles of a convex quadrilateral are {{x}}, {{2x}}, {{3x}}, and {{4x}}. Find the size of the **smallest interior** angle of the quadrilateral.",
        options: ["144°", "36°", "72°", "108°"],
        answerIndex: 1,
        hints: [
          "Exterior angles sum to {{360°}}, so solve {{x + 2x + 3x + 4x = 360°}}.",
          "The smallest interior angle pairs with the LARGEST exterior angle ({{4x}}).",
        ],
        explanation:
          "{{10x = 360°}} gives {{x = 36°}}. The largest exterior angle is {{4x = 144°}}, so the smallest interior angle is {{180° - 144° = 36°}}.",
      },
      {
        id: "angles-bearings-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "Two co-interior angles between parallel lines are in the ratio {{4 : 5}}. What is the positive difference between the two angles?",
        options: ["10°", "40°", "20°", "80°"],
        answerIndex: 2,
        hints: [
          "Co-interior angles sum to {{180°}}.",
          "Split {{180°}} into {{4 + 5 = 9}} equal parts, then find the difference ({{1}} part).",
        ],
        explanation:
          "Total parts {{= 4 + 5 = 9}}, so {{1}} part {{= 180° / 9 = 20°}}. The angles are {{80°}} and {{100°}}, whose difference is {{100° - 80° = 20°}}.",
      },
      {
        id: "angles-bearings-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "An aircraft flies on a bearing of {{290°}} toward waypoint {{B}}, then turns {{135°}} **clockwise** at {{B}} to head for {{C}}. What is the bearing of {{C}} from {{B}}?",
        options: ["155°", "110°", "055°", "065°"],
        answerIndex: 3,
        hints: [
          "Continuing straight past {{B}} keeps the bearing {{290°}}.",
          "Add the clockwise turn {{135°}} and subtract {{360°}} when crossing North.",
        ],
        explanation:
          "{{290° + 135° = 425°}}, and subtracting a full {{360°}} circle gives {{425° - 360° = 65°}}, written as **{{065°}}**.",
      },
      {
        id: "angles-bearings-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "Each interior angle of a regular polygon measures {{168°}}. How many sides does this polygon have?",
        options: ["30", "24", "18", "36"],
        answerIndex: 0,
        hints: [
          "Find one exterior angle first: {{180° - 168° = 12°}}.",
          "Divide {{360°}} by {{12°}}.",
        ],
        explanation:
          "Exterior angle {{= 180° - 168° = 12°}}, so {{n = 360° / 12° = 30}} sides (check: {{(30 - 2) * 180° / 30 = 28 * 6° = 168°}} ✓).",
      },
      {
        id: "angles-bearings-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "Horizontal parallel lines {{AB}} (top) and {{CD}} (bottom) are joined by a bent path {{P → E → Q}}, with {{P}} on {{AB}}, {{Q}} on {{CD}}, and {{E}} to the right of both {{P}} and {{Q}}. Given acute angles {{∠BPE = 34°}} and {{∠DQE = 51°}}, calculate the **reflex** angle {{∠PEQ}}.",
        options: ["85°", "275°", "265°", "175°"],
        answerIndex: 1,
        hints: [
          "Draw a helper line through {{E}} parallel to {{AB}} and {{CD}} to split the acute bend angle into two alternate angles.",
          "Find the acute angle {{∠PEQ = 34° + 51° = 85°}}, then subtract from {{360°}} for the reflex angle.",
        ],
        explanation:
          "Using a helper parallel line through {{E}}, alternate angles make the acute bend {{34° + 51° = 85°}}, so the reflex angle around point {{E}} is {{360° - 85° = 275°}} (also verified by co-interior angles {{146° + 129° = 275°}}). Selecting {{85°}} gives the acute angle instead of the reflex angle.",
      },
      {
        id: "angles-bearings-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "Sides {{AB}} and {{DC}} of a regular pentagon {{ABCDE}} are extended beyond {{B}} and {{C}} until they meet at a point {{P}} outside the pentagon. Calculate {{∠BPC}}.",
        options: ["72°", "108°", "36°", "54°"],
        answerIndex: 2,
        hints: [
          "Angles {{∠PBC}} and {{∠PCB}} are exterior angles of the regular pentagon.",
          "Find each exterior angle ({{360° / 5 = 72°}}) and use the angle sum of triangle {{PBC}}.",
        ],
        explanation:
          "Each exterior angle of a regular pentagon is {{360° / 5 = 72°}}, so {{∠PBC = ∠PCB = 72°}}. In triangle {{PBC}}, {{∠BPC = 180° - 72° - 72° = 36°}}. Choosing {{72°}} stops at the exterior angle instead of completing the triangle.",
      },
      {
        id: "angles-bearings-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "At every corner of a regular polygon, the interior angle and exterior angle are in the ratio {{7 : 2}}. How many vertices does this polygon have?",
        options: ["7", "14", "18", "9"],
        answerIndex: 3,
        hints: [
          "Interior and exterior angles at any vertex sum to {{180°}}.",
          "Share {{180°}} in the ratio {{7 : 2}} to find one exterior angle, then compute {{n = 360° / \"exterior\"}}.",
        ],
        explanation:
          "The {{7 + 2 = 9}} parts total {{180°}}, so {{1}} part {{= 20°}} and the exterior angle is {{2 * 20° = 40°}}. Therefore the polygon has {{n = 360° / 40° = 9}} vertices (a regular nonagon). Getting {{18}} divides {{360°}} by {{1}} part ({{20°}}) instead of {{2}} parts ({{40°}}).",
      },
      {
        id: "angles-bearings-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "Lighthouse {{B}} lies due East ({{090°}}) of Lighthouse {{A}}. A ship {{S}} is on a bearing of {{038°}} from {{A}} and on a bearing of {{316°}} from {{B}}. Calculate {{∠ASB}}.",
        options: ["98°", "82°", "74°", "106°"],
        answerIndex: 1,
        hints: [
          "At {{A}}, {{∠SAB = 90° - 38° = 52°}}. At {{B}}, {{A}} is due West ({{270°}}), so {{∠SBA = 316° - 270° = 46°}}.",
          "Subtract {{∠SAB}} and {{∠SBA}} from {{180°}} (or use back bearings at {{S}}: {{218° - 136°}}).",
        ],
        explanation:
          "Since {{∠SAB = 90° - 38° = 52°}} and {{∠SBA = 316° - 270° = 46°}}, angles in triangle {{ASB}} give {{∠ASB = 180° - 52° - 46° = 82°}} (matching the back-bearing difference {{218° - 136° = 82°}}). Choosing {{98°}} adds {{52° + 46°}} without subtracting from {{180°}}.",
      },
      {
        id: "angles-bearings-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "three-figure-bearings",
        question: "A survey vessel travels on a bearing of {{285°}}, turns {{115°}} **anticlockwise**, and then rotates {{228°}} **clockwise**. What is its final three-figure bearing?",
        options: ["038°", "172°", "268°", "322°"],
        answerIndex: 0,
        hints: [
          "Anticlockwise subtracts from the bearing and clockwise adds to it: compute {{285° - 115° + 228°}}.",
          "Subtract {{360°}} when crossing North and write your answer with three digits.",
        ],
        explanation:
          "Turning {{115°}} anticlockwise gives {{285° - 115° = 170°}}, then turning {{228°}} clockwise gives {{170° + 228° = 398°}}, which wraps around {{360°}} to {{398° - 360° = 038°}}. Getting {{172°}} swaps clockwise and anticlockwise ({{285° + 115° - 228°}}).",
      },
    ],
  },
  {
    id: "angles-bearings-m4",
    title: "MCQ Paper 4 — Parallel Rules, Polygons & Compass Fluency",
    questions: [
      {
        id: "angles-bearings-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "parallel-lines-angles",
        question: "A student writes `'x = 55° because of Z-angles'` in an assessment. Why will an examiner award **0 marks** for this reason?",
        options: [
          "Z-angles always sum to 180° rather than being equal",
          "Parallel lines only form F-angles and C-angles",
          "Informal letter names are rejected; write alternate angles",
          "You must state vertically opposite angles for Z-shapes",
        ],
        answerIndex: 2,
        hints: [
          "Check the exam gold standard for naming parallel-line angle pairs.",
          "Informal letter nicknames are never accepted as formal geometric reasons.",
        ],
        explanation:
          "Exam boards award 0 marks for informal letter nicknames like 'Z-angle', 'F-angle', or 'C-angle' — you must write **alternate angles** (on parallel lines). Claiming Z-angles sum to {{180°}} confuses alternate angles with co-interior angles.",
      },
      {
        id: "angles-bearings-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "parallel-lines-angles",
        question: "Two straight lines cross at a single intersection, forming four angles. One of the angles measures {{137°}}. What is the size of its **vertically opposite** angle?",
        options: ["137°", "43°", "223°", "47°"],
        answerIndex: 0,
        hints: [
          "Vertically opposite angles sit directly across an X-shaped crossing.",
          "Are vertically opposite angles equal or supplementary?",
        ],
        explanation:
          "Vertically opposite angles formed by two crossing straight lines are always equal, so the opposite angle is also {{137°}}. Choosing {{43°}} finds the adjacent angle on a straight line ({{180° - 137°}}) instead.",
      },
      {
        id: "angles-bearings-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "parallel-lines-angles",
        question: "Two parallel lines are crossed by a transversal. One angle measures {{118°}}. What is the size of its **corresponding** angle?",
        options: ["62°", "28°", "242°", "118°"],
        answerIndex: 3,
        hints: [
          "Corresponding angles occupy the same relative corner at each parallel intersection.",
          "Translating one parallel line onto the other shows corresponding angles are equal.",
        ],
        explanation:
          "Corresponding angles on parallel lines are equal, so the corresponding angle measures {{118°}}. Selecting {{62°}} subtracts from {{180°}}, mistaking corresponding angles for co-interior angles.",
      },
      {
        id: "angles-bearings-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "A straight transversal crosses two parallel lines, forming eight angles in total across the two intersections. One of the acute angles measures {{39°}}. How many of the eight angles measure {{141°}}?",
        options: ["2", "4", "6", "3"],
        answerIndex: 1,
        hints: [
          "First notice that {{180° - 39° = 141°}} is the obtuse angle adjacent to {{39°}}.",
          "Count how many obtuse angles sit at the upper crossing and how many sit at the lower crossing.",
        ],
        explanation:
          "At each parallel crossing there are two vertically opposite acute angles ({{39°}}) and two vertically opposite obtuse angles ({{180° - 39° = 141°}}), giving {{2 + 2 = 4}} angles measuring {{141°}} in total. Choosing {{2}} counts only one intersection.",
      },
      {
        id: "angles-bearings-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "Two straight lines {{MN}} and {{PQ}} appear roughly parallel in an unlabelled sketch, with no parallel arrows marked and no statement that {{MN ∥ PQ}}. A transversal meets {{MN}} at {{74°}}. What can you deduce about the matching corner angle on {{PQ}}?",
        options: [
          "Nothing certain; parallel arrows or a parallel fact are required",
          "It must equal 74° because corresponding angles are always equal",
          "It must equal 106° because the lines look almost parallel",
          "It must equal 74° whenever one transversal crosses two lines",
        ],
        answerIndex: 0,
        hints: [
          "Can you apply parallel-line angle laws just because lines look parallel in a diagram?",
          "Check what evidence a diagram or question must provide before using corresponding angles.",
        ],
        explanation:
          "You may only use corresponding, alternate, or co-interior rules when lines are marked with matching parallel arrows or explicitly stated to be parallel. Assuming the angle equals {{74°}} falls into the classic trap of trusting a rough sketch.",
      },
      {
        id: "angles-bearings-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polygon-angles",
        question: "A stained-glass window is shaped like a convex pentagon ({{5}} straight sides). What is the total sum of its five interior angles?",
        options: ["360°", "720°", "540°", "900°"],
        answerIndex: 2,
        hints: [
          "Use the polygon interior sum formula {{(n - 2) * 180°}}.",
          "Substitute {{n = 5}}: compute {{3 * 180°}}.",
        ],
        explanation:
          "For {{n = 5}}, the interior angle sum is {{(5 - 2) * 180° = 3 * 180° = 540°}}. Choosing {{900°}} uses {{5 * 180°}} without subtracting {{2}} first.",
      },
      {
        id: "angles-bearings-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polygon-angles",
        question: "Find the size of ONE **exterior angle** of a regular **hexagon** ({{6}} sides).",
        options: ["120°", "60°", "72°", "45°"],
        answerIndex: 1,
        hints: [
          "The exterior angles of any regular polygon are equal and sum to {{360°}}.",
          "Divide {{360°}} by {{6}}.",
        ],
        explanation:
          "One exterior angle of a regular hexagon is {{360° / 6 = 60°}}. Choosing {{120°}} gives the **interior** angle ({{180° - 60°}}) rather than the exterior angle.",
      },
      {
        id: "angles-bearings-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "Calculate the size of ONE **interior angle** of a regular **pentagon** ({{5}} sides).",
        options: ["72°", "120°", "90°", "108°"],
        answerIndex: 3,
        hints: [
          "Use the exterior-angle shortcut: find {{360° / 5}} first.",
          "Subtract that exterior angle from {{180°}}.",
        ],
        explanation:
          "Each exterior angle of a regular pentagon is {{360° / 5 = 72°}}, so each interior angle is {{180° - 72° = 108°}}. Selecting {{72°}} stops at the exterior angle.",
      },
      {
        id: "angles-bearings-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "A programmable rover drives around a closed regular polygonal track, turning clockwise by an exterior angle of {{18°}} at every corner until it returns to its starting edge. How many straight sides does the track have?",
        options: ["10", "18", "20", "24"],
        answerIndex: 2,
        hints: [
          "Returning to the starting direction means all exterior turning angles sum to one full {{360°}} turn.",
          "Use {{n = 360° / 18°}}.",
        ],
        explanation:
          "Because the exterior turning angles of any convex polygon sum to {{360°}}, the track has {{n = 360° / 18° = 20}} sides. Getting {{10}} comes from dividing {{180°}} by {{18°}} instead of {{360°}}.",
      },
      {
        id: "angles-bearings-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "A pupil calculates the exterior angle of a regular hexagon as {{360° - 120° = 240°}}. What angle did the pupil actually find, and what is the true exterior angle?",
        options: [
          "The reflex angle; the true exterior angle is 60°",
          "The obtuse angle; the true exterior angle is 120°",
          "The interior sum; the true exterior angle is 72°",
          "The reflex angle; the true exterior angle is 30°",
        ],
        answerIndex: 0,
        hints: [
          "An angle between {{180°}} and {{360°}} is called a reflex angle.",
          "Remember {{interior + exterior = 180°}} along a straight extended side.",
        ],
        explanation:
          "Subtracting {{120°}} from {{360°}} gives the {{240°}} **reflex angle** around the outside of the corner, whereas the exterior angle sits on a straight line with the interior angle: {{180° - 120° = 60°}}.",
      },
      {
        id: "angles-bearings-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "three-figure-bearings",
        question: "What is the three-figure bearing for the compass direction **South-East (SE)**?",
        options: ["045°", "135°", "225°", "315°"],
        answerIndex: 1,
        hints: [
          "East is {{090°}} and South is {{180°}}.",
          "South-East lies halfway between {{090°}} and {{180°}}.",
        ],
        explanation:
          "Turning {{45°}} clockwise past due East ({{090°}}) gives {{090° + 45° = 135°}} for South-East. Choosing {{225°}} gives South-West and {{045°}} gives North-East.",
      },
      {
        id: "angles-bearings-m4-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "three-figure-bearings",
        question: "A rescue launch heads {{7°}} clockwise from due North. How must this direction be recorded as a three-figure bearing?",
        options: ["7°", "070°", "07°", "007°"],
        answerIndex: 3,
        hints: [
          "Three-figure bearings must always contain exactly three digits.",
          "Pad single-digit angles with two leading zeros at the front.",
        ],
        explanation:
          "Angles below {{10°}} need two leading zeros to satisfy the three-digit rule, giving **{{007°}}**. Writing {{070°}} changes the angle to seventy degrees, while {{7°}} and {{07°}} have too few digits.",
      },
      {
        id: "angles-bearings-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "A radio beacon is detected on a bearing of {{284°}} from a harbour. In which compass quadrant does the beacon lie?",
        options: [
          "North-West quadrant",
          "South-West quadrant",
          "North-East quadrant",
          "South-East quadrant",
        ],
        answerIndex: 0,
        hints: [
          "Compare {{284°}} with the four cardinal bearings: {{N = 000°}} (or {{360°}}), {{E = 090°}}, {{S = 180°}}, {{W = 270°}}.",
          "{{284°}} is {{14°}} clockwise past due West ({{270°}}).",
        ],
        explanation:
          "Because {{284°}} lies strictly between West ({{270°}}) and North ({{360°}}), the beacon sits in the **North-West quadrant**. Choosing South-West confuses {{284°}} with bearings between {{180°}} and {{270°}}.",
      },
      {
        id: "angles-bearings-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "On a coastal chart with scale {{1}} cm represents {{3}} km, a lighthouse is drawn {{8.5}} cm from the pier. What is the real-life distance between the pier and the lighthouse?",
        options: ["11.5 km", "24.5 km", "25.5 km", "28.5 km"],
        answerIndex: 2,
        hints: [
          "Multiply the drawn distance in centimetres by {{3}} km/cm.",
          "Split {{8.5 * 3}} into {{8 * 3 + 0.5 * 3}}.",
        ],
        explanation:
          "At {{1}} cm = {{3}} km, the actual distance is {{8.5 * 3 = 24 + 1.5 = 25.5}} km. Getting {{11.5}} km mistakenly adds {{8.5 + 3}} instead of multiplying.",
      },
      {
        id: "angles-bearings-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "Beacon {{K}} lies {{34°}} **east of due South** when viewed from Island {{J}}. What is the three-figure bearing of {{K}} from {{J}}?",
        options: ["214°", "124°", "056°", "146°"],
        answerIndex: 3,
        hints: [
          "Due South has bearing {{180°}} and due East has bearing {{090°}}.",
          "Moving east from South turns **anticlockwise** from {{180°}}, so subtract {{34°}} from {{180°}}.",
        ],
        explanation:
          "Due South is {{180°}}, and turning {{34°}} toward East moves anticlockwise to {{180° - 34° = 146°}}. Getting {{214°}} adds {{34°}} instead of subtracting, placing the beacon **west** of South.",
      },
      {
        id: "angles-bearings-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "back-bearings-angle-rules",
        question: "A rescue helicopter flies straight from Helipad {{H}} to a hiker at {{K}} on a bearing of {{115°}}. On what three-figure bearing must the helicopter fly to return directly from {{K}} to {{H}}?",
        options: ["065°", "295°", "245°", "205°"],
        answerIndex: 1,
        hints: [
          "Returning from {{K}} to {{H}} requires the back bearing of {{115°}}.",
          "Since {{115° < 180°}}, add {{180°}}.",
        ],
        explanation:
          "Because {{115° < 180°}}, the return (back) bearing is {{115° + 180° = 295°}}. Choosing {{065°}} computes the co-interior angle ({{180° - 115°}}) instead of the clockwise bearing from North at {{K}}.",
      },
      {
        id: "angles-bearings-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "back-bearings-angle-rules",
        question: "A ferry crosses from Island {{J}} to Harbour {{K}} on a bearing of {{305°}}. What three-figure bearing should the captain steer on the direct return voyage from {{K}} back to {{J}}?",
        options: ["055°", "115°", "235°", "125°"],
        answerIndex: 3,
        hints: [
          "Check whether {{305°}} is less than {{180°}} or at least {{180°}}.",
          "Since {{305° >= 180°}}, subtract {{180°}}.",
        ],
        explanation:
          "Because {{305° >= 180°}}, subtract {{180°}}: {{305° - 180° = 125°}} (reversing NW to SE). Choosing {{055°}} subtracts {{305°}} from {{360°}} instead of subtracting {{180°}}.",
      },
      {
        id: "angles-bearings-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "A student tries to find the back bearing of {{268°}} by calculating {{268° + 180° = 448°}}. Why is {{448°}} invalid, and what is the correct three-figure back bearing?",
        options: [
          "Bearings stay in 000°–359°; subtract 180° to get 088°",
          "Bearings stay in 000°–359°; subtract 180° to get 092°",
          "Bearings stay in 000°–180°; subtract 268° from 360° for 092°",
          "Bearings stay in 000°–359°; divide 448° by 2 to get 224°",
        ],
        answerIndex: 0,
        hints: [
          "Valid three-figure bearings run strictly from {{000°}} to {{359°}}.",
          "Since {{268° >= 180°}}, compute {{268° - 180°}} (equivalently {{448° - 360°}}) and pad with a leading zero.",
        ],
        explanation:
          "Bearings must lie in {{000°–359°}}, so whenever the forward bearing is {{>= 180°}} you subtract {{180°}}: {{268° - 180° = 88°}}, written with three digits as **{{088°}}**. Getting {{092°}} mistakenly computes {{360° - 268°}}.",
      },
      {
        id: "angles-bearings-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "The bearing of Buoy {{Y}} from Buoy {{X}} is {{180°}} (due South). What is the three-figure bearing of Buoy {{X}} from Buoy {{Y}}?",
        options: ["090°", "000°", "270°", "180°"],
        answerIndex: 1,
        hints: [
          "If {{Y}} is due South of {{X}}, which compass direction is {{X}} from {{Y}}?",
          "Apply the rule for {{theta >= 180°}}: {{180° - 180°}} written with three digits.",
        ],
        explanation:
          "Since {{180° >= 180°}}, subtracting {{180°}} gives {{000°}} (due North — the exact opposite of due South). Choosing {{180°}} forgets to reverse the direction.",
      },
      {
        id: "angles-bearings-m4-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "Three marker buoys {{A}}, {{B}}, and {{C}} lie along a single straight line in that order. The bearing of {{B}} from {{A}} is {{076°}}. What is the three-figure bearing of {{A}} from {{C}}?",
        options: ["076°", "104°", "256°", "284°"],
        answerIndex: 2,
        hints: [
          "Because {{A}}, {{B}}, and {{C}} sit on one straight line in order, {{C}} lies on the exact same bearing {{076°}} from {{A}}.",
          "Now find the back bearing of {{A}} from {{C}} by adding {{180°}} to {{076°}}.",
        ],
        explanation:
          "Since {{A}}, {{B}}, and {{C}} are collinear in order, the bearing of {{C}} from {{A}} is also {{076°}}. Reversing the direction gives the bearing of {{A}} from {{C}} as {{076° + 180° = 256°}}. Selecting {{076°}} forgets to reverse from {{A}} to {{C}}.",
      },
    ],
  },
  {
    id: "angles-bearings-m5",
    title: "MCQ Paper 5 — Algebra, Irregular Polygons & Multi-Step Bearings",
    questions: [
      {
        id: "angles-bearings-m5-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "Two **alternate** angles on parallel lines measure {{(7x - 19)°}} and {{(4x + 26)°}}. Calculate the size of **each angle**.",
        options: ["15°", "86°", "94°", "105°"],
        answerIndex: 1,
        hints: [
          "Alternate angles on parallel lines are equal, so solve {{7x - 19 = 4x + 26}} for {{x}} first.",
          "Substitute your value of {{x}} back into {{7x - 19}} to find the actual angle size.",
        ],
        explanation:
          "Equating alternate angles gives {{7x - 19 = 4x + 26}} → {{3x = 45}} → {{x = 15}}. Substituting back yields {{7(15) - 19 = 86°}} (check: {{4(15) + 26 = 86°}} ✓). Selecting {{15°}} stops at {{x}} without finding the angle.",
      },
      {
        id: "angles-bearings-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "Two **co-interior** angles between parallel lines measure {{(3x - 7)°}} and {{(5x + 11)°}}. Calculate the size of the **smaller** angle.",
        options: ["22°", "121°", "66°", "59°"],
        answerIndex: 3,
        hints: [
          "Co-interior angles sum to {{180°}}, so solve {{(3x - 7) + (5x + 11) = 180}}.",
          "Substitute {{x}} into both expressions and pick the smaller angle.",
        ],
        explanation:
          "Summing to {{180°}} gives {{8x + 4 = 180}} → {{8x = 176}} → {{x = 22}}. The two angles are {{3(22) - 7 = 59°}} and {{5(22) + 11 = 121°}}, so the smaller angle is {{59°}}. Choosing {{121°}} gives the larger angle and {{22°}} is just {{x}}.",
      },
      {
        id: "angles-bearings-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parallel-lines-angles",
        question: "In triangle {{ABC}}, point {{D}} lies on {{AB}} and point {{E}} lies on {{AC}} such that {{DE}} is parallel to {{BC}}. Given {{∠ADE = 58°}} and {{∠ACB = 73°}}, calculate {{∠BAC}}.",
        options: ["49°", "58°", "131°", "65°"],
        answerIndex: 0,
        hints: [
          "Because {{DE ∥ BC}}, {{∠ABC}} and {{∠ADE}} are corresponding angles.",
          "Now use the interior angle sum of triangle {{ABC}} ({{180°}}).",
        ],
        explanation:
          "By corresponding angles on {{DE ∥ BC}}, {{∠ABC = ∠ADE = 58°}}. Angles in triangle {{ABC}} sum to {{180°}}, so {{∠BAC = 180° - 58° - 73° = 49°}}. Choosing {{131°}} adds {{58° + 73°}} without subtracting from {{180°}}.",
      },
      {
        id: "angles-bearings-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "In parallelogram {{PQRS}}, diagonal {{PR}} bisects {{∠QPS}}. If {{∠QPR = 34°}}, calculate {{∠PQR}}.",
        options: ["68°", "146°", "112°", "122°"],
        answerIndex: 2,
        hints: [
          "Because {{PR}} bisects {{∠QPS}}, the full corner angle is {{∠QPS = 2 * 34° = 68°}}.",
          "Opposite sides {{PS}} and {{QR}} of a parallelogram are parallel, so {{∠QPS}} and {{∠PQR}} are co-interior.",
        ],
        explanation:
          "Since {{PR}} bisects {{∠QPS}}, {{∠QPS = 68°}}. Because {{PS ∥ QR}}, co-interior angles sum to {{180°}}, giving {{∠PQR = 180° - 68° = 112°}}. Choosing {{146°}} subtracts only half the angle ({{180° - 34°}}) from {{180°}}.",
      },
      {
        id: "angles-bearings-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "Two horizontal parallel lines {{AB}} and {{CD}} are connected by a zig-zag path {{P → E → Q}} (with {{E}} between the lines). Given {{∠BPE = (2x + 11)°}}, {{∠DQE = (3x - 6)°}}, and interior bend angle {{∠PEQ = 105°}}, find the value of {{x}}.",
        options: ["17", "22", "35", "20"],
        answerIndex: 3,
        hints: [
          "A helper parallel line through {{E}} splits {{∠PEQ}} into two alternate angles equal to {{∠BPE}} and {{∠DQE}}.",
          "Solve {{(2x + 11) + (3x - 6) = 105}}.",
        ],
        explanation:
          "By alternate angles on a helper parallel line through {{E}}, {{(2x + 11) + (3x - 6) = 105}} → {{5x + 5 = 105}} → {{5x = 100}} → {{x = 20}} (angles {{51°}} and {{54°}}, sum {{105°}} ✓). Getting {{35}} mistakenly sets the sum equal to {{180°}} instead of {{105°}}.",
      },
      {
        id: "angles-bearings-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "A wooden clock frame is shaped like a convex dodecagon ({{12}} sides). What is the total sum of all {{12}} of its interior angles?",
        options: ["2160°", "1800°", "1440°", "1620°"],
        answerIndex: 1,
        hints: [
          "Apply the interior angle sum formula {{(n - 2) * 180°}} with {{n = 12}}.",
          "Compute {{10 * 180°}}.",
        ],
        explanation:
          "For {{n = 12}}, interior angle sum {{= (12 - 2) * 180° = 10 * 180° = 1800°}}. Getting {{2160°}} forgets to subtract {{2}} and multiplies {{12 * 180°}} instead.",
      },
      {
        id: "angles-bearings-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "Six interior angles of an irregular heptagon ({{7}} sides) measure {{120°}}, {{135°}}, {{118°}}, {{142°}}, {{126°}}, and {{131°}}. Calculate the seventh interior angle.",
        options: ["118°", "138°", "128°", "308°"],
        answerIndex: 2,
        hints: [
          "First find the interior angle sum of a heptagon: {{(7 - 2) * 180° = 900°}}.",
          "Add the six known angles ({{772°}}) and subtract from {{900°}}.",
        ],
        explanation:
          "A heptagon's interior angles sum to {{(7 - 2) * 180° = 900°}}. The six given angles total {{772°}}, leaving {{900° - 772° = 128°}}. Choosing {{308°}} mistakenly uses the octagon angle sum ({{1080°}}) instead of {{900°}}.",
      },
      {
        id: "angles-bearings-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polygon-angles",
        question: "A ceramic artist designs a regular polygonal fountain whose corners each have an interior angle of {{162°}}. How many straight edges does the fountain have?",
        options: ["20", "18", "16", "24"],
        answerIndex: 0,
        hints: [
          "Find one exterior angle first: {{180° - 162°}}.",
          "Divide {{360°}} by that exterior angle to get {{n}}.",
        ],
        explanation:
          "Each exterior angle is {{180° - 162° = 18°}}, so the number of straight edges is {{n = 360° / 18° = 20}}. Choosing {{18}} gives the size of the exterior angle in degrees rather than the number of sides.",
      },
      {
        id: "angles-bearings-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "An architect measures all the interior angles of a convex floor plan and finds their total is {{2340°}}. How many straight walls enclose the room?",
        options: ["13", "14", "16", "15"],
        answerIndex: 3,
        hints: [
          "Set {{(n - 2) * 180 = 2340}}.",
          "Divide {{2340}} by {{180}} to find {{n - 2}}, then remember to add {{2}}!",
        ],
        explanation:
          "Dividing {{2340 / 180 = 13}} gives {{n - 2 = 13}}, so {{n = 13 + 2 = 15}} walls. Choosing {{13}} forgets to add {{2}} back after dividing by {{180°}}.",
      },
      {
        id: "angles-bearings-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "An engineer wants to build a regular polygonal mirror ring whose equal corner angles all have the same whole-number size. Which of these corner angles is **possible** for a regular polygon?",
        options: ["148°", "165°", "155°", "142°"],
        answerIndex: 1,
        hints: [
          "Subtract each candidate interior angle from {{180°}} to find its exterior angle.",
          "A regular polygon exists only if that exterior angle divides {{360°}} with no remainder.",
        ],
        explanation:
          "For {{165°}}, the exterior angle is {{180° - 165° = 15°}}, and {{360° / 15° = 24}}, an exact whole number of sides. The other candidates give exterior angles {{32°}}, {{25°}}, and {{38°}}, none of which divide {{360°}} evenly.",
      },
      {
        id: "angles-bearings-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "A lighthouse lies {{26°}} **south of due West** as seen from a harbour. What is the three-figure bearing of the lighthouse from the harbour?",
        options: ["244°", "296°", "206°", "154°"],
        answerIndex: 0,
        hints: [
          "Due West is {{270°}} and due South is {{180°}}.",
          "Moving south from West turns **anticlockwise** toward {{180°}}, so subtract {{26°}} from {{270°}}.",
        ],
        explanation:
          "Due West is {{270°}}, so turning {{26°}} south toward {{180°}} gives {{270° - 26° = 244°}}. Selecting {{296°}} adds {{26°}} to {{270°}}, placing the lighthouse **north** of due West instead.",
      },
      {
        id: "angles-bearings-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "A yacht changes course from a bearing of {{328°}} to a bearing of {{042°}} by making the **smaller** possible turn. Through what angle and in which direction did the yacht turn?",
        options: [
          "286° clockwise",
          "74° anticlockwise",
          "74° clockwise",
          "84° clockwise",
        ],
        answerIndex: 2,
        hints: [
          "Count how many degrees clockwise it takes to reach due North ({{360°}}) from {{328°}}.",
          "Then add the extra {{42°}} clockwise past North.",
        ],
        explanation:
          "Turning clockwise from {{328°}} to North ({{360°}}) is {{32°}}, and continuing to {{042°}} adds {{42°}}, making {{32° + 42° = 74°}} **clockwise**. Choosing {{74°}} anticlockwise would steer to {{254°}}, while {{286°}} is the long way round.",
      },
      {
        id: "angles-bearings-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "On a scale map, two islands that are {{42}} km apart in real life are drawn {{6}} cm apart. Using the same map scale, what real distance is represented by a segment measuring {{9.5}} cm?",
        options: ["57 km", "66.5 km", "63.5 km", "76 km"],
        answerIndex: 1,
        hints: [
          "First find the unit scale: divide {{42}} km by {{6}} cm to see what {{1}} cm represents.",
          "Multiply {{9.5}} cm by the number of km per cm.",
        ],
        explanation:
          "Each {{1}} cm represents {{42 / 6 = 7}} km, so {{9.5}} cm represents {{9.5 * 7 = 66.5}} km. Choosing {{57}} km multiplies by {{6}} instead of finding the scale factor {{7}} km/cm first.",
      },
      {
        id: "angles-bearings-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "A radar station at {{R}} detects a boat on a bearing of {{205°}}. To plot this line from {{R}} with a {{180°}} protractor, a navigator chooses to measure **anticlockwise** from due North. What angle should the navigator measure?",
        options: ["25°", "115°", "145°", "155°"],
        answerIndex: 3,
        hints: [
          "Clockwise and anticlockwise angles from North to the same ray add up to a full {{360°}} turn.",
          "Compute {{360° - 205°}}.",
        ],
        explanation:
          "Measuring {{360° - 205° = 155°}} anticlockwise from North lands on the exact same ray as {{205°}} clockwise. Selecting {{25°}} finds {{205° - 180°}}, which is the angle clockwise past due **South**, not anticlockwise from North.",
      },
      {
        id: "angles-bearings-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "three-figure-bearings",
        question: "A ship is heading exactly halfway between **South** ({{180°}}) and **South-West** ({{225°}}). What is this direction as a bearing?",
        options: ["202.5°", "195°", "207.5°", "212.5°"],
        answerIndex: 0,
        hints: [
          "The angle between South ({{180°}}) and South-West ({{225°}}) is {{45°}}.",
          "Find half of {{45°}} and add it to {{180°}} (or average {{180°}} and {{225°}}).",
        ],
        explanation:
          "Halfway between {{180°}} and {{225°}} is {{(180° + 225°) / 2 = 202.5°}} (adding {{22.5°}} clockwise past due South). Getting {{212.5°}} mistakenly adds {{32.5°}} instead of {{22.5°}}.",
      },
      {
        id: "angles-bearings-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "After running from Checkpoint {{C}} to Summit {{S}} on a bearing of {{192°}}, a mountain runner reverses direction to head straight back to {{C}}. What is the runner's return three-figure bearing?",
        options: ["12°", "168°", "012°", "348°"],
        answerIndex: 2,
        hints: [
          "Because {{192° >= 180°}}, subtract {{180°}} to get the back bearing.",
          "Make sure your final bearing has three digits!",
        ],
        explanation:
          "Subtracting {{180°}} gives {{192° - 180° = 12°}}, which must be padded with a leading zero to **{{012°}}**. Writing {{12°}} breaks the three-figure bearing rule, while {{168°}} computes {{360° - 192°}}.",
      },
      {
        id: "angles-bearings-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "back-bearings-angle-rules",
        question: "The bearing of Harbour {{H}} from Lighthouse {{L}} is {{043°}}. What is the **obtuse co-interior angle** formed between the North line at {{H}} and the line segment {{HL}}?",
        options: ["137°", "223°", "043°", "147°"],
        answerIndex: 0,
        hints: [
          "All North lines are parallel, so the bearing at {{L}} and the interior angle at {{H}} are co-interior.",
          "Compute {{180° - 43°}}.",
        ],
        explanation:
          "Because the North lines at {{L}} and {{H}} are parallel, co-interior angles sum to {{180°}}, giving {{180° - 43° = 137°}}. Choosing {{223°}} calculates the back bearing of {{L}} from {{H}} instead of the co-interior angle.",
      },
      {
        id: "angles-bearings-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "A ferry leaves Port {{A}} on a bearing of {{136°}} to reach Island {{B}}, then turns at {{B}} to sail to Port {{C}} on a bearing of {{258°}}. Calculate the interior angle {{∠ABC}}.",
        options: ["122°", "58°", "68°", "44°"],
        answerIndex: 1,
        hints: [
          "Find the back bearing of {{A}} from {{B}}: {{136° + 180° = 316°}}.",
          "Subtract the bearing of {{C}} from {{B}} ({{258°}}) from {{316°}}.",
        ],
        explanation:
          "At {{B}}, ray {{BA}} has back bearing {{136° + 180° = 316°}} and ray {{BC}} has bearing {{258°}}, so {{∠ABC = 316° - 258° = 58°}}. Getting {{122°}} subtracts {{258° - 136°}} directly, finding the exterior turning angle instead of the interior angle.",
      },
      {
        id: "angles-bearings-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "A surveyor walks from {{X}} to {{Y}} on a bearing of {{218°}}, then turns at {{Y}} to walk to {{Z}} on a bearing of {{124°}}. Calculate the interior angle {{∠XYZ}}.",
        options: ["94°", "38°", "104°", "86°"],
        answerIndex: 3,
        hints: [
          "Since {{218° >= 180°}}, find the back bearing of {{X}} from {{Y}} by subtracting {{180°}}.",
          "Now find the angle between ray {{YX}} ({{038°}}) and ray {{YZ}} ({{124°}}).",
        ],
        explanation:
          "The back bearing of {{X}} from {{Y}} is {{218° - 180° = 038°}}. Turning clockwise from ray {{YX}} ({{038°}}) to ray {{YZ}} ({{124°}}) gives {{∠XYZ = 124° - 38° = 86°}}. Choosing {{94°}} computes {{218° - 124°}} without finding the back bearing first.",
      },
      {
        id: "angles-bearings-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "From Harbour {{H}}, Buoy {{A}} is on a bearing of {{320°}} and Buoy {{B}} is on a bearing of {{050°}}, with {{HA = HB}}. Calculate the three-figure bearing of {{B}} from {{A}}.",
        options: ["185°", "085°", "095°", "135°"],
        answerIndex: 2,
        hints: [
          "Find {{∠AHB}} crossing due North: {{(360° - 320°) + 50° = 90°}}.",
          "Since {{HA = HB}}, triangle {{HAB}} is right-angled isosceles, so {{∠HAB = 45°}}.",
          "Find the back bearing of {{H}} from {{A}} ({{140°}}) and turn {{45°}} anticlockwise from {{AH}} to {{AB}}.",
        ],
        explanation:
          "{{∠AHB = 40° + 50° = 90°}}, so in isosceles {{△HAB}}, {{∠HAB = (180° - 90°) / 2 = 45°}}. At {{A}}, ray {{AH}} has back bearing {{320° - 180° = 140°}}, and ray {{AB}} lies {{45°}} anticlockwise from {{AH}}, giving {{140° - 45° = 095°}}. Choosing {{185°}} turns {{45°}} clockwise instead of anticlockwise.",
      },
    ],
  },
  {
    id: "angles-bearings-m6",
    title: "MCQ Paper 6 — Higher-Tier Proofs, Tilings & Bearing Geometry",
    questions: [
      {
        id: "angles-bearings-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "Lines {{AB}} and {{CD}} are parallel. Point {{E}} lies on {{AB}} and points {{F}} and {{G}} lie on {{CD}} (with {{F}} to the left of {{G}}). Given {{∠AEF = 63°}} and {{∠EGF = 49°}}, calculate {{∠FEG}}.",
        options: ["112°", "54°", "78°", "68°"],
        answerIndex: 3,
        hints: [
          "Use alternate angles on {{AB ∥ CD}} to find {{∠EFG = ∠AEF = 63°}}.",
          "Now apply the interior angle sum of triangle {{EFG}} ({{180°}}).",
        ],
        explanation:
          "By alternate angles on {{AB ∥ CD}}, {{∠EFG = 63°}}. In triangle {{EFG}}, {{∠FEG = 180° - 63° - 49° = 68°}} (also verified along straight line {{AEB}}: {{180° - 63° - 49° = 68°}}). Choosing {{112°}} adds {{63° + 49°}} without subtracting from {{180°}}.",
      },
      {
        id: "angles-bearings-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "In parallelogram {{PQRS}}, {{∠PQR = (5x - 18)°}} and the opposite angle {{∠PSR = (3x + 24)°}}. Calculate the size of the adjacent angle {{∠QRS}}.",
        options: ["87°", "93°", "21°", "103°"],
        answerIndex: 1,
        hints: [
          "Opposite angles of a parallelogram are equal: solve {{5x - 18 = 3x + 24}} to find {{x}} and then {{∠PQR}}.",
          "Because {{PQ ∥ SR}}, {{∠PQR}} and {{∠QRS}} are co-interior angles summing to {{180°}}.",
        ],
        explanation:
          "Equating opposite angles gives {{5x - 18 = 3x + 24}} → {{2x = 42}} → {{x = 21}}, so {{∠PQR = 5(21) - 18 = 87°}}. By co-interior angles on {{PQ ∥ SR}}, {{∠QRS = 180° - 87° = 93°}}. Selecting {{87°}} forgets the final co-interior step.",
      },
      {
        id: "angles-bearings-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "Three parallel horizontal lines are cut by a single straight transversal. At the top intersection, an acute angle measures {{(2x + 11)°}}. At the bottom intersection, an obtuse angle measures {{(4x + 25)°}}. Find the value of {{x}}.",
        options: ["7", "30", "24", "28"],
        answerIndex: 2,
        hints: [
          "When one straight transversal cuts parallel lines, every acute angle equals every other acute angle and pairs with every obtuse angle to make {{180°}}.",
          "Solve {{(2x + 11) + (4x + 25) = 180}}.",
        ],
        explanation:
          "Corresponding angles transfer the acute angle to the bottom crossing, where it sits on a straight line with the obtuse angle: {{(2x + 11) + (4x + 25) = 180}} → {{6x + 36 = 180}} → {{6x = 144}} → {{x = 24}} (angles {{59°}} and {{121°}}). Choosing {{30}} divides {{180}} by {{6}} while ignoring {{+36}}.",
      },
      {
        id: "angles-bearings-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "Horizontal parallel lines {{AB}} (top) and {{CD}} (bottom) are joined by a double zig-zag path {{P → E → F → Q}} with {{P}} on {{AB}} and {{Q}} on {{CD}}. Moving downward from {{P}}, the path bends left at {{E}} and right at {{F}}. Given {{∠BPE = 28°}} (opening right), {{∠EFQ = 82°}} (opening right), and {{∠CQF = 35°}} (opening left), calculate {{∠PEF}} (opening left).",
        options: ["75°", "63°", "89°", "110°"],
        answerIndex: 0,
        hints: [
          "Draw two horizontal helper lines parallel to {{AB}} and {{CD}}: one through {{E}} and one through {{F}}.",
          "At {{F}}, alternate angles split {{82°}} into {{35°}} below and {{82° - 35° = 47°}} above; transfer {{47°}} up to {{E}} using alternate angles!",
        ],
        explanation:
          "With helper parallel lines through {{E}} and {{F}}, alternate angles at {{F}} leave {{82° - 35° = 47°}} above the helper line. Transferring {{47°}} up to {{E}} and adding the alternate angle {{28°}} gives {{∠PEF = 28° + 47° = 75°}} (left sum {{75° + 35° = 110°}} equals right sum {{28° + 82° = 110°}} ✓). Selecting {{110°}} forgets to subtract {{35°}}.",
      },
      {
        id: "angles-bearings-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parallel-lines-angles",
        question: "A straight line {{PQ}} passes through vertex {{A}} of triangle {{ABC}} parallel to base {{BC}}, with {{P}} on the same side as {{B}} and {{Q}} on the same side as {{C}}. Given {{∠PAB = 68°}} and the angle bisector of {{∠BAC}} meets {{BC}} at {{D}} with {{∠ADC = 98°}}, calculate {{∠QAC}}.",
        options: ["60°", "52°", "68°", "82°"],
        answerIndex: 1,
        hints: [
          "Use alternate angles on {{PQ ∥ BC}} to get {{∠ABC = 68°}}, and angles on straight line {{BDC}} to get {{∠ADB = 180° - 98° = 82°}}.",
          "Find {{∠BAD}} in triangle {{ABD}}, double it for {{∠BAC}}, and finish along straight line {{PAQ}}.",
        ],
        explanation:
          "Alternate angles give {{∠ABC = 68°}}, and on straight line {{BDC}}, {{∠ADB = 180° - 98° = 82°}}. In {{△ABD}}, {{∠BAD = 180° - 68° - 82° = 30°}}, so bisected {{∠BAC = 60°}}. Along straight line {{PAQ}}, {{∠QAC = 180° - 68° - 60° = 52°}}. Selecting {{60°}} stops at {{∠BAC}}.",
      },
      {
        id: "angles-bearings-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "Four flat mosaic tiles meet edge-to-edge around a single corner with no gaps and no overlaps: two **equilateral triangles**, one **square**, and one regular **{{n}}-sided** tile. Find the value of {{n}}.",
        options: ["6", "8", "10", "12"],
        answerIndex: 3,
        hints: [
          "Add the interior angles of the three known tiles: {{60° + 60° + 90° = 210°}}.",
          "Subtract {{210°}} from {{360°}} to get the interior angle of the {{n}}-gon, then convert to its exterior angle.",
        ],
        explanation:
          "The two equilateral triangles ({{120°}}) and the square ({{90°}}) occupy {{210°}}, leaving {{360° - 210° = 150°}} for the regular {{n}}-gon. Its exterior angle is {{180° - 150° = 30°}}, so {{n = 360° / 30° = 12}} (a regular dodecagon). Choosing {{6}} divides {{180°}} by {{30°}} instead of {{360°}}.",
      },
      {
        id: "angles-bearings-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "In a regular decagon ({{10}} sides), consecutive vertices {{A}}, {{B}}, and {{C}} have diagonal {{AC}} drawn between {{A}} and {{C}}. Calculate the size of {{∠BAC}}.",
        options: ["18°", "36°", "72°", "144°"],
        answerIndex: 0,
        hints: [
          "First find the interior angle {{∠ABC}} of a regular decagon: {{180° - 360° / 10 = 144°}}.",
          "Because all sides of a regular polygon are equal, {{AB = BC}}, making {{△ABC}} isosceles.",
        ],
        explanation:
          "In a regular decagon, {{∠ABC = 144°}} and {{AB = BC}}. Therefore the equal base angles of isosceles {{△ABC}} satisfy {{∠BAC = (180° - 144°) / 2 = 18°}}. Choosing {{36°}} forgets to divide {{180° - 144°}} by {{2}}.",
      },
      {
        id: "angles-bearings-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "An irregular convex {{n}}-sided polygon has **three** interior angles of {{90°}} each, and every remaining interior angle measures {{165°}}. Find the value of {{n}}.",
        options: ["6", "8", "9", "12"],
        answerIndex: 2,
        hints: [
          "Switch to exterior angles: each {{90°}} corner has exterior angle {{90°}}, and each {{165°}} corner has exterior angle {{15°}}.",
          "Subtract {{3 * 90° = 270°}} from the exterior sum {{360°}}, divide by {{15°}}, and remember to include the {{3}} right-angled vertices!",
        ],
        explanation:
          "The three {{90°}} corners use {{3 * 90° = 270°}} of the {{360°}} exterior angle sum, leaving {{90°}}. Each {{165°}} corner has exterior angle {{180° - 165° = 15°}}, giving {{90° / 15° = 6}} additional vertices and {{n = 3 + 6 = 9}} sides in total. Choosing {{6}} forgets to add the {{3}} right-angled corners.",
      },
      {
        id: "angles-bearings-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "The five exterior angles of a convex pentagon are in the ratio {{1 : 2 : 2 : 3 : 4}}. Calculate the size of the **largest interior** angle of the pentagon.",
        options: ["120°", "150°", "60°", "135°"],
        answerIndex: 1,
        hints: [
          "Exterior angles always sum to {{360°}}, so share {{360°}} into {{1 + 2 + 2 + 3 + 4 = 12}} equal parts.",
          "The **largest interior** angle pairs with the **smallest exterior** angle!",
        ],
        explanation:
          "Total parts {{= 12}}, so {{1}} part {{= 360° / 12 = 30°}} (the smallest exterior angle). Subtracting from {{180°}} gives the largest interior angle {{180° - 30° = 150°}}. Selecting {{60°}} pairs with the largest exterior angle ({{120°}}), giving the *smallest* interior angle instead.",
      },
      {
        id: "angles-bearings-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polygon-angles",
        question: "A regular polygon {{P}} has {{n}} sides, and a regular polygon {{Q}} has {{2n}} sides. If each exterior angle of {{P}} is {{15°}} greater than each exterior angle of {{Q}}, find the value of {{n}}.",
        options: ["12", "24", "15", "6"],
        answerIndex: 0,
        hints: [
          "Write each exterior angle in terms of {{n}}: {{360 / n}} for {{P}} and {{360 / (2n) = 180 / n}} for {{Q}}.",
          "Solve {{360 / n - 180 / n = 15}}.",
        ],
        explanation:
          "Subtracting exterior angles gives {{360 / n - 180 / n = 180 / n = 15}}, so {{n = 180 / 15 = 12}} (check: {{12}}-gon has exterior {{30°}}, {{24}}-gon has exterior {{15°}}, difference {{15°}} ✓). Selecting {{24}} gives {{2n}} (the sides of {{Q}}) instead of {{n}}.",
      },
      {
        id: "angles-bearings-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "An equilateral triangle {{ABC}} is drawn on a map with vertices labelled clockwise, and side {{AB}} runs on a bearing of {{040°}} from {{A}} to {{B}}. What is the three-figure bearing of {{C}} from {{A}}?",
        options: ["340°", "160°", "120°", "100°"],
        answerIndex: 3,
        hints: [
          "Each interior angle of an equilateral triangle is {{60°}}.",
          "Because {{A, B, C}} go clockwise around the triangle, turn {{60°}} clockwise from ray {{AB}} ({{040°}}) to reach ray {{AC}}.",
        ],
        explanation:
          "At {{A}}, turning clockwise through the interior angle {{∠BAC = 60°}} from bearing {{040°}} gives {{040° + 60° = 100°}}. Choosing {{340°}} turns {{60°}} anticlockwise (reversing the vertex order), while {{160°}} adds the exterior angle {{120°}} instead.",
      },
      {
        id: "angles-bearings-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "three-figure-bearings",
        question: "A map uses the scale {{2}} cm represents {{5}} km. A straight canal measures {{14.4}} cm on the map. What is the actual length of the canal?",
        options: ["28.8 km", "72 km", "36 km", "5.76 km"],
        answerIndex: 2,
        hints: [
          "First find how many kilometres {{1}} cm represents: {{5 / 2 = 2.5}} km.",
          "Multiply {{14.4}} by {{2.5}} (or divide {{14.4}} by {{2}} first, then multiply by {{5}}).",
        ],
        explanation:
          "Since {{2}} cm = {{5}} km, {{14.4 / 2 = 7.2}} groups of {{2}} cm give {{7.2 * 5 = 36}} km. Getting {{72}} km multiplies {{14.4 * 5}} while forgetting to divide by {{2}}.",
      },
      {
        id: "angles-bearings-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "three-figure-bearings",
        question: "A square courtyard {{ABCD}} has vertices labelled clockwise, with side {{AB}} running on a bearing of {{073°}} from {{A}} to {{B}}. What is the three-figure bearing of corner {{C}} from corner {{A}}?",
        options: ["118°", "163°", "028°", "133°"],
        answerIndex: 0,
        hints: [
          "In a square, diagonal {{AC}} bisects the {{90°}} right angle {{∠BAD}}, so {{∠BAC = 45°}}.",
          "Because {{A, B, C, D}} go clockwise, turn {{45°}} clockwise from {{073°}}.",
        ],
        explanation:
          "Diagonal {{AC}} makes a {{45°}} angle clockwise from side {{AB}}, giving a bearing of {{073° + 45° = 118°}}. Choosing {{163°}} adds {{90°}} (which is the bearing of {{D}} from {{A}} along side {{AD}}).",
      },
      {
        id: "angles-bearings-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "three-figure-bearings",
        question: "Two hikers leave Base Camp {{O}} simultaneously: Hiker {{P}} walks on a bearing of {{034°}} and Hiker {{Q}} walks on a bearing of {{288°}}. What is the **smaller** angle {{∠POQ}} between their two paths?",
        options: ["254°", "106°", "116°", "96°"],
        answerIndex: 1,
        hints: [
          "Sketch both rays from {{O}}: {{288°}} is just past West and {{034°}} is just past North, so the smaller angle crosses due North!",
          "Add {{360° - 288°}} to {{34°}}.",
        ],
        explanation:
          "Turning clockwise across due North from {{288°}} to {{034°}} spans {{(360° - 288°) + 34° = 72° + 34° = 106°}}. Subtracting {{288° - 34° = 254°}} gives the **reflex** angle on the southern side instead.",
      },
      {
        id: "angles-bearings-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "three-figure-bearings",
        question: "A hiker walks {{5}} km on bearing {{090°}} from {{A}} to {{B}}, then {{5}} km on bearing {{000°}} from {{B}} to {{C}}, and finally {{5}} km on bearing {{270°}} from {{C}} to {{D}}. What is the three-figure bearing of {{B}} from {{D}}?",
        options: ["315°", "045°", "135°", "225°"],
        answerIndex: 2,
        hints: [
          "Sketch the path: {{A → B → C → D}} traces three sides of a {{5}} km square, with {{D}} directly North of {{A}} and {{B}} directly East of {{A}}.",
          "Stand at **{{D}}** and look diagonally across the square toward {{B}}.",
        ],
        explanation:
          "The points form a square with {{D}} at the North-West corner and {{B}} at the South-East corner. Standing at {{D}} and pointing toward {{B}} faces due South-East, which is **{{135°}}**. Choosing {{315°}} swaps the 'from' point (giving {{D}} from {{B}}).",
      },
      {
        id: "angles-bearings-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "A yacht sails a closed triangular course {{A → B → C → A}} where the bearing of {{B}} from {{A}} is {{048°}}, the bearing of {{C}} from {{B}} is {{162°}}, and the bearing of {{A}} from {{C}} is {{296°}}. Calculate the interior angle {{∠CAB}}.",
        options: ["116°", "66°", "46°", "68°"],
        answerIndex: 3,
        hints: [
          "You already have the bearing of {{B}} from {{A}} ({{048°}}); now find the bearing of {{C}} from {{A}} by reversing {{296°}}.",
          "Subtract {{048°}} from the bearing of {{C}} from {{A}}.",
        ],
        explanation:
          "Since the bearing of {{A}} from {{C}} is {{296°}}, the back bearing of {{C}} from {{A}} is {{296° - 180° = 116°}}. Both rays now leave {{A}}, so {{∠CAB = 116° - 48° = 68°}} (check: {{∠ABC = 66°}}, {{∠BCA = 46°}}, sum {{180°}} ✓). Choosing {{116°}} forgets to subtract {{048°}}.",
      },
      {
        id: "angles-bearings-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "From Town {{A}}, Town {{B}} lies on a bearing of {{124°}} and Town {{C}} lies due South ({{180°}}) of {{A}}. Given that {{AB = BC}}, calculate the three-figure bearing of {{C}} from {{B}}.",
        options: ["056°", "248°", "236°", "212°"],
        answerIndex: 2,
        hints: [
          "Find {{∠BAC = 180° - 124° = 56°}}, then use isosceles triangle {{ABC}} ({{AB = BC}}) to get {{∠BCA = 56°}} and {{∠ABC = 68°}}.",
          "Find the back bearing of {{A}} from {{B}} ({{304°}}) and turn {{68°}} anticlockwise to face {{C}} (or reverse the bearing of {{B}} from {{C}}, which is {{056°}}!).",
        ],
        explanation:
          "{{∠BAC = 180° - 124° = 56°}}. Since {{AB = BC}}, base angles are equal ({{∠BCA = 56°}}), so {{∠ABC = 180° - 112° = 68°}}. At {{B}}, ray {{BA}} has bearing {{124° + 180° = 304°}}, and turning {{68°}} anticlockwise to {{BC}} gives {{304° - 68° = 236°}}. Choosing {{056°}} gives the bearing of {{B}} from {{C}} instead of {{C}} from {{B}}.",
      },
      {
        id: "angles-bearings-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "A cargo vessel sails {{15}} km from Port {{P}} to Buoy {{Q}} on a bearing of {{082°}}, then sails {{15}} km from {{Q}} to Island {{R}} on a bearing of {{202°}}. What is the three-figure bearing of {{R}} from {{P}}?",
        options: ["322°", "022°", "122°", "142°"],
        answerIndex: 3,
        hints: [
          "Find the back bearing of {{P}} from {{Q}} ({{262°}}) and subtract {{202°}} to discover {{∠PQR = 60°}}.",
          "Because {{PQ = QR}} and {{∠PQR = 60°}}, triangle {{PQR}} is equilateral, so {{∠QPR = 60°}} clockwise from ray {{PQ}}.",
        ],
        explanation:
          "Back bearing of {{P}} from {{Q}} is {{082° + 180° = 262°}}, giving {{∠PQR = 262° - 202° = 60°}}. With {{PQ = QR}}, {{△PQR}} is equilateral, so {{∠QPR = 60°}} clockwise from {{PQ}}, making the bearing of {{R}} from {{P}} equal {{082° + 60° = 142°}}. Choosing {{322°}} reverses the direction to {{P}} from {{R}}.",
      },
      {
        id: "angles-bearings-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "Two radio towers {{A}} and {{B}} lie on a North–South line, with {{B}} due South of {{A}}. A signal {{S}} is detected on a bearing of {{132°}} from {{A}} and on a bearing of {{064°}} from {{B}}. Calculate {{∠ASB}}.",
        options: ["68°", "112°", "58°", "78°"],
        answerIndex: 0,
        hints: [
          "Since {{B}} is due South of {{A}}, {{∠BAS = 180° - 132° = 48°}} and {{∠ABS = 64°}} (measured clockwise from North ray {{BA}}).",
          "Use the interior angle sum of triangle {{ASB}} ({{180°}}), or compare the two back bearings at {{S}} ({{312° - 244°}}).",
        ],
        explanation:
          "At {{A}}, {{∠BAS = 180° - 132° = 48°}}, and at {{B}}, ray {{BA}} points due North so {{∠ABS = 64°}}. Angles in {{△ASB}} sum to {{180°}}, giving {{∠ASB = 180° - 48° - 64° = 68°}}. Choosing {{112°}} adds {{48° + 64°}} without subtracting from {{180°}}.",
      },
      {
        id: "angles-bearings-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "back-bearings-angle-rules",
        question: "A regular hexagon {{ABCDEF}} is drawn on a flat map with vertices labelled clockwise, and the bearing of {{B}} from {{A}} is {{055°}}. Calculate the three-figure bearing of {{C}} from {{B}}.",
        options: ["175°", "115°", "355°", "125°"],
        answerIndex: 1,
        hints: [
          "Find one exterior angle of a regular hexagon: {{360° / 6 = 60°}} (or one interior angle: {{120°}}).",
          "Walking clockwise around the perimeter turns clockwise by one **exterior** angle at each vertex (or subtract {{120°}} from back bearing {{235°}}).",
        ],
        explanation:
          "Each exterior angle of a regular hexagon is {{360° / 6 = 60°}}, so turning clockwise at {{B}} changes the heading from {{055°}} to {{055° + 60° = 115°}} (equivalently, back bearing {{235° - 120° = 115°}}). Selecting {{175°}} mistakenly adds the {{120°}} **interior** angle instead of the {{60°}} exterior turning angle.",
      },
    ],
  },
];
