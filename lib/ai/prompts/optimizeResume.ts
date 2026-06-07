import { OptimizeResumeInput } from "../aiTypes";

const STRICT_RULES = `
STRICT RULES - YOU MUST FOLLOW THESE EXACTLY:
- Do NOT invent any fake experience, job titles, companies, dates, achievements, or metrics.
- Do NOT invent any fake degrees, institutions, certifications, or skills.
- Do NOT add any details, numbers, or claims that are not present in the provided resume text.
- If information is missing or unclear, return questions in "missingQuestions" instead of making assumptions.
- Preserve the user's truthful information while improving structure, wording, and ATS compatibility.
- Use strong action verbs and quantifiable achievements ONLY when they already exist in the input.
- Keep output concise, professional, and ATS-friendly.
- Return ONLY valid JSON. Do not use markdown code blocks. No text outside the JSON.
`;

export function buildOptimizeResumePrompt(input: OptimizeResumeInput): string {
  const { rawResumeText, targetRole, jobDescription, missingQuestionAnswers } = input;

  let context = "";
  if (targetRole) context += `\nTarget role: ${targetRole}`;
  if (jobDescription) context += `\nJob description / keywords:\n${jobDescription}`;
  if (missingQuestionAnswers && Object.keys(missingQuestionAnswers).length > 0) {
    context += `\n\nUser answers to previous questions:\n${Object.entries(missingQuestionAnswers)
      .map(([q, a]) => `- ${q}: ${a}`)
      .join("\n")}`;
  }

  return `You are an expert ATS resume optimizer.

Analyze the following raw resume text and restructure/rewrite it into a clean, professional, ATS-optimized resume.

${STRICT_RULES}

Raw resume text provided by user:
"""
${rawResumeText}
"""
${context}

Output ONLY the following JSON structure:
{
  "resumeContent": { /* fully structured ResumeContent matching the project's schema */ },
  "analysis": {
    "overallScore": 0-100,
    "strengths": [],
    "weaknesses": [],
    "suggestions": []
  },
  "roleMatch": {
    "targetRole": "...",
    "score": 0-100,
    "matchingSkills": [],
    "missingSkills": [],
    "keywords": []
  },
  "missingQuestions": [],
  "suggestions": [],
  "warnings": []
}

Be ruthless about truthfulness. Only improve what is already present.`;
}
