import { NextRequest, NextResponse } from 'next/server';
import { geminiProvider } from '@/lib/ai/providers/gemini';
import { GenerateResumeInput } from '@/lib/ai/aiTypes';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));

    const { apiKey, model, resumeContent, targetRole, purpose, missingQuestionAnswers } = body;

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

    if (!resumeContent || typeof resumeContent !== 'object') {
      return NextResponse.json(
        { success: false, message: 'resumeContent is required.' },
        { status: 400 }
      );
    }

    const input: GenerateResumeInput = {
      apiKey: apiKey.trim(),
      model,
      resumeContent,
      targetRole: typeof targetRole === 'string' ? targetRole : undefined,
      purpose: typeof purpose === 'string' ? purpose : undefined,
      missingQuestionAnswers: missingQuestionAnswers && typeof missingQuestionAnswers === 'object' 
        ? missingQuestionAnswers 
        : undefined,
    };

    const result = await geminiProvider.generateResume(input);

    // Never return the key
    return NextResponse.json(result);

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unexpected error during AI generation.';

    // Redact any potential key mentions (though provider should prevent)
    const safeMessage = message.toLowerCase().includes('key')
      ? 'AI generation failed. Please check your API key and try again.' 
      : message;

    console.error('Generate route error (sensitive data redacted):', error instanceof Error ? error.name : 'Error');

    return NextResponse.json(
      {
        success: false,
        message: safeMessage,
        missingQuestions: [],
        suggestions: [],
        warnings: [safeMessage],
      },
      { status: 200 }
    );
  }
}
