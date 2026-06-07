"use client";

import { ResumeContent } from "@/types/resume";

interface ResumeTemplateProps {
  content: ResumeContent;
  title: string;
  targetRole?: string;
}

const ProfessionalSection = ({ title, children }: { title: string; children?: React.ReactNode }) => {
  if (!children) return null;
  return (
    <div className="mt-4 border-t border-zinc-300 pt-3 first:mt-0 first:border-t-0 first:pt-0">
      <div className="mb-1.5 text-[8.5pt] font-semibold uppercase tracking-[2px] text-zinc-600">{title}</div>
      <div>{children}</div>
    </div>
  );
};

export function ResumeTemplateProfessional({ content, title, targetRole }: ResumeTemplateProps) {
  const { personalInfo, summary, education, experience, internships, projects, skills, certifications, achievements, languages } = content;

  const contactParts = [personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean);
  const links = [
    personalInfo.linkedin && { label: "LinkedIn", href: personalInfo.linkedin },
    personalInfo.github && { label: "GitHub", href: personalInfo.github },
    personalInfo.portfolio && { label: "Portfolio", href: personalInfo.portfolio },
    personalInfo.website && { label: "Website", href: personalInfo.website },
  ].filter(Boolean) as { label: string; href: string }[];

  const renderBullets = (items?: string[]) =>
    items && items.length > 0 ? (
      <ul className="ml-4 mt-0.5 list-disc space-y-px text-[9.5pt] text-zinc-800">
        {items.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    ) : null;

  return (
    <div className="text-[9.5pt] leading-[1.35] text-zinc-900">
      {/* Professional header */}
      <div className="border-b-2 border-zinc-900 pb-2">
        <div className="text-[16pt] font-semibold tracking-[-0.3px]">{personalInfo.fullName || title}</div>
        {targetRole && <div className="text-[10.5pt] font-medium text-zinc-700">{targetRole}</div>}
        <div className="mt-1 text-[8.5pt] text-zinc-600">{contactParts.join("  •  ")}</div>
        {links.length > 0 && (
          <div className="text-[8.5pt] text-blue-800">
            {links.map((l, i) => <span key={i}>{i > 0 && "  •  "}<a href={l.href} target="_blank" className="hover:underline">{l.label}</a></span>)}
          </div>
        )}
      </div>

      {summary && <ProfessionalSection title="PROFESSIONAL SUMMARY"><p className="text-zinc-800">{summary}</p></ProfessionalSection>}

      {experience.length > 0 && (
        <ProfessionalSection title="PROFESSIONAL EXPERIENCE">
          {experience.map((exp, i) => (
            <div key={i} className="mb-3 last:mb-0">
              <div className="flex justify-between font-semibold">
                <span>{exp.jobTitle} — {exp.company}</span>
                <span className="font-normal text-zinc-600">{[exp.startDate, exp.endDate || (exp.currentlyWorking ? "Present" : "")].filter(Boolean).join(" – ")}</span>
              </div>
              {exp.location && <div className="text-zinc-600">{exp.location}</div>}
              {renderBullets(exp.responsibilities)}
              {renderBullets(exp.achievements)}
              {exp.tools?.length && <div className="mt-0.5 text-xs text-zinc-600">Technologies: {exp.tools.join(", ")}</div>}
            </div>
          ))}
        </ProfessionalSection>
      )}

      {projects.length > 0 && (
        <ProfessionalSection title="KEY PROJECTS">
          {projects.map((p, i) => (
            <div key={i} className="mb-2.5 last:mb-0">
              <div className="font-semibold">{p.name}</div>
              {p.description && <div>{p.description}</div>}
              {renderBullets(p.features)}
              {p.technologies?.length && <div className="text-xs text-zinc-600">Stack: {p.technologies.join(", ")}</div>}
            </div>
          ))}
        </ProfessionalSection>
      )}

      {education.length > 0 && (
        <ProfessionalSection title="EDUCATION">
          {education.map((e, i) => (
            <div key={i} className="mb-1.5 last:mb-0">
              <span className="font-medium">{e.degree}</span> — {e.institution}
              {e.location && `, ${e.location}`} {e.startYear && e.endYear && `(${e.startYear}–${e.endYear})`}
              {e.cgpa && ` • CGPA ${e.cgpa}`}
            </div>
          ))}
        </ProfessionalSection>
      )}

      {internships.length > 0 && (
        <ProfessionalSection title="INTERNSHIPS">
          {internships.map((int, i) => (
            <div key={i} className="mb-1.5 last:mb-0 text-zinc-800">
              {int.role} at {int.company} {int.duration && `(${int.duration})`}
              {renderBullets(int.workDone)}
            </div>
          ))}
        </ProfessionalSection>
      )}

      {skills.length > 0 && (
        <ProfessionalSection title="SKILLS">
          <div className="flex flex-wrap gap-x-4 gap-y-0.5">
            {skills.map((g, i) => (
              <div key={i}><span className="font-medium">{g.category}:</span> {g.skills.join(", ")}</div>
            ))}
          </div>
        </ProfessionalSection>
      )}

      {certifications.length > 0 && (
        <ProfessionalSection title="CERTIFICATIONS">
          {certifications.map((c, i) => <div key={i}>{c.name} — {c.platform || ""} {c.completionDate}</div>)}
        </ProfessionalSection>
      )}

      {achievements.length > 0 && (
        <ProfessionalSection title="ACHIEVEMENTS">
          {achievements.map((a, i) => <div key={i}>{a.title} {a.description && `— ${a.description}`} {a.date && `(${a.date})`}</div>)}
        </ProfessionalSection>
      )}

      {languages.length > 0 && (
        <ProfessionalSection title="LANGUAGES">
          <div>{languages.map(l => `${l.language} (${l.proficiency})`).join(" • ")}</div>
        </ProfessionalSection>
      )}
    </div>
  );
}
