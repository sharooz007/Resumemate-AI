"use client";

import { ResumeDraft, TemplateId } from "@/types/resume";
import { ResumeTemplateATSSimple } from "./ResumeTemplateATSSimple";
import { ResumeTemplateFresher } from "./ResumeTemplateFresher";
import { ResumeTemplateProfessional } from "./ResumeTemplateProfessional";

interface ResumePreviewProps {
  draft: ResumeDraft;
  templateId?: TemplateId;
  fontSize?: "small" | "normal" | "large";
  spacing?: "compact" | "comfortable" | "spacious";
}

const fontSizeClasses = {
  small: "text-[8.5pt]",
  normal: "text-[10pt]",
  large: "text-[11.5pt]",
};

const spacingClasses = {
  compact: "space-y-3",
  comfortable: "space-y-4",
  spacious: "space-y-6",
};

export function ResumePreview({
  draft,
  templateId = draft.templateId,
  fontSize = "normal",
  spacing = "comfortable",
}: ResumePreviewProps) {
  const content = draft.content;
  const title = draft.title;
  const targetRole = draft.targetRole;

  const TemplateComponent =
    templateId === "fresher"
      ? ResumeTemplateFresher
      : templateId === "professional"
      ? ResumeTemplateProfessional
      : ResumeTemplateATSSimple;

  const fontClass = fontSizeClasses[fontSize];
  const spacingClass = spacingClasses[spacing];

  return (
    <div className="flex justify-center print:justify-start">
      <div
        className={`
          resume-container
          mx-auto w-full max-w-[210mm] overflow-hidden border border-zinc-300 bg-white shadow-sm
          aspect-[210/297]
          print:aspect-auto print:w-[210mm] print:h-[297mm] print:max-w-none print:border-none print:shadow-none
          ${fontClass}
        `}
      >
        <div className={`p-8 print:p-[18mm] text-zinc-900 ${spacingClass}`}>
          <TemplateComponent
            content={content}
            title={title}
            targetRole={targetRole}
          />
        </div>
      </div>
    </div>
  );
}
