import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: SHOW THAT, SPOT THE ERROR & GEOMETRIC MODELLING
  // ===========================================================================
  {
    id: "algebraic-expressions-p3",
    title: "Written Paper 3 — Show That, Spot the Error & Geometric Modelling",
    questions: [
      {
        id: "algebraic-expressions-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "expanding-double-brackets",
        question:
          "Expand and simplify {{(x - 8)(x + 5)}}, clearly showing all four products from an area grid or FOIL.",
        marks: 2,
        hints: [
          "Keep the minus sign attached to the {{8}} when multiplying each term of {{(x + 5)}}.",
          "Write all four products {{x^2}}, {{+5x}}, {{-8x}}, and {{(-8)(+5)}} before collecting like terms.",
        ],
        modelAnswer:
          "Multiplying each term in the first bracket by each term in the second gives {{x^2 + 5x - 8x - 40}}. Collecting the like {{x}}-terms gives {{x^2 - 3x - 40}}.",
        markScheme: [
          {
            point: "Shows all four products accurately: {{x^2}}, {{+5x}}, {{-8x}}, and {{-40}}",
            keywords: ["-8x", "- 8x", "-40", "- 40"],
          },
          {
            point: "Collects like terms to reach {{x^2 - 3x - 40}}",
            keywords: ["x^2 - 3x - 40", "x^2-3x-40", "-3x", "- 3x"],
          },
        ],
        commonError:
          "Combining {{+5x - 8x}} as {{+3x}} instead of {{-3x}}, or writing {{+40}} instead of {{-40}} for {{(-8)(+5)}}.",
      },
      {
        id: "algebraic-expressions-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question:
          "Show that {{(x + 7)^2 - (x + 1)^2}} simplifies to {{12x + 48}}, and hence explain why the result is always a multiple of {{12}} for any integer {{x}}.",
        marks: 3,
        hints: [
          "Expand {{(x + 7)^2}} and {{(x + 1)^2}} separately, keeping brackets around the second quadratic.",
          "Subtract every term of {{(x^2 + 2x + 1)}} from {{x^2 + 14x + 49}}.",
          "Factorise {{12}} out of {{12x + 48}} and explain what that proves when {{x}} is an integer.",
        ],
        modelAnswer:
          "Expanding each squared bracket gives {{(x + 7)^2 = x^2 + 14x + 49}} and {{(x + 1)^2 = x^2 + 2x + 1}}. Subtracting with brackets gives {{(x^2 + 14x + 49) - (x^2 + 2x + 1) = x^2 + 14x + 49 - x^2 - 2x - 1 = 12x + 48}}. Factorising gives {{12(x + 4)}}; since {{x + 4}} is an integer whenever {{x}} is an integer, the expression is always a multiple of {{12}}.",
        markScheme: [
          {
            point: "Correctly expands {{(x + 7)^2 = x^2 + 14x + 49}} (or uses the difference of two squares: {{((x + 7) + (x + 1))((x + 7) - (x + 1))}})",
            keywords: ["14x", "49"],
          },
          {
            point: "Correctly expands {{(x + 1)^2 = x^2 + 2x + 1}} and subtracts all three terms (or simplifies the two brackets to {{(2x + 8) * 6}})",
            keywords: ["2x + 1", "2x+1", "- 2x - 1", "-2x-1"],
          },
          {
            point: "Explains why it is always a multiple of {{12}}, e.g. factorises to {{12(x + 4)}} where {{x + 4}} is an integer, or says {{12x}} and {{48}} are both multiples of {{12}}",
            keywords: ["12(x + 4)", "12(x+4)", "factoris"],
          },
        ],
        commonError:
          "Forgetting to subtract the {{+1}} in {{-(x^2 + 2x + 1)}} (getting {{12x + 50}}), or only testing numerical values of {{x}} instead of factorising {{12(x + 4)}}.",
      },
      {
        id: "algebraic-expressions-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question:
          "Noah expands {{(3x + 4)^2}} and writes {{3x^2 + 12x + 16}}. Identify BOTH errors in Noah's expansion and write the fully correct expanded expression.",
        marks: 3,
        hints: [
          "Rewrite {{(3x + 4)^2}} as {{(3x + 4)(3x + 4)}} and check all four products.",
          "Look carefully at Noah's {{x^2}} coefficient ({{3}} instead of {{3 * 3}}) and his {{x}}-term (only one {{12x}} instead of two).",
        ],
        modelAnswer:
          "Noah made two errors: first, he failed to square the coefficient {{3}} in {{(3x)^2}}, which should be {{9x^2}} rather than {{3x^2}}; second, he forgot to double the cross-term {{3x * 4 = 12x}}, missing the second {{12x}} so the middle term should be {{24x}}. The correct expansion is {{(3x + 4)(3x + 4) = 9x^2 + 24x + 16}}.",
        markScheme: [
          {
            point: "Identifies that the coefficient {{3}} must also be squared to give {{9x^2}}",
            keywords: ["9x^2", "square the coefficient", "square the 3"],
          },
          {
            point: "Identifies that there are two cross-terms of {{12x}}, so the middle term must be doubled to {{24x}}",
            keywords: ["24x", "double", "second 12x"],
          },
          {
            point: "States the fully correct expansion {{9x^2 + 24x + 16}}",
            keywords: ["9x^2 + 24x + 16", "9x^2+24x+16"],
          },
        ],
        commonError:
          "Spotting only the missing cross-term and overlooking that {{(3x)^2 = 9x^2}}, not {{3x^2}}.",
      },
      {
        id: "algebraic-expressions-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A right-angled triangle has base {{(4x + 10)}} cm and perpendicular height {{(2x - 3)}} cm. Show clearly how to find an expanded, simplified expression for its area in {{cm^2}}.",
        marks: 3,
        hints: [
          "Start from the triangle area formula {{A = (1/2) * base * height}}.",
          "Either halve {{(4x + 10)}} first to {{(2x + 5)}}, or expand {{(4x + 10)(2x - 3)}} first and then halve every term.",
        ],
        modelAnswer:
          "Using {{A = (1/2) * base * height}}, first halve the even base {{(4x + 10)}} to get {{(2x + 5)}}. Then multiply by the height: {{A = (2x + 5)(2x - 3) = 4x^2 - 6x + 10x - 15 = 4x^2 + 4x - 15}} {{cm^2}}.",
        markScheme: [
          {
            point: "Halves correctly using {{A = (1/2) * base * height}}: the base to {{2x + 5}}, or the full product {{8x^2 + 8x - 30}} at the end",
            keywords: ["2x + 5","2x+5","1/2","half","halv"],
          },
          {
            point: "Shows accurate four-term expansion ({{4x^2 - 6x + 10x - 15}} or equivalent)",
            keywords: ["10x", "-15", "-30"],
          },
          {
            point: "Simplifies to {{4x^2 + 4x - 15}} {{cm^2}}",
            keywords: ["4x^2 + 4x - 15", "4x^2+4x-15"],
          },
        ],
        commonError:
          "Forgetting the factor of {{1/2}} in the triangle area formula and giving {{8x^2 + 8x - 30}} instead of {{4x^2 + 4x - 15}}.",
      },
      {
        id: "algebraic-expressions-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A rectangular swimming pool measures {{(2x + 5)}} m by {{(x + 2)}} m. A stone walkway of uniform width {{2}} m runs all the way around the outside of the pool. Show all steps to find a simplified expression for the area of the walkway alone in {{m^2}}.",
        marks: 4,
        hints: [
          "A {{2}} m walkway on ALL FOUR sides adds {{2 + 2 = 4}} m to BOTH length and width.",
          "Find the outer area {{(2x + 9)(x + 6)}} and the inner pool area {{(2x + 5)(x + 2)}} separately.",
          "Subtract the inner area from the outer area using protective brackets.",
        ],
        modelAnswer:
          "Adding {{2}} m to both ends of each side gives outer dimensions {{(2x + 5) + 4 = 2x + 9}} m and {{(x + 2) + 4 = x + 6}} m. The outer area is {{(2x + 9)(x + 6) = 2x^2 + 12x + 9x + 54 = 2x^2 + 21x + 54}}. The inner pool area is {{(2x + 5)(x + 2) = 2x^2 + 4x + 5x + 10 = 2x^2 + 9x + 10}}. Subtracting gives the walkway area: {{(2x^2 + 21x + 54) - (2x^2 + 9x + 10) = 12x + 44}} {{m^2}}.",
        markScheme: [
          {
            point: "Finds outer dimensions {{2x + 9}} m and {{x + 6}} m (adding {{2}} m twice to each side)",
            keywords: ["2x + 9", "2x+9", "x + 6", "x+6"],
          },
          {
            point: "Expands outer area accurately to {{2x^2 + 21x + 54}}",
            keywords: ["21x", "54"],
          },
          {
            point: "Expands inner pool area accurately to {{2x^2 + 9x + 10}}",
            keywords: ["9x", "10"],
          },
          {
            point: "Subtracts inner from outer to obtain {{12x + 44}} {{m^2}}",
            keywords: ["12x + 44", "12x+44", "44"],
          },
        ],
        commonError:
          "Adding the walkway width {{2}} m only once per dimension ({{2x + 7}} by {{x + 4}}) instead of adding {{2}} m at both ends ({{2x + 9}} by {{x + 6}}).",
      },
      {
        id: "algebraic-expressions-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "An L-shaped metal plate is formed by cutting a rectangular notch measuring {{(x + 1)}} cm by {{4}} cm out of one corner of a rectangular sheet measuring {{(3x + 2)}} cm by {{(x + 5)}} cm. Show clearly how to find both the **perimeter** and the **area** of the L-shaped plate in terms of {{x}}.",
        marks: 3,
        hints: [
          "By the push-out trick, pushing the inward corner outward shows the perimeter equals that of the original bounding rectangle.",
          "For the area, use Outer minus Cutout: {{(3x + 2)(x + 5) - 4(x + 1)}}.",
          "Remember to wrap {{(4x + 4)}} in brackets when subtracting so BOTH terms are subtracted.",
        ],
        modelAnswer:
          "By the push-out trick, the L-shaped plate has the exact same perimeter as its bounding rectangle: {{P = 2((3x + 2) + (x + 5)) = 2(4x + 7) = 8x + 14}} cm. For the area, the full sheet has area {{(3x + 2)(x + 5) = 3x^2 + 15x + 2x + 10 = 3x^2 + 17x + 10}} and the removed notch has area {{4(x + 1) = 4x + 4}}. Subtracting with brackets gives {{(3x^2 + 17x + 10) - (4x + 4) = 3x^2 + 13x + 6}} {{cm^2}}.",
        markScheme: [
          {
            point: "Finds the perimeter {{8x + 14}} cm (by push-out trick or summing all six sides)",
            keywords: ["8x + 14", "8x+14"],
          },
          {
            point: "Finds full sheet area {{3x^2 + 17x + 10}} and notch area {{4x + 4}}",
            keywords: ["17x", "4x + 4", "4x+4"],
          },
          {
            point: "Subtracts both terms of the notch accurately to obtain area {{3x^2 + 13x + 6}} {{cm^2}}",
            keywords: ["3x^2 + 13x + 6", "3x^2+13x+6", "13x"],
          },
        ],
        commonError:
          "Subtracting {{4x}} but accidentally adding {{4}} to get {{3x^2 + 13x + 14}}, or thinking cutting a corner reduces the perimeter of an L-shape.",
      },
      {
        id: "algebraic-expressions-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question:
          "Evaluate {{3a^3 - 4a^2 + 5a - 6}} when {{a = -2}}, showing each substituted term clearly with brackets.",
        marks: 3,
        hints: [
          "Replace every {{a}} with {{(-2)}} inside brackets: {{3(-2)^3 - 4(-2)^2 + 5(-2) - 6}}.",
          "Remember {{(-2)^3 = -8}} (odd power is negative) and {{(-2)^2 = +4}} (even power is positive).",
        ],
        modelAnswer:
          "Substituting {{a = -2}} in brackets gives {{3(-2)^3 - 4(-2)^2 + 5(-2) - 6}}. Evaluating powers first gives {{3(-8) - 4(4) - 10 - 6 = -24 - 16 - 10 - 6}}, which simplifies to {{-56}} in total.",
        markScheme: [
          {
            point: "Evaluates the cubic term accurately: {{3(-2)^3 = 3(-8) = -24}}",
            keywords: ["-24", "- 24", "-8"],
          },
          {
            point: "Evaluates the remaining substituted terms accurately: {{-4(-2)^2 = -16}} and {{5(-2) = -10}}",
            keywords: ["-16", "- 16", "-10", "- 10"],
          },
          {
            point: "Combines all terms correctly to reach {{-56}}",
            keywords: ["-56", "= -56", "=-56"],
          },
        ],
        commonError:
          "Cancelling the minus signs in {{-4(-2)^2}} to write {{+16}} instead of squaring first to get {{-4(4) = -16}}.",
      },
      {
        id: "algebraic-expressions-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question:
          "Priya claims that {{3x^2}} and {{(3x)^2}} always give the same value when {{x = -2}}, because 'both square the number'. Explain why Priya is wrong, calculate the true value of each expression when {{x = -2}}, and state the exact difference between them.",
        marks: 3,
        hints: [
          "Compare the BIDMAS order of operations in {{3x^2}} versus {{(3x)^2}}.",
          "Evaluate {{3(-2)^2}} and {{(3 * (-2))^2}} separately, then subtract the smaller from the larger.",
        ],
        modelAnswer:
          "Priya is wrong because of BIDMAS: in {{3x^2}}, indices act before multiplication so only {{x}} is squared, whereas in {{(3x)^2}} the brackets mean you multiply by {{3}} first and then square both {{3}} and {{x}} (giving {{9x^2}}). At {{x = -2}}, {{3x^2 = 3(-2)^2 = 3(4) = 12}}, while {{(3x)^2 = (3 * (-2))^2 = (-6)^2 = 36}}. The exact difference between them is {{36 - 12 = 24}} altogether.",
        markScheme: [
          {
            point: "Explains BIDMAS / brackets: {{(3x)^2 = 9x^2}} squares the {{3}} too, while {{3x^2}} squares only {{x}}",
            keywords: ["bidmas", "9x^2", "indices", "squares both", "only x"],
          },
          {
            point: "Calculates both true values: {{12}} and {{36}}",
            keywords: ["12", "36", "= 12", "= 36"],
          },
          {
            point: "States the exact difference is {{24}}",
            keywords: ["24", "= 24", "=24"],
          },
        ],
        commonError:
          "Treating {{3x^2}} as {{(3x)^2}} and getting {{36}} for both, or forgetting that {{(-6)^2 = +36}}.",
      },
      {
        id: "algebraic-expressions-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question:
          "A student factorises {{24p^3q - 36p^2q^3}} as {{6p(4p^2q - 6pq^3)}}. Explain why this factorisation is incomplete, state the true highest common factor, and write the completely factorised expression.",
        marks: 3,
        hints: [
          "Inspect the two terms inside the bracket {{(4p^2q - 6pq^3)}}: what number and letters do they STILL share?",
          "Find the HCF of {{24}} and {{36}}, the lowest power of {{p}}, and the lowest power of {{q}}.",
        ],
        modelAnswer:
          "The factorisation is incomplete because the terms inside the bracket, {{4p^2q}} and {{6pq^3}}, still share a common factor of {{2pq}}. The true highest common factor of {{24p^3q}} and {{36p^2q^3}} is {{12p^2q}}. Pulling out {{12p^2q}} gives the completely factorised expression {{12p^2q(2p - 3q^2)}}.",
        markScheme: [
          {
            point: "Explains that the terms inside the bracket still share a common factor ({{2pq}})",
            keywords: ["still share", "2pq", "common factor"],
          },
          {
            point: "States the full HCF is {{12p^2q}}",
            keywords: ["12p^2q"],
          },
          {
            point: "Writes the completely factorised expression {{12p^2q(2p - 3q^2)}}",
            keywords: ["12p^2q(2p - 3q^2)", "12p^2q(2p-3q^2)"],
          },
        ],
        commonError:
          "Extracting the numerical HCF {{12}} but forgetting to take out the full shared variable powers {{p^2}} and {{q}}.",
      },
      {
        id: "algebraic-expressions-p3-q10",
        kind: "written",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question:
          "Show step-by-step how to make {{t}} the subject of the formula {{v = 5t - mt + 9}}, and explain why writing {{t = (v - 9 + mt)/5}} is NOT a valid final answer.",
        marks: 3,
        hints: [
          "Subtract {{9}} from both sides so every term on the right contains {{t}}.",
          "Factorise {{t}} out of {{5t - mt}}, then divide both sides by the bracket.",
          "Think about the definition of a formula's subject: how many times can the subject appear?",
        ],
        modelAnswer:
          "First subtract {{9}} from both sides to get {{v - 9 = 5t - mt}}. Factorise {{t}} out of the right-hand side: {{v - 9 = t(5 - m)}}. Divide both sides by {{(5 - m)}} to isolate {{t}}: {{t = (v - 9)/(5 - m)}}. Writing {{t = (v - 9 + mt)/5}} is invalid because {{t}} still appears on both sides (it is still on the right-hand side), so {{t}} has not been isolated as the subject.",
        markScheme: [
          {
            point: "Moves the {{9}} and factorises {{t}} out to get {{t(5 - m) = v - 9}} (or equivalent, e.g. {{t(m - 5) = 9 - v}})",
            keywords: ["t(5 - m)", "t(5-m)", "(5 - m)t"],
          },
          {
            point: "Divides both sides by the bracket to isolate {{t = (v - 9)/(5 - m)}} (or equivalent, e.g. {{t = (9 - v)/(m - 5)}})",
            keywords: ["(v - 9)/(5 - m)", "(v-9)/(5-m)"],
          },
          {
            point: "Explains that the subject cannot appear on both sides / right-hand side",
            keywords: ["both sides", "right-hand side", "not been isolated", "appears twice"],
          },
        ],
        commonError:
          "Dividing by {{5}} while leaving {{mt}} on the right-hand side instead of factorising {{t}} out of both terms.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: MULTI-STEP PROOFS, FACTORISING & REARRANGING
  // ===========================================================================
  {
    id: "algebraic-expressions-p4",
    title: "Written Paper 4 — Multi-Step Proofs, Factorising & Rearranging",
    questions: [
      {
        id: "algebraic-expressions-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "expanding-double-brackets",
        question:
          "Show all working to expand and simplify {{(3x + 2)(2x - 1) - (x - 4)^2}}.",
        marks: 3,
        hints: [
          "Expand {{(3x + 2)(2x - 1)}} and {{(x - 4)^2 = (x - 4)(x - 4)}} separately first.",
          "Wrap the second expansion in brackets before subtracting so every sign inside it flips.",
        ],
        modelAnswer:
          "First expand {{(3x + 2)(2x - 1) = 6x^2 - 3x + 4x - 2 = 6x^2 + x - 2}}. Next expand {{(x - 4)^2 = (x - 4)(x - 4) = x^2 - 8x + 16}}. Subtracting with brackets gives {{(6x^2 + x - 2) - (x^2 - 8x + 16) = 6x^2 + x - 2 - x^2 + 8x - 16 = 5x^2 + 9x - 18}}.",
        markScheme: [
          {
            point: "Correctly expands {{(3x + 2)(2x - 1) = 6x^2 + x - 2}}",
            keywords: ["6x^2 + x - 2", "6x^2+x-2", "6x^2"],
          },
          {
            point: "Correctly expands {{(x - 4)^2 = x^2 - 8x + 16}}",
            keywords: ["x^2 - 8x + 16", "x^2-8x+16", "-8x"],
          },
          {
            point: "Subtracts every term accurately to obtain {{5x^2 + 9x - 18}}",
            keywords: ["5x^2 + 9x - 18", "5x^2+9x-18"],
          },
        ],
        commonError:
          "Forgetting to flip the signs of {{-8x}} and {{+16}} when subtracting {{(x^2 - 8x + 16)}}, which gives {{5x^2 - 7x + 14}}.",
      },
      {
        id: "algebraic-expressions-p4-q02",
        kind: "written",
        difficulty: "challenge",
        guideRef: "expanding-double-brackets",
        question:
          "Prove algebraically that the difference between the squares of any two consecutive odd integers is always a multiple of {{8}}.",
        marks: 4,
        hints: [
          "Represent any two consecutive odd integers as {{2n - 1}} and {{2n + 1}} (or {{2n + 1}} and {{2n + 3}}), where {{n}} is any integer.",
          "Expand both squares carefully and subtract the smaller square from the larger square using brackets.",
          "Write the final simplified result with a clear factor of {{8}} and conclude the proof.",
        ],
        modelAnswer:
          "Let the two consecutive odd integers be {{2n - 1}} and {{2n + 1}}, where {{n}} is any integer. Squaring each gives {{(2n + 1)^2 = 4n^2 + 4n + 1}} and {{(2n - 1)^2 = 4n^2 - 4n + 1}}. Subtracting gives {{(4n^2 + 4n + 1) - (4n^2 - 4n + 1) = 4n^2 + 4n + 1 - 4n^2 + 4n - 1 = 8n}}. Since {{n}} is an integer, {{8n}} has a factor of {{8}} and is always divisible by {{8}}.",
        markScheme: [
          {
            point: "Defines two consecutive odd integers algebraically (e.g. {{2n - 1, 2n + 1}} or {{2n + 1, 2n + 3}})",
            keywords: ["2n + 1", "2n+1", "2n - 1", "2n-1", "2n + 3", "2n+3"],
          },
          {
            point: "Expands both squares accurately, e.g. {{4n^2 + 4n + 1}} and {{4n^2 - 4n + 1}}, or uses the difference of two squares, e.g. {{((2n + 1) + (2n - 1))((2n + 1) - (2n - 1))}}",
            keywords: ["4n^2 + 4n + 1", "4n^2+4n+1", "4n^2 + 12n + 9", "4n^2+12n+9"],
          },
          {
            point: "Simplifies accurately to {{8n}} (or an equivalent result, e.g. {{8(n + 1)}}, or {{4(n + 1)}} with {{n}} odd)",
            keywords: ["8n", "8(n + 1)", "8(n+1)"],
          },
          {
            point: "Concludes that the result has a factor of {{8}}, so it is always a multiple of {{8}}",
            keywords: ["integer", "factor", "divisible"],
          },
        ],
        commonError:
          "Checking a few numerical examples such as {{5^2 - 3^2 = 16}} instead of giving a general algebraic proof, or using {{n}} and {{n + 2}} without restricting {{n}} to odd numbers.",
      },
      {
        id: "algebraic-expressions-p4-q03",
        kind: "written",
        difficulty: "challenge",
        guideRef: "expanding-double-brackets",
        question:
          "Given that {{(x + 3)(x + p) = x^2 + qx - 18}} holds for all values of {{x}}, find the exact values of {{p}} and {{q}}, and then evaluate {{p^2 - q}}.",
        marks: 4,
        hints: [
          "Expand the left-hand side in terms of {{p}}: {{x^2 + (p + 3)x + 3p}}.",
          "Compare the constant terms to find {{p}}, then compare the {{x}}-coefficients to find {{q}}.",
          "Substitute your negative values of {{p}} and {{q}} into {{p^2 - q}} using brackets.",
        ],
        modelAnswer:
          "Expanding the left-hand side gives {{(x + 3)(x + p) = x^2 + (p + 3)x + 3p}}. Comparing constant terms gives {{3p = -18}}, so {{p = -6}}. Comparing {{x}}-coefficients gives {{q = p + 3 = -6 + 3 = -3}}. Finally, substituting with brackets gives {{p^2 - q = (-6)^2 - (-3) = 36 + 3 = 39}} overall.",
        markScheme: [
          {
            point: "Expands {{(x + 3)(x + p)}} to {{x^2 + (p + 3)x + 3p}}",
            keywords: ["3p", "p + 3", "p+3"],
          },
          {
            point: "Matches constant term {{3p = -18}} to obtain {{p = -6}}",
            keywords: ["-6", "= -6", "=-6"],
          },
          {
            point: "Matches {{x}}-coefficient to obtain {{q = -3}}",
            keywords: ["-3", "= -3", "=-3"],
          },
          {
            point: "Substitutes carefully to evaluate {{p^2 - q = (-6)^2 - (-3) = 39}}",
            keywords: ["39", "= 39", "=39"],
          },
        ],
        commonError:
          "Forgetting the double negative in {{-(-3)}} (getting {{36 - 3 = 33}}) or squaring {{-6}} without brackets to get {{-36}}.",
      },
      {
        id: "algebraic-expressions-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "geometric-algebra",
        question:
          "A rectangular courtyard has length {{(3x + 4)}} m and width {{(2x + 1)}} m. Two identical rectangular flowerbeds, each measuring {{(x + 1)}} m by {{2}} m, are dug inside the courtyard. Find a simplified expression for the remaining paved area, and verify your expression numerically by testing {{x = 3}}.",
        marks: 4,
        hints: [
          "Find the full courtyard area by expanding {{(3x + 4)(2x + 1)}}.",
          "Remember there are TWO flowerbeds, so double the area of one flowerbed {{2(x + 1)}}.",
          "Substitute {{x = 3}} into both the original dimensions and your simplified formula to verify they match.",
        ],
        modelAnswer:
          "The full courtyard area is {{(3x + 4)(2x + 1) = 6x^2 + 3x + 8x + 4 = 6x^2 + 11x + 4}} {{m^2}}. One flowerbed has area {{2(x + 1) = 2x + 2}}, so two flowerbeds have combined area {{4x + 4}} {{m^2}}. Subtracting with brackets gives the paved area: {{(6x^2 + 11x + 4) - (4x + 4) = 6x^2 + 7x}} {{m^2}}. Check at {{x = 3}}: the courtyard measures {{13}} m by {{7}} m (area {{91}} {{m^2}}) and two {{4}} m by {{2}} m beds take {{16}} {{m^2}}, leaving {{91 - 16 = 75}} {{m^2}}. The formula gives {{6(3)^2 + 7(3) = 54 + 21 = 75}} {{m^2}}, which matches.",
        markScheme: [
          {
            point: "Expands total courtyard area to {{6x^2 + 11x + 4}}",
            keywords: ["6x^2 + 11x + 4", "6x^2+11x+4", "11x"],
          },
          {
            point: "Calculates combined area of both flowerbeds as {{4x + 4}}",
            keywords: ["4x + 4", "4x+4"],
          },
          {
            point: "Subtracts accurately to reach simplified paved area {{6x^2 + 7x}}",
            keywords: ["6x^2 + 7x", "6x^2+7x", "7x"],
          },
          {
            point: "Verifies numerically at {{x = 3}} by showing both methods give {{75}} {{m^2}}",
            keywords: ["75", "91"],
          },
        ],
        commonError:
          "Subtracting only ONE flowerbed ({{2x + 2}}) instead of TWO ({{4x + 4}}), or forgetting to subtract the constant {{+4}}.",
      },
      {
        id: "algebraic-expressions-p4-q05",
        kind: "written",
        difficulty: "challenge",
        guideRef: "geometric-algebra",
        question:
          "A square of side {{(x + 6)}} cm and a rectangle of length {{(x + 9)}} cm and width {{(x + 3)}} cm have the same perimeter. Show algebraically that their perimeters are equal, and prove that the area of the square is always {{9}} {{cm^2}} greater than the area of the rectangle regardless of {{x}}.",
        marks: 4,
        hints: [
          "Calculate {{4(x + 6)}} for the square and {{2((x + 9) + (x + 3))}} for the rectangle.",
          "Expand the square area {{(x + 6)^2}} and the rectangle area {{(x + 9)(x + 3)}} separately.",
          "Subtract the rectangle area from the square area with brackets and show that all {{x}}-terms cancel.",
        ],
        modelAnswer:
          "The square's perimeter is {{4(x + 6) = 4x + 24}} cm and the rectangle's perimeter is {{2((x + 9) + (x + 3)) = 2(2x + 12) = 4x + 24}} cm, so their perimeters are identically equal. The square has area {{(x + 6)^2 = x^2 + 12x + 36}} and the rectangle has area {{(x + 9)(x + 3) = x^2 + 12x + 27}}. Subtracting with brackets gives {{(x^2 + 12x + 36) - (x^2 + 12x + 27) = 36 - 27 = 9}} {{cm^2}}. Because both {{x^2}} and {{12x}} cancel completely, the square is always {{9}} {{cm^2}} larger regardless of {{x}}.",
        markScheme: [
          {
            point: "Shows both perimeters simplify to {{4x + 24}} cm",
            keywords: ["4x + 24", "4x+24"],
          },
          {
            point: "Expands the square's area accurately to {{x^2 + 12x + 36}}",
            keywords: ["x^2 + 12x + 36", "x^2+12x+36", "36"],
          },
          {
            point: "Expands the rectangle's area accurately to {{x^2 + 12x + 27}}",
            keywords: ["x^2 + 12x + 27", "x^2+12x+27", "27"],
          },
          {
            point: "Shows {{x^2}} and {{12x}} cancel, so the areas always differ by {{36 - 27 = 9}}",
            keywords: ["cancel", "36 - 27", "36-27"],
          },
        ],
        commonError:
          "Expanding {{(x + 6)^2}} as {{x^2 + 36}} without the {{12x}} term, which prevents the {{12x}} terms from cancelling.",
      },
      {
        id: "algebraic-expressions-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "evaluating-expressions",
        question:
          "Evaluate {{(3p^2 - 4q^3)/(p + 2q)}} when {{p = -2}} and {{q = -1}}, showing every intermediate step with substituted values in brackets.",
        marks: 3,
        hints: [
          "Substitute with brackets: numerator {{3(-2)^2 - 4(-1)^3}} and denominator {{(-2) + 2(-1)}}.",
          "Check every sign carefully: {{(-2)^2 = +4}} and {{(-1)^3 = -1}}, so {{-4(-1) = +4}}.",
        ],
        modelAnswer:
          "Substituting with brackets gives numerator {{3(-2)^2 - 4(-1)^3 = 3(4) - 4(-1) = 12 + 4 = 16}}. The denominator is {{(-2) + 2(-1) = -2 - 2 = -4}}. Dividing numerator by denominator gives {{16 / (-4) = -4}}.",
        markScheme: [
          {
            point: "Evaluates the numerator accurately: {{3(4) - 4(-1) = 12 + 4 = 16}}",
            keywords: ["16", "12 + 4", "12+4"],
          },
          {
            point: "Evaluates the denominator accurately: {{-2 - 2 = -4}}",
            keywords: ["-2 - 2", "-2-2", "denominator"],
          },
          {
            point: "Divides {{16 / (-4)}} to reach the final value {{-4}}",
            keywords: ["= -4", "=-4", "16 / (-4)", "16/(-4)"],
          },
        ],
        commonError:
          "Dropping the double negative in {{-4(-1)^3}} to write {{12 - 4 = 8}}, or writing {{3(-2)^2 = -12}}.",
      },
      {
        id: "algebraic-expressions-p4-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "evaluating-expressions",
        question:
          "Given that {{x - y = 5}} and {{xy = 6}}, use algebraic identities (without solving for {{x}} and {{y}}) to find the exact values of (a) {{x^2 + y^2}} and (b) {{(x + y)^2}}.",
        marks: 4,
        hints: [
          "Expand {{(x - y)^2 = x^2 - 2xy + y^2}} and rearrange it to isolate {{x^2 + y^2}}.",
          "Substitute {{x - y = 5}} and {{xy = 6}} to get {{x^2 + y^2}}.",
          "Now expand {{(x + y)^2 = x^2 + 2xy + y^2}} and substitute your answer from part (a) plus {{2xy}}.",
        ],
        modelAnswer:
          "(a) Expanding {{(x - y)^2 = x^2 - 2xy + y^2}} and rearranging gives {{x^2 + y^2 = (x - y)^2 + 2xy}}. Substituting {{x - y = 5}} and {{xy = 6}} yields {{x^2 + y^2 = 5^2 + 2(6) = 25 + 12 = 37}} for part (a). (b) Expanding {{(x + y)^2 = (x^2 + y^2) + 2xy}} and substituting gives {{(x + y)^2 = 37 + 2(6) = 37 + 12 = 49}} for part (b).",
        markScheme: [
          {
            point: "Expands {{(x - y)^2 = x^2 - 2xy + y^2}} and rearranges to {{(x - y)^2 + 2xy}}",
            keywords: ["2xy", "x^2 - 2xy + y^2"],
          },
          {
            point: "Finds part (a): {{x^2 + y^2 = 25 + 12 = 37}}",
            keywords: ["37", "= 37", "=37"],
          },
          {
            point: "Uses identity {{(x + y)^2 = (x^2 + y^2) + 2xy}} (or {{(x - y)^2 + 4xy}})",
            keywords: ["+ 2xy", "+2xy", "4xy"],
          },
          {
            point: "Finds part (b): {{(x + y)^2 = 37 + 12 = 49}}",
            keywords: ["49", "= 49", "=49"],
          },
        ],
        commonError:
          "Subtracting {{2xy}} instead of adding {{2xy}} when finding {{x^2 + y^2}} from {{(x - y)^2}}, or adding {{xy}} instead of {{2xy}}.",
      },
      {
        id: "algebraic-expressions-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "factorising-rearranging",
        question:
          "Factorise each expression completely, showing every intermediate step: (a) {{6x^2 - 54}} and (b) {{2x^2 - 14x + 24}}.",
        marks: 4,
        hints: [
          "In BOTH parts, extract the numerical highest common factor BEFORE attempting double-bracket factorising.",
          "In (a), recognise the difference of two squares inside {{6(x^2 - 9)}}.",
          "In (b), find two negative integers multiplying to {{+12}} and adding to {{-7}}.",
        ],
        modelAnswer:
          "(a) First extract the common factor {{6}}: {{6x^2 - 54 = 6(x^2 - 9)}}. Recognising {{x^2 - 9}} as a difference of two squares gives {{6(x + 3)(x - 3)}}. (b) First extract the common factor {{2}}: {{2x^2 - 14x + 24 = 2(x^2 - 7x + 12)}}. Since {{(-3)(-4) = +12}} and {{-3 + (-4) = -7}}, the complete factorisation is {{2(x - 3)(x - 4)}}.",
        markScheme: [
          {
            point: "Extracts common factor {{6}} in (a) to obtain {{6(x^2 - 9)}}",
            keywords: ["6(x^2 - 9)", "6(x^2-9)", "x^2 - 9"],
          },
          {
            point: "Completes (a) using difference of two squares: {{6(x + 3)(x - 3)}}",
            keywords: ["6(x + 3)(x - 3)", "6(x+3)(x-3)", "6(x - 3)(x + 3)", "6(x-3)(x+3)"],
          },
          {
            point: "Extracts common factor {{2}} in (b) to obtain {{2(x^2 - 7x + 12)}}",
            keywords: ["2(x^2 - 7x + 12)", "2(x^2-7x+12)", "x^2 - 7x + 12"],
          },
          {
            point: "Completes (b) by factorising the quadratic: {{2(x - 3)(x - 4)}}",
            keywords: ["2(x - 3)(x - 4)", "2(x-3)(x-4)", "2(x - 4)(x - 3)", "2(x-4)(x-3)"],
          },
        ],
        commonError:
          "Stopping after taking out the numerical common factor, or dropping the leading {{6}} or {{2}} when writing the final double-bracket answer.",
      },
      {
        id: "algebraic-expressions-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question:
          "Show all steps to make {{x}} the subject of {{m = (4x - 5)/(3x + 2)}}.",
        marks: 4,
        hints: [
          "Clear the fraction first by multiplying both sides by {{(3x + 2)}} and expanding.",
          "Collect every term containing {{x}} on one side and all non-{{x}} terms on the other.",
          "Factorise {{x}} out of a single bracket, then divide both sides by that bracket.",
        ],
        modelAnswer:
          "Multiply both sides by {{(3x + 2)}} and expand: {{m(3x + 2) = 4x - 5}}, giving {{3mx + 2m = 4x - 5}}. Collect all {{x}}-terms on the right and other terms on the left: {{2m + 5 = 4x - 3mx}}. Factorise {{x}} out: {{x(4 - 3m) = 2m + 5}}. Divide both sides by {{(4 - 3m)}} to obtain {{x = (2m + 5)/(4 - 3m)}} (equivalently {{x = (-2m - 5)/(3m - 4)}}).",
        markScheme: [
          {
            point: "Multiplies by {{(3x + 2)}} and expands accurately to {{3mx + 2m = 4x - 5}}",
            keywords: ["3mx + 2m", "3mx+2m"],
          },
          {
            point: "Collects all {{x}}-terms onto one side ({{4x - 3mx = 2m + 5}} or {{3mx - 4x = -2m - 5}})",
            keywords: ["4x - 3mx", "4x-3mx", "3mx - 4x", "3mx-4x"],
          },
          {
            point: "Factorises {{x}} out into a single bracket: {{x(4 - 3m)}} or {{x(3m - 4)}}",
            keywords: ["x(4 - 3m)", "x(4-3m)", "x(3m - 4)", "x(3m-4)"],
          },
          {
            point: "Divides to isolate {{x = (2m + 5)/(4 - 3m)}} (or equivalent)",
            keywords: ["(2m + 5)/(4 - 3m)", "(2m+5)/(4-3m)", "(5 + 2m)/(4 - 3m)", "(-2m - 5)/(3m - 4)"],
          },
        ],
        commonError:
          "Multiplying only {{3x}} by {{m}} (forgetting to expand {{m * 2 = 2m}}) or failing to factorise {{x}} out after collecting terms.",
      },
      {
        id: "algebraic-expressions-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "factorising-rearranging",
        question:
          "A pendulum's period {{T}} is given by {{T = 2pi sqrt(L/g)}}, where {{L > 0}} and {{g > 0}}. (a) Show all steps to make {{L}} the subject of the formula. (b) A student rearranges the formula incorrectly and leaves {{2pi}} in the denominator of their final answer. Explain the exact mistake the student made. (c) Use your formula to find the exact value of {{L}} (in terms of {{pi}}) when {{T = 4}} and {{g = 10}}.",
        marks: 5,
        hints: [
          "In (a), isolate the square root FIRST by dividing both sides by {{2pi}}, then square the ENTIRE fraction {{T/(2pi)}}.",
          "Remember {{(2pi)^2 = 4pi^2}} when squaring the denominator!",
          "In (c), substitute {{T = 4}} and {{g = 10}} into your rearranged formula and simplify the fraction {{160/4}}.",
        ],
        modelAnswer:
          "(a) Divide both sides by {{2pi}} to get {{T/(2pi) = sqrt(L/g)}}. Square both sides carefully, squaring both {{2}} and {{pi}} in the denominator: {{T^2/(4pi^2) = L/g}}. Multiply both sides by {{g}} to isolate {{L = (g T^2)/(4pi^2)}}. (b) Leaving {{2pi}} in the denominator comes from forgetting to square {{2pi}} when squaring both sides, instead of squaring both factors to get {{(2pi)^2 = 4pi^2}}. (c) Substituting {{T = 4}} and {{g = 10}} gives {{L = (10 * 4^2)/(4pi^2) = 160/(4pi^2) = 40/pi^2}}.",
        markScheme: [
          {
            point: "Divides both sides by {{2pi}} to isolate the square root: {{T/(2pi) = sqrt(L/g)}}",
            keywords: ["t/(2pi)", "divide both sides by 2pi", "divide by 2pi"],
          },
          {
            point: "Squares both sides accurately, including {{(2pi)^2 = 4pi^2}}",
            keywords: ["4pi^2"],
          },
          {
            point: "Multiplies by {{g}} to obtain {{L = (g T^2)/(4pi^2)}}",
            keywords: ["(g t^2)/(4pi^2)", "(gt^2)/(4pi^2)", "gt^2/(4pi^2)", "(t^2 g)/(4pi^2)"],
          },
          {
            point: "Explains that the student forgot to square {{2pi}}",
            keywords: ["forgetting to square", "forgot to square", "not squared", "squaring 2pi"],
          },
          {
            point: "Substitutes {{T = 4, g = 10}} and simplifies to {{L = 40/pi^2}}",
            keywords: ["40/pi^2", "40/(pi^2)"],
          },
        ],
        commonError:
          "Squaring {{T}} and removing the square root while forgetting to square {{2pi}} into {{4pi^2}}, or squaring {{2}} to {{4}} while forgetting to square {{pi}} into {{pi^2}}.",
      },
    ],
  },
];
