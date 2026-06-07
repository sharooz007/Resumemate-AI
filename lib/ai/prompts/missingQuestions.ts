import { ResumeContent } from "@/types/resume";

const STRICT_RULES = `
STRICT RULES:
- Only identify genuinely missing critical information needed for a strong resume.
- Do NOT invent content.
- Questions must be specific and actionable.
- Return ONLY valid JSON array of strings. No markdown, no extra text.
`;

export function buildMissingQuestionsPrompt(resumeContent: ResumeContent, targetRole?: string): string {
  const contentStr = JSON.stringify(resumeContent, null, 2);

  return `You are helping a user build a complete and truthful resume.

Analyze the following resume data and identify the most important missing pieces of information.

${STRICT_RULES}

Current resume data:
${contentStr}

${targetRole ? `Target role: ${targetRole}` : ""}

Return ONLY a JSON array of 0-5 clear, specific questions the user should answer (e.g. "What were your main responsibilities in your most recent role at Company X?").

Example output:
["Question 1?", "Question 2?"]

If the resume is already very complete, return an empty array [].`;
}
