import { NextRequest, NextResponse } from 'next/server';
import { geminiProvider } from '@/lib/ai/providers/gemini';
import { ImproveSectionInput } from '@/lib/ai/aiTypes';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));

    const { apiKey, model, sectionName, sectionContent, fullResumeContext, targetRole, instruction } = body;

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

    if (!sectionName || typeof sectionName !== 'string') {
      return NextResponse.json(
        { success: false, message: 'sectionName is required.' },
        { status: 400 }
      );
    }

    if (sectionContent === undefined || sectionContent === null) {
      return NextResponse.json(
        { success: false, message: 'sectionContent is required.' },
        { status: 400 }
      );
    }

    const input: ImproveSectionInput = {
      apiKey: apiKey.trim(),
      model,
      sectionName,
      sectionContent,
      fullResumeContext: fullResumeContext && typeof fullResumeContext === 'object' ? fullResumeContext : undefined,
      targetRole: typeof targetRole === 'string' ? targetRole : undefined,
      instruction: typeof instruction === 'string' ? instruction : undefined,
    };

    const result = await geminiProvider.improveSection(input);

    return NextResponse.json(result);

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unexpected error during section improvement.';

    const safeMessage = message.toLowerCase().includes('key')
      ? 'Section improvement failed. Please check your API key and try again.'
      : message;

    console.error('Improve-section route error (sensitive data redacted):', error instanceof Error ? error.name : 'Error');

    return NextResponse.json(
      {
        success: false,
        message: safeMessage,
        improvedContent: null,
        suggestions: [],
        warnings: [safeMessage],
      },
      { status: 200 }
    );
  }
}
