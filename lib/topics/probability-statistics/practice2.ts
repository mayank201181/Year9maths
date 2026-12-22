import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 — Reasoning, Methods & Error Analysis
  // =========================================================================
  {
    id: "probability-statistics-p3",
    title: "Written Paper 3 — Reasoning, Methods & Error Analysis",
    questions: [
      {
        id: "probability-statistics-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "theoretical-experimental-probability",
        marks: 3,
        question:
          "A bag holds {{5}} red, {{7}} blue, and {{8}} green beads. One bead is drawn at random. Alex writes {{P(\"red\") = 5 : 20}} and Sam claims {{P(\"not red\") = 1.25}}. Explain why each student's answer is invalid in a formal maths exam, then calculate the correct values of {{P(\"red\")}} and {{P(\"not red\")}}.",
        hints: [
          "Check which formats are allowed for formal probabilities (fractions, decimals, percentages — never ratios).",
          "Check the valid numerical bounds for every probability: {{0 <= P(A) <= 1}}.",
        ],
        modelAnswer:
          "Alex's answer is invalid because formal exam probabilities must be written as a fraction, decimal, or percentage, never as a ratio like 5 : 20. Sam's value of 1.25 is impossible because every probability must lie between 0 and 1 (it cannot exceed 1). Since there are 5 + 7 + 8 = 20 beads in total, P(red) = 5/20 = 1/4 (or 0.25) and P(not red) = 1 - 1/4 = 3/4 (or 0.75).",
        markScheme: [
          {
            point: "Explains Alex's ratio format is not allowed (must use fraction, decimal, or percentage)",
            keywords: ["ratio", "fraction", "decimal", "percentage"],
          },
          {
            point: "Explains Sam's 1.25 is impossible because probabilities must lie between 0 and 1",
            keywords: ["between 0 and 1", "exceed", "greater than 1", "more than 1", "above 1", "impossible"],
          },
          {
            point: "Calculates correct probabilities P(red) = 1/4 (0.25) and P(not red) = 3/4 (0.75)",
            keywords: ["3/4", "0.75"],
          },
        ],
        commonError:
          "Writing the probability {{5/20}} as the ratio {{5 : 20}}, or failing to check that every probability lies in {{[0, 1]}}.",
      },
      {
        id: "probability-statistics-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        marks: 3,
        question:
          "To test a weighted 5-sided spinner, Hannah gets {{13}} Stars in {{50}} spins while Omar gets {{95}} Stars in {{350}} spins. State whose individual estimate is more reliable and why, then pool all their spins to predict how many Stars you would expect in {{600}} spins.",
        hints: [
          "By the Law of Large Numbers, does reliability depend on the size of the relative frequency or the **number of trials**?",
          "Add total Stars ({{13 + 95}}) and divide by total spins ({{50 + 350}}) before multiplying by {{600}}.",
        ],
        modelAnswer:
          "Omar's individual estimate is more reliable because he carried out many more trials (350 spins compared with 50), so by the Law of Large Numbers random fluctuation has less effect on a larger sample. Pooling all data gives 13 + 95 = 108 Stars in 50 + 350 = 400 spins, so the combined relative frequency is 108/400 = 27/100 = 0.27. In 600 spins we expect 600 × 0.27 = 162 Stars.",
        markScheme: [
          {
            point: "Identifies Omar as more reliable due to carrying out more trials / a larger sample",
            keywords: ["more trials", "larger sample", "more spins", "law of large numbers"],
          },
          {
            point: "Computes combined relative frequency 108/400 = 0.27 (or 27/100)",
            keywords: ["0.27", "108/400", "27/100"],
          },
          {
            point: "Multiplies 600 × 0.27 to obtain 162 expected Stars",
            keywords: ["162"],
          },
        ],
        commonError:
          "Taking the unweighted average of {{13/50}} and {{95/350}} instead of pooling total Stars divided by total spins, or giving the probability {{0.27}} instead of the expected count {{162}}.",
      },
      {
        id: "probability-statistics-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        marks: 4,
        question:
          "Two fair 4-sided spinners numbered {{1, 2, 3, 4}} are spun together and their scores are **added**. Explain why there are {{16}} equally likely outcomes and why {{(1, 4)}} and {{(4, 1)}} must be counted separately. Hence find {{P(\"sum\" = 5)}} and {{P(\"sum\" >= 6)}} as simplified fractions.",
        hints: [
          "Think of a 2D sample space grid with Spinner 1 across the top and Spinner 2 down the side.",
          "List every ordered pair whose sum is {{5}} and every ordered pair whose sum is {{6, 7, or 8}}, then simplify over {{16}}.",
        ],
        modelAnswer:
          "Spinner 1 has 4 equally likely outcomes and Spinner 2 has 4 equally likely outcomes, forming a 4 × 4 = 16 cell sample space grid of ordered pairs. The pairs (1, 4) and (4, 1) are two distinct physical outcomes because Spinner 1 and Spinner 2 land on different numbers in each case. The four pairs summing to 5 are (1, 4), (2, 3), (3, 2), and (4, 1), giving P(sum = 5) = 4/16 = 1/4. The six pairs with sum at least 6 are (2, 4), (3, 3), (3, 4), (4, 2), (4, 3), and (4, 4), giving P(sum ≥ 6) = 6/16 = 3/8.",
        markScheme: [
          {
            point: "Explains the 4 × 4 = 16 ordered pairs in the 2D sample space grid",
            keywords: ["4 × 4", "4 * 4", "grid", "ordered pair"],
          },
          {
            point: "Explains (1, 4) and (4, 1) are distinct outcomes from different spinners",
            keywords: ["distinct", "different", "spinner 1", "first spinner"],
          },
          {
            point: "Finds P(sum = 5) = 4/16 = 1/4",
            keywords: ["1/4", "4/16", "0.25"],
          },
          {
            point: "Finds P(sum ≥ 6) = 6/16 = 3/8",
            keywords: ["3/8", "6/16", "0.375"],
          },
        ],
        commonError:
          "Treating {{(1, 4)}} and {{(4, 1)}} as one single outcome, or counting strictly greater than {{6}} instead of {{sum >= 6}}.",
      },
      {
        id: "probability-statistics-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        marks: 4,
        question:
          "Out of {{50}} students, {{29}} play Tennis ({{T}}), {{23}} play Badminton ({{B}}), and {{11}} play **both**. A student writes {{29}} in the 'Tennis only' region and {{23}} in the 'Badminton only' region. Explain the student's mistake, find the correct numbers for all four regions of the Venn diagram, and calculate {{P(T ∪ B)}} and {{P(B')}} as simplified fractions.",
        hints: [
          "Recall the Venn Golden Rule: always place the intersection ({{11}}) first, then subtract it from each circle total.",
          "Check that all four disjoint regions sum to {{50}}, then read {{T ∪ B}} (inside either circle) and {{B'}} (outside circle {{B}}).",
        ],
        modelAnswer:
          "The student forgot to subtract the overlap of 11 from each circle total, which double-counts the 11 students who play both sports (making the circles total 63, exceeding 50). Filling the intersection 11 first gives: Tennis only = 29 - 11 = 18, Badminton only = 23 - 11 = 12, and neither = 50 - (18 + 11 + 12) = 9. Therefore P(T ∪ B) = 41/50 and P(B') = (18 + 9)/50 = 27/50.",
        markScheme: [
          {
            point: "Explains the error: double-counted the overlap by failing to subtract 11",
            keywords: ["double", "subtract", "overlap", "intersection"],
          },
          {
            point: "Finds correct regions: Tennis only = 18, Badminton only = 12, Neither = 9 (with 11 in both)",
            keywords: ["18", "12"],
          },
          {
            point: "Calculates P(T ∪ B) = 41/50 (or 0.82)",
            keywords: ["41/50", "0.82"],
          },
          {
            point: "Calculates P(B') = 27/50 (or 0.54)",
            keywords: ["27/50", "0.54"],
          },
        ],
        commonError:
          "Leaving the 9 students who play neither out of {{B'}} (giving {{18/50}} instead of {{27/50}}), or forgetting to subtract the intersection first.",
      },
      {
        id: "probability-statistics-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        marks: 4,
        question:
          "The masses (kg) of {{25}} suitcases are grouped as: {{0 <= m < 10}} (f = 2), {{10 <= m < 20}} (f = 10), {{20 <= m < 30}} (f = 9), and {{30 <= m < 40}} (f = 4). Kai writes 'Modal class = {{10}}' and 'Estimated mean = {{525 / 4 = 131.25 kg}}'. Explain both of Kai's mistakes, state the correct modal class and median class, and calculate the correct estimated mean.",
        hints: [
          "For the modal class, should you write the highest frequency number or the class interval?",
          "Check what you must divide {{sum fx = 525}} by — and use cumulative frequencies ({{2, 12, 21, 25}}) to locate the 13th suitcase.",
        ],
        modelAnswer:
          "For the modal class, Kai wrote the highest frequency (10) instead of the class interval itself; the correct modal class is 10 ≤ m < 20. For the estimated mean, Kai divided sum fx = 525 by the 4 table rows instead of the total frequency 25 (131.25 kg fails the sanity check because every suitcase is under 40 kg). Using cumulative frequencies 2, 12, 21, 25, the 13th value lies in the median class 20 ≤ m < 30. Dividing correctly gives estimated mean = 525 / 25 = 21 kg.",
        markScheme: [
          {
            point: "Explains modal class error (wrote frequency instead of interval) and gives 10 ≤ m < 20",
            keywords: ["interval", "not the frequency", "instead of the class"],
          },
          {
            point: "Explains mean error (divided by 4 rows instead of total frequency 25; fails sanity check)",
            keywords: ["total frequency", "rows", "instead of 25", "sanity"],
          },
          {
            point: "Identifies the median class as 20 ≤ m < 30 via the 13th cumulative position",
            keywords: ["13th", "13-th", "cumulative"],
          },
          {
            point: "Calculates the correct estimated mean 525 / 25 = 21 kg",
            keywords: ["21"],
          },
        ],
        commonError:
          "Dividing {{sum fx}} by the number of rows (4) instead of total frequency (25), or assuming the median class is automatically the same as the modal class.",
      },
      {
        id: "probability-statistics-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        marks: 4,
        question:
          "Eleven seedling heights (cm) are measured: {{4.6, 3.2, 5.1, 4.0, 3.8, 4.9, 5.4, 3.5, 4.3, 4.7, 5.0}}. Write out the ordered stem-and-leaf rows with an appropriate Key, then calculate the **median**, **LQ**, **UQ**, and **IQR**.",
        hints: [
          "Sort all {{11}} numbers from smallest to largest first, using stems {{3}}, {{4}}, and {{5}} and tenth digits as leaves.",
          "With {{11}} values, the median is the 6th value, LQ is the 3rd value (middle of lower 5), and UQ is the 9th value (middle of upper 5).",
        ],
        modelAnswer:
          "Ordered stem-and-leaf rows: 3 | 2 5 8; 4 | 0 3 6 7 9; 5 | 0 1 4. Key: 3 | 2 = 3.2 cm. Counting through the 11 sorted values, the 6th value gives median = 4.6 cm. The lower half (3.2, 3.5, 3.8, 4.0, 4.3) has LQ = 3.8 cm and the upper half (4.7, 4.9, 5.0, 5.1, 5.4) has UQ = 5.0 cm. Therefore IQR = 5.0 - 3.8 = 1.2 cm.",
        markScheme: [
          {
            point: "Produces all three ordered stem-and-leaf rows accurately (3 | 2 5 8, 4 | 0 3 6 7 9, 5 | 0 1 4)",
            keywords: ["2 5 8", "0 3 6 7 9", "0 1 4"],
          },
          {
            point: "Includes an explicit decimal Key (e.g. Key: 3 | 2 = 3.2 cm)",
            keywords: ["key:", "key =", "3 | 2 = 3.2", "3|2 = 3.2"],
          },
          {
            point: "Finds Median = 4.6 cm, LQ = 3.8 cm, and UQ = 5.0 cm",
            keywords: ["median = 4.6", "median is 4.6", "lq = 3.8", "uq = 5.0"],
          },
          {
            point: "Computes IQR = 5.0 - 3.8 = 1.2 cm",
            keywords: ["1.2"],
          },
        ],
        commonError:
          "Forgetting to include a Key, leaving leaves unordered, or reporting the full range ({{5.4 - 3.2 = 2.2 cm}}) instead of the IQR ({{1.2 cm}}).",
      },
      {
        id: "probability-statistics-p3-q07",
        kind: "written",
        difficulty: "warmup",
        guideRef: "scatter-diagrams",
        marks: 3,
        question:
          "A town's monthly library book loans and monthly hot-chocolate sales show strong **positive correlation**. First, list **two** key rules for drawing a valid line of best fit by eye on a scatter diagram. Second, explain why a councillor's claim that 'borrowing library books causes people to buy hot chocolate' is statistically flawed.",
        hints: [
          "Recall how a line of best fit is drawn (straight ruler line, balance of points, origin rule, outliers).",
          "Remember 'correlation does not imply causation' — what seasonal weather factor increases both variables together?",
        ],
        modelAnswer:
          "Two key rules for a line of best fit are: (1) use a ruler to draw a single straight line following the main trend with roughly equal numbers of points above and below it, and (2) ignore any outliers and do not force the line through the origin (0, 0). The councillor's claim is flawed because correlation does not imply causation: a confounding third variable such as cold, rainy winter weather drives both indoor library visits and hot-chocolate sales up at the same time.",
        markScheme: [
          {
            point: "States first valid rule: single straight line balanced with roughly equal points above and below",
            keywords: ["straight line", "above and below", "balance", "ruler", "equal"],
          },
          {
            point: "States second valid rule: ignore outliers / do not force through (0, 0) / never join dot-to-dot",
            keywords: ["origin", "0, 0", "outlier", "dot-to-dot", "dot to dot"],
          },
          {
            point: "Explains that correlation does not imply causation, or that a third factor (e.g. cold winter weather) could drive both",
            keywords: ["causation", "confounding", "third variable", "weather", "cold", "winter"],
          },
        ],
        commonError:
          "Claiming a line of best fit must start at {{(0, 0)}}, or agreeing that strong positive correlation proves direct causation.",
      },
      {
        id: "probability-statistics-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        marks: 4,
        question:
          "A fitness coach plots weekly running distance {{x}} (from {{5}} km to {{35}} km) against 5 km race time {{y}} (in minutes). The line of best fit passes through {{(10, 29)}} and {{(30, 19)}}. Find the equation of the line of best fit, estimate the race time for {{22}} km per week, and explain why predicting the race time for {{80}} km per week is unreliable.",
        hints: [
          "Compute the gradient {{m = (19 - 29) / (30 - 10)}}, then substitute {{(10, 29)}} into {{y = mx + c}} to find {{c}}.",
          "Substitute {{x = 22}} for the interpolated estimate, and check what happens at {{x = 80}} outside {{5}}–{{35}} km.",
        ],
        modelAnswer:
          "The gradient is m = (19 - 29) / (30 - 10) = -10 / 20 = -0.5. Substituting (10, 29) into y = -0.5x + c gives 29 = -5 + c, so c = 34 and the equation is y = -0.5x + 34. When x = 22 km, the estimated race time is y = -0.5(22) + 34 = -11 + 34 = 23 minutes. Predicting at 80 km is unreliable because 80 km lies far outside the observed 5 to 35 km data range (extrapolation): the linear trend will level off due to physical limits, and the equation would absurdly predict a negative time of -6 minutes.",
        markScheme: [
          {
            point: "Calculates gradient m = -0.5 (or -1/2)",
            keywords: ["-0.5", "-1/2", "−0.5", "−1/2"],
          },
          {
            point: "Finds y-intercept c = 34 and writes equation y = -0.5x + 34",
            keywords: ["34", "-0.5x + 34", "-0.5x+34"],
          },
          {
            point: "Substitutes x = 22 to estimate a 5 km race time of 23 minutes",
            keywords: ["23"],
          },
          {
            point: "Explains 80 km is unreliable extrapolation outside 5–35 km (trend levels off / gives negative time)",
            keywords: ["extrapolat", "outside", "negative", "level off", "break down"],
          },
        ],
        commonError:
          "Getting the gradient sign positive ({{+0.5}} instead of {{-0.5}}), or saying {{80}} km is unreliable only because 'nobody runs 80 km' without naming **extrapolation** outside the data range.",
      },
      {
        id: "probability-statistics-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        marks: 4,
        question:
          "The table shows the daily phone screen times (minutes) of {{60}} students: {{20 <= t < 40}} (f = 8), {{40 <= t < 60}} (f = 19), {{60 <= t < 80}} (f = 23), and {{80 <= t < 100}} (f = 10). Calculate all four cumulative frequencies, list all **five** coordinates you would plot to draw the cumulative frequency curve (including the starting anchor), and state the cumulative frequency positions used to read LQ, Median, and UQ.",
        hints: [
          "Cumulative frequency is the running total: {{8}}, {{8 + 19}}, ...",
          "Anchor the curve at **(lowest lower boundary, 0)** and plot every cumulative frequency at the **upper class boundary** (never the midpoint!).",
          "Find {{25%}}, {{50%}}, and {{75%}} of {{N = 60}}.",
        ],
        modelAnswer:
          "The four cumulative frequencies are 8, 27, 50, and 60. Anchoring the curve at the lowest lower boundary gives (20, 0), and plotting each cumulative frequency at its upper class boundary gives the five coordinates: (20, 0), (40, 8), (60, 27), (80, 50), and (100, 60). For N = 60, read across on the cumulative frequency axis at 0.25 × 60 = 15 for LQ, 0.50 × 60 = 30 for the Median, and 0.75 × 60 = 45 for UQ.",
        markScheme: [
          {
            point: "Computes running totals correctly: 8, 27, 50, 60",
            keywords: ["27", "50"],
          },
          {
            point: "Includes the starting anchor coordinate (20, 0)",
            keywords: ["(20, 0)", "(20,0)", "anchor"],
          },
          {
            point: "Plots all four cumulative frequencies at upper class boundaries: (40, 8), (60, 27), (80, 50), (100, 60)",
            keywords: ["(40, 8)", "(60, 27)", "(80, 50)", "(100, 60)", "upper"],
          },
          {
            point: "States quartile reading positions for N = 60: LQ at 15, Median at 30, UQ at 45",
            keywords: ["15", "30", "45"],
          },
        ],
        commonError:
          "Plotting points at class midpoints ({{30, 50, 70, 90}}) instead of upper class boundaries, starting the curve at {{(0, 0)}} instead of {{(20, 0)}}, or reading quartiles at {{25, 50, 75}}.",
      },
      {
        id: "probability-statistics-p3-q10",
        kind: "written",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        marks: 3,
        question:
          "A box plot displays the scores of {{120}} students on a history exam: Minimum = {{18}}, LQ = {{44}}, Median = {{52}}, UQ = {{60}}, and Maximum = {{96}}. Maya says: 'Far more students scored between {{60}} and {{96}} than between {{44}} and {{52}}, because the right whisker is much longer.' Explain clearly why Maya is wrong, and state how many students scored in each of those two intervals.",
        hints: [
          "What percentage of the total data lies inside EACH of the four sections of any box plot?",
          "Calculate {{25%}} of {{120}}, and explain what a longer whisker actually shows about the **spread** of those scores.",
        ],
        modelAnswer:
          "Maya is wrong because every one of the four sections on a box plot contains 25% of the data, regardless of how wide or narrow it looks. Both the interval 60 to 96 (UQ to Max, right whisker) and the interval 44 to 52 (LQ to Median, left half of the box) contain approximately 0.25 × 120 = 30 students each. The longer right whisker simply means the top 30 students' scores are much more spread out than the 30 scores between 44 and 52.",
        markScheme: [
          {
            point: "States that every quarter / section of a box plot represents 25% of the data",
            keywords: ["25%", "quarter", "equal percentage", "same proportion"],
          },
          {
            point: "Calculates approximately 30 students in each interval (0.25 × 120 = 30)",
            keywords: ["30"],
          },
          {
            point: "Explains the longer right whisker means those scores are more spread out, not more numerous",
            keywords: ["spread out", "more spread", "more varied", "wider spread"],
          },
        ],
        commonError:
          "Assuming the visual width of a whisker or half-box is proportional to the number of students in that section.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 — Extended Applications & Comparisons
  // =========================================================================
  {
    id: "probability-statistics-p4",
    title: "Written Paper 4 — Extended Applications & Comparisons",
    questions: [
      {
        id: "probability-statistics-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        marks: 4,
        question:
          "A jar contains only red, amber, green, and purple counters. {{P(\"red\") = 0.22}} and {{P(\"purple\") = 0.18}}. The ratio of amber counters to green counters is {{2 : 3}}. Find {{P(\"amber\")}} and {{P(\"green\")}} as decimals, and calculate how many times you would expect to draw an **amber or red** counter in {{500}} trials (with replacement).",
        hints: [
          "Subtract {{0.22 + 0.18}} from {{1}} to find the combined probability of amber and green.",
          "Share that remaining probability in the ratio {{2 : 3}} ({{5}} parts), then add {{P(\"amber\") + P(\"red\")}} before multiplying by {{500}}.",
        ],
        modelAnswer:
          "Because the four outcomes are mutually exclusive and exhaustive, P(amber) + P(green) = 1 - (0.22 + 0.18) = 1 - 0.40 = 0.60. Sharing 0.60 in the ratio 2 : 3 (5 parts) gives 0.60 / 5 = 0.12 per part, so P(amber) = 2 × 0.12 = 0.24 and P(green) = 3 × 0.12 = 0.36. Next, P(amber or red) = 0.24 + 0.22 = 0.46. Over 500 trials, the expected count is 500 × 0.46 = 230 counters.",
        markScheme: [
          {
            point: "Finds remaining probability for amber and green: 1 - 0.40 = 0.60",
            keywords: ["0.60", "0.6"],
          },
          {
            point: "Shares 0.60 in ratio 2 : 3 to obtain P(amber) = 0.24 and P(green) = 0.36",
            keywords: ["0.24", "0.36"],
          },
          {
            point: "Computes P(amber or red) = 0.24 + 0.22 = 0.46",
            keywords: ["0.46"],
          },
          {
            point: "Multiplies 500 × 0.46 to get 230 expected counters",
            keywords: ["230"],
          },
        ],
        commonError:
          "Splitting {{1}} instead of {{0.60}} in the ratio {{2 : 3}}, or finding expected amber counters alone ({{120}}) and forgetting to include red.",
      },
      {
        id: "probability-statistics-p4-q02",
        kind: "written",
        difficulty: "challenge",
        guideRef: "theoretical-experimental-probability",
        marks: 4,
        question:
          "A box contains {{10}} gold tokens, {{14}} silver tokens, and {{n}} bronze tokens. One token is picked at random, and {{P(\"bronze\") = 1/3}}. First, form and solve an equation to find {{n}}. Second, a student draws a token (with replacement) {{180}} times and gets bronze {{88}} times. Compare this with the expected count and comment on whether the drawing process appears fair.",
        hints: [
          "Total tokens = {{10 + 14 + n = 24 + n}}, so set {{n / (24 + n) = 1/3}} and cross-multiply.",
          "Calculate the expected count in {{180}} draws using {{n * p = 180 * (1/3)}}, then compare it with {{88}}.",
        ],
        modelAnswer:
          "The total number of tokens is 24 + n, so n / (24 + n) = 1/3. Cross-multiplying gives 3n = 24 + n, so 2n = 24 and n = 12 bronze tokens (total 36 tokens, check 12/36 = 1/3). In 180 fair draws, we would expect 180 × (1/3) = 60 bronze tokens. Observing 88 bronze tokens is much higher than the expected 60 across 180 trials, giving strong evidence that the drawing process is biased and not fair.",
        markScheme: [
          {
            point: "Forms equation n / (24 + n) = 1/3 (or recognises 24 tokens equal 2/3 of total 36)",
            keywords: ["24 + n", "24+n", "2/3", "36"],
          },
          {
            point: "Solves accurately to find n = 12 bronze tokens",
            keywords: ["12"],
          },
          {
            point: "Calculates expected count in 180 draws: 180 × (1/3) = 60",
            keywords: ["60"],
          },
          {
            point: "Concludes the drawing appears biased / unfair because 88 is far above 60",
            keywords: ["biased", "not fair", "unfair", "much higher", "far above"],
          },
        ],
        commonError:
          "Computing {{n = (1/3) * 24 = 8}} by forgetting that the {{n}} bronze tokens are also included in the denominator {{24 + n}}.",
      },
      {
        id: "probability-statistics-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        marks: 4,
        question:
          "A leisure club surveys {{120}} members about their favourite activity: Swim, Gym, or Yoga. There are {{65}} women in total, of whom {{28}} choose Swim and {{17}} choose Yoga. Among the men, {{22}} choose Gym and {{13}} choose Yoga. Complete the counts for every category, then find (a) the probability that a member picked from **all {{120}}** chooses Swim, and (b) the probability that a member picked **from those who choose Gym** is a woman. Give fractions in simplest form.",
        hints: [
          "Find Men total = {{120 - 65 = 55}}, then deduce Women Gym and Men Swim from their row totals.",
          "Sum each column (Swim, Gym, Yoga), and remember part (b) uses the **Gym column total** as the denominator!",
        ],
        modelAnswer:
          "There are 120 - 65 = 55 men. For women, Gym = 65 - 28 - 17 = 20; for men, Swim = 55 - 22 - 13 = 20. Column totals are Swim = 28 + 20 = 48, Gym = 20 + 22 = 42, and Yoga = 17 + 13 = 30 (check: 48 + 42 + 30 = 120). (a) From all 120 members, P(Swim) = 48/120 = 2/5 (or 0.4). (b) From the 42 members who choose Gym, P(Woman given Gym) = 20/42 = 10/21.",
        markScheme: [
          {
            point: "Finds Men total = 55, Women Gym = 20, and Men Swim = 20",
            keywords: ["55", "20"],
          },
          {
            point: "Computes the column totals needed: Swim = 48 and Gym = 42 (Yoga = 30)",
            keywords: ["48", "42", "30"],
          },
          {
            point: "Calculates (a) P(Swim) = 48/120 = 2/5 (or 0.4)",
            keywords: ["2/5", "48/120", "0.4"],
          },
          {
            point: "Calculates conditional probability (b) P(Woman given Gym) = 20/42 = 10/21",
            keywords: ["10/21", "20/42"],
          },
        ],
        commonError:
          "Using the grand total ({{120}}) or total women ({{65}}) instead of the Gym column total ({{42}}) as the denominator in part (b).",
      },
      {
        id: "probability-statistics-p4-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sample-space-tables-venn",
        marks: 4,
        question:
          "In a survey of {{72}} students about Science Club ({{S}}) and Robotics Club ({{R}}), {{x}} students belong to **both** clubs, {{2x + 4}} belong to Science Club **only**, {{x + 8}} belong to Robotics Club **only**, and {{12}} belong to **neither**. Form and solve an equation for {{x}}, state the total number of students in Science Club, and find the probability that a randomly chosen **Science Club** member is also in Robotics Club.",
        hints: [
          "All four given expressions already represent the four disjoint Venn regions — sum them directly to {{72}}.",
          "Total in Science Club = Science only + both. Use that total as the denominator for the conditional probability!",
        ],
        modelAnswer:
          "Summing all four disjoint Venn regions to 72 gives (2x + 4) + x + (x + 8) + 12 = 72, which simplifies to 4x + 24 = 72. Subtracting 24 gives 4x = 48, so x = 12. Hence Science only = 2(12) + 4 = 28, both = 12, Robotics only = 20, and neither = 12. The total number of students in Science Club is 28 + 12 = 40. Given that a student is in Science Club, the probability they are also in Robotics Club is 12/40 = 3/10 (or 0.3).",
        markScheme: [
          {
            point: "Forms and simplifies the equation 4x + 24 = 72 (or 4x = 48)",
            keywords: ["4x + 24", "4x+24", "4x = 48", "4x=48"],
          },
          {
            point: "Solves accurately to get x = 12 (so Science only = 28)",
            keywords: ["28", "x = 12", "x=12"],
          },
          {
            point: "Finds total Science Club membership: 28 + 12 = 40",
            keywords: ["40"],
          },
          {
            point: "Calculates conditional probability 12/40 = 3/10 (or 0.3)",
            keywords: ["3/10", "0.3", "12/40"],
          },
        ],
        commonError:
          "Subtracting {{x}} from {{2x + 4}} when {{2x + 4}} was ALREADY the 'Science only' region, or dividing {{12}} by {{72}} instead of {{40}}.",
      },
      {
        id: "probability-statistics-p4-q05",
        kind: "written",
        difficulty: "challenge",
        guideRef: "grouped-data-stem-leaf",
        marks: 4,
        question:
          "A website logs the session lengths (minutes) of {{50}} visitors in a table with **unequal** class widths: {{0 <= t < 4}} (f = 10), {{4 <= t < 10}} (f = 10), {{10 <= t < 20}} (f = 20), and {{20 <= t < 40}} (f = 10). Find the **median class**, calculate the **estimated mean** showing all midpoints clearly, and explain why assuming evenly spaced midpoints would give the wrong answer.",
        hints: [
          "Compute cumulative frequencies ({{10, 20, 40, 50}}) to see which interval contains the {{25}}-th and {{26}}-th values.",
          "Find EVERY class midpoint from {{(\"lower\" + \"upper\") / 2}} separately because the widths are {{4, 6, 10, 20}}.",
        ],
        modelAnswer:
          "The cumulative frequencies are 10, 20, 40, and 50; for 50 visitors the running total goes from 20 to 40 in the third class, so the 25th and 26th values are both there and the median class is 10 ≤ t < 20. Computing each midpoint individually gives 2, 7, 15, and 30. Then sum fx = 10(2) + 10(7) + 20(15) + 10(30) = 20 + 70 + 300 + 300 = 690, and dividing by total frequency 50 gives estimated mean = 690 / 50 = 13.8 minutes. Assuming evenly spaced midpoints fails because the class widths are different (4, 6, 10, and 20 minutes), so each midpoint must be calculated separately from its own boundaries.",
        markScheme: [
          {
            point: "Identifies the median class as 10 ≤ t < 20 via cumulative frequencies (25th/25.5th value)",
            keywords: ["25th", "25.5", "cumulative", "10 <= t < 20", "10 ≤ t < 20"],
          },
          {
            point: "Computes midpoints 2, 7, 15, 30 and obtains sum fx = 690",
            keywords: ["690"],
          },
          {
            point: "Divides 690 by total frequency 50 to obtain estimated mean 13.8 minutes",
            keywords: ["13.8"],
          },
          {
            point: "Explains that unequal class widths require computing each midpoint individually",
            keywords: ["width", "individually", "separately", "different"],
          },
        ],
        commonError:
          "Assuming the third and fourth midpoints step up evenly (e.g. writing {{12}} and {{17}} instead of {{15}} and {{30}}), which severely underestimates the mean.",
      },
      {
        id: "probability-statistics-p4-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "grouped-data-stem-leaf",
        marks: 4,
        question:
          "A coach records long-jump distances (metres) in a grouped table: {{2 <= d < 3}} (f = 5), {{3 <= d < 4}} (f = 9), {{4 <= d < 5}} (f = {{k}}), and {{5 <= d < 6}} (f = 4). The **estimated mean** distance is exactly {{3.9 m}}. Form an equation in {{k}}, solve it to find {{k}}, and state the **modal class** once {{k}} is known.",
        hints: [
          "Write the four class midpoints ({{2.5, 3.5, 4.5, 5.5}}) and express both {{sum fx}} and {{sum f}} in terms of {{k}}.",
          "Set {{(\"sum\" fx) / (\"sum\" f) = 3.9}}, cross-multiply, solve for {{k}}, and compare {{k}} with the other frequencies to find the modal class.",
        ],
        modelAnswer:
          "Using midpoints 2.5, 3.5, 4.5, and 5.5, we have sum fx = 5(2.5) + 9(3.5) + 4.5k + 4(5.5) = 12.5 + 31.5 + 4.5k + 22 = 66 + 4.5k, and sum f = 5 + 9 + k + 4 = 18 + k. Setting (66 + 4.5k) / (18 + k) = 3.9 and cross-multiplying gives 66 + 4.5k = 3.9(18 + k) = 70.2 + 3.9k. Rearranging gives 0.6k = 4.2, so k = 7. Since the frequencies are now 5, 9, 7, and 4, the highest frequency is 9, so the modal class is 3 ≤ d < 4.",
        markScheme: [
          {
            point: "Expresses sum fx = 66 + 4.5k and sum f = 18 + k using midpoints 2.5, 3.5, 4.5, 5.5",
            keywords: ["66 + 4.5k", "66+4.5k", "18 + k", "18+k"],
          },
          {
            point: "Cross-multiplies to obtain 66 + 4.5k = 70.2 + 3.9k (or 0.6k = 4.2)",
            keywords: ["70.2", "0.6k", "4.2"],
          },
          {
            point: "Solves accurately to find k = 7",
            keywords: ["k = 7", "k=7", "7"],
          },
          {
            point: "States the modal class is 3 ≤ d < 4 because frequency 9 is highest",
            keywords: ["3 <= d < 4", "3 ≤ d < 4"],
          },
        ],
        commonError:
          "Forgetting to include {{+ k}} in the total frequency denominator {{18 + k}}, or assuming the unknown class {{4 <= d < 5}} must be the modal class.",
      },
      {
        id: "probability-statistics-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        marks: 4,
        question:
          "An engineer tests how the luggage load {{x}} (from {{5}} kg to {{40}} kg) affects an electric scooter's battery range {{y}} (in km). The line of best fit passes through {{(10, 62)}} and {{(30, 46)}}. (a) Describe the type of correlation in context, (b) find the equation of the line of best fit, (c) estimate the luggage load when the battery range is {{50 km}}, and (d) state with a reason whether this estimate is reliable.",
        hints: [
          "State BOTH the correlation type and what happens to battery range as the load increases.",
          "Find {{m = (46 - 62) / (30 - 10)}} and {{c}}, then substitute {{y = 50}} and solve for {{x}}.",
          "Compare your estimated load with the tested range {{5}} kg to {{40}} kg.",
        ],
        modelAnswer:
          "(a) There is negative correlation: as the luggage load increases, the scooter's battery range tends to decrease. (b) Gradient m = (46 - 62) / (30 - 10) = -16 / 20 = -0.8. Substituting (10, 62) into y = -0.8x + c gives 62 = -8 + c, so c = 70 and y = -0.8x + 70. (c) Setting 50 = -0.8x + 70 gives 0.8x = 20, so x = 25 kg. (d) This estimate is reliable because 25 kg lies inside the tested range of 5 kg to 40 kg, making it interpolation.",
        markScheme: [
          {
            point: "States negative correlation in context (as the load increases, battery range decreases)",
            keywords: ["negative", "decreases", "drops", "falls"],
          },
          {
            point: "Finds gradient -0.8 and y-intercept 70 to give y = -0.8x + 70",
            keywords: ["-0.8", "70", "-0.8x + 70"],
          },
          {
            point: "Solves 50 = -0.8x + 70 to obtain 25 kg",
            keywords: ["25"],
          },
          {
            point: "Judges the estimate reliable because 25 kg is interpolation inside 5 kg to 40 kg",
            keywords: ["interpolat", "inside", "within", "reliable"],
          },
        ],
        commonError:
          "Substituting {{50}} for {{x}} instead of {{y}} in part (c), or forgetting to mention the context when describing negative correlation.",
      },
      {
        id: "probability-statistics-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "scatter-diagrams",
        marks: 4,
        question:
          "A catering company plots guest count {{x}} (from {{20}} to {{120}} guests) against total event cost {{y}} (in £). The line of best fit has equation {{y = 18x + 240}}, and one point at {{(60, 2100)}} sits far above the line. (a) Interpret the meaning of {{18}} and {{240}} in context. (b) Explain why the line of best fit should **not** be forced through {{(0, 0)}}. (c) Calculate the predicted cost for {{60}} guests and explain how the point {{(60, 2100)}} should be treated.",
        hints: [
          "Match the gradient ({{18}}) to the cost per extra guest, and the y-intercept ({{240}}) to the fixed cost before guests are added.",
          "Substitute {{x = 60}} into {{y = 18x + 240}}, compare with £{{2100}}, and name the statistical term for that unusual point.",
        ],
        modelAnswer:
          "(a) The gradient 18 means the total cost increases by £18 per guest, while the y-intercept 240 represents a fixed starting fee of £240 (such as venue or setup costs). (b) The line of best fit must not be forced through (0, 0) because the £240 fixed base fee means the trend does not pass through the origin; forcing it through (0, 0) would tilt and distort the line away from the data points. (c) For 60 guests, the predicted cost is y = 18(60) + 240 = 1080 + 240 = £1320. The point (60, 2100) sits £780 above the trend, so it is an outlier and should be ignored when drawing the line of best fit.",
        markScheme: [
          {
            point: "Interprets 18 as £18 per guest and 240 as the £240 fixed starting/base fee",
            keywords: ["per guest", "each guest", "fixed", "starting", "base"],
          },
          {
            point: "Explains not forcing through (0, 0) because of the fixed fee / trend does not pass through origin",
            keywords: ["does not pass", "doesn't pass", "distort", "tilt", "misrepresent"],
          },
          {
            point: "Computes predicted cost for 60 guests: 18(60) + 240 = £1320",
            keywords: ["1320", "1,320"],
          },
          {
            point: "Identifies (60, 2100) as an outlier that should be ignored",
            keywords: ["outlier", "ignore"],
          },
        ],
        commonError:
          "Swapping the meanings of gradient and y-intercept, or tilting the line of best fit upward to include the outlier {{(60, 2100)}}.",
      },
      {
        id: "probability-statistics-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        marks: 4,
        question:
          "A cumulative frequency table for {{160}} cyclists' 40 km ride times (minutes) gives: CF = {{24}} at {{60}} min, CF = {{56}} at {{80}} min, CF = {{120}} at {{100}} min, and CF = {{160}} at {{120}} min. (a) Find how many cyclists took between {{80}} and {{100}} minutes. (b) Estimate what **percentage** of cyclists took **more than {{100}} minutes**. (c) Assuming times are spread evenly across {{80 <= t < 100}}, use linear interpolation to estimate the **median** ride time.",
        hints: [
          "Subtract cumulative frequencies for (a), and subtract CF at {{100}} from {{160}} before converting to a percentage for (b).",
          "For (c), locate the median position ({{0.50 * 160 = 80}}), find what fraction of the way {{80}} sits from CF {{56}} to CF {{120}}, and multiply by class width {{20}}.",
        ],
        modelAnswer:
          "(a) The number of cyclists taking between 80 and 100 minutes is 120 - 56 = 64. (b) Cyclists taking more than 100 minutes = 160 - 120 = 40, which as a percentage is (40 / 160) × 100% = 25%. (c) The median lies at cumulative frequency 0.50 × 160 = 80. Across the 64 cyclists in 80 ≤ t < 100, position 80 is (80 - 56) / (120 - 56) = 24/64 = 3/8 (or 0.375) of the way through the 20-minute interval. Adding (3/8) × 20 = 7.5 to 80 gives an estimated median of 87.5 minutes.",
        markScheme: [
          {
            point: "Calculates 120 - 56 = 64 cyclists between 80 and 100 minutes",
            keywords: ["64"],
          },
          {
            point: "Finds 160 - 120 = 40 cyclists above 100 minutes and converts 40/160 to 25%",
            keywords: ["25%", "25 %"],
          },
          {
            point: "Finds median fraction across the class: (80 - 56) / (120 - 56) = 24/64 = 3/8",
            keywords: ["24/64", "3/8", "0.375"],
          },
          {
            point: "Calculates estimated median 80 + 7.5 = 87.5 minutes",
            keywords: ["87.5"],
          },
        ],
        commonError:
          "Giving {{120/160 = 75%}} instead of {{25%}} for 'more than 100 minutes', or guessing the midpoint {{90}} minutes instead of interpolating at {{3/8}} across the interval.",
      },
      {
        id: "probability-statistics-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        marks: 4,
        question:
          "Two dental clinics monitor patient waiting times (minutes). Clinic A has Minimum = {{6}}, Range = {{44}}, LQ = {{14}}, Median = {{22}}, and IQR = {{13}}. Clinic B has Minimum = {{10}}, Maximum = {{50}}, LQ = {{16}}, Median = {{27}}, and UQ = {{35}}. (a) Find the missing **Maximum** and **UQ** for Clinic A, and the **Range** and **IQR** for Clinic B. (b) Make **two** distinct statistical comparisons between Clinic A and Clinic B in context, remembering that shorter waiting times are better.",
        hints: [
          "For Clinic A, use {{\"Max\" = \"Min\" + \"Range\"}} and {{\"UQ\" = \"LQ\" + \"IQR\"}}; for Clinic B, use {{\"Range\" = \"Max\" - \"Min\"}} and {{\"IQR\" = \"UQ\" - \"LQ\"}}.",
          "Make TWO separate contextual comparisons: one comparing average waiting time (Median) and one comparing consistency/spread (IQR).",
        ],
        modelAnswer:
          "(a) For Clinic A, adding Min and Range gives Maximum = 50 minutes (6 + 44) and adding LQ and IQR gives UQ = 27 minutes (14 + 13). For Clinic B: Range = 50 - 10 = 40 minutes and IQR = 35 - 16 = 19 minutes. (b) On average, Clinic A has shorter patient waiting times because its median of 22 minutes is lower than Clinic B's median of 27 minutes. Clinic A's waiting times are also more consistent (less spread out in the middle 50%) because its IQR of 13 minutes is smaller than Clinic B's IQR of 19 minutes.",
        markScheme: [
          {
            point: "Finds Clinic A's Maximum = 50 minutes and UQ = 27 minutes",
            keywords: ["maximum = 50", "max = 50", "6 + 44", "uq = 27", "upper quartile = 27", "14 + 13"],
          },
          {
            point: "Finds Clinic B's Range = 40 minutes and IQR = 19 minutes",
            keywords: ["40", "19"],
          },
          {
            point: "Compares averages using medians in context: Clinic A has shorter waiting times on average (22 < 27)",
            keywords: ["shorter", "faster", "less time", "lower median", "quicker"],
          },
          {
            point: "Compares spread/consistency using IQRs in context: Clinic A is more consistent / less spread out (13 < 19)",
            keywords: ["more consistent", "less spread", "smaller iqr", "less varied"],
          },
        ],
        commonError:
          "Comparing only the Range ({{44 > 40}}) and overlooking that Clinic A's IQR ({{13 < 19}}) shows a more consistent middle 50%, or claiming Clinic B is better because {{27 > 22}}.",
      },
    ],
  },
];
