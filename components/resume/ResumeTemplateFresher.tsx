"use client";

import { ResumeContent } from "@/types/resume";

interface ResumeTemplateProps {
  content: ResumeContent;
  title: string;
  targetRole?: string;
}

const FresherSection = ({ title, children }: { title: string; children: React.ReactNode }) => {
  if (!children) return null;
  return (
    <div className="mt-5 first:mt-3">
      <div className="mb-1 border-b border-zinc-800 pb-0.5 text-[9.5pt] font-semibold tracking-wider text-zinc-900">
        {title}
      </div>
      <div className="mt-1.5 text-[10pt] leading-snug text-zinc-800">{children}</div>
    </div>
  );
};

export function ResumeTemplateFresher({ content, title, targetRole }: ResumeTemplateProps) {
  const { personalInfo, summary, education, experience, internships, projects, skills, certifications, achievements, languages } = content;

  const contactParts = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
  ].filter(Boolean);

  const links = [
    personalInfo.linkedin && { label: "LinkedIn", href: personalInfo.linkedin },
    personalInfo.github && { label: "GitHub", href: personalInfo.github },
    personalInfo.portfolio && { label: "Portfolio", href: personalInfo.portfolio },
    personalInfo.website && { label: "Website", href: personalInfo.website },
  ].filter(Boolean) as { label: string; href: string }[];

  const renderBullets = (items?: string[]) => {
    if (!items || items.length === 0) return null;
    return (
      <ul className="ml-4 mt-0.5 list-disc space-y-px text-[10pt]">
        {items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    );
  };

  return (
    <div className="text-[10pt] leading-tight text-zinc-900">
      {/* Header - Fresher style, prominent education later */}
      <div>
        <div className="text-[17pt] font-bold tracking-tight">{personalInfo.fullName || title}</div>
        {targetRole && <div className="text-[11pt] font-medium text-zinc-700">{targetRole}</div>}
        <div className="mt-1 text-[9pt] text-zinc-600">{contactParts.join(" • ")}</div>
        {links.length > 0 && (
          <div className="text-[9pt] text-blue-700">
            {links.map((l, i) => (
              <span key={i}>{i > 0 && " • "}<a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{l.label}</a></span>
            ))}
          </div>
        )}
      </div>

      {summary && (
        <FresherSection title="ABOUT ME">
          <p>{summary}</p>
        </FresherSection>
      )}

      {/* Education emphasized for freshers */}
      {education.length > 0 && (
        <FresherSection title="EDUCATION">
          {education.map((edu, i) => (
            <div key={i} className="mb-2.5 last:mb-0">
              <div className="font-semibold">{edu.degree} • {edu.institution}</div>
              <div className="text-zinc-600">{[edu.startYear, edu.endYear].filter(Boolean).join(" – ")} {edu.location && `• ${edu.location}`}</div>
              {edu.cgpa && <div>CGPA: {edu.cgpa}</div>}
              {edu.relevantCoursework && edu.relevantCoursework.length > 0 && <div>Relevant: {edu.relevantCoursework.join(", ")}</div>}
            </div>
          ))}
        </FresherSection>
      )}

      {experience.length > 0 && (
        <FresherSection title="EXPERIENCE">
          {experience.map((exp, i) => (
            <div key={i} className="mb-2.5 last:mb-0">
              <div className="flex justify-between font-semibold">
                <span>{exp.jobTitle} @ {exp.company}</span>
                <span className="font-normal text-zinc-600">{[exp.startDate, exp.endDate || (exp.currentlyWorking ? "Present" : "")].filter(Boolean).join(" – ")}</span>
              </div>
              {exp.location && <div className="text-sm text-zinc-600">{exp.location}</div>}
              {renderBullets(exp.responsibilities)}
              {renderBullets(exp.achievements)}
            </div>
          ))}
        </FresherSection>
      )}

      {/* Projects prominent for freshers */}
      {projects.length > 0 && (
        <FresherSection title="PROJECTS">
          {projects.map((proj, i) => (
            <div key={i} className="mb-2.5 last:mb-0">
              <div className="font-semibold">{proj.name}</div>
              {proj.description && <p className="text-zinc-700">{proj.description}</p>}
              {proj.problemSolved && <div>Problem: {proj.problemSolved}</div>}
              {renderBullets(proj.features)}
              {proj.technologies && proj.technologies.length > 0 && <div>Tech stack: {proj.technologies.join(", ")}</div>}
              <div className="text-xs text-blue-700">
                {proj.githubLink && <a href={proj.githubLink} target="_blank">GitHub</a>}
                {proj.githubLink && proj.liveLink && " • "}
                {proj.liveLink && <a href={proj.liveLink} target="_blank">Live Demo</a>}
              </div>
            </div>
          ))}
        </FresherSection>
      )}

      {internships.length > 0 && (
        <FresherSection title="INTERNSHIPS">
          {internships.map((intern, i) => (
            <div key={i} className="mb-2 last:mb-0">
              <div className="font-medium">{intern.role} — {intern.company} {intern.duration && `(${intern.duration})`}</div>
              {renderBullets(intern.workDone)}
              {intern.result && <div className="text-zinc-600">{intern.result}</div>}
            </div>
          ))}
        </FresherSection>
      )}

      {skills.length > 0 && (
        <FresherSection title="SKILLS">
          {skills.map((g, i) => (
            <div key={i} className="mb-0.5"><span className="font-medium">{g.category}:</span> {g.skills.join(", ")}</div>
          ))}
        </FresherSection>
      )}

      {certifications.length > 0 && (
        <FresherSection title="CERTIFICATIONS">
          {certifications.map((c, i) => (
            <div key={i}>{c.name}{c.platform && ` • ${c.platform}`}{c.completionDate && ` • ${c.completionDate}`}</div>
          ))}
        </FresherSection>
      )}

      {achievements.length > 0 && (
        <FresherSection title="ACHIEVEMENTS">
          {achievements.map((a, i) => (
            <div key={i}>{a.title}{a.description && `: ${a.description}`}{a.date && ` (${a.date})`}</div>
          ))}
        </FresherSection>
      )}

      {languages.length > 0 && (
        <FresherSection title="LANGUAGES">
          <div>{languages.map(l => `${l.language} (${l.proficiency})`).join(" • ")}</div>
        </FresherSection>
      )}
    </div>
  );
}
