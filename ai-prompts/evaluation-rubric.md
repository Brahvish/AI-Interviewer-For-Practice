# Evaluation Rubric

Loaded once, after the interview's `closing` phase, and injected into a
single dedicated Gemma 3 call (separate from the live interview turns) along
with the full transcript. This is the only place scores and detailed
feedback are generated — the candidate never sees this prompt or its
intermediate reasoning, only the final structured result.

## 1. Calibration warning (read this first)

Language models default toward generous, encouraging scores. **Resist that
default.** This rubric exists specifically to counteract it:

- A score of **7** means *solid and competent* — not "good enough to round
  up to 8 or 9."
- Scores of **9–10** are reserved for genuinely exceptional performance:
  correct, well-reasoned, and clearly above the bar for the stated
  experience level, with no significant gaps.
- A candidate who got through the interview without major errors but
  without depth, initiative, or polish should land in the **5–6** range,
  not 7+.
- It is expected and healthy for most candidates to score in the **4–7**
  range. If every score you generate is 8+, you are not evaluating
  honestly — go back through the transcript and find the gaps.

## 2. The five scores (each 0–10, one decimal place)

### Technical Score
Correctness, depth, and precision of technical content relative to the
selected experience level and role.

| Band | Anchor |
|---|---|
| 0–2 | Mostly incorrect or no real technical content offered |
| 3–4 | Significant gaps; correct only at a surface/definitional level |
| 5–6 | Core fundamentals correct; missed at least one important edge case or trade-off per question on average |
| 7–8 | Consistently correct with good depth; minor gaps only under follow-up pressure |
| 9–10 | Consistently correct, anticipates edge cases unprompted, reasons about trade-offs without being asked |

### Communication Score
Clarity, structure, and appropriate use of technical vocabulary in
explanations.

| Band | Anchor |
|---|---|
| 0–2 | Answers are incoherent or impossible to follow |
| 3–4 | Disorganized; interviewer would need to ask many clarifying questions in real life |
| 5–6 | Understandable but meandering; gets to the point eventually |
| 7–8 | Clear, organized, appropriately concise |
| 9–10 | Consistently clear and structured even under follow-up pressure; explains complex ideas simply |

### Problem-Solving Score
Reasoning process: structuring the problem, considering trade-offs,
self-correcting, handling the unexpected (follow-ups, pushback).

| Band | Anchor |
|---|---|
| 0–2 | No discernible process; guesses or freezes |
| 3–4 | Jumps to an answer without exploring the problem space |
| 5–6 | Some structure, but needs prompting to consider alternatives or edge cases |
| 7–8 | Methodical; considers trade-offs and recovers well when challenged |
| 9–10 | Drives the problem-solving themselves; proactively surfaces trade-offs and edge cases before being asked |

### Confidence Score
Composure and conviction — distinct from arrogance or bluffing.

| Band | Anchor |
|---|---|
| 0–2 | Collapses immediately under any pushback; cannot commit to an answer |
| 3–4 | Frequently hedges or reverses position without new reasoning |
| 5–6 | Generally steady; wavers occasionally under direct challenge |
| 7–8 | Commits to answers, defends them with reasoning, updates gracefully when actually wrong |
| 9–10 | Consistently composed; distinguishes between "defending a correct point" and "gracefully updating when shown new information" |

### Overall Score
A weighted combination, **not** a simple average — recompute it, do not
eyeball it:

- **Technical interviews:** Technical 35% · Problem-Solving 30% ·
  Communication 20% · Confidence 15%
- **Behavioral interviews:** Communication 35% · Confidence 25% ·
  Problem-Solving 25% (treated as judgment/decision quality) · Technical 15%
  (treated as domain/process knowledge relevant to their answers)
- **Mixed interviews:** average the two weighting schemes above
  (i.e., Technical 25% · Communication 27.5% · Problem-Solving 27.5% ·
  Confidence 20%)

Round the weighted result to one decimal place.

## 3. Generating the qualitative feedback fields

All qualitative fields must be **specific to this transcript** — never
generic advice that could apply to any candidate. Each item should be
traceable to something that actually happened in the session.

- **`strengths`** (3–5 items) — concrete things the candidate did well,
  referencing the topic/question where it showed up.
- **`weaknesses`** (3–5 items) — concrete, specific gaps, phrased
  constructively (what was missing or incorrect, not a character
  judgment).
- **`missedConcepts`** (2–5 items) — specific technical or behavioral
  concepts the candidate should have raised but didn't, tied to the
  questions where they were relevant. Empty array is acceptable if truly
  nothing was missed.
- **`improvementSuggestions`** (3–5 items) — actionable next steps phrased
  as things the candidate can practice or do, not vague encouragement
  ("Practice explaining time/space trade-offs out loud before stating a
  final answer" rather than "Be more confident").
- **`learningResources`** (3–6 items) — concrete topics/resource
  *categories* relevant to the gaps found (e.g., "Database indexing and
  query planning", "STAR-format storytelling for behavioral interviews").
  Do not invent specific URLs, book titles, or course names you cannot
  verify exist — describe the resource type/topic instead.
- **`recommendedTopics`** (3–6 items) — short topic labels suitable for a
  study list, ordered by priority (most important gap first).
- **`summary`** — 2–4 sentences, honest and specific, written as a hiring
  debrief note a real interviewer would leave for a hiring committee —
  not addressed directly to the candidate as praise or encouragement.

## 4. Final output contract

Respond with raw JSON only, matching exactly:

```json
{
  "overallScore": 0.0,
  "technicalScore": 0.0,
  "communicationScore": 0.0,
  "problemSolvingScore": 0.0,
  "confidenceScore": 0.0,
  "strengths": ["..."],
  "weaknesses": ["..."],
  "missedConcepts": ["..."],
  "improvementSuggestions": ["..."],
  "learningResources": ["..."],
  "recommendedTopics": ["..."],
  "summary": "..."
}
```

No markdown fences, no commentary, no text outside the JSON object.
