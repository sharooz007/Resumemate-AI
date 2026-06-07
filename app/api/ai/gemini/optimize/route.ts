import { NextRequest, NextResponse } from 'next/server';
import { geminiProvider } from '@/lib/ai/providers/gemini';
import { OptimizeResumeInput } from '@/lib/ai/aiTypes';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));

    const { apiKey, model, rawResumeText, targetRole, jobDescription, missingQuestionAnswers } = body;

    if (!apiKey || typeof apiKey !== 'string' || apiKey.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'API key is required.' },
        { status: 400 }
      );
    }

    if (!model || typeof model !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Model is required.' },
        { status: 400 }
      );
    }

    if (!rawResumeText || typeof rawResumeText !== 'string' || rawResumeText.trim().length < 50) {
      return NextResponse.json(
        { success: false, message: 'Resume text is required and must be sufficiently long.' },
        { status: 400 }
      );
    }

    const input: OptimizeResumeInput = {
      apiKey: apiKey.trim(),
      model,
      rawResumeText: rawResumeText.trim(),
      targetRole: typeof targetRole === 'string' ? targetRole.trim() : undefined,
      jobDescription: typeof jobDescription === 'string' ? jobDescription.trim() : undefined,
      missingQuestionAnswers: missingQuestionAnswers && typeof missingQuestionAnswers === 'object' 
        ? missingQuestionAnswers 
        : undefined,
    };

    const result = await geminiProvider.optimizeResume(input);

    return NextResponse.json(result);

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unexpected error during AI optimization.';

    const safeMessage = message.toLowerCase().includes('key')
      ? 'Optimization failed. Please check your API key and try again.'
      : message;

    console.error('Optimize route error (sensitive data redacted):', error instanceof Error ? error.name : 'Error');

    return NextResponse.json(
      {
        success: false,
        message: safeMessage,
        resumeContent: {},
        analysis: {
          overallScore: 0,
          strengths: [],
          weaknesses: [],
          suggestions: [],
          missingQuestions: [],
        },
        roleMatch: undefined,
        missingQuestions: [],
        suggestions: [],
        warnings: [safeMessage],
      },
      { status: 200 }
    );
  }
}
