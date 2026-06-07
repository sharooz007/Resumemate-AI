import { NextRequest, NextResponse } from 'next/server';
import { geminiProvider } from '@/lib/ai/providers/gemini';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { apiKey, model } = body;

    if (!apiKey || typeof apiKey !== 'string' || apiKey.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'API key is required.' },
        { status: 400 }
      );
    }

    const modelToUse = typeof model === 'string' && model.length > 0 
      ? model 
      : 'gemini-1.5-flash';

    const result = await geminiProvider.testConnection({
      apiKey: apiKey.trim(),
      model: modelToUse,
    });

    return NextResponse.json(result);
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error('Gemini test route error (key redacted):', errMsg);

    return NextResponse.json(
      {
        success: false,
        message: 'Network error or unexpected failure while testing the connection.',
      },
      { status: 200 }
    );
  }
}
