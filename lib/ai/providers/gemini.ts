import { AIProvider, TestConnectionInput, GenerateResumeInput, GenerateResumeOutput, OptimizeResumeInput, OptimizeResumeOutput, ImproveSectionInput, ImproveSectionOutput, AIConnectionTestResult } from "../aiTypes";
import { buildGenerateResumePrompt } from "../prompts/generateResume";
import { buildOptimizeResumePrompt } from "../prompts/optimizeResume";
import { buildImproveSectionPrompt } from "../prompts/improveSection";
import { safeParseJson } from "../safeJson";

const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

interface GeminiError {
  error?: {
    code?: number;
    message?: string;
    status?: string;
  };
}

function buildGeminiUrl(model: string, apiKey: string): string {
  return `${GEMINI_API_BASE}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
}

function extractTextFromGeminiResponse(data: unknown): string | null {
  try {
    const response = data as Record<string, unknown>;
    const candidates = response?.candidates;
    if (!Array.isArray(candidates) || candidates.length === 0) return null;

    const firstCandidate = candidates[0] as Record<string, unknown>;
    const content = firstCandidate?.content as Record<string, unknown>;
    const parts = content?.parts;
    if (!Array.isArray(parts) || parts.length === 0) return null;

    return parts.map((p: unknown) => (p as Record<string, unknown>)?.text || "").join("\n").trim() || null;
  } catch {
    return null;
  }
}

async function callGemini(prompt: string, apiKey: string, model: string): Promise<{ text: string; raw: unknown }> {
  if (!apiKey || typeof apiKey !== "string") {
    throw new Error("Invalid API key provided to Gemini provider");
  }
  if (!model || typeof model !== "string") {
    throw new Error("Invalid model provided to Gemini provider");
  }

  const url = buildGeminiUrl(model, apiKey);

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    }),
  });

  const raw = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = (raw as GeminiError)?.error?.message || `Gemini API error: ${response.status}`;
    const normalizedError = normalizeGeminiError(response.status, errorMsg);
    throw new Error(normalizedError);
  }

  const text = extractTextFromGeminiResponse(raw);
  if (!text) {
    throw new Error("Empty response from Gemini model");
  }

  return { text, raw };
}

function normalizeGeminiError(status: number, message: string): string {
  if (status === 400 || status === 403) {
    return "Invalid API key or insufficient permissions.";
  }
  if (status === 429) {
    return "Rate limit exceeded. Please wait and try again.";
  }
  if (status >= 500) {
    return "Gemini service is temporarily unavailable. Please try again later.";
  }
  return message || "Unknown error from Gemini API.";
}

function safeParseModelJson<T>(text: string): T {
  const result = safeParseJson<unknown>(text);
  if (!result.success) {
    throw new Error(`Model returned invalid JSON: ${result.error}`);
  }
  return result.data as T;
}

export const geminiProvider: AIProvider = {
  async testConnection(input: TestConnectionInput): Promise<AIConnectionTestResult> {
    const { apiKey, model } = input;

    try {
      const { text } = await callGemini("Reply with only: OK", apiKey, model);

      const normalized = text.trim().toUpperCase();
      const success = normalized.includes("OK");

      return {
        success,
        message: success ? "Connection successful." : "Model responded but did not confirm as expected.",
        model,
      };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to connect to Gemini.";
      // Never include the key
      return {
        success: false,
        message,
        model,
        error: message,
      };
    }
  },

  async generateResume(input: GenerateResumeInput): Promise<GenerateResumeOutput> {
    const prompt = buildGenerateResumePrompt(input);

    const { text } = await callGemini(prompt, input.apiKey, input.model);
    const parsed = safeParseModelJson<GenerateResumeOutput>(text);

    // Basic validation
    if (!parsed.resumeContent) {
      throw new Error("Model response missing required resumeContent");
    }

    return {
      resumeContent: parsed.resumeContent,
      missingQuestions: Array.isArray(parsed.missingQuestions) ? parsed.missingQuestions : [],
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
      warnings: Array.isArray(parsed.warnings) ? parsed.warnings : [],
    };
  },

  async optimizeResume(input: OptimizeResumeInput): Promise<OptimizeResumeOutput> {
    const prompt = buildOptimizeResumePrompt(input);

    const { text } = await callGemini(prompt, input.apiKey, input.model);
    const parsed = safeParseModelJson<OptimizeResumeOutput>(text);

    if (!parsed.resumeContent) {
      throw new Error("Model response missing required resumeContent");
    }

    return {
      resumeContent: parsed.resumeContent,
      analysis: parsed.analysis || {},
      roleMatch: parsed.roleMatch,
      missingQuestions: Array.isArray(parsed.missingQuestions) ? parsed.missingQuestions : [],
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
      warnings: Array.isArray(parsed.warnings) ? parsed.warnings : [],
    };
  },

  async improveSection(input: ImproveSectionInput): Promise<ImproveSectionOutput> {
    const prompt = buildImproveSectionPrompt(input);

    const { text } = await callGemini(prompt, input.apiKey, input.model);
    const parsed = safeParseModelJson<ImproveSectionOutput>(text);

    return {
      improvedContent: parsed.improvedContent,
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
      warnings: Array.isArray(parsed.warnings) ? parsed.warnings : [],
    };
  },
};

export default geminiProvider;
