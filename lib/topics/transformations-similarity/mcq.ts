import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "transformations-similarity-m1",
    title: "MCQ Paper 1 — Reflections, Translations & Rotations",
    questions: [
      {
        id: "transformations-similarity-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        question: "What are the coordinates of the image of {{(3, 4)}} after a reflection in the {{y}}-axis ({{x = 0}})?",
        options: ["{{(3, -4)}}", "{{(-3, 4)}}", "{{(4, 3)}}", "{{(-3, -4)}}"],
        answerIndex: 1,
        hints: [
          "The {{y}}-axis is a vertical mirror line at {{x = 0}}.",
          "Reflecting in the {{y}}-axis flips the sign of {{x}} and keeps {{y}} unchanged.",
        ],
        explanation:
          "Across the {{y}}-axis ({{x = 0}}), {{y}} stays {{4}} while {{x = 3}} reflects to {{-3}}, giving {{(-3, 4)}}. Changing the sign of {{y}} instead would reflect in the {{x}}-axis.",
      },
      {
        id: "transformations-similarity-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        question: "Point {{(2, -5)}} is reflected in the {{x}}-axis ({{y = 0}}). What are the coordinates of its image?",
        options: ["{{(-2, -5)}}", "{{(-5, 2)}}", "{{(2, 5)}}", "{{(-2, 5)}}"],
        answerIndex: 2,
        hints: [
          "The {{x}}-axis is the horizontal mirror line {{y = 0}}.",
          "Reflecting in the {{x}}-axis leaves {{x}} fixed and flips the sign of {{y}}.",
        ],
        explanation:
          "Point {{(2, -5)}} sits {{5}} units below the {{x}}-axis, so its reflection sits {{5}} units above at {{(2, 5)}}. Negating {{x}} reflects across the {{y}}-axis instead.",
      },
      {
        id: "transformations-similarity-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Point {{A(5, 2)}} is reflected in the vertical line {{x = 1}}. What are the coordinates of {{A'}}?",
        options: ["{{(-3, 2)}}", "{{(-5, 2)}}", "{{(5, 0)}}", "{{(-2, 2)}}"],
        answerIndex: 0,
        hints: [
          "Measure the horizontal distance from {{A(5, 2)}} to the mirror line {{x = 1}}.",
          "{{5 - 1 = 4}} units to the right of {{x = 1}}, so step {{4}} units to the left of {{x = 1}}.",
        ],
        explanation:
          "{{A(5, 2)}} is {{4}} units to the right of {{x = 1}}, so {{A'}} is {{4}} units to the left: {{1 - 4 = -3}}, with {{y = 2}} unchanged, giving {{(-3, 2)}}. Writing {{(-5, 2)}} mistakenly reflects in {{x = 0}}.",
      },
      {
        id: "transformations-similarity-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Point {{B(-1, 6)}} is reflected in the horizontal line {{y = 2}}. What are the coordinates of {{B'}}?",
        options: ["{{(5, 6)}}", "{{(-1, -6)}}", "{{(-1, 0)}}", "{{(-1, -2)}}"],
        answerIndex: 3,
        hints: [
          "Across a horizontal line {{y = 2}}, the {{x}}-coordinate does not change.",
          "Find how far {{y = 6}} is above {{y = 2}}, then go that same distance below {{y = 2}}.",
        ],
        explanation:
          "{{B(-1, 6)}} is {{6 - 2 = 4}} units above {{y = 2}}, so its image is {{4}} units below {{y = 2}}: {{2 - 4 = -2}}, giving {{(-1, -2)}}. Choosing {{(-1, -6)}} reflects in {{y = 0}} instead.",
      },
      {
        id: "transformations-similarity-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "What are the coordinates of the image of {{(-3, 7)}} after a reflection in the diagonal line {{y = x}}?",
        options: ["{{(3, -7)}}", "{{(7, -3)}}", "{{(-7, 3)}}", "{{(-3, -7)}}"],
        answerIndex: 1,
        hints: [
          "Reflecting across the mirror line {{y = x}} swaps the roles of the horizontal and vertical axes.",
          "Apply the coordinate rule {{(x, y) -> (y, x)}} without changing any signs.",
        ],
        explanation:
          "Reflection in {{y = x}} swaps {{x}} and {{y}}, sending {{(-3, 7)}} to {{(7, -3)}}. Swapping AND negating to {{(-7, 3)}} corresponds to reflecting in {{y = -x}}.",
      },
      {
        id: "transformations-similarity-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Point {{(4, -2)}} is reflected in the line {{y = -x}}. What are the coordinates of its image?",
        options: ["{{(-4, 2)}}", "{{(-2, 4)}}", "{{(2, -4)}}", "{{(4, 2)}}"],
        answerIndex: 2,
        hints: [
          "Reflection in {{y = -x}} both swaps the coordinates and flips both signs.",
          "Apply {{(x, y) -> (-y, -x)}} carefully to {{x = 4}} and {{y = -2}}.",
        ],
        explanation:
          "Under {{(x, y) -> (-y, -x)}}, {{-y = -(-2) = 2}} and {{-x = -4}}, giving {{(2, -4)}}. Only swapping gives {{(-2, 4)}} (reflection in {{y = x}}).",
      },
      {
        id: "transformations-similarity-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        question: "Point {{(-2, 5)}} is translated by the column vector {{col(6, -3)}}. Where does it land?",
        options: ["{{(4, 2)}}", "{{(-8, 8)}}", "{{(4, 8)}}", "{{(-8, 2)}}"],
        answerIndex: 0,
        hints: [
          "The top component {{+6}} shifts right by {{6}}, and the bottom component {{-3}} shifts down by {{3}}.",
          "Add {{(-2 + 6, 5 - 3)}}.",
        ],
        explanation:
          "Adding the translation vector gives {{(-2 + 6, 5 + (-3)) = (4, 2)}}. Subtracting the vector instead gives {{(-8, 8)}}, which translates in the reverse direction.",
      },
      {
        id: "transformations-similarity-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "A translation maps vertex {{(3, -1)}} of Shape {{P}} to the corresponding vertex {{(-2, 4)}} of Shape {{Q}}. What is the translation vector from {{P}} to {{Q}}?",
        options: ["{{col(5, -5)}}", "{{col(1, 3)}}", "{{col(-5, 3)}}", "{{col(-5, 5)}}"],
        answerIndex: 3,
        hints: [
          "Use Image − Object for both {{x}} and {{y}}.",
          "Compute {{dx = -2 - 3}} and {{dy = 4 - (-1)}} carefully with the double negative.",
        ],
        explanation:
          "{{dx = -2 - 3 = -5}} and {{dy = 4 - (-1) = 5}}, so the column vector is {{col(-5, 5)}}. Writing {{col(5, -5)}} gives the reverse translation from {{Q}} to {{P}}.",
      },
      {
        id: "transformations-similarity-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Shape {{A}} is mapped onto Shape {{B}} by the translation vector {{col(5, -2)}}. Which column vector maps Shape {{B}} back onto Shape {{A}}?",
        options: ["{{col(5, 2)}}", "{{col(-5, 2)}}", "{{col(-2, 5)}}", "{{col(2, -5)}}"],
        answerIndex: 1,
        hints: [
          "To undo a translation, move the exact opposite way horizontally AND vertically.",
          "Negate both components of {{col(5, -2)}}.",
        ],
        explanation:
          "Moving {{5}} right and {{2}} down is undone by moving {{5}} left and {{2}} up, which is {{col(-5, 2)}}. Only flipping one sign does not return to the start.",
      },
      {
        id: "transformations-similarity-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "rotation",
        question: "Point {{(4, 1)}} is rotated {{90°}} anticlockwise about the origin {{(0, 0)}}. What are the coordinates of the image?",
        options: ["{{(1, -4)}}", "{{(-4, -1)}}", "{{(-1, 4)}}", "{{(1, 4)}}"],
        answerIndex: 2,
        hints: [
          "A {{90°}} anticlockwise turn takes a point from the first quadrant {{(+, +)}} into the second quadrant {{(-, +)}}.",
          "Use the origin rule {{(x, y) -> (-y, x)}}.",
        ],
        explanation:
          "Under {{90°}} anticlockwise about {{(0, 0)}}, {{(x, y) -> (-y, x)}}, so {{(4, 1) -> (-1, 4)}}. Note that {{(1, -4)}} is the {{90°}} clockwise image instead.",
      },
      {
        id: "transformations-similarity-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "Point {{(3, -2)}} is rotated {{90°}} clockwise about the origin {{(0, 0)}}. What is its image?",
        options: ["{{(-2, -3)}}", "{{(2, 3)}}", "{{(-3, 2)}}", "{{(2, -3)}}"],
        answerIndex: 0,
        hints: [
          "Apply the {{90°}} clockwise origin rule: {{(x, y) -> (y, -x)}}.",
          "Check quadrants: {{(3, -2)}} is in quadrant 4, and turning {{90°}} clockwise moves it into quadrant 3 {{(-, -)}}.",
        ],
        explanation:
          "Using {{(x, y) -> (y, -x)}} gives {{(-2, -3)}}. Meanwhile {{(2, 3)}} is the {{90°}} anticlockwise image, and {{(-3, 2)}} is the {{180°}} rotation.",
      },
      {
        id: "transformations-similarity-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "Point {{(-5, 3)}} is rotated {{180°}} about the origin {{(0, 0)}}. What are the coordinates of its image?",
        options: ["{{(-3, -5)}}", "{{(3, 5)}}", "{{(-5, -3)}}", "{{(5, -3)}}"],
        answerIndex: 3,
        hints: [
          "A {{180°}} half-turn about the origin reverses the sign of both coordinates.",
          "Apply {{(x, y) -> (-x, -y)}} to {{(-5, 3)}}.",
        ],
        explanation:
          "Negating both coordinates sends {{(-5, 3)}} to {{(5, -3)}}. Keeping {{x = -5}} and only flipping {{y}} to {{(-5, -3)}} is a reflection in the {{x}}-axis.",
      },
      {
        id: "transformations-similarity-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "Rotate point {{(5, 3)}} by {{90°}} anticlockwise about the centre {{C(1, 1)}}. Where does it land?",
        options: ["{{(-3, 5)}}", "{{(-1, 5)}}", "{{(3, -3)}}", "{{(-2, 4)}}"],
        answerIndex: 1,
        hints: [
          "First find the vector from centre {{C(1, 1)}} to {{(5, 3)}}: {{col(5 - 1, 3 - 1) = col(4, 2)}}.",
          "Rotate {{col(4, 2)}} by {{90°}} anticlockwise to get {{col(-2, 4)}}, then add it back onto centre {{C(1, 1)}}.",
        ],
        explanation:
          "Vector from {{C(1, 1)}} is {{col(4, 2)}}. Rotating {{90°}} ACW gives {{col(-2, 4)}}. Adding back to {{C(1, 1)}} gives {{(1 - 2, 1 + 4) = (-1, 5)}}. Stopping at {{(-2, 4)}} forgets to add back the centre!",
      },
      {
        id: "transformations-similarity-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "Point {{(6, -1)}} is rotated {{180°}} about the centre {{C(2, 3)}}. What are the coordinates of its image?",
        options: ["{{(-6, 1)}}", "{{(-4, 4)}}", "{{(-2, 7)}}", "{{(4, -5)}}"],
        answerIndex: 2,
        hints: [
          "The centre {{C(2, 3)}} must be the exact midpoint of {{(6, -1)}} and its image.",
          "Vector from {{C(2, 3)}} to {{(6, -1)}} is {{col(4, -4)}}; reverse it to {{col(-4, 4)}} and add to {{C(2, 3)}}.",
        ],
        explanation:
          "Vector from {{C(2, 3)}} is {{col(4, -4)}}. Reversing gives {{col(-4, 4)}}; adding to {{(2, 3)}} gives {{(-2, 7)}}. Check: midpoint of {{(6, -1)}} and {{(-2, 7)}} is {{(2, 3)}}.",
      },
      {
        id: "transformations-similarity-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "rotation",
        question: "A rotation about the origin maps {{A(2, 0)}} to {{A'(0, -2)}} and {{B(2, 1)}} to {{B'(1, -2)}}. Which is the full, accurate description of this rotation?",
        options: [
          "Rotation {{90°}} clockwise about {{(0, 0)}}",
          "Rotation {{90°}} anticlockwise about {{(0, 0)}}",
          "Rotation {{180°}} clockwise about {{(0, 0)}}",
          "Rotation {{90°}} clockwise about {{(1, -1)}}",
        ],
        answerIndex: 0,
        hints: [
          "Check what rule maps {{(2, 0) -> (0, -2)}} and {{(2, 1) -> (1, -2)}}.",
          "Both points obey {{(x, y) -> (y, -x)}}, which is a quarter-turn moving the positive {{x}}-axis down onto the negative {{y}}-axis.",
        ],
        explanation:
          "Moving {{(2, 0)}} on the positive {{x}}-axis to {{(0, -2)}} on the negative {{y}}-axis is a {{90°}} clockwise turn about {{(0, 0)}}, matching {{(x, y) -> (y, -x)}} for both {{A}} and {{B}}.",
      },
      {
        id: "transformations-similarity-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Point {{P(2, 6)}} is reflected onto {{P'(-6, -2)}}. What is the equation of the mirror line?",
        options: ["{{y = x}}", "{{x = -2}}", "{{y = 2}}", "{{y = -x}}"],
        answerIndex: 3,
        hints: [
          "Compare the coordinates of {{P(2, 6)}} and {{P'(-6, -2)}}: both the order and the signs changed.",
          "Recall which diagonal reflection obeys {{(x, y) -> (-y, -x)}}.",
        ],
        explanation:
          "Under reflection in {{y = -x}}, {{(x, y) -> (-y, -x)}}, which maps {{(2, 6)}} directly to {{(-6, -2)}}. Reflecting in {{y = x}} would map {{(2, 6)}} to {{(6, 2)}}, and vertical/horizontal lines keep one coordinate unchanged.",
      },
      {
        id: "transformations-similarity-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "After a reflection in the horizontal line {{y = -1}}, point {{Q}} lands at {{Q'(4, -5)}}. What were the coordinates of {{Q}}?",
        options: ["{{(4, 5)}}", "{{(4, 3)}}", "{{(-6, -5)}}", "{{(4, -3)}}"],
        answerIndex: 1,
        hints: [
          "Reflection is its own inverse — reflect {{Q'(4, -5)}} back across the horizontal line {{y = -1}}.",
          "Keep {{x = 4}} fixed. Since {{-5}} is {{4}} units below {{-1}}, step {{4}} units above {{-1}}.",
        ],
        explanation:
          "Across horizontal line {{y = -1}}, {{x = 4}} stays unchanged and {{y = -5}} is {{4}} units below {{-1}}, so {{Q}} sits {{4}} units above at {{y = -1 + 4 = 3}}, giving {{(4, 3)}}. Choosing {{(4, 5)}} mistakenly reflects in {{y = 0}}, while {{(-6, -5)}} treats the mirror as vertical line {{x = -1}}.",
      },
      {
        id: "transformations-similarity-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "A shape is rotated {{270°}} clockwise about the centre {{C(2, -1)}}. Which rotation produces the exact same image?",
        options: [
          "Rotation {{90°}} anticlockwise about {{(2, -1)}}",
          "Rotation {{90°}} clockwise about {{(2, -1)}}",
          "Rotation {{270°}} anticlockwise about {{(2, -1)}}",
          "Rotation {{180°}} anticlockwise about {{(2, -1)}}",
        ],
        answerIndex: 0,
        hints: [
          "A full turn is {{360°}}, so turning {{270°}} one way reaches the same spot as turning the leftover angle the opposite way.",
          "Subtract {{360° - 270°}} and reverse the direction while keeping the same centre.",
        ],
        explanation:
          "Because {{270° + 90° = 360°}}, turning {{270°}} clockwise is identical to turning {{90°}} anticlockwise about the same centre {{(2, -1)}}. Turning {{90°}} clockwise lands on the opposite side of the circle ({{180°}} away).",
      },
      {
        id: "transformations-similarity-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "Point {{M(-2, 4)}} is rotated {{90°}} clockwise about the centre {{C(1, -1)}}. Where does {{M}} land?",
        options: ["{{(-4, -4)}}", "{{(5, 3)}}", "{{(4, 2)}}", "{{(6, 2)}}"],
        answerIndex: 3,
        hints: [
          "Find the vector from centre {{C(1, -1)}} to {{M(-2, 4)}}: watch the double negative in {{4 - (-1)}}.",
          "Vector {{CM = col(-3, 5)}}. Rotate {{90°}} clockwise using {{col(dx, dy) -> col(dy, -dx)}} to get {{col(5, 3)}}, then add back onto {{C(1, -1)}}.",
        ],
        explanation:
          "Vector {{CM = col(-2 - 1, 4 - (-1)) = col(-3, 5)}}. Rotating {{90°}} clockwise gives {{col(5, 3)}}, and adding to {{C(1, -1)}} gives {{(1 + 5, -1 + 3) = (6, 2)}}. Stopping at {{(5, 3)}} forgets to add back the centre, while {{(-4, -4)}} rotates {{90°}} anticlockwise.",
      },
      {
        id: "transformations-similarity-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reflection-translation",
        question: "Point {{R(-3, 2)}} is first translated by vector {{col(5, -6)}} to {{R'}}, and then {{R'}} is reflected in the vertical line {{x = -1}} to give {{R''}}. What are the coordinates of {{R''}}?",
        options: ["{{(6, -4)}}", "{{(-2, -4)}}", "{{(-4, -4)}}", "{{(2, 2)}}"],
        answerIndex: 2,
        hints: [
          "Apply the translation first: add {{col(5, -6)}} to {{R(-3, 2)}} to locate {{R'}}.",
          "{{R' = (2, -4)}}. Now reflect {{(2, -4)}} across vertical line {{x = -1}}, keeping {{y = -4}} fixed.",
          "{{x = 2}} is {{3}} units right of {{x = -1}}, so step {{3}} units left of {{-1}}.",
        ],
        explanation:
          "Translating {{(-3, 2)}} by {{col(5, -6)}} gives {{R'(2, -4)}}. Reflecting {{(2, -4)}} in {{x = -1}} gives {{x'' = 2(-1) - 2 = -4}} with {{y'' = -4}}, so {{R''(-4, -4)}}. Performing the steps in reverse order wrongly gives {{(6, -4)}}, while reflecting in {{x = 0}} gives {{(-2, -4)}}.",
      },
    ],
  },
  {
    id: "transformations-similarity-m2",
    title: "MCQ Paper 2 — Enlargements, Fractional Scale Factors & Centres",
    questions: [
      {
        id: "transformations-similarity-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "enlargement",
        question: "Point {{(3, 2)}} is enlarged by scale factor {{3}} with centre of enlargement {{(0, 0)}}. What is its image?",
        options: ["{{(6, 5)}}", "{{(1, 2)}}", "{{(6, 9)}}", "{{(9, 6)}}"],
        answerIndex: 3,
        hints: [
          "When the centre of enlargement is the origin {{(0, 0)}}, multiply both coordinates by the scale factor {{k}}.",
          "Calculate {{(3 * 3, 3 * 2)}}.",
        ],
        explanation:
          "Enlarging from {{(0, 0)}} by scale factor {{3}} multiplies each coordinate by {{3}}: {{(9, 6)}}. Adding {{3}} instead of multiplying gives the wrong answer {{(6, 5)}}.",
      },
      {
        id: "transformations-similarity-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "enlargement",
        question: "A rectangle of length {{4 cm}} is enlarged so that its image has length {{14 cm}}. What is the scale factor of the enlargement?",
        options: ["{{2.5}}", "{{3.5}}", "{{10}}", "{{4.5}}"],
        answerIndex: 1,
        hints: [
          "Scale factor is always image length divided by object length.",
          "Compute {{14 / 4}}.",
        ],
        explanation:
          "Scale factor {{k = 14 / 4 = 3.5}}. Subtracting {{14 - 4 = 10}} confuses enlargement (multiplying) with adding a constant.",
      },
      {
        id: "transformations-similarity-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Shape {{A}} has width {{12 cm}} and is enlarged onto Shape {{B}} of width {{4 cm}}. What is the scale factor of the enlargement from {{A}} to {{B}}?",
        options: ["{{3}}", "{{-3}}", "{{1/3}}", "{{1/4}}"],
        answerIndex: 2,
        hints: [
          "Notice that the image {{B}} is SMALLER than the object {{A}}, so the scale factor must be between {{0}} and {{1}}.",
          "Compute {{k = (" + '"image width"' + ")/(" + '"object width"' + ") = 4 / 12}} and simplify.",
        ],
        explanation:
          "{{k = 4 / 12 = 1/3}}. Dividing object by image gives {{3}}, which is the scale factor from {{B}} to {{A}}, while a negative scale factor would invert the shape.",
      },
      {
        id: "transformations-similarity-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Vertex {{(4, 5)}} is enlarged by scale factor {{2}} with centre of enlargement {{C(1, 2)}}. What are the coordinates of the image?",
        options: ["{{(7, 8)}}", "{{(8, 10)}}", "{{(6, 6)}}", "{{(10, 11)}}"],
        answerIndex: 0,
        hints: [
          "Find the vector from centre {{C(1, 2)}} to {{(4, 5)}}: {{col(4 - 1, 5 - 2) = col(3, 3)}}.",
          "Double that vector to {{col(6, 6)}}, then add it onto centre {{C(1, 2)}} (not onto {{(4, 5)}}!).",
        ],
        explanation:
          "Vector from {{C(1, 2)}} is {{col(3, 3)}}; multiplying by {{2}} gives {{col(6, 6)}}; adding to {{C(1, 2)}} gives {{(7, 8)}}. Writing {{(8, 10)}} ignores the centre and enlarges from {{(0, 0)}}.",
      },
      {
        id: "transformations-similarity-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Point {{(3, -1)}} is enlarged by scale factor {{3}} from centre {{C(1, 1)}}. What is its image?",
        options: ["{{(9, -3)}}", "{{(6, -6)}}", "{{(9, -7)}}", "{{(7, -5)}}"],
        answerIndex: 3,
        hints: [
          "Subtract the centre from the point: {{col(3 - 1, -1 - 1) = col(2, -2)}}.",
          "Multiply {{col(2, -2)}} by {{3}} to get {{col(6, -6)}}, then add back to {{C(1, 1)}}.",
        ],
        explanation:
          "Vector {{CP = col(2, -2)}}; {{3 * CP = col(6, -6)}}; image {{= (1 + 6, 1 - 6) = (7, -5)}}. Adding {{col(6, -6)}} to {{(3, -1)}} instead of {{C}} wrongly gives {{(9, -7)}}.",
      },
      {
        id: "transformations-similarity-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Point {{(9, 7)}} is enlarged by fractional scale factor {{1/2}} from centre {{C(1, 3)}}. What are the coordinates of the image?",
        options: ["{{(4.5, 3.5)}}", "{{(5, 5)}}", "{{(4, 2)}}", "{{(6, 4)}}"],
        answerIndex: 1,
        hints: [
          "Find the vector from {{C(1, 3)}} to {{(9, 7)}}: {{col(8, 4)}}.",
          "Halve the vector to {{col(4, 2)}}, then add it to the centre {{C(1, 3)}}.",
        ],
        explanation:
          "Vector {{CP = col(8, 4)}}. Half of that is {{col(4, 2)}}. Adding to {{C(1, 3)}} gives {{(1 + 4, 3 + 2) = (5, 5)}} — notice that for {{k = 1/2}}, the image is the exact midpoint of {{C}} and {{P}}!",
      },
      {
        id: "transformations-similarity-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Enlarge the point {{(10, 13)}} by scale factor {{1/3}} from centre {{C(1, 4)}}. Where does it land?",
        options: ["{{(3, 3)}}", "{{(3, 4)}}", "{{(4, 7)}}", "{{(7, 10)}}"],
        answerIndex: 2,
        hints: [
          "Find the vector from centre {{C(1, 4)}} to {{(10, 13)}}: {{col(9, 9)}}.",
          "Divide both components by {{3}} to get {{col(3, 3)}}, then add onto {{C(1, 4)}}.",
        ],
        explanation:
          "Vector {{CP = col(9, 9)}}; one-third of it is {{col(3, 3)}}; adding to {{C(1, 4)}} gives {{(4, 7)}}. Stopping at {{(3, 3)}} forgets to start from centre {{C}}.",
      },
      {
        id: "transformations-similarity-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "An enlargement with scale factor {{2}} maps {{A(3, 2)}} onto {{A'(7, 4)}}. What are the coordinates of the centre of enlargement?",
        options: ["{{(-1, 0)}}", "{{(5, 3)}}", "{{(1, 0)}}", "{{(-1, 1)}}"],
        answerIndex: 0,
        hints: [
          "With scale factor {{2}}, the distance from centre {{C}} to {{A'}} is twice the distance from {{C}} to {{A}} — so {{A}} is the midpoint of {{C}} and {{A'}}!",
          "Step backwards from {{A(3, 2)}} by the same vector that goes from {{A'(7, 4)}} to {{A(3, 2)}}: {{col(-4, -2)}}.",
        ],
        explanation:
          "The step from {{A(3, 2)}} to {{A'(7, 4)}} is {{col(4, 2)}}, so with {{k = 2}} the centre is {{col(4, 2)}} behind {{A}}: {{(3 - 4, 2 - 2) = (-1, 0)}}. Check: vector from {{(-1, 0)}} to {{A}} is {{col(4, 2)}} and doubled is {{col(8, 4)}}, landing on {{(7, 4)}}.",
      },
      {
        id: "transformations-similarity-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "An enlargement of scale factor {{3}} maps {{P(2, 4)}} onto {{P'(6, 8)}}. What is the centre of enlargement?",
        options: ["{{(2, 0)}}", "{{(4, 6)}}", "{{(-2, 0)}}", "{{(0, 2)}}"],
        answerIndex: 3,
        hints: [
          "With scale factor {{3}}, vector {{PP'}} is {{2}} times vector {{CP}} (since {{CP' = 3 * CP}}).",
          "{{PP' = col(4, 4)}}, so {{CP = col(2, 2)}}. Subtract {{col(2, 2)}} from {{P(2, 4)}} to find {{C}}.",
        ],
        explanation:
          "Since {{CP' = 3 * CP}}, the gap {{PP' = 2 * CP = col(4, 4)}}, so {{CP = col(2, 2)}}. Thus {{C = (2 - 2, 4 - 2) = (0, 2)}}. Check: {{3 * col(2, 2) = col(6, 6)}} from {{(0, 2)}} reaches {{(6, 8)}}.",
      },
      {
        id: "transformations-similarity-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "A pentagon is enlarged by scale factor {{1/4}} from centre {{(2, 3)}}. Which measurement of the pentagon remains unchanged?",
        options: [
          "The total perimeter of the shape",
          "The size of every interior angle",
          "The distance from the centre {{C}}",
          "The total area inside the shape",
        ],
        answerIndex: 1,
        hints: [
          "Enlargement creates a similar shape — lengths scale by {{k}}, while shape geometry stays identical.",
          "Think about what stays identical when you zoom out on a polygon.",
        ],
        explanation:
          "Every interior angle remains identical under any enlargement. Perimeter and distances from the centre scale by {{1/4}}, and area scales by {{(1/4)^2 = 1/16}}.",
      },
      {
        id: "transformations-similarity-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "A triangle has perimeter {{18 cm}}. It is enlarged by scale factor {{2.5}}. What is the perimeter of the enlarged triangle?",
        options: ["{{20.5 cm}}", "{{36 cm}}", "{{45 cm}}", "{{112.5 cm}}"],
        answerIndex: 2,
        hints: [
          "Every side length is multiplied by {{2.5}}, so the sum of all sides (the perimeter) is also multiplied by {{2.5}}.",
          "Calculate {{18 * 2.5}}.",
        ],
        explanation:
          "Perimeter is a linear measurement, so it multiplies by the linear scale factor: {{18 * 2.5 = 45 cm}}. Multiplying by {{2.5^2 = 6.25}} (giving {{112.5}}) applies to area, not perimeter.",
      },
      {
        id: "transformations-similarity-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Shape {{P}} is enlarged onto Shape {{Q}} by scale factor {{2/3}} from centre {{(0, 0)}}. What scale factor maps Shape {{Q}} back onto Shape {{P}}?",
        options: ["{{3/2}}", "{{-2/3}}", "{{4/9}}", "{{1/3}}"],
        answerIndex: 0,
        hints: [
          "To reverse multiplying lengths by {{2/3}}, multiply by its reciprocal.",
          "What fraction multiplied by {{2/3}} equals {{1}}?",
        ],
        explanation:
          "The inverse of multiplying by {{2/3}} is multiplying by {{3/2}} ({{1.5}}), since {{(2/3) * (3/2) = 1}}. Negating to {{-2/3}} would flip the shape upside down instead of restoring its size.",
      },
      {
        id: "transformations-similarity-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Vertex {{(5, 1)}} is enlarged by scale factor {{1.5}} from centre {{C(1, 1)}}. What are the coordinates of its image?",
        options: ["{{(7.5, 1.5)}}", "{{(6, 1)}}", "{{(7, 1.5)}}", "{{(7, 1)}}"],
        answerIndex: 3,
        hints: [
          "Find the vector from {{C(1, 1)}} to {{(5, 1)}}: {{col(4, 0)}}.",
          "Multiply {{col(4, 0)}} by {{1.5}} to get {{col(6, 0)}}, then add back to {{C(1, 1)}}.",
        ],
        explanation:
          "Vector {{CP = col(4, 0)}}; {{1.5 * col(4, 0) = col(6, 0)}}; adding to {{C(1, 1)}} gives {{(7, 1)}}. Multiplying {{(5, 1)}} directly by {{1.5}} ignores the centre and gives {{(7.5, 1.5)}}.",
      },
      {
        id: "transformations-similarity-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "enlargement",
        question: "An enlargement maps {{A(2, 1)}} to {{A'(4, 5)}} and {{B(2, 3)}} to {{B'(4, 11)}}. What are the coordinates of the centre of enlargement?",
        options: ["{{(0, -3)}}", "{{(1, -1)}}", "{{(1, 0)}}", "{{(0, -1)}}"],
        answerIndex: 1,
        hints: [
          "First find the scale factor from the vertical segment: {{AB = 3 - 1 = 2}} and {{A'B' = 11 - 5 = 6}}, so {{k = 6 / 2 = 3}}.",
          "Alternatively, find where the ray line through {{A(2, 1)}} and {{A'(4, 5)}} (gradient {{2}}) crosses the ray through {{B(2, 3)}} and {{B'(4, 11)}} (gradient {{4}}).",
          "From {{k = 3}}, {{AA' = col(2, 4) = 2 * CA}}, so {{CA = col(1, 2)}}. Subtract that vector from {{A(2, 1)}} to find {{C}}.",
        ],
        explanation:
          "Since {{(A'B')/(AB) = 6 / 2 = 3}}, the scale factor is {{3}}. Thus {{2 * CA = AA' = col(2, 4)}}, giving {{CA = col(1, 2)}} and centre {{C = (2 - 1, 1 - 2) = (1, -1)}}. Check on {{B}}: {{CB = col(1, 4)}}, {{3 * CB = col(3, 12)}}, landing on {{(4, 11)}}.",
      },
      {
        id: "transformations-similarity-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "enlargement",
        question: "A rectangle measuring {{6 cm}} by {{4 cm}} is enlarged by linear scale factor {{3}}. What is the **area** of the enlarged rectangle?",
        options: ["{{72 cm^2}}", "{{144 cm^2}}", "{{216 cm^2}}", "{{60 cm^2}}"],
        answerIndex: 2,
        hints: [
          "Enlarge BOTH the length and the width by scale factor {{3}} before calculating the new area.",
          "New length {{= 6 * 3 = 18 cm}}, new width {{= 4 * 3 = 12 cm}}.",
        ],
        explanation:
          "Both dimensions triple to {{18 cm}} by {{12 cm}}, so the new area is {{18 * 12 = 216 cm^2}} (which is {{3^2 = 9}} times the original area {{24 cm^2}}). Multiplying {{24}} by {{3}} wrongly gives {{72 cm^2}}.",
      },
      {
        id: "transformations-similarity-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Point {{P(5, -2)}} is enlarged by scale factor {{2/3}} from centre {{C(-1, 4)}}. What are the coordinates of {{P'}}?",
        options: ["{{(3, 0)}}", "{{(4, -4)}}", "{{(1, 2)}}", "{{(9, -6)}}"],
        answerIndex: 0,
        hints: [
          "Find the vector from centre {{C(-1, 4)}} to {{P(5, -2)}}: {{col(5 - (-1), -2 - 4) = col(6, -6)}}.",
          "Multiply {{col(6, -6)}} by {{2/3}} to get {{col(4, -4)}}, then add that vector onto centre {{C(-1, 4)}}.",
        ],
        explanation:
          "Vector {{CP = col(6, -6)}}. Scaling by {{2/3}} gives {{col(4, -4)}}, and adding to {{C(-1, 4)}} lands at {{(-1 + 4, 4 - 4) = (3, 0)}}. Stopping at {{(4, -4)}} forgets to add centre {{C}}, while adding {{col(4, -4)}} onto {{P}} wrongly gives {{(9, -6)}}.",
      },
      {
        id: "transformations-similarity-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "After an enlargement of scale factor {{1/2}} from centre {{C(2, -3)}}, point {{A}} maps onto {{A'(5, 1)}}. What were the coordinates of {{A}}?",
        options: ["{{(10, 2)}}", "{{(3.5, -1)}}", "{{(8, 5)}}", "{{(6, 8)}}"],
        answerIndex: 2,
        hints: [
          "Work backwards using the inverse scale factor {{2}} from the same centre {{C(2, -3)}}.",
          "Vector {{CA' = col(5 - 2, 1 - (-3)) = col(3, 4)}}. Double it to {{col(6, 8)}} and add to {{C(2, -3)}}.",
        ],
        explanation:
          "Since {{CA' = col(3, 4)}} is half of {{CA}}, we double it to get {{CA = col(6, 8)}} and add to centre {{C(2, -3)}}: {{A = (2 + 6, -3 + 8) = (8, 5)}}. Doubling {{(5, 1)}} directly to {{(10, 2)}} ignores the centre, and {{(3.5, -1)}} halves again instead of reversing.",
      },
      {
        id: "transformations-similarity-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Triangle {{PQR}} has edge {{PQ}} joining {{(1, 2)}} to {{(4, 3)}}. After enlarging {{PQR}} by scale factor {{4}} from centre {{(-2, 0)}}, which statement MUST be true about image edge {{P'Q'}}?",
        options: [
          "It has gradient {{4/3}} and is {{4}} times as long as {{PQ}}",
          "It is perpendicular to {{PQ}} and {{4}} times as long",
          "It is parallel to {{PQ}} and {{16}} times as long as {{PQ}}",
          "It is parallel to {{PQ}} and {{4}} times as long as {{PQ}}",
        ],
        answerIndex: 3,
        hints: [
          "Every image vector equals {{k}} times the original edge vector: {{P'Q' = 4 * PQ}}.",
          "Multiplying a vector by {{4}} keeps its direction (gradient) identical while multiplying its length by {{4}}.",
        ],
        explanation:
          "Under an enlargement of scale factor {{4}}, the vector {{P'Q' = 4 * col(3, 1) = col(12, 4)}}, so {{P'Q'}} has the exact same gradient {{1/3}} (parallel to {{PQ}}) and is {{4}} times as long. Multiplying the gradient by {{4}} is a classic trap, and {{16}} times applies to area, not side length.",
      },
      {
        id: "transformations-similarity-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "An enlargement of scale factor {{1/2}} maps {{K(10, 2)}} onto {{K'(4, 5)}}. What are the coordinates of the centre of enlargement?",
        options: ["{{(-2, 8)}}", "{{(7, 3.5)}}", "{{(16, -1)}}", "{{(-6, 3)}}"],
        answerIndex: 0,
        hints: [
          "With scale factor {{1/2}}, the image {{K'}} sits halfway between the centre {{C}} and the original point {{K}}.",
          "The step from {{K(10, 2)}} to {{K'(4, 5)}} is {{col(-6, 3)}} — repeat that same step from {{K'(4, 5)}} to reach {{C}}.",
        ],
        explanation:
          "Because {{k = 1/2}}, {{K'(4, 5)}} is the midpoint of {{C}} and {{K(10, 2)}}. Stepping by {{col(-6, 3)}} again from {{K'}} gives {{C = (4 - 6, 5 + 3) = (-2, 8)}}. Taking {{(7, 3.5)}} finds the midpoint of {{K}} and {{K'}}, placing {{C}} on the wrong side of {{K'}}.",
      },
      {
        id: "transformations-similarity-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "enlargement",
        question: "A square badge is formed by enlarging an original square logo by scale factor {{1/3}}. If the badge has an area of {{36 cm^2}}, what was the area of the original logo?",
        options: ["{{108 cm^2}}", "{{324 cm^2}}", "{{4 cm^2}}", "{{12 cm^2}}"],
        answerIndex: 1,
        hints: [
          "Find the side length of the square badge first: {{sqrt(36) = 6 cm}}.",
          "Going from the badge back to the original logo uses the inverse linear scale factor {{3}}, so the original side is {{6 * 3 = 18 cm}}.",
          "Square the original side length (or multiply the badge area by {{3^2 = 9}}).",
        ],
        explanation:
          "The badge has side {{6 cm}}, so the original logo had side {{6 * 3 = 18 cm}} and area {{18 * 18 = 324 cm^2}} (equivalently {{36 * 3^2 = 324 cm^2}}). Multiplying {{36}} by {{3}} wrongly gives {{108 cm^2}} (forgetting area scales by {{k^2}}), and {{4 cm^2}} divides by {{9}} in the wrong direction.",
      },
    ],
  },
  {
    id: "transformations-similarity-m3",
    title: "MCQ Paper 3 — Congruence, Similarity & Mixed Transformations",
    questions: [
      {
        id: "transformations-similarity-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "congruence-similarity",
        question: "Which list contains ALL FOUR valid conditions for proving two triangles are congruent?",
        options: [
          "SSS, SAS, ASA, RHS",
          "SSS, SAS, AAA, RHS",
          "SSS, ASS, ASA, RHS",
          "AAA, SAS, ASA, ASS",
        ],
        answerIndex: 0,
        hints: [
          "Recall which two 3-letter combinations do NOT prove congruence.",
          "AAA proves similarity only, and ASS fails because the angle is not included.",
        ],
        explanation:
          "The four valid triangle congruence conditions are **SSS, SAS, ASA (or AAS), and RHS**. Every other list includes either AAA (similarity only) or ASS (ambiguous).",
      },
      {
        id: "transformations-similarity-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "congruence-similarity",
        question: "Two triangles both have interior angles {{35°}}, {{65°}} and {{80°}}, with no side lengths given. What can you definitely conclude?",
        options: [
          "They must be congruent triangles",
          "They must have identical areas",
          "They cannot share any sides",
          "They must be similar triangles",
        ],
        answerIndex: 3,
        hints: [
          "Equal corresponding angles guarantee the exact same shape.",
          "Without any side length information, can one triangle be a scaled-up copy of the other?",
        ],
        explanation:
          "Matching all three angles (AAA) proves the triangles are **similar** (same shape), but without a matching side length they could be different sizes, so congruence is not guaranteed.",
      },
      {
        id: "transformations-similarity-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "In triangles {{ABC}} and {{DEF}}, {{AB = DE = 8 cm}}, {{BC = EF = 5 cm}}, and {{∠B = ∠E = 50°}}. Which condition proves {{△ABC ≡ △DEF}}?",
        options: ["SSS", "SAS", "ASA", "RHS"],
        answerIndex: 1,
        hints: [
          "Check where angle {{∠B}} sits relative to sides {{AB}} and {{BC}}.",
          "Vertex {{B}} is shared by both {{AB}} and {{BC}}, so {{∠B}} is the **included** angle between them.",
        ],
        explanation:
          "Two pairs of sides are equal and the {{50°}} angle is included directly between them at {{B}} and {{E}}, proving congruence by **SAS**. RHS requires a {{90°}} angle.",
      },
      {
        id: "transformations-similarity-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "In triangles {{PQR}} and {{STU}}, {{∠P = ∠S = 90°}}, {{QR = TU = 13 cm}}, and {{PQ = ST = 5 cm}}. Which congruence condition proves {{△PQR ≡ △STU}}?",
        options: ["SAS", "ASA", "RHS", "SSS"],
        answerIndex: 2,
        hints: [
          "Check which side is opposite the {{90°}} angle at {{P}}: that side is {{QR}} (the hypotenuse!).",
          "Is the {{90°}} angle between the {{5 cm}} and {{13 cm}} sides? No — {{13 cm}} is opposite the {{90°}} angle.",
        ],
        explanation:
          "Both triangles have a right angle (**R**), equal hypotenuses {{QR = TU = 13 cm}} (**H**), and another equal side {{PQ = ST = 5 cm}} (**S**), proving congruence by **RHS** (not SAS, since the right angle is not included between {{5 cm}} and {{13 cm}}).",
      },
      {
        id: "transformations-similarity-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Triangle {{ABC}} has {{∠A = 40°}}, {{∠B = 75°}}, and {{AB = 6 cm}}. Triangle {{XYZ}} has {{∠X = 40°}}, {{∠Z = 65°}}, and {{XY = 6 cm}}. Which condition proves they are congruent?",
        options: ["ASA", "SAS", "RHS", "SSS"],
        answerIndex: 0,
        hints: [
          "Find the missing angle {{∠Y}} in triangle {{XYZ}} using the {{180°}} angle sum of a triangle.",
          "{{∠Y = 180° - 40° - 65° = 75°}}, which matches {{∠B = 75°}}, and side {{XY = 6 cm}} lies right between {{40°}} and {{75°}}!",
        ],
        explanation:
          "In {{△XYZ}}, {{∠Y = 180° - 40° - 65° = 75°}}. Both triangles now have angles {{40°}} and {{75°}} with the included side {{6 cm}} between them, proving congruence by **ASA**.",
      },
      {
        id: "transformations-similarity-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Why is **ASS** (two sides and a non-included acute angle) NOT a valid triangle congruence condition?",
        options: [
          "Because the third side must always be longer",
          "Because angles cannot be measured accurately",
          "Because triangles always need three side lengths",
          "Because two different triangles can fit the data",
        ],
        answerIndex: 3,
        hints: [
          "Picture swinging the second side like a compass arc around the top vertex.",
          "That arc can cut the base line in TWO different places, forming two different triangles (the angle where the arc meets the base is acute in one and obtuse in the other)!",
        ],
        explanation:
          "With a non-included acute angle, the swinging side can meet the base at two distinct points, producing two non-congruent triangles with the exact same side-side-angle measurements.",
      },
      {
        id: "transformations-similarity-m3-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "congruence-similarity",
        question: "Two similar triangles have corresponding bases of {{6 cm}} and {{15 cm}}. A side on the smaller triangle is {{8 cm}}. What is the corresponding side on the larger triangle?",
        options: ["{{17 cm}}", "{{20 cm}}", "{{18 cm}}", "{{24 cm}}"],
        answerIndex: 1,
        hints: [
          "Find the scale factor from smaller to larger: {{k = 15 / 6}}.",
          "Multiply {{8 cm}} by {{2.5}}.",
        ],
        explanation:
          "The linear scale factor is {{k = 15 / 6 = 2.5}}, so the matching side is {{8 * 2.5 = 20 cm}}. Adding the difference {{15 - 6 = 9}} to {{8}} wrongly gives {{17 cm}}.",
      },
      {
        id: "transformations-similarity-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Two similar trapeziums have parallel bases {{12 cm}} and {{9 cm}} on the larger shape. On the smaller shape, the base corresponding to {{12 cm}} is {{8 cm}}. Find the other parallel base on the smaller shape.",
        options: ["{{5 cm}}", "{{7 cm}}", "{{6 cm}}", "{{4.5 cm}}"],
        answerIndex: 2,
        hints: [
          "Find the fractional scale factor from larger to smaller: {{k = 8 / 12}}.",
          "Multiply {{9 cm}} by {{2/3}}.",
        ],
        explanation:
          "Scale factor {{k = 8 / 12 = 2/3}}, so the corresponding base is {{9 * (2/3) = 6 cm}}. Subtracting {{4 cm}} from {{9 cm}} wrongly gives {{5 cm}}.",
      },
      {
        id: "transformations-similarity-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Which pair of 2D shapes is ALWAYS mathematically similar regardless of their sizes?",
        options: [
          "Any two equilateral triangles",
          "Any two isosceles triangles",
          "Any two straight rectangles",
          "Any two regular-side rhombuses",
        ],
        answerIndex: 0,
        hints: [
          "Similar shapes must ALWAYS have identical corresponding angles AND proportional sides.",
          "Test if you can draw a tall thin rectangle and a short fat rectangle — are their sides in the same ratio?",
        ],
        explanation:
          "Every equilateral triangle has all angles equal to {{60°}} and all three sides equal, so any two are enlargements of each other. Rectangles can have different length-to-width ratios, and isosceles triangles or rhombuses can have different angles.",
      },
      {
        id: "transformations-similarity-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "In triangle {{ABC}}, segment {{DE}} is parallel to {{BC}} with {{D}} on {{AB}} and {{E}} on {{AC}}. Given {{AD = 4 cm}}, {{DB = 6 cm}} and {{DE = 6 cm}}, calculate {{BC}}.",
        options: ["{{9 cm}}", "{{12 cm}}", "{{10 cm}}", "{{15 cm}}"],
        answerIndex: 3,
        hints: [
          "Triangles {{ADE}} and {{ABC}} are similar because {{DE}} is parallel to {{BC}} (corresponding angles are equal).",
          "Watch out: the full side {{AB}} of the large triangle is {{AD + DB = 4 + 6 = 10 cm}}, NOT {{6 cm}}!",
          "Scale factor {{k = AB / AD = 10 / 4 = 2.5}}; multiply {{DE = 6 cm}} by {{2.5}}.",
        ],
        explanation:
          "The full side {{AB = 4 + 6 = 10 cm}}. Comparing similar triangles {{ADE}} and {{ABC}} gives {{k = 10 / 4 = 2.5}}, so {{BC = 6 * 2.5 = 15 cm}}. Using {{6 / 4 = 1.5}} wrongly yields {{9 cm}}.",
      },
      {
        id: "transformations-similarity-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "In triangle {{PQR}}, {{ST}} is parallel to {{QR}} with {{S}} on {{PQ}} and {{T}} on {{PR}}. Given {{PS = 6 cm}}, {{PQ = 15 cm}} and {{QR = 20 cm}}, calculate {{ST}}.",
        options: ["{{12 cm}}", "{{8 cm}}", "{{11 cm}}", "{{10 cm}}"],
        answerIndex: 1,
        hints: [
          "Triangles {{PST}} and {{PQR}} are similar with corresponding sides {{PS = 6 cm}} and {{PQ = 15 cm}}.",
          "Find the scale factor from large to small: {{6 / 15 = 2/5 = 0.4}}, then multiply {{20 cm}} by {{0.4}}.",
        ],
        explanation:
          "Since {{PS / PQ = 6 / 15 = 2/5}}, we get {{ST = 20 * (2/5) = 8 cm}}. Using the remaining segment {{SQ = 9 cm}} gives {{9/15 * 20 = 12 cm}}, which is a classic trap.",
      },
      {
        id: "transformations-similarity-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Which single transformation reverses the orientation of a 2D shape (turning clockwise vertex labels anticlockwise)?",
        options: ["Translation", "Rotation", "Reflection", "Enlargement"],
        answerIndex: 2,
        hints: [
          "Imagine looking at a clock face after each transformation.",
          "Which transformation makes the hands of a clock appear to run backwards?",
        ],
        explanation:
          "Only a **reflection** flips a shape over, reversing clockwise into anticlockwise. Translations, rotations, and positive enlargements all preserve orientation.",
      },
      {
        id: "transformations-similarity-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "A shape is reflected in the line {{x = 0}} and then reflected in the line {{x = 3}}. What SINGLE transformation maps the original shape directly onto the final image?",
        options: [
          "Translation by vector {{col(6, 0)}}",
          "Translation by vector {{col(3, 0)}}",
          "Reflection in the line {{x = 1.5}}",
          "Translation by vector {{col(-6, 0)}}",
        ],
        answerIndex: 0,
        hints: [
          "Test a sample point like {{(1, 2)}} through BOTH reflections in order.",
          "{{(1, 2)}} reflects in {{x = 0}} to {{(-1, 2)}}, which is {{4}} units left of {{x = 3}}, so it reflects to {{(7, 2)}}.",
        ],
        explanation:
          "Reflecting {{(x, y)}} in {{x = 0}} gives {{(-x, y)}}, and reflecting in {{x = 3}} gives {{(6 - (-x), y) = (x + 6, y)}} — a translation by vector {{col(6, 0)}} (twice the gap between the parallel mirrors!).",
      },
      {
        id: "transformations-similarity-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "rotation",
        question: "A triangle is reflected in the {{x}}-axis ({{y = 0}}) and then reflected in the {{y}}-axis ({{x = 0}}). What SINGLE transformation has the exact same effect?",
        options: [
          "Reflection in the line {{y = -x}}",
          "Rotation {{90°}} clockwise about {{(0, 0)}}",
          "Reflection in the line {{y = x}}",
          "Rotation {{180°}} about {{(0, 0)}}",
        ],
        answerIndex: 3,
        hints: [
          "Track a general point {{(x, y)}} (or test {{(2, 5)}}) through both reflections.",
          "Reflection in {{y = 0}} sends {{(2, 5) -> (2, -5)}}; reflection in {{x = 0}} then sends {{(2, -5) -> (-2, -5)}}.",
          "Which single transformation obeys {{(x, y) -> (-x, -y)}}?",
        ],
        explanation:
          "First {{(x, y) -> (x, -y)}}, then {{(x, -y) -> (-x, -y)}}. Two reflections cancel their flips (restoring orientation) and match **rotation {{180°}} about {{(0, 0)}}**.",
      },
      {
        id: "transformations-similarity-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reflection-translation",
        question: "Triangle {{T}} is translated by vector {{col(3, -2)}} and then translated by vector {{col(-5, 6)}} to give {{T'}}. Which single translation vector maps {{T'}} BACK onto {{T}}?",
        options: ["{{col(-2, 4)}}", "{{col(2, -4)}}", "{{col(8, -8)}}", "{{col(-2, -4)}}"],
        answerIndex: 1,
        hints: [
          "First combine the two forward translations by adding their components: {{col(3 + (-5), -2 + 6)}}.",
          "The combined forward vector is {{col(-2, 4)}}. Now reverse it to go from {{T'}} back to {{T}}!",
        ],
        explanation:
          "The net translation from {{T}} to {{T'}} is {{col(3 - 5, -2 + 6) = col(-2, 4)}}. To map {{T'}} back to {{T}}, negate both components to get {{col(2, -4)}}.",
      },
      {
        id: "transformations-similarity-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "In triangles {{ABC}} and {{DEF}}, {{∠B = ∠E = 90°}}, {{AB = DE = 6 cm}}, and {{BC = EF = 8 cm}} (the hypotenuses are NOT given). Which congruence condition directly proves {{△ABC ≡ △DEF}} from these given facts alone?",
        options: ["RHS", "ASA", "SAS", "SSS"],
        answerIndex: 2,
        hints: [
          "Check which two sides meet at the {{90°}} vertex {{B}}: sides {{AB}} and {{BC}}.",
          "Because the {{90°}} angle is trapped directly between the two equal sides and the hypotenuse is not given, check the included-angle rule.",
        ],
        explanation:
          "The {{90°}} angle at {{B}} (and {{E}}) is included directly between the two equal sides {{6 cm}} and {{8 cm}}, so congruence follows directly by **SAS**. Choosing **RHS** is a classic trap — RHS requires the *hypotenuse* (opposite the {{90°}} angle) to be given as equal.",
      },
      {
        id: "transformations-similarity-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Triangles {{PQR}} and {{LMN}} are similar with {{∠P = ∠N = 75°}}, {{∠Q = ∠L = 65°}}, and {{∠R = ∠M = 40°}}. Given {{PQ = 8 cm}}, {{QR = 12 cm}}, and {{NL = 10 cm}}, calculate the length of {{LM}}.",
        options: ["{{15 cm}}", "{{14 cm}}", "{{9.6 cm}}", "{{18 cm}}"],
        answerIndex: 0,
        hints: [
          "Match corresponding vertices by equal angles: {{P}} matches {{N}}, {{Q}} matches {{L}}, and {{R}} matches {{M}}.",
          "Side {{PQ = 8 cm}} corresponds to {{NL = 10 cm}}, giving scale factor {{k = 10 / 8 = 1.25}}. Multiply matching side {{QR = 12 cm}} by {{1.25}}.",
        ],
        explanation:
          "Matching equal angles pairs {{PQ}} with {{NL}} (both between {{75°}} and {{65°}}), giving scale factor {{k = 10 / 8 = 1.25}}. Side {{QR}} matches {{LM}}, so {{LM = 12 * 1.25 = 15 cm}}. Adding the difference {{2 cm}} wrongly gives {{14 cm}}, and dividing by {{1.25}} gives {{9.6 cm}}.",
      },
      {
        id: "transformations-similarity-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Straight segments {{PR}} and {{QS}} intersect at {{O}}, with {{PQ}} parallel to {{SR}}. Given {{PQ = 8 cm}}, {{SR = 12 cm}}, and {{PO = 6 cm}}, calculate the length of {{OR}}.",
        options: ["{{4 cm}}", "{{10 cm}}", "{{16 cm}}", "{{9 cm}}"],
        answerIndex: 3,
        hints: [
          "Alternate angles on parallel lines {{PQ}} and {{SR}} plus vertically opposite angles at {{O}} make {{△POQ}} similar to {{△ROS}}.",
          "Find the scale factor from {{△POQ}} to {{△ROS}}: {{k = SR / PQ = 12 / 8 = 1.5}}, then multiply {{PO = 6 cm}} by {{1.5}}.",
        ],
        explanation:
          "Since {{PQ}} is parallel to {{SR}}, {{△POQ}} and {{△ROS}} are similar with scale factor {{k = 12 / 8 = 1.5}}. Side {{PO}} corresponds to {{OR}} along the same straight diagonal, so {{OR = 6 * 1.5 = 9 cm}}. Dividing by {{1.5}} wrongly gives {{4 cm}}, while adding {{12 - 8 = 4}} gives {{10 cm}}.",
      },
      {
        id: "transformations-similarity-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reflection-translation",
        question: "A triangle is reflected in the horizontal line {{y = 4}} and then its image is reflected in the horizontal line {{y = -1}}. Which SINGLE transformation maps the original triangle directly onto the final image?",
        options: [
          "Translation by vector {{col(0, -5)}}",
          "Translation by vector {{col(0, 10)}}",
          "Translation by vector {{col(0, -10)}}",
          "Reflection in the line {{y = 1.5}}",
        ],
        answerIndex: 2,
        hints: [
          "Test a sample point such as {{(2, 3)}} through BOTH horizontal reflections in exact order.",
          "{{(2, 3)}} reflects in {{y = 4}} to {{(2, 5)}}; then {{(2, 5)}} is {{6}} units above {{y = -1}}, so it reflects to {{(2, -7)}}.",
          "Find the single vector from {{(2, 3)}} to {{(2, -7)}}.",
        ],
        explanation:
          "Reflecting {{(x, y)}} in {{y = 4}} gives {{(x, 8 - y)}}, and reflecting that in {{y = -1}} gives {{(x, -2 - (8 - y)) = (x, y - 10)}} — a **translation by vector {{col(0, -10)}}** (twice the {{5}}-unit downward step between the parallel mirrors). Shifting by {{col(0, -5)}} forgets to double the gap, and {{col(0, 10)}} reverses the order.",
      },
      {
        id: "transformations-similarity-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "rotation",
        question: "Under a rotation of {{90°}} anticlockwise about the centre {{C(-2, 3)}}, which point is **invariant** (does not move)?",
        options: ["{{(0, 0)}}", "{{(-2, 3)}}", "{{(-3, -2)}}", "{{(2, -3)}}"],
        answerIndex: 1,
        hints: [
          "Think of pinning a piece of tracing paper at one spot and spinning the entire sheet by {{90°}}.",
          "Which single point stays right underneath the pin?",
        ],
        explanation:
          "Under any rotation that is not a multiple of {{360°}}, the ONLY invariant point is the centre of rotation itself, {{(-2, 3)}}, because its vector from {{C}} is {{col(0, 0)}}. Choosing {{(0, 0)}} assumes rotations always pivot around the origin, and {{(-3, -2)}} mistakenly rotates {{(-2, 3)}} about {{(0, 0)}}.",
      },
    ],
  },
  {
    id: "transformations-similarity-m4",
    title: "MCQ Paper 4 — Coordinate Reflections, Vectors & Invariant Points",
    questions: [
      {
        id: "transformations-similarity-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        question: "Point {{K(-6, -2)}} is reflected in the vertical line {{x = -2}}. What are the coordinates of {{K'}}?",
        options: ["{{(6, -2)}}", "{{(-10, -2)}}", "{{(2, -2)}}", "{{(-6, 2)}}"],
        answerIndex: 2,
        hints: [
          "Across a vertical mirror line {{x = -2}}, the {{y}}-coordinate stays {{-2}}.",
          "{{-6}} is {{4}} units to the left of {{-2}}, so step {{4}} units to the right of {{-2}}.",
        ],
        explanation:
          "Point {{K(-6, -2)}} lies {{4}} units left of {{x = -2}}, so {{K'}} lies {{4}} units right at {{x' = -2 + 4 = 2}} with {{y' = -2}}, giving {{(2, -2)}}. Writing {{(6, -2)}} reflects in {{x = 0}} instead, and {{(-10, -2)}} steps further left instead of crossing the mirror.",
      },
      {
        id: "transformations-similarity-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        question: "Point {{M(3, -4)}} is reflected in the horizontal line {{y = -2}}. What are the coordinates of {{M'}}?",
        options: ["{{(3, 0)}}", "{{(3, 4)}}", "{{(-7, -4)}}", "{{(3, -6)}}"],
        answerIndex: 0,
        hints: [
          "Across a horizontal line {{y = -2}}, {{x = 3}} stays fixed.",
          "{{y = -4}} is {{2}} units below {{y = -2}}, so step {{2}} units above {{y = -2}}.",
        ],
        explanation:
          "Since {{-4}} is {{2}} units below {{y = -2}}, stepping {{2}} units above gives {{y' = -2 + 2 = 0}} with {{x' = 3}}, landing at {{(3, 0)}}. Choosing {{(3, 4)}} reflects in {{y = 0}}, while {{(-7, -4)}} reflects in the vertical line {{x = -2}}.",
      },
      {
        id: "transformations-similarity-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        question: "A drone at grid coordinate {{(-7, 4)}} follows the translation vector {{col(9, -6)}}. What is its new position?",
        options: ["{{(-16, 10)}}", "{{(2, 10)}}", "{{(-16, -2)}}", "{{(2, -2)}}"],
        answerIndex: 3,
        hints: [
          "Add {{+9}} to the {{x}}-coordinate and {{-6}} to the {{y}}-coordinate.",
          "Compute {{(-7 + 9, 4 - 6)}}.",
        ],
        explanation:
          "Adding the translation vector gives {{(-7 + 9, 4 + (-6)) = (2, -2)}}. Subtracting the vector wrongly gives {{(-16, 10)}}, and adding {{6}} instead of subtracting gives {{(2, 10)}}.",
      },
      {
        id: "transformations-similarity-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reflection-translation",
        question: "Which point remains **invariant** (does not move) when reflected in the diagonal mirror line {{y = x}}?",
        options: ["{{(-4, 4)}}", "{{(-4, -4)}}", "{{(0, 4)}}", "{{(4, -4)}}"],
        answerIndex: 1,
        hints: [
          "A point does not move under reflection only if it lies directly ON the mirror line.",
          "Check which point satisfies {{y = x}} (so swapping {{x}} and {{y}} leaves it unchanged).",
        ],
        explanation:
          "Every point on {{y = x}} has equal coordinates, so swapping {{(-4, -4)}} still gives {{(-4, -4)}}. Both {{(-4, 4)}} and {{(4, -4)}} lie on {{y = -x}} instead and swap places across {{y = x}}.",
      },
      {
        id: "transformations-similarity-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Point {{P(-5, 3)}} is reflected in the line {{y = -x}} to give {{P'}}. What are the coordinates of {{P'}}?",
        options: ["{{(-3, 5)}}", "{{(3, -5)}}", "{{(5, -3)}}", "{{(-5, -3)}}"],
        answerIndex: 0,
        hints: [
          "Apply the diagonal reflection rule for {{y = -x}}: swap the coordinates AND flip both signs.",
          "Using {{(x, y) -> (-y, -x)}} on {{x = -5}} and {{y = 3}}, find {{(-3, -(-5))}}.",
        ],
        explanation:
          "Under {{(x, y) -> (-y, -x)}}, {{-y = -3}} and {{-x = -(-5) = 5}}, giving {{(-3, 5)}}. Writing {{(3, -5)}} reflects in {{y = x}} (forgetting to negate), while {{(5, -3)}} rotates {{180°}} about {{(0, 0)}}.",
      },
      {
        id: "transformations-similarity-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "A reflection maps {{A(-4, 7)}} onto {{A'(6, 7)}} and {{B(-1, 2)}} onto {{B'(3, 2)}}. What is the equation of the mirror line?",
        options: ["{{y = 1}}", "{{x = 5}}", "{{x = 1}}", "{{x = 2}}"],
        answerIndex: 2,
        hints: [
          "Notice the {{y}}-coordinates stay fixed for both pairs, so the mirror line must be vertical ({{x = a}}).",
          "Find the midpoint of {{-4}} and {{6}} (and check it matches the midpoint of {{-1}} and {{3}}).",
        ],
        explanation:
          "Because only {{x}} changes, the mirror line is vertical at the midpoint {{x = (-4 + 6)/2 = 1}} (checked by {{(-1 + 3)/2 = 1}}). Choosing {{y = 1}} confuses vertical and horizontal lines, and {{x = 5}} uses half the distance {{10 / 2}} instead of the midpoint coordinate.",
      },
      {
        id: "transformations-similarity-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "A reflection maps {{P(2, -5)}} onto {{P'(-5, 2)}} and {{Q(0, 4)}} onto {{Q'(4, 0)}}. What is the equation of the mirror line?",
        options: ["{{y = -x}}", "{{y = x}}", "{{x = -1.5}}", "{{y = 2}}"],
        answerIndex: 1,
        hints: [
          "Look at what happened to the {{x}} and {{y}} numbers in both {{(2, -5) -> (-5, 2)}} and {{(0, 4) -> (4, 0)}}.",
          "The coordinates swapped places without changing either sign!",
        ],
        explanation:
          "Both vertex pairs obey {{(x, y) -> (y, x)}}, which is the exact rule for reflection in the diagonal line {{y = x}}. Reflection in {{y = -x}} would also flip both signs, mapping {{(0, 4)}} to {{(-4, 0)}} instead.",
      },
      {
        id: "transformations-similarity-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Shape {{S}} is translated by vector {{col(-3, 5)}} and then by vector {{col(8, -2)}}. Which SINGLE column vector has the exact same effect?",
        options: ["{{col(-11, 7)}}", "{{col(-5, -3)}}", "{{col(5, 7)}}", "{{col(5, 3)}}"],
        answerIndex: 3,
        hints: [
          "Combine two successive translations by adding their horizontal parts together and their vertical parts together.",
          "Compute {{col(-3 + 8, 5 + (-2))}}.",
        ],
        explanation:
          "Adding the two translation vectors gives {{col(-3 + 8, 5 - 2) = col(5, 3)}}. Subtracting the second vector wrongly gives {{col(-11, 7)}}, while {{col(-5, -3)}} gives the inverse vector mapping the image back to {{S}}.",
      },
      {
        id: "transformations-similarity-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Vertex {{G}} of a tile is translated by vector {{col(7, -4)}} to land at {{G'(-1, 3)}}. What were the starting coordinates of {{G}}?",
        options: ["{{(6, -1)}}", "{{(-8, -1)}}", "{{(-8, 7)}}", "{{(8, -7)}}"],
        answerIndex: 2,
        hints: [
          "To work backwards from {{G'(-1, 3)}} to {{G}}, undo the vector {{col(7, -4)}} by applying {{col(-7, 4)}}.",
          "Compute {{(-1 - 7, 3 + 4)}}.",
        ],
        explanation:
          "Reversing {{col(7, -4)}} gives {{col(-7, 4)}}, so {{G = (-1 - 7, 3 + 4) = (-8, 7)}} (check: {{(-8 + 7, 7 - 4) = (-1, 3)}}). Adding {{col(7, -4)}} again wrongly moves forward to {{(6, -1)}}.",
      },
      {
        id: "transformations-similarity-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Rectangle {{A}} has left edge on {{x = 1}} and right edge on {{x = 4}}. After a horizontal translation right, Rectangle {{B}} has left edge on {{x = 6}} and right edge on {{x = 9}}. What is the translation vector from {{A}} to {{B}}?",
        options: ["{{col(5, 0)}}", "{{col(2, 0)}}", "{{col(-5, 0)}}", "{{col(8, 0)}}"],
        answerIndex: 0,
        hints: [
          "Never measure the empty gap between the two shapes — track ONE edge to its exact matching image edge!",
          "The left edge moves from {{x = 1}} to {{x = 6}} with no vertical shift.",
        ],
        explanation:
          "Tracking the left edge from {{x = 1}} to {{x = 6}} gives {{dx = 6 - 1 = 5}} and {{dy = 0}}, so the vector is {{col(5, 0)}}. Choosing {{col(2, 0)}} falls into the classic trap of counting the {{2}}-unit gap between {{x = 4}} and {{x = 6}}.",
      },
      {
        id: "transformations-similarity-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "After a {{90°}} clockwise rotation about the origin {{(0, 0)}}, point {{P}} lands at {{P'(-3, 4)}}. What were the starting coordinates of {{P}}?",
        options: ["{{(4, 3)}}", "{{(3, -4)}}", "{{(-4, 3)}}", "{{(-4, -3)}}"],
        answerIndex: 3,
        hints: [
          "To work backwards from {{P'}} to {{P}}, undo a {{90°}} clockwise turn by turning {{90°}} anticlockwise about {{(0, 0)}}.",
          "Apply {{(x, y) -> (-y, x)}} to {{(-3, 4)}} — then verify your answer by rotating it {{90°}} clockwise back to {{(-3, 4)}}!",
        ],
        explanation:
          "Undoing {{90°}} clockwise requires a {{90°}} anticlockwise turn {{(x, y) -> (-y, x)}}, sending {{(-3, 4)}} back to {{(-4, -3)}} (check: {{(-4, -3)}} rotated {{90°}} clockwise gives {{(-3, 4)}}). Choosing {{(4, 3)}} mistakenly rotates {{90°}} clockwise a second time instead of reversing.",
      },
      {
        id: "transformations-similarity-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "Point {{(2, -6)}} is rotated {{270°}} clockwise about the origin {{(0, 0)}}. Where does it land?",
        options: ["{{(-6, -2)}}", "{{(6, 2)}}", "{{(-2, 6)}}", "{{(6, -2)}}"],
        answerIndex: 1,
        hints: [
          "A rotation of {{270°}} clockwise is identical to a rotation of {{90°}} anticlockwise.",
          "Apply the {{90°}} anticlockwise rule {{(x, y) -> (-y, x)}} to {{(2, -6)}}.",
        ],
        explanation:
          "Turning {{270°}} clockwise equals {{90°}} anticlockwise, obeying {{(x, y) -> (-y, x)}}: {{(-(-6), 2) = (6, 2)}}. Choosing {{(-6, -2)}} applies {{90°}} clockwise by mistake.",
      },
      {
        id: "transformations-similarity-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "Rotate point {{(1, -2)}} by {{90°}} anticlockwise about the centre {{C(-2, 1)}}. What are the coordinates of the image?",
        options: ["{{(3, 3)}}", "{{(1, 4)}}", "{{(-5, -2)}}", "{{(2, 1)}}"],
        answerIndex: 1,
        hints: [
          "Find the vector from centre {{C(-2, 1)}} to {{(1, -2)}}: {{col(1 - (-2), -2 - 1) = col(3, -3)}}.",
          "Rotate {{col(3, -3)}} by {{90°}} anticlockwise using {{col(dx, dy) -> col(-dy, dx)}} to get {{col(3, 3)}}, then add back onto {{C(-2, 1)}}.",
        ],
        explanation:
          "Vector from {{C(-2, 1)}} is {{col(3, -3)}}. Rotating {{90°}} ACW gives {{col(3, 3)}}, and adding to {{C(-2, 1)}} gives {{(-2 + 3, 1 + 3) = (1, 4)}}. Stopping at {{(3, 3)}} forgets to add back the centre, while {{(-5, -2)}} rotates {{90°}} clockwise.",
      },
      {
        id: "transformations-similarity-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "rotation",
        question: "A {{180°}} rotation maps {{A(5, -2)}} onto {{A'(-3, 6)}}. What are the coordinates of the centre of rotation?",
        options: ["{{(4, -4)}}", "{{(2, 4)}}", "{{(1, -2)}}", "{{(1, 2)}}"],
        answerIndex: 3,
        hints: [
          "For any {{180°}} half-turn, the centre of rotation is the exact midpoint of any point and its image.",
          "Compute {{((5 + (-3))/2, (-2 + 6)/2)}}.",
        ],
        explanation:
          "The midpoint of {{(5, -2)}} and {{(-3, 6)}} is {{((5 - 3)/2, (-2 + 6)/2) = (1, 2)}}. Writing {{(2, 4)}} adds the coordinates without dividing by {{2}}, and {{(4, -4)}} subtracts instead of adding.",
      },
      {
        id: "transformations-similarity-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Triangle {{A}} has vertices labelled clockwise as {{P(1, 1)}}, {{Q(1, 4)}}, {{R(3, 1)}}. After a single transformation, the image vertices {{P'}}, {{Q'}}, {{R'}} are in **anticlockwise** order and every side length is unchanged. Which transformation occurred?",
        options: [
          "A reflection across a mirror line",
          "A rotation of {{180°}} about a centre",
          "A translation by a column vector",
          "An enlargement with scale factor {{1}}",
        ],
        answerIndex: 0,
        hints: [
          "Unchanged side lengths mean the shape and its image are congruent.",
          "Ask which rigid transformation flips a shape over, turning clockwise labels anticlockwise.",
        ],
        explanation:
          "Only a **reflection** reverses orientation (turning clockwise vertex order anticlockwise) while keeping all side lengths unchanged. Rotations, translations, and positive enlargements all preserve orientation.",
      },
      {
        id: "transformations-similarity-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Point {{T(4, -3)}} is reflected in the line {{y = x}} to give {{T'}}, and then {{T'}} is reflected in the {{x}}-axis ({{y = 0}}) to give {{T''}}. What are the coordinates of {{T''}}?",
        options: ["{{(3, 4)}}", "{{(4, 3)}}", "{{(-3, -4)}}", "{{(3, -4)}}"],
        answerIndex: 2,
        hints: [
          "First reflect {{T(4, -3)}} in {{y = x}} by swapping its coordinates to find {{T'}}.",
          "{{T' = (-3, 4)}}. Next reflect {{(-3, 4)}} in the {{x}}-axis ({{y = 0}}) by flipping the sign of {{y}} only.",
        ],
        explanation:
          "Step 1 across {{y = x}} sends {{(4, -3) -> (-3, 4)}}. Step 2 across the {{x}}-axis keeps {{x = -3}} and flips {{y}} to {{-4}}, giving {{(-3, -4)}}. Getting {{(3, 4)}} comes from doing the reflections in the opposite order (or reflecting in the {{y}}-axis at Step 2).",
      },
      {
        id: "transformations-similarity-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reflection-translation",
        question: "Under a translation by a non-zero column vector {{col(dx, dy)}}, how many points on the coordinate plane are **invariant**?",
        options: [
          "Exactly one point, at the origin",
          "Every point along one straight line",
          "Exactly two points on the axes",
          "Zero points — every point moves",
        ],
        answerIndex: 3,
        hints: [
          "For a point {{(x, y)}} to stay fixed, we need {{x + dx = x}} and {{y + dy = y}}.",
          "Can that ever happen when at least one of {{dx}} or {{dy}} is non-zero?",
        ],
        explanation:
          "A non-zero translation slides EVERY point on the plane by the same non-zero displacement, so **zero points** stay in place. By contrast, a reflection leaves every point on its mirror line invariant, and a rotation leaves its centre invariant.",
      },
      {
        id: "transformations-similarity-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "rotation",
        question: "A {{90°}} anticlockwise rotation maps {{P(4, 1)}} onto {{P'(2, 5)}} and {{Q(4, 3)}} onto {{Q'(0, 5)}}. What are the coordinates of the centre of rotation?",
        options: ["{{(3, 3)}}", "{{(1, 2)}}", "{{(2, 1)}}", "{{(5, 4)}}"],
        answerIndex: 1,
        hints: [
          "Let the centre be {{C(a, b)}}. Vector {{CP = col(4 - a, 1 - b)}} rotates {{90°}} anticlockwise to {{col(b - 1, 4 - a)}}.",
          "Adding back to {{(a, b)}} gives {{a + b - 1 = 2}} and {{b + 4 - a = 5}}, so {{a + b = 3}} and {{b - a = 1}}.",
          "Solve those two equations and check your centre on {{Q(4, 3) -> Q'(0, 5)}}!",
        ],
        explanation:
          "Solving {{a + b = 3}} and {{b - a = 1}} gives {{b = 2}} and {{a = 1}}, so {{C(1, 2)}}. Check: {{CP = col(3, -1) -> col(1, 3)}} gives {{(2, 5)}}, and {{CQ = col(3, 1) -> col(-1, 3)}} gives {{(0, 5)}}. Choosing {{(3, 3)}} takes the midpoint of {{P}} and {{P'}} (only valid for {{180°}}), while {{(5, 4)}} solves for {{90°}} clockwise on {{P}} and fails on {{Q}}.",
      },
      {
        id: "transformations-similarity-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reflection-translation",
        question: "Point {{P(2m - 3, m + 9)}} is invariant under reflection in the line {{y = -x}}. What is the value of {{m}}?",
        options: ["{{-2}}", "{{12}}", "{{2}}", "{{-6}}"],
        answerIndex: 0,
        hints: [
          "A point is invariant under reflection in {{y = -x}} if and only if it lies ON the line {{y = -x}}.",
          "Substitute {{x = 2m - 3}} and {{y = m + 9}} into {{y = -x}} (equivalently {{x + y = 0}}).",
          "Solve {{(2m - 3) + (m + 9) = 0}}.",
        ],
        explanation:
          "Lying on {{y = -x}} means {{x + y = 0}}, so {{(2m - 3) + (m + 9) = 3m + 6 = 0}}, giving {{m = -2}} (check: {{P(-7, 7)}} lies on {{y = -x}}). Setting {{y = x}} instead wrongly yields {{m = 12}}, and dropping the minus sign in {{3m = -6}} wrongly gives {{2}}.",
      },
      {
        id: "transformations-similarity-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "rotation",
        question: "A triangle is reflected in the diagonal line {{y = x}} and then its image is reflected in the {{x}}-axis ({{y = 0}}). What SINGLE transformation maps the original triangle directly onto the final image?",
        options: [
          "Rotation {{90°}} anticlockwise about {{(0, 0)}}",
          "Rotation {{180°}} about {{(0, 0)}}",
          "Rotation {{90°}} clockwise about {{(0, 0)}}",
          "Reflection in the line {{y = -x}}",
        ],
        answerIndex: 2,
        hints: [
          "Track a general point {{(x, y)}} (or test {{(3, 1)}}) through both reflections in the exact order stated.",
          "First across {{y = x}}: {{(x, y) -> (y, x)}}. Next across {{y = 0}}: {{(y, x) -> (y, -x)}}.",
          "Match {{(x, y) -> (y, -x)}} to one of the origin rotation rules!",
        ],
        explanation:
          "First {{(x, y) -> (y, x)}}, then {{(y, x) -> (y, -x)}}, which is the exact coordinate rule for **rotation {{90°}} clockwise about {{(0, 0)}}**. Choosing {{90°}} anticlockwise comes from reversing the order of the two reflections (doing {{y = 0}} before {{y = x}}).",
      },
    ],
  },
  {
    id: "transformations-similarity-m5",
    title: "MCQ Paper 5 — Enlargements, Scale Factors & Ray Centres",
    questions: [
      {
        id: "transformations-similarity-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "enlargement",
        question: "Point {{(-8, 12)}} is enlarged by fractional scale factor {{1/4}} with centre of enlargement {{(0, 0)}}. What are the coordinates of its image?",
        options: ["{{(-32, 48)}}", "{{(-2, 3)}}", "{{(-4, 6)}}", "{{(2, -3)}}"],
        answerIndex: 1,
        hints: [
          "From the origin {{(0, 0)}}, multiply both coordinates by {{1/4}} (divide each by {{4}}).",
          "Calculate {{(-8 / 4, 12 / 4)}}.",
        ],
        explanation:
          "Multiplying both coordinates by {{1/4}} gives {{(-2, 3)}}. Multiplying by {{4}} wrongly gives {{(-32, 48)}}, and flipping signs to {{(2, -3)}} confuses a positive fractional scale factor with a negative enlargement.",
      },
      {
        id: "transformations-similarity-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "enlargement",
        question: "A digital photo of width {{10 cm}} is printed onto a poster of width {{45 cm}}. What is the scale factor of the enlargement?",
        options: ["{{35}}", "{{3.5}}", "{{2/9}}", "{{4.5}}"],
        answerIndex: 3,
        hints: [
          "Use {{k = (" + '"image length"' + ")/(" + '"object length"' + ")}}.",
          "Compute {{45 / 10}}.",
        ],
        explanation:
          "Scale factor {{k = 45 / 10 = 4.5}}. Subtracting {{45 - 10 = 35}} confuses multiplicative scaling with adding a length, and {{2/9}} divides object by image instead.",
      },
      {
        id: "transformations-similarity-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "enlargement",
        question: "A logo of height {{20 cm}} is reduced onto a sticker of height {{5 cm}}. What is the scale factor of this enlargement from logo to sticker?",
        options: ["{{1/4}}", "{{4}}", "{{1/5}}", "{{-4}}"],
        answerIndex: 0,
        hints: [
          "Because the image (sticker) is smaller than the object (logo), the scale factor lies between {{0}} and {{1}}.",
          "Divide image height by object height: {{5 / 20}} and simplify.",
        ],
        explanation:
          "Scale factor {{k = 5 / 20 = 1/4}}. Writing {{4}} divides object by image (the reverse enlargement), and {{-4}} confuses shrinking with a negative scale factor.",
      },
      {
        id: "transformations-similarity-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "enlargement",
        question: "When a polygon is enlarged by scale factor {{3}} from centre {{C(-2, 5)}}, which single point does NOT move?",
        options: ["{{(0, 0)}}", "{{(-6, 15)}}", "{{(-2, 5)}}", "{{(2, -5)}}"],
        answerIndex: 2,
        hints: [
          "Every point moves along a ray away from the centre {{C}} by multiplying its vector from {{C}} by {{3}}.",
          "Which point has vector {{col(0, 0)}} from centre {{C(-2, 5)}}?",
        ],
        explanation:
          "The centre of enlargement {{(-2, 5)}} has vector {{col(0, 0)}} from itself, and {{3 * col(0, 0) = col(0, 0)}}, so {{(-2, 5)}} is the unique invariant point. The origin {{(0, 0)}} moves unless the centre is at {{(0, 0)}}.",
      },
      {
        id: "transformations-similarity-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Point {{A(2, -3)}} is enlarged by scale factor {{4}} from centre {{C(-1, -1)}}. What are the coordinates of {{A'}}?",
        options: ["{{(8, -12)}}", "{{(12, -8)}}", "{{(14, -11)}}", "{{(11, -9)}}"],
        answerIndex: 3,
        hints: [
          "Find the vector from {{C(-1, -1)}} to {{A(2, -3)}}: {{col(2 - (-1), -3 - (-1)) = col(3, -2)}}.",
          "Multiply {{col(3, -2)}} by {{4}} to get {{col(12, -8)}}, then add back onto centre {{C(-1, -1)}}.",
        ],
        explanation:
          "Vector {{CA = col(3, -2)}}; scaling by {{4}} gives {{col(12, -8)}}; adding to centre {{C(-1, -1)}} gives {{(-1 + 12, -1 - 8) = (11, -9)}}. Adding {{col(12, -8)}} to {{A(2, -3)}} instead of {{C}} wrongly lands at {{(14, -11)}}, and {{(8, -12)}} enlarges from {{(0, 0)}}.",
      },
      {
        id: "transformations-similarity-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Point {{B(-6, 11)}} is enlarged by fractional scale factor {{1/4}} from centre {{C(2, -1)}}. Where does {{B'}} land?",
        options: ["{{(-2, 3)}}", "{{(0, 2)}}", "{{(-1.5, 2.75)}}", "{{(-8, 14)}}"],
        answerIndex: 1,
        hints: [
          "Compute vector {{CB = col(-6 - 2, 11 - (-1)) = col(-8, 12)}}.",
          "Divide both components of {{col(-8, 12)}} by {{4}} to get {{col(-2, 3)}}, then add onto centre {{C(2, -1)}}.",
        ],
        explanation:
          "Vector {{CB = col(-8, 12)}}; multiplying by {{1/4}} gives {{col(-2, 3)}}; adding to {{C(2, -1)}} gives {{(2 - 2, -1 + 3) = (0, 2)}}. Stopping at {{(-2, 3)}} forgets to start from centre {{C}}, and {{(-1.5, 2.75)}} divides {{B}} directly by {{4}}.",
      },
      {
        id: "transformations-similarity-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Vertex {{P(7, 8)}} is enlarged by scale factor {{3/4}} from centre {{C(-1, 0)}}. What are the coordinates of {{P'}}?",
        options: ["{{(5, 6)}}", "{{(6, 6)}}", "{{(1, 2)}}", "{{(5.25, 6)}}"],
        answerIndex: 0,
        hints: [
          "Find vector {{CP = col(7 - (-1), 8 - 0) = col(8, 8)}}.",
          "Multiply {{col(8, 8)}} by {{3/4}} to get {{col(6, 6)}}, then add onto centre {{C(-1, 0)}}.",
        ],
        explanation:
          "Vector {{CP = col(8, 8)}}; {{(3/4) * col(8, 8) = col(6, 6)}}; adding to {{C(-1, 0)}} gives {{(-1 + 6, 0 + 6) = (5, 6)}}. Writing {{(6, 6)}} forgets to add centre {{C}}, and {{(1, 2)}} uses {{1/4}} instead of {{3/4}}.",
      },
      {
        id: "transformations-similarity-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "An enlargement of scale factor {{2.5}} maps {{R(4, 3)}} onto {{R'}} from centre {{C(2, -1)}}. What are the coordinates of {{R'}}?",
        options: ["{{(10, 7.5)}}", "{{(5, 10)}}", "{{(7, 9)}}", "{{(9, 13)}}"],
        answerIndex: 2,
        hints: [
          "Find the vector from centre {{C(2, -1)}} to {{R(4, 3)}}: {{col(4 - 2, 3 - (-1)) = col(2, 4)}}.",
          "Multiply {{col(2, 4)}} by {{2.5}} to get {{col(5, 10)}}, then add back to {{C(2, -1)}}.",
        ],
        explanation:
          "Vector {{CR = col(2, 4)}}; scaling by {{2.5}} gives {{col(5, 10)}}; adding to {{C(2, -1)}} gives {{(2 + 5, -1 + 10) = (7, 9)}}. Writing {{(10, 7.5)}} ignores the centre and enlarges from {{(0, 0)}}, while {{(9, 13)}} adds {{col(5, 10)}} onto {{R}} instead of {{C}}.",
      },
      {
        id: "transformations-similarity-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "An enlargement with scale factor {{4}} maps {{D(2, 1)}} onto {{D'(8, 7)}}. What are the coordinates of the centre of enlargement?",
        options: ["{{(0, -1)}}", "{{(0.5, -0.5)}}", "{{(-4, -5)}}", "{{(5, 4)}}"],
        answerIndex: 0,
        hints: [
          "Since {{CD' = 4 * CD}}, the step from {{D}} to {{D'}} equals {{4 - 1 = 3}} copies of {{CD}}!",
          "{{DD' = col(6, 6)}}. Divide both numbers by {{3}}: {{CD = col(2, 2)}}. Subtract {{col(2, 2)}} from {{D(2, 1)}}.",
        ],
        explanation:
          "Because {{DD' = 3 * CD = col(6, 6)}}, we get {{CD = col(2, 2)}} and centre {{C = (2 - 2, 1 - 2) = (0, -1)}} (check: {{4 * col(2, 2) = col(8, 8)}} from {{(0, -1)}} lands on {{(8, 7)}}). Dividing {{col(6, 6)}} by {{4}} instead of {{3}} wrongly gives {{(0.5, -0.5)}}.",
      },
      {
        id: "transformations-similarity-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "An enlargement with scale factor {{1/3}} maps {{E(11, 5)}} onto {{E'(5, 3)}}. What are the coordinates of the centre of enlargement?",
        options: ["{{(-1, 1)}}", "{{(8, 4)}}", "{{(14, 6)}}", "{{(2, 2)}}"],
        answerIndex: 3,
        hints: [
          "With scale factor {{1/3}}, {{E'}} sits one-third of the way from {{C}} to {{E}}, so {{E}} to {{E'}} covers {{2}} equal parts and {{E'}} to {{C}} covers {{1}} part.",
          "Vector from {{E(11, 5)}} to {{E'(5, 3)}} is {{col(-6, -2)}}; halve it to {{col(-3, -1)}} and step from {{E'(5, 3)}} to {{C}}.",
        ],
        explanation:
          "The {{2}}-part step from {{E}} to {{E'}} is {{col(-6, -2)}}, so the final {{1}}-part step from {{E'}} to {{C}} is {{col(-3, -1)}}: {{C = (5 - 3, 3 - 1) = (2, 2)}}. Stepping the full {{col(-6, -2)}} again wrongly assumes {{k = 1/2}} and gives {{(-1, 1)}}.",
      },
      {
        id: "transformations-similarity-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Shape {{X}} is enlarged onto Shape {{Y}} by scale factor {{3/5}} from centre {{(2, -1)}}. Which enlargement maps Shape {{Y}} back onto Shape {{X}}?",
        options: [
          "Scale factor {{3/5}} from centre {{(-2, 1)}}",
          "Scale factor {{-3/5}} from centre {{(2, -1)}}",
          "Scale factor {{5/3}} from centre {{(2, -1)}}",
          "Scale factor {{5/3}} from centre {{(-2, 1)}}",
        ],
        answerIndex: 2,
        hints: [
          "Reversing an enlargement keeps the exact same centre of enlargement.",
          "To undo multiplying lengths by {{3/5}}, multiply by its reciprocal {{5/3}}.",
        ],
        explanation:
          "The inverse enlargement uses the same centre {{(2, -1)}} and the reciprocal scale factor {{5/3}} (since {{(3/5) * (5/3) = 1}}). Negating the centre coordinates or negating the scale factor does not map {{Y}} back onto {{X}}.",
      },
      {
        id: "transformations-similarity-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "A hexagon has perimeter {{28 cm}}. After an enlargement, its image has perimeter {{21 cm}}. What is the scale factor of the enlargement?",
        options: ["{{4/3}}", "{{3/4}}", "{{7}}", "{{9/16}}"],
        answerIndex: 1,
        hints: [
          "Perimeter scales by the exact same linear scale factor {{k}} as every side length.",
          "Compute {{k = (" + '"image perimeter"' + ")/(" + '"object perimeter"' + ") = 21 / 28}} and simplify.",
        ],
        explanation:
          "Since perimeter is a linear measurement, {{k = 21 / 28 = 3/4}}. Dividing object by image gives the reciprocal {{4/3}}, while {{9/16}} squares the linear scale factor (which is the area ratio).",
      },
      {
        id: "transformations-similarity-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Triangle {{J}} has vertices {{(2, 1)}}, {{(5, 1)}}, and {{(2, 3)}}. Triangle {{K}} has vertices {{(4, 2)}}, {{(10, 2)}}, and {{(4, 6)}}. Which statement fully describes the enlargement mapping {{J}} onto {{K}}?",
        options: [
          "Enlargement, scale factor {{1/2}}, centre {{(0, 0)}}",
          "Enlargement, scale factor {{2}}, centre {{(2, 1)}}",
          "Enlargement, scale factor {{3}}, centre {{(0, 0)}}",
          "Enlargement, scale factor {{2}}, centre {{(0, 0)}}",
        ],
        answerIndex: 3,
        hints: [
          "Compare the horizontal base of {{J}} ({{5 - 2 = 3}}) with the base of {{K}} ({{10 - 4 = 6}}) to find the scale factor.",
          "Notice every coordinate of {{K}} is exactly double the matching coordinate of {{J}} — what centre has that property?",
        ],
        explanation:
          "Every coordinate doubles — {{(2, 1) -> (4, 2)}}, {{(5, 1) -> (10, 2)}}, {{(2, 3) -> (4, 6)}} — so the transformation is an **enlargement, scale factor {{2}}, centre {{(0, 0)}}**. Choosing scale factor {{1/2}} reverses the mapping from {{K}} onto {{J}}.",
      },
      {
        id: "transformations-similarity-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "A right-angled triangle has legs {{5 cm}} and {{8 cm}}. It is enlarged by linear scale factor {{2.5}}. What is the **area** of the enlarged triangle?",
        options: ["{{125 cm^2}}", "{{50 cm^2}}", "{{250 cm^2}}", "{{100 cm^2}}"],
        answerIndex: 0,
        hints: [
          "Enlarge BOTH legs by {{2.5}} first: {{5 * 2.5 = 12.5 cm}} and {{8 * 2.5 = 20 cm}}.",
          "Apply the triangle area formula {{1/2 * base * height}} (or multiply original area {{20 cm^2}} by {{2.5^2 = 6.25}}).",
        ],
        explanation:
          "The enlarged legs are {{12.5 cm}} and {{20 cm}}, so the new area is {{(1/2) * 12.5 * 20 = 125 cm^2}} (equivalently {{20 * 2.5^2 = 125 cm^2}}). Multiplying the original area {{20}} by {{2.5}} wrongly gives {{50 cm^2}}, and forgetting the {{1/2}} gives {{250 cm^2}}.",
      },
      {
        id: "transformations-similarity-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "To locate an unknown centre of enlargement between object {{△ABC}} and image {{△A'B'C'}}, which geometric construction always works?",
        options: [
          "Find the midpoint of segment {{AA'}} and segment {{BB'}}",
          "Draw rays through {{A}} and {{A'}}, {{B}} and {{B'}}, and find their intersection",
          "Draw perpendicular bisectors of {{AA'}} and {{BB'}} to meet",
          "Connect {{A}} to {{B'}} and {{B}} to {{A'}} and find their crossing",
        ],
        answerIndex: 1,
        hints: [
          "Remember that every image vertex lies on the straight ray line starting at the centre of enlargement and passing through its original vertex.",
          "Where must all straight lines joining corresponding vertices meet?",
        ],
        explanation:
          "Straight **ray lines** drawn through corresponding vertex pairs ({{A}} with {{A'}}, {{B}} with {{B'}}, {{C}} with {{C'}}) all pass through and intersect at the **centre of enlargement**. Perpendicular bisectors find a rotation centre, and midpoints only locate a {{180°}} rotation centre.",
      },
      {
        id: "transformations-similarity-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "A shape is enlarged from centre {{(0, 0)}} by scale factor {{3}}, and then that image is enlarged from centre {{(0, 0)}} by scale factor {{1/2}}. What is the single scale factor of the combined enlargement from {{(0, 0)}}?",
        options: ["{{3.5}}", "{{2.5}}", "{{1.5}}", "{{6}}"],
        answerIndex: 2,
        hints: [
          "Test a side of length {{2 cm}}: first multiply by {{3}}, then multiply the result by {{1/2}}.",
          "Successive enlargements from the same centre multiply their scale factors: {{3 * (1/2)}}.",
        ],
        explanation:
          "Scaling every vector from {{(0, 0)}} by {{3}} and then by {{1/2}} multiplies every vector by {{3 * (1/2) = 1.5}}. Adding {{3 + 0.5 = 3.5}} or subtracting {{3 - 0.5 = 2.5}} confuses enlargement scaling with translation.",
      },
      {
        id: "transformations-similarity-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "enlargement",
        question: "An enlargement maps {{P(1, 3)}} to {{P'(5, 5)}} and {{Q(4, 3)}} to {{Q'(11, 5)}}. What are the coordinates of the centre of enlargement?",
        options: ["{{(-3, 1)}}", "{{(3, 4)}}", "{{(-1, 2)}}", "{{(-4, -2)}}"],
        answerIndex: 0,
        hints: [
          "First find the scale factor from horizontal segment {{PQ = 4 - 1 = 3}} and {{P'Q' = 11 - 5 = 6}}, giving {{k = 2}}.",
          "With {{k = 2}}, {{P}} is the midpoint of centre {{C}} and image {{P'}}.",
          "Since {{PP' = col(4, 2)}}, step backwards by {{col(-4, -2)}} from {{P(1, 3)}} to reach {{C}}.",
        ],
        explanation:
          "Since {{(P'Q')/(PQ) = 6 / 3 = 2}}, the scale factor is {{2}}, so {{CP = PP' = col(4, 2)}} and {{C = (1 - 4, 3 - 2) = (-3, 1)}} (check on {{Q}}: {{2 * col(7, 2) = col(14, 4)}} from {{(-3, 1)}} hits {{(11, 5)}}). Choosing {{(3, 4)}} mistakenly takes the midpoint of {{P}} and {{P'}}.",
      },
      {
        id: "transformations-similarity-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "enlargement",
        question: "An enlargement maps {{A(5, 8)}} to {{A'(3, 4)}} and {{B(9, 8)}} to {{B'(5, 4)}}. What are the scale factor and centre of enlargement?",
        options: [
          "Scale factor {{2}}, centre {{(1, 0)}}",
          "Scale factor {{1/2}}, centre {{(4, 6)}}",
          "Scale factor {{1/2}}, centre {{(0, 1)}}",
          "Scale factor {{1/2}}, centre {{(1, 0)}}",
        ],
        answerIndex: 3,
        hints: [
          "Compare horizontal segment {{AB = 9 - 5 = 4}} with image {{A'B' = 5 - 3 = 2}}: the shape shrank to half its size!",
          "With {{k = 1/2}}, image {{A'(3, 4)}} is the midpoint of centre {{C}} and object {{A(5, 8)}}.",
          "Step from {{A(5, 8)}} to {{A'(3, 4)}} by {{col(-2, -4)}}, then repeat {{col(-2, -4)}} from {{A'(3, 4)}} to find {{C}}.",
        ],
        explanation:
          "Scale factor {{k = 2 / 4 = 1/2}}. Since {{A'(3, 4)}} is halfway from {{C}} to {{A(5, 8)}}, repeating the step {{col(-2, -4)}} from {{(3, 4)}} gives centre {{(1, 0)}} (checked on {{B}}: midpoint of {{(1, 0)}} and {{(9, 8)}} is {{(5, 4)}}). Choosing {{k = 2}} divides object by image, and {{(4, 6)}} is the midpoint of {{A}} and {{A'}}.",
      },
      {
        id: "transformations-similarity-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "enlargement",
        question: "After an enlargement by scale factor {{k}}, a triangle's area increases from {{15 cm^2}} to {{240 cm^2}}. What is the linear scale factor {{k}}?",
        options: ["{{16}}", "{{8}}", "{{4}}", "{{2}}"],
        answerIndex: 2,
        hints: [
          "First calculate the area multiplier: {{240 / 15 = 16}}.",
          "Remember that area scales by {{k^2}}, NOT by {{k}}, so solve {{k^2 = 16}}.",
        ],
        explanation:
          "The area multiplied by {{240 / 15 = 16}}. Because both base and height scale by {{k}}, area scales by {{k^2}}, giving {{k = sqrt(16) = 4}}. Choosing {{16}} forgets to take the square root, and {{8}} mistakenly halves {{16}} instead of square-rooting.",
      },
      {
        id: "transformations-similarity-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "enlargement",
        question: "Point {{T(6, 5)}} is enlarged by scale factor {{k}} from centre {{C(2, -3)}} onto {{T'(5, 3)}}. What is the scale factor {{k}}?",
        options: ["{{4/3}}", "{{3/4}}", "{{5/6}}", "{{3/5}}"],
        answerIndex: 1,
        hints: [
          "Measure BOTH vectors starting from the centre {{C(2, -3)}}, not from the origin!",
          "Find {{CT = col(4, 8)}} and {{CT' = col(3, 6)}}, then divide the image vector by the object vector.",
        ],
        explanation:
          "From centre {{C(2, -3)}}, {{CT = col(4, 8)}} and {{CT' = col(3, 6)}}, so {{k = 3 / 4 = 6 / 8 = 3/4}}. Dividing the raw coordinates {{5/6}} or {{3/5}} ignores the centre of enlargement, while {{4/3}} divides object by image.",
      },
    ],
  },
  {
    id: "transformations-similarity-m6",
    title: "MCQ Paper 6 — Congruence Proofs, Similarity & Exam Synthesis",
    questions: [
      {
        id: "transformations-similarity-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "congruence-similarity",
        question: "Which statement best describes two **congruent** 2D shapes?",
        options: [
          "They have equal angles but different side lengths",
          "They have equal areas regardless of their angles",
          "One is an enlargement of the other with {{k = 2}}",
          "They have the exact same shape and the exact same size",
        ],
        answerIndex: 3,
        hints: [
          "Think about placing one congruent shape directly on top of the other after rotating, flipping, or sliding it.",
          "Must both the angles AND the side lengths match completely?",
        ],
        explanation:
          "Congruent shapes have the **exact same shape and the exact same size**, so one fits precisely onto the other via rigid transformations. Equal angles with scaled sides describe *similar* shapes, and equal area alone does not guarantee matching shape.",
      },
      {
        id: "transformations-similarity-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "congruence-similarity",
        question: "Two rectangles measure {{4 cm}} by {{6 cm}} and {{6 cm}} by {{9 cm}}. Are these rectangles mathematically similar, and why?",
        options: [
          "No, because their areas are not equal",
          "Yes, because corresponding sides share scale factor {{1.5}}",
          "No, because adding {{2 cm}} to {{6 cm}} gives {{8 cm}}",
          "Yes, because every pair of rectangles is always similar",
        ],
        answerIndex: 1,
        hints: [
          "Check the ratio of shorter sides ({{6 / 4}}) and the ratio of longer sides ({{9 / 6}}).",
          "Both rectangles already have all angles equal to {{90°}} — do the two side ratios match?",
        ],
        explanation:
          "All angles are {{90°}}, and both corresponding side pairs share the exact same scale factor {{6 / 4 = 1.5}} and {{9 / 6 = 1.5}}, so the rectangles are similar. Beware the trap that all rectangles are similar — they are only similar when their side ratios match!",
      },
      {
        id: "transformations-similarity-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "congruence-similarity",
        question: "In triangles {{ABC}} and {{PQR}}, {{∠A = ∠P = 55°}}, {{∠C = ∠R = 45°}}, and {{AC = PR = 9 cm}}. Which congruence condition proves {{△ABC ≡ △PQR}}?",
        options: ["SSS", "SAS", "ASA", "RHS"],
        answerIndex: 2,
        hints: [
          "Count how many equal angles and equal sides are given.",
          "Notice that side {{AC}} sits directly between {{∠A}} and {{∠C}}.",
        ],
        explanation:
          "Two pairs of equal angles ({{55°}} and {{45°}}) with the equal included side ({{AC = PR = 9 cm}}) between them directly satisfy **ASA**. Choosing **SAS** confuses two angles and one side with two sides and one angle.",
      },
      {
        id: "transformations-similarity-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "congruence-similarity",
        question: "Two similar squares have side lengths {{5 cm}} and {{12.5 cm}}. What is the linear scale factor from the smaller square to the larger square?",
        options: ["{{2.5}}", "{{7.5}}", "{{0.4}}", "{{6.25}}"],
        answerIndex: 0,
        hints: [
          "Divide the target (larger) side by the starting (smaller) side.",
          "Calculate {{12.5 / 5}}.",
        ],
        explanation:
          "Linear scale factor {{k = 12.5 / 5 = 2.5}}. Subtracting {{12.5 - 5 = 7.5}} is an additive trap, {{0.4}} goes from larger to smaller, and {{6.25}} is the area scale factor {{2.5^2}}.",
      },
      {
        id: "transformations-similarity-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "In a kite {{ABCD}}, {{AB = AD = 5 cm}} and {{CB = CD = 9 cm}}. Diagonal {{AC}} splits the kite into {{△ABC}} and {{△ADC}}. Which congruence condition directly proves {{△ABC ≡ △ADC}}?",
        options: ["SAS", "SSS", "ASA", "RHS"],
        answerIndex: 1,
        hints: [
          "You already have two equal pairs of sides: {{AB = AD}} and {{CB = CD}}.",
          "Look at diagonal {{AC}} — both triangles share that exact third side, and no angles are given!",
        ],
        explanation:
          "With {{AB = AD}}, {{CB = CD}}, and the common shared side {{AC = AC}}, all three pairs of sides are equal, directly proving congruence by **SSS**. Neither **SAS** nor **RHS** can be used directly without first proving angle facts.",
      },
      {
        id: "transformations-similarity-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Two triangles both have sides {{7 cm}} and {{10 cm}}, plus an angle of {{35°}} opposite the {{7 cm}} side. What can you conclude?",
        options: [
          "They are congruent by the SAS condition",
          "They are congruent by the RHS condition",
          "They must be similar by the AAA rule",
          "Congruence cannot be proved (non-included ASS)",
        ],
        answerIndex: 3,
        hints: [
          "Is the {{35°}} angle trapped directly BETWEEN the {{7 cm}} and {{10 cm}} sides?",
          "An angle opposite one of the two given sides is **ASS**, not SAS!",
        ],
        explanation:
          "Because {{35°}} is opposite the {{7 cm}} side rather than included between {{7 cm}} and {{10 cm}}, this is the invalid **ASS** case where two different triangles fit the exact same measurements, so congruence cannot be proved. Mistaking ASS for **SAS** is one of the most common exam errors.",
      },
      {
        id: "transformations-similarity-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "In isosceles triangle {{ABC}}, {{AB = AC}} and {{M}} is the midpoint of base {{BC}}. Line {{AM}} is perpendicular to {{BC}} ({{∠AMB = ∠AMC = 90°}}). Which condition proves {{△ABM ≡ △ACM}} using the right angle, hypotenuse {{AB = AC}}, and shared side {{AM}}?",
        options: ["ASA", "SAS", "RHS", "AAA"],
        answerIndex: 2,
        hints: [
          "Check which side sits directly opposite the {{90°}} angle at {{M}}: that is the hypotenuse {{AB}} (and {{AC}}).",
          "We have a Right angle, equal Hypotenuses, and one other equal Side ({{AM}}).",
        ],
        explanation:
          "Using {{∠AMB = ∠AMC = 90°}} (**R**), equal hypotenuses {{AB = AC}} (**H**), and common side {{AM}} (**S**) directly satisfies **RHS**. Note that **SAS** does not apply to those three measurements because the {{90°}} angle is not between {{AM}} and {{AB}}.",
      },
      {
        id: "transformations-similarity-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Two rectangles have dimensions {{6 cm}} by {{10 cm}} and {{9 cm}} by {{12 cm}}. Why are these two rectangles NOT similar?",
        options: [
          "Their corresponding side ratios {{9/6}} and {{12/10}} are unequal",
          "Their interior angles do not all equal {{90°}}",
          "Their perimeters are not whole multiples of {{6 cm}}",
          "Rectangles can never be similar unless they are squares",
        ],
        answerIndex: 0,
        hints: [
          "Compute the scale factor on the shorter sides ({{9 / 6}}) and compare it with the scale factor on the longer sides ({{12 / 10}}).",
          "Similar shapes MUST multiply EVERY side by the exact same scale factor.",
        ],
        explanation:
          "Although all angles are {{90°}}, the shorter sides scale by {{9 / 6 = 1.5}} while the longer sides scale by {{12 / 10 = 1.2}}. Because {{1.5 != 1.2}}, the shapes are NOT similar. Claiming rectangles can never be similar unless they are squares is false — e.g. {{4 * 6}} and {{6 * 9}} are similar.",
      },
      {
        id: "transformations-similarity-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "In triangle {{ABC}}, {{DE}} is parallel to {{BC}} with {{D}} on {{AB}} and {{E}} on {{AC}}. Given {{AD = 6 cm}}, {{DB = 3 cm}}, and {{AC = 15 cm}}, calculate the length of {{EC}} (the lower segment on {{AC}}).",
        options: ["{{10 cm}}", "{{7.5 cm}}", "{{12 cm}}", "{{5 cm}}"],
        answerIndex: 3,
        hints: [
          "Find full side {{AB = AD + DB = 6 + 3 = 9 cm}}, then use similar triangles {{ADE}} and {{ABC}} to find {{AE}}.",
          "{{AE = 15 * (6 / 9) = 10 cm}}. Now read carefully: the question asks for {{EC}}, not {{AE}}!",
        ],
        explanation:
          "Full side {{AB = 9 cm}}, so {{AE = 15 * (6 / 9) = 10 cm}}. Subtracting gives the lower segment {{EC = AC - AE = 15 - 10 = 5 cm}}. Stopping at {{10 cm}} gives {{AE}} instead of {{EC}}, while {{7.5 cm}} wrongly uses {{3 / 6 = 1/2}}.",
      },
      {
        id: "transformations-similarity-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Straight segments {{AD}} and {{BC}} cross at {{X}}, with {{AB}} parallel to {{CD}}. Given {{AX = 4 cm}}, {{XD = 10 cm}}, and {{CD = 15 cm}}, calculate the length of {{AB}}.",
        options: ["{{9 cm}}", "{{6 cm}}", "{{37.5 cm}}", "{{7.5 cm}}"],
        answerIndex: 1,
        hints: [
          "Parallel lines {{AB}} and {{CD}} give equal alternate angles, making {{△ABX}} similar to {{△DCX}}.",
          "Match corresponding sides along the straight line {{AD}}: scale factor from large to small is {{4 / 10 = 0.4}}. Multiply {{CD = 15 cm}} by {{0.4}}.",
        ],
        explanation:
          "Since {{△ABX}} and {{△DCX}} are similar, the scale factor from {{△DCX}} to {{△ABX}} is {{AX / DX = 4 / 10 = 0.4}}, giving {{AB = 15 * 0.4 = 6 cm}}. Subtracting {{10 - 4 = 6}} from {{15}} wrongly gives {{9 cm}}, and multiplying by {{2.5}} gives {{37.5 cm}}.",
      },
      {
        id: "transformations-similarity-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "A wheelchair ramp rises vertically {{0.6 m}} over a horizontal run of {{7.2 m}}. A shorter ramp built at the exact same slope angle has a horizontal run of {{4.8 m}}. Using similar right-angled triangles, find the vertical rise of the shorter ramp.",
        options: ["{{0.4 m}}", "{{0.9 m}}", "{{0.3 m}}", "{{0.2 m}}"],
        answerIndex: 0,
        hints: [
          "Both ramps share a {{90°}} angle and the same slope angle, so they form similar right-angled triangles.",
          "Find the scale factor from the longer ramp to the shorter ramp: {{4.8 / 7.2 = 2/3}}, and multiply {{0.6 m}} by {{2/3}}.",
        ],
        explanation:
          "The linear scale factor is {{4.8 / 7.2 = 2/3}}, so the vertical rise is {{0.6 * (2/3) = 0.4 m}} (matching the constant rise-to-run ratio {{1 : 12}}). Choosing {{0.9 m}} reverses the scale factor to {{3/2}}, and {{0.2 m}} uses the difference {{7.2 - 4.8 = 2.4 m}} instead of {{4.8 m}}.",
      },
      {
        id: "transformations-similarity-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Which statement about ALL regular pentagons is mathematically true?",
        options: [
          "All regular pentagons are always congruent",
          "Regular pentagons are only similar if their areas match",
          "All regular pentagons are always similar",
          "Two regular pentagons cannot be enlargements of each other",
        ],
        answerIndex: 2,
        hints: [
          "Every regular pentagon has all five interior angles equal to {{108°}} and all five sides equal to one another.",
          "Can any regular pentagon be enlarged to match any other regular pentagon?",
        ],
        explanation:
          "Because every regular pentagon has identical angles ({{108°}}) and all sides equal within each shape, any two regular pentagons have proportional sides and are **always similar**. They are only congruent if their side lengths are also equal.",
      },
      {
        id: "transformations-similarity-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Triangles {{ABC}} and {{DEF}} are congruent, written {{△ABC ≡ △DEF}}. Given {{AC = 10 cm}}, {{∠A = 62°}}, and {{∠C = 48°}}, what is the size of {{∠E}}?",
        options: ["{{70°}}", "{{62°}}", "{{48°}}", "{{110°}}"],
        answerIndex: 0,
        hints: [
          "Vertex order in {{△ABC ≡ △DEF}} tells you {{A}} matches {{D}}, {{B}} matches {{E}}, and {{C}} matches {{F}}.",
          "Find {{∠B}} in triangle {{ABC}} using {{180° - 62° - 48°}}.",
        ],
        explanation:
          "In {{△ABC}}, {{∠B = 180° - 62° - 48° = 70°}}. Since vertex {{E}} corresponds to vertex {{B}}, {{∠E = 70°}}. Answering {{62°}} or {{48°}} ignores the vertex correspondence order, while {{110°}} adds {{62° + 48°}} without subtracting from {{180°}}.",
      },
      {
        id: "transformations-similarity-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "enlargement",
        question: "Which single transformation ALWAYS produces a shape that is **similar** to the original, yet **NOT congruent** to it?",
        options: [
          "A reflection across any diagonal mirror line",
          "A rotation of {{180°}} about any non-origin centre",
          "An enlargement with scale factor {{1/3}}",
          "A translation by the column vector {{col(-5, 4)}}",
        ],
        answerIndex: 2,
        hints: [
          "Reflections, translations, and rotations are rigid transformations — they keep size identical (congruent).",
          "Which transformation preserves all angles while changing every side length?",
        ],
        explanation:
          "An **enlargement with scale factor {{1/3}}** keeps every angle equal (so the image is similar) while scaling every side to one-third of its length (so it is NOT congruent). Reflections, rotations, and translations all produce congruent images.",
      },
      {
        id: "transformations-similarity-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "congruence-similarity",
        question: "Two similar quadrilaterals have corresponding diagonals of {{8 cm}} and {{20 cm}}. If the smaller quadrilateral has perimeter {{26 cm}}, what is the perimeter of the larger quadrilateral?",
        options: ["{{38 cm}}", "{{52 cm}}", "{{162.5 cm}}", "{{65 cm}}"],
        answerIndex: 3,
        hints: [
          "All linear lengths on similar shapes — sides, diagonals, and perimeters — scale by the same linear scale factor {{k}}.",
          "Compute {{k = 20 / 8 = 2.5}} and multiply {{26 cm}} by {{2.5}}.",
        ],
        explanation:
          "The linear scale factor is {{k = 20 / 8 = 2.5}}, so the larger perimeter is {{26 * 2.5 = 65 cm}}. Adding {{20 - 8 = 12}} wrongly gives {{38 cm}}, and multiplying by {{2.5^2 = 6.25}} (giving {{162.5 cm}}) applies to area rather than perimeter.",
      },
      {
        id: "transformations-similarity-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "congruence-similarity",
        question: "In triangle {{PQR}}, segment {{MN}} is parallel to {{QR}} with {{M}} on {{PQ}} and {{N}} on {{PR}}. Given {{PM = 9 cm}}, {{MQ = x cm}}, {{MN = 6 cm}}, and {{QR = 10 cm}}, find the value of {{x}}.",
        options: ["{{15}}", "{{6}}", "{{13}}", "{{5.4}}"],
        answerIndex: 1,
        hints: [
          "Triangles {{PMN}} and {{PQR}} are similar with scale factor {{k = QR / MN = 10 / 6 = 5/3}}.",
          "Multiply {{PM = 9 cm}} by {{5/3}} to find the FULL side {{PQ = 15 cm}}.",
          "Remember {{PQ = PM + MQ}}, so subtract {{9}} from {{15}} to find {{x}}!",
        ],
        explanation:
          "Scale factor from {{△PMN}} to {{△PQR}} is {{10 / 6 = 5/3}}, so full side {{PQ = 9 * (5/3) = 15 cm}}. Therefore {{x = MQ = 15 - 9 = 6}}. Answering {{15}} forgets to subtract {{PM = 9}}, and {{13}} adds {{10 - 6 = 4}} to {{9}}.",
      },
      {
        id: "transformations-similarity-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "congruence-similarity",
        question: "Straight segments {{PR}} and {{QS}} cross at {{T}}, with {{PQ}} parallel to {{RS}}. Given {{PQ = 8 cm}}, {{RS = 12 cm}}, and the full segment {{QS = 30 cm}}, calculate the length of {{TS}}.",
        options: ["{{12 cm}}", "{{15 cm}}", "{{18 cm}}", "{{20 cm}}"],
        answerIndex: 2,
        hints: [
          "Similar triangles {{PQT}} and {{RST}} share the side ratio {{QT : TS = PQ : RS = 8 : 12 = 2 : 3}}.",
          "Split the full segment {{QS = 30 cm}} in the ratio {{2 : 3}} ({{5}} parts in total).",
          "{{TS}} is the larger portion ({{3}} parts out of {{5}}).",
        ],
        explanation:
          "Because {{△PQT}} and {{△RST}} are similar, {{QT : TS = 8 : 12 = 2 : 3}} ({{5}} parts total). Each part is {{30 / 5 = 6 cm}}, so {{TS = 3 * 6 = 18 cm}} (and {{QT = 12 cm}}). Choosing {{12 cm}} finds {{QT}} instead of {{TS}}, while {{20 cm}} wrongly computes {{(2/3) * 30}}.",
      },
      {
        id: "transformations-similarity-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "congruence-similarity",
        question: "Two similar pentagons have areas {{12 cm^2}} and {{300 cm^2}}. If a side on the smaller pentagon is {{4 cm}}, what is the corresponding side on the larger pentagon?",
        options: ["{{20 cm}}", "{{100 cm}}", "{{50 cm}}", "{{16 cm}}"],
        answerIndex: 0,
        hints: [
          "Find the area scale factor first: {{300 / 12 = 25}}.",
          "Take the square root of the area scale factor to find the linear scale factor {{k = sqrt(25) = 5}}.",
          "Multiply the {{4 cm}} side by {{k = 5}}.",
        ],
        explanation:
          "Area scale factor is {{300 / 12 = 25}}, so the linear scale factor is {{k = sqrt(25) = 5}}. Multiplying {{4 cm}} by {{5}} gives {{20 cm}}. Multiplying {{4 cm}} directly by {{25}} wrongly produces {{100 cm}}.",
      },
      {
        id: "transformations-similarity-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "rotation",
        question: "A shape is rotated {{90°}} anticlockwise about {{(0, 0)}}, and then its image is reflected in the {{y}}-axis ({{x = 0}}). What SINGLE transformation has the exact same effect?",
        options: [
          "Reflection in the line {{y = -x}}",
          "Reflection in the line {{y = x}}",
          "Rotation {{90°}} clockwise about {{(0, 0)}}",
          "Reflection in the {{x}}-axis ({{y = 0}})",
        ],
        answerIndex: 1,
        hints: [
          "Track a general point {{(x, y)}} (or test {{(3, 1)}}) through both transformations in exact order.",
          "First, {{90°}} anticlockwise about {{(0, 0)}} maps {{(x, y) -> (-y, x)}}.",
          "Next, reflecting {{(-y, x)}} in the {{y}}-axis flips the sign of its first coordinate: {{(-y, x) -> (y, x)}}!",
        ],
        explanation:
          "Step 1 maps {{(x, y) -> (-y, x)}}; Step 2 negates the first coordinate to give {{(y, x)}}, which is **reflection in the line {{y = x}}**. Notice orientation flips once (rotation preserves it, reflection reverses it), ruling out any rotation.",
      },
      {
        id: "transformations-similarity-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reflection-translation",
        question: "Triangle {{A}} has vertices {{(1, 1)}}, {{(3, 1)}}, and {{(3, 2)}}. Triangle {{B}} has vertices {{(-1, -1)}}, {{(-1, -3)}}, and {{(-2, -3)}}. Describe fully the SINGLE transformation that maps {{A}} onto {{B}}.",
        options: [
          "Rotation {{180°}} about the origin {{(0, 0)}}",
          "Rotation {{90°}} clockwise about {{(0, 0)}}",
          "Reflection in the line {{y = x}}",
          "Reflection in the line {{y = -x}}",
        ],
        answerIndex: 3,
        hints: [
          "Compare each vertex of {{A}} with its matching vertex on {{B}}: {{(1, 1) -> (-1, -1)}}, {{(3, 1) -> (-1, -3)}}, {{(3, 2) -> (-2, -3)}}.",
          "Notice that {{x}} and {{y}} swapped positions AND both signs flipped: {{(x, y) -> (-y, -x)}}.",
          "Check orientation too: {{A}} goes anticlockwise while {{B}} goes clockwise, confirming a reflection!",
        ],
        explanation:
          "Every vertex follows {{(x, y) -> (-y, -x)}}, which is a **reflection in the line {{y = -x}}** (and orientation reverses from anticlockwise to clockwise). A {{180°}} rotation about {{(0, 0)}} would send {{(3, 1)}} to {{(-3, -1)}}, not {{(-1, -3)}}.",
      },
    ],
  },
];
