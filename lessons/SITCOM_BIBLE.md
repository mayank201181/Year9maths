# Factor Fiction — Year 9 Maths Sitcom Bible

## Show Premise
**Factor Fiction** is a mockumentary comedy set in **Room M5** (Year 9 Maths Studio, Singapore (lighter jargon, warm Year 9 tone)). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 9 Maths** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `zoe` | ZOE TAN, 13 | `af_bella` | Year 9 student · Multiplies brackets halfway and forgets the negative sign. |
| `mr_goh` | MR GOH | `bm_george` | Year 9 Maths Teacher · Explains every algebra & trig step plainly. |
| `quad` | QUAD | `am_puck` | Parabola card · Loves factorising x squared and spotting roots. |
| `trig` | TRIG | `bf_emma` | Right-triangle orb · Sings SOH CAH TOA and Pythagoras. |
| `slope` | SLOPE | `af_sky` | Straight-line shield · Guards y = mx + c and simultaneous equations. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "ym9"]`.

## Visual Kit (`lessons/engine/ym9.js`)
- `ym9Director(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `ym9Title(parent, epLine)` — Cold-open / title card for **FACTOR FICTION**.
- `ym9Room(parent)` & `ym9StageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `ym9Cast(parent, kind, o)` — Animated cast puppets (`zoe, mr_goh, quad, trig, slope`).
- `ym9Card`, `ym9Steps`, `ym9Compare`, `ym9Stamp`, `ym9QuizScene(S, o)`.
