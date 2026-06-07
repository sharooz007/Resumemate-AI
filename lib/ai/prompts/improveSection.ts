import { ImproveSectionInput } from "../aiTypes";

const STRICT_RULES = `
STRICT RULES - CRITICAL:
- You may ONLY improve the wording, structure, clarity, and impact of the provided section content.
- Do NOT invent new achievements, responsibilities, skills, metrics, companies, dates, or any other facts.
- Do NOT add details that were not explicitly present in the sectionContent or fullResumeContext.
- If the section lacks substance, suggest improvements in "suggestions" but do not fabricate content.
- Keep the improved version truthful and ATS-friendly.
- Return ONLY valid JSON. No markdown wrappers. No text outside the JSON object.
`;

export function buildImproveSectionPrompt(input: ImproveSectionInput): string {
  const { sectionName, sectionContent, fullResumeContext, targetRole, instruction } = input;

  const contextStr = fullResumeContext ? JSON.stringify(fullResumeContext, null, 2) : "Not provided";
  const extraInstruction = instruction ? `\nSpecific instruction from user: ${instruction}` : "";

  return `You are an expert resume editor specializing in one section at a time.

Improve only the following section of the user's resume.

${STRICT_RULES}

Section to improve: "${sectionName}"

Current content of this section:
${typeof sectionContent === "string" ? sectionContent : JSON.stringify(sectionContent, null, 2)}

Full resume context (for reference only - do not copy or invent from it):
${contextStr}
${targetRole ? `Target role: ${targetRole}` : ""}
${extraInstruction}

Return ONLY this exact JSON structure:
{
  "improvedContent": /* the improved version of the section (same shape as input: string, array, or object) */,
  "suggestions": [ /* 1-3 specific suggestions for further improvement */ ],
  "warnings": [ /* any concerns about truthfulness or missing context */ ]
}`;
}
