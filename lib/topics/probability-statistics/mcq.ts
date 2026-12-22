import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1 — Probability, Sample Spaces, Grouped Data & Box Plot Basics
  // =========================================================================
  {
    id: "probability-statistics-m1",
    title: "MCQ Paper 1 — Core Probability, Averages & Diagrams",
    questions: [
      {
        id: "probability-statistics-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "theoretical-experimental-probability",
        question:
          "A bag contains {{4}} red, {{5}} blue, and {{3}} green counters. One counter is chosen at random. What is {{P(\"not\" red)}}?",
        options: ["{{1/3}}", "{{5/12}}", "{{2/3}}", "{{3/4}}"],
        answerIndex: 2,
        hints: [
          "Find the total number of counters first: {{4 + 5 + 3 = 12}}.",
          "Use {{P(\"not\" red) = 1 - P(red)}}.",
        ],
        explanation:
          "There are {{12}} counters in total and {{4}} are red, so {{P(red) = 4/12 = 1/3}} and {{P(\"not\" red) = 1 - 1/3 = 2/3}}. Notice {{1/3}} is {{P(red)}} rather than {{P(\"not\" red)}}.",
      },
      {
        id: "probability-statistics-m1-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "A biased 4-section spinner has {{P(Red) = 0.2}}, {{P(Blue) = 0.35}}, and {{P(Green) = 0.15}}, with the remaining section Yellow. How many times would you expect it to land on **Yellow** in {{300}} spins?",
        options: ["{{90}}", "{{75}}", "{{105}}", "{{210}}"],
        answerIndex: 0,
        hints: [
          "All four probabilities must add up to {{1}}, so find {{P(Yellow)}} first.",
          "Multiply {{P(Yellow)}} by {{300}}.",
        ],
        explanation:
          "{{P(Yellow) = 1 - (0.2 + 0.35 + 0.15) = 1 - 0.7 = 0.3}}. Expected frequency = {{300 * 0.3 = 90}}. Multiplying {{0.7 * 300}} gives {{210}}, which is the expected count for NOT Yellow.",
      },
      {
        id: "probability-statistics-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "theoretical-experimental-probability",
        question:
          "A drawing pin is dropped {{150}} times and lands point-up {{36}} times. What is the **relative frequency** of landing point-up as a decimal?",
        options: ["{{0.18}}", "{{0.24}}", "{{0.36}}", "{{0.76}}"],
        answerIndex: 1,
        hints: [
          "Relative frequency = successes ÷ total trials.",
          "Compute {{36 / 150}}.",
        ],
        explanation:
          "Relative frequency = {{36 / 150 = 6 / 25 = 0.24}}. Notice {{0.76}} is the relative frequency of landing point-down, and {{0.36}} wrongly assumes {{100}} trials.",
      },
      {
        id: "probability-statistics-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "Two fair 6-sided dice are rolled and their scores are **added**. What is {{P(\"sum\" = 9)}}?",
        options: ["{{1/12}}", "{{1/6}}", "{{5/36}}", "{{1/9}}"],
        answerIndex: 3,
        hints: [
          "There are {{6 * 6 = 36}} equally likely ordered pairs.",
          "List every ordered pair whose sum is {{9}}: {{(3,6), (4,5), (5,4), (6,3)}}.",
        ],
        explanation:
          "There are {{4}} favourable ordered pairs out of {{36}}, giving {{4/36 = 1/9}}. Treating {{(3,6)}} and {{(6,3)}} as the same outcome wrongly halves the numerator to give {{2/36 = 1/18}}.",
      },
      {
        id: "probability-statistics-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "Out of {{40}} students, {{22}} play Badminton, {{18}} play Chess, and {{9}} play **both**. How many students play **neither**?",
        options: ["{{0}}", "{{5}}", "{{9}}", "{{13}}"],
        answerIndex: 2,
        hints: [
          "Fill the middle overlap ({{9}}) first, then subtract {{9}} from {{22}} and from {{18}}.",
          "Add Badminton-only + both + Chess-only, then subtract from {{40}}.",
        ],
        explanation:
          "Badminton only = {{22 - 9 = 13}}; Chess only = {{18 - 9 = 9}}. Total playing at least one = {{13 + 9 + 9 = 31}}, leaving {{40 - 31 = 9}} playing neither. Forgetting to subtract the overlap wrongly makes {{22 + 18 = 40}} (zero neither).",
      },
      {
        id: "probability-statistics-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "In a two-way table of {{60}} Year 9 students, {{14}} boys take the bus, {{16}} boys walk, {{18}} girls take the bus, and {{12}} girls walk. One student is picked at random from all {{60}}. What is {{P(\"Walk\")}}?",
        options: ["{{7/15}}", "{{8/15}}", "{{4/15}}", "{{2/5}}"],
        answerIndex: 0,
        hints: [
          "Add the boys who walk and the girls who walk.",
          "Divide the total walkers by {{60}} and simplify.",
        ],
        explanation:
          "Total students who walk = {{16 + 12 = 28}} out of {{60}}, so {{P(\"Walk\") = 28/60 = 7/15}}. Notice {{8/15}} is {{P(\"Bus\") = 32/60}}.",
      },
      {
        id: "probability-statistics-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "A grouped table records race times: {{0 <= t < 10}} (f = 2), {{10 <= t < 20}} (f = 5), {{20 <= t < 30}} (f = 8), {{30 <= t < 40}} (f = 5). What is the **estimated mean** time?",
        options: ["{{20}}", "{{23}}", "{{25}}", "{{115}}"],
        answerIndex: 1,
        hints: [
          "Find the four class midpoints: {{5, 15, 25, 35}}.",
          "Compute {{sum fx}} and divide by the total frequency {{2 + 5 + 8 + 5 = 20}}.",
        ],
        explanation:
          "{{sum fx = 2(5) + 5(15) + 8(25) + 5(35) = 10 + 75 + 200 + 175 = 460}}. Dividing by total frequency {{20}} gives {{460 / 20 = 23}}. Dividing {{460}} by {{4}} rows wrongly gives {{115}} (outside the data range!).",
      },
      {
        id: "probability-statistics-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Find the **interquartile range (IQR)** of the ordered data set: {{11, 14, 16, 19, 23, 27, 30}}.",
        options: ["{{19}}", "{{16}}", "{{11}}", "{{13}}"],
        answerIndex: 3,
        hints: [
          "The median is the 4th value ({{19}}). Find the median of the lower three values (LQ) and the upper three values (UQ).",
          "Calculate {{\"IQR\" = \"UQ\" - \"LQ\"}}.",
        ],
        explanation:
          "Lower half {{11, 14, 16}} gives {{LQ = 14}}; upper half {{23, 27, 30}} gives {{UQ = 27}}. Therefore {{\"IQR\" = 27 - 14 = 13}}. Notice {{19}} is the range ({{30 - 11}}) and also the median.",
      },
      {
        id: "probability-statistics-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "grouped-data-stem-leaf",
        question:
          "An ordered stem-and-leaf diagram (Key: {{3 | 5 = 35}}) has rows `1 | 2 6 8`, `2 | 1 4 7 9`, and `3 | 0 5`. What is the **median**?",
        options: ["{{21}}", "{{23}}", "{{24}}", "{{27}}"],
        answerIndex: 2,
        hints: [
          "Count the total number of leaves: {{3 + 4 + 2 = 9}} values.",
          "Find the {{(9 + 1)/2 = 5}}-th value in order.",
        ],
        explanation:
          "Counting in order: 1st = 12, 2nd = 16, 3rd = 18, 4th = 21, **5th = 24**. Miscounting to the 6th value wrongly gives {{27}}, and leaving out the stem digit would give just {{4}}.",
      },
      {
        id: "probability-statistics-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "scatter-diagrams",
        question:
          "A scatter diagram plots daily outdoor temperature against household heating cost in winter. As outdoor temperature increases, heating cost tends to decrease. Which correlation is this?",
        options: [
          "Negative correlation",
          "Positive correlation",
          "Zero correlation",
          "Direct proportion",
        ],
        answerIndex: 0,
        hints: ["Does one variable go **down** as the other goes **up**?"],
        explanation:
          "When one variable decreases as the other increases, the points slope downwards left-to-right, showing **negative correlation**.",
      },
      {
        id: "probability-statistics-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "A café plots daily temperatures from {{12°C}} to {{30°C}} against iced-tea sales and draws a line of best fit. Why is using this line to predict sales at {{55°C}} **unreliable**?",
        options: [
          "It uses interpolation inside the data",
          "It uses extrapolation outside the data",
          "It ignores the vertical axis intercept",
          "It requires a curved bar chart instead",
        ],
        answerIndex: 1,
        hints: [
          "Compare {{55°C}} with the plotted range {{12°C}} to {{30°C}}.",
          "What is the statistical name for predicting **outside** the measured data range?",
        ],
        explanation:
          "{{55°C}} lies far outside the measured range ({{12°C}}–{{30°C}}), so predicting there is **extrapolation**, which is unreliable because the linear relationship may break down beyond observed values.",
      },
      {
        id: "probability-statistics-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "When drawing a line of best fit by eye on a scatter diagram that contains one clear **outlier**, how should you treat that outlier?",
        options: [
          "Force the line straight through it",
          "Join it to the origin at zero",
          "Tilt the line halfway toward it",
          "Ignore it and follow the main trend",
        ],
        answerIndex: 3,
        hints: [
          "An outlier does not follow the overall relationship.",
          "Should a single freak data point distort predictions for everyone else?",
        ],
        explanation:
          "An outlier sits far from the pattern, so you should **ignore it** and balance the straight line evenly through the main cluster of points.",
      },
      {
        id: "probability-statistics-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "When plotting a **cumulative frequency** diagram from a grouped table, at which horizontal value should you plot the cumulative frequency for the class {{20 <= x < 30}}?",
        options: [
          "At the lower boundary {{20}}",
          "At the upper boundary {{30}}",
          "At the class midpoint {{25}}",
          "At the class width value {{10}}",
        ],
        answerIndex: 1,
        hints: [
          "Remember the mnemonic: *Mean = Middle, Cumulative = Ceiling*.",
          "Up to which value are ALL observations in {{20 <= x < 30}} guaranteed to lie?",
        ],
        explanation:
          "Cumulative frequency counts everything **less than** the top of each interval, so it is ALWAYS plotted at the **upper class boundary** ({{30}}). Plotting at the midpoint ({{25}}) is a classic exam mistake.",
      },
      {
        id: "probability-statistics-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A cumulative frequency curve represents {{60}} students' test scores. Which three cumulative frequency values do you read across from to find the **LQ**, **Median**, and **UQ**?",
        options: [
          "{{10}}, {{30}}, and {{50}}",
          "{{20}}, {{30}}, and {{40}}",
          "{{15}}, {{30}}, and {{45}}",
          "{{25}}, {{50}}, and {{75}}",
        ],
        answerIndex: 2,
        hints: [
          "Find {{25%}}, {{50%}}, and {{75%}} of {{N = 60}}.",
          "Calculate {{0.25 * 60}}, {{0.50 * 60}}, and {{0.75 * 60}}.",
        ],
        explanation:
          "For {{N = 60}}, {{25%}} is {{15}} (LQ), {{50%}} is {{30}} (Median), and {{75%}} is {{45}} (UQ). Reading at {{25, 50, 75}} only works when {{N = 100}}.",
      },
      {
        id: "probability-statistics-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A box plot shows Minimum = {{15}}, LQ = {{28}}, Median = {{40}}, UQ = {{54}}, and Maximum = {{72}}. What are its **IQR** and **Range**?",
        options: [
          "IQR = {{26}}, Range = {{57}}",
          "IQR = {{57}}, Range = {{26}}",
          "IQR = {{14}}, Range = {{57}}",
          "IQR = {{26}}, Range = {{40}}",
        ],
        answerIndex: 0,
        hints: [
          "{{\"IQR\" = \"UQ\" - \"LQ\"}} and {{\"Range\" = \"Max\" - \"Min\"}}.",
          "Compute {{54 - 28}} and {{72 - 15}}.",
        ],
        explanation:
          "{{\"IQR\" = 54 - 28 = 26}} and {{\"Range\" = 72 - 15 = 57}}. Swapping the two formulas reverses the pair, while {{54 - 40 = 14}} measures only the upper half of the box.",
      },
      {
        id: "probability-statistics-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "theoretical-experimental-probability",
        question:
          "A spinner has a {{1/4}} chance of landing on Red. Which of the following is **NOT** an acceptable way to write this probability in a formal maths exam?",
        options: ["{{0.25}}", "{{25%}}", "{{1/4}}", "{{1 : 4}}"],
        answerIndex: 3,
        hints: [
          "Formal exam probabilities may be fractions, decimals, or percentages — never ratios!",
        ],
        explanation:
          "Probabilities must be written as exact fractions ({{1/4}}), decimals ({{0.25}}), or percentages ({{25%}}), never as a ratio like {{1 : 4}}. Writing {{1 : 4}} is a classic exam trap (and as a ratio it actually splits {{5}} parts, not {{4}}).",
      },
      {
        id: "probability-statistics-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "In a Venn diagram of {{25}} students, {{8}} take Art only, {{5}} take both Art and Music, {{7}} take Music only, and {{5}} take neither. How many students are in **{{A'}}** (NOT Art)?",
        options: ["{{7}}", "{{12}}", "{{13}}", "{{5}}"],
        answerIndex: 1,
        hints: [
          "{{A'}} means every student **outside** circle {{A}} (Art).",
          "Include BOTH those who take Music only AND those who take neither.",
        ],
        explanation:
          "Students outside circle {{A}} are Music only ({{7}}) plus neither ({{5}}), giving {{7 + 5 = 12}} (equivalently {{25 - 13 = 12}}). Answering {{7}} forgets the {{5}} students outside both circles, while {{13}} counts those **inside** circle {{A}}.",
      },
      {
        id: "probability-statistics-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "grouped-data-stem-leaf",
        question:
          "A grouped table records daily screen times (minutes) for {{50}} teenagers: {{0 <= m < 30}} (f = 6), {{30 <= m < 60}} (f = 19), {{60 <= m < 90}} (f = 15), and {{90 <= m < 120}} (f = 10). What is the **modal class**?",
        options: [
          "{{19}}",
          "{{60 <= m < 90}}",
          "{{30 <= m < 60}}",
          "{{45}}",
        ],
        answerIndex: 2,
        hints: [
          "Find the row with the highest frequency, and write the **class interval** itself — not the frequency number!",
        ],
        explanation:
          "The highest frequency is {{19}}, which belongs to the interval {{30 <= m < 60}}. Writing {{19}} gives the frequency instead of the class interval, while {{60 <= m < 90}} has only the second-highest frequency ({{15}}).",
      },
      {
        id: "probability-statistics-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "Which statement is **always true** about drawing a line of best fit by eye on a scatter diagram with strong linear correlation?",
        options: [
          "It must always start at the origin {{(0, 0)}}",
          "It must pass directly through every point",
          "It must join the first and last points",
          "It is one straight line balancing the points",
        ],
        answerIndex: 3,
        hints: [
          "A line of best fit models the overall linear trend with roughly equal points above and below it.",
          "Does real-world data always have {{y = 0}} when {{x = 0}}?",
        ],
        explanation:
          "A valid line of best fit is a single straight ruler line balanced evenly through the middle of the points. Forcing it through {{(0, 0)}} or joining points dot-to-dot are two of the most common scatter-graph errors.",
      },
      {
        id: "probability-statistics-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A grouped frequency table for parcel masses starts with the class {{10 <= w < 20}} (f = 7) followed by {{20 <= w < 30}} (f = 13). At which coordinate should the **cumulative frequency curve** start?",
        options: ["{{(10, 0)}}", "{{(0, 0)}}", "{{(20, 7)}}", "{{(15, 0)}}"],
        answerIndex: 0,
        hints: [
          "Anchor the S-curve where the cumulative frequency is still {{0}}.",
          "Use the **lowest lower class boundary** from the first interval {{10 <= w < 20}}.",
        ],
        explanation:
          "Every cumulative frequency curve is anchored at **(lowest lower boundary, 0)**, which here is {{(10, 0)}} because no parcels weigh less than {{10}}. Starting at {{(0, 0)}} stretches the curve across empty values, and starting at {{(20, 7)}} leaves the S-curve floating above zero.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2 — Deeper Probability, Tables, Scatter & Cumulative Frequency
  // =========================================================================
  {
    id: "probability-statistics-m2",
    title: "MCQ Paper 2 — Sample Spaces, Venn & Comparing Box Plots",
    questions: [
      {
        id: "probability-statistics-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "Cards numbered {{1}} to {{20}} are placed in a hat and one card is drawn at random. What is the probability of picking a **prime number**?",
        options: ["{{7/20}}", "{{2/5}}", "{{9/20}}", "{{1/2}}"],
        answerIndex: 1,
        hints: [
          "Remember that {{1}} is NOT prime, and {{2}} IS the only even prime!",
          "Count all primes from {{1}} to {{20}}: {{2, 3, 5, 7, 11, 13, 17, 19}}.",
        ],
        explanation:
          "There are {{8}} prime numbers up to {{20}} ({{2, 3, 5, 7, 11, 13, 17, 19}}), so {{P(prime) = 8/20 = 2/5}}. Counting {{1}} as prime wrongly gives {{9/20}}, and forgetting {{2}} wrongly gives {{7/20}}.",
      },
      {
        id: "probability-statistics-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "A biased spinner lands on Gold {{42}} times in {{200}} spins. Using this relative frequency, how many Golds would you expect in {{500}} spins?",
        options: ["{{84}}", "{{95}}", "{{126}}", "{{105}}"],
        answerIndex: 3,
        hints: [
          "Find the relative frequency first: {{42 / 200 = 0.21}}.",
          "Multiply {{0.21 * 500}} (or multiply {{42}} by {{2.5}}).",
        ],
        explanation:
          "Relative frequency = {{42 / 200 = 0.21}}, so expected Golds in {{500}} spins = {{500 * 0.21 = 105}}. Doubling {{42}} to {{84}} corresponds to {{400}} spins, not {{500}}.",
      },
      {
        id: "probability-statistics-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "theoretical-experimental-probability",
        question:
          "Four students test the same bent coin: Ali does {{20}} flips (12 Heads), Bella does {{50}} flips (28 Heads), Chen does {{400}} flips (244 Heads), and Dev does {{120}} flips (70 Heads). Whose single estimate of {{P(Heads)}} is **most reliable**?",
        options: [
          "Ali ({{12/20 = 0.60}})",
          "Bella ({{28/50 = 0.56}})",
          "Chen ({{244/400 = 0.61}})",
          "Dev ({{70/120 ~= 0.58}})",
        ],
        answerIndex: 2,
        hints: [
          "Reliability of an experimental probability depends on the **number of trials**.",
          "Which student carried out the most flips?",
        ],
        explanation:
          "Chen carried out the largest number of trials ({{400}} flips), so random fluctuation affects Chen's relative frequency the least, making it the most reliable single estimate.",
      },
      {
        id: "probability-statistics-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sample-space-tables-venn",
        question:
          "A fair coin is tossed and a fair 6-sided die is rolled. What is the probability of getting **Heads AND an even number**?",
        options: ["{{1/4}}", "{{1/2}}", "{{1/6}}", "{{1/3}}"],
        answerIndex: 0,
        hints: [
          "Total outcomes in the sample space = {{2 * 6 = 12}}.",
          "Favourable outcomes are {{(H, 2), (H, 4), (H, 6)}}.",
        ],
        explanation:
          "There are {{3}} favourable pairs out of {{12}} equally likely pairs, giving {{3/12 = 1/4}} (also {{(1/2) * (1/2) = 1/4}}). Choosing {{1/2}} uses only one of the two conditions (just Heads, or just even), not both together.",
      },
      {
        id: "probability-statistics-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "Two fair 4-sided spinners numbered {{1, 2, 3, 4}} are spun and their scores are **multiplied**. What is {{P(\"product\" >= 8)}}?",
        options: ["{{1/4}}", "{{3/8}}", "{{5/16}}", "{{1/2}}"],
        answerIndex: 1,
        hints: [
          "There are {{4 * 4 = 16}} equally likely pairs.",
          "List every pair with product at least {{8}}: {{(2,4), (3,3), (3,4), (4,2), (4,3), (4,4)}}.",
        ],
        explanation:
          "Counting carefully, {{6}} pairs give a product of {{8}} or more ({{8, 9, 12, 8, 12, 16}}) out of {{16}}, so {{P = 6/16 = 3/8}}. Forgetting one of {{(2,4)}} or {{(4,2)}} wrongly gives {{5/16}}.",
      },
      {
        id: "probability-statistics-m2-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sample-space-tables-venn",
        question:
          "In a group of {{50}} students, {{28}} study French, {{24}} study Spanish, and {{6}} study **neither** language. How many students study **both** French and Spanish?",
        options: ["{{2}}", "{{4}}", "{{6}}", "{{8}}"],
        answerIndex: 3,
        hints: [
          "First find how many students study **at least one** language: {{50 - 6 = 44}}.",
          "Compare {{28 + 24 = 52}} with {{44}} — the excess is the double-counted overlap!",
        ],
        explanation:
          "Exactly {{50 - 6 = 44}} students are inside the two Venn circles. Since {{28 + 24 = 52}}, the overlap counted twice is {{52 - 44 = 8}} students. Subtracting {{50}} instead of {{44}} wrongly gives {{2}}.",
      },
      {
        id: "probability-statistics-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "A grouped table shows distances (km) of {{30}} walks: {{0 <= d < 5}} (f = 3), {{5 <= d < 10}} (f = 7), {{10 <= d < 15}} (f = 12), {{15 <= d < 20}} (f = 8). Which interval is the **median class**?",
        options: [
          "{{10 <= d < 15}}",
          "{{5 <= d < 10}}",
          "{{15 <= d < 20}}",
          "{{0 <= d < 5}}",
        ],
        answerIndex: 0,
        hints: [
          "Find the running totals (cumulative frequencies): {{3, 10, 22, 30}}.",
          "For {{30}} values, where does the {{15.5}}-th value fall?",
        ],
        explanation:
          "The cumulative frequencies are {{3, 10, 22, 30}}. The running total goes from {{10}} to {{22}} in the class {{10 <= d < 15}}, so the 15th and 16th values are both in that class.",
      },
      {
        id: "probability-statistics-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Estimate the **mean** from this grouped table: {{0 <= x < 4}} (f = 4), {{4 <= x < 8}} (f = 6), {{8 <= x < 12}} (f = 7), {{12 <= x < 16}} (f = 3).",
        options: ["{{7.0}}", "{{8.0}}", "{{7.8}}", "{{8.4}}"],
        answerIndex: 2,
        hints: [
          "Class midpoints are {{2, 6, 10, 14}}.",
          "Calculate {{(4*2 + 6*6 + 7*10 + 3*14) / 20}}.",
        ],
        explanation:
          "{{sum fx = 8 + 36 + 70 + 42 = 156}}, and total frequency {{sum f = 4 + 6 + 7 + 3 = 20}}, so estimated mean = {{156 / 20 = 7.8}}. Taking the average of the midpoints ({{8.0}}) ignores the unequal frequencies.",
      },
      {
        id: "probability-statistics-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "An ordered stem-and-leaf diagram (Key: {{4 | 2 = 4.2 cm}}) shows rows `3 | 4 8`, `4 | 1 2 5 9`, `5 | 0 6`. What is the **range** of the data?",
        options: ["{{22 cm}}", "{{2.2 cm}}", "{{1.6 cm}}", "{{2.0 cm}}"],
        answerIndex: 1,
        hints: [
          "Read the Key carefully: `3 | 4` means {{3.4 cm}} and `5 | 6` means {{5.6 cm}}.",
          "Subtract Minimum from Maximum: {{5.6 - 3.4}}.",
        ],
        explanation:
          "Using the Key {{4 | 2 = 4.2 cm}}, the largest value is {{5.6 cm}} and the smallest is {{3.4 cm}}, giving Range = {{5.6 - 3.4 = 2.2 cm}}. Ignoring the decimal point in the Key wrongly gives {{22 cm}}.",
      },
      {
        id: "probability-statistics-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "A line of best fit for a scatter plot (with {{x}} from {{2}} to {{20}}) has equation {{y = 2.5x + 15}}. What is the estimated value of {{y}} when {{x = 12}}?",
        options: ["{{30}}", "{{35}}", "{{40}}", "{{45}}"],
        answerIndex: 3,
        hints: [
          "Substitute {{x = 12}} into {{y = 2.5x + 15}}.",
          "Multiply {{2.5 * 12}} first, then add {{15}}.",
        ],
        explanation:
          "{{y = 2.5(12) + 15 = 30 + 15 = 45}}. Forgetting to add the y-intercept {{15}} wrongly stops at {{30}}.",
      },
      {
        id: "probability-statistics-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "Across primary school pupils aged 5–11, shoe size and reading test score show strong **positive correlation**. What is the best statistical conclusion?",
        options: [
          "Older pupils have both larger feet and better reading",
          "Buying bigger shoes directly improves reading ability",
          "Reading more books makes children's feet grow faster",
          "There must be zero correlation in secondary schools",
        ],
        answerIndex: 0,
        hints: [
          "Remember: correlation does NOT prove causation!",
          "What hidden third variable increases both foot size and reading skill?",
        ],
        explanation:
          "**Age** is a confounding variable that drives both shoe size and reading ability upward together—so correlation here does NOT mean one causes the other.",
      },
      {
        id: "probability-statistics-m2-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "scatter-diagrams",
        question:
          "A scatter diagram of students' house numbers against their maths scores shows points scattered randomly all over the grid. What should you conclude?",
        options: [
          "Weak positive correlation; draw a gentle slope",
          "Weak negative correlation; draw a flat line",
          "Zero correlation; do not draw a line of best fit",
          "Strong correlation once the outliers are removed",
        ],
        answerIndex: 2,
        hints: [
          "Is there any linear relationship between a house number and a maths score?",
        ],
        explanation:
          "Randomly scattered points indicate **zero (no) correlation**, so a line of best fit would be meaningless and must NOT be drawn.",
      },
      {
        id: "probability-statistics-m2-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "Five consecutive class intervals have frequencies {{5, 11, 18, 10, 6}}. What are the five **cumulative frequencies** in order?",
        options: [
          "{{5, 11, 18, 10, 6}}",
          "{{5, 16, 29, 39, 45}}",
          "{{5, 16, 34, 46, 52}}",
          "{{5, 16, 34, 44, 50}}",
        ],
        answerIndex: 3,
        hints: [
          "Cumulative frequency is the **running total**: add each new frequency to the previous total.",
          "{{5}}, {{5 + 11 = 16}}, {{16 + 18 = 34}}, ...",
        ],
        explanation:
          "Running totals are {{5}}, {{5 + 11 = 16}}, {{16 + 18 = 34}}, {{34 + 10 = 44}}, and {{44 + 6 = 50}}.",
      },
      {
        id: "probability-statistics-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A cumulative frequency curve shows the exam marks of {{120}} students. At mark {{65}}, the cumulative frequency is {{90}}. How many students scored **more than** {{65}} marks?",
        options: ["{{90}}", "{{30}}", "{{45}}", "{{55}}"],
        answerIndex: 1,
        hints: [
          "A cumulative frequency of {{90}} means {{90}} students scored **65 or less**.",
          "Subtract {{90}} from the total number of students {{120}}.",
        ],
        explanation:
          "Since {{90}} students scored {{65}} or less, the number scoring **more than** {{65}} is {{120 - 90 = 30}}. Answering {{90}} forgets to subtract from {{120}}.",
      },
      {
        id: "probability-statistics-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "Class A has Median = {{62}} and IQR = {{18}} on a test. Class B has Median = {{58}} and IQR = {{10}}. Which statement correctly compares both distributions?",
        options: [
          "Class A scored higher on average, while Class B was more consistent",
          "Class B scored higher on average, while Class A was more consistent",
          "Class A scored higher on average and was also more consistent",
          "Class B scored higher on average and was also more consistent",
        ],
        answerIndex: 0,
        hints: [
          "Higher **median** = higher average score.",
          "**Smaller IQR** = middle 50% packed tighter = **more consistent**!",
        ],
        explanation:
          "Class A's higher median ({{62 > 58}}) means higher scores on average, while Class B's smaller IQR ({{10 < 18}}) means less spread and therefore **more consistent** scores.",
      },
      {
        id: "probability-statistics-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "theoretical-experimental-probability",
        question:
          "A student calculates four probabilities for different events: {{0.85}}, {{7/8}}, {{1.15}}, and {{40%}}. Which value **cannot** possibly be a valid probability?",
        options: ["{{0.85}}", "{{7/8}}", "{{1.15}}", "{{40%}}"],
        answerIndex: 2,
        hints: [
          "Every valid probability must satisfy {{0 <= p <= 1}} (from {{0%}} to {{100%}}).",
        ],
        explanation:
          "Since every probability lies between {{0}} and {{1}} inclusive, {{1.15}} is impossible because it exceeds {{1}} ({{115%}}). Percentages like {{40%}} ({{0.4}}) and proper fractions like {{7/8}} ({{0.875}}) are completely valid probabilities.",
      },
      {
        id: "probability-statistics-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "In a café survey of {{90}} customers, {{50}} ordered Coffee and the rest ordered Tea. Of the {{54}} adults, {{35}} ordered Coffee; the remaining customers were children. What is the probability that a randomly chosen **Tea drinker** is a **child**?",
        options: ["{{7/30}}", "{{7/12}}", "{{19/40}}", "{{21/40}}"],
        answerIndex: 3,
        hints: [
          "Complete the two-way table: total Tea = {{90 - 50 = 40}}, total Children = {{90 - 54 = 36}}, and Adult Tea = {{54 - 35 = 19}}.",
          "Find Child Tea ({{40 - 19 = 21}}), then divide by the **Tea total** ({{40}}) — not by {{90}}!",
        ],
        explanation:
          "Completing the table gives {{40}} Tea drinkers in total ({{19}} adults and {{21}} children), so {{P(\"Child given Tea\") = 21/40}}. Dividing {{21}} by all {{90}} customers wrongly gives {{7/30}}, and dividing by all {{36}} children wrongly gives {{7/12}}.",
      },
      {
        id: "probability-statistics-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Seven biology quiz marks are recorded in random order: {{28, 14, 35, 19, 24, 16, 31}}. What is the **median** mark?",
        options: ["{{19}}", "{{24}}", "{{21}}", "{{28}}"],
        answerIndex: 1,
        hints: [
          "Always **sort the values from smallest to largest** BEFORE picking the middle number!",
          "In the ordered list of {{7}} marks, pick the {{(7 + 1)/2 = 4}}-th value.",
        ],
        explanation:
          "Ordering the marks gives {{14, 16, 19, 24, 28, 31, 35}}, so the 4th (middle) value is {{24}}. Picking {{19}} comes from taking the middle number in the **unsorted** list without ordering first.",
      },
      {
        id: "probability-statistics-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "A botanist plots plant age from {{4}} weeks to {{18}} weeks against plant height and finds strong positive correlation. For which age is using the line of best fit an example of **interpolation**?",
        options: [
          "{{2}} weeks",
          "{{24}} weeks",
          "{{11}} weeks",
          "{{30}} weeks",
        ],
        answerIndex: 2,
        hints: [
          "**Interpolation** means predicting **inside** the observed range of plotted data.",
          "Check which age lies between {{4}} weeks and {{18}} weeks.",
        ],
        explanation:
          "{{11}} weeks lies inside the measured range of {{4}} to {{18}} weeks, so predicting height there is **interpolation** (reliable when correlation is strong). Predicting at {{2}}, {{24}}, or {{30}} weeks extends outside the plotted range and is **extrapolation**.",
      },
      {
        id: "probability-statistics-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "On a box plot of {{80}} marathon runners' times, the right whisker (from UQ to Max) is three times as long as the left whisker (from Min to LQ). How do the numbers of runners in the two whiskers compare?",
        options: [
          "Both whiskers represent about {{20}} runners each",
          "The right whisker represents {{60}} runners total",
          "The left whisker represents only {{10}} runners",
          "The right whisker holds three times as many runners",
        ],
        answerIndex: 0,
        hints: [
          "Every one of the four sections on a box plot represents the same percentage of the data.",
          "Calculate {{25%}} of {{80}} runners.",
        ],
        explanation:
          "Each section of a box plot (left whisker, left half-box, right half-box, right whisker) contains exactly {{25%}} of the data, which is {{0.25 * 80 = 20}} runners in each whisker. Assuming a longer whisker holds more runners is a classic box-plot misconception — it only means those {{20}} times are more spread out.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3 — Multi-Step, Conditional Tables, Unequal Widths & Reverse
  // =========================================================================
  {
    id: "probability-statistics-m3",
    title: "MCQ Paper 3 — Conditional Tables, Unequal Widths & Stretch",
    questions: [
      {
        id: "probability-statistics-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "theoretical-experimental-probability",
        question:
          "A bag contains only red, blue, and green marbles. {{P(red) = 0.4}}, and the ratio of blue to green marbles is {{1 : 2}}. What is {{P(green)}}?",
        options: ["{{0.2}}", "{{0.3}}", "{{0.6}}", "{{0.4}}"],
        answerIndex: 3,
        hints: [
          "First find the combined probability of blue or green: {{1 - 0.4 = 0.6}}.",
          "Share {{0.6}} in the ratio {{1 : 2}} ({{3}} parts total).",
        ],
        explanation:
          "Blue and green share the remaining {{1 - 0.4 = 0.6}} in the ratio {{1 : 2}}. One part is {{0.6 / 3 = 0.2}}, so {{P(blue) = 0.2}} and {{P(green) = 2 * 0.2 = 0.4}}.",
      },
      {
        id: "probability-statistics-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "To test a weighted die, Leo rolls it {{200}} times and gets {{38}} sixes; Mia rolls the same die {{300}} times and gets {{72}} sixes. Combining ALL their data, what is the best estimate of {{P(6)}}?",
        options: ["{{0.19}}", "{{0.22}}", "{{0.24}}", "{{0.215}}"],
        answerIndex: 1,
        hints: [
          "Combine total sixes ({{38 + 72}}) and total rolls ({{200 + 300}}) — do NOT just average {{0.19}} and {{0.24}}!",
          "Compute {{110 / 500}}.",
        ],
        explanation:
          "Combined sixes = {{38 + 72 = 110}} out of {{200 + 300 = 500}} rolls, giving {{110 / 500 = 0.22}}. Averaging {{0.19}} and {{0.24}} wrongly gives {{0.215}} because Mia did more rolls than Leo.",
      },
      {
        id: "probability-statistics-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "theoretical-experimental-probability",
        question:
          "A biased coin has {{P(Heads) = 0.65}}. If it is flipped {{800}} times, how many **Tails** would you expect?",
        options: ["{{280}}", "{{520}}", "{{400}}", "{{320}}"],
        answerIndex: 0,
        hints: [
          "Find {{P(Tails) = 1 - 0.65 = 0.35}} first.",
          "Multiply {{800 * 0.35}}.",
        ],
        explanation:
          "{{P(Tails) = 1 - 0.65 = 0.35}}, so expected Tails = {{800 * 0.35 = 280}}. Multiplying {{800 * 0.65 = 520}} gives expected **Heads** instead of Tails.",
      },
      {
        id: "probability-statistics-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "Two fair 6-sided dice are rolled. What is the probability of rolling a **double** (both dice showing the same number)?",
        options: ["{{1/36}}", "{{1/12}}", "{{1/6}}", "{{1/3}}"],
        answerIndex: 2,
        hints: [
          "List the doubles: {{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)}}.",
          "Divide by the {{36}} equally likely pairs.",
        ],
        explanation:
          "There are {{6}} doubles out of {{36}} outcomes, so {{P(double) = 6/36 = 1/6}}. Notice {{1/36}} is the probability of one **specific** double (such as double 6).",
      },
      {
        id: "probability-statistics-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "In a survey of {{60}} pupils: {{30}} are in Year 9 ({{18}} prefer Swimming, {{12}} prefer Running) and {{30}} are in Year 10 ({{10}} prefer Swimming, {{20}} prefer Running). A pupil is chosen at random **from Year 9**. What is the probability they prefer Swimming?",
        options: ["{{3/10}}", "{{7/15}}", "{{9/14}}", "{{3/5}}"],
        answerIndex: 3,
        hints: [
          "Watch the denominator: the pupil is chosen **from Year 9** ({{30}} pupils), not from all {{60}}!",
          "Compute {{18 / 30}} and simplify.",
        ],
        explanation:
          "Out of the {{30}} Year 9 pupils, {{18}} prefer Swimming, giving {{18/30 = 3/5}}. Using all {{60}} pupils as the denominator wrongly gives {{18/60 = 3/10}}.",
      },
      {
        id: "probability-statistics-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "In a Venn diagram of {{30}} items: {{X}} only has {{9}}, {{X ∩ Y}} has {{6}}, {{Y}} only has {{11}}, and outside both circles has {{4}}. What is {{P(X ∪ Y)}}?",
        options: ["{{1/5}}", "{{13/15}}", "{{2/3}}", "{{1/2}}"],
        answerIndex: 1,
        hints: [
          "{{X ∪ Y}} means everything inside circle {{X}} OR circle {{Y}} (including the overlap).",
          "Add {{9 + 6 + 11}} and divide by {{30}}.",
        ],
        explanation:
          "Elements in {{X ∪ Y}} = {{9 + 6 + 11 = 26}} out of {{30}}, so {{P(X ∪ Y) = 26/30 = 13/15}}. Notice {{6/30 = 1/5}} is {{P(X ∩ Y)}}, and {{20/30 = 2/3}} wrongly excludes the overlap.",
      },
      {
        id: "probability-statistics-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "grouped-data-stem-leaf",
        question:
          "A grouped table has **unequal** class widths: {{0 <= t < 10}} (f = 6), {{10 <= t < 20}} (f = 8), and {{20 <= t < 40}} (f = 6). What is the **estimated mean**?",
        options: ["{{16.5}}", "{{15.0}}", "{{18.0}}", "{{20.0}}"],
        answerIndex: 0,
        hints: [
          "Careful with the third midpoint: the midpoint of {{20 <= t < 40}} is {{(20 + 40)/2 = 30}}, NOT {{25}}!",
          "Compute {{(6*5 + 8*15 + 6*30) / 20}}.",
        ],
        explanation:
          "Midpoints are {{5, 15, 30}}, so {{sum fx = 30 + 120 + 180 = 330}} and total frequency = {{20}}, giving {{330 / 20 = 16.5}}. Assuming the third midpoint is {{25}} wrongly gives {{15.0}}.",
      },
      {
        id: "probability-statistics-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Find the **IQR** of the {{8}} ordered values: {{6, 9, 12, 15, 19, 22, 26, 30}}. (Take the quartiles as the medians of the lower and upper halves.)",
        options: ["{{12.5}}", "{{14.0}}", "{{13.5}}", "{{24.0}}"],
        answerIndex: 2,
        hints: [
          "Split into lower half ({{6, 9, 12, 15}}) and upper half ({{19, 22, 26, 30}}).",
          "Find the median of each 4-number half: {{LQ = 10.5}} and {{UQ = 24}}, then subtract.",
        ],
        explanation:
          "{{LQ = (9 + 12)/2 = 10.5}} and {{UQ = (22 + 26)/2 = 24}}, so {{\"IQR\" = 24 - 10.5 = 13.5}}. Notice {{24.0}} is the full range ({{30 - 6}}).",
      },
      {
        id: "probability-statistics-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "An ordered stem-and-leaf diagram (Key: {{2 | 3 = 23}}) has rows `2 | 3 5 5 8` and `3 | 1 4 4 4 7`. What are the **mode** and **median**?",
        options: [
          "Mode = {{25}}, Median = {{31}}",
          "Mode = {{34}}, Median = {{28}}",
          "Mode = {{4}}, Median = {{31}}",
          "Mode = {{34}}, Median = {{31}}",
        ],
        answerIndex: 3,
        hints: [
          "Mode = value appearing most often (don't forget the stem digit {{3}}!).",
          "There are {{9}} values total, so the median is the 5th value in order.",
        ],
        explanation:
          "{{34}} appears three times (the mode), and the 5th of the {{9}} ordered values ({{23, 25, 25, 28, 31, 34, 34, 34, 37}}) is {{31}}. Writing Mode = {{4}} forgets to read the stem digit.",
      },
      {
        id: "probability-statistics-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "scatter-diagrams",
        question:
          "A straight line of best fit passes through {{(4, 80)}} and {{(10, 50)}}. What value of {{y}} does it predict when {{x = 7}}?",
        options: ["{{65}}", "{{60}}", "{{70}}", "{{55}}"],
        answerIndex: 0,
        hints: [
          "Notice {{x = 7}} is **exactly halfway** between {{x = 4}} and {{x = 10}}!",
          "Or find the gradient {{m = (50 - 80) / (10 - 4) = -5}} and step {{3}} units right from {{(4, 80)}}.",
        ],
        explanation:
          "Since {{7}} is the midpoint of {{4}} and {{10}}, {{y}} is the midpoint of {{80}} and {{50}}: {{(80 + 50)/2 = 65}} (equivalently {{y = -5x + 100}}, giving {{-5(7) + 100 = 65}}).",
      },
      {
        id: "probability-statistics-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Why is the **interquartile range (IQR)** often preferred over the **range** when comparing the spread of two distributions?",
        options: [
          "The IQR is always larger than the range",
          "The IQR uses every single value equally",
          "The IQR is not affected by extreme outliers",
          "The IQR equals half of the data's mean",
        ],
        answerIndex: 2,
        hints: [
          "Which two values determine the range, and which determine the IQR?",
          "What happens if one freak value is ten times larger than all the others?",
        ],
        explanation:
          "Because the IQR measures only the spread of the **middle 50%** ({{UQ - LQ}}), extreme high or low outliers at the ends cannot distort it—unlike the range ({{Max - Min}}).",
      },
      {
        id: "probability-statistics-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "On any box plot, approximately what **percentage** of the data lies between the **Lower Quartile (LQ)** and the **Maximum**?",
        options: ["{{50%}}", "{{75%}}", "{{25%}}", "{{66%}}"],
        answerIndex: 1,
        hints: [
          "Each of the 4 sections of a box plot contains {{25%}} of the data.",
          "Count how many sections lie between LQ and Maximum (left half of box + right half of box + right whisker).",
        ],
        explanation:
          "Three of the four quarters lie above the Lower Quartile (LQ → Median, Median → UQ, and UQ → Max), which is {{3 * 25% = 75%}} of the data.",
      },
      {
        id: "probability-statistics-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A cumulative frequency curve represents {{160}} athletes' scores. Exactly {{20%}} of the athletes scored **more than** {{75}} points. What is the cumulative frequency at {{75}} points?",
        options: ["{{128}}", "{{32}}", "{{140}}", "{{80}}"],
        answerIndex: 0,
        hints: [
          "If {{20%}} scored MORE than {{75}}, what percentage scored {{75}} or LESS?",
          "Calculate {{80%}} of {{160}} (or {{160 - 0.2 * 160}}).",
        ],
        explanation:
          "{{20%}} of {{160}} is {{32}} athletes scoring above {{75}}, so {{160 - 32 = 128}} athletes scored {{75}} or less (CF = {{128}}). Answering {{32}} gives the upper tail rather than the cumulative frequency.",
      },
      {
        id: "probability-statistics-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A box plot is drawn with Minimum = {{8}}, Range = {{42}}, Lower Quartile = {{16}}, and IQR = {{19}}. What are the **Upper Quartile** and **Maximum**?",
        options: [
          "UQ = {{35}}, Max = {{42}}",
          "UQ = {{27}}, Max = {{50}}",
          "UQ = {{35}}, Max = {{50}}",
          "UQ = {{38}}, Max = {{50}}",
        ],
        answerIndex: 2,
        hints: [
          "Use {{\"UQ\" = \"LQ\" + \"IQR\"}} and {{\"Max\" = \"Min\" + \"Range\"}}.",
          "Calculate {{16 + 19}} and {{8 + 42}}.",
        ],
        explanation:
          "{{\"UQ\" = 16 + 19 = 35}} and {{\"Max\" = 8 + 42 = 50}}. Forgetting to add the Minimum ({{8}}) to the Range wrongly leaves Max = {{42}}.",
      },
      {
        id: "probability-statistics-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "grouped-data-stem-leaf",
        question:
          "A grouped table has intervals {{0 <= x < 10}} (f = 4), {{10 <= x < 20}} (f = {{k}}), and {{20 <= x < 30}} (f = 6). If the **estimated mean** is {{16}}, what is the value of {{k}}?",
        options: ["{{6}}", "{{8}}", "{{12}}", "{{10}}"],
        answerIndex: 3,
        hints: [
          "Use midpoints {{5, 15, 25}}: {{sum fx = 4(5) + 15k + 6(25) = 170 + 15k}} and {{sum f = 10 + k}}.",
          "Solve {{(170 + 15k) / (10 + k) = 16}}.",
        ],
        explanation:
          "Cross-multiplying gives {{170 + 15k = 16(10 + k) = 160 + 16k}}, so {{k = 170 - 160 = 10}}. Check: {{(20 + 150 + 150) / 20 = 320 / 20 = 16}}.",
      },
      {
        id: "probability-statistics-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "theoretical-experimental-probability",
        question:
          "A box contains {{9}} yellow balls, {{6}} white balls, and {{n}} black balls. One ball is chosen at random. If {{P(\"black\") = 2/5}}, what is the value of {{n}}?",
        options: ["{{6}}", "{{10}}", "{{15}}", "{{25}}"],
        answerIndex: 1,
        hints: [
          "The total number of balls is {{9 + 6 + n = 15 + n}}, so set {{n / (15 + n) = 2/5}}.",
          "Or note that the {{15}} non-black balls make up {{1 - 2/5 = 3/5}} of the total!",
        ],
        explanation:
          "Cross-multiplying {{n / (15 + n) = 2/5}} gives {{5n = 30 + 2n}}, so {{3n = 30}} and {{n = 10}} (check: {{10/25 = 2/5}}). Taking {{2/5}} of {{15}} wrongly gives {{6}} because it forgets that the {{n}} black balls are part of the total, while {{25}} is the total number of balls.",
      },
      {
        id: "probability-statistics-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sample-space-tables-venn",
        question:
          "In a Venn diagram of {{40}} students, {{14}} take Biology only, {{6}} take both Biology and Chemistry, {{12}} take Chemistry only, and {{8}} take neither. Given that a randomly selected student takes **Biology**, what is the probability they also take **Chemistry**?",
        options: ["{{3/10}}", "{{3/20}}", "{{1/3}}", "{{3/7}}"],
        answerIndex: 0,
        hints: [
          "Restrict your denominator to the students who take **Biology** ({{14 + 6 = 20}}).",
          "Divide the overlap ({{6}}) by {{20}} and simplify.",
        ],
        explanation:
          "Altogether {{14 + 6 = 20}} students take Biology, and {{6}} of them also take Chemistry, giving {{6/20 = 3/10}}. Dividing by all {{40}} students wrongly gives {{3/20}}, and dividing by Biology-only ({{14}}) wrongly gives {{3/7}}.",
      },
      {
        id: "probability-statistics-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Five ordered quiz scores are {{12, 15, 18, 20, 23}}. A sixth student joins and scores an outlier mark of {{95}}. By how much does the **range** increase?",
        options: ["{{83}}", "{{11}}", "{{72}}", "{{95}}"],
        answerIndex: 2,
        hints: [
          "Calculate the original range ({{23 - 12}}) and the new range ({{95 - 12}}).",
          "Find the difference between the new range and the original range.",
        ],
        explanation:
          "The original range is {{23 - 12 = 11}} and the new range is {{95 - 12 = 83}}, so the range increases by {{83 - 11 = 72}} (notice {{95 - 23 = 72}}). Answering {{83}} gives the **new range** instead of the increase.",
      },
      {
        id: "probability-statistics-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "scatter-diagrams",
        question:
          "A scatter plot shows remaining battery charge {{y}} (in %) against hours of video playback {{x}}. The line of best fit passes through {{(2, 76)}} and {{(6, 44)}}. What is the equation of this line?",
        options: [
          "{{y = 8x + 60}}",
          "{{y = -8x + 92}}",
          "{{y = -8x + 76}}",
          "{{y = -4x + 84}}",
        ],
        answerIndex: 1,
        hints: [
          "Find the gradient first: {{m = (44 - 76) / (6 - 2)}}.",
          "Substitute {{(2, 76)}} into {{y = mx + c}} to solve for the y-intercept {{c}}.",
        ],
        explanation:
          "Gradient {{m = (44 - 76) / (6 - 2) = -32 / 4 = -8}}. Substituting {{(2, 76)}} into {{y = -8x + c}} gives {{76 = -16 + c}}, so {{c = 92}} and {{y = -8x + 92}}. Writing {{y = -8x + 76}} mistakenly uses the y-coordinate at {{x = 2}} as the y-intercept.",
      },
      {
        id: "probability-statistics-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A cumulative frequency table for test scores gives: up to {{20}} marks, CF = {{9}}; up to {{40}} marks, CF = {{27}}; up to {{60}} marks, CF = {{61}}; up to {{80}} marks, CF = {{80}}. What is the **frequency** of the class {{40 <= m < 60}}?",
        options: ["{{61}}", "{{27}}", "{{19}}", "{{34}}"],
        answerIndex: 3,
        hints: [
          "Cumulative frequency is a running total — subtract consecutive cumulative frequencies to recover an individual class frequency.",
          "Calculate {{CF(60) - CF(40) = 61 - 27}}.",
        ],
        explanation:
          "Since {{27}} students scored under {{40}} and {{61}} scored under {{60}}, the number inside {{40 <= m < 60}} is {{61 - 27 = 34}}. Answering {{61}} reads the cumulative total directly instead of subtracting the previous class total, while {{19}} is the frequency of {{60 <= m < 80}}.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4 — Mixed Fluency & Misconceptions
  // =========================================================================
  {
    id: "probability-statistics-m4",
    title: "MCQ Paper 4 — Mixed Fluency & Misconceptions",
    questions: [
      {
        id: "probability-statistics-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "theoretical-experimental-probability",
        question:
          "A fair 12-sided die numbered {{1}} to {{12}} is rolled once. What is the probability of rolling a **factor of 12**?",
        options: ["{{1/3}}", "{{1/2}}", "{{5/12}}", "{{7/12}}"],
        answerIndex: 1,
        hints: [
          "List every factor of {{12}} systematically in factor pairs — don't forget {{1}} and {{12}} themselves!",
        ],
        explanation:
          "The factors of {{12}} are {{1, 2, 3, 4, 6, 12}} — that is {{6}} favourable outcomes out of {{12}}, so {{P = 6/12 = 1/2}}. Forgetting {{1}} or {{12}} wrongly gives {{5/12}}, and forgetting both gives {{4/12 = 1/3}}.",
      },
      {
        id: "probability-statistics-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "The letters of the word **STATISTICS** are written on separate cards and one card is picked at random. What is {{P(\"not a T\")}}?",
        options: ["{{3/10}}", "{{4/5}}", "{{3/5}}", "{{7/10}}"],
        answerIndex: 3,
        hints: [
          "Count the total number of letters in **STATISTICS** ({{10}}) and how many of them are T ({{3}}).",
          "Use {{P(\"not a T\") = 1 - P(\"T\")}}.",
        ],
        explanation:
          "There are {{10}} letters in STATISTICS, of which {{3}} are T, so {{P(\"T\") = 3/10}} and {{P(\"not a T\") = 1 - 3/10 = 7/10}}. Answering {{3/10}} gives {{P(\"T\")}} instead of its complement.",
      },
      {
        id: "probability-statistics-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "A weather record for April over {{5}} years ({{150}} days total) shows it rained on {{45}} days. Based on this relative frequency, on how many days would you expect **no rain** in a {{30}}-day month?",
        options: ["{{21}}", "{{9}}", "{{15}}", "{{24}}"],
        answerIndex: 0,
        hints: [
          "Find the relative frequency of rain first: {{45 / 150 = 0.3}}, so {{P(\"no rain\") = 1 - 0.3 = 0.7}}.",
          "Multiply {{30 * 0.7}}.",
        ],
        explanation:
          "Relative frequency of rain is {{45 / 150 = 0.3}}, so {{P(\"no rain\") = 0.7}} and expected dry days = {{30 * 0.7 = 21}}. Answering {{9}} calculates expected **rainy** days ({{30 * 0.3}}) instead of days with no rain.",
      },
      {
        id: "probability-statistics-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "A fair coin is flipped {{200}} times. The theoretical expected number of Heads is {{100}}. In an actual experiment, Priya gets {{104}} Heads. Which conclusion is correct?",
        options: [
          "The coin is definitely biased toward Heads",
          "Priya made an error counting the 200 flips",
          "Small random variation around {{100}} is normal",
          "The next four flips are guaranteed to be Tails",
        ],
        answerIndex: 2,
        hints: [
          "Does 'expected frequency' mean you must hit the exact number every single time?",
          "Think about normal random variation around a long-run average.",
        ],
        explanation:
          "Expected frequency is the theoretical long-run average, so landing {{4}} away from {{100}} in {{200}} flips is completely normal random variation. Claiming the next four flips must be Tails is the Gambler's Fallacy.",
      },
      {
        id: "probability-statistics-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sample-space-tables-venn",
        question:
          "A fair 3-sided spinner labelled {{1, 2, 3}} is spun and a fair 6-sided die is rolled. How many equally likely ordered outcomes are in the complete sample space?",
        options: ["{{9}}", "{{18}}", "{{12}}", "{{36}}"],
        answerIndex: 1,
        hints: [
          "For two combined trials with {{m}} and {{n}} equally likely outcomes, the 2D sample space grid has {{m * n}} cells.",
        ],
        explanation:
          "Each of the {{3}} spinner results pairs with any of the {{6}} die faces, giving {{3 * 6 = 18}} equally likely ordered outcomes. Adding {{3 + 6 = 9}} is a common mistake that forgets every combination pairs up.",
      },
      {
        id: "probability-statistics-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "Two fair 6-sided dice are rolled and the **positive difference** between the two numbers is recorded. What is {{P(\"difference\" = 2)}}?",
        options: ["{{2/9}}", "{{1/9}}", "{{1/6}}", "{{5/18}}"],
        answerIndex: 0,
        hints: [
          "There are {{36}} equally likely ordered pairs in the 6-by-6 sample space grid.",
          "Count BOTH directions: {{(1,3),(2,4),(3,5),(4,6)}} AND {{(3,1),(4,2),(5,3),(6,4)}}.",
        ],
        explanation:
          "There are {{8}} ordered pairs whose positive difference is {{2}} out of {{36}}, giving {{8/36 = 2/9}}. Counting only {{(1,3),(2,4),(3,5),(4,6)}} and ignoring the reversed pairs wrongly halves the answer to {{4/36 = 1/9}}.",
      },
      {
        id: "probability-statistics-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "In a two-way table of {{100}} library visitors, {{62}} borrowed Fiction and the rest borrowed Non-Fiction. Exactly {{45}} visitors were adults, and {{29}} of those adults borrowed Fiction. How many **children** borrowed **Non-Fiction**?",
        options: ["{{16}}", "{{33}}", "{{38}}", "{{22}}"],
        answerIndex: 3,
        hints: [
          "Find Total Non-Fiction ({{100 - 62 = 38}}) and Adult Non-Fiction ({{45 - 29 = 16}}).",
          "Subtract Adult Non-Fiction from Total Non-Fiction to find Child Non-Fiction.",
        ],
        explanation:
          "Total Non-Fiction = {{100 - 62 = 38}} and Adult Non-Fiction = {{45 - 29 = 16}}, leaving {{38 - 16 = 22}} children who borrowed Non-Fiction (check: {{55}} children = {{33}} Fiction + {{22}} Non-Fiction). Answering {{16}} gives Adult Non-Fiction instead.",
      },
      {
        id: "probability-statistics-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "A Venn diagram shows which of the {{32}} members of a coding club use Python ({{P}}) and Scratch ({{S}}): {{11}} use Python only, {{8}} use both, {{9}} use Scratch only, and {{4}} use neither. What is {{P(P ∩ S)}}?",
        options: ["{{7/8}}", "{{19/32}}", "{{1/4}}", "{{5/8}}"],
        answerIndex: 2,
        hints: [
          "Check the symbol carefully: {{∩}} means **AND** (the middle intersection overlap).",
          "Divide the number in the overlap ({{8}}) by the total ({{32}}) and simplify.",
        ],
        explanation:
          "{{P ∩ S}} is the intersection (both Python AND Scratch), which contains {{8}} of the {{32}} members, giving {{8/32 = 1/4}}. Confusing {{∩}} with {{∪}} (union) wrongly gives {{28/32 = 7/8}}.",
      },
      {
        id: "probability-statistics-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Why is the mean calculated from a grouped frequency table called an **estimated** mean?",
        options: [
          "The exact raw data values inside each class are unknown",
          "The frequencies in the table are rounded to the nearest ten",
          "The total frequency is always divided by the number of rows",
          "Class intervals can never have the same width across rows",
        ],
        answerIndex: 0,
        hints: [
          "When data are placed into intervals like {{10 <= x < 20}}, do we still know each individual score?",
        ],
        explanation:
          "Once raw observations are grouped into class intervals, the exact individual values are lost and we approximate each class by its midpoint — so the result is an **estimate**. Frequencies themselves are exact counts, not rounded numbers.",
      },
      {
        id: "probability-statistics-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "A grouped table records daily rainfall (mm) over {{25}} days: {{0 <= r < 4}} (f = 9), {{4 <= r < 8}} (f = 6), {{8 <= r < 12}} (f = 6), and {{12 <= r < 16}} (f = 4). What is the **estimated mean** rainfall?",
        options: ["{{8.0 mm}}", "{{42.5 mm}}", "{{6.0 mm}}", "{{6.8 mm}}"],
        answerIndex: 3,
        hints: [
          "Find the four class midpoints: {{2, 6, 10, 14}}.",
          "Compute {{sum fx = 9(2) + 6(6) + 6(10) + 4(14)}} and divide by total frequency {{25}}.",
        ],
        explanation:
          "{{sum fx = 18 + 36 + 60 + 56 = 170}} across {{sum f = 25}} days, so estimated mean = {{170 / 25 = 6.8 mm}}. Dividing {{170}} by {{4}} rows wrongly gives {{42.5 mm}} (outside the data range!), and averaging the midpoints wrongly gives {{8.0 mm}}.",
      },
      {
        id: "probability-statistics-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "The masses of {{11}} peaches are displayed in an ordered stem-and-leaf diagram (Key: {{12 | 3 = 123 g}}): `11 | 2 5 8`, `12 | 0 3 6 7 9`, and `13 | 1 4 8`. What is the **Lower Quartile (LQ)** mass?",
        options: ["{{126 g}}", "{{118 g}}", "{{115 g}}", "{{131 g}}"],
        answerIndex: 1,
        hints: [
          "There are {{11}} values total, so the median is the 6th value ({{126 g}}).",
          "Find the median of the lower {{5}} values: {{112, 115, 118, 120, 123}}.",
        ],
        explanation:
          "With {{11}} ordered values, the median is the 6th value ({{126 g}}) and the lower half has {{5}} values ({{112, 115, 118, 120, 123}}), whose middle (3rd value) is {{118 g}}. Choosing {{131 g}} reads the **Upper Quartile** (9th value) instead.",
      },
      {
        id: "probability-statistics-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "A student calculates an estimated mean of {{48.5}} for a grouped frequency table whose intervals run from {{0 <= x < 10}} up to {{30 <= x < 40}}. Using the sanity-check rule, what can you tell immediately?",
        options: [
          "The answer is valid if the top class has high frequency",
          "The answer is the exact median rather than the mean",
          "There must be an error because {{48.5}} exceeds {{40}}",
          "The answer is correct whenever classes have equal width",
        ],
        answerIndex: 2,
        hints: [
          "Every single observation in the table is less than {{40}}.",
          "Can the average of a set of numbers ever be larger than the largest possible value?",
        ],
        explanation:
          "Any valid mean or median MUST lie inside the data range ({{0}} to {{40}}), so {{48.5}} is guaranteed to be wrong (typically caused by dividing {{sum fx}} by the number of rows instead of total frequency {{sum f}}).",
      },
      {
        id: "probability-statistics-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "scatter-diagrams",
        question:
          "A scatter diagram plots the number of missed training sessions against a swimmer's 100 m race time. As missed sessions increase, race times tend to increase. Which description is complete and accurate?",
        options: [
          "Negative correlation: more missed sessions mean faster times",
          "Zero correlation: missed sessions do not affect race times",
          "Negative correlation: more missed sessions mean slower times",
          "Positive correlation: more missed sessions mean slower times",
        ],
        answerIndex: 3,
        hints: [
          "When both variables increase together, is the correlation positive or negative — even if the outcome is undesirable?",
        ],
        explanation:
          "Because race time **increases** as missed sessions **increase**, the points slope upward left-to-right, which is **positive correlation** — and in a race, a larger time means slower swimming. Students often mistakenly call an unfavourable outcome 'negative correlation'.",
      },
      {
        id: "probability-statistics-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "A science student records a cup of tea cooling from {{10}} to {{40}} minutes. The scatter graph's line of best fit is {{T = -1.5m + 90}}, where {{T}} is temperature (°C) after {{m}} minutes. What temperature does it estimate after {{24}} minutes?",
        options: ["{{54°C}}", "{{126°C}}", "{{66°C}}", "{{36°C}}"],
        answerIndex: 0,
        hints: [
          "Substitute {{m = 24}} into {{T = -1.5m + 90}}.",
          "Calculate {{-1.5 * 24 = -36}} first, then add {{90}}.",
        ],
        explanation:
          "Substituting {{m = 24}} gives {{T = -1.5(24) + 90 = -36 + 90 = 54°C}}. Adding {{36 + 90 = 126°C}} ignores the negative gradient, while {{36°C}} forgets to subtract from {{90}}.",
      },
      {
        id: "probability-statistics-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "Over twelve months, ice-cream sales and sunglasses sales in a coastal town show strong **positive correlation**. What is the most sensible statistical explanation?",
        options: [
          "Eating ice cream causes people to buy sunglasses",
          "Wearing sunglasses makes people crave ice cream",
          "Sunny warm weather increases both sales together",
          "The scatter diagram must contain several outliers",
        ],
        answerIndex: 2,
        hints: [
          "Correlation does NOT imply causation!",
          "Identify the hidden confounding variable that drives both sales up at the same time.",
        ],
        explanation:
          "Warm, sunny weather is a confounding variable that increases demand for both ice cream and sunglasses simultaneously. Claiming one purchase causes the other commits the 'correlation implies causation' fallacy.",
      },
      {
        id: "probability-statistics-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "A scatter plot of car age {{x}} (in years, from {{1}} to {{10}}) against resale value {{y}} (in thousands of dollars) has line of best fit {{y = -2x + 28}}. Why does predicting the value of a {{20}}-year-old car with this line give a nonsensical answer?",
        options: [
          "The gradient {{-2}} should always be positive for age",
          "Extrapolation to {{20}} years predicts a negative value",
          "Interpolation between {{1}} and {{10}} is always invalid",
          "The line of best fit was not forced through {{(0, 0)}}",
        ],
        answerIndex: 1,
        hints: [
          "Substitute {{x = 20}} into {{y = -2x + 28}} and see what happens!",
          "Compare {{20}} years with the observed data range of {{1}} to {{10}} years.",
        ],
        explanation:
          "At {{x = 20}}, the line gives {{y = -2(20) + 28 = -12}} (a negative car price!). Because {{20}} years lies well outside the measured {{1}}–{{10}} year range, this is **extrapolation**, where the straight-line trend breaks down and levels off.",
      },
      {
        id: "probability-statistics-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "Which **five** statistics make up the 5-number summary displayed by a box plot?",
        options: [
          "Minimum, LQ, Median, UQ, Maximum",
          "Minimum, Mean, Median, Mode, Maximum",
          "Range, LQ, Mean, UQ, IQR",
          "Minimum, Range, Median, IQR, Maximum",
        ],
        answerIndex: 0,
        hints: [
          "A box plot marks the two extreme ends and the three quartiles splitting the data into quarters.",
        ],
        explanation:
          "A box plot displays **Minimum, Lower Quartile (LQ), Median, Upper Quartile (UQ), and Maximum**. Neither the mean nor the mode appears directly on a standard box plot.",
      },
      {
        id: "probability-statistics-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A cumulative frequency curve represents the heights of {{240}} sunflowers. Which cumulative frequency value on the vertical axis should you read across from to find the **Upper Quartile (UQ)**?",
        options: ["{{60}}", "{{120}}", "{{180}}", "{{75}}"],
        answerIndex: 2,
        hints: [
          "The Upper Quartile sits at the {{75%}} mark of total frequency {{N}}.",
          "Calculate {{0.75 * 240}}.",
        ],
        explanation:
          "For {{N = 240}}, the Upper Quartile is read across from {{0.75 * 240 = 180}}. Reading across from {{75}} mistakenly treats {{75%}} as an absolute frequency (which only works when {{N = 100}}), while {{60}} gives the LQ.",
      },
      {
        id: "probability-statistics-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A box plot summarises the masses of {{160}} apples. Approximately how many apples have a mass **less than the Lower Quartile (LQ)**?",
        options: ["{{80}}", "{{120}}", "{{25}}", "{{40}}"],
        answerIndex: 3,
        hints: [
          "The left whisker (from Minimum to LQ) contains {{25%}} of the data.",
          "Calculate {{25%}} of {{160}}.",
        ],
        explanation:
          "The Lower Quartile marks the 25th percentile, so {{0.25 * 160 = 40}} apples lie below LQ. Answering {{25}} writes the percentage directly instead of taking {{25%}} of {{160}}, while {{120}} is the number **above** LQ.",
      },
      {
        id: "probability-statistics-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "Two bus routes are monitored over a month. Route P has Median wait time {{9}} min and IQR {{4}} min; Route Q has Median wait time {{12}} min and IQR {{9}} min. Which conclusion is correct?",
        options: [
          "Route Q has shorter waits on average and is more consistent",
          "Route P has shorter waits on average and is more consistent",
          "Route P has shorter waits on average, while Q is more consistent",
          "Route Q has shorter waits on average, while P is more consistent",
        ],
        answerIndex: 1,
        hints: [
          "Compare medians in context: is a {{9}}-minute wait shorter or longer than a {{12}}-minute wait?",
          "Compare IQRs: a **smaller** IQR means less spread and therefore **more consistent** waiting times.",
        ],
        explanation:
          "Route P has a lower median wait time ({{9 < 12}} min), meaning shorter waits on average, AND a smaller IQR ({{4 < 9}} min), meaning its wait times are less spread out and more consistent. Confusing a larger IQR with 'more consistent' is a common exam trap.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5 — Applied Data & Reasoning
  // =========================================================================
  {
    id: "probability-statistics-m5",
    title: "MCQ Paper 5 — Applied Data & Reasoning",
    questions: [
      {
        id: "probability-statistics-m5-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "A biased 4-sided die has {{P(1) = 0.15}}, {{P(2) = 0.20}}, and {{P(3) = 0.30}}. If it is rolled {{400}} times, how many times would you expect it to land on an **even number**?",
        options: ["{{200}}", "{{140}}", "{{220}}", "{{180}}"],
        answerIndex: 2,
        hints: [
          "Find {{P(4)}} first using the fact that all four probabilities sum to {{1}}.",
          "Add {{P(2) + P(4)}} for even numbers, then multiply by {{400}}.",
        ],
        explanation:
          "{{P(4) = 1 - (0.15 + 0.20 + 0.30) = 0.35}}, so {{P(\"even\") = P(2) + P(4) = 0.20 + 0.35 = 0.55}} and expected count = {{400 * 0.55 = 220}}. Answering {{200}} wrongly assumes the die is fair, while {{140}} counts only {{P(4)}} and forgets {{2}}.",
      },
      {
        id: "probability-statistics-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "In a quality check of {{250}} lightbulbs, {{15}} are faulty. Out of a shipment of {{4,000}} lightbulbs from the same factory, how many would you expect to be **working** (not faulty)?",
        options: ["{{3,760}}", "{{240}}", "{{3,850}}", "{{3,985}}"],
        answerIndex: 0,
        hints: [
          "Find the relative frequency of a faulty bulb ({{15 / 250 = 0.06}}), or find the relative frequency of a working bulb ({{235 / 250 = 0.94}}).",
          "Multiply {{4,000 * 0.94}} (or subtract expected faulty bulbs from {{4,000}}).",
        ],
        explanation:
          "Relative frequency of faulty bulbs is {{15 / 250 = 0.06}}, so {{P(\"working\") = 0.94}} and expected working bulbs = {{4,000 * 0.94 = 3,760}}. Answering {{240}} gives expected **faulty** bulbs instead of working ones, while {{3,985}} wrongly subtracts {{15}} directly.",
      },
      {
        id: "probability-statistics-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "A factory tests a spinner in two batches: Batch 1 gives {{18}} Wins in {{80}} spins, and Batch 2 gives {{54}} Wins in {{220}} spins. What is the **best combined estimate** of {{P(\"Win\")}} as a decimal?",
        options: ["{{0.225}}", "{{0.235}}", "{{0.25}}", "{{0.24}}"],
        answerIndex: 3,
        hints: [
          "Pool total Wins ({{18 + 54}}) and total spins ({{80 + 220}}) — do NOT take the simple average of the two batch rates!",
          "Divide {{72 / 300}}.",
        ],
        explanation:
          "Combined Wins = {{18 + 54 = 72}} across {{80 + 220 = 300}} spins, so {{72 / 300 = 24 / 100 = 0.24}}. Averaging the two separate relative frequencies wrongly gives about {{0.235}} because the two batch sizes are unequal.",
      },
      {
        id: "probability-statistics-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "theoretical-experimental-probability",
        question:
          "A 6-sided die is rolled {{300}} times, and the number {{4}} appears {{82}} times. Comparing observed and expected frequencies, what is the strongest conclusion?",
        options: [
          "The die is fair because {{82}} is close to {{75}}",
          "The die looks biased since {{82}} far exceeds {{50}}",
          "The die looks fair since {{82}} is under half of {{300}}",
          "The die is biased away from {{4}} since {{50 < 82}}",
        ],
        answerIndex: 1,
        hints: [
          "Calculate the theoretical expected number of {{4}}s if the die were fair: {{300 * (1/6)}}.",
          "Compare your expected count with the observed {{82}}.",
        ],
        explanation:
          "A fair 6-sided die should land on {{4}} about {{300 * (1/6) = 50}} times. Getting {{82}} is far above {{50}} across {{300}} rolls, giving strong evidence the die is biased toward {{4}}. Comparing with {{75}} is wrong because that uses {{P(4) = 1/4}} instead of {{1/6}}.",
      },
      {
        id: "probability-statistics-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "One bag has {{4}} cards numbered {{2, 4, 6, 8}} and a second bag has {{3}} cards numbered {{1, 3, 5}}. One card is drawn from each bag and the two numbers are **added**. What is {{P(\"sum\" > 9)}}?",
        options: ["{{1/2}}", "{{1/3}}", "{{1/4}}", "{{1/6}}"],
        answerIndex: 2,
        hints: [
          "There are {{4 * 3 = 12}} equally likely pairs in the sample space.",
          "Careful with strict inequality {{> 9}}: sums equal to {{9}} do NOT count! List pairs with sum {{11}} or {{13}}.",
        ],
        explanation:
          "Out of {{12}} pairs, only {{(6, 5)}} (sum {{11}}), {{(8, 3)}} (sum {{11}}), and {{(8, 5)}} (sum {{13}}) are strictly greater than {{9}}, giving {{3/12 = 1/4}}. Including the three pairs that equal {{9}} wrongly gives {{6/12 = 1/2}}.",
      },
      {
        id: "probability-statistics-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "In a school of {{120}} students, {{70}} are in Key Stage 3 and {{50}} are in Key Stage 4. In KS3, {{42}} bring a packed lunch and the rest buy canteen lunch; in KS4, {{28}} buy canteen lunch. If a student is picked at random **from those who bring a packed lunch**, what is the probability they are in **KS4**?",
        options: ["{{11/60}}", "{{11/25}}", "{{21/32}}", "{{11/32}}"],
        answerIndex: 3,
        hints: [
          "Find KS4 packed lunch first: {{50 - 28 = 22}}, then total packed lunch: {{42 + 22 = 64}}.",
          "Divide KS4 packed lunch ({{22}}) by the **total packed lunch** ({{64}}) and simplify.",
        ],
        explanation:
          "KS4 packed lunch = {{50 - 28 = 22}} and total packed lunch = {{42 + 22 = 64}}, so {{P(\"KS4 given Packed\") = 22/64 = 11/32}}. Dividing by all {{120}} students wrongly gives {{11/60}}, and dividing by all {{50}} KS4 students wrongly gives {{11/25}}.",
      },
      {
        id: "probability-statistics-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sample-space-tables-venn",
        question:
          "In a group of {{36}} runners, {{21}} own trail shoes ({{T}}), {{17}} own track spikes ({{S}}), and {{8}} own **both**. One runner is chosen at random. What is {{P(T ∩ S')}} (owns trail shoes **only**)?",
        options: ["{{7/12}}", "{{13/36}}", "{{2/9}}", "{{1/4}}"],
        answerIndex: 1,
        hints: [
          "Put {{8}} in the overlap first, then subtract {{8}} from {{21}} to find trail shoes **only**.",
          "Divide by the total {{36}} runners.",
        ],
        explanation:
          "Trail shoes only = {{21 - 8 = 13}} out of {{36}}, giving {{P(T ∩ S') = 13/36}}. Using {{21/36 = 7/12}} forgets to subtract the {{8}} runners who own both, while {{9/36 = 1/4}} gives track spikes only.",
      },
      {
        id: "probability-statistics-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sample-space-tables-venn",
        question:
          "Out of {{48}} musicians, {{30}} play Piano, {{26}} play Guitar, and {{4}} play **neither**. What is the probability that a randomly chosen musician plays **both** Piano and Guitar?",
        options: ["{{1/4}}", "{{1/6}}", "{{1/3}}", "{{11/12}}"],
        answerIndex: 0,
        hints: [
          "First find how many play at least one instrument: {{48 - 4 = 44}}.",
          "Compare {{30 + 26 = 56}} with {{44}} to find the double-counted overlap, then divide by {{48}}.",
        ],
        explanation:
          "{{48 - 4 = 44}} musicians play at least one instrument, so the overlap is {{(30 + 26) - 44 = 12}} and {{P(\"both\") = 12/48 = 1/4}}. Subtracting {{48}} instead of {{44}} wrongly gives {{8/48 = 1/6}}.",
      },
      {
        id: "probability-statistics-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "A grouped table records heights (cm) of {{40}} shrubs: {{0 <= h < 20}} (f = 5), {{20 <= h < 40}} (f = 13), {{40 <= h < 60}} (f = 14), and {{60 <= h < 80}} (f = 8). Which interval contains the **Upper Quartile (UQ)**?",
        options: [
          "{{20 <= h < 40}}",
          "{{60 <= h < 80}}",
          "{{40 <= h < 60}}",
          "{{0 <= h < 20}}",
        ],
        answerIndex: 2,
        hints: [
          "Find the cumulative frequencies: {{5, 18, 32, 40}}.",
          "For {{N = 40}}, the Upper Quartile sits at the {{0.75 * 40 = 30}}-th value.",
        ],
        explanation:
          "The running totals are {{5, 18, 32, 40}}. The running total goes from {{18}} to {{32}} in the class {{40 <= h < 60}}, so the 30th value ({{75%}} of {{40}}) is in that class. Assuming the Upper Quartile must be in the top row ({{60 <= h < 80}}) is a common mistake.",
      },
      {
        id: "probability-statistics-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "A grouped table has **unequal** class widths for waiting times (minutes): {{0 <= t < 6}} (f = 5), {{6 <= t < 16}} (f = 10), and {{16 <= t < 36}} (f = 5). What is the **estimated mean** waiting time?",
        options: [
          "{{11.0}} min",
          "{{12.75}} min",
          "{{18.5}} min",
          "{{13.25}} min",
        ],
        answerIndex: 1,
        hints: [
          "Calculate each midpoint individually from {{(\"lower\" + \"upper\") / 2}}: {{3}}, {{11}}, and {{26}}.",
          "Compute {{(5*3 + 10*11 + 5*26) / 20}}.",
        ],
        explanation:
          "Midpoints are {{3, 11, 26}}, giving {{sum fx = 15 + 110 + 130 = 255}} across {{sum f = 20}}, so estimated mean = {{255 / 20 = 12.75}} min. Using upper boundaries ({{6, 16, 36}}) instead of midpoints wrongly inflates the mean to {{18.5}} min.",
      },
      {
        id: "probability-statistics-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "An ordered stem-and-leaf diagram shows reaction times (seconds) of {{15}} gamers (Key: {{2 | 4 = 0.24 s}}): `1 | 6 8 9`, `2 | 0 2 4 5 7 9`, and `3 | 1 3 4 6 8 9`. What is the **interquartile range (IQR)**?",
        options: ["{{0.14 s}}", "{{0.23 s}}", "{{14 s}}", "{{0.12 s}}"],
        answerIndex: 0,
        hints: [
          "With {{15}} ordered values, the median is the 8th value (`2 | 7`), so LQ is the 4th value and UQ is the 12th value.",
          "Read the Key carefully ({{2 | 4 = 0.24 s}}), then compute {{\"UQ\" - \"LQ\"}}.",
        ],
        explanation:
          "The 4th value is `2 | 0` = {{0.20 s}} (LQ) and the 12th value is `3 | 4` = {{0.34 s}} (UQ), so {{\"IQR\" = 0.34 - 0.20 = 0.14 s}}. Answering {{0.23 s}} computes the full range ({{0.39 - 0.16}}), while {{14 s}} ignores the decimal Key.",
      },
      {
        id: "probability-statistics-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "grouped-data-stem-leaf",
        question:
          "The mean mass of {{6}} parcels is {{8.5 kg}}. A seventh parcel is added to the delivery, raising the mean mass of all {{7}} parcels to {{9.0 kg}}. What is the mass of the seventh parcel?",
        options: ["{{9.5 kg}}", "{{11.5 kg}}", "{{9.0 kg}}", "{{12 kg}}"],
        answerIndex: 3,
        hints: [
          "Find the total mass of the first {{6}} parcels ({{6 * 8.5}}) and the total mass of all {{7}} parcels ({{7 * 9.0}}).",
          "Subtract the two totals.",
        ],
        explanation:
          "The first {{6}} parcels weigh {{6 * 8.5 = 51 kg}} in total, and all {{7}} parcels weigh {{7 * 9.0 = 63 kg}}, so the seventh parcel weighs {{63 - 51 = 12 kg}}. Answering {{9.5 kg}} merely adds the {{0.5 kg}} mean rise once instead of across all {{6}} original parcels.",
      },
      {
        id: "probability-statistics-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "A scatter plot of daily hours of sunshine {{x}} (from {{2}} to {{12}}) against umbrella sales {{y}} has line of best fit {{y = -4x + 56}}. How many hours of sunshine correspond to predicted sales of {{24}} umbrellas?",
        options: [
          "{{6}} hours",
          "{{8}} hours",
          "{{20}} hours",
          "{{14}} hours",
        ],
        answerIndex: 1,
        hints: [
          "Substitute {{y = 24}} into {{y = -4x + 56}}.",
          "Rearrange to get {{4x = 56 - 24 = 32}} and divide by {{4}}.",
        ],
        explanation:
          "Setting {{24 = -4x + 56}} gives {{4x = 32}}, so {{x = 8}} hours (valid interpolation inside {{2}}–{{12}}). Adding {{56 + 24}} instead of subtracting wrongly gives {{20}} hours, while {{6}} hours wrongly divides {{24}} by {{4}}.",
      },
      {
        id: "probability-statistics-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "A line of best fit for taxi fare {{y}} (in dollars) against distance travelled {{x}} (in km) has equation {{y = 1.8x + 4.5}}. What does the gradient {{1.8}} represent in context?",
        options: [
          "The fixed starting charge before the taxi moves",
          "The total distance travelled for each dollar paid",
          "The extra fare of {{$1.80}} for each extra kilometre",
          "The minimum fare charged for a {{1.8}} km journey",
        ],
        answerIndex: 2,
        hints: [
          "In {{y = mx + c}}, the gradient {{m}} shows how much {{y}} changes when {{x}} increases by {{1}} unit.",
          "Here {{y}} is dollars and {{x}} is kilometres.",
        ],
        explanation:
          "The gradient {{1.8}} is the rate of change of fare per kilometre — an extra {{$1.80}} for every extra {{1}} km travelled. Confusing the gradient with the y-intercept ({{4.5}}) wrongly describes the fixed starting charge.",
      },
      {
        id: "probability-statistics-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "Ten students' heights and test scores are plotted on a scatter diagram. Nine points follow a tight upward line, while one point sits far above the line. If a student mistakenly tilts the line of best fit **toward** that outlier, what happens?",
        options: [
          "Predictions for typical students become distorted",
          "The correlation automatically changes to negative",
          "Interpolation becomes more accurate across the graph",
          "The outlier turns into the exact median of the data",
        ],
        answerIndex: 0,
        hints: [
          "An outlier does not belong to the general relationship of the other nine students.",
          "What happens to estimates made for the main cluster if the line is pulled away from them?",
        ],
        explanation:
          "Pulling the line of best fit toward a single outlier tilts it away from the main cluster of nine points, making interpolated predictions for typical students inaccurate. That is why outliers must be ignored when drawing a line of best fit.",
      },
      {
        id: "probability-statistics-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "scatter-diagrams",
        question:
          "A scatter plot's line of best fit passes through the points {{(3, 19)}} and {{(11, 51)}}. What is the **y-intercept** of this line?",
        options: ["{{4}}", "{{19}}", "{{11}}", "{{7}}"],
        answerIndex: 3,
        hints: [
          "Find the gradient first: {{m = (51 - 19) / (11 - 3) = 4}}.",
          "Substitute {{(3, 19)}} into {{y = 4x + c}} and solve for {{c}}.",
        ],
        explanation:
          "The gradient is {{(51 - 19) / (11 - 3) = 32 / 8 = 4}}, so {{19 = 4(3) + c = 12 + c}}, giving y-intercept {{c = 7}}. Answering {{4}} gives the gradient instead of the intercept, while {{19}} wrongly uses the y-coordinate at {{x = 3}}.",
      },
      {
        id: "probability-statistics-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "On a cumulative frequency curve for {{120}} athletes' javelin throws, the cumulative frequency at {{30 m}} is {{24}}, and at {{50 m}} it is {{99}}. What **percentage** of the athletes threw between {{30 m}} and {{50 m}}?",
        options: ["{{75%}}", "{{82.5%}}", "{{62.5%}}", "{{20%}}"],
        answerIndex: 2,
        hints: [
          "First find the **number** of athletes between {{30 m}} and {{50 m}}: {{99 - 24 = 75}}.",
          "Convert {{75}} out of {{120}} into a percentage: {{(75 / 120) * 100%}}.",
        ],
        explanation:
          "Exactly {{99 - 24 = 75}} athletes threw between {{30 m}} and {{50 m}}, which is {{(75 / 120) * 100% = (5/8) * 100% = 62.5%}}. Answering {{75%}} forgets to divide by {{120}} (treating the raw count as a percentage!), while {{82.5%}} forgets to subtract {{24}}.",
      },
      {
        id: "probability-statistics-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A box plot has Minimum = {{18}}, LQ = {{31}}, Median = {{44}}, UQ = {{59}}, and Maximum = {{85}}. What **percentage** of the data lies between {{18}} and {{59}}?",
        options: ["{{50%}}", "{{75%}}", "{{61%}}", "{{25%}}"],
        answerIndex: 1,
        hints: [
          "Notice that {{18}} is the Minimum and {{59}} is the Upper Quartile (UQ).",
          "How many of the four equal-percentage sections of a box plot lie between Min and UQ?",
        ],
        explanation:
          "From Minimum ({{18}}) to UQ ({{59}}) spans three of the four quarters (left whisker + left half-box + right half-box), which is {{3 * 25% = 75%}} of the data. Computing {{(59 - 18)/(85 - 18) ~= 61%}} wrongly uses visual axis width instead of quartile percentages.",
      },
      {
        id: "probability-statistics-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A cumulative frequency curve represents {{80}} exam scripts. The top {{15%}} of candidates earn a Distinction. From which cumulative frequency value should you read across to estimate the **Distinction pass mark**?",
        options: ["{{12}}", "{{85}}", "{{65}}", "{{68}}"],
        answerIndex: 3,
        hints: [
          "First find how many scripts make up the top {{15%}}: {{0.15 * 80 = 12}}.",
          "Cumulative frequency counts from the **bottom up**, so subtract {{12}} from {{80}}.",
        ],
        explanation:
          "The top {{15%}} of {{80}} is {{12}} candidates, meaning {{80 - 12 = 68}} candidates scored below the Distinction mark (equivalently {{85%}} of {{80 = 68}}). Reading at {{12}} finds the **bottom** {{15%}}, while {{85}} forgets to scale {{85%}} to {{N = 80}}.",
      },
      {
        id: "probability-statistics-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A box plot summarises monthly electricity bills across a neighbourhood: the highest bill is {{£92}}, the full range is {{£58}}, the upper quartile is {{£74}}, and the IQR is {{£27}}. What are the **lowest bill (Minimum)** and **Lower Quartile**?",
        options: [
          "Min = {{£34}}, LQ = {{£47}}",
          "Min = {{£58}}, LQ = {{£47}}",
          "Min = {{£34}}, LQ = {{£51}}",
          "Min = {{£38}}, LQ = {{£47}}",
        ],
        answerIndex: 0,
        hints: [
          "Rearrange {{\"Range\" = \"Max\" - \"Min\"}} and {{\"IQR\" = \"UQ\" - \"LQ\"}}.",
          "Compute {{92 - 58}} and {{74 - 27}}.",
        ],
        explanation:
          "{{\"Min\" = 92 - 58 = £34}} and {{\"LQ\" = 74 - 27 = £47}} (check order: {{34 <= 47 <= 74 <= 92}}). Using {{£58}} as the Minimum mistakes the Range for the lowest bill itself.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6 — Mastery & Exam Stretch
  // =========================================================================
  {
    id: "probability-statistics-m6",
    title: "MCQ Paper 6 — Mastery & Exam Stretch",
    questions: [
      {
        id: "probability-statistics-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "theoretical-experimental-probability",
        question:
          "A spinner has four sectors labelled P, Q, R, and S with {{P(P) = 0.16}}, {{P(Q) = 3x}}, {{P(R) = 2x}}, and {{P(S) = 0.14}}. What is {{P(Q)}}?",
        options: ["{{0.14}}", "{{0.28}}", "{{0.70}}", "{{0.42}}"],
        answerIndex: 3,
        hints: [
          "Set the sum of all four exhaustive probabilities equal to {{1}}: {{0.16 + 3x + 2x + 0.14 = 1}}.",
          "Solve {{5x = 0.70}} for {{x}}, then evaluate {{P(Q) = 3x}}.",
        ],
        explanation:
          "Combining terms gives {{5x + 0.30 = 1}}, so {{5x = 0.70}} and {{x = 0.14}}. Therefore {{P(Q) = 3(0.14) = 0.42}}. Answering {{0.14}} stops at {{x}}, while {{0.28}} gives {{P(R) = 2x}} instead of {{P(Q)}}.",
      },
      {
        id: "probability-statistics-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "theoretical-experimental-probability",
        question:
          "A jar holds {{12}} red counters and some blue counters. When one counter is picked at random, {{P(\"red\") = 3/8}}. How many **blue** counters are in the jar?",
        options: ["{{32}}", "{{20}}", "{{16}}", "{{24}}"],
        answerIndex: 1,
        hints: [
          "If {{3/8}} of the jar is {{12}} red counters, find {{1/8}} of the jar first ({{12 / 3 = 4}}).",
          "Blue counters make up the remaining {{5/8}} of the jar.",
        ],
        explanation:
          "Since {{3/8}} of the total equals {{12}}, {{1/8}} equals {{4}}, giving {{8 * 4 = 32}} counters altogether and {{32 - 12 = 20}} blue counters (check: {{12/32 = 3/8}}). Answering {{32}} gives the **total** number of counters instead of just the blue ones.",
      },
      {
        id: "probability-statistics-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "theoretical-experimental-probability",
        question:
          "A weighted die is rolled {{400}} times and the relative frequency of rolling a {{2}} is {{0.185}}. How many times did the die actually land on {{2}}?",
        options: ["{{37}}", "{{64}}", "{{74}}", "{{84}}"],
        answerIndex: 2,
        hints: [
          "Rearrange {{\"Relative frequency\" = \"successes\" / \"trials\"}} to get {{\"successes\" = \"relative frequency\" * \"trials\"}}.",
          "Calculate {{0.185 * 400}}.",
        ],
        explanation:
          "Multiplying relative frequency by trials gives {{0.185 * 400 = 18.5 * 4 = 74}} twos (check: {{74 / 400 = 0.185}}). Answering {{37}} comes from using {{200}} trials instead of {{400}}.",
      },
      {
        id: "probability-statistics-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "theoretical-experimental-probability",
        question:
          "Three biased coins are tested: Coin X gives {{12}} Heads in {{25}} flips, Coin Y gives {{55}} Heads in {{100}} flips, and Coin Z gives {{260}} Heads in {{500}} flips. Which statement is true?",
        options: [
          "Coin Z's estimate is most reliable, though Coin Y's rate is highest",
          "Coin Y's estimate is most reliable because {{0.55}} is the largest",
          "Coin X's estimate is most reliable because {{0.48}} is closest to half",
          "All three estimates are equally reliable since each uses a fraction",
        ],
        answerIndex: 0,
        hints: [
          "Calculate all three relative frequencies: {{12/25 = 0.48}}, {{55/100 = 0.55}}, and {{260/500 = 0.52}}.",
          "Remember that **reliability** depends on the **number of trials**, NOT on how large the relative frequency is!",
        ],
        explanation:
          "Coin Y has the highest observed relative frequency ({{0.55 > 0.52 > 0.48}}), but Coin Z was flipped the most times ({{500}} trials), so by the Law of Large Numbers Coin Z's estimate is the most reliable. Confusing a higher probability value with higher reliability is a common exam trap.",
      },
      {
        id: "probability-statistics-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sample-space-tables-venn",
        question:
          "Two fair 6-sided dice are rolled and the **larger** of the two scores is recorded (or the common score for a double). What is {{P(\"larger score\" = 4)}}?",
        options: ["{{2/9}}", "{{1/9}}", "{{1/6}}", "{{7/36}}"],
        answerIndex: 3,
        hints: [
          "List every ordered pair {{(a, b)}} where the maximum of {{a}} and {{b}} is {{4}}.",
          "Be careful not to count {{(4, 4)}} twice: {{(4,1), (4,2), (4,3), (4,4), (1,4), (2,4), (3,4)}}.",
        ],
        explanation:
          "There are {{7}} ordered pairs with maximum score {{4}} out of {{36}} equally likely pairs, giving {{7/36}}. Double-counting {{(4, 4)}} wrongly gives {{8/36 = 2/9}}, while forgetting reversed pairs wrongly gives {{4/36 = 1/9}}.",
      },
      {
        id: "probability-statistics-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sample-space-tables-venn",
        question:
          "In a Venn diagram of {{50}} students, circle {{M}} has {{24}} students in total, circle {{N}} has {{22}} in total, and {{10}} are outside both circles. What is {{P(M ∩ N)}}?",
        options: ["{{4/5}}", "{{1/5}}", "{{3/25}}", "{{4/25}}"],
        answerIndex: 2,
        hints: [
          "First find how many students are inside {{M ∪ N}}: {{50 - 10 = 40}}.",
          "Use Inclusion–Exclusion: {{n(M ∩ N) = n(M) + n(N) - n(M ∪ N) = 24 + 22 - 40}}, then divide by {{50}}.",
        ],
        explanation:
          "Inside at least one circle are {{50 - 10 = 40}} students, so the overlap is {{24 + 22 - 40 = 6}} and {{P(M ∩ N) = 6/50 = 3/25}}. Answering {{4/5}} gives {{P(M ∪ N)}} instead of the intersection.",
      },
      {
        id: "probability-statistics-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sample-space-tables-venn",
        question:
          "A two-way table records how {{100}} students travel to school (Bus, Walk, or Cycle). There are {{52}} Year 9 students: {{20}} take the bus and {{14}} cycle. Across both year groups, {{38}} students walk in total and {{26}} cycle in total. How many **Year 10** students take the **bus**?",
        options: ["{{16}}", "{{20}}", "{{12}}", "{{36}}"],
        answerIndex: 0,
        hints: [
          "Find the **total** number of bus riders across both year groups first: {{100 - 38 - 26}}.",
          "Subtract the {{20}} Year 9 bus riders from the Bus column total.",
        ],
        explanation:
          "Total bus riders = {{100 - 38 - 26 = 36}}. Subtracting the {{20}} Year 9 bus riders leaves {{36 - 20 = 16}} Year 10 bus riders (cross-check Year 10 row: {{16}} Bus + {{20}} Walk + {{12}} Cycle = {{48}}). Answering {{36}} gives total bus riders across both years.",
      },
      {
        id: "probability-statistics-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sample-space-tables-venn",
        question:
          "In a Venn diagram of {{40}} club members, {{15}} play Tennis only, {{9}} play both Tennis and Squash, {{10}} play Squash only, and {{6}} play neither. What is {{P((T ∪ S)')}}?",
        options: ["{{17/20}}", "{{3/20}}", "{{31/40}}", "{{9/40}}"],
        answerIndex: 1,
        hints: [
          "{{T ∪ S}} is everyone inside either circle; the prime symbol {{'}} means **NOT** in {{T ∪ S}}.",
          "That is the region outside both circles (plays neither sport)!",
        ],
        explanation:
          "{{(T ∪ S)'}} represents members outside both circles — the {{6}} who play neither sport — giving {{6/40 = 3/20}}. Forgetting the complement symbol {{'}} wrongly gives {{P(T ∪ S) = 34/40 = 17/20}}, while confusing {{∪}} with {{∩}} wrongly gives {{31/40}}.",
      },
      {
        id: "probability-statistics-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Seven ordered test scores are {{14, x, 21, 25, 29, 34, 40}}. If the **interquartile range (IQR)** of the seven scores is {{16}}, what is the value of {{x}}?",
        options: ["{{24}}", "{{16}}", "{{19}}", "{{18}}"],
        answerIndex: 3,
        hints: [
          "The median is the 4th value ({{25}}), so LQ is the 2nd value ({{x}}) and UQ is the 6th value ({{34}}).",
          "Solve {{34 - x = 16}}.",
        ],
        explanation:
          "The lower half {{14, x, 21}} has median {{LQ = x}} and the upper half {{29, 34, 40}} has median {{UQ = 34}}. Setting {{34 - x = 16}} gives {{x = 18}} (which fits cleanly between {{14}} and {{21}}). Computing {{40 - 16 = 24}} confuses IQR with the full range.",
      },
      {
        id: "probability-statistics-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Across {{30}} Year 9 students, the mean score on a spelling test is {{18}}. The {{18}} girls have a mean score of {{20}}. What is the mean score of the {{12}} boys?",
        options: ["{{15}}", "{{16}}", "{{14}}", "{{17}}"],
        answerIndex: 0,
        hints: [
          "Work through totals: total marks for all {{30}} students = {{30 * 18}}, and total marks for the {{18}} girls = {{18 * 20}}.",
          "Subtract to get the boys' total marks, then divide by {{12}}.",
        ],
        explanation:
          "Total marks = {{30 * 18 = 540}} and girls' total = {{18 * 20 = 360}}, leaving {{540 - 360 = 180}} marks across {{12}} boys, so boys' mean = {{180 / 12 = 15}}. Assuming symmetry ({{18 - 2 = 16}}) fails because there are more girls ({{18}}) than boys ({{12}}).",
      },
      {
        id: "probability-statistics-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "grouped-data-stem-leaf",
        question:
          "An ordered stem-and-leaf diagram (Key: {{4 | 5 = 45}}) records {{12}} jump lengths: `3 | 4 7 9`, `4 | 1 2 5 6 8`, and `5 | 0 2 5 8`. What is the **median** jump length?",
        options: ["{{45}}", "{{46}}", "{{45.5}}", "{{43.5}}"],
        answerIndex: 2,
        hints: [
          "For an **even** count ({{12}} values), the median is halfway between the 6th and 7th ordered values.",
          "Identify the 6th value (`4 | 5`) and 7th value (`4 | 6`), then average them.",
        ],
        explanation:
          "Counting through the {{12}} ordered values gives 6th = {{45}} and 7th = {{46}}, so the median is {{(45 + 46)/2 = 45.5}}. Picking {{45}} alone stops at position {{12 / 2 = 6}} instead of averaging the middle pair.",
      },
      {
        id: "probability-statistics-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "grouped-data-stem-leaf",
        question:
          "Two basketball teams' scores are shown in ordered stem-and-leaf rows (Key: {{5 | 2 = 52}}). Team X: `4 | 5 7 8`, `5 | 0 2 5 8`. Team Y: `4 | 4 8`, `5 | 1 4 6 8 9`. How much higher is Team Y's **median** than Team X's median?",
        options: ["{{2}}", "{{4}}", "{{1}}", "{{6}}"],
        answerIndex: 1,
        hints: [
          "Each team has {{7}} scores, so each median is the 4th ordered value.",
          "Find Team X's 4th score (`5 | 0`) and Team Y's 4th score (`5 | 4`), then subtract.",
        ],
        explanation:
          "Team X's 4th score is {{50}} and Team Y's 4th score is {{54}}, so Team Y's median is {{54 - 50 = 4}} points higher. Answering {{2}} finds the difference in their **ranges** ({{15 - 13 = 2}}) instead of their medians.",
      },
      {
        id: "probability-statistics-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "scatter-diagrams",
        question:
          "A scatter diagram plots engine size {{x}} (in litres, from {{1.0}} to {{3.0}}) against fuel efficiency {{y}} (in km/L). The line of best fit passes through {{(1.2, 18)}} and {{(2.8, 10)}}. What fuel efficiency does it predict for a {{2.4}}-litre engine?",
        options: [
          "{{12}} km/L",
          "{{14}} km/L",
          "{{16}} km/L",
          "{{11}} km/L",
        ],
        answerIndex: 0,
        hints: [
          "Calculate the gradient: {{m = (10 - 18) / (2.8 - 1.2) = -8 / 1.6 = -5}}.",
          "Find {{y = -5x + 24}}, then substitute {{x = 2.4}} (or step {{0.4}} left from {{(2.8, 10)}}).",
        ],
        explanation:
          "Gradient {{m = -8 / 1.6 = -5}}, and {{18 = -5(1.2) + c}} gives {{c = 24}}, so at {{x = 2.4}} we get {{y = -5(2.4) + 24 = 12}} km/L. Answering {{14}} km/L takes the midpoint of {{18}} and {{10}}, which corresponds to {{x = 2.0}} rather than {{2.4}}.",
      },
      {
        id: "probability-statistics-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "A scatter diagram plots the price of a second-hand phone against its age in months, showing strong **negative correlation**. Which statement about a point that sits far **above** the line of best fit is most likely true?",
        options: [
          "The phone is much cheaper than expected for its age",
          "The phone follows the exact trend of the scatter plot",
          "The phone proves that negative correlation is invalid",
          "The phone is an outlier priced unusually high for its age",
        ],
        answerIndex: 3,
        hints: [
          "Price is on the vertical axis — what does sitting far **above** the trend line mean for price?",
          "Recall the name for a data point far away from the overall pattern.",
        ],
        explanation:
          "A point far above the trend has a much higher vertical coordinate (price) than other phones of the same age, so it is an **outlier** priced unusually high. A single outlier does not invalidate a strong overall negative correlation.",
      },
      {
        id: "probability-statistics-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "scatter-diagrams",
        question:
          "A student connects every adjacent point on a scatter diagram from left to right with short straight line segments instead of drawing one balanced line. Why is this method wrong for a line of best fit?",
        options: [
          "Line segments can only be drawn on cumulative frequency graphs",
          "Joining dot-to-dot follows random noise instead of the overall trend",
          "A line of best fit must always be a smooth upward S-shaped curve",
          "Straight segments cannot pass through any plotted data points",
        ],
        answerIndex: 1,
        hints: [
          "What is the purpose of a line of best fit — to trace individual random wobbles or to summarise the overall linear pattern?",
          "Remember how a line of best fit is drawn with a ruler.",
        ],
        explanation:
          "A line of best fit must be a **single straight line** summarising the overall relationship; connecting points dot-to-dot chases individual random scatter rather than modelling the general trend. (An S-shaped curve belongs to cumulative frequency diagrams, not scatter plots.)",
      },
      {
        id: "probability-statistics-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "scatter-diagrams",
        question:
          "A scatter plot of daily temperature {{x}} (from {{15°C}} to {{35°C}}) against cold-drink sales {{y}} has line of best fit {{y = 6x - 30}}. Why does the {{y}}-intercept of {{-30}} make no physical sense on its own?",
        options: [
          "Every valid line of best fit must have a positive intercept",
          "The gradient {{6}} was calculated with the wrong sign",
          "{{0°C}} is extrapolated outside the data and sales cannot be negative",
          "Temperature and cold-drink sales must have negative correlation",
        ],
        answerIndex: 2,
        hints: [
          "What temperature {{x}} corresponds to the y-intercept?",
          "Check whether {{x = 0°C}} lies inside the plotted temperature range {{15°C}} to {{35°C}}.",
        ],
        explanation:
          "The y-intercept occurs at {{x = 0°C}}, which is extrapolated well below the measured range ({{15°C}}–{{35°C}}), predicting an impossible {{-30}} drinks sold. Linear models do NOT need positive intercepts — they simply stop applying outside the observed range.",
      },
      {
        id: "probability-statistics-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A grouped table of {{100}} journey times has cumulative frequency {{20}} at {{15}} minutes and cumulative frequency {{70}} at {{25}} minutes. Assuming values are spread evenly across {{15 <= t < 25}}, use **linear interpolation** to estimate the **median** time.",
        options: ["{{20}} min", "{{19}} min", "{{22}} min", "{{21}} min"],
        answerIndex: 3,
        hints: [
          "For {{N = 100}}, the median sits at CF = {{50}}.",
          "Find what fraction of the way CF = {{50}} is from {{20}} to {{70}} ({{30 / 50 = 0.6}}), then multiply by class width {{10}} and add to {{15}}.",
        ],
        explanation:
          "The median lies at CF = {{50}}, which is {{(50 - 20) / (70 - 20) = 30 / 50 = 0.6}} of the way through the {{10}}-minute class, giving {{15 + 0.6 * 10 = 21}} min. Guessing the class midpoint ({{20}} min) ignores that {{50}} sits past halfway between {{20}} and {{70}}.",
      },
      {
        id: "probability-statistics-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A cumulative frequency curve for {{160}} cyclists has {{LQ = 28}} min, {{Median = 36}} min, and {{UQ = 45}} min. Approximately how many cyclists took **more than {{28}} minutes**?",
        options: ["{{120}}", "{{40}}", "{{80}}", "{{132}}"],
        answerIndex: 0,
        hints: [
          "Notice {{28}} minutes is the **Lower Quartile** (25th percentile), so {{25%}} of cyclists took {{28}} minutes or less.",
          "Find the remaining {{75%}} of {{160}} cyclists.",
        ],
        explanation:
          "Because {{28}} min is the LQ, {{25%}} of {{160}} ({{40}} cyclists) finished in {{28}} min or less, leaving {{160 - 40 = 120}} cyclists taking **more than** {{28}} min. Answering {{40}} forgets to subtract from {{160}}, and {{132}} wrongly subtracts the time ({{28}}) from {{160}}.",
      },
      {
        id: "probability-statistics-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "A box plot has Minimum = {{12}}, Median = {{35}}, UQ = {{48}}, Maximum = {{70}}, and IQR = {{22}}. Which statement about the **central box** (from LQ to UQ) is correct?",
        options: [
          "The box runs from {{22}} to {{48}} and holds {{50%}} of the data",
          "The box runs from {{26}} to {{48}} and holds {{50%}} of the data",
          "The box runs from {{26}} to {{48}} and holds {{75%}} of the data",
          "The right half of the box holds more data because {{13 > 9}}",
        ],
        answerIndex: 1,
        hints: [
          "Calculate LQ first using {{\"LQ\" = \"UQ\" - \"IQR\" = 48 - 22}}.",
          "Remember what percentage of any distribution lies inside the central box between LQ and UQ.",
        ],
        explanation:
          "{{\"LQ\" = 48 - 22 = 26}}, so the box runs from {{26}} to {{48}} and always encloses the middle {{50%}} of the data (25% in each half-box). Using {{22}} as LQ confuses the IQR with the Lower Quartile itself.",
      },
      {
        id: "probability-statistics-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-box-plots",
        question:
          "On a cumulative frequency curve for {{200}} runners, the median time is {{44}} minutes and the IQR is {{12}} minutes. If every runner improves by running **3 minutes faster**, what are the new **Median** and **IQR**?",
        options: [
          "Median = {{41}} min, IQR = {{9}} min",
          "Median = {{47}} min, IQR = {{12}} min",
          "Median = {{41}} min, IQR = {{12}} min",
          "Median = {{44}} min, IQR = {{9}} min",
        ],
        answerIndex: 2,
        hints: [
          "Running {{3}} minutes faster means every runner's time **decreases** by {{3}} minutes.",
          "Both UQ and LQ decrease by {{3}} minutes — what happens to {{\"UQ\" - \"LQ\"}}?",
        ],
        explanation:
          "Subtracting {{3}} minutes from every time lowers the median to {{44 - 3 = 41}} min, while {{\"new IQR\" = (\"UQ\" - 3) - (\"LQ\" - 3) = \"UQ\" - \"LQ\" = 12}} min stays unchanged! Subtracting {{3}} from the IQR as well is a classic spread-transformation trap.",
      },
    ],
  },
];
