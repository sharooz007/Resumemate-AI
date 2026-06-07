import { GenerateResumeInput } from "../aiTypes";

const STRICT_RULES = `
STRICT RULES - YOU MUST FOLLOW THESE EXACTLY:
- Do NOT invent any fake experience, job titles, companies, dates, or achievements.
- Do NOT invent any fake degrees, institutions, or certifications.
- Do NOT invent any numbers, metrics, percentages, or quantifiable achievements that were not explicitly provided.
- Do NOT add any unsupported claims, skills, or details.
- If important information is missing (e.g., specific responsibilities, achievements, dates, skills), you MUST return a clear question in "missingQuestions" instead of guessing or fabricating details.
- Keep all content truthful, concise, professional, and ATS-friendly.
- Use clear, standard section headings and bullet points.
- Do not use overly flowery or marketing language.
- Return ONLY valid JSON. Do not wrap the response in markdown code blocks (no \`\`\`json). Do not add any explanatory text outside the JSON object.
`;

export function buildGenerateResumePrompt(input: GenerateResumeInput): string {
  const { resumeContent, targetRole, purpose, missingQuestionAnswers } = input;

  let answersSection = "";
  if (missingQuestionAnswers && Object.keys(missingQuestionAnswers).length > 0) {
    answersSection = `\n\nUser has provided answers to previous missing questions:\n${Object.entries(missingQuestionAnswers)
      .map(([q, a]) => `- ${q}: ${a}`)
      .join("\n")}`;
  }

  const baseResume = JSON.stringify(resumeContent, null, 2);

  return `You are an expert resume writer and ATS optimization specialist.

Your task is to take the user's provided resume information and produce a clean, professional, ATS-friendly resume in structured JSON format.

${STRICT_RULES}

User's current resume data (do not invent anything beyond this):
${baseResume}

${targetRole ? `Target role: ${targetRole}` : ""}
${purpose ? `Resume purpose: ${purpose}` : ""}
${answersSection}

Output format (return ONLY this JSON structure, nothing else):
{
  "resumeContent": { /* the improved/structured ResumeContent object matching the input schema exactly */ },
  "missingQuestions": [ /* array of specific questions for the user if critical details are missing */ ],
  "suggestions": [ /* array of improvement suggestions */ ],
  "warnings": [ /* array of any concerns or things the user should verify */ ]
}

Focus on clarity, action verbs, and relevance to the target role if provided. Prioritize truthfulness above all.`;
}
