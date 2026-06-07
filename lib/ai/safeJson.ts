/**
 * Safely extracts and parses JSON from a model response.
 * Handles:
 * - Pure JSON
 * - JSON wrapped in ```json ... ``` or ``` ... ```
 * - Leading/trailing text
 */
export function safeParseJson<T = unknown>(text: string): { success: boolean; data?: T; error?: string } {
  if (!text || typeof text !== "string") {
    return { success: false, error: "Empty or invalid response text" };
  }

  let cleaned = text.trim();

  // Remove markdown code blocks
  const codeBlockMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (codeBlockMatch && codeBlockMatch[1]) {
    cleaned = codeBlockMatch[1].trim();
  }

  // Try to find the first { and last } to extract JSON object
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }

  try {
    const parsed = JSON.parse(cleaned);
    return { success: true, data: parsed as T };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Invalid JSON";
    return {
      success: false,
      error: `Failed to parse JSON: ${message}`,
    };
  }
}
