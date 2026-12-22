import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1 — Foundations & Core Fluency
  // =========================================================================
  {
    id: "surface-area-volume-m1",
    title: "MCQ Paper 1 — Sectors, Prisms, Cones & Bounds Basics",
    questions: [
      {
        id: "surface-area-volume-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "circle-sectors",
        question:
          "A sector of a circle has radius {{10 cm}} and central angle {{90°}}. What is its exact **arc length**?",
        options: ["{{2.5pi cm}}", "{{5pi cm}}", "{{10pi cm}}", "{{25pi cm}}"],
        answerIndex: 1,
        hints: [
          "What fraction of a full {{360°}} circle is {{90°}}?",
          "Multiply that fraction by the full circumference {{2pi r}}.",
        ],
        explanation:
          "Since {{90/360 = 1/4}}, the arc length is {{(1/4) * 2 * pi * 10 = 5pi cm}}. The distractor {{25pi cm}} comes from using the area formula {{pi r^2}} instead of circumference {{2pi r}}.",
      },
      {
        id: "surface-area-volume-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "circle-sectors",
        question:
          "A sector has radius {{6 cm}} and central angle {{60°}}. What is its exact **area**?",
        options: ["{{2pi cm^2}}", "{{3pi cm^2}}", "{{12pi cm^2}}", "{{6pi cm^2}}"],
        answerIndex: 3,
        hints: [
          "Simplify {{60/360}} first.",
          "Multiply that fraction by the full circle area {{pi * 6^2}}.",
        ],
        explanation:
          "{{60/360 = 1/6}}, so the sector area is {{(1/6) * pi * 6^2 = (1/6) * 36pi = 6pi cm^2}}. Using {{2pi r}} instead of {{pi r^2}} wrongly gives {{2pi cm^2}}.",
      },
      {
        id: "surface-area-volume-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "circle-sectors",
        question:
          "A quarter-circle sector has radius {{8 cm}}. What is its exact **total perimeter**?",
        options: [
          "{{4pi + 16 cm}}",
          "{{4pi + 8 cm}}",
          "{{16pi + 16 cm}}",
          "{{4pi cm}}",
        ],
        answerIndex: 0,
        hints: [
          "Find the curved arc length first: {{(90/360) * 2pi r}}.",
          "Remember that the total perimeter also includes the **two** straight radii.",
        ],
        explanation:
          "The curved arc is {{(1/4) * 2 * pi * 8 = 4pi cm}}. Adding both straight radii ({{8 + 8 = 16 cm}}) gives {{4pi + 16 cm}}. Stopping at {{4pi cm}} forgets both straight edges, and {{4pi + 8 cm}} only adds one radius.",
      },
      {
        id: "surface-area-volume-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "prisms-cylinders",
        question:
          "A closed cuboid measures {{8 cm}} by {{5 cm}} by {{4 cm}}. What is its **total surface area**?",
        options: ["{{92 cm^2}}", "{{160 cm^2}}", "{{184 cm^2}}", "{{200 cm^2}}"],
        answerIndex: 2,
        hints: [
          "A cuboid has 3 pairs of opposite rectangular faces.",
          "Calculate {{2(lw + lh + wh)}} carefully.",
        ],
        explanation:
          "The three distinct face areas are {{8 * 5 = 40}}, {{8 * 4 = 32}}, and {{5 * 4 = 20}}. Doubling their sum gives {{2(40 + 32 + 20) = 2 * 92 = 184 cm^2}}. Notice {{160}} is the volume and {{92}} forgets to double the three faces.",
      },
      {
        id: "surface-area-volume-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A triangular prism has a triangular cross-section of base {{6 cm}} and perpendicular height {{5 cm}}. Its length is {{11 cm}}. What is its **volume**?",
        options: ["{{132 cm^3}}", "{{165 cm^3}}", "{{220 cm^3}}", "{{330 cm^3}}"],
        answerIndex: 1,
        hints: [
          "First find the area of the triangular cross-section using {{(1/2)bh}}.",
          "Multiply the cross-sectional area by the length of the prism.",
        ],
        explanation:
          "Cross-sectional area = {{(1/2) * 6 * 5 = 15 cm^2}}, so Volume = {{15 * 11 = 165 cm^3}}. The tempting distractor {{330 cm^3}} forgets the {{1/2}} in the triangle area formula.",
      },
      {
        id: "surface-area-volume-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A cylinder has base radius {{3 cm}} and height {{10 cm}}. What is its exact **volume**?",
        options: ["{{90pi cm^3}}", "{{60pi cm^3}}", "{{30pi cm^3}}", "{{180pi cm^3}}"],
        answerIndex: 0,
        hints: [
          "Volume of a cylinder is cross-sectional area × height = {{pi r^2 h}}.",
          "Square the radius {{3}} before multiplying by {{10}}.",
        ],
        explanation:
          "{{V = pi * 3^2 * 10 = 90pi cm^3}}. Calculating {{2pi r h}} wrongly gives the curved surface area {{60pi}}, while forgetting to square {{r}} gives {{30pi}}.",
      },
      {
        id: "surface-area-volume-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cone has base radius {{3 cm}} and perpendicular height {{7 cm}}. What is its exact **volume**?",
        options: ["{{63pi cm^3}}", "{{42pi cm^3}}", "{{7pi cm^3}}", "{{21pi cm^3}}"],
        answerIndex: 3,
        hints: [
          "Recall that a cone has **one-third** the volume of the matching cylinder.",
          "Evaluate {{(1/3) * pi * 3^2 * 7}}.",
        ],
        explanation:
          "{{V = (1/3) * pi * 3^2 * 7 = (1/3) * 63pi = 21pi cm^3}}. Forgetting the {{1/3}} factor produces the cylinder volume {{63pi cm^3}}.",
      },
      {
        id: "surface-area-volume-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cone has base radius {{5 cm}} and perpendicular height {{12 cm}}. What is its exact **curved surface area**?",
        options: ["{{60pi cm^2}}", "{{90pi cm^2}}", "{{65pi cm^2}}", "{{100pi cm^2}}"],
        answerIndex: 2,
        hints: [
          "Curved surface area of a cone is {{pi r l}}, where {{l}} is the **slant** height.",
          "Find {{l}} using Pythagoras: {{l = sqrt(5^2 + 12^2)}}.",
        ],
        explanation:
          "Slant height {{l = sqrt(25 + 144) = sqrt(169) = 13 cm}}. Then {{\"CSA\" = pi * 5 * 13 = 65pi cm^2}}. Plugging perpendicular height {{12}} instead of slant height {{13}} wrongly yields {{60pi cm^2}}.",
      },
      {
        id: "surface-area-volume-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cuboid has volume {{420 cm^3}}, length {{10 cm}}, and width {{7 cm}}. What is its **height**?",
        options: ["{{5 cm}}", "{{6 cm}}", "{{7 cm}}", "{{8 cm}}"],
        answerIndex: 1,
        hints: [
          "Set up {{10 * 7 * h = 420}}.",
          "Divide the volume by the base area {{10 * 7}}.",
        ],
        explanation:
          "Base area = {{10 * 7 = 70 cm^2}}, so {{h = 420 / 70 = 6 cm}}. Always check by multiplying back: {{10 * 7 * 6 = 420}}.",
      },
      {
        id: "surface-area-volume-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question: "Convert {{2.5 m^2}} into {{cm^2}}.",
        options: ["{{25,000 cm^2}}", "{{250 cm^2}}", "{{2,500 cm^2}}", "{{250,000 cm^2}}"],
        answerIndex: 0,
        hints: [
          "Since {{1 m = 100 cm}}, how many {{cm^2}} are in {{1 m^2}}?",
          "Square the linear factor: {{100^2 = 10,000}}.",
        ],
        explanation:
          "{{1 m^2 = 100^2 = 10,000 cm^2}}, so {{2.5 * 10,000 = 25,000 cm^2}}. Multiplying by {{100}} instead of {{10,000}} causes the classic {{250 cm^2}} error.",
      },
      {
        id: "surface-area-volume-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question: "Convert {{4.2 \"litres\"}} into {{cm^3}}.",
        options: ["{{42 cm^3}}", "{{420 cm^3}}", "{{42,000 cm^3}}", "{{4,200 cm^3}}"],
        answerIndex: 3,
        hints: [
          "Remember that {{1 ml = 1 cm^3}}.",
          "How many millilitres are in {{1 \"litre\"}}?",
        ],
        explanation:
          "Because {{1 \"litre\" = 1,000 ml = 1,000 cm^3}}, multiply by {{1,000}}: {{4.2 * 1,000 = 4,200 cm^3}}. Multiplying by {{100}} gives {{420 cm^3}}.",
      },
      {
        id: "surface-area-volume-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question: "Convert {{6,500 mm^2}} into {{cm^2}}.",
        options: ["{{6.5 cm^2}}", "{{650 cm^2}}", "{{65 cm^2}}", "{{0.65 cm^2}}"],
        answerIndex: 2,
        hints: [
          "{{1 cm = 10 mm}}, so what is {{1 cm^2}} in {{mm^2}}?",
          "Convert from a smaller unit to a bigger unit by dividing by {{10^2 = 100}}.",
        ],
        explanation:
          "{{1 cm^2 = 10^2 = 100 mm^2}}, so {{6,500 ÷ 100 = 65 cm^2}}. Dividing by {{10}} wrongly gives {{650}}, while dividing by {{1,000}} (the volume factor!) wrongly gives {{6.5}}.",
      },
      {
        id: "surface-area-volume-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A length {{x}} is measured as {{24 cm}} to the nearest centimetre. Which error interval is correct?",
        options: [
          "{{23.5 <= x < 24.5}}",
          "{{23.5 <= x <= 24.5}}",
          "{{23.5 <= x <= 24.49}}",
          "{{23.5 < x <= 24.5}}",
        ],
        answerIndex: 0,
        hints: [
          "Halve the rounding unit {{1 cm}} to get {{+- 0.5 cm}}.",
          "Does {{24.5}} round to {{24}} or to {{25}}?",
        ],
        explanation:
          "Values from {{23.5}} up to (but not including) {{24.5}} round to {{24}}, giving {{23.5 <= x < 24.5}}. Writing {{<= 24.5}} wrongly includes {{24.5}} (which rounds up to {{25}}), and {{<= 24.49}} excludes valid values like {{24.495}}.",
      },
      {
        id: "surface-area-volume-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A mass {{m}} is recorded as {{6.8 kg}} correct to 1 decimal place. What is the error interval for {{m}}?",
        options: [
          "{{6.7 <= m < 6.9}}",
          "{{6.75 <= m < 6.85}}",
          "{{6.795 <= m < 6.805}}",
          "{{6.75 < m <= 6.85}}",
        ],
        answerIndex: 1,
        hints: [
          "1 decimal place means the rounding unit is {{0.1 kg}}.",
          "Subtract and add half of {{0.1}} (which is {{0.05}}).",
        ],
        explanation:
          "Half of {{0.1}} is {{0.05}}, so LB = {{6.8 - 0.05 = 6.75}} and UB = {{6.8 + 0.05 = 6.85}}, giving {{6.75 <= m < 6.85}}. Adding/subtracting the full unit {{0.1}} wrongly gives {{6.7}} to {{6.9}}.",
      },
      {
        id: "surface-area-volume-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "A **solid** cone has base radius {{6 cm}} and perpendicular height {{8 cm}}. What is its exact **total surface area**?",
        options: ["{{60pi cm^2}}", "{{84pi cm^2}}", "{{96pi cm^2}}", "{{120pi cm^2}}"],
        answerIndex: 2,
        hints: [
          "Find the slant height {{l}} first using Pythagoras: {{l = sqrt(6^2 + 8^2)}}.",
          "Total surface area of a solid cone = circular base {{pi r^2}} + curved surface {{pi r l}}.",
        ],
        explanation:
          "Slant height {{l = sqrt(36 + 64) = 10 cm}}. Base area = {{pi * 6^2 = 36pi}} and curved surface area = {{pi * 6 * 10 = 60pi}}, so total SA = {{36pi + 60pi = 96pi cm^2}}. Stopping at {{60pi}} forgets the circular base.",
      },
      {
        id: "surface-area-volume-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "circle-sectors",
        question:
          "A pendulum arm of length {{12 cm}} swings through an angle of {{30°}}. What exact distance does its tip trace along the curved arc?",
        options: ["{{pi cm}}", "{{4pi cm}}", "{{12pi cm}}", "{{2pi cm}}"],
        answerIndex: 3,
        hints: [
          "The pendulum tip traces the arc of a circle with radius {{12 cm}} and central angle {{30°}}.",
          "Simplify {{30/360 = 1/12}}, then multiply by the full circumference {{2 * pi * 12}}.",
        ],
        explanation:
          "Since {{30/360 = 1/12}}, the arc length is {{(1/12) * 2 * pi * 12 = 2pi cm}}. Using the area formula {{(1/12) * pi * 12^2}} wrongly gives {{12pi cm}}, and omitting the factor of {{2}} in {{2pi r}} gives {{pi cm}}.",
      },
      {
        id: "surface-area-volume-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "prisms-cylinders",
        question:
          "A solid cube has edge length {{7 cm}}. What is its **total surface area**?",
        options: ["{{294 cm^2}}", "{{343 cm^2}}", "{{196 cm^2}}", "{{49 cm^2}}"],
        answerIndex: 0,
        hints: [
          "Find the area of one square face: {{7 * 7}}.",
          "A closed cube has {{6}} identical square faces.",
        ],
        explanation:
          "One square face has area {{7^2 = 49 cm^2}}, so total surface area = {{6 * 49 = 294 cm^2}}. Calculating {{7^3 = 343}} gives the volume instead of surface area, and {{196}} counts only {{4}} faces.",
      },
      {
        id: "surface-area-volume-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cylinder has volume {{128pi cm^3}} and base radius {{4 cm}}. What is its **height**?",
        options: ["{{4 cm}}", "{{32 cm}}", "{{8 cm}}", "{{16 cm}}"],
        answerIndex: 2,
        hints: [
          "Substitute into {{pi r^2 h = 128pi}} and cancel {{pi}} from both sides.",
          "Evaluate {{4^2 = 16}}, then divide {{128}} by {{16}}.",
        ],
        explanation:
          "Since {{pi * 4^2 * h = 128pi}}, we have {{16h = 128}}, giving {{h = 8 cm}}. Forgetting to square the radius and dividing {{128 / 4}} wrongly produces {{32 cm}}.",
      },
      {
        id: "surface-area-volume-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question:
          "A cut gemstone has volume {{3.6 cm^3}}. What is its volume in {{mm^3}}?",
        options: ["{{360 mm^3}}", "{{3,600 mm^3}}", "{{36 mm^3}}", "{{36,000 mm^3}}"],
        answerIndex: 1,
        hints: [
          "Since {{1 cm = 10 mm}}, cube the scale factor for volume: {{10^3}}.",
          "Multiply {{3.6}} by {{1,000}}.",
        ],
        explanation:
          "{{1 cm^3 = 10^3 = 1,000 mm^3}}, so {{3.6 * 1,000 = 3,600 mm^3}}. Multiplying by {{10}} (length factor) gives {{36}}, and multiplying by {{100}} (area factor) wrongly gives {{360}}.",
      },
      {
        id: "surface-area-volume-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A stopwatch displays a runner's time {{t}} as {{14.2 s}}, **truncated** to 1 decimal place. What is the error interval for {{t}}?",
        options: [
          "{{14.15 <= t < 14.25}}",
          "{{14.2 <= t <= 14.29}}",
          "{{14.1 <= t < 14.2}}",
          "{{14.2 <= t < 14.3}}",
        ],
        answerIndex: 3,
        hints: [
          "Truncation chops off digits after the first decimal place without rounding up.",
          "What is the smallest time that starts with {{14.2...}}, and what value does it approach from below?",
        ],
        explanation:
          "When truncated to 1 d.p., any value from {{14.2}} up to (but excluding) {{14.3}} displays as {{14.2}}, giving {{14.2 <= t < 14.3}}. The interval {{14.15 <= t < 14.25}} is the classic mistake of treating truncation as rounding.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2 — Deeper Application & Reverse Problems
  // =========================================================================
  {
    id: "surface-area-volume-m2",
    title: "MCQ Paper 2 — Reverse Problems, Open Cylinders & Units",
    questions: [
      {
        id: "surface-area-volume-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "circle-sectors",
        question:
          "A sector of a circle has radius {{12 cm}} and central angle {{150°}}. What is its exact **area**?",
        options: ["{{10pi cm^2}}", "{{45pi cm^2}}", "{{60pi cm^2}}", "{{72pi cm^2}}"],
        answerIndex: 2,
        hints: [
          "Simplify {{150/360}} by dividing numerator and denominator by {{30}}.",
          "Multiply {{5/12}} by {{pi * 12^2}}.",
        ],
        explanation:
          "{{150/360 = 5/12}}, so area = {{(5/12) * 144pi = 5 * 12pi = 60pi cm^2}}. Computing {{(5/12) * 24pi}} gives the arc length {{10pi}} rather than the area.",
      },
      {
        id: "surface-area-volume-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "circle-sectors",
        question:
          "A semicircular badge has **diameter** {{14 cm}}. What is its total perimeter, correct to 1 decimal place?",
        options: ["{{36.0 cm}}", "{{22.0 cm}}", "{{58.0 cm}}", "{{29.0 cm}}"],
        answerIndex: 0,
        hints: [
          "A diameter of {{14 cm}} means the radius is {{7 cm}}.",
          "Total perimeter = curved semicircular arc {{pi r}} + straight diameter {{14 cm}}.",
        ],
        explanation:
          "With {{r = 7 cm}}, the curved arc is {{(1/2) * 2 * pi * 7 = 7pi ~= 21.991 cm}}. Adding the straight diameter {{14 cm}} gives {{35.991 ~= 36.0 cm}}. Forgetting the straight edge gives {{22.0 cm}}, and forgetting to halve the diameter gives {{58.0 cm}}.",
      },
      {
        id: "surface-area-volume-m2-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "circle-sectors",
        question:
          "A sector of radius {{10 cm}} has exact area {{15pi cm^2}}. What is its central angle {{theta}}?",
        options: ["{{27°}}", "{{36°}}", "{{45°}}", "{{54°}}"],
        answerIndex: 3,
        hints: [
          "Compare the sector area {{15pi}} to the full circle area {{pi * 10^2 = 100pi}}.",
          "Set {{theta/360 = 15/100}} and solve for {{theta}}.",
        ],
        explanation:
          "Full circle area = {{100pi cm^2}}, so the sector is {{15/100 = 3/20}} of the circle. Therefore {{theta = (3/20) * 360° = 54°}}. Dividing {{360}} by {{10}} wrongly leads to {{36°}}.",
      },
      {
        id: "surface-area-volume-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A solid cube has total surface area {{150 cm^2}}. What is its **volume**?",
        options: ["{{25 cm^3}}", "{{125 cm^3}}", "{{216 cm^3}}", "{{750 cm^3}}"],
        answerIndex: 1,
        hints: [
          "A cube has {{6}} identical square faces, so divide {{150}} by {{6}} to find one face area.",
          "Take the square root to get the side length, then cube it.",
        ],
        explanation:
          "Each square face has area {{150 / 6 = 25 cm^2}}, so the edge length is {{sqrt(25) = 5 cm}} and the volume is {{5^3 = 125 cm^3}}. Stopping at one face area gives {{25}}.",
      },
      {
        id: "surface-area-volume-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A **closed** cylinder has radius {{6 cm}} and height {{5 cm}}. What is its exact **total surface area**?",
        options: ["{{60pi cm^2}}", "{{96pi cm^2}}", "{{132pi cm^2}}", "{{180pi cm^2}}"],
        answerIndex: 2,
        hints: [
          "A closed cylinder has **two** circular ends ({{2pi r^2}}) plus one curved wall ({{2pi r h}}).",
          "Calculate {{2 * pi * 6^2 + 2 * pi * 6 * 5}}.",
        ],
        explanation:
          "Two circular ends = {{2 * 36pi = 72pi cm^2}}; curved wall = {{2 * 6 * 5pi = 60pi cm^2}}; total = {{132pi cm^2}}. Including only one circular base wrongly gives {{96pi}}, while {{180pi}} is the volume.",
      },
      {
        id: "surface-area-volume-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "An **open-topped** cylindrical tin has radius {{4 cm}} and height {{9 cm}}. What is its exact external **surface area**?",
        options: ["{{72pi cm^2}}", "{{104pi cm^2}}", "{{144pi cm^2}}", "{{88pi cm^2}}"],
        answerIndex: 3,
        hints: [
          "An open-topped tin has only **one** circular base plus the curved wall.",
          "Use {{pi r^2 + 2pi r h}}.",
        ],
        explanation:
          "One circular base = {{pi * 4^2 = 16pi cm^2}} and curved wall = {{2 * pi * 4 * 9 = 72pi cm^2}}, totalling {{88pi cm^2}}. Using the closed-cylinder formula {{2pi r^2 + 2pi r h}} wrongly adds an extra lid to give {{104pi cm^2}}.",
      },
      {
        id: "surface-area-volume-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cone has base radius {{6 cm}} and perpendicular height {{10 cm}}. What is its exact **volume**?",
        options: ["{{120pi cm^3}}", "{{360pi cm^3}}", "{{60pi cm^3}}", "{{20pi cm^3}}"],
        answerIndex: 0,
        hints: [
          "Use {{V = (1/3) pi r^2 h}}.",
          "Compute {{(1/3) * 36 * 10}}.",
        ],
        explanation:
          "{{V = (1/3) * pi * 6^2 * 10 = 12 * 10pi = 120pi cm^3}}. Forgetting the {{1/3}} gives the cylinder volume {{360pi cm^3}}.",
      },
      {
        id: "surface-area-volume-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cylinder has volume {{180pi cm^3}} and height {{5 cm}}. What is its base **radius**?",
        options: ["{{4 cm}}", "{{6 cm}}", "{{9 cm}}", "{{36 cm}}"],
        answerIndex: 1,
        hints: [
          "Write {{pi r^2 * 5 = 180pi}} and cancel {{pi}} from both sides.",
          "Solve {{5r^2 = 180}} for {{r^2}}, then take the square root.",
        ],
        explanation:
          "Dividing by {{5pi}} gives {{r^2 = 36}}, so {{r = 6 cm}}. Stopping before taking the square root leaves the trap answer {{36 cm}}.",
      },
      {
        id: "surface-area-volume-m2-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cone has volume {{64pi cm^3}} and base radius {{4 cm}}. What is its perpendicular **height**?",
        options: ["{{4 cm}}", "{{8 cm}}", "{{12 cm}}", "{{16 cm}}"],
        answerIndex: 2,
        hints: [
          "Substitute into {{(1/3) pi r^2 h = 64pi}}.",
          "Multiply both sides by {{3}} before dividing by {{r^2 = 16}}.",
        ],
        explanation:
          "{{(1/3) * 16pi * h = 64pi}} gives {{16h = 192}}, so {{h = 12 cm}}. Forgetting the {{1/3}} factor wrongly gives {{64 / 16 = 4 cm}}.",
      },
      {
        id: "surface-area-volume-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question: "Convert {{0.08 m^3}} into {{cm^3}}.",
        options: ["{{8 cm^3}}", "{{800 cm^3}}", "{{8,000 cm^3}}", "{{80,000 cm^3}}"],
        answerIndex: 3,
        hints: [
          "{{1 m = 100 cm}}, so what is {{1 m^3}} in {{cm^3}}?",
          "Multiply {{0.08}} by {{100^3 = 1,000,000}}.",
        ],
        explanation:
          "{{1 m^3 = 100^3 = 1,000,000 cm^3}}, so {{0.08 * 1,000,000 = 80,000 cm^3}}. Using {{100^2 = 10,000}} wrongly gives {{800 cm^3}}.",
      },
      {
        id: "surface-area-volume-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question: "Convert {{350,000 cm^3}} into {{m^3}}.",
        options: ["{{0.35 m^3}}", "{{3.5 m^3}}", "{{35 m^3}}", "{{3,500 m^3}}"],
        answerIndex: 0,
        hints: [
          "Converting from {{cm^3}} to {{m^3}} means dividing by {{100^3}}.",
          "Divide {{350,000}} by {{1,000,000}}.",
        ],
        explanation:
          "{{350,000 ÷ 1,000,000 = 0.35 m^3}}. Dividing by {{10,000}} (the area factor) wrongly yields {{35 m^3}}, and dividing by {{1,000}} gives {{350}} litres instead of {{m^3}}.",
      },
      {
        id: "surface-area-volume-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question:
          "A rectangular tank measures {{50 cm}} by {{40 cm}} by {{30 cm}}. How many **litres** of water does it hold when full?",
        options: ["{{6 \"litres\"}}", "{{60 \"litres\"}}", "{{600 \"litres\"}}", "{{6,000 \"litres\"}}"],
        answerIndex: 1,
        hints: [
          "Calculate the volume in {{cm^3}} first: {{50 * 40 * 30}}.",
          "Divide by {{1,000}} since {{1 \"litre\" = 1,000 cm^3}}.",
        ],
        explanation:
          "Volume = {{50 * 40 * 30 = 60,000 cm^3}}. Dividing by {{1,000 cm^3}} per litre gives {{60 \"litres\"}}. Dividing by {{100}} wrongly gives {{600 \"litres\"}}.",
      },
      {
        id: "surface-area-volume-m2-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "measurement-accuracy",
        question:
          "A distance {{d}} is given as {{480 m}} to the nearest {{10 m}}. What is the error interval for {{d}}?",
        options: [
          "{{470 <= d < 490}}",
          "{{479.5 <= d < 480.5}}",
          "{{475 <= d <= 485}}",
          "{{475 <= d < 485}}",
        ],
        answerIndex: 3,
        hints: [
          "Half of the rounding unit {{10 m}} is {{5 m}}.",
          "Use {{<=}} on the lower bound and strict {{<}} on the upper bound.",
        ],
        explanation:
          "Subtracting and adding {{5 m}} gives {{475 <= d < 485}}. Adding/subtracting {{10 m}} wrongly widens the interval to {{470}}–{{490}}, and {{<= 485}} wrongly includes {{485}} (which rounds up to {{490}}).",
      },
      {
        id: "surface-area-volume-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        question:
          "A sprint time {{t}} is recorded as {{3.25 s}} correct to 2 decimal places. What is the **lower bound** of {{t}}?",
        options: ["{{3.20 s}}", "{{3.24 s}}", "{{3.245 s}}", "{{3.249 s}}"],
        answerIndex: 2,
        hints: [
          "2 decimal places means the rounding unit is {{0.01 s}}.",
          "Halve {{0.01}} to get {{0.005}}, then subtract it from {{3.25}}.",
        ],
        explanation:
          "Half of {{0.01}} is {{0.005}}, so LB = {{3.25 - 0.005 = 3.245 s}}. Subtracting the full unit {{0.01}} wrongly gives {{3.24 s}}.",
      },
      {
        id: "surface-area-volume-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "prisms-cylinders",
        question:
          "A trapezoidal prism has parallel cross-section edges {{5 cm}} and {{9 cm}}, perpendicular height {{4 cm}}, and prism length {{15 cm}}. What is its **volume**?",
        options: ["{{420 cm^3}}", "{{840 cm^3}}", "{{280 cm^3}}", "{{540 cm^3}}"],
        answerIndex: 0,
        hints: [
          "Area of a trapezium = {{(1/2)(a + b)h}}.",
          "Multiply the trapezium cross-sectional area by the prism length {{15 cm}}.",
        ],
        explanation:
          "Trapezium area = {{(1/2)(5 + 9) * 4 = 7 * 4 = 28 cm^2}}. Volume = {{28 * 15 = 420 cm^3}}. Forgetting the {{1/2}} in the trapezium formula doubles the answer to {{840 cm^3}}.",
      },
      {
        id: "surface-area-volume-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "circle-sectors",
        question:
          "A sector of a circle has radius {{9 cm}} and central angle {{80°}}. What is its exact **total perimeter**?",
        options: [
          "{{4pi + 9 cm}}",
          "{{4pi + 18 cm}}",
          "{{22pi cm}}",
          "{{18pi + 18 cm}}",
        ],
        answerIndex: 1,
        hints: [
          "Simplify {{80/360 = 2/9}} and find the curved arc length {{(2/9) * 2 * pi * 9}}.",
          "Add both straight radii ({{2 * 9 = 18 cm}}) and keep unlike terms separate.",
        ],
        explanation:
          "Arc length = {{(2/9) * 18pi = 4pi cm}}. Adding both straight radii gives {{4pi + 18 cm}}. Combining unlike terms wrongly produces {{22pi cm}}, while adding only one radius gives {{4pi + 9 cm}}.",
      },
      {
        id: "surface-area-volume-m2-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "prisms-cylinders",
        question:
          "A cylindrical paint roller has radius {{5 cm}} and length {{20 cm}}. What is the exact **curved surface area** painted in one complete revolution?",
        options: ["{{100pi cm^2}}", "{{250pi cm^2}}", "{{500pi cm^2}}", "{{200pi cm^2}}"],
        answerIndex: 3,
        hints: [
          "Only the curved wall of the roller touches the wall.",
          "Use the curved surface area formula {{2pi r h}}.",
        ],
        explanation:
          "In one revolution, the roller paints its curved surface area: {{2 * pi * 5 * 20 = 200pi cm^2}}. Adding the two circular ends wrongly gives {{250pi cm^2}}, and {{500pi}} is the cylinder's volume.",
      },
      {
        id: "surface-area-volume-m2-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "An open conical party hat has base **diameter** {{18 cm}} and perpendicular height {{12 cm}}. What is its exact **curved surface area**?",
        options: ["{{135pi cm^2}}", "{{216pi cm^2}}", "{{108pi cm^2}}", "{{270pi cm^2}}"],
        answerIndex: 0,
        hints: [
          "Halve the diameter first to find {{r = 9 cm}}, then find the slant height {{l = sqrt(9^2 + 12^2)}}.",
          "An open party hat has curved surface area {{pi r l}} only (no circular base).",
        ],
        explanation:
          "Radius {{r = 9 cm}} and slant height {{l = sqrt(81 + 144) = 15 cm}}, so {{\"CSA\" = pi * 9 * 15 = 135pi cm^2}}. Using perpendicular height {{12}} wrongly gives {{108pi}}, adding a base gives {{216pi}}, and using {{r = 18}} (the diameter) with {{l = 15}} gives {{270pi}}.",
      },
      {
        id: "surface-area-volume-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question:
          "A solar panel has surface area {{750,000 mm^2}}. What is its area in {{m^2}}?",
        options: ["{{750 m^2}}", "{{7.5 m^2}}", "{{0.75 m^2}}", "{{0.075 m^2}}"],
        answerIndex: 2,
        hints: [
          "Since {{1 m = 1,000 mm}}, square {{1,000}} to find how many {{mm^2}} are in {{1 m^2}}.",
          "Divide {{750,000}} by {{1,000,000}}.",
        ],
        explanation:
          "{{1 m^2 = 1,000^2 = 1,000,000 mm^2}}, so {{750,000 ÷ 1,000,000 = 0.75 m^2}}. Dividing by the linear factor {{1,000}} wrongly gives {{750 m^2}}.",
      },
      {
        id: "surface-area-volume-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A parcel's mass {{w}} is recorded as {{350 g}} to the nearest {{50 g}}. What is the error interval for {{w}}?",
        options: [
          "{{300 <= w < 400}}",
          "{{325 <= w < 375}}",
          "{{345 <= w < 355}}",
          "{{325 <= w <= 375}}",
        ],
        answerIndex: 1,
        hints: [
          "Halve the rounding unit {{50 g}} to get {{+- 25 g}}.",
          "Remember to use {{<=}} on the lower bound and strict {{<}} on the upper bound.",
        ],
        explanation:
          "Half of {{50 g}} is {{25 g}}, so LB = {{350 - 25 = 325 g}} and UB = {{350 + 25 = 375 g}}, giving {{325 <= w < 375}}. Subtracting and adding the full {{50 g}} wrongly widens the interval to {{300}}–{{400}}, and {{<= 375}} wrongly includes {{375}} (which rounds to {{400}}).",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3 — Exam-Style Multi-Step & Bounds Applications
  // =========================================================================
  {
    id: "surface-area-volume-m3",
    title: "MCQ Paper 3 — Compound Shapes, Melting Solids & Bounds",
    questions: [
      {
        id: "surface-area-volume-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "circle-sectors",
        question:
          "A circle has **diameter** {{16 cm}}. What is the exact arc length of a sector with central angle {{45°}}?",
        options: ["{{2pi cm}}", "{{4pi cm}}", "{{8pi cm}}", "{{16pi cm}}"],
        answerIndex: 0,
        hints: [
          "Simplify {{45/360}} first.",
          "Full circumference is {{pi d = 16pi cm}}.",
        ],
        explanation:
          "{{45/360 = 1/8}} and full circumference = {{pi d = 16pi cm}}, so arc length = {{(1/8) * 16pi = 2pi cm}}. Treating the diameter {{16}} as the radius doubles the answer to {{4pi cm}}.",
      },
      {
        id: "surface-area-volume-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "circle-sectors",
        question:
          "A sector has radius {{12 cm}} and central angle {{120°}}. What is its **total perimeter** to 1 decimal place?",
        options: ["{{25.1 cm}}", "{{37.1 cm}}", "{{49.1 cm}}", "{{74.3 cm}}"],
        answerIndex: 2,
        hints: [
          "Arc length = {{(120/360) * 2 * pi * 12 = 8pi cm}}.",
          "Add both straight radii ({{2 * 12 = 24 cm}}) before rounding.",
        ],
        explanation:
          "Arc = {{(1/3) * 24pi = 8pi ~= 25.133 cm}}. Adding {{2 * 12 = 24 cm}} gives {{49.133 ~= 49.1 cm}}. Stopping at the arc length gives {{25.1 cm}}, and adding only one radius gives {{37.1 cm}}.",
      },
      {
        id: "surface-area-volume-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "circle-sectors",
        question:
          "A windscreen wiper clears a {{90°}} sector between inner radius {{6 cm}} and outer radius {{10 cm}}. What is the exact **area** cleared?",
        options: ["{{4pi cm^2}}", "{{16pi cm^2}}", "{{25pi cm^2}}", "{{64pi cm^2}}"],
        answerIndex: 1,
        hints: [
          "Subtract the smaller {{90°}} sector from the larger {{90°}} sector.",
          "Evaluate {{(90/360) * pi * (10^2 - 6^2)}}.",
        ],
        explanation:
          "Area cleared = {{(1/4)pi(10^2 - 6^2) = (1/4)pi(100 - 36) = (1/4) * 64pi = 16pi cm^2}}. Computing {{(1/4)pi(10 - 6)^2}} wrongly gives {{4pi cm^2}} because {{10^2 - 6^2 != (10 - 6)^2}}.",
      },
      {
        id: "surface-area-volume-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A right triangular prism has cross-section sides {{3 cm}}, {{4 cm}}, and {{5 cm}} (right angle between {{3}} and {{4}}) and length {{10 cm}}. What is its **total surface area**?",
        options: ["{{60 cm^2}}", "{{120 cm^2}}", "{{126 cm^2}}", "{{132 cm^2}}"],
        answerIndex: 3,
        hints: [
          "Find the area of the **two** triangular ends first: {{2 * (1/2) * 3 * 4}}.",
          "Add the three rectangular side faces: {{(3 + 4 + 5) * 10}}.",
        ],
        explanation:
          "Two triangles = {{2 * 6 = 12 cm^2}}; three rectangular faces = {{(3 + 4 + 5) * 10 = 120 cm^2}}; total SA = {{132 cm^2}}. Counting only one triangle gives {{126 cm^2}}, and {{60}} is the volume.",
      },
      {
        id: "surface-area-volume-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "An L-shaped prism of length {{10 cm}} has a cross-section formed by cutting a {{5 cm * 3 cm}} rectangle out of an {{8 cm * 6 cm}} rectangle. What is its **volume**?",
        options: ["{{330 cm^3}}", "{{480 cm^3}}", "{{630 cm^3}}", "{{150 cm^3}}"],
        answerIndex: 0,
        hints: [
          "Find the cross-sectional area by subtraction: {{(8 * 6) - (5 * 3)}}.",
          "Multiply the cross-sectional area by the length {{10 cm}}.",
        ],
        explanation:
          "Cross-sectional area = {{48 - 15 = 33 cm^2}}, so Volume = {{33 * 10 = 330 cm^3}}. Adding the cutout instead of subtracting wrongly gives {{630 cm^3}}.",
      },
      {
        id: "surface-area-volume-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A cylinder has **diameter** {{10 cm}} and height {{8 cm}}. What is its exact **volume**?",
        options: ["{{800pi cm^3}}", "{{200pi cm^3}}", "{{160pi cm^3}}", "{{80pi cm^3}}"],
        answerIndex: 1,
        hints: [
          "Halve the diameter first: {{r = 10 / 2 = 5 cm}}.",
          "Substitute {{r = 5}} and {{h = 8}} into {{V = pi r^2 h}}.",
        ],
        explanation:
          "With {{r = 5 cm}}, {{V = pi * 5^2 * 8 = 200pi cm^3}}. Using the diameter {{10}} instead of the radius {{5}} inflates the volume by a factor of {{4}} to {{800pi cm^3}}.",
      },
      {
        id: "surface-area-volume-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cone has base radius {{9 cm}} and **slant height** {{15 cm}}. What is its exact **volume**?",
        options: ["{{405pi cm^3}}", "{{972pi cm^3}}", "{{324pi cm^3}}", "{{135pi cm^3}}"],
        answerIndex: 2,
        hints: [
          "Cone volume needs the **perpendicular** height {{h}}, not the slant height {{15 cm}}!",
          "Use Pythagoras: {{h = sqrt(15^2 - 9^2)}}, then evaluate {{(1/3) pi r^2 h}}.",
        ],
        explanation:
          "Perpendicular height {{h = sqrt(225 - 81) = sqrt(144) = 12 cm}}. Then {{V = (1/3) * pi * 9^2 * 12 = 27 * 12pi = 324pi cm^3}}. Using slant height {{15}} directly wrongly gives {{405pi cm^3}}.",
      },
      {
        id: "surface-area-volume-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A triangular prism has volume {{216 cm^3}}. Its triangular cross-section has base {{6 cm}} and perpendicular height {{8 cm}}. What is the **length** of the prism?",
        options: ["{{4.5 cm}}", "{{6 cm}}", "{{12 cm}}", "{{9 cm}}"],
        answerIndex: 3,
        hints: [
          "Find the cross-sectional area: {{(1/2) * 6 * 8 = 24 cm^2}}.",
          "Divide the volume {{216}} by the cross-sectional area.",
        ],
        explanation:
          "Cross-sectional area = {{(1/2) * 6 * 8 = 24 cm^2}}, so length = {{216 / 24 = 9 cm}}. Forgetting the {{1/2}} in the triangle area halves the length to {{4.5 cm}}.",
      },
      {
        id: "surface-area-volume-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "A solid wax cone of radius {{6 cm}} and perpendicular height {{15 cm}} is melted and recast into a cylinder of the **same radius** {{6 cm}}. What is the height of the cylinder?",
        options: ["{{5 cm}}", "{{15 cm}}", "{{45 cm}}", "{{7.5 cm}}"],
        answerIndex: 0,
        hints: [
          "Melting preserves volume: set {{V_\"cone\" = V_\"cylinder\"}}.",
          "Compare {{(1/3) pi r^2 (15)}} with {{pi r^2 h}}—both have the same {{pi r^2}}!",
        ],
        explanation:
          "Setting {{(1/3) pi r^2 (15) = pi r^2 h}} and cancelling {{pi r^2}} gives {{h = 15 / 3 = 5 cm}}. Since a cone has one-third the volume of a same-base cylinder, the cylinder needs only one-third the height.",
      },
      {
        id: "surface-area-volume-m3-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "area-volume-units",
        question: "Convert {{2.4 m^3}} into **litres**.",
        options: ["{{240 \"litres\"}}", "{{2,400 \"litres\"}}", "{{24,000 \"litres\"}}", "{{2,400,000 \"litres\"}}"],
        answerIndex: 1,
        hints: [
          "{{1 m^3 = 1,000,000 cm^3}} and {{1 \"litre\" = 1,000 cm^3}}.",
          "So how many litres are in {{1 m^3}}?",
        ],
        explanation:
          "{{1 m^3 = 1,000 \"litres\"}}, so {{2.4 * 1,000 = 2,400 \"litres\"}}. Multiplying by {{1,000,000}} gives {{cm^3}} (millilitres), not litres.",
      },
      {
        id: "surface-area-volume-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question: "Convert {{0.004 km^2}} into {{m^2}}.",
        options: ["{{4 m^2}}", "{{400 m^2}}", "{{4,000 m^2}}", "{{40,000 m^2}}"],
        answerIndex: 2,
        hints: [
          "{{1 km = 1,000 m}}, so {{1 km^2 = 1,000^2 = 1,000,000 m^2}}.",
          "Multiply {{0.004}} by {{1,000,000}}.",
        ],
        explanation:
          "{{0.004 * 1,000,000 = 4,000 m^2}}. Multiplying by {{1,000}} instead of {{1,000^2}} wrongly leaves {{4 m^2}}.",
      },
      {
        id: "surface-area-volume-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question: "Convert {{18,000 cm^2}} into {{m^2}}.",
        options: ["{{180 m^2}}", "{{18 m^2}}", "{{0.18 m^2}}", "{{1.8 m^2}}"],
        answerIndex: 3,
        hints: [
          "There are {{100^2 = 10,000 cm^2}} in {{1 m^2}}.",
          "Divide {{18,000}} by {{10,000}}.",
        ],
        explanation:
          "{{18,000 ÷ 10,000 = 1.8 m^2}}. Dividing by {{100}} wrongly gives {{180 m^2}}, and dividing by {{1,000}} wrongly gives {{18 m^2}}.",
      },
      {
        id: "surface-area-volume-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        question:
          "A town's population {{P}} is rounded to {{6,000}} correct to **1 significant figure**. What is the error interval for {{P}}?",
        options: [
          "{{5,995 <= P < 6,005}}",
          "{{5,950 <= P < 6,050}}",
          "{{5,500 <= P < 6,500}}",
          "{{5,000 <= P < 7,000}}",
        ],
        answerIndex: 2,
        hints: [
          "For 1 significant figure in {{6,000}}, the rounding unit is {{1,000}}.",
          "Halve {{1,000}} to get {{500}}, then subtract and add.",
        ],
        explanation:
          "Rounding to 1 s.f. means rounding to the nearest {{1,000}}, so half-unit = {{500}}, giving {{5,500 <= P < 6,500}}. Using {{+- 50}} corresponds to 2 s.f. (nearest {{100}}).",
      },
      {
        id: "surface-area-volume-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A rectangle has sides {{7 cm}} and {{4 cm}}, each measured to the nearest centimetre. What is the **upper bound** of its perimeter?",
        options: ["{{22 cm}}", "{{24 cm}}", "{{23 cm}}", "{{24.5 cm}}"],
        answerIndex: 1,
        hints: [
          "Find the upper bound of **each** side: {{7.5 cm}} and {{4.5 cm}}.",
          "Use the perimeter formula {{2(L + W)}} with both upper bounds.",
        ],
        explanation:
          "Upper bounds are {{7.5 cm}} and {{4.5 cm}}, so upper bound of perimeter = {{2(7.5 + 4.5) = 2 * 12 = 24 cm}}. Using the measured values gives {{22 cm}}, while using the upper bound of only one side ({{2(7.5 + 4) = 23}}) wrongly gives {{23 cm}}.",
      },
      {
        id: "surface-area-volume-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A rectangle measures {{10 cm}} by {{6 cm}}, each to the nearest centimetre. What is the **lower bound** of its area?",
        options: ["{{59.5 cm^2}}", "{{54.0 cm^2}}", "{{57.0 cm^2}}", "{{52.25 cm^2}}"],
        answerIndex: 3,
        hints: [
          "Find the lower bound of **both** the length and the width.",
          "Multiply {{9.5 * 5.5}}.",
        ],
        explanation:
          "Lower bounds are {{9.5 cm}} and {{5.5 cm}}, so lower bound of area = {{9.5 * 5.5 = 52.25 cm^2}}. Subtracting {{0.5}} from the nominal area {{60}} wrongly gives {{59.5 cm^2}}.",
      },
      {
        id: "surface-area-volume-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "circle-sectors",
        question:
          "A sector of a circle has radius {{14 cm}} and arc length {{11 cm}}. Using the relation {{A = (1/2) l r}}, what is the **area** of the sector?",
        options: ["{{77 cm^2}}", "{{154 cm^2}}", "{{38.5 cm^2}}", "{{308 cm^2}}"],
        answerIndex: 0,
        hints: [
          "Treat the sector like a curved triangle with base equal to the arc length {{l}} and height equal to the radius {{r}}.",
          "Evaluate {{(1/2) * 11 * 14}}.",
        ],
        explanation:
          "Substituting {{l = 11 cm}} and {{r = 14 cm}} into {{A = (1/2) l r}} gives {{(1/2) * 11 * 14 = 77 cm^2}}. Forgetting the factor of {{1/2}} doubles the area to {{154 cm^2}}.",
      },
      {
        id: "surface-area-volume-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A solid half-cylinder (semicircular prism) has radius {{6 cm}} and length {{10 cm}}. What is its exact **volume**?",
        options: ["{{360pi cm^3}}", "{{60pi cm^3}}", "{{180pi cm^3}}", "{{90pi cm^3}}"],
        answerIndex: 2,
        hints: [
          "Find the semicircular cross-sectional area {{(1/2) pi r^2}} first.",
          "Multiply the cross-sectional area by the length {{10 cm}}.",
        ],
        explanation:
          "Semicircular cross-sectional area = {{(1/2) * pi * 6^2 = 18pi cm^2}}, so Volume = {{18pi * 10 = 180pi cm^3}}. Forgetting to halve the full cylinder gives {{360pi cm^3}}, while {{60pi}} is the curved surface area.",
      },
      {
        id: "surface-area-volume-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "A solid metal cylinder of radius {{4 cm}} and height {{12 cm}} is melted and recast into a cone of base radius {{8 cm}}. What is the perpendicular **height** of the cone?",
        options: ["{{9 cm}}", "{{3 cm}}", "{{18 cm}}", "{{27 cm}}"],
        answerIndex: 0,
        hints: [
          "Melting preserves volume: first find the cylinder's exact volume {{pi * 4^2 * 12}}.",
          "Set {{(1/3) * pi * 8^2 * h = 192pi}} and solve for {{h}}.",
        ],
        explanation:
          "Cylinder volume = {{pi * 16 * 12 = 192pi cm^3}}. Setting {{(1/3) * 64pi * h = 192pi}} gives {{64h = 576}}, so {{h = 9 cm}}. Forgetting the {{1/3}} in the cone volume formula wrongly produces {{192 / 64 = 3 cm}}.",
      },
      {
        id: "surface-area-volume-m3-q19",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "area-volume-units",
        question:
          "A rectangular planter box measures {{1.2 m}} by {{50 cm}} by {{40 cm}}. What is its **volume** in {{m^3}}?",
        options: ["{{2,400 m^3}}", "{{24 m^3}}", "{{2.4 m^3}}", "{{0.24 m^3}}"],
        answerIndex: 3,
        hints: [
          "Convert all three measurements into **metres** first: {{1.2 m}}, {{0.5 m}}, and {{0.4 m}}.",
          "Multiply {{1.2 * 0.5 * 0.4}}.",
        ],
        explanation:
          "In metres, the dimensions are {{1.2 m}}, {{0.5 m}}, and {{0.4 m}}, so Volume = {{1.2 * 0.5 * 0.4 = 0.24 m^3}}. Multiplying {{1.2 * 50 * 40}} without converting units causes the huge {{2,400 m^3}} trap.",
      },
      {
        id: "surface-area-volume-m3-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        question:
          "A wooden beam of length {{20 cm}} has a piece of length {{8 cm}} cut off, with both lengths measured to the nearest centimetre. What is the **lower bound** of the remaining length?",
        options: ["{{12 cm}}", "{{11 cm}}", "{{11.5 cm}}", "{{13 cm}}"],
        answerIndex: 1,
        hints: [
          "To make {{A - B}} as **small** as possible, make {{A}} as small as possible and {{B}} as **large** as possible.",
          "Evaluate {{LB(20) - UB(8) = 19.5 - 8.5}}.",
        ],
        explanation:
          "The minimum difference is {{LB(20) - UB(8) = 19.5 - 8.5 = 11 cm}}. Subtracting {{LB - LB}} ({{19.5 - 7.5 = 12 cm}}) fails to minimise the difference, and {{13 cm}} is actually the upper bound of the difference.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4 — Sectors, Prisms, Cones & Metric Fluency
  // =========================================================================
  {
    id: "surface-area-volume-m4",
    title: "MCQ Paper 4 — Sectors, Prisms, Cones & Metric Fluency",
    questions: [
      {
        id: "surface-area-volume-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "circle-sectors",
        question:
          "A theatre spotlight sweeps through a {{40°}} sector across a stage floor up to a reach of {{18 m}}. What is the exact length of the curved front edge lit by the spotlight?",
        options: ["{{2pi m}}", "{{8pi m}}", "{{4pi m}}", "{{36pi m}}"],
        answerIndex: 2,
        hints: [
          "Simplify {{40/360}} first: {{40/360 = 1/9}}.",
          "Multiply {{1/9}} by the full circumference {{2 * pi * 18}}.",
        ],
        explanation:
          "Since {{40/360 = 1/9}}, the curved arc length is {{(1/9) * 2 * pi * 18 = 4pi m}}. Computing {{(1/9) * pi * 18^2}} wrongly gives the lit area {{36pi}}, while omitting the {{2}} in {{2pi r}} gives {{2pi m}}.",
      },
      {
        id: "surface-area-volume-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "prisms-cylinders",
        question:
          "A prism has a parallelogram cross-section of base {{9 cm}}, slanted side {{6 cm}}, and perpendicular height {{5 cm}}. Its length is {{12 cm}}. What is its **volume**?",
        options: ["{{540 cm^3}}", "{{648 cm^3}}", "{{270 cm^3}}", "{{324 cm^3}}"],
        answerIndex: 0,
        hints: [
          "Area of a parallelogram = base × **perpendicular** height (ignore the slanted side).",
          "Multiply the cross-sectional area {{9 * 5}} by the prism length {{12 cm}}.",
        ],
        explanation:
          "Cross-sectional area = {{9 * 5 = 45 cm^2}}, so Volume = {{45 * 12 = 540 cm^3}}. Multiplying by the slanted side {{6 cm}} instead of the perpendicular height {{5 cm}} wrongly gives {{648 cm^3}}, and halving like a triangle gives {{270 cm^3}}.",
      },
      {
        id: "surface-area-volume-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cones-and-reverse-volume",
        question:
          "A waffle ice-cream cone has circular top **diameter** {{6 cm}} and perpendicular depth {{10 cm}}. What is its exact internal **volume**?",
        options: ["{{90pi cm^3}}", "{{120pi cm^3}}", "{{360pi cm^3}}", "{{30pi cm^3}}"],
        answerIndex: 3,
        hints: [
          "Halve the top diameter first to get the radius: {{r = 3 cm}}.",
          "Substitute {{r = 3}} and {{h = 10}} into {{V = (1/3) pi r^2 h}}.",
        ],
        explanation:
          "With {{r = 3 cm}}, {{V = (1/3) * pi * 3^2 * 10 = 3 * 10pi = 30pi cm^3}}. Forgetting the {{1/3}} gives the matching cylinder volume {{90pi cm^3}}, while forgetting to halve the diameter quadruples the answer to {{120pi cm^3}}.",
      },
      {
        id: "surface-area-volume-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "area-volume-units",
        question:
          "A wetland nature reserve covers {{450,000 m^2}}. What is its area in {{km^2}}?",
        options: ["{{450 km^2}}", "{{0.45 km^2}}", "{{4.5 km^2}}", "{{0.045 km^2}}"],
        answerIndex: 1,
        hints: [
          "Since {{1 km = 1,000 m}}, square {{1,000}} to get {{1 km^2 = 1,000,000 m^2}}.",
          "Divide {{450,000}} by {{1,000,000}}.",
        ],
        explanation:
          "{{1 km^2 = 1,000^2 = 1,000,000 m^2}}, so {{450,000 ÷ 1,000,000 = 0.45 km^2}}. Dividing by the linear factor {{1,000}} wrongly produces {{450 km^2}}.",
      },
      {
        id: "surface-area-volume-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "measurement-accuracy",
        question:
          "A bridge's length {{L}} is stated as {{1,200 m}} correct to the nearest {{100 m}}. What is the error interval for {{L}}?",
        options: [
          "{{1,150 <= L < 1,250}}",
          "{{1,100 <= L < 1,300}}",
          "{{1,195 <= L < 1,205}}",
          "{{1,150 <= L <= 1,250}}",
        ],
        answerIndex: 0,
        hints: [
          "Halve the rounding unit {{100 m}} to get {{50 m}}.",
          "Subtract and add {{50 m}}, using strict {{<}} on the upper bound.",
        ],
        explanation:
          "Half of {{100 m}} is {{50 m}}, giving {{1,150 <= L < 1,250}}. Adding and subtracting the full {{100 m}} wrongly widens it to {{1,100}}–{{1,300}}, and writing {{<= 1,250}} wrongly includes {{1,250}} (which rounds up to {{1,300}}).",
      },
      {
        id: "surface-area-volume-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "circle-sectors",
        question:
          "A pizza has **diameter** {{20 cm}}. One slice is a sector with central angle {{108°}}. What is the exact **area** of the slice?",
        options: ["{{120pi cm^2}}", "{{6pi cm^2}}", "{{30pi cm^2}}", "{{60pi cm^2}}"],
        answerIndex: 2,
        hints: [
          "Halve the diameter first: {{r = 20 / 2 = 10 cm}}.",
          "Simplify {{108/360 = 3/10}}, then multiply by {{pi * 10^2}}.",
        ],
        explanation:
          "With {{r = 10 cm}} and {{108/360 = 3/10}}, the area is {{(3/10) * pi * 10^2 = 30pi cm^2}}. Plugging the diameter {{20}} straight into {{pi r^2}} inflates the answer by a factor of {{4}} to {{120pi cm^2}}, while {{6pi}} is the arc length.",
      },
      {
        id: "surface-area-volume-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "An **open-topped** rectangular water tank measures {{10 cm}} long, {{6 cm}} wide, and {{5 cm}} high. What is its external **surface area**?",
        options: ["{{280 cm^2}}", "{{220 cm^2}}", "{{160 cm^2}}", "{{300 cm^2}}"],
        answerIndex: 1,
        hints: [
          "An open-topped cuboid has only **one** base ({{10 * 6}}) plus four vertical side walls.",
          "Alternatively, take the closed cuboid surface area and subtract the missing {{10 * 6}} lid.",
        ],
        explanation:
          "Base = {{10 * 6 = 60 cm^2}}, front and back = {{2(10 * 5) = 100 cm^2}}, left and right = {{2(6 * 5) = 60 cm^2}}, giving {{60 + 100 + 60 = 220 cm^2}}. Including a top lid wrongly gives {{280 cm^2}}, and {{300}} is the volume.",
      },
      {
        id: "surface-area-volume-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A **solid** cone has base radius {{10 cm}} and slant height {{26 cm}}. What is its exact **total surface area**?",
        options: ["{{260pi cm^2}}", "{{340pi cm^2}}", "{{520pi cm^2}}", "{{360pi cm^2}}"],
        answerIndex: 3,
        hints: [
          "Total surface area of a solid cone = circular base {{pi r^2}} + curved surface {{pi r l}}.",
          "Compute {{pi * 10^2 + pi * 10 * 26}}.",
        ],
        explanation:
          "Base area = {{pi * 10^2 = 100pi cm^2}} and curved surface area = {{pi * 10 * 26 = 260pi cm^2}}, so total SA = {{360pi cm^2}}. Stopping at {{260pi}} forgets the circular base, while using the perpendicular height {{24 cm}} in {{\"CSA\"}} wrongly gives {{340pi}}.",
      },
      {
        id: "surface-area-volume-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question:
          "A decorator's bucket holds {{4,800 ml}} of paint. Express this volume in {{m^3}}.",
        options: ["{{0.048 m^3}}", "{{0.0048 m^3}}", "{{4.8 m^3}}", "{{0.48 m^3}}"],
        answerIndex: 1,
        hints: [
          "Remember {{1 ml = 1 cm^3}}, so {{4,800 ml = 4,800 cm^3}}.",
          "Divide by {{100^3 = 1,000,000}} (or convert to {{4.8 \"litres\"}} first, then divide by {{1,000}}).",
        ],
        explanation:
          "{{4,800 ml = 4,800 cm^3}}. Dividing by {{1,000,000 cm^3}} per {{m^3}} gives {{0.0048 m^3}}. Stopping after dividing by {{1,000}} gives {{4.8}} litres instead of {{m^3}}.",
      },
      {
        id: "surface-area-volume-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        question:
          "The length {{L}} of a bolt is measured as {{7.50 cm}} correct to 2 decimal places. What is the error interval for {{L}}?",
        options: [
          "{{7.495 <= L < 7.505}}",
          "{{7.45 <= L < 7.55}}",
          "{{7.49 <= L < 7.51}}",
          "{{7.495 <= L <= 7.505}}",
        ],
        answerIndex: 0,
        hints: [
          "The trailing zero in {{7.50}} shows the rounding unit is {{0.01 cm}}.",
          "Halve {{0.01}} to get {{0.005}}, then subtract and add.",
        ],
        explanation:
          "Half of {{0.01}} is {{0.005}}, giving {{7.495 <= L < 7.505}}. Ignoring the trailing zero and treating {{7.50}} as 1 d.p. wrongly gives {{7.45 <= L < 7.55}}.",
      },
      {
        id: "surface-area-volume-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "circle-sectors",
        question:
          "A three-quarter circle sector ({{270°}}) has radius {{8 cm}}. What is its **total perimeter** correct to 1 decimal place?",
        options: ["{{37.7 cm}}", "{{45.7 cm}}", "{{66.3 cm}}", "{{53.7 cm}}"],
        answerIndex: 3,
        hints: [
          "Find the curved arc length: {{(270/360) * 2 * pi * 8 = 12pi cm}}.",
          "Add the two straight radii ({{2 * 8 = 16 cm}}) before rounding.",
        ],
        explanation:
          "Arc length = {{(3/4) * 16pi = 12pi ~= 37.699 cm}}. Adding both straight radii ({{16 cm}}) gives {{53.699 ~= 53.7 cm}}. Stopping at the arc length gives {{37.7 cm}}, and adding only one radius gives {{45.7 cm}}.",
      },
      {
        id: "surface-area-volume-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A **closed** cylinder has **diameter** {{12 cm}} and height {{7 cm}}. What is its exact **total surface area**?",
        options: ["{{84pi cm^2}}", "{{120pi cm^2}}", "{{156pi cm^2}}", "{{456pi cm^2}}"],
        answerIndex: 2,
        hints: [
          "Halve the diameter immediately: {{r = 6 cm}}.",
          "Use {{2pi r^2 + 2pi r h}} for two circular ends plus the curved wall.",
        ],
        explanation:
          "With {{r = 6 cm}}, two circular ends = {{2 * pi * 6^2 = 72pi}} and curved wall = {{2 * pi * 6 * 7 = 84pi}}, totalling {{156pi cm^2}}. Using diameter {{12}} as the radius inflates the answer to {{456pi cm^2}}, while counting only one end gives {{120pi}}.",
      },
      {
        id: "surface-area-volume-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A trapezoidal prism has volume {{396 cm^3}}. Its cross-section has parallel sides {{7 cm}} and {{11 cm}} with perpendicular height {{4 cm}}. What is the **length** of the prism?",
        options: ["{{11 cm}}", "{{5.5 cm}}", "{{22 cm}}", "{{9 cm}}"],
        answerIndex: 0,
        hints: [
          "Calculate the trapezium cross-sectional area first: {{(1/2)(7 + 11) * 4}}.",
          "Divide the volume {{396}} by the cross-sectional area.",
        ],
        explanation:
          "Trapezium area = {{(1/2)(7 + 11) * 4 = 36 cm^2}}, so length = {{396 / 36 = 11 cm}}. Forgetting the {{1/2}} in the trapezium formula doubles the area to {{72}} and wrongly halves the length to {{5.5 cm}}.",
      },
      {
        id: "surface-area-volume-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question:
          "A rectangular bathroom floor measures {{3.2 m}} by {{2.4 m}}. How many square tiles of side {{20 cm}} are needed to cover it exactly?",
        options: ["{{3,840}}", "{{192}}", "{{384}}", "{{1,920}}"],
        answerIndex: 1,
        hints: [
          "Convert the floor dimensions to centimetres: {{320 cm}} by {{240 cm}}.",
          "Divide the floor area in {{cm^2}} by the area of **one** tile ({{20 * 20 = 400 cm^2}}).",
        ],
        explanation:
          "Floor area = {{320 * 240 = 76,800 cm^2}} and one tile has area {{20 * 20 = 400 cm^2}}, so {{76,800 ÷ 400 = 192}} tiles (equivalently {{16 * 12 = 192}}). Dividing the area by the tile's side length {{20}} instead of its area {{400}} wrongly gives {{3,840}}.",
      },
      {
        id: "surface-area-volume-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        question:
          "A lake's area {{A}} is estimated as {{4,300 m^2}} correct to **2 significant figures**. What is the error interval for {{A}}?",
        options: [
          "{{4,295 <= A < 4,305}}",
          "{{4,200 <= A < 4,400}}",
          "{{4,000 <= A < 5,000}}",
          "{{4,250 <= A < 4,350}}",
        ],
        answerIndex: 3,
        hints: [
          "In {{4,300}}, the second significant figure is the {{3}} in the hundreds column.",
          "Halve the rounding unit {{100 m^2}} to get {{+- 50 m^2}}.",
        ],
        explanation:
          "Correct to 2 s.f. means rounded to the nearest {{100 m^2}}, so half-unit = {{50 m^2}}, giving {{4,250 <= A < 4,350}}. Using {{+- 5}} gives {{4,295}}–{{4,305}}, which corresponds to 3 s.f. (nearest {{10}}).",
      },
      {
        id: "surface-area-volume-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "circle-sectors",
        question:
          "A sector of central angle {{144°}} has exact arc length {{8pi cm}}. What is its **radius**?",
        options: ["{{5 cm}}", "{{20 cm}}", "{{10 cm}}", "{{16 cm}}"],
        answerIndex: 2,
        hints: [
          "Simplify {{144/360 = 2/5}}.",
          "Substitute into {{(2/5) * 2 * pi * r = 8pi}} and solve for {{r}}.",
        ],
        explanation:
          "Since {{144/360 = 2/5}}, we have {{(2/5) * 2pi r = 8pi}}, so {{(4/5)r = 8}} and {{r = 10 cm}}. Using {{pi r}} instead of {{2pi r}} wrongly solves for the diameter {{20 cm}}.",
      },
      {
        id: "surface-area-volume-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "prisms-cylinders",
        question:
          "A solid cube has volume {{512 cm^3}}. What is its **total surface area**?",
        options: ["{{64 cm^2}}", "{{256 cm^2}}", "{{192 cm^2}}", "{{384 cm^2}}"],
        answerIndex: 3,
        hints: [
          "Take the cube root of {{512}} to find the edge length {{s}}.",
          "A cube has {{6}} identical square faces of area {{s^2}}.",
        ],
        explanation:
          "Edge length {{s = cbrt(512) = 8 cm}}, so each face has area {{8^2 = 64 cm^2}} and total surface area = {{6 * 64 = 384 cm^2}}. Counting only {{4}} faces wrongly yields {{256 cm^2}}.",
      },
      {
        id: "surface-area-volume-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cone has base **diameter** {{24 cm}} and **slant height** {{15 cm}}. What is its exact **volume**?",
        options: ["{{432pi cm^3}}", "{{720pi cm^3}}", "{{1,296pi cm^3}}", "{{1,728pi cm^3}}"],
        answerIndex: 0,
        hints: [
          "Halve the diameter to get {{r = 12 cm}}, then find perpendicular height {{h = sqrt(15^2 - 12^2)}}.",
          "Substitute {{r = 12}} and {{h = 9}} into {{V = (1/3) pi r^2 h}}.",
        ],
        explanation:
          "With {{r = 12 cm}}, perpendicular height {{h = sqrt(225 - 144) = 9 cm}}, so {{V = (1/3) * pi * 12^2 * 9 = 432pi cm^3}}. Plugging slant height {{15}} directly into the volume formula wrongly gives {{720pi}}, and forgetting {{1/3}} gives {{1,296pi}}.",
      },
      {
        id: "surface-area-volume-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "area-volume-units",
        question:
          "A full cylindrical dispenser holds {{0.012 m^3}} of juice. How many {{250 ml}} cups can be completely filled from it?",
        options: ["{{480}}", "{{4}}", "{{48}}", "{{24}}"],
        answerIndex: 2,
        hints: [
          "Convert {{0.012 m^3}} into litres first using {{1 m^3 = 1,000 \"litres\"}}.",
          "Convert litres into millilitres ({{1 \"litre\" = 1,000 ml}}), then divide by {{250}}.",
        ],
        explanation:
          "{{0.012 m^3 = 12 \"litres\" = 12,000 ml}}, so the number of cups is {{12,000 ÷ 250 = 48}}. Slipping by a factor of {{10}} during conversion wrongly yields {{480}} or {{4}}.",
      },
      {
        id: "surface-area-volume-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A square garden has side length {{9 m}}, measured to the nearest metre. What is the **upper bound** of its **area**?",
        options: ["{{81.5 m^2}}", "{{90.25 m^2}}", "{{85.5 m^2}}", "{{100 m^2}}"],
        answerIndex: 1,
        hints: [
          "Find the upper bound of the side length first: {{9 + 0.5 = 9.5 m}}.",
          "Square the upper bound: {{9.5^2}}.",
        ],
        explanation:
          "The upper bound of each side is {{9.5 m}}, so the upper bound of the area is {{9.5 * 9.5 = 90.25 m^2}}. Simply adding {{0.5}} to {{9^2 = 81}} wrongly gives {{81.5 m^2}}, and adding a full metre to get {{10^2}} wrongly gives {{100 m^2}}.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5 — Reverse Dimensions, Nets & Accuracy Bounds
  // =========================================================================
  {
    id: "surface-area-volume-m5",
    title: "MCQ Paper 5 — Reverse Dimensions, Nets & Accuracy Bounds",
    questions: [
      {
        id: "surface-area-volume-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "circle-sectors",
        question:
          "A rotating lawn sprinkler sprays water up to {{10 m}} away through a {{72°}} angle. What exact **area** of grass does it water?",
        options: ["{{4pi m^2}}", "{{20pi m^2}}", "{{40pi m^2}}", "{{50pi m^2}}"],
        answerIndex: 1,
        hints: [
          "The watered region is a circle sector of radius {{10 m}} and angle {{72°}}.",
          "Simplify {{72/360 = 1/5}}, then multiply by {{pi * 10^2}}.",
        ],
        explanation:
          "Since {{72/360 = 1/5}}, the watered sector area is {{(1/5) * pi * 10^2 = 20pi m^2}}. Using the circumference formula {{2pi r}} instead of {{pi r^2}} wrongly produces the arc length {{4pi m}}.",
      },
      {
        id: "surface-area-volume-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "prisms-cylinders",
        question:
          "A right-angled triangular prism has cross-section legs {{5 cm}} and {{12 cm}}, hypotenuse {{13 cm}}, and length {{8 cm}}. What is its **volume**?",
        options: ["{{480 cm^3}}", "{{260 cm^3}}", "{{520 cm^3}}", "{{240 cm^3}}"],
        answerIndex: 3,
        hints: [
          "Use the two perpendicular legs ({{5 cm}} and {{12 cm}}) to find the triangle area {{(1/2)bh}}.",
          "Multiply the cross-sectional area by the length {{8 cm}}.",
        ],
        explanation:
          "Cross-sectional area = {{(1/2) * 5 * 12 = 30 cm^2}}, so Volume = {{30 * 8 = 240 cm^3}}. Forgetting the {{1/2}} doubles the answer to {{480 cm^3}}, while using the hypotenuse {{13}} instead of {{12}} wrongly gives {{260 cm^3}}.",
      },
      {
        id: "surface-area-volume-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cone has base radius {{7 cm}} and slant height {{10 cm}}. What is its exact **curved surface area**?",
        options: ["{{70pi cm^2}}", "{{119pi cm^2}}", "{{140pi cm^2}}", "{{35pi cm^2}}"],
        answerIndex: 0,
        hints: [
          "You are already given the slant height {{l = 10 cm}}.",
          "Substitute directly into {{\"CSA\" = pi r l}}.",
        ],
        explanation:
          "Curved surface area = {{pi * 7 * 10 = 70pi cm^2}}. Adding the circular base {{49pi}} gives the total surface area {{119pi cm^2}} rather than the curved surface area only, and using {{2pi r l}} wrongly doubles it to {{140pi cm^2}}.",
      },
      {
        id: "surface-area-volume-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "area-volume-units",
        question:
          "A garden koi pond holds {{9,200 \"litres\"}} of water. What is its volume in {{m^3}}?",
        options: ["{{92 m^3}}", "{{0.92 m^3}}", "{{9.2 m^3}}", "{{0.0092 m^3}}"],
        answerIndex: 2,
        hints: [
          "Recall {{1 m^3 = 1,000 \"litres\"}}.",
          "Convert from litres to the bigger unit {{m^3}} by dividing by {{1,000}}.",
        ],
        explanation:
          "Since {{1 m^3 = 1,000 \"litres\"}}, dividing by {{1,000}} gives {{9,200 ÷ 1,000 = 9.2 m^3}}. Dividing by {{1,000,000}} (confusing litres with {{cm^3}}) wrongly gives {{0.0092 m^3}}, and dividing by {{100}} gives {{92 m^3}}.",
      },
      {
        id: "surface-area-volume-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        question:
          "A digital scale **truncates** a parcel's mass {{m}} to {{4.6 kg}} (1 decimal place). What is the error interval for {{m}}?",
        options: [
          "{{4.55 <= m < 4.65}}",
          "{{4.5 <= m < 4.6}}",
          "{{4.6 <= m <= 4.69}}",
          "{{4.6 <= m < 4.7}}",
        ],
        answerIndex: 3,
        hints: [
          "Truncating to 1 d.p. drops every digit after the tenths place without rounding.",
          "Any value from {{4.6}} right up to (but excluding) {{4.7}} truncates to {{4.6}}.",
        ],
        explanation:
          "Truncation never rounds up, so the true mass must be at least {{4.6 kg}} and strictly less than {{4.7 kg}}: {{4.6 <= m < 4.7}}. The interval {{4.55 <= m < 4.65}} applies to rounding, not truncation.",
      },
      {
        id: "surface-area-volume-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "circle-sectors",
        question:
          "A clock's minute hand is {{6 cm}} long. What exact **area** does it sweep out in {{25}} minutes?",
        options: ["{{5pi cm^2}}", "{{15pi cm^2}}", "{{18pi cm^2}}", "{{30pi cm^2}}"],
        answerIndex: 1,
        hints: [
          "A full revolution of the minute hand takes {{60}} minutes, so {{25}} minutes is the fraction {{25/60 = 5/12}}.",
          "Multiply {{5/12}} by the full circle area {{pi * 6^2}}.",
        ],
        explanation:
          "In {{25}} minutes the hand sweeps {{25/60 = 5/12}} of a full turn ({{150°}}), giving area {{(5/12) * pi * 6^2 = 15pi cm^2}}. Using circumference {{2pi r}} wrongly computes the tip's arc distance {{5pi cm}}.",
      },
      {
        id: "surface-area-volume-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A hollow metal tube is open at **both** ends. It has **diameter** {{10 cm}} and length {{18 cm}}. What is its exact **external** surface area?",
        options: ["{{180pi cm^2}}", "{{230pi cm^2}}", "{{360pi cm^2}}", "{{450pi cm^2}}"],
        answerIndex: 0,
        hints: [
          "Open at both ends means there are **no** circular end caps—only the curved wall.",
          "Use {{2pi r h = pi d h}} with {{d = 10 cm}} and {{h = 18 cm}}.",
        ],
        explanation:
          "With no circular ends, external surface area = {{pi d h = pi * 10 * 18 = 180pi cm^2}}. Adding two circular ends wrongly gives {{230pi cm^2}}, while plugging diameter {{10}} into {{2pi r h}} doubles the answer to {{360pi cm^2}}.",
      },
      {
        id: "surface-area-volume-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A square-based cuboid has volume {{441 cm^3}} and height {{9 cm}}. What is the side length of its square base?",
        options: ["{{49 cm}}", "{{24.5 cm}}", "{{7 cm}}", "{{14 cm}}"],
        answerIndex: 2,
        hints: [
          "Let the square base have side {{x cm}}, so {{x^2 * 9 = 441}}.",
          "Divide {{441}} by {{9}} to find {{x^2}}, then take the square root.",
        ],
        explanation:
          "Base area = {{441 / 9 = 49 cm^2}}, so {{x = sqrt(49) = 7 cm}}. Forgetting to take the square root leaves {{49}}, the base area in {{cm^2}}, while halving {{49}} instead of taking the square root wrongly gives {{24.5 cm}}.",
      },
      {
        id: "surface-area-volume-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question:
          "A pane of architectural glass has area {{0.054 m^2}}. What is its area in {{mm^2}}?",
        options: ["{{54,000 mm^2}}", "{{54 mm^2}}", "{{540 mm^2}}", "{{5,400 mm^2}}"],
        answerIndex: 0,
        hints: [
          "{{1 m = 1,000 mm}}, so square {{1,000}} to get {{1 m^2 = 1,000,000 mm^2}}.",
          "Multiply {{0.054}} by {{1,000,000}}.",
        ],
        explanation:
          "{{1 m^2 = 1,000^2 = 1,000,000 mm^2}}, so {{0.054 * 1,000,000 = 54,000 mm^2}}. Multiplying by the linear factor {{1,000}} wrongly gives {{54 mm^2}}, and multiplying by {{10,000}} (the {{cm^2}} factor) gives {{540 mm^2}}.",
      },
      {
        id: "surface-area-volume-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        question:
          "A height {{h}} is measured as {{0.07 m}} correct to **1 significant figure**. What is the **upper bound** of {{h}}?",
        options: ["{{0.08 m}}", "{{0.074 m}}", "{{0.12 m}}", "{{0.075 m}}"],
        answerIndex: 3,
        hints: [
          "In {{0.07}}, the first significant figure {{7}} sits in the hundredths ({{0.01}}) column.",
          "Add half of {{0.01}} (which is {{0.005}}) to {{0.07}}.",
        ],
        explanation:
          "The rounding unit is {{0.01 m}}, so half-unit = {{0.005 m}} and UB = {{0.07 + 0.005 = 0.075 m}}. Adding {{0.05}} (treating it as 1 d.p.) wrongly gives {{0.12 m}}, and stopping at {{0.074}} excludes values like {{0.0748}}.",
      },
      {
        id: "surface-area-volume-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "circle-sectors",
        question:
          "A decorative steel arch is a circular arc of length {{6pi m}} cut from a circle of **diameter** {{30 m}}. What central angle {{theta}} does the arch subtend?",
        options: ["{{36°}}", "{{72°}}", "{{108°}}", "{{144°}}"],
        answerIndex: 1,
        hints: [
          "Find the full circumference of the circle first: {{C = pi d = 30pi m}}.",
          "Compare {{6pi}} to {{30pi}} to get the fraction of a full {{360°}} turn.",
        ],
        explanation:
          "Full circumference = {{pi * 30 = 30pi m}}, so the arc is {{6pi / 30pi = 1/5}} of the circle, giving {{theta = (1/5) * 360° = 72°}}. Treating the diameter {{30 m}} as the radius doubles the circumference to {{60pi}} and wrongly halves the angle to {{36°}}.",
      },
      {
        id: "surface-area-volume-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A wooden wedge is a triangular prism of length {{14 cm}}. Its right-angled triangular ends have legs {{5 cm}} and {{12 cm}} and hypotenuse {{13 cm}}. What is its **total surface area**?",
        options: ["{{480 cm^2}}", "{{450 cm^2}}", "{{420 cm^2}}", "{{540 cm^2}}"],
        answerIndex: 0,
        hints: [
          "Find the area of **both** triangular ends: {{2 * (1/2) * 5 * 12}}.",
          "Add the three rectangular side faces using cross-section perimeter × length: {{(5 + 12 + 13) * 14}}.",
        ],
        explanation:
          "Two triangular ends = {{2 * 30 = 60 cm^2}} and three rectangular faces = {{30 * 14 = 420 cm^2}}, giving total SA = {{480 cm^2}}. Counting only one end gives {{450 cm^2}}, and omitting both ends gives {{420 cm^2}}.",
      },
      {
        id: "surface-area-volume-m5-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cone has curved surface area {{375pi cm^2}} and base radius {{15 cm}}. What is its **perpendicular height** {{h}}?",
        options: ["{{25 cm}}", "{{10 cm}}", "{{20 cm}}", "{{15 cm}}"],
        answerIndex: 2,
        hints: [
          "Use {{\"CSA\" = pi r l}} to find the slant height {{l}} first: {{15pi l = 375pi}}.",
          "Then use Pythagoras: {{h = sqrt(l^2 - r^2)}}.",
        ],
        explanation:
          "Dividing {{375pi}} by {{15pi}} gives slant height {{l = 25 cm}}. Then perpendicular height {{h = sqrt(25^2 - 15^2) = sqrt(625 - 225) = sqrt(400) = 20 cm}}. Stopping at the slant height gives the trap {{25 cm}}, and subtracting {{25 - 15}} without squaring wrongly gives {{10 cm}}.",
      },
      {
        id: "surface-area-volume-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question:
          "A jeweller casts a silver pendant of volume {{24,000 mm^3}}. What is this volume in **millilitres** ({{ml}})?",
        options: ["{{240 ml}}", "{{2,400 ml}}", "{{2.4 ml}}", "{{24 ml}}"],
        answerIndex: 3,
        hints: [
          "Remember {{1 ml = 1 cm^3}} and {{1 cm^3 = 10^3 = 1,000 mm^3}}.",
          "Divide {{24,000}} by {{1,000}}.",
        ],
        explanation:
          "Because {{1 ml = 1 cm^3 = 1,000 mm^3}}, dividing by {{1,000}} gives {{24,000 ÷ 1,000 = 24 ml}}. Dividing by {{100}} (area factor) wrongly gives {{240 ml}}, and dividing by {{10}} (length factor) gives {{2,400 ml}}.",
      },
      {
        id: "surface-area-volume-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A triangle has side lengths {{6 cm}}, {{8 cm}}, and {{11 cm}}, each measured to the nearest centimetre. What is the **lower bound** of its perimeter?",
        options: ["{{24.5 cm}}", "{{23.5 cm}}", "{{22 cm}}", "{{26.5 cm}}"],
        answerIndex: 1,
        hints: [
          "Find the lower bound of **each** of the three sides by subtracting {{0.5 cm}}.",
          "Add {{5.5 + 7.5 + 10.5}}.",
        ],
        explanation:
          "The three lower bounds are {{5.5 cm}}, {{7.5 cm}}, and {{10.5 cm}}, summing to {{23.5 cm}}. Subtracting {{0.5}} only once from {{25 cm}} wrongly gives {{24.5 cm}}, while {{26.5 cm}} is the upper bound.",
      },
      {
        id: "surface-area-volume-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "circle-sectors",
        question:
          "A curved paper fan is shaped like a {{120°}} sector ring with inner radius {{5 cm}} and outer radius {{11 cm}}. What is its exact **area**?",
        options: ["{{32pi cm^2}}", "{{12pi cm^2}}", "{{96pi cm^2}}", "{{48pi cm^2}}"],
        answerIndex: 0,
        hints: [
          "Subtract the inner sector area from the outer sector area: {{(120/360) * pi * (11^2 - 5^2)}}.",
          "Remember to square first before subtracting: {{121 - 25 = 96}}.",
        ],
        explanation:
          "{{(1/3) * pi * (11^2 - 5^2) = (1/3) * pi * (121 - 25) = (1/3) * 96pi = 32pi cm^2}}. Computing {{(1/3) * pi * (11 - 5)^2}} wrongly yields {{12pi cm^2}}, and forgetting {{1/3}} gives the full ring area {{96pi cm^2}}.",
      },
      {
        id: "surface-area-volume-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "prisms-cylinders",
        question:
          "If you **double** the radius of a cylinder while keeping its height unchanged, what happens to its **volume**?",
        options: [
          "It is multiplied by {{2}}",
          "It is multiplied by {{8}}",
          "It is multiplied by {{4}}",
          "It is multiplied by {{6}}",
        ],
        answerIndex: 2,
        hints: [
          "Replace {{r}} with {{2r}} in the volume formula {{V = pi r^2 h}}.",
          "Carefully simplify {{(2r)^2}}.",
        ],
        explanation:
          "Substituting {{2r}} gives {{V_\"new\" = pi (2r)^2 h = 4 pi r^2 h}}, so the volume is multiplied by {{4}}. Answering {{2}} forgets that {{r}} is squared, while {{8}} assumes the height was also doubled.",
      },
      {
        id: "surface-area-volume-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "The curved surface of a cone with base radius {{6 cm}} and slant height {{15 cm}} is cut along a slant edge and laid flat to form a circle sector. What is the **central angle** of this sector?",
        options: ["{{72°}}", "{{144°}}", "{{180°}}", "{{216°}}"],
        answerIndex: 1,
        hints: [
          "When unrolled, the sector has radius {{15 cm}} and arc length equal to the cone's base circumference {{2 * pi * 6}}.",
          "Set {{(theta/360) * 2 * pi * 15 = 12pi}} and solve for {{theta}}.",
        ],
        explanation:
          "Full circle circumference of radius {{15 cm}} is {{30pi cm}} and the sector arc is {{12pi cm}}, so the fraction is {{12/30 = 2/5}} and {{theta = (2/5) * 360° = 144°}}. Finding the missing gap {{360° - 144°}} wrongly gives {{216°}}.",
      },
      {
        id: "surface-area-volume-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "area-volume-units",
        question:
          "A cuboid water cistern has base {{1.5 m}} by {{80 cm}} and holds {{720 \"litres\"}} when full. What is its **depth** in centimetres?",
        options: ["{{6 cm}}", "{{120 cm}}", "{{90 cm}}", "{{60 cm}}"],
        answerIndex: 3,
        hints: [
          "Convert everything to centimetres: base = {{150 cm * 80 cm}} and volume = {{720,000 cm^3}}.",
          "Divide the volume {{720,000}} by the base area {{12,000}}.",
        ],
        explanation:
          "Base area = {{150 * 80 = 12,000 cm^2}} and capacity = {{720 * 1,000 = 720,000 cm^3}}, so depth = {{720,000 ÷ 12,000 = 60 cm}}. Dropping a zero while converting litres to {{cm^3}} wrongly produces {{6 cm}}.",
      },
      {
        id: "surface-area-volume-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A car travels {{240 km}} (to the nearest {{10 km}}) using {{20 \"litres\"}} of fuel (to the nearest litre). Which calculation gives the **upper bound** of its fuel efficiency in km per litre?",
        options: [
          "{{245 / 20.5}}",
          "{{235 / 19.5}}",
          "{{245 / 19.5}}",
          "{{250 / 19}}",
        ],
        answerIndex: 2,
        hints: [
          "Fuel efficiency is {{distance / fuel}}.",
          "To maximise a quotient, divide the **upper bound** of the numerator by the **lower bound** of the denominator.",
        ],
        explanation:
          "Distance UB = {{240 + 5 = 245 km}} and fuel LB = {{20 - 0.5 = 19.5 \"litres\"}}, so the upper bound is {{245 / 19.5}}. Dividing {{UB / UB}} ({{245 / 20.5}}) fails to maximise the quotient, and {{250 / 19}} forgets to halve the rounding units.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6 — Compound Solids, Multi-Step Problems & Bounds
  // =========================================================================
  {
    id: "surface-area-volume-m6",
    title: "MCQ Paper 6 — Compound Solids, Multi-Step Problems & Bounds",
    questions: [
      {
        id: "surface-area-volume-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "circle-sectors",
        question:
          "A circular coaster of radius {{6 cm}} has a {{120°}} wedge cut out of it. What is the exact **area** of the remaining coaster?",
        options: ["{{8pi cm^2}}", "{{12pi cm^2}}", "{{36pi cm^2}}", "{{24pi cm^2}}"],
        answerIndex: 3,
        hints: [
          "The remaining reflex sector has central angle {{360° - 120° = 240°}}.",
          "Simplify {{240/360 = 2/3}}, then multiply by the full circle area {{pi * 6^2}}.",
        ],
        explanation:
          "The remaining angle is {{360° - 120° = 240°}}, which is {{240/360 = 2/3}} of the circle, giving area {{(2/3) * pi * 6^2 = 24pi cm^2}}. Finding the removed {{120°}} wedge wrongly gives {{12pi cm^2}}, while {{8pi}} is the remaining arc length.",
      },
      {
        id: "surface-area-volume-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "prisms-cylinders",
        question:
          "A prism has cross-sectional area {{42 cm^2}}, cross-section perimeter {{28 cm}}, and length {{10 cm}}. What is its **total surface area**?",
        options: ["{{322 cm^2}}", "{{364 cm^2}}", "{{420 cm^2}}", "{{280 cm^2}}"],
        answerIndex: 1,
        hints: [
          "Use the prism shortcut: {{\"Total SA\" = 2 * (\"cross-section area\") + (\"perimeter\") * \"length\"}}.",
          "Evaluate {{2(42) + 28(10)}}.",
        ],
        explanation:
          "Two identical ends = {{2 * 42 = 84 cm^2}} and lateral side faces = {{28 * 10 = 280 cm^2}}, giving {{364 cm^2}}. Counting only one end face gives {{322 cm^2}}, while {{420}} is the prism's volume.",
      },
      {
        id: "surface-area-volume-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "area-volume-units",
        question:
          "A medical syringe contains {{2.5 ml}} of saline solution. What is this volume in {{mm^3}}?",
        options: ["{{25 mm^3}}", "{{250 mm^3}}", "{{2,500 mm^3}}", "{{25,000 mm^3}}"],
        answerIndex: 2,
        hints: [
          "First recall {{1 ml = 1 cm^3}}, so {{2.5 ml = 2.5 cm^3}}.",
          "Convert {{cm^3}} to {{mm^3}} by multiplying by {{10^3 = 1,000}}.",
        ],
        explanation:
          "{{2.5 ml = 2.5 cm^3}}, and since {{1 cm^3 = 10^3 = 1,000 mm^3}}, multiplying gives {{2.5 * 1,000 = 2,500 mm^3}}. Multiplying by {{100}} (area factor) wrongly gives {{250 mm^3}}, and multiplying by {{10}} (length factor) gives {{25 mm^3}}.",
      },
      {
        id: "surface-area-volume-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A solid cone has base **diameter** {{14 cm}} and slant height {{25 cm}}. What is its **perpendicular height**?",
        options: ["{{24 cm}}", "{{18 cm}}", "{{20.7 cm}}", "{{11 cm}}"],
        answerIndex: 0,
        hints: [
          "Halve the diameter first: {{r = 7 cm}}.",
          "Use Pythagoras: {{h = sqrt(25^2 - 7^2)}}.",
        ],
        explanation:
          "With {{r = 7 cm}}, {{h = sqrt(625 - 49) = sqrt(576) = 24 cm}}. Simply subtracting {{25 - 7}} without squaring wrongly gives {{18 cm}}, and forgetting to halve the diameter gives {{sqrt(25^2 - 14^2) ~= 20.7 cm}}.",
      },
      {
        id: "surface-area-volume-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        question:
          "A bridge's load capacity is **truncated** to {{12 \"tonnes\"}} (the nearest integer below). Which error interval describes the true capacity {{M}}?",
        options: [
          "{{11.5 <= M < 12.5}}",
          "{{12 <= M < 13}}",
          "{{11 <= M < 12}}",
          "{{12 <= M <= 12.9}}",
        ],
        answerIndex: 1,
        hints: [
          "Truncating to a whole number removes the decimal part completely.",
          "Any value from {{12}} up to (but not reaching) {{13}} truncates to {{12}}.",
        ],
        explanation:
          "Every value from {{12}} up to (but excluding) {{13}} has whole-number part {{12}}, giving {{12 <= M < 13}}. Writing {{11.5 <= M < 12.5}} confuses truncation with rounding, and {{<= 12.9}} misses values like {{12.95}}.",
      },
      {
        id: "surface-area-volume-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "circle-sectors",
        question:
          "A semicircular window has exact area {{18pi cm^2}}. What is its exact **total perimeter**?",
        options: ["{{6pi cm}}", "{{12pi + 12 cm}}", "{{6pi + 6 cm}}", "{{6pi + 12 cm}}"],
        answerIndex: 3,
        hints: [
          "Set {{(1/2) pi r^2 = 18pi}} to find the radius {{r}} first.",
          "Semicircle perimeter = curved arc {{pi r}} + straight diameter {{2r}}.",
        ],
        explanation:
          "{{(1/2) pi r^2 = 18pi}} gives {{r^2 = 36}}, so {{r = 6 cm}}. Then curved arc = {{6pi cm}} and straight diameter = {{12 cm}}, giving {{6pi + 12 cm}}. Stopping at {{6pi}} omits the straight edge, and {{12pi + 12}} uses a full circumference.",
      },
      {
        id: "surface-area-volume-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        question:
          "A house-shaped prism of length {{10 cm}} has a cross-section made of a {{6 cm * 4 cm}} rectangle topped by a triangle of base {{6 cm}} and height {{3 cm}}. What is its **volume**?",
        options: ["{{420 cm^3}}", "{{240 cm^3}}", "{{330 cm^3}}", "{{165 cm^3}}"],
        answerIndex: 2,
        hints: [
          "Split the cross-section into the rectangle ({{6 * 4}}) plus the roof triangle ({{(1/2) * 6 * 3}}).",
          "Multiply the total cross-sectional area by the length {{10 cm}}.",
        ],
        explanation:
          "Cross-sectional area = {{24 + (1/2)(6)(3) = 24 + 9 = 33 cm^2}}, so Volume = {{33 * 10 = 330 cm^3}}. Forgetting the {{1/2}} in the triangular roof inflates the cross-section to {{42 cm^2}} and gives {{420 cm^3}}.",
      },
      {
        id: "surface-area-volume-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        question:
          "A cone has volume {{147pi cm^3}} and perpendicular height {{9 cm}}. What is its base **diameter**?",
        options: ["{{14 cm}}", "{{7 cm}}", "{{49 cm}}", "{{28 cm}}"],
        answerIndex: 0,
        hints: [
          "Substitute into {{(1/3) pi r^2 * 9 = 147pi}} to find the radius {{r}} first.",
          "Remember the question asks for the **diameter** ({{2r}}), not the radius!",
        ],
        explanation:
          "{{3pi r^2 = 147pi}} gives {{r^2 = 49}}, so {{r = 7 cm}} and diameter = {{2 * 7 = 14 cm}}. Stopping at the radius leaves the classic trap {{7 cm}}, and stopping before taking the square root leaves {{49 cm}}.",
      },
      {
        id: "surface-area-volume-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "area-volume-units",
        question:
          "A rectangular garden path measures {{12 m}} long and {{75 cm}} wide. What is its **area** in {{m^2}}?",
        options: ["{{900 m^2}}", "{{90 m^2}}", "{{0.9 m^2}}", "{{9 m^2}}"],
        answerIndex: 3,
        hints: [
          "Convert {{75 cm}} into metres first: {{75 / 100 = 0.75 m}}.",
          "Multiply {{12 * 0.75}}.",
        ],
        explanation:
          "With width {{0.75 m}}, Area = {{12 * 0.75 = 9 m^2}}. Multiplying {{12 * 75}} without converting centimetres to metres produces the common error {{900 m^2}}.",
      },
      {
        id: "surface-area-volume-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        question:
          "A chemist measures a volume {{V}} as {{0.045 \"litres\"}} correct to **3 decimal places**. What is the **lower bound** of {{V}}?",
        options: [
          "{{0.044 \"litres\"}}",
          "{{0.0445 \"litres\"}}",
          "{{0.040 \"litres\"}}",
          "{{0.0455 \"litres\"}}",
        ],
        answerIndex: 1,
        hints: [
          "3 decimal places means the rounding unit is {{0.001 \"litres\"}}.",
          "Subtract half of {{0.001}} (which is {{0.0005}}) from {{0.045}}.",
        ],
        explanation:
          "Half of {{0.001}} is {{0.0005}}, so LB = {{0.045 - 0.0005 = 0.0445 \"litres\"}}. Subtracting the full unit {{0.001}} wrongly gives {{0.044}}, while adding {{0.0005}} gives the upper bound {{0.0455}}.",
      },
      {
        id: "surface-area-volume-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "circle-sectors",
        question:
          "A curved running-track lane forms a {{180°}} semicircular ring between inner radius {{10 m}} and outer radius {{14 m}}. What is its exact **total perimeter**?",
        options: ["{{24pi + 8 m}}", "{{24pi m}}", "{{24pi + 4 m}}", "{{48pi + 8 m}}"],
        answerIndex: 0,
        hints: [
          "Find both curved semicircular arcs: outer arc {{pi * 14}} and inner arc {{pi * 10}}.",
          "Add the **two** straight lane-width ends, each of length {{14 - 10 = 4 m}}.",
        ],
        explanation:
          "Outer arc = {{14pi m}}, inner arc = {{10pi m}}, and two straight ends = {{2(14 - 10) = 8 m}}, giving {{24pi + 8 m}}. Forgetting the two straight ends leaves {{24pi m}}, and using full circumferences instead of semicircles wrongly gives {{48pi + 8 m}}.",
      },
      {
        id: "surface-area-volume-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "prisms-cylinders",
        question:
          "A solid half-cylinder has radius {{4 cm}} and length {{10 cm}}. What is its exact **total surface area**?",
        options: [
          "{{56pi cm^2}}",
          "{{56pi + 40 cm^2}}",
          "{{56pi + 80 cm^2}}",
          "{{72pi + 80 cm^2}}",
        ],
        answerIndex: 2,
        hints: [
          "The two semicircular ends combine to make **one** full circle ({{pi * 4^2}}), and the curved top is half a cylinder wall ({{pi * 4 * 10}}).",
          "Do not forget the flat rectangular underside of width equal to the **diameter** ({{8 cm}}) and length {{10 cm}}!",
        ],
        explanation:
          "Two semicircular ends = {{16pi cm^2}}, half curved wall = {{40pi cm^2}}, and flat rectangular face = {{8 * 10 = 80 cm^2}}, totalling {{56pi + 80 cm^2}}. Omitting the flat rectangle leaves {{56pi}}, and using radius {{4}} instead of diameter {{8}} wrongly gives {{56pi + 40}}.",
      },
      {
        id: "surface-area-volume-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "A solid toy rocket consists of a cylinder of radius {{5 cm}} and height {{10 cm}} topped by a cone of base radius {{5 cm}} and perpendicular height {{12 cm}}. What is its exact **total volume**?",
        options: ["{{550pi cm^3}}", "{{350pi cm^3}}", "{{300pi cm^3}}", "{{150pi cm^3}}"],
        answerIndex: 1,
        hints: [
          "Calculate the cylinder volume {{pi * 5^2 * 10}} and the cone volume {{(1/3) * pi * 5^2 * 12}} separately.",
          "Add the two volumes together.",
        ],
        explanation:
          "Cylinder volume = {{250pi cm^3}} and cone volume = {{(1/3) * 25 * 12pi = 100pi cm^3}}, so total volume = {{350pi cm^3}}. Forgetting the {{1/3}} factor in the cone inflates the sum to {{550pi cm^3}}, while subtracting instead of adding gives {{150pi cm^3}}.",
      },
      {
        id: "surface-area-volume-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        question:
          "Water from a completely full cone of radius {{6 cm}} and perpendicular height {{12 cm}} is poured into an empty cylinder of radius {{4 cm}}. How deep is the water in the cylinder?",
        options: ["{{9 cm}}", "{{27 cm}}", "{{6 cm}}", "{{18 cm}}"],
        answerIndex: 0,
        hints: [
          "Find the exact volume of water in the cone: {{(1/3) * pi * 6^2 * 12}}.",
          "Set {{pi * 4^2 * h = 144pi}} and solve for the water depth {{h}}.",
        ],
        explanation:
          "Water volume = {{(1/3) * pi * 36 * 12 = 144pi cm^3}}. In the cylinder, {{16pi h = 144pi}} gives {{h = 9 cm}}. Omitting the {{1/3}} in the cone volume wrongly triples the depth to {{27 cm}}.",
      },
      {
        id: "surface-area-volume-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "area-volume-units",
        question:
          "A cuboid block measures {{1.2 m}} by {{50 cm}} by {{30 cm}}. How many solid {{10 cm}} cubes can be cut from it?",
        options: ["{{1,800}}", "{{18}}", "{{180}}", "{{18,000}}"],
        answerIndex: 2,
        hints: [
          "Convert {{1.2 m}} into {{120 cm}} so all lengths are in centimetres.",
          "Divide the cuboid volume by one cube's volume ({{10^3 = 1,000 cm^3}}), or count cubes along each edge: {{12 * 5 * 3}}.",
        ],
        explanation:
          "With dimensions {{120 cm * 50 cm * 30 cm}}, the number of {{10 cm}} cubes is {{12 * 5 * 3 = 180}} (or {{180,000 ÷ 1,000 = 180}}). Dividing by {{100}} instead of {{10^3 = 1,000}} wrongly gives {{1,800}}.",
      },
      {
        id: "surface-area-volume-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A rectangle has area {{60 cm^2}} (to the nearest {{10 cm^2}}) and length {{8 cm}} (to the nearest centimetre). What is the **lower bound** of its width, correct to 2 decimal places?",
        options: ["{{7.33 cm}}", "{{7.65 cm}}", "{{8.67 cm}}", "{{6.47 cm}}"],
        answerIndex: 3,
        hints: [
          "Width = area ÷ length. To **minimise** a quotient, divide the lower bound of area by the **upper bound** of length.",
          "Compute {{55 / 8.5}}.",
        ],
        explanation:
          "Area LB = {{55 cm^2}} and length UB = {{8.5 cm}}, so width LB = {{55 / 8.5 = 6.4705... ~= 6.47 cm}}. Dividing {{LB / LB}} ({{55 / 7.5}}) wrongly gives {{7.33 cm}}, while {{8.67 cm}} is the upper bound.",
      },
      {
        id: "surface-area-volume-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "circle-sectors",
        question:
          "Two sectors have the **same area**. Sector P has radius {{6 cm}} and central angle {{100°}}. Sector Q has radius {{10 cm}}. What is the central angle of Sector Q?",
        options: ["{{36°}}", "{{60°}}", "{{40°}}", "{{50°}}"],
        answerIndex: 0,
        hints: [
          "Write {{(100/360) * pi * 6^2 = (theta/360) * pi * 10^2}}.",
          "Cancel {{pi / 360}} from both sides and solve {{100 * 36 = 100 * theta}}.",
        ],
        explanation:
          "Equating areas gives {{100 * 6^2 = theta * 10^2}}, so {{3,600 = 100theta}} and {{theta = 36°}}. Scaling linearly with {{6 / 10}} instead of squaring the radii wrongly produces {{60°}}.",
      },
      {
        id: "surface-area-volume-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "prisms-cylinders",
        question:
          "A cuboid of dimensions {{10 cm}} by {{8 cm}} by {{6 cm}} has a square tunnel of cross-section {{3 cm * 3 cm}} cut straight through its {{10 cm}} length. What is the **volume** of the remaining solid?",
        options: ["{{471 cm^3}}", "{{453 cm^3}}", "{{390 cm^3}}", "{{570 cm^3}}"],
        answerIndex: 2,
        hints: [
          "Subtract the volume of the removed tunnel ({{3 * 3 * 10}}) from the full cuboid volume ({{10 * 8 * 6}}).",
          "Equivalently, multiply the remaining cross-section ({{48 - 9}}) by the length {{10 cm}}.",
        ],
        explanation:
          "Full cuboid = {{480 cm^3}} and tunnel = {{3 * 3 * 10 = 90 cm^3}}, leaving {{480 - 90 = 390 cm^3}}. Subtracting only the cross-sectional area {{9}} gives {{471 cm^3}}, while adding instead of subtracting gives {{570 cm^3}}.",
      },
      {
        id: "surface-area-volume-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "area-volume-units",
        question:
          "A wall of area {{18 m^2}} is painted with a coat of paint {{0.2 mm}} thick. What volume of paint, in **litres**, is used?",
        options: ["{{36 \"litres\"}}", "{{3.6 \"litres\"}}", "{{0.36 \"litres\"}}", "{{360 \"litres\"}}"],
        answerIndex: 1,
        hints: [
          "Convert both measurements to centimetres (or both to metres): {{18 m^2 = 180,000 cm^2}} and {{0.2 mm = 0.02 cm}}.",
          "Find the volume in {{cm^3}}, then divide by {{1,000}} to convert to litres.",
        ],
        explanation:
          "In centimetres, Volume = {{180,000 * 0.02 = 3,600 cm^3}}, which is {{3,600 ÷ 1,000 = 3.6 \"litres\"}} (or in metres: {{18 * 0.0002 = 0.0036 m^3 = 3.6 \"litres\"}}). Misplacing a decimal point when converting {{mm}} to {{m}} or {{cm}} leads to {{36}} or {{0.36}} litres.",
      },
      {
        id: "surface-area-volume-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        question:
          "A solid metal block has mass {{540 g}} (to the nearest {{10 g}}) and volume {{60 cm^3}} (to the nearest {{5 cm^3}}). Using {{\"density\" = \"mass\" / \"volume\"}}, what is the **upper bound** of its density, correct to 2 decimal places?",
        options: ["{{8.72}} g/cm³", "{{9.16}} g/cm³", "{{8.56}} g/cm³", "{{9.48}} g/cm³"],
        answerIndex: 3,
        hints: [
          "To maximise density, divide the **upper bound** of mass ({{545 g}}) by the **lower bound** of volume.",
          "Since volume is rounded to the nearest {{5 cm^3}}, its half-unit is {{2.5 cm^3}}, giving {{V_\"LB\" = 57.5 cm^3}}.",
        ],
        explanation:
          "Mass UB = {{545 g}} and volume LB = {{60 - 2.5 = 57.5 cm^3}}, so upper bound of density = {{545 / 57.5 = 9.478... ~= 9.48}} g/cm³. Dividing {{UB / UB}} ({{545 / 62.5}}) wrongly yields {{8.72}}, and treating volume as nearest {{1 cm^3}} ({{545 / 59.5}}) wrongly gives {{9.16}}.",
      },
    ],
  },
];
