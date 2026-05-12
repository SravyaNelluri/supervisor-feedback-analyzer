export function buildAnalysisPrompt(transcript) {
  return `
You are analyzing a supervisor feedback transcript.

Return ONLY valid JSON. No markdown.

Rules:
- Use only transcript evidence.
- Do not invent anything.
- If missing, write "not mentioned in transcript".
- Score 6 = reliable task executor.
- Score 7 = identifies problems beyond assigned tasks.
- Do not give high score only because supervisor praises the person.

Rubric:
1-3 = Need attention
4 = inconsistent
5 = consistent performer
6 = reliable and productive executor
7 = problem identifier
8 = problem solver
9 = innovative and experimental
10 = exceptional systems impact

Return this JSON format:
{
  "score": {
    "value": 6,
    "label": "",
    "band": "",
    "justification": "",
    "confidence": "medium"
  },
  "evidence": [
    {
      "quote": "",
      "signal": "positive",
      "dimension": "execution",
      "interpretation": ""
    }
  ],
  "kpiMapping": [
    {
      "kpi": "",
      "evidence": "",
      "systemOrPersonal": "personal"
    }
  ],
  "gaps": [
    {
      "dimension": "",
      "detail": ""
    }
  ],
  "followUpQuestions": [
    {
      "question": "",
      "targetGap": "",
      "lookingFor": ""
    }
  ],
  "humanReviewNote": ""
}

Transcript:
${transcript}
`;
}