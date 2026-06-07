// Client-side resume text extraction
// For DOCX: uses mammoth (browser compatible)
// For PDF: graceful fallback as extraction is complex without heavy config

import mammoth from 'mammoth';

export interface ParseResult {
  text: string;
  error?: string;
  warning?: string;
}

export async function parseResume(file: File): Promise<ParseResult> {
  const fileName = file.name.toLowerCase();
  const fileType = file.type;

  const isPdf = fileType === 'application/pdf' || fileName.endsWith('.pdf');
  const isDocx = fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || fileName.endsWith('.docx');

  if (!isPdf && !isDocx) {
    return {
      text: '',
      error: 'Unsupported file type. Please upload a PDF or DOCX file.',
    };
  }

  if (file.size > 5 * 1024 * 1024) {
    return {
      text: '',
      error: 'File is too large. Maximum size is 5 MB.',
    };
  }

  try {
    if (isDocx) {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      const text = result.value.trim();

      if (!text) {
        return {
          text: '',
          warning: 'We could not read this resume file properly. Please paste the resume text manually.',
        };
      }

      return { text };
    }

    if (isPdf) {
      // PDF text extraction in pure browser without heavy libs is unreliable.
      // Per spec, implement graceful fallback.
      return {
        text: '',
        warning: 'We could not read this resume file properly. Please paste the resume text manually.',
      };
    }

    return {
      text: '',
      error: 'Unable to process file.',
    };
  } catch {
    return {
      text: '',
      warning: 'We could not read this resume file properly. Please paste the resume text manually.',
    };
  }
}
