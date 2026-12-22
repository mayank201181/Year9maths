import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — Show That, Spot the Error & Exact Reasoning
  // ===========================================================================
  {
    id: "surface-area-volume-p3",
    title: "Written Paper 3 — Show That, Spot the Error & Exact Reasoning",
    questions: [
      {
        id: "surface-area-volume-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "circle-sectors",
        marks: 3,
        question:
          "A sector of a circle has radius {{18 cm}} and central angle {{100°}}. Show clearly how to find its exact **arc length** and its exact **total perimeter** in terms of {{pi}}, and explain why the perimeter cannot be simplified to a single multiple of {{pi}}.",
        hints: [
          "Simplify the fraction {{100/360}} first, then multiply by the full circumference {{2 * pi * 18}}.",
          "Add both straight radii ({{2 * 18}}) to close the shape, and think about whether a {{pi}}-term and a plain number are like terms.",
        ],
        modelAnswer:
          "First simplify {{100/360 = 5/18}}. The exact arc length is {{(5/18) * 2 * pi * 18 = 10pi cm}}. Adding both straight radii ({{18 + 18 = 36 cm}}) gives the exact total perimeter {{10pi + 36 cm}}. This cannot be combined into a single multiple of {{pi}} because {{10pi}} (an irrational number) and {{36}} (a rational constant) are unlike terms.",
        markScheme: [
          {
            point: "Calculates the exact arc length {{10pi cm}}",
            keywords: ["10pi", "10π", "10 pi"],
          },
          {
            point: "Adds both straight radii ({{36 cm}}) to give exact perimeter {{10pi + 36 cm}}",
            keywords: ["10pi + 36", "10π + 36", "36 + 10pi", "36 + 10π"],
          },
          {
            point: "Explains that {{10pi}} and {{36}} are unlike terms and cannot be combined",
            keywords: ["unlike terms", "not like terms", "irrational", "cannot be combined"],
          },
        ],
        commonError:
          "Adding unlike terms to write {{46pi cm}}, or stopping after finding the arc length {{10pi cm}} and forgetting {{+ 36}}.",
      },
      {
        id: "surface-area-volume-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "prisms-cylinders",
        marks: 3,
        question:
          "Maya calculates the volume of a triangular prism of length {{15 cm}} whose triangular cross-section has base {{10 cm}}, slanted side {{13 cm}}, and perpendicular height {{12 cm}}. She writes {{V = 10 * 13 * 15 = 1,950 cm^3}}. Identify **both** errors Maya made and calculate the correct volume.",
        hints: [
          "Check which height should be used in the triangle area formula: perpendicular height or slanted side?",
          "Check what fraction is missing from Maya's cross-sectional area calculation.",
        ],
        modelAnswer:
          "Maya made two errors: first, she multiplied by the sloping edge ({{13 cm}}) rather than using the vertical height ({{12 cm}}) to find the triangle's area; second, she omitted the factor of {{1/2}}. The correct triangular cross-sectional area is {{(1/2) * 10 * 12 = 60 cm^2}}, giving a correct volume of {{60 * 15 = 900 cm^3}}.",
        markScheme: [
          {
            point: "Identifies that Maya used the slanted side {{13 cm}} instead of the perpendicular height {{12 cm}}",
            keywords: ["sloping edge", "rather than", "instead of", "wrong height", "not 13"],
          },
          {
            point: "Identifies that Maya forgot the {{1/2}} in the triangle area formula (giving {{60 cm^2}})",
            keywords: ["1/2", "half", "halve", "60"],
          },
          {
            point: "Calculates the correct volume {{900 cm^3}}",
            keywords: ["900"],
          },
        ],
        commonError:
          "Spotting only the missing {{1/2}} and still multiplying by the slanted side {{13}} (getting {{975 cm^3}}).",
      },
      {
        id: "surface-area-volume-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "area-volume-units",
        marks: 3,
        question:
          "Liam claims that because {{1 m = 100 cm}}, a carpet of area {{4.2 m^2}} must equal {{420 cm^2}}. Explain clearly why Liam's reasoning is wrong using the area of a {{1 m * 1 m}} square, and find the correct area in {{cm^2}}.",
        hints: [
          "Write {{1 m^2}} as {{(1 m) * (1 m)}} and replace **each** {{1 m}} with {{100 cm}}.",
          "Multiply {{4.2}} by the squared scale factor {{100^2}}.",
        ],
        modelAnswer:
          "A {{1 m * 1 m}} square measures {{100 cm * 100 cm = 10,000 cm^2}}, so area scales by {{100^2 = 10,000}} rather than {{100}} because both dimensions (length and width) must be converted from metres to centimetres. Therefore the correct area is {{4.2 * 10,000 = 42,000 cm^2}}.",
        markScheme: [
          {
            point: "Shows {{1 m^2 = 100 cm * 100 cm = 10,000 cm^2}} (squares the linear factor)",
            keywords: ["10,000", "10000", "100^2", "100²"],
          },
          {
            point: "Explains that both length and width (two dimensions) must be converted",
            keywords: ["length and width", "both dimensions", "two dimensions", "square the"],
          },
          {
            point: "Calculates the correct area {{42,000 cm^2}}",
            keywords: ["42,000", "42000"],
          },
        ],
        commonError:
          "Multiplying by {{1,000}} instead of {{10,000}} to give {{4,200 cm^2}}.",
      },
      {
        id: "surface-area-volume-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        marks: 4,
        question:
          "An **open-topped** cylindrical rainwater drum has **diameter** {{60 cm}} and height {{100 cm}}. Showing every step clearly, find (a) its exact external surface area in {{cm^2}} in terms of {{pi}}, and (b) its exact external surface area in {{m^2}} in terms of {{pi}}.",
        hints: [
          "Halve the diameter first to get {{r = 30 cm}}.",
          "An open-topped cylinder has only **one** circular base plus its curved wall: {{pi r^2 + 2pi r h}}.",
          "To convert {{cm^2}} to {{m^2}}, divide by {{100^2 = 10,000}}.",
        ],
        modelAnswer:
          "The radius is {{r = 60 / 2 = 30 cm}}. Because the drum is open-topped, it has one circular base of area {{pi * 30^2 = 900pi cm^2}} and a curved wall of area {{2 * pi * 30 * 100 = 6,000pi cm^2}}. (a) Total external surface area = {{900pi + 6,000pi = 6,900pi cm^2}}. (b) Since {{1 m^2 = 10,000 cm^2}}, dividing by {{10,000}} gives {{6,900pi ÷ 10,000 = 0.69pi m^2}}.",
        markScheme: [
          {
            point: "Halves diameter to {{r = 30 cm}} and finds single circular base {{900pi cm^2}}",
            keywords: ["900pi", "900π", "900 pi"],
          },
          {
            point: "Finds curved wall area {{6,000pi cm^2}} (or {{0.6pi m^2}})",
            keywords: ["6,000pi", "6000pi", "6,000π", "6000π", "0.6pi"],
          },
          {
            point: "Sums base and wall to obtain {{6,900pi cm^2}}",
            keywords: ["6,900pi", "6900pi", "6,900π", "6900π"],
          },
          {
            point: "Divides by {{10,000}} to convert accurately to {{0.69pi m^2}}",
            keywords: ["0.69pi", "0.69π", "69/100", "69pi/100"],
          },
        ],
        commonError:
          "Including a second circular lid ({{7,800pi cm^2}}) or dividing by {{100}} instead of {{10,000}} when converting to {{m^2}}.",
      },
      {
        id: "surface-area-volume-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        marks: 4,
        question:
          "A **solid** decorative cone has base radius {{12 cm}} and perpendicular height {{16 cm}}. Showing all working, find (a) its exact volume in terms of {{pi}}, and (b) its exact **total surface area** in terms of {{pi}}.",
        hints: [
          "For part (a), use {{V = (1/3) pi r^2 h}} with the perpendicular height {{16 cm}}.",
          "For part (b), use Pythagoras {{l = sqrt(12^2 + 16^2)}} to find the slant height {{l}} first.",
          "A **solid** cone includes both its circular base {{pi r^2}} and its curved surface {{pi r l}}.",
        ],
        modelAnswer:
          "(a) Volume = {{(1/3) * pi * 12^2 * 16 = (1/3) * 144 * 16pi = 48 * 16pi = 768pi cm^3}}. (b) By Pythagoras, slant height {{l = sqrt(12^2 + 16^2) = sqrt(144 + 256) = sqrt(400) = 20 cm}}. Circular base = {{pi * 12^2 = 144pi cm^2}} and curved surface area = {{pi * 12 * 20 = 240pi cm^2}}, so total surface area = {{144pi + 240pi = 384pi cm^2}}.",
        markScheme: [
          {
            point: "Calculates exact cone volume {{768pi cm^3}} using {{(1/3) pi r^2 h}}",
            keywords: ["768pi", "768π", "768 pi"],
          },
          {
            point: "Uses Pythagoras to find slant height {{l = 20 cm}}",
            keywords: ["20 cm", "= 20", "sqrt(400)", "l = 20"],
          },
          {
            point: "Calculates curved surface area {{240pi cm^2}} using slant height {{20 cm}}",
            keywords: ["240pi", "240π", "240 pi"],
          },
          {
            point: "Adds circular base {{144pi cm^2}} to reach total surface area {{384pi cm^2}}",
            keywords: ["384pi", "384π", "384 pi"],
          },
        ],
        commonError:
          "Using perpendicular height {{16 cm}} in {{\"CSA\" = pi r l}} (giving {{192pi}} instead of {{240pi}}), or omitting the circular base {{144pi}}.",
      },
      {
        id: "surface-area-volume-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        marks: 3,
        question:
          "An athlete's long jump distance {{d}} is printed on a scoreboard as {{6.4 m}}. Compare the error interval for {{d}} if {{6.4 m}} was **rounded** to 1 decimal place versus if it was **truncated** to 1 decimal place, explaining why the two intervals differ.",
        hints: [
          "For rounding to 1 d.p., subtract and add half of {{0.1 m}} ({{0.05 m}}).",
          "For truncation to 1 d.p., digits after the tenths column are simply chopped off without ever rounding up.",
        ],
        modelAnswer:
          "If rounded to 1 decimal place, half of the rounding unit {{0.1 m}} is {{0.05 m}}, giving {{6.35 <= d < 6.45}}. If truncated to 1 decimal place, digits after the tenths place are chopped off without rounding up, so any distance from {{6.4 m}} up to (but excluding) {{6.5 m}} gives {{6.4 <= d < 6.5}}. They differ because rounding centres symmetrically around {{6.4}} (allowing values down to {{6.35}} to round up), whereas truncation never rounds up so the true value cannot be below {{6.4}}.",
        markScheme: [
          {
            point: "States the rounded error interval {{6.35 <= d < 6.45}}",
            keywords: ["6.35", "6.45"],
          },
          {
            point: "States the truncated error interval {{6.4 <= d < 6.5}}",
            keywords: ["6.5", "6.4 <= d < 6.5", "6.4 ≤ d < 6.5"],
          },
          {
            point: "Explains the difference: truncation chops digits / never rounds up while rounding allows {{+- 0.05}}",
            keywords: ["chops", "chopped", "never rounds up", "without rounding", "0.05"],
          },
        ],
        commonError:
          "Writing {{6.35 <= d < 6.45}} for both, or writing {{6.4 <= d <= 6.49}} for the truncated interval.",
      },
      {
        id: "surface-area-volume-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "circle-sectors",
        marks: 4,
        question:
          "A curved glass arch is shaped like a {{90°}} sector ring with inner radius {{4 m}} and outer radius {{10 m}}. Showing all steps, calculate (a) its exact **area** in terms of {{pi}}, and (b) its exact **total perimeter** in terms of {{pi}}.",
        hints: [
          "For part (a), subtract the inner {{90°}} sector area from the outer {{90°}} sector area: {{(1/4) pi (10^2 - 4^2)}}.",
          "For part (b), trace the entire boundary: one outer curved arc + one inner curved arc + **two** straight radial ends of length {{10 - 4}}.",
        ],
        modelAnswer:
          "(a) Since {{90/360 = 1/4}}, the area is {{(1/4) * pi * (10^2 - 4^2) = (1/4) * pi * (100 - 16) = (1/4) * 84pi = 21pi m^2}}. (b) Outer arc = {{(1/4) * 2 * pi * 10 = 5pi m}} and inner arc = {{(1/4) * 2 * pi * 4 = 2pi m}}. Each straight radial edge has length {{10 - 4 = 6 m}}, so the two straight ends add {{6 + 6 = 12 m}}. The exact total perimeter is {{5pi + 2pi + 12 = 7pi + 12 m}}.",
        markScheme: [
          {
            point: "Computes exact area {{(1/4) pi (10^2 - 4^2) = 21pi m^2}}",
            keywords: ["21pi", "21π", "21 pi"],
          },
          {
            point: "Finds outer arc {{5pi m}} and inner arc {{2pi m}}",
            keywords: ["5pi", "5π", "2pi", "2π"],
          },
          {
            point: "Includes both straight radial ends ({{6 + 6 = 12 m}})",
            keywords: ["12 m", "+ 12", "6 + 6"],
          },
          {
            point: "States exact total perimeter {{7pi + 12 m}}",
            keywords: ["7pi + 12", "7π + 12", "12 + 7pi", "12 + 7π"],
          },
        ],
        commonError:
          "Computing {{(10 - 4)^2 = 36}} instead of {{10^2 - 4^2 = 84}} for the area, or subtracting the inner arc from the outer arc when finding perimeter.",
      },
      {
        id: "surface-area-volume-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        marks: 4,
        question:
          "A solid cylinder of base radius {{6 cm}} and height {{10 cm}} is melted down with no loss of metal and recast into identical solid cones, each of base radius {{3 cm}} and perpendicular height {{8 cm}}. Show all steps to find the **exact number** of cones that can be made.",
        hints: [
          "Keep both volumes exact in terms of {{pi}} so {{pi}} cancels cleanly when you divide!",
          "Cylinder volume = {{pi r^2 h}}; one cone volume = {{(1/3) pi r^2 h}}.",
        ],
        modelAnswer:
          "Volume of the metal cylinder = {{pi * 6^2 * 10 = 360pi cm^3}}. Volume of one cone = {{(1/3) * pi * 3^2 * 8 = (1/3) * 9 * 8pi = 24pi cm^3}}. Dividing total metal volume by the volume of one cone gives {{360pi / 24pi = 360 / 24 = 15}} cones.",
        markScheme: [
          {
            point: "Calculates exact cylinder volume {{360pi cm^3}}",
            keywords: ["360pi", "360π", "360 pi"],
          },
          {
            point: "Calculates exact volume of one cone {{24pi cm^3}} using {{(1/3) pi r^2 h}}",
            keywords: ["24pi", "24π", "24 pi"],
          },
          {
            point: "Divides cylinder volume by one cone volume ({{360pi / 24pi}})",
            keywords: ["360 / 24", "360/24", "360pi / 24pi", "360π / 24π", "dividing"],
          },
          {
            point: "Concludes that exactly {{15}} cones can be made",
            keywords: ["15 cones", "= 15", "15 identical"],
          },
        ],
        commonError:
          "Forgetting the {{1/3}} in the cone volume formula (obtaining {{72pi}} per cone and wrongly answering {{5}} cones instead of {{15}}).",
      },
      {
        id: "surface-area-volume-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "area-volume-units",
        marks: 4,
        question:
          "A rectangular swimming pool is {{12 m}} long and {{5 m}} wide, with a flat bottom at depth {{1.5 m}}. Water is pumped in through a hose at {{150 \"litres\"}} per minute. Showing all unit conversions clearly, calculate how many **hours** it takes to fill the pool completely.",
        hints: [
          "Find the pool's volume in {{m^3}} first, then convert to litres using {{1 m^3 = 1,000 \"litres\"}}.",
          "Divide the capacity in litres by {{150}} to get minutes, then convert minutes to **hours**.",
        ],
        modelAnswer:
          "Volume of the pool = {{12 * 5 * 1.5 = 90 m^3}}. Since {{1 m^3 = 1,000 \"litres\"}}, the capacity is {{90 * 1,000 = 90,000 \"litres\"}}. At {{150 \"litres\"}} per minute, the time taken is {{90,000 ÷ 150 = 600}} minutes. Dividing by {{60}} converts this to {{600 / 60 = 10}} hours.",
        markScheme: [
          {
            point: "Calculates pool volume {{90 m^3}}",
            keywords: ["90 m", "90m", "= 90"],
          },
          {
            point: "Converts {{90 m^3}} into {{90,000}} litres using {{1 m^3 = 1,000}} litres",
            keywords: ["90,000", "90000"],
          },
          {
            point: "Divides by {{150}} to find {{600}} minutes",
            keywords: ["600"],
          },
          {
            point: "Converts {{600}} minutes into {{10}} hours",
            keywords: ["10 hours", "10 hrs", "= 10"],
          },
        ],
        commonError:
          "Leaving the final answer as {{600}} minutes instead of converting to hours, or multiplying {{90 m^3}} by {{100}} instead of {{1,000}}.",
      },
      {
        id: "surface-area-volume-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        marks: 4,
        question:
          "A goods lift has a strict maximum safe load of {{400 kg}}. Six identical crates are placed in the lift, each with mass {{65 kg}} measured to the nearest {{5 kg}}. Using **bounds**, determine whether the lift is **definitely safe** to carry all six crates, showing clear working.",
        hints: [
          "To test whether the lift is **definitely** safe, check the worst-case (heaviest possible) total mass using the **upper bound** of one crate.",
          "The rounding unit is {{5 kg}}, so half of it is {{2.5 kg}}.",
        ],
        modelAnswer:
          "Because each crate is measured to the nearest {{5 kg}}, half the rounding unit is {{2.5 kg}}, so the upper bound for one crate is {{65 + 2.5 = 67.5 kg}}. The upper bound for the total mass of six crates is {{6 * 67.5 = 405 kg}}. Because {{405 kg}} exceeds the {{400 kg}} safe limit ({{405 > 400}}), the total load could go over {{400 kg}}, so the lift is not definitely safe.",
        markScheme: [
          {
            point: "Uses half of {{5 kg}} ({{2.5 kg}}) to find one crate's upper bound {{67.5 kg}}",
            keywords: ["67.5", "2.5"],
          },
          {
            point: "Multiplies by {{6}} to find the maximum total mass {{405 kg}}",
            keywords: ["405"],
          },
          {
            point: "Compares {{405 kg}} against the {{400 kg}} limit ({{405 > 400}})",
            keywords: ["exceed", "greater than", "over 400", "405 > 400", "more than 400"],
          },
          {
            point: "Concludes that the lift is not definitely safe",
            keywords: ["not definitely safe", "not safe", "cannot be sure"],
          },
        ],
        commonError:
          "Checking only the rounded values ({{6 * 65 = 390 kg < 400 kg}}) and falsely concluding the lift is safe, or adding {{0.5 kg}} instead of {{2.5 kg}}.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — Compound Solids, Reverse Geometry & Bounds Proofs
  // ===========================================================================
  {
    id: "surface-area-volume-p4",
    title: "Written Paper 4 — Compound Solids, Reverse Geometry & Bounds Proofs",
    questions: [
      {
        id: "surface-area-volume-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "area-volume-units",
        marks: 3,
        question:
          "A rectangular kitchen floor measures {{4.5 m}} by {{3.6 m}}. Square floor tiles of side {{30 cm}} are sold in packs of {{10}}. Showing every step, calculate the exact number of **packs** required to tile the entire floor with no waste.",
        hints: [
          "Convert the floor dimensions into centimetres ({{450 cm}} by {{360 cm}}) before calculating.",
          "Find how many tiles are needed (floor area ÷ one tile area {{30 * 30}}), then divide by {{10}}.",
        ],
        modelAnswer:
          "Converting to centimetres gives {{450 cm}} by {{360 cm}}, so the floor area is {{450 * 360 = 162,000 cm^2}} (or {{16.2 m^2}}). One tile has area {{30 * 30 = 900 cm^2}}, so the number of tiles needed is {{162,000 ÷ 900 = 180}} tiles (check: {{15 * 12 = 180}}). Since tiles come in packs of {{10}}, {{180 / 10 = 18}} packs are required.",
        markScheme: [
          {
            point: "Converts dimensions cleanly and finds floor area {{162,000 cm^2}} (or {{16.2 m^2}})",
            keywords: ["162,000", "162000", "16.2", "450"],
          },
          {
            point: "Divides by one tile area {{900 cm^2}} (or grid {{15 * 12}}) to find {{180}} tiles",
            keywords: ["180"],
          },
          {
            point: "Divides by {{10}} to find {{18}} packs",
            keywords: ["18 packs", "= 18"],
          },
        ],
        commonError:
          "Dividing the floor area by the tile's side length {{30 cm}} instead of its area {{900 cm^2}}, or forgetting to divide by {{10}} for packs.",
      },
      {
        id: "surface-area-volume-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "circle-sectors",
        marks: 4,
        question:
          "A metal badge is made by joining a square of side {{10 cm}} along one edge to a semicircle of diameter {{10 cm}}. Show all steps to calculate (a) the exact **area** of the badge in terms of {{pi}}, and (b) the **total perimeter** of the badge correct to 1 decimal place.",
        hints: [
          "The semicircle has diameter {{10 cm}}, so its radius is {{5 cm}}.",
          "For the perimeter, remember that the joined edge between the square and semicircle is **inside** the badge—count only the {{3}} outer edges of the square plus the curved semicircular arc!",
        ],
        modelAnswer:
          "The semicircle has radius {{r = 10 / 2 = 5 cm}}. (a) Square area = {{10^2 = 100 cm^2}} and semicircular area = {{(1/2) * pi * 5^2 = 12.5pi cm^2}}, so exact total area = {{100 + 12.5pi cm^2}}. (b) Only three outer edges of the square lie on the boundary ({{3 * 10 = 30 cm}}), and the curved semicircular arc is {{pi * 5 = 5pi ~= 15.708 cm}}. Therefore total perimeter = {{30 + 5pi ~= 45.708 ~= 45.7 cm}} (to 1 d.p.).",
        markScheme: [
          {
            point: "Finds radius {{5 cm}} and semicircular area {{12.5pi cm^2}} (or {{(25/2)pi}})",
            keywords: ["12.5pi", "12.5π", "25/2", "25pi/2"],
          },
          {
            point: "Adds square area {{100 cm^2}} for exact total area {{100 + 12.5pi cm^2}}",
            keywords: ["100 + 12.5pi", "100 + 12.5π", "12.5pi + 100", "100 + 25pi/2"],
          },
          {
            point: "Uses three outer square sides ({{30 cm}}) plus semicircular arc {{5pi}} ({{15.71 cm}})",
            keywords: ["30 + 5pi", "5pi", "5π", "15.7"],
          },
          {
            point: "Rounds accurately to {{45.7 cm}}",
            keywords: ["45.7"],
          },
        ],
        commonError:
          "Counting all {{4}} sides of the square ({{40 + 5pi = 55.7 cm}}) by accidentally including the hidden interior join.",
      },
      {
        id: "surface-area-volume-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        marks: 4,
        question:
          "A concrete ramp is a right-angled triangular prism of length {{2 m}}. Its triangular cross-section has horizontal base {{1.2 m}}, vertical height {{50 cm}}, and sloping ramp edge {{1.3 m}}. Showing unit conversions clearly, calculate (a) its **volume** in {{m^3}}, and (b) its **total surface area** in {{m^2}}.",
        hints: [
          "Convert {{50 cm}} into metres first so all measurements are in metres.",
          "For total surface area, add **both** triangular end faces plus all **three** rectangular faces ({{perimeter * length}}).",
        ],
        modelAnswer:
          "Convert {{50 cm = 0.5 m}}. (a) Triangular cross-sectional area = {{(1/2) * 1.2 * 0.5 = 0.3 m^2}}, so volume = {{0.3 * 2 = 0.6 m^3}}. (b) Two triangular ends = {{2 * 0.3 = 0.6 m^2}}. The three rectangular faces have total area {{(1.2 + 0.5 + 1.3) * 2 = 3.0 * 2 = 6.0 m^2}} (individually {{2.4}}, {{1.0}}, and {{2.6 m^2}}). Total surface area = {{0.6 + 6.0 = 6.6 m^2}}.",
        markScheme: [
          {
            point: "Converts {{50 cm = 0.5 m}} and calculates triangular cross-section {{0.3 m^2}}",
            keywords: ["0.5 m", "0.3"],
          },
          {
            point: "Multiplies cross-section by {{2 m}} to find volume {{0.6 m^3}}",
            keywords: ["0.6"],
          },
          {
            point: "Finds the three rectangular side faces totalling {{6 m^2}} ({{2.4 + 1.0 + 2.6}})",
            keywords: ["6 m", "6.0", "2.4", "2.6"],
          },
          {
            point: "Adds both triangular ends to obtain total surface area {{6.6 m^2}}",
            keywords: ["6.6"],
          },
        ],
        commonError:
          "Forgetting to convert {{50 cm}} to {{0.5 m}} (multiplying {{1.2 * 50}} directly), or adding only one triangular end face to get {{6.3 m^2}}.",
      },
      {
        id: "surface-area-volume-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "cones-and-reverse-volume",
        marks: 4,
        question:
          "A hollow conical paper cup is formed by rolling up a circular sector of radius {{20 cm}} and central angle {{theta}} so that the resulting cone has base radius {{16 cm}}. Showing all steps, calculate (a) the exact central angle {{theta}} of the paper sector in degrees, and (b) the exact **volume** of the cone in terms of {{pi}}.",
        hints: [
          "The sector's arc length wraps around the cone's circular base, so {{(theta/360) * 2 * pi * 20 = 2 * pi * 16}}.",
          "When rolled into a cone, the sector radius ({{20 cm}}) becomes the cone's **slant height** {{l}}. Find the perpendicular height {{h}} using Pythagoras before calculating volume!",
        ],
        modelAnswer:
          "(a) The cone's base circumference is {{2 * pi * 16 = 32pi cm}}, while a full circle of radius {{20 cm}} has circumference {{2 * pi * 20 = 40pi cm}}. Thus {{theta / 360 = 32pi / 40pi = 4/5}}, giving {{theta = (4/5) * 360° = 288°}}. (b) The sector radius becomes the cone's slant height {{l = 20 cm}}. By Pythagoras, perpendicular height {{h = sqrt(20^2 - 16^2) = sqrt(400 - 256) = sqrt(144) = 12 cm}}. Exact cone volume = {{(1/3) * pi * 16^2 * 12 = 256 * 4pi = 1,024pi cm^3}}.",
        markScheme: [
          {
            point: "Equates sector arc length to cone base circumference {{32pi cm}} (fraction {{4/5}})",
            keywords: ["32pi", "32π", "4/5", "40pi"],
          },
          {
            point: "Calculates exact central angle {{theta = 288°}}",
            keywords: ["288"],
          },
          {
            point: "Uses Pythagoras to find perpendicular height {{h = 12 cm}}",
            keywords: ["12 cm", "= 12", "sqrt(144)"],
          },
          {
            point: "Calculates exact cone volume {{1,024pi cm^3}}",
            keywords: ["1,024pi", "1024pi", "1,024π", "1024π"],
          },
        ],
        commonError:
          "Treating the sector radius {{20 cm}} as the perpendicular height {{h}} instead of the slant height {{l}}.",
      },
      {
        id: "surface-area-volume-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "measurement-accuracy",
        marks: 4,
        question:
          "A rectangular garden plot has length {{14 m}} and width {{9 m}}, each measured to the nearest metre. Showing all steps, find (a) the **lower bound** and **upper bound** of its perimeter, and (b) the **difference** between the upper bound and lower bound of its area.",
        hints: [
          "Write down the lower and upper bounds of **both** length and width first ({{+- 0.5 m}}).",
          "Use {{2(L + W)}} with both LBs and both UBs for part (a), and {{L * W}} with both UBs minus both LBs for part (b).",
        ],
        modelAnswer:
          "The error intervals are {{13.5 <= L < 14.5}} and {{8.5 <= W < 9.5}}. (a) Perimeter lower bound = {{2(13.5 + 8.5) = 2 * 22 = 44 m}}; perimeter upper bound = {{2(14.5 + 9.5) = 2 * 24 = 48 m}}. (b) Area lower bound = {{13.5 * 8.5 = 114.75 m^2}} and area upper bound = {{14.5 * 9.5 = 137.75 m^2}}, so the difference is {{137.75 - 114.75 = 23 m^2}}.",
        markScheme: [
          {
            point: "Finds bounds of both sides: {{13.5}}, {{14.5}}, {{8.5}}, and {{9.5}}",
            keywords: ["13.5", "14.5", "8.5", "9.5"],
          },
          {
            point: "Calculates perimeter lower bound {{44 m}} and upper bound {{48 m}}",
            keywords: ["44", "48"],
          },
          {
            point: "Calculates area lower bound {{114.75 m^2}} and upper bound {{137.75 m^2}}",
            keywords: ["114.75", "137.75"],
          },
          {
            point: "Subtracts accurately to find the difference {{23 m^2}}",
            keywords: ["23 m", "= 23", "23 square"],
          },
        ],
        commonError:
          "Adding/subtracting {{0.5}} only once to the nominal perimeter {{46 m}} (getting {{45.5}} and {{46.5}} instead of {{44}} and {{48}}).",
      },
      {
        id: "surface-area-volume-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "prisms-cylinders",
        marks: 4,
        question:
          "A thin-walled wooden trough is shaped like an **open-topped** trapezoidal prism of length {{20 cm}}. Its trapezoidal ends have bottom base {{10 cm}}, open top width {{16 cm}}, vertical height {{4 cm}}, and two equal sloping sides each of length {{5 cm}}. Calculate (a) its **volume** in {{cm^3}}, and (b) its total **external surface area** in {{cm^2}}.",
        hints: [
          "Trapezium area = {{(1/2)(a + b)h}} using the parallel sides {{10 cm}} and {{16 cm}} and perpendicular height {{4 cm}}.",
          "Because the top is **open**, do NOT include the {{16 cm * 20 cm}} rectangular opening in the surface area—only the bottom, two sloping sides, and two trapezoidal ends!",
        ],
        modelAnswer:
          "(a) Cross-sectional area of the trapezium = {{(1/2)(10 + 16) * 4 = 13 * 4 = 52 cm^2}}. Volume = {{52 * 20 = 1,040 cm^3}}. (b) Two trapezoidal ends = {{2 * 52 = 104 cm^2}}. The outer rectangular faces consist of the bottom ({{10 * 20 = 200 cm^2}}) and two sloping sides ({{2 * 5 * 20 = 200 cm^2}}), totalling {{400 cm^2}} (omitting the open top). Total external surface area = {{104 + 400 = 504 cm^2}}.",
        markScheme: [
          {
            point: "Calculates trapezoidal cross-sectional area {{52 cm^2}}",
            keywords: ["52"],
          },
          {
            point: "Multiplies by length {{20 cm}} to find volume {{1,040 cm^3}}",
            keywords: ["1,040", "1040"],
          },
          {
            point: "Calculates the three outer rectangular faces (bottom + two sloping sides, excluding open top) = {{400 cm^2}}",
            keywords: ["400", "200 + 200"],
          },
          {
            point: "Adds both trapezoidal ends ({{104 cm^2}}) to obtain total external surface area {{504 cm^2}}",
            keywords: ["504"],
          },
        ],
        commonError:
          "Including the open {{16 * 20 = 320 cm^2}} top face in the surface area to get {{824 cm^2}}, or forgetting the {{1/2}} in the trapezium area.",
      },
      {
        id: "surface-area-volume-p4-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "circle-sectors",
        marks: 4,
        question:
          "A circle sector has exact **area** {{27pi cm^2}} and exact **arc length** {{6pi cm}}. Using the sector formulae (or the relation {{A = (1/2) l r}}), show all steps to find (a) its **radius** {{r}}, (b) its **central angle** {{theta}} in degrees, and (c) its exact **total perimeter** in terms of {{pi}}.",
        hints: [
          "Substitute {{A = 27pi}} and {{l = 6pi}} directly into {{A = (1/2) l r}} (or divide the sector area formula by the arc length formula).",
          "Once you know {{r}}, compare {{l = 6pi}} with the full circumference {{2pi r}} to find {{theta}}.",
        ],
        modelAnswer:
          "(a) Substituting into {{A = (1/2) l r}} gives {{27pi = (1/2)(6pi) r = 3pi r}}, so {{r = 27pi / 3pi = 9 cm}} (equivalently, {{A / l = r / 2 = 4.5}}, so {{r = 9 cm}}). (b) Full circumference = {{2 * pi * 9 = 18pi cm}}, so the sector is {{6pi / 18pi = 1/3}} of the circle, giving {{theta = (1/3) * 360° = 120°}}. (c) Adding both straight radii ({{2 * 9 = 18 cm}}) to the arc length gives exact total perimeter {{6pi + 18 cm}}.",
        markScheme: [
          {
            point: "Applies {{A = (1/2) l r}} (or {{A / l = r / 2}}) to form {{3pi r = 27pi}}",
            keywords: ["3pi r", "3πr", "r/2", "r / 2", "4.5"],
          },
          {
            point: "Solves accurately for radius {{r = 9 cm}}",
            keywords: ["r = 9", "9 cm", "radius is 9", "radius = 9"],
          },
          {
            point: "Uses full circumference {{18pi}} (or full area {{81pi}}) to find central angle {{120°}}",
            keywords: ["120"],
          },
          {
            point: "Adds both radii to the arc length to give exact total perimeter {{6pi + 18 cm}}",
            keywords: ["6pi + 18", "6π + 18", "18 + 6pi", "18 + 6π"],
          },
        ],
        commonError:
          "Forgetting the {{1/2}} in {{A = (1/2) l r}} and wrongly finding {{r = 4.5 cm}}, or combining {{6pi + 18}} into {{24pi}}.",
      },
      {
        id: "surface-area-volume-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cones-and-reverse-volume",
        marks: 5,
        question:
          "A solid spinning top is formed by joining two cones seamlessly base-to-base along their shared circular base of radius {{12 cm}}. The upper cone has perpendicular height {{5 cm}} and the lower cone has **slant height** {{15 cm}}. Showing every step, calculate (a) the exact **total volume** of the spinning top in terms of {{pi}}, and (b) its exact **total external surface area** in terms of {{pi}}.",
        hints: [
          "You need Pythagoras in **both** cones: find the lower cone's perpendicular height {{h_2 = sqrt(15^2 - 12^2)}} for volume, and the upper cone's slant height {{l_1 = sqrt(12^2 + 5^2)}} for curved surface area!",
          "For external surface area, remember the shared circular base is **hidden inside** the solid—do NOT add {{pi r^2}}.",
        ],
        modelAnswer:
          "(a) For the lower cone, perpendicular height {{h_2 = sqrt(15^2 - 12^2) = sqrt(225 - 144) = sqrt(81) = 9 cm}}. Upper cone volume = {{(1/3) * pi * 12^2 * 5 = 240pi cm^3}} and lower cone volume = {{(1/3) * pi * 12^2 * 9 = 432pi cm^3}}, so total volume = {{240pi + 432pi = 672pi cm^3}}. (b) For the upper cone, slant height {{l_1 = sqrt(12^2 + 5^2) = sqrt(144 + 25) = sqrt(169) = 13 cm}}. Because the shared circular base is hidden inside, only the two curved surfaces are exposed: upper CSA = {{pi * 12 * 13 = 156pi cm^2}} and lower CSA = {{pi * 12 * 15 = 180pi cm^2}}. Total external surface area = {{156pi + 180pi = 336pi cm^2}}.",
        markScheme: [
          {
            point: "Uses Pythagoras to find lower cone perpendicular height {{h_2 = 9 cm}}",
            keywords: ["9 cm", "= 9", "sqrt(81)"],
          },
          {
            point: "Calculates exact total volume {{240pi + 432pi = 672pi cm^3}}",
            keywords: ["672pi", "672π", "672 pi"],
          },
          {
            point: "Uses Pythagoras to find upper cone slant height {{l_1 = 13 cm}}",
            keywords: ["13 cm", "= 13", "sqrt(169)"],
          },
          {
            point: "Calculates both curved surface areas ({{156pi}} and {{180pi}}) without counting the hidden internal base",
            keywords: ["156pi", "156π", "180pi", "180π"],
          },
          {
            point: "Sums the curved surfaces to reach exact external surface area {{336pi cm^2}}",
            keywords: ["336pi", "336π", "336 pi"],
          },
        ],
        commonError:
          "Adding the hidden circular base(s) {{144pi}} or {{288pi}} to the external surface area, or plugging slant height {{15 cm}} directly into the lower cone's volume formula.",
      },
      {
        id: "surface-area-volume-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "area-volume-units",
        marks: 5,
        question:
          "A solid metal bar is a prism of length {{1.5 m}} whose L-shaped cross-section is formed by removing a {{6 cm * 4 cm}} rectangle from a {{12 cm * 10 cm}} rectangle. The metal is melted down and poured into cylindrical moulds, each of internal volume {{500 ml}}. Showing all unit conversions clearly, calculate how many **complete** cylinders can be filled, and explain why you rounded up or down.",
        hints: [
          "Find the L-shaped cross-sectional area in {{cm^2}} by subtraction, and convert {{1.5 m}} into centimetres.",
          "Remember {{1 ml = 1 cm^3}}, and check carefully whether a decimal answer like {{28.8}} should be rounded up or rounded **down** for complete cylinders!",
        ],
        modelAnswer:
          "Cross-sectional area = {{(12 * 10) - (6 * 4) = 120 - 24 = 96 cm^2}}. Converting the length gives {{1.5 m = 150 cm}}, so the volume of metal is {{96 * 150 = 14,400 cm^3}}. Since {{1 ml = 1 cm^3}}, this equals {{14,400 ml}}. Dividing by {{500 ml}} per mould gives {{14,400 ÷ 500 = 28.8}}. Because {{0.8}} of a cylinder is incomplete (not enough metal left over for a 29th), we round down to **28 complete cylinders**.",
        markScheme: [
          {
            point: "Calculates L-shaped cross-sectional area {{120 - 24 = 96 cm^2}}",
            keywords: ["96"],
          },
          {
            point: "Converts {{1.5 m = 150 cm}} and calculates metal volume {{14,400 cm^3}}",
            keywords: ["14,400", "14400"],
          },
          {
            point: "Uses {{1 ml = 1 cm^3}} and divides {{14,400 ÷ 500 = 28.8}}",
            keywords: ["28.8"],
          },
          {
            point: "Explains why the answer must be rounded down (not up to {{29}}) since {{0.8}} is incomplete",
            keywords: ["round down", "incomplete", "not enough", "left over"],
          },
          {
            point: "States the final answer of {{28}} complete cylinders",
            keywords: ["28 complete", "28 cylinders", "only 28"],
          },
        ],
        commonError:
          "Rounding {{28.8}} up to {{29}} instead of down to {{28}}, or forgetting to convert {{1.5 m}} into {{150 cm}}.",
      },
      {
        id: "surface-area-volume-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "measurement-accuracy",
        marks: 5,
        question:
          "A solid alloy block has mass {{m = 800 g}} measured to the nearest {{10 g}} and volume {{V = 200 cm^3}} measured to the nearest {{5 cm^3}}. Using {{\"density\" = m / V}}, calculate both the **upper bound** and the **lower bound** of the density to 3 significant figures, and hence state the density to a **suitable degree of accuracy**, justifying your choice.",
        hints: [
          "Find all four bounds first: {{m}} is to the nearest {{10 g}} ({{+- 5}}), and {{V}} is to the nearest {{5 cm^3}} ({{+- 2.5}}).",
          "For a quotient {{m / V}}, upper bound = {{UB(m) / LB(V)}} and lower bound = {{LB(m) / UB(V)}}.",
          "Compare how both bounds round to 2 s.f. versus 1 s.f. to find the highest accuracy where they agree.",
        ],
        modelAnswer:
          "The error intervals are {{795 <= m < 805}} and {{197.5 <= V < 202.5}}. Upper bound of density = {{805 / 197.5 = 4.0759... ~= 4.08}} g/cm³ (3 s.f.). Lower bound of density = {{795 / 202.5 = 3.9259... ~= 3.93}} g/cm³ (3 s.f.). To 2 s.f., the bounds round to {{4.1}} and {{3.9}} (they disagree), whereas to 1 significant figure both round to {{4}}. Therefore, the density is {{4}} g/cm³ to 1 significant figure (a suitable degree of accuracy).",
        markScheme: [
          {
            point: "Finds all four bounds: {{795}}, {{805}}, {{197.5}}, and {{202.5}}",
            keywords: ["795", "805", "197.5", "202.5"],
          },
          {
            point: "Computes upper bound {{805 / 197.5 = 4.08}} g/cm³ (3 s.f.)",
            keywords: ["4.08", "4.075", "4.076"],
          },
          {
            point: "Computes lower bound {{795 / 202.5 = 3.93}} g/cm³ (3 s.f.)",
            keywords: ["3.93", "3.925", "3.926"],
          },
          {
            point: "Justifies 1 significant figure because both bounds round to {{4}} (whereas 2 s.f. gives {{4.1}} vs {{3.9}})",
            keywords: ["both round to 4", "1 significant figure", "1 s.f.", "agree to 1"],
          },
          {
            point: "States the suitable density value as {{4}} g/cm³",
            keywords: ["4 g/cm", "density is 4", "value is 4", "4 (to 1"],
          },
        ],
        commonError:
          "Dividing {{UB / UB}} and {{LB / LB}}, or using {{+- 0.5}} for volume instead of {{+- 2.5}} (half of {{5 cm^3}}).",
      },
    ],
  },
];
