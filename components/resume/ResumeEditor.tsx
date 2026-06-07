"use client";

import { useState } from "react";
import Link from "next/link";
import { ResumeDraft, ResumeContent, PersonalInfo, EducationItem, ExperienceItem, InternshipItem, ProjectItem, SkillGroup, CertificationItem, AchievementItem, LanguageItem, TemplateId } from "@/types/resume";
import { updateDraft } from "@/lib/storage/resumeDraftStorage";
import { generateId } from "@/lib/storage/localStorage";
import { getAISettings, getSavedApiKey } from "@/lib/storage/aiSettingsStorage";
import { Button, buttonVariants } from "@/components/ui/button";
import { TemplateSelector } from "./TemplateSelector";
import { AIGenerationPanel } from "@/components/ai/AIGenerationPanel";
import { MissingQuestionsPanel } from "@/components/ai/MissingQuestionsPanel";
import { ImproveSectionButton } from "@/components/ai/ImproveSectionButton";
import { ImproveSectionPanel } from "@/components/ai/ImproveSectionPanel";
import { ResumeAnalysisPanel } from "./ResumeAnalysisPanel";

interface ResumeEditorProps {
  draft: ResumeDraft;
  onSaved?: (updated: ResumeDraft) => void;
}

export function ResumeEditor({ draft, onSaved }: ResumeEditorProps) {
  // Local editable copy
  const [editable, setEditable] = useState<ResumeDraft>(() => JSON.parse(JSON.stringify(draft)));
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  // AI Generation state (Phase 10)
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiMissingQuestions, setAiMissingQuestions] = useState<string[]>([]);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [aiWarnings, setAiWarnings] = useState<string[]>([]);
  const [aiAnswers, setAiAnswers] = useState<Record<string, string>>({});

  // Section-level AI improvement state (Phase 11)
  const [improvingSection, setImprovingSection] = useState<string | null>(null);
  const [improveResult, setImproveResult] = useState<{ improvedContent: unknown; suggestions?: string[]; warnings?: string[] } | null>(null);
  const [improveLoadingFor, setImproveLoadingFor] = useState<string | null>(null);

  const draftId = draft.id;
  const hasApiKey = !!getSavedApiKey();

  // Helper to mark dirty
  const markDirty = () => {
    if (!isDirty) setIsDirty(true);
    if (saveMessage) setSaveMessage(null);
  };

  // Generic content updater
  const updateContent = (updater: (content: ResumeContent) => ResumeContent) => {
    setEditable((prev) => {
      const newContent = updater(prev.content);
      const next = { ...prev, content: newContent };
      markDirty();
      return next;
    });
  };

  // Top level metadata
  const updateMeta = (field: "title" | "targetRole" | "purpose", value: string) => {
    setEditable((prev) => {
      const next = { ...prev, [field]: value } as ResumeDraft;
      markDirty();
      return next;
    });
  };

  const updateTemplate = (templateId: TemplateId) => {
    setEditable((prev) => {
      const next = { ...prev, templateId };
      markDirty();
      return next;
    });
  };

  // Personal Info
  const updatePersonal = (field: keyof PersonalInfo, value: string) => {
    updateContent((content) => ({
      ...content,
      personalInfo: {
        ...content.personalInfo,
        [field]: value || undefined,
      },
    }));
  };

  // Summary
  const updateSummary = (value: string) => {
    updateContent((content) => ({
      ...content,
      summary: value || undefined,
    }));
  };

  // Generic array item helpers
  const addItem = <T extends { id: string }>(
    arrayName: keyof ResumeContent,
    emptyItem: Omit<T, "id">
  ) => {
    const newItem = { id: generateId(), ...emptyItem } as T;
    updateContent((content) => ({
      ...content,
      [arrayName]: [...(content[arrayName] as T[]), newItem],
    }));
  };

  const removeItem = (arrayName: keyof ResumeContent, id: string) => {
    updateContent((content) => ({
      ...content,
      [arrayName]: (content[arrayName] as any[]).filter((item: any) => item.id !== id), // eslint-disable-line @typescript-eslint/no-explicit-any
    }));
  };

  const updateItemField = (
    arrayName: keyof ResumeContent,
    id: string,
    field: string,
    value: any // eslint-disable-line @typescript-eslint/no-explicit-any
  ) => {
    updateContent((content) => ({
      ...content,
      [arrayName]: (content[arrayName] as any[]).map((item: any) => // eslint-disable-line @typescript-eslint/no-explicit-any
        item.id === id ? { ...item, [field]: value || undefined } : item
      ),
    }));
  };

  // Special for text array fields (newline <-> array)
  const updateItemTextArray = (
    arrayName: keyof ResumeContent,
    id: string,
    field: string,
    textValue: string
  ) => {
    const arr = textValue
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    updateItemField(arrayName, id, field, arr.length > 0 ? arr : undefined);
  };

  const getItemTextArray = (item: any, field: string): string => { // eslint-disable-line @typescript-eslint/no-explicit-any
    const arr: string[] = item?.[field] || [];
    return arr.join("\n");
  };

  // Skills special (SkillGroup)
  const addSkillGroup = () => {
    addItem<SkillGroup>("skills", { category: "", skills: [] });
  };

  const updateSkillGroup = (id: string, field: "category" | "skillsText", value: string) => {
    if (field === "category") {
      updateItemField("skills", id, "category", value);
    } else {
      const skillsArr = value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      updateItemField("skills", id, "skills", skillsArr.length ? skillsArr : undefined);
    }
  };

  // Languages proficiency options
  const proficiencyOptions: Array<ResumeDraft["content"]["languages"][number]["proficiency"]> = [
    "Native",
    "Fluent",
    "Professional",
    "Intermediate",
    "Basic",
  ];

  // Build updates for save
  const handleSave = () => {
    setIsSaving(true);
    setSaveMessage(null);

    try {
      const updates: Parameters<typeof updateDraft>[1] = {
        title: editable.title?.trim() || "Untitled Resume",
        targetRole: editable.targetRole?.trim() || undefined,
        purpose: editable.purpose?.trim() || undefined,
        templateId: editable.templateId,
        content: editable.content,
      };

      const result = updateDraft(draftId, updates);

      if (result) {
        // Sync local state with saved (has fresh updatedAt)
        setEditable(result);
        setIsDirty(false);
        setSaveMessage({ type: "success", text: "Changes saved successfully." });
        onSaved?.(result);

        // Clear message after a bit
        setTimeout(() => {
          setSaveMessage((current) =>
            current?.text === "Changes saved successfully." ? null : current
          );
        }, 2500);
      } else {
        setSaveMessage({ type: "error", text: "Failed to save changes. Please try again." });
      }
    } catch (err) {
      console.error(err);
      setSaveMessage({ type: "error", text: "An unexpected error occurred while saving." });
    } finally {
      setIsSaving(false);
    }
  };

  // AI Generation handler (Phase 10)
  const handleGenerateWithAI = async (useAnswers = false) => {
    if (!hasApiKey) {
      setSaveMessage({ type: "error", text: "Please connect your Gemini API key in AI Setup first." });
      return;
    }

    setIsGenerating(true);
    setSaveMessage(null);

    try {
      const currentContent = editable.content;

      const payload = {
        apiKey: getSavedApiKey(),
        model: getAISettings().model || "gemini-1.5-flash",
        resumeContent: currentContent,
        targetRole: editable.targetRole,
        purpose: editable.purpose,
        missingQuestionAnswers: useAnswers ? aiAnswers : undefined,
      };

      const res = await fetch("/api/ai/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        throw new Error(data.message || "AI generation failed. Please check your key and try again.");
      }

      const { resumeContent: newContent, missingQuestions = [], suggestions = [], warnings = [] } = data;

      setAiMissingQuestions(missingQuestions);
      setAiSuggestions(suggestions);
      setAiWarnings(warnings);

      if (newContent && typeof newContent === "object" && Object.keys(newContent).length > 0) {
        setEditable((prev) => {
          const next = {
            ...prev,
            content: {
              ...prev.content,
              ...newContent,
            },
          };
          return next;
        });

        // Persist the AI-improved content
        const result = updateDraft(draftId, {
          content: {
            ...editable.content,
            ...newContent,
          } as ResumeContent,
        });

        if (result) {
          setIsDirty(false);
          setSaveMessage({ type: "success", text: "AI improved your draft successfully. Changes saved locally." });
          onSaved?.(result);
        }
      }

      if (missingQuestions.length > 0 && !useAnswers) {
        // Keep panel open for answers; user will click "Generate Final"
        setAiAnswers({});
      } else if (useAnswers) {
        // Final generation done
        setAiMissingQuestions([]);
        setAiAnswers({});
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "AI generation failed. Check your API key in AI Setup and try again.";
      setSaveMessage({ type: "error", text: msg });
    } finally {
      setIsGenerating(false);
    }
  };

  // Section-level AI improvement (Phase 11)
  const handleImproveSection = async (
    sectionName: string,
    currentSectionContent: unknown,
    itemId?: string
  ) => {
    if (!hasApiKey) {
      setSaveMessage({ type: "error", text: "Please connect your Gemini API key in AI Setup first." });
      return;
    }

    const loadingKey = itemId ? `${sectionName}-${itemId}` : sectionName;
    setImproveLoadingFor(loadingKey);
    setImprovingSection(sectionName);
    setImproveResult(null);
    setSaveMessage(null);

    try {
      const payload: Record<string, unknown> = {
        apiKey: getSavedApiKey(),
        model: getAISettings().model || "gemini-1.5-flash",
        sectionName,
        sectionContent: currentSectionContent,
        fullResumeContext: editable.content,
        targetRole: editable.targetRole,
        // Default instruction per spec
        instruction: "Improve this section for clarity, professionalism, ATS readability, and relevance. Do not invent facts.",
      };

      const res = await fetch("/api/ai/gemini/improve-section", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Failed to improve section.");
      }

      const { improvedContent, suggestions = [], warnings = [] } = data;

      if (improvedContent != null) {
        // Apply the improvement to the correct part of state
        applyImprovedSection(sectionName, improvedContent, itemId);
      }

      setImproveResult({ improvedContent, suggestions, warnings });
      setSaveMessage({ type: "success", text: `AI improved the ${sectionName} section.` });

      // Persist
      const result = updateDraft(draftId, { content: editable.content });
      if (result) {
        onSaved?.(result);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Section improvement failed. Please try again.";
      setSaveMessage({ type: "error", text: msg });
    } finally {
      setImproveLoadingFor(null);
    }
  };

  const applyImprovedSection = (sectionName: string, improvedContent: unknown, itemId?: string) => {
    if (sectionName === "summary") {
      updateSummary(typeof improvedContent === "string" ? improvedContent : String(improvedContent));
      return;
    }

    if (sectionName === "skills") {
      // Expect improvedContent to be array of skill groups or we normalize
      let newSkills: SkillGroup[] = [];
      if (Array.isArray(improvedContent)) {
        newSkills = improvedContent.map((g: Record<string, unknown>, idx: number) => ({
          id: (g.id as string) || generateId(),
          category: (g.category as string) || `Skills ${idx + 1}`,
          skills: Array.isArray(g.skills) ? (g.skills as string[]) : (typeof g.skills === "string" ? (g.skills as string).split(",").map((s: string) => s.trim()) : []),
        }));
      }
      updateContent((content) => ({ ...content, skills: newSkills }));
      return;
    }

    // For list items (experience, internship, project, etc.)
    if (itemId) {
      const arrayName = sectionName as keyof ResumeContent; // e.g. "experience"
      updateContent((content) => {
        const arr = [...(content[arrayName] as Array<Record<string, unknown>>)];
        const idx = arr.findIndex((it: Record<string, unknown>) => it.id === itemId);
        if (idx === -1) return content;

        const currentItem = { ...arr[idx] };

        if (typeof improvedContent === "object" && improvedContent !== null) {
          // If provider returns a full improved item
          arr[idx] = { ...currentItem, ...(improvedContent as Record<string, unknown>) };
        } else if (typeof improvedContent === "string") {
          // Fallback: treat as main description for the item
          if (arrayName === "experience" || arrayName === "internships") {
            currentItem.description = improvedContent;
          } else {
            currentItem.description = improvedContent;
          }
          arr[idx] = currentItem;
        }

        return { ...content, [arrayName]: arr };
      });
      return;
    }

    // Generic fallback
    console.warn("Unhandled section improvement for", sectionName);
  };

  const content = editable.content;

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 text-sm">
          <div>
            <span className="text-zinc-500">Draft ID:</span>{" "}
            <span className="font-mono text-zinc-700">{draftId}</span>
          </div>
          {isDirty && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
              Unsaved changes
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/preview/${draftId}`}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Preview Resume
          </Link>

          <Button
            onClick={handleSave}
            disabled={isSaving || !isDirty}
            size="sm"
            className="min-w-[110px]"
          >
            {isSaving ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </div>

      {/* Save feedback */}
      {saveMessage && (
        <div
          className={`rounded-lg border px-4 py-2 text-sm ${
            saveMessage.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {saveMessage.text}
        </div>
      )}

      {/* AI Generation Panel (Phase 10) */}
      <AIGenerationPanel
        onGenerate={() => handleGenerateWithAI(false)}
        isGenerating={isGenerating}
        hasUnsavedChanges={isDirty}
        hasApiKey={hasApiKey}
        onGoToAISetup={() => {
          if (typeof window !== "undefined") {
            window.location.href = "/ai-setup";
          }
        }}
      />

      {/* Missing Questions from AI */}
      {aiMissingQuestions.length > 0 && (
        <MissingQuestionsPanel
          questions={aiMissingQuestions}
          onAnswersSubmit={(answers) => {
            setAiAnswers(answers);
            handleGenerateWithAI(true);
          }}
          isLoading={isGenerating}
          onCancel={() => setAiMissingQuestions([])}
        />
      )}

      {/* AI Suggestions / Warnings */}
      {(aiSuggestions.length > 0 || aiWarnings.length > 0) && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <h3 className="font-semibold text-blue-900">AI Suggestions &amp; Notes</h3>
          {aiSuggestions.length > 0 && (
            <div className="mt-2">
              <div className="text-sm font-medium text-blue-800">Suggestions:</div>
              <ul className="mt-1 list-disc pl-5 text-sm text-blue-700 space-y-0.5">
                {aiSuggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}
          {aiWarnings.length > 0 && (
            <div className="mt-2">
              <div className="text-sm font-medium text-amber-800">Warnings (please review):</div>
              <ul className="mt-1 list-disc pl-5 text-sm text-amber-700 space-y-0.5">
                {aiWarnings.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Resume Analysis from previous optimization (Phase 14) */}
      {editable.aiAnalysis && (
        <div className="mt-4">
          <ResumeAnalysisPanel
            analysis={editable.aiAnalysis}
            roleMatch={editable.aiAnalysis.roleMatch}
            suggestions={editable.aiAnalysis.suggestions}
            warnings={[]}
          />
          <p className="mt-2 text-xs text-zinc-500 italic">
            This analysis was generated during resume optimization. Review suggestions and edit your resume before downloading.
          </p>
        </div>
      )}

      {/* Core metadata */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="mb-4">
          <label className="text-sm font-medium text-zinc-700">Resume Title</label>
          <input
            type="text"
            value={editable.title}
            onChange={(e) => {
              updateMeta("title", e.target.value);
            }}
            className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-lg font-semibold focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400"
            placeholder="Untitled Resume"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="text-sm font-medium text-zinc-700">Target Role</label>
            <input
              type="text"
              value={editable.targetRole || ""}
              onChange={(e) => updateMeta("targetRole", e.target.value)}
              className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400"
              placeholder="Software Engineer"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-zinc-700">Purpose</label>
            <input
              type="text"
              value={editable.purpose || ""}
              onChange={(e) => updateMeta("purpose", e.target.value)}
              className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400"
              placeholder="Job application"
            />
          </div>

          <div>
            <TemplateSelector
              value={editable.templateId}
              onChange={updateTemplate}
            />
          </div>
        </div>
      </div>

      {/* Personal Details */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold tracking-tight">Personal Details</h3>
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          {(
            [
              ["fullName", "Full Name"],
              ["email", "Email"],
              ["phone", "Phone"],
              ["location", "Location"],
              ["linkedin", "LinkedIn URL"],
              ["github", "GitHub URL"],
              ["portfolio", "Portfolio URL"],
              ["website", "Website URL"],
            ] as const
          ).map(([field, label]) => (
            <div key={field}>
              <label className="text-sm font-medium text-zinc-700">{label}</label>
              <input
                type={field.includes("email") ? "email" : field.includes("url") || field === "linkedin" || field === "github" || field === "portfolio" || field === "website" ? "url" : "text"}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                value={(content.personalInfo as any)[field] || ""}
                onChange={(e) => updatePersonal(field, e.target.value)}
                className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <h3 className="mb-2 text-lg font-semibold tracking-tight">Professional Summary</h3>
        <textarea
          value={content.summary || ""}
          onChange={(e) => updateSummary(e.target.value)}
          rows={5}
          className="block w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400"
          placeholder="A concise professional summary..."
        />
        <p className="mt-1 text-xs text-zinc-500">Keep it to 3–5 lines for best results.</p>

        <div className="mt-3">
          <ImproveSectionButton
            onClick={() => handleImproveSection("summary", content.summary || "")}
            isLoading={improveLoadingFor === "summary"}
            label="Improve with AI"
          />
        </div>

        {improvingSection === "summary" && improveResult && (
          <ImproveSectionPanel
            sectionName="summary"
            originalContent={content.summary}
            onApply={(improved) => {
              updateSummary(typeof improved === "string" ? improved : String(improved));
              setImprovingSection(null);
              setImproveResult(null);
            }}
            onCancel={() => {
              setImprovingSection(null);
              setImproveResult(null);
            }}
            isLoading={improveLoadingFor === "summary"}
            result={improveResult}
            onGenerate={() => {
              // Re-trigger with optional instruction
              handleImproveSection("summary", content.summary || "");
            }}
          />
        )}
      </div>

      {/* Education */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">Education</h3>
          <button
            type="button"
            onClick={() =>
              addItem<EducationItem>("education", {
                degree: "",
                institution: "",
              })
            }
            className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
          >
            + Add Education
          </button>
        </div>

        {content.education.length === 0 && (
          <p className="text-sm text-zinc-500">No education entries yet.</p>
        )}

        <div className="space-y-4">
          {content.education.map((item) => (
            <div key={item.id} className="rounded-lg border border-zinc-200 p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  value={item.degree}
                  onChange={(e) => updateItemField("education", item.id, "degree", e.target.value)}
                  placeholder="Degree / Course"
                  className="rounded-lg border border-zinc-200 px-3 py-2 text-sm"
                />
                <input
                  value={item.institution}
                  onChange={(e) => updateItemField("education", item.id, "institution", e.target.value)}
                  placeholder="Institution"
                  className="rounded-lg border border-zinc-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input value={item.location || ""} onChange={(e) => updateItemField("education", item.id, "location", e.target.value)} placeholder="Location" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.startYear || ""} onChange={(e) => updateItemField("education", item.id, "startYear", e.target.value)} placeholder="Start Year" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.endYear || ""} onChange={(e) => updateItemField("education", item.id, "endYear", e.target.value)} placeholder="End Year" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input value={item.cgpa || ""} onChange={(e) => updateItemField("education", item.id, "cgpa", e.target.value)} placeholder="CGPA / Percentage" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={(item.relevantCoursework || []).join(", ")} onChange={(e) => {
                  const arr = e.target.value.split(",").map(s => s.trim()).filter(Boolean);
                  updateItemField("education", item.id, "relevantCoursework", arr.length ? arr : undefined);
                }} placeholder="Relevant Coursework (comma separated)" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              </div>
              <button
                type="button"
                onClick={() => removeItem("education", item.id)}
                className="mt-3 text-xs text-red-600 hover:underline"
              >
                Remove entry
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Work Experience */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">Work Experience</h3>
          <button
            type="button"
            onClick={() =>
              addItem<ExperienceItem>("experience", {
                jobTitle: "",
                company: "",
              })
            }
            className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
          >
            + Add Experience
          </button>
        </div>

        {content.experience.length === 0 && <p className="text-sm text-zinc-500">No work experience entries yet.</p>}

        <div className="space-y-4">
          {content.experience.map((item) => (
            <div key={item.id} className="rounded-lg border border-zinc-200 p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input value={item.jobTitle} onChange={(e) => updateItemField("experience", item.id, "jobTitle", e.target.value)} placeholder="Job Title" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.company} onChange={(e) => updateItemField("experience", item.id, "company", e.target.value)} placeholder="Company" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input value={item.location || ""} onChange={(e) => updateItemField("experience", item.id, "location", e.target.value)} placeholder="Location" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.startDate || ""} onChange={(e) => updateItemField("experience", item.id, "startDate", e.target.value)} placeholder="Start Date" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.endDate || ""} onChange={(e) => updateItemField("experience", item.id, "endDate", e.target.value)} placeholder="End Date" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              </div>
              <div className="mt-2">
                <label className="flex items-center gap-2 text-xs text-zinc-600">
                  <input
                    type="checkbox"
                    checked={!!item.currentlyWorking}
                    onChange={(e) => updateItemField("experience", item.id, "currentlyWorking", e.target.checked)}
                  />
                  Currently working here
                </label>
              </div>
              <div className="mt-3">
                <label className="text-xs font-medium text-zinc-600">Responsibilities (one per line)</label>
                <textarea
                  value={getItemTextArray(item, "responsibilities")}
                  onChange={(e) => updateItemTextArray("experience", item.id, "responsibilities", e.target.value)}
                  className="mt-1 block h-20 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="mt-3">
                <label className="text-xs font-medium text-zinc-600">Achievements (one per line)</label>
                <textarea
                  value={getItemTextArray(item, "achievements")}
                  onChange={(e) => updateItemTextArray("experience", item.id, "achievements", e.target.value)}
                  className="mt-1 block h-16 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm"
                />
              </div>
              <input
                value={(item.tools || []).join(", ")}
                onChange={(e) => {
                  const arr = e.target.value.split(",").map(s => s.trim()).filter(Boolean);
                  updateItemField("experience", item.id, "tools", arr.length ? arr : undefined);
                }}
                placeholder="Tools / Technologies (comma separated)"
                className="mt-3 block w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm"
              />

              <div className="mt-3 flex items-center gap-2">
                <ImproveSectionButton
                  onClick={() => handleImproveSection("experience", item, item.id)}
                  isLoading={improveLoadingFor === `experience-${item.id}`}
                  label="Improve with AI"
                  size="sm"
                />
                <button type="button" onClick={() => removeItem("experience", item.id)} className="text-xs text-red-600 hover:underline">Remove entry</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Internships */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">Internships</h3>
          <button
            type="button"
            onClick={() => addItem<InternshipItem>("internships", { role: "", company: "" })}
            className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
          >
            + Add Internship
          </button>
        </div>

        {content.internships.length === 0 && <p className="text-sm text-zinc-500">No internships yet.</p>}

        <div className="space-y-4">
          {content.internships.map((item) => (
            <div key={item.id} className="rounded-lg border border-zinc-200 p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input value={item.role} onChange={(e) => updateItemField("internships", item.id, "role", e.target.value)} placeholder="Role" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.company} onChange={(e) => updateItemField("internships", item.id, "company", e.target.value)} placeholder="Company" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              </div>
              <input value={item.duration || ""} onChange={(e) => updateItemField("internships", item.id, "duration", e.target.value)} placeholder="Duration" className="mt-3 block w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <textarea value={getItemTextArray(item, "workDone")} onChange={(e) => updateItemTextArray("internships", item.id, "workDone", e.target.value)} placeholder="Work done (one per line)" className="mt-3 block h-16 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <input value={(item.skillsUsed || []).join(", ")} onChange={(e) => { const arr = e.target.value.split(",").map(s=>s.trim()).filter(Boolean); updateItemField("internships", item.id, "skillsUsed", arr.length?arr:undefined); }} placeholder="Skills used (comma separated)" className="mt-3 block w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <input value={item.result || ""} onChange={(e) => updateItemField("internships", item.id, "result", e.target.value)} placeholder="Result / Output" className="mt-3 block w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />

              <div className="mt-3 flex items-center gap-2">
                <ImproveSectionButton
                  onClick={() => handleImproveSection("internships", item, item.id)}
                  isLoading={improveLoadingFor === `internships-${item.id}`}
                  label="Improve with AI"
                  size="sm"
                />
                <button type="button" onClick={() => removeItem("internships", item.id)} className="mt-3 text-xs text-red-600 hover:underline">Remove entry</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">Projects</h3>
          <button
            type="button"
            onClick={() => addItem<ProjectItem>("projects", { name: "" })}
            className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
          >
            + Add Project
          </button>
        </div>

        {content.projects.length === 0 && <p className="text-sm text-zinc-500">No projects yet.</p>}

        <div className="space-y-4">
          {content.projects.map((item) => (
            <div key={item.id} className="rounded-lg border border-zinc-200 p-4">
              <input value={item.name} onChange={(e) => updateItemField("projects", item.id, "name", e.target.value)} placeholder="Project Name" className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <textarea value={item.description || ""} onChange={(e) => updateItemField("projects", item.id, "description", e.target.value)} placeholder="Description" className="mt-3 block h-14 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input value={item.problemSolved || ""} onChange={(e) => updateItemField("projects", item.id, "problemSolved", e.target.value)} placeholder="Problem solved" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.role || ""} onChange={(e) => updateItemField("projects", item.id, "role", e.target.value)} placeholder="Your role" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              </div>
              <input value={(item.technologies || []).join(", ")} onChange={(e) => { const arr = e.target.value.split(",").map(s=>s.trim()).filter(Boolean); updateItemField("projects", item.id, "technologies", arr.length?arr:undefined); }} placeholder="Technologies (comma separated)" className="mt-3 block w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <textarea value={getItemTextArray(item, "features")} onChange={(e) => updateItemTextArray("projects", item.id, "features", e.target.value)} placeholder="Key features (one per line)" className="mt-3 block h-14 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <input value={item.result || ""} onChange={(e) => updateItemField("projects", item.id, "result", e.target.value)} placeholder="Result / Output" className="mt-3 block w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input value={item.githubLink || ""} onChange={(e) => updateItemField("projects", item.id, "githubLink", e.target.value)} placeholder="GitHub link" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.liveLink || ""} onChange={(e) => updateItemField("projects", item.id, "liveLink", e.target.value)} placeholder="Live link" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              </div>

              <div className="mt-3 flex items-center gap-2">
                <ImproveSectionButton
                  onClick={() => handleImproveSection("projects", item, item.id)}
                  isLoading={improveLoadingFor === `projects-${item.id}`}
                  label="Improve with AI"
                  size="sm"
                />
                <button type="button" onClick={() => removeItem("projects", item.id)} className="mt-3 text-xs text-red-600 hover:underline">Remove entry</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">Skills</h3>
          <button type="button" onClick={addSkillGroup} className="text-sm font-medium text-zinc-700 hover:text-zinc-900">+ Add Skill Group</button>
        </div>

        {content.skills.length === 0 && <p className="text-sm text-zinc-500">No skill groups yet.</p>}

        <div className="space-y-4">
          {content.skills.map((group) => (
            <div key={group.id} className="rounded-lg border border-zinc-200 p-4">
              <input
                value={group.category}
                onChange={(e) => updateSkillGroup(group.id, "category", e.target.value)}
                placeholder="Category (e.g. Programming Languages)"
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm"
              />
              <input
                value={(group.skills || []).join(", ")}
                onChange={(e) => updateSkillGroup(group.id, "skillsText", e.target.value)}
                placeholder="Skills (comma separated)"
                className="mt-2 block w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm"
              />
              <button type="button" onClick={() => removeItem("skills", group.id)} className="mt-2 text-xs text-red-600 hover:underline">Remove group</button>
            </div>
          ))}
        </div>

        <div className="mt-3">
          <ImproveSectionButton
            onClick={() => handleImproveSection("skills", content.skills)}
            isLoading={improveLoadingFor === "skills"}
            label="Improve Skills with AI"
          />
        </div>

        {improvingSection === "skills" && improveResult && (
          <ImproveSectionPanel
            sectionName="skills"
            originalContent={content.skills}
            onApply={(improved) => {
              // Re-apply via the same logic
              applyImprovedSection("skills", improved);
              setImprovingSection(null);
              setImproveResult(null);
            }}
            onCancel={() => {
              setImprovingSection(null);
              setImproveResult(null);
            }}
            isLoading={improveLoadingFor === "skills"}
            result={improveResult}
            onGenerate={() => handleImproveSection("skills", content.skills)}
          />
        )}
      </div>

      {/* Certifications */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">Certifications</h3>
          <button type="button" onClick={() => addItem<CertificationItem>("certifications", { name: "" })} className="text-sm font-medium text-zinc-700 hover:text-zinc-900">+ Add Certification</button>
        </div>

        {content.certifications.length === 0 && <p className="text-sm text-zinc-500">No certifications yet.</p>}

        <div className="space-y-4">
          {content.certifications.map((item) => (
            <div key={item.id} className="rounded-lg border border-zinc-200 p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input value={item.name} onChange={(e) => updateItemField("certifications", item.id, "name", e.target.value)} placeholder="Certificate Name" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.platform || ""} onChange={(e) => updateItemField("certifications", item.id, "platform", e.target.value)} placeholder="Platform / Issuer" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input value={item.completionDate || ""} onChange={(e) => updateItemField("certifications", item.id, "completionDate", e.target.value)} placeholder="Completion Date" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
                <input value={item.url || ""} onChange={(e) => updateItemField("certifications", item.id, "url", e.target.value)} placeholder="Certificate URL" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              </div>
              <button type="button" onClick={() => removeItem("certifications", item.id)} className="mt-3 text-xs text-red-600 hover:underline">Remove entry</button>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">Achievements</h3>
          <button type="button" onClick={() => addItem<AchievementItem>("achievements", { title: "" })} className="text-sm font-medium text-zinc-700 hover:text-zinc-900">+ Add Achievement</button>
        </div>

        {content.achievements.length === 0 && <p className="text-sm text-zinc-500">No achievements yet.</p>}

        <div className="space-y-4">
          {content.achievements.map((item) => (
            <div key={item.id} className="rounded-lg border border-zinc-200 p-4">
              <input value={item.title} onChange={(e) => updateItemField("achievements", item.id, "title", e.target.value)} placeholder="Achievement Title" className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <textarea value={item.description || ""} onChange={(e) => updateItemField("achievements", item.id, "description", e.target.value)} placeholder="Description" className="mt-3 block h-14 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
              <input value={item.date || ""} onChange={(e) => updateItemField("achievements", item.id, "date", e.target.value)} placeholder="Date / Year" className="mt-3 block w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />

              <div className="mt-3 flex items-center gap-2">
                <ImproveSectionButton
                  onClick={() => handleImproveSection("achievements", item, item.id)}
                  isLoading={improveLoadingFor === `achievements-${item.id}`}
                  label="Improve with AI"
                  size="sm"
                />
                <button type="button" onClick={() => removeItem("achievements", item.id)} className="mt-3 text-xs text-red-600 hover:underline">Remove entry</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">Languages</h3>
          <button type="button" onClick={() => addItem<LanguageItem>("languages", { language: "", proficiency: "Basic" })} className="text-sm font-medium text-zinc-700 hover:text-zinc-900">+ Add Language</button>
        </div>

        {content.languages.length === 0 && <p className="text-sm text-zinc-500">No languages yet.</p>}

        <div className="space-y-3">
          {content.languages.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 rounded-lg border border-zinc-200 p-3 sm:flex-row sm:items-center">
              <input
                value={item.language}
                onChange={(e) => updateItemField("languages", item.id, "language", e.target.value)}
                placeholder="Language"
                className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm"
              />
              <select
                value={item.proficiency}
                onChange={(e) => updateItemField("languages", item.id, "proficiency", e.target.value)}
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm sm:w-40"
              >
                {proficiencyOptions.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <button type="button" onClick={() => removeItem("languages", item.id)} className="text-xs text-red-600 hover:underline sm:ml-2">Remove</button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom actions */}
      <div className="flex justify-end gap-3 pt-2">
        <Link href="/drafts" className={buttonVariants({ variant: "outline" })}>
          Back to Drafts
        </Link>
        <Link href={`/preview/${draftId}`} className={buttonVariants({ variant: "outline" })}>
          Preview Resume
        </Link>
        <Button onClick={handleSave} disabled={isSaving || !isDirty}>
          {isSaving ? "Saving..." : "Save changes"}
        </Button>
      </div>
    </div>
  );
}
