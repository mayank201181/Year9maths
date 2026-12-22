import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "transformations-similarity-p3",
    title: "Written Paper 3 — Describing Transformations, Vectors & Scale Factors",
    questions: [
      {
        id: "transformations-similarity-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        marks: 2,
        question:
          "Explain how to reflect a point {{(x, y)}} across the vertical mirror line {{x = 3}} and across the horizontal mirror line {{y = 3}}, then apply each rule to find the two images of {{P(7, 1)}}.",
        hints: [
          "Across {{x = 3}}, {{y}} stays fixed and {{x}} moves to {{2(3) - x}} (the same distance on the opposite side of {{3}}).",
          "Across {{y = 3}}, {{x}} stays fixed and {{y}} moves to {{2(3) - y}}.",
        ],
        modelAnswer:
          "Across vertical line x = 3, keep y fixed and map x to 6 − x: since 7 is 4 units right of 3, stepping 4 units left gives (−1, 1). Across horizontal line y = 3, keep x fixed and map y to 6 − y: since 1 is 2 units below 3, stepping 2 units above gives (7, 5).",
        markScheme: [
          {
            point: "Explains vertical reflection across x = 3 keeps y fixed and finds the image (−1, 1)",
            keywords: ["(-1, 1)", "(-1,1)", "6 - x"],
          },
          {
            point: "Explains horizontal reflection across y = 3 keeps x fixed and finds the image (7, 5)",
            keywords: ["(7, 5)", "(7,5)", "6 - y"],
          },
        ],
        commonError:
          "Treating {{x = 3}} as a horizontal line instead of vertical, or reflecting across the axes ({{x = 0}} and {{y = 0}}) to get {{(-7, 1)}} and {{(7, -1)}}.",
      },
      {
        id: "transformations-similarity-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        marks: 3,
        question:
          "Triangle {{A}} has vertices {{(-2, 4)}}, {{(0, 4)}}, and {{(0, 1)}}. Triangle {{B}} has vertices {{(3, -2)}}, {{(5, -2)}}, and {{(5, -5)}}. Describe fully the single transformation that maps triangle {{A}} onto triangle {{B}}, and state the column vector that maps {{B}} back onto {{A}}.",
        hints: [
          "Track one matching vertex pair from {{A}} to {{B}} using Image − Object, e.g. {{col(3 - (-2), -2 - 4)}}.",
          "Check that every other vertex moves by the exact same vector, then negate both components to reverse from {{B}} back to {{A}}.",
        ],
        modelAnswer:
          "Comparing corresponding vertices gives dx = 3 − (−2) = 5 and dy = −2 − 4 = −6 for all three vertices, so the single transformation is a translation by column vector {{col(5, -6)}}. To map B back onto A, negate both components to get column vector {{col(-5, 6)}}.",
        markScheme: [
          {
            point: "Identifies the single transformation as a translation",
            keywords: ["translation", "translate", "translated"],
          },
          {
            point: "States the correct forward column vector {{col(5, -6)}} from A to B (typed on one line as (5, −6) is fine)",
            keywords: ["(5, -6)", "(5,-6)", "5 right and 6 down"],
          },
          {
            point: "States the exact inverse column vector {{col(-5, 6)}} from B back to A (typed on one line as (−5, 6) is fine)",
            keywords: ["(-5, 6)", "(-5,6)", "5 left and 6 up"],
          },
        ],
        commonError:
          "Writing 'move 5 right and 6 down' without the word 'translation' or column vector, or computing Object − Image to give {{col(-5, 6)}} for the forward mapping.",
      },
      {
        id: "transformations-similarity-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "rotation",
        marks: 3,
        question:
          "Using the L-arm (vector) method, show all steps to rotate the triangle with vertices {{A(4, 2)}}, {{B(6, 2)}}, and {{C(6, 5)}} by {{90°}} anticlockwise about the centre {{O(2, 1)}}.",
        hints: [
          "For each vertex, subtract centre {{O(2, 1)}} to get the vector from {{O}}: {{OA = col(2, 1)}}, {{OB = col(4, 1)}}, {{OC = col(4, 4)}}.",
          "Apply the {{90°}} anticlockwise rule {{col(dx, dy) -> col(-dy, dx)}} to each vector.",
          "Add each rotated vector back onto the centre {{O(2, 1)}} to find {{A'}}, {{B'}}, and {{C'}}.",
        ],
        modelAnswer:
          "Find vectors from O(2, 1): {{OA = col(2, 1)}}, {{OB = col(4, 1)}}, {{OC = col(4, 4)}}. Apply 90° anticlockwise {{col(dx, dy) -> col(-dy, dx)}} to get {{col(-1, 2)}}, {{col(-1, 4)}}, and {{col(-4, 4)}}. Adding each rotated vector back onto O(2, 1) gives A'(1, 3), B'(1, 5), and C'(−2, 5).",
        markScheme: [
          {
            point: "Finds image vertex A'(1, 3) accurately using vector {{OA = col(2, 1) -> col(-1, 2)}}",
            keywords: ["(1, 3)", "(1,3)"],
          },
          {
            point: "Finds image vertex B'(1, 5) accurately using vector {{OB = col(4, 1) -> col(-1, 4)}}",
            keywords: ["(1, 5)", "(1,5)"],
          },
          {
            point: "Finds image vertex C'(−2, 5) accurately using vector {{OC = col(4, 4) -> col(-4, 4)}}",
            keywords: ["(-2, 5)", "(-2,5)"],
          },
        ],
        commonError:
          "Forgetting to add the rotated vectors back onto centre {{O(2, 1)}}, or applying the {{90°}} clockwise rule {{col(dy, -dx)}} instead of anticlockwise.",
      },
      {
        id: "transformations-similarity-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "rotation",
        marks: 3,
        question:
          "Triangle {{P}} has vertices {{(3, 1)}}, {{(5, 1)}}, and {{(5, 2)}}. Triangle {{Q}} has vertices {{(-1, -3)}}, {{(-3, -3)}}, and {{(-3, -4)}}. Describe fully the single transformation that maps {{P}} onto {{Q}}, showing how you verify the centre.",
        hints: [
          "Check orientation first: tracing {{(3, 1) -> (5, 1) -> (5, 2)}} is anticlockwise, and tracing {{(-1, -3) -> (-3, -3) -> (-3, -4)}} is also anticlockwise — so it is a rotation, not a reflection!",
          "Notice the horizontal base pointing right became a horizontal base pointing left: that is a {{180°}} half-turn.",
          "Find the midpoint of each corresponding vertex pair, e.g. {{((3 + (-1))/2, (1 + (-3))/2)}}.",
        ],
        modelAnswer:
          "The horizontal base turned through 180° while preserving anticlockwise orientation, so this is a rotation of 180°. Checking midpoints of matching vertices gives ((3 − 1)/2, (1 − 3)/2) = (1, −1), ((5 − 3)/2, (1 − 3)/2) = (1, −1), and ((5 − 3)/2, (2 − 4)/2) = (1, −1). Full description: rotation of 180° about the centre (1, −1).",
        markScheme: [
          {
            point: "Identifies the single transformation as a rotation",
            keywords: ["rotation", "rotate", "rotated"],
          },
          {
            point: "States the angle of rotation as 180°",
            keywords: ["180°", "180 degrees", "180"],
          },
          {
            point: "Finds and verifies the centre of rotation as (1, −1) via midpoints",
            keywords: ["(1, -1)", "(1,-1)", "1, -1"],
          },
        ],
        commonError:
          "Describing the map as two separate reflections (in {{x = 1}} and {{y = -1}}) instead of a single transformation, or omitting the centre {{(1, -1)}}.",
      },
      {
        id: "transformations-similarity-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "enlargement",
        marks: 4,
        question:
          "Triangle {{ABC}} has vertices {{A(2, 1)}}, {{B(6, 1)}}, and {{C(6, 7)}}. It is enlarged by fractional scale factor {{1/2}} from centre {{E(-2, -3)}}. Show the vector-ray method clearly and calculate all three image vertices {{A'}}, {{B'}}, and {{C'}}.",
        hints: [
          "Find each vector starting from centre {{E(-2, -3)}}: e.g. {{EA = col(2 - (-2), 1 - (-3)) = col(4, 4)}}.",
          "Multiply every vector by {{1/2}} (halve both components) to get {{col(2, 2)}}, {{col(4, 2)}}, and {{col(4, 5)}}.",
          "Add each halved vector back onto centre {{E(-2, -3)}} (not onto {{A}}, {{B}}, or {{C}}!).",
        ],
        modelAnswer:
          "Measure vectors from centre E(−2, −3): {{EA = col(4, 4)}}, {{EB = col(8, 4)}}, and {{EC = col(8, 10)}}. Halving each vector gives {{col(2, 2)}}, {{col(4, 2)}}, and {{col(4, 5)}}. Adding these back onto E(−2, −3) locates A'(0, −1), B'(2, −1), and C'(2, 2).",
        markScheme: [
          {
            point: "Computes vectors from centre E(−2, −3) and halves them (e.g. {{EA = col(4, 4)}} → {{col(2, 2)}})",
            keywords: ["(4, 4)", "(8, 4)", "(8, 10)", "halving", "midpoint"],
          },
          {
            point: "Calculates image vertex A'(0, −1)",
            keywords: ["(0, -1)", "(0,-1)"],
          },
          {
            point: "Calculates image vertex B'(2, −1)",
            keywords: ["(2, -1)", "(2,-1)"],
          },
          {
            point: "Calculates image vertex C'(2, 2)",
            keywords: ["(2, 2)", "(2,2)"],
          },
        ],
        commonError:
          "Halving the raw vertex coordinates (ignoring centre {{E}}), or adding the scaled vectors onto the original vertices instead of onto {{E(-2, -3)}}.",
      },
      {
        id: "transformations-similarity-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "enlargement",
        marks: 3,
        question:
          "Triangle {{R}} has vertices {{(2, 1)}}, {{(4, 1)}}, and {{(2, 2)}}. Triangle {{S}} has vertices {{(5, 4)}}, {{(13, 4)}}, and {{(5, 8)}}. Describe fully the single transformation that maps {{R}} onto {{S}}, showing how you determine both the scale factor and the centre.",
        hints: [
          "Compare the horizontal base of {{R}} ({{4 - 2 = 2}}) with the base of {{S}} ({{13 - 5 = 8}}) to find the scale factor.",
          "Use ray lines through {{(2, 1) -> (5, 4)}} (line {{y = x - 1}}) and {{(2, 2) -> (5, 8)}} (line {{y = 2x - 2}}) — or call the first pair {{P}} and {{P'}} and use {{PP' = (k - 1) * CP}} with {{k = 4}}!",
        ],
        modelAnswer:
          "The base increases from 2 to 8 (and height from 1 to 4), so this is an enlargement with scale factor 8 ÷ 2 = 4. Using k = 4 on P(2, 1) → P'(5, 4), {{3 * CP = PP' = col(3, 3)}}, so {{CP = col(1, 1)}} and the centre is (2 − 1, 1 − 1) = (1, 0), where rays y = x − 1 and y = 2x − 2 intersect. Full description: enlargement, scale factor 4, centre (1, 0).",
        markScheme: [
          {
            point: "Identifies the transformation as an enlargement",
            keywords: ["enlargement", "enlarge", "enlarged"],
          },
          {
            point: "Determines scale factor 4 accurately (8 ÷ 2 = 4)",
            keywords: ["scale factor 4", "factor of 4", "k = 4", "k=4", "sf 4"],
          },
          {
            point: "Finds the centre of enlargement accurately as (1, 0)",
            keywords: ["(1, 0)", "(1,0)", "1, 0"],
          },
        ],
        commonError:
          "Dividing the vertex displacement {{col(3, 3)}} by {{4}} instead of {{k - 1 = 3}}, or omitting the centre coordinates.",
      },
      {
        id: "transformations-similarity-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "congruence-similarity",
        marks: 3,
        question:
          "Triangle {{ABC}} has {{AB = 10 cm}}, {{∠A = 45°}}, and {{∠C = 60°}}. Triangle {{PQR}} has {{PQ = 10 cm}}, {{∠P = 45°}}, and {{∠Q = 75°}}. Show full working to prove whether {{△ABC}} and {{△PQR}} are congruent, stating the exact congruence condition.",
        hints: [
          "Find the third angle {{∠B}} in triangle {{ABC}} using the {{180°}} angle sum of a triangle.",
          "Check where the {{10 cm}} side sits relative to the {{45°}} and {{75°}} angles in BOTH triangles.",
        ],
        modelAnswer:
          "In triangle ABC, angle B = 180° − 45° − 60° = 75° (angle sum of a triangle). Now both triangles have matching angles 45° and 75°, with the equal corresponding included side AB = PQ = 10 cm directly between those two angles. Therefore triangle ABC is congruent to triangle PQR by ASA.",
        markScheme: [
          {
            point: "Uses the 180° triangle angle sum to find ∠B = 75° (or ∠R = 60°)",
            keywords: ["angle b = 75", "b = 75", "180 - 45 - 60", "angle sum"],
          },
          {
            point: "Shows two pairs of equal angles and that the 10 cm sides correspond (AB = PQ, e.g. both lie between the 45° and 75° angles)",
            keywords: ["included side", "corresponding", "ab = pq", "between"],
          },
          {
            point: "Concludes the triangles are congruent by ASA (or AAS)",
            keywords: ["asa", "aas"],
          },
        ],
        commonError:
          "Concluding the triangles are not congruent simply because {{60°}} and {{75°}} look different before calculating the missing third angle.",
      },
      {
        id: "transformations-similarity-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "congruence-similarity",
        marks: 4,
        question:
          "An architect builds a scale model of a park. On the model, a triangular flowerbed has sides {{6 cm}}, {{8 cm}}, and {{9 cm}}. In the real park, the side corresponding to {{6 cm}} measures {{4.5 m}}. Explain why the two triangles are similar, then calculate the other two real side lengths (in metres) and the real perimeter.",
        hints: [
          "A scale model is an enlargement of the real shape, so corresponding angles are equal and every side multiplies by the same linear scale factor.",
          "Convert {{4.5 m = 450 cm}} to find the dimensionless scale factor {{450 / 6 = 75}} (or use {{4.5 / 6 = 0.75 m}} per {{1 cm}}).",
          "Multiply {{8 cm}} and {{9 cm}} by the scale factor, then add all three real sides for the perimeter.",
        ],
        modelAnswer:
          "The real flowerbed is an enlargement of the scale model, keeping all angles equal and scaling every side by the same ratio: 450 cm ÷ 6 cm = 75 (or 0.75 m per cm). The remaining real sides are 8 × 0.75 = 6 m and 9 × 0.75 = 6.75 m. The real perimeter is 4.5 + 6 + 6.75 = 17.25 m.",
        markScheme: [
          {
            point: "Explains why the triangles are similar, e.g. a scale model is an enlargement (so matching angles are equal and all sides are in the same ratio)",
            keywords: ["enlargement","same ratio","equal angles","angles equal","angles are equal"],
          },
          {
            point: "Uses the scale factor 75 (or 0.75 m per cm) to find that the side matching 8 cm is 6 m",
            keywords: ["6 m", "600 cm", "6 metres"],
          },
          {
            point: "Calculates the real side corresponding to 9 cm as 6.75 m",
            keywords: ["6.75 m", "6.75", "675 cm"],
          },
          {
            point: "Calculates the real perimeter accurately as 17.25 m",
            keywords: ["17.25"],
          },
        ],
        commonError:
          "Mixing centimetres and metres without converting (claiming the true scale factor is {{0.75}} instead of {{75}}), or adding a constant instead of multiplying.",
      },
      {
        id: "transformations-similarity-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "congruence-similarity",
        marks: 4,
        question:
          "In triangle {{ABC}}, segment {{DE}} is parallel to {{BC}} with {{D}} on {{AB}} and {{E}} on {{AC}}. Given {{AD = 9 cm}}, {{DB = 6 cm}}, {{DE = 12 cm}}, and {{AE = 10.5 cm}}, explain clearly why {{△ADE}} and {{△ABC}} are similar, then calculate both {{BC}} and {{EC}}.",
        hints: [
          "Use shared angle {{∠A}} and corresponding angles on parallel lines {{DE}} and {{BC}} to establish AAA similarity.",
          "Add {{AD + DB}} first to get the FULL outer side {{AB = 15 cm}}, giving scale factor {{k = 15 / 9 = 5/3}}.",
          "Multiply {{DE}} and {{AE}} by {{5/3}} to find {{BC}} and {{AC}}, then subtract {{AE}} from {{AC}} for {{EC}}.",
        ],
        modelAnswer:
          "Angle A is common to both triangles, and since DE is parallel to BC, angle ADE = angle ABC and angle AED = angle ACB as corresponding angles, proving triangles ADE and ABC are similar by AAA. The full side AB = 9 + 6 = 15 cm, so the scale factor is 15/9 = 5/3. Thus BC = 12 × (5/3) = 20 cm, and full side AC = 10.5 × (5/3) = 17.5 cm, giving lower segment EC = 17.5 − 10.5 = 7 cm.",
        markScheme: [
          {
            point: "Shows △ADE and △ABC are similar with at least two pairs of equal angles and reasons (corresponding angles on the parallel lines; shared angle A)",
            keywords: ["corresponding angles", "aaa"],
          },
          {
            point: "Finds full side AB = 15 cm and linear scale factor 5/3 (or 15/9)",
            keywords: ["15 cm", "5/3", "15/9"],
          },
          {
            point: "Calculates BC = 20 cm accurately",
            keywords: ["20 cm", "bc = 20", "bc=20"],
          },
          {
            point: "Finds AC = 17.5 cm and subtracts AE to get EC = 7 cm",
            keywords: ["7 cm", "ec = 7", "ec=7"],
          },
        ],
        commonError:
          "Using the lower segment {{DB = 6 cm}} instead of the full side {{AB = 15 cm}}, or stopping at {{AC = 17.5 cm}} instead of subtracting {{AE = 10.5 cm}} to find {{EC}}.",
      },
      {
        id: "transformations-similarity-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "enlargement",
        marks: 4,
        question:
          "A rectangular lawn measuring {{8 m}} by {{5 m}} is enlarged onto a larger similar lawn so that its area increases from {{40 m^2}} to {{360 m^2}}. Find the linear scale factor and the new length and width, and explain clearly why the area does NOT scale by the linear scale factor.",
        hints: [
          "Divide the larger area by the smaller area: {{360 / 40 = 9}}.",
          "Think about {{Area = length * width}}: if BOTH length and width multiply by {{k}}, what multiplies the area?",
          "Solve {{k^2 = 9}} for {{k}}, then multiply {{8 m}} and {{5 m}} by {{k}}.",
        ],
        modelAnswer:
          "The area increases by a factor of 360 ÷ 40 = 9. Because enlarging a rectangle by linear scale factor k multiplies BOTH the length and the width by k, the area multiplies by k × k = k² rather than k. Solving k² = 9 gives linear scale factor k = 3. Therefore the enlarged lawn measures 8 × 3 = 24 m by 5 × 3 = 15 m (check: 24 × 15 = 360 m²).",
        markScheme: [
          {
            point: "Calculates the area scale factor as 360 ÷ 40 = 9",
            keywords: ["360 / 40", "360 ÷ 40", "factor of 9", "= 9"],
          },
          {
            point: "Explains both length and width scale by k, so area scales by k²",
            keywords: ["k^2", "squared", "both the length and the width", "both dimensions"],
          },
          {
            point: "Takes the square root to find the linear scale factor k = 3",
            keywords: ["k = 3", "k=3", "scale factor 3", "scale factor is 3"],
          },
          {
            point: "Calculates the new dimensions as 24 m by 15 m",
            keywords: ["24 m", "15 m", "24 by 15"],
          },
        ],
        commonError:
          "Dividing {{360 / 40 = 9}} and claiming the linear scale factor is {{9}}, which would wrongly make the lawn {{72 m}} by {{45 m}}.",
      },
    ],
  },
  {
    id: "transformations-similarity-p4",
    title: "Written Paper 4 — Geometric Proofs, Combined Maps & Similar Figures",
    questions: [
      {
        id: "transformations-similarity-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        marks: 3,
        question:
          "Explain clearly why **reflections**, **translations**, and **rotations** always produce **congruent** images, whereas an **enlargement** with {{k != 1}} produces a **similar** but non-congruent image, and state which transformation reverses orientation.",
        hints: [
          "Compare what happens to side lengths and interior angles under rigid transformations versus enlargements.",
          "Think about tracing vertices clockwise around a clock face — which transformation makes them run anticlockwise?",
        ],
        modelAnswer:
          "Reflections, translations, and rotations are rigid transformations that preserve both side lengths and angles, keeping exact shape and size identical so the image is congruent. An enlargement with k ≠ 1 preserves all angles and side ratios but scales every length by k, giving a different size that is similar rather than congruent. Only a reflection flips the figure and reverses orientation from clockwise to anticlockwise.",
        markScheme: [
          {
            point: "Explains reflections, translations, and rotations preserve both side lengths and angles (same shape and size → congruent)",
            keywords: ["preserve both", "same size", "rigid", "lengths and angles"],
          },
          {
            point: "Explains enlargements (k ≠ 1) preserve angles and ratios while changing size, giving similar non-congruent shapes",
            keywords: ["different size", "changes size", "scales every length", "preserves all angles"],
          },
          {
            point: "Identifies reflection as the unique transformation that reverses orientation (clockwise ↔ anticlockwise)",
            keywords: ["clockwise", "anticlockwise", "flips"],
          },
        ],
        commonError:
          "Claiming enlargements change interior angles too, or stating that rotations reverse a shape's orientation.",
      },
      {
        id: "transformations-similarity-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "congruence-similarity",
        marks: 4,
        question:
          "In rectangle {{PQRS}}, diagonals {{PR}} and {{QS}} are drawn. Without assuming the diagonals are equal in length, prove that {{△PQR}} is congruent to {{△QPS}}, stating every geometric reason and the congruence condition, and deduce that {{PR = QS}}.",
        hints: [
          "Look at side {{QR}} and side {{PS}} — what do you know about opposite sides of any rectangle?",
          "Look at {{∠PQR}} and {{∠QPS}}, and look at side {{PQ}} which belongs to BOTH triangles.",
          "Notice that the {{90°}} angle sits directly between the two equal pairs of sides — which congruence condition is that?",
        ],
        modelAnswer:
          "In rectangle PQRS: QR = PS because opposite sides of a rectangle are equal; angle PQR = angle QPS = 90° because all interior angles of a rectangle are right angles; and PQ is a common side shared by both triangles. Because two pairs of sides and the included 90° angle are equal, triangle PQR is congruent to triangle QPS by SAS. Hence their corresponding hypotenuses are equal, proving PR = QS.",
        markScheme: [
          {
            point: "States QR = PS because opposite sides of a rectangle are equal",
            keywords: ["opposite sides", "qr = ps", "qr=ps"],
          },
          {
            point: "States ∠PQR = ∠QPS = 90° (interior right angles of a rectangle) and identifies PQ as a common/shared side",
            keywords: ["common side", "shared side"],
          },
          {
            point: "Concludes △PQR ≡ △QPS using the SAS condition",
            keywords: ["sas"],
          },
          {
            point: "Deduces PR = QS as corresponding sides of congruent triangles",
            keywords: ["corresponding", "hypotenuses"],
          },
        ],
        commonError:
          "Assuming {{PR = QS}} at the start to cite **RHS** (circular reasoning), instead of proving congruence via **SAS** first.",
      },
      {
        id: "transformations-similarity-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "congruence-similarity",
        marks: 3,
        question:
          "A student claims: 'Triangles {{ABC}} and {{DEF}} both have sides {{6 cm}} and {{9 cm}} and an angle of {{30°}} opposite the {{6 cm}} side, so they must be congruent by SAS.' Identify the student's mistake and explain geometrically why two non-congruent triangles can fit these measurements.",
        hints: [
          "Check where the {{30°}} angle sits: is it trapped BETWEEN {{6 cm}} and {{9 cm}}, or opposite {{6 cm}}?",
          "Picture drawing the {{9 cm}} side with a {{30°}} ray at one end and swinging a {{6 cm}} compass arc from the other end — how many times can the arc cut the ray?",
        ],
        modelAnswer:
          "The student is wrong because the 30° angle is NOT included between the 6 cm and 9 cm sides — it is the invalid ASS (or SSA) configuration, not SAS. Geometrically, if you draw a 9 cm segment with a 30° ray from one end and swing a 6 cm compass arc from the other end, the arc intersects the ray at two points, creating two different non-congruent triangles (in one the angle opposite the 9 cm side is acute, about 48.6°; in the other it is obtuse, about 131.4°).",
        markScheme: [
          {
            point: "Identifies that the 30° angle is not included between the two sides (ASS/SSA rather than SAS)",
            keywords: ["not included", "ass", "ssa"],
          },
          {
            point: "States that two different / non-congruent triangles satisfy the exact same measurements",
            keywords: ["two different", "two triangles", "two distinct", "ambiguous"],
          },
          {
            point: "Gives the geometric reason (swinging the 6 cm arc cuts the ray at two points, giving an acute or an obtuse angle opposite the 9 cm side)",
            keywords: ["arc", "two points", "obtuse", "acute", "swing"],
          },
        ],
        commonError:
          "Claiming SAS only applies to right-angled triangles instead of explaining that SAS specifically requires the angle to lie *between* the two equal sides.",
      },
      {
        id: "transformations-similarity-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "reflection-translation",
        marks: 4,
        question:
          "Triangle {{T}} has vertices {{(1, 2)}}, {{(4, 2)}}, and {{(4, 3)}}. First reflect {{T}} in the vertical line {{x = -1}} to form {{T_1}}. Then reflect {{T_1}} in the vertical line {{x = 3}} to form {{T_2}}. Find all vertices of {{T_1}} and {{T_2}}, and describe fully the SINGLE transformation mapping {{T}} directly onto {{T_2}}.",
        hints: [
          "For reflection in {{x = -1}}, keep {{y}} fixed and compute {{x' = 2(-1) - x = -2 - x}}.",
          "For reflection in {{x = 3}}, keep {{y}} fixed and compute {{x'' = 2(3) - x' = 6 - x'}}.",
          "Compare each vertex of {{T}} with its final position in {{T_2}} to find the single column vector!",
        ],
        modelAnswer:
          "Reflecting in x = −1 maps x → −2 − x with y unchanged, giving T1 vertices (−3, 2), (−6, 2), and (−6, 3). Reflecting T1 in x = 3 maps x' → 6 − x', giving T2 vertices (9, 2), (12, 2), and (12, 3). Every vertex shifted right by 8 units with no vertical change, so the single transformation from T onto T2 is a translation by column vector {{col(8, 0)}} — twice the 4-unit distance between the parallel mirror lines.",
        markScheme: [
          {
            point: "Calculates all three vertices of T1 accurately: (−3, 2), (−6, 2), (−6, 3)",
            keywords: ["(-3, 2)", "(-6, 2)", "(-6, 3)"],
          },
          {
            point: "Calculates all three vertices of T2 accurately: (9, 2), (12, 2), (12, 3)",
            keywords: ["(9, 2)", "(12, 2)", "(12, 3)"],
          },
          {
            point: "Identifies the combined single transformation as a translation",
            keywords: ["translation", "translate"],
          },
          {
            point: "States the exact column vector {{col(8, 0)}} (typed on one line as (8, 0) is fine)",
            keywords: ["(8, 0)", "(8,0)", "8 units"],
          },
        ],
        commonError:
          "Giving vector {{col(4, 0)}} (the gap between {{x = -1}} and {{x = 3}}) instead of doubling the gap to {{col(8, 0)}}, or reversing the sign to {{col(-8, 0)}}.",
      },
      {
        id: "transformations-similarity-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "enlargement",
        marks: 4,
        question:
          "An enlargement maps {{A(3, 5)}} onto {{A'(7, 9)}} and {{B(3, 2)}} onto {{B'(7, 0)}}. Show full working to find the scale factor and the coordinates of the centre of enlargement, and verify your centre on vertex {{B}}.",
        hints: [
          "Compare vertical segment {{AB}} (from {{y = 2}} to {{y = 5}}, length {{3}}) with image {{A'B'}} (from {{y = 0}} to {{y = 9}}, length {{9}}) to find {{k}}.",
          "With {{k = 3}}, vector {{AA' = 2 * CA}} (or intersect ray {{AA'}}: {{y = x + 2}} with ray {{BB'}}: {{y = -0.5x + 3.5}}).",
          "Check your centre {{C}} by computing {{3 * CB}} and adding it to {{C}} to see if it lands on {{B'(7, 0)}}.",
        ],
        modelAnswer:
          "Vertical length AB = 5 − 2 = 3 and image length A'B' = 9 − 0 = 9 (same vertical orientation), so scale factor k = 9 / 3 = 3. Since {{AA' = col(4, 4)}} equals (3 − 1) × CA = 2 × CA, vector {{CA = col(2, 2)}}, giving centre C = (3 − 2, 5 − 2) = (1, 3). Verification on B(3, 2): vector {{CB = col(3 - 1, 2 - 3) = col(2, -1)}}; multiplying by 3 gives {{col(6, -3)}}; adding to (1, 3) lands at (1 + 6, 3 − 3) = (7, 0) = B'.",
        markScheme: [
          {
            point: "Finds AB = 3 and A'B' = 9 to deduce scale factor k = 3",
            keywords: ["k = 3", "scale factor 3", "9 / 3", "9/3"],
          },
          {
            point: "Uses vector relation {{2 * CA = col(4, 4)}} → {{CA = col(2, 2)}} or ray intersection equations",
            keywords: ["(4, 4)", "(2, 2)", "y = x + 2"],
          },
          {
            point: "Determines centre of enlargement accurately as (1, 3)",
            keywords: ["(1, 3)", "(1,3)"],
          },
          {
            point: "Verifies centre on B(3, 2): {{CB = col(2, -1)}}, {{3 * col(2, -1) = col(6, -3)}}, landing on B'(7, 0)",
            keywords: ["(2, -1)", "(6, -3)"],
          },
        ],
        commonError:
          "Taking the midpoint {{(5, 7)}} of {{A}} and {{A'}} as the centre, or dividing {{col(4, 4)}} by {{3}} instead of {{k - 1 = 2}}.",
      },
      {
        id: "transformations-similarity-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "congruence-similarity",
        marks: 4,
        question:
          "Straight segments {{AC}} and {{BD}} intersect at {{E}}, with {{AB}} parallel to {{DC}}. Given {{AB = 9 cm}}, {{DC = 15 cm}}, {{AE = 6 cm}}, and {{DE = 12.5 cm}}, first justify why {{△ABE}} is similar to {{△CDE}}, then calculate both {{EC}} and {{BE}}.",
        hints: [
          "State vertically opposite angles at {{E}} and alternate angles between parallel segments {{AB}} and {{DC}}.",
          "Find the linear scale factor from {{△ABE}} to {{△CDE}}: {{k = DC / AB = 15 / 9 = 5/3}}.",
          "Match corresponding sides along each straight diagonal: {{AE}} matches {{EC}}, and {{BE}} matches {{DE}}!",
        ],
        modelAnswer:
          "Angle AEB = angle CED (vertically opposite), and angle BAE = angle DCE and angle ABE = angle CDE (alternate angles on parallel lines AB and DC), proving triangle ABE is similar to triangle CDE by AAA. Scale factor from ABE to CDE is 15/9 = 5/3. Matching sides along each diagonal gives EC = 6 × (5/3) = 10 cm, and BE = 12.5 ÷ (5/3) = 12.5 × (3/5) = 7.5 cm.",
        markScheme: [
          {
            point: "Justifies similarity with at least two pairs of equal angles and reasons (alternate angles on the parallel lines; vertically opposite angles at E)",
            keywords: ["vertically opposite", "alternate", "aaa"],
          },
          {
            point: "Calculates linear scale factor 5/3 (or 3/5 = 0.6)",
            keywords: ["5/3", "3/5", "0.6", "15/9"],
          },
          {
            point: "Calculates EC = 10 cm accurately",
            keywords: ["10 cm", "ec = 10", "ec=10"],
          },
          {
            point: "Calculates BE = 7.5 cm accurately",
            keywords: ["7.5 cm", "be = 7.5", "be=7.5"],
          },
        ],
        commonError:
          "Pairing {{AE}} with {{DE}} instead of {{EC}} along the same straight diagonal, or multiplying {{12.5}} by {{5/3}} instead of dividing.",
      },
      {
        id: "transformations-similarity-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "rotation",
        marks: 4,
        question:
          "Point {{P(5, 4)}} is rotated {{90°}} clockwise about the centre {{C(1, 2)}} to give {{P'}}. Then {{P'}} is reflected in the line {{y = x}} to give {{P''}}. Show full working to find {{P'}} and {{P''}}, and explain why {{P''}} sits at the exact same distance from the origin {{(0, 0)}} as {{P'}}.",
        hints: [
          "Find vector {{CP = col(5 - 1, 4 - 2) = col(4, 2)}}, rotate {{90°}} clockwise using {{col(dx, dy) -> col(dy, -dx)}}, then add back onto {{C(1, 2)}}.",
          "Reflect {{P'}} across {{y = x}} by swapping its coordinates without changing signs.",
          "Compare distances from {{(0, 0)}} using Pythagoras ({{sqrt(x^2 + y^2)}}) — or note that {{(0, 0)}} lies on mirror line {{y = x}}!",
        ],
        modelAnswer:
          "Vector {{CP = col(5 - 1, 4 - 2) = col(4, 2)}}. Rotating 90° clockwise gives {{col(2, -4)}}. Adding back onto C(1, 2) lands at P'(3, −2). Reflecting P'(3, −2) in y = x swaps the coordinates to give P''(−2, 3). Both points sit at the same distance from the origin because {{sqrt(3^2 + (-2)^2) = sqrt((-2)^2 + 3^2) = sqrt(13)}} — equivalently, y = x passes through (0, 0) and reflections preserve distance.",
        markScheme: [
          {
            point: "Finds vector {{CP = col(4, 2)}} and rotates 90° clockwise to {{col(2, -4)}}",
            keywords: ["(4, 2)", "(2, -4)"],
          },
          {
            point: "Adds rotated vector to centre C(1, 2) to obtain P'(3, −2)",
            keywords: ["(3, -2)", "(3,-2)"],
          },
          {
            point: "Swaps coordinates in y = x to obtain P''(−2, 3)",
            keywords: ["(-2, 3)", "(-2,3)"],
          },
          {
            point: "Proves equal distance from (0, 0): both equal {{sqrt(13)}} (or mirror y = x passes through origin and preserves distance)",
            keywords: ["sqrt(13)", "preserves distance", "preserve distance", "passes through (0, 0)", "9 + 4 = 13"],
          },
        ],
        commonError:
          "Stopping at the rotated vector {{col(2, -4)}} without adding back centre {{C(1, 2)}}, or negating signs when reflecting in {{y = x}} to get {{(2, -3)}}.",
      },
      {
        id: "transformations-similarity-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "congruence-similarity",
        marks: 4,
        question:
          "In triangle {{ABC}}, point {{D}} lies on {{AB}} and point {{E}} lies on {{AC}} with {{DE}} parallel to {{BC}}. Given {{AD = x cm}}, {{DB = 8 cm}}, {{DE = 6 cm}}, and {{BC = 10 cm}}, form an equation for {{x}} using similar triangles, solve it, and state the full length of {{AB}}.",
        hints: [
          "Triangles {{ADE}} and {{ABC}} are similar, and the FULL outer side {{AB}} equals {{AD + DB = x + 8}}.",
          "Set up the matching ratio equation {{x / (x + 8) = 6 / 10}} (which simplifies to {{3 / 5}}).",
          "Cross-multiply to obtain {{5x = 3(x + 8)}}, solve for {{x}}, and remember to add {{8}} for {{AB}}.",
        ],
        modelAnswer:
          "Since DE is parallel to BC, triangles ADE and ABC are similar with full side AB = x + 8. Setting corresponding ratios equal gives x / (x + 8) = 6 / 10 = 3 / 5. Cross-multiplying gives 5x = 3x + 24, so 2x = 24 and x = 12 cm. Therefore the full side length is AB = 12 + 8 = 20 cm.",
        markScheme: [
          {
            point: "Uses full side AB = x + 8 to form the proportion x / (x + 8) = 6 / 10 (or 3/5)",
            keywords: ["x + 8", "x+8"],
          },
          {
            point: "Cross-multiplies and expands accurately to 5x = 3x + 24 (or 10x = 6x + 48 / 2x = 24)",
            keywords: ["5x = 3x + 24", "10x = 6x + 48", "2x = 24", "4x = 48"],
          },
          {
            point: "Solves accurately to obtain x = 12 cm",
            keywords: ["x = 12", "x=12", "12 cm"],
          },
          {
            point: "Adds DB to find full length AB = 20 cm",
            keywords: ["20 cm", "ab = 20", "ab=20"],
          },
        ],
        commonError:
          "Writing {{x / 8 = 6 / 10}} (using lower split segment {{DB = 8}} instead of full side {{AB = x + 8}}), which wrongly gives {{x = 4.8 cm}}.",
      },
      {
        id: "transformations-similarity-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "rotation",
        marks: 4,
        question:
          "A {{90°}} anticlockwise rotation maps {{A(6, 2)}} onto {{A'(1, 5)}} and {{B(4, 2)}} onto {{B'(1, 3)}}. Set up simultaneous equations for the centre of rotation {{C(a, b)}}, solve them to find {{C}}, and verify your centre on vertex {{B}}.",
        hints: [
          "From centre {{C(a, b)}}, vector {{CA = col(6 - a, 2 - b)}} rotates {{90°}} anticlockwise to {{col(b - 2, 6 - a)}}.",
          "Add {{col(b - 2, 6 - a)}} back onto {{(a, b)}} and equate to {{A'(1, 5)}}: {{a + b - 2 = 1}} and {{b + 6 - a = 5}}.",
          "Solve {{a + b = 3}} and {{a - b = 1}}, then rotate vector {{CB}} by {{90°}} anticlockwise to verify {{B'(1, 3)}}.",
        ],
        modelAnswer:
          "Let centre C = (a, b). Vector {{CA = col(6 - a, 2 - b)}} rotates 90° anticlockwise to {{col(b - 2, 6 - a)}}. Adding back onto (a, b) must equal A'(1, 5), giving a + b − 2 = 1 and b + 6 − a = 5, which simplify to a + b = 3 and a − b = 1. Adding the equations gives 2a = 4, so a = 2 and b = 1, giving centre C(2, 1). Verification on B(4, 2): vector {{CB = col(2, 1)}} rotates 90° anticlockwise to {{col(-1, 2)}}, and (2 − 1, 1 + 2) = (1, 3) = B'.",
        markScheme: [
          {
            point: "Applies 90° anticlockwise rule to vector CA to obtain rotated vector {{col(b - 2, 6 - a)}}",
            keywords: ["b - 2", "6 - a"],
          },
          {
            point: "Forms simplified simultaneous equations a + b = 3 and a − b = 1 (or b − a = −1)",
            keywords: ["a + b = 3", "a - b = 1", "b - a = -1"],
          },
          {
            point: "Solves accurately to find centre C(2, 1)",
            keywords: ["(2, 1)", "(2,1)", "a = 2"],
          },
          {
            point: "Verifies on B(4, 2) via rotated vector {{col(-1, 2)}} mapping to (1, 3)",
            keywords: ["(-1, 2)", "(-1,2)"],
          },
        ],
        commonError:
          "Using the {{90°}} clockwise rule {{col(2 - b, a - 6)}} instead of anticlockwise {{col(b - 2, 6 - a)}}, or taking the midpoint of {{A}} and {{A'}}.",
      },
      {
        id: "transformations-similarity-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "congruence-similarity",
        marks: 4,
        question:
          "In a circle with centre {{O}}, two distinct diameters {{AB}} and {{CD}} intersect at {{O}}. Chords {{AC}} and {{BD}} are drawn. Prove that {{△OAC}} is congruent to {{△OBD}}, and hence explain why {{AC}} and {{BD}} are equal in length and parallel.",
        hints: [
          "Compare lengths {{OA}}, {{OB}}, {{OC}}, and {{OD}} — what are all four of those segments in the circle?",
          "Look at {{∠AOC}} and {{∠BOD}} where the two straight diameters cross at {{O}}.",
          "Once {{△OAC ≡ △OBD}} is proved, match corresponding sides for equal length and match corresponding angles {{∠OAC = ∠OBD}} to spot equal alternate angles!",
        ],
        modelAnswer:
          "Because O is the centre of the circle, OA = OB and OC = OD (all four are radii of the same circle). Angle AOC = angle BOD because they are vertically opposite angles between intersecting straight diameters, and this angle is included between the equal radii. Therefore triangle OAC is congruent to triangle OBD by SAS. Consequently, corresponding sides AC = BD (equal length), and corresponding angles OAC = OBD form equal alternate angles along transversal AB, proving AC is parallel to BD.",
        markScheme: [
          {
            point: "States OA = OB and OC = OD because all four segments are radii of the circle",
            keywords: ["radii", "radius"],
          },
          {
            point: "States ∠AOC = ∠BOD because they are vertically opposite angles (included between the equal radii)",
            keywords: ["vertically opposite"],
          },
          {
            point: "Concludes △OAC ≡ △OBD by SAS and deduces corresponding sides AC = BD",
            keywords: ["sas"],
          },
          {
            point: "Uses equal corresponding angles ∠OAC = ∠OBD as equal alternate angles to prove AC is parallel to BD",
            keywords: ["alternate angle", "alternate angles"],
          },
        ],
        commonError:
          "Assuming {{AC = BD}} at the beginning to claim **SSS** (circular reasoning), or stating {{AC}} is parallel to {{BD}} without identifying equal alternate angles.",
      },
    ],
  },
];
