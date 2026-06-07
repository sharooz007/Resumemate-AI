"use client";

import { ResumeContent } from "@/types/resume";

interface ResumeTemplateProps {
  content: ResumeContent;
  title: string;
  targetRole?: string;
}

export function ResumeTemplateATSSimple({ content, title, targetRole }: ResumeTemplateProps) {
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
      <ul className="ml-4 mt-1 list-disc space-y-0.5 text-[10pt]">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  };

  const renderSection = (title: string, children: React.ReactNode) => {
    if (!children) return null;
    return (
      <div className="mt-4">
        <div className="border-b border-zinc-300 pb-0.5 text-[9pt] font-semibold uppercase tracking-[1.5px] text-zinc-700">
          {title}
        </div>
        <div className="mt-1.5 text-[10pt] leading-snug text-zinc-800">{children}</div>
      </div>
    );
  };

  return (
    <div className="text-[10pt] leading-tight text-zinc-900">
      {/* Header */}
      <div className="text-center">
        <div className="text-[18pt] font-semibold tracking-tight">{personalInfo.fullName || title}</div>
        {targetRole && <div className="mt-0.5 text-[11pt] text-zinc-700">{targetRole}</div>}
        <div className="mt-1 text-[9pt] text-zinc-600">
          {contactParts.join(" • ")}
        </div>
        {links.length > 0 && (
          <div className="mt-0.5 text-[9pt] text-zinc-600">
            {links.map((l, i) => (
              <span key={i}>
                {i > 0 && " • "}
                <a href={l.href} className="underline" target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {summary && renderSection("PROFESSIONAL SUMMARY", <p>{summary}</p>)}

      {/* Education */}
      {education.length > 0 &&
        renderSection(
          "EDUCATION",
          education.map((edu, i) => (
            <div key={i} className="mb-2 last:mb-0">
              <div className="flex justify-between font-medium">
                <span>{edu.degree}</span>
                <span className="text-zinc-600">{[edu.startYear, edu.endYear].filter(Boolean).join(" – ")}</span>
              </div>
              <div>{edu.institution}{edu.location ? `, ${edu.location}` : ""}</div>
              {edu.cgpa && <div className="text-zinc-600">CGPA: {edu.cgpa}</div>}
              {edu.relevantCoursework && edu.relevantCoursework.length > 0 && (
                <div className="text-zinc-600">Coursework: {edu.relevantCoursework.join(", ")}</div>
              )}
            </div>
          ))
        )}

      {/* Experience */}
      {experience.length > 0 &&
        renderSection(
          "EXPERIENCE",
          experience.map((exp, i) => (
            <div key={i} className="mb-2.5 last:mb-0">
              <div className="flex justify-between font-medium">
                <span>{exp.jobTitle} — {exp.company}</span>
                <span className="text-zinc-600">
                  {[exp.startDate, exp.endDate || (exp.currentlyWorking ? "Present" : "")].filter(Boolean).join(" – ")}
                </span>
              </div>
              {exp.location && <div className="text-zinc-600">{exp.location}</div>}
              {renderBullets(exp.responsibilities)}
              {renderBullets(exp.achievements)}
              {exp.tools && exp.tools.length > 0 && (
                <div className="mt-0.5 text-zinc-600">Tools: {exp.tools.join(", ")}</div>
              )}
            </div>
          ))
        )}

      {/* Internships */}
      {internships.length > 0 &&
        renderSection(
          "INTERNSHIPS",
          internships.map((intern, i) => (
            <div key={i} className="mb-2 last:mb-0">
              <div className="font-medium">{intern.role} — {intern.company}</div>
              {intern.duration && <div className="text-zinc-600">{intern.duration}</div>}
              {renderBullets(intern.workDone)}
              {intern.skillsUsed && intern.skillsUsed.length > 0 && (
                <div className="text-zinc-600">Skills: {intern.skillsUsed.join(", ")}</div>
              )}
              {intern.result && <div className="text-zinc-600">{intern.result}</div>}
            </div>
          ))
        )}

      {/* Projects */}
      {projects.length > 0 &&
        renderSection(
          "PROJECTS",
          projects.map((proj, i) => (
            <div key={i} className="mb-2 last:mb-0">
              <div className="font-medium">{proj.name}</div>
              {proj.description && <div>{proj.description}</div>}
              {proj.problemSolved && <div className="text-zinc-600">Problem: {proj.problemSolved}</div>}
              {renderBullets(proj.features)}
              {proj.technologies && proj.technologies.length > 0 && (
                <div className="text-zinc-600">Tech: {proj.technologies.join(", ")}</div>
              )}
              {(proj.githubLink || proj.liveLink) && (
                <div className="text-zinc-600">
                  {proj.githubLink && <a href={proj.githubLink} className="underline" target="_blank">GitHub</a>}
                  {proj.githubLink && proj.liveLink && " • "}
                  {proj.liveLink && <a href={proj.liveLink} className="underline" target="_blank">Live</a>}
                </div>
              )}
            </div>
          ))
        )}

      {/* Skills */}
      {skills.length > 0 &&
        renderSection(
          "SKILLS",
          skills.map((group, i) => (
            <div key={i} className="mb-0.5">
              <span className="font-medium">{group.category}: </span>
              {group.skills.join(", ")}
            </div>
          ))
        )}

      {/* Certifications */}
      {certifications.length > 0 &&
        renderSection(
          "CERTIFICATIONS",
          certifications.map((cert, i) => (
            <div key={i} className="mb-0.5">
              {cert.name}
              {cert.platform && ` — ${cert.platform}`}
              {cert.completionDate && ` (${cert.completionDate})`}
              {cert.url && (
                <a href={cert.url} className="ml-1 underline" target="_blank">
                  View
                </a>
              )}
            </div>
          ))
        )}

      {/* Achievements */}
      {achievements.length > 0 &&
        renderSection(
          "ACHIEVEMENTS",
          achievements.map((ach, _idx) => (
            <div key={ach.id || _idx} className="mb-0.5">
              <span className="font-medium">{ach.title}</span>
              {ach.description && `: ${ach.description}`}
              {ach.date && ` (${ach.date})`}
            </div>
          ))
        )}

      {/* Languages */}
      {languages.length > 0 &&
        renderSection(
          "LANGUAGES",
          <div>{languages.map((l) => `${l.language} (${l.proficiency})`).join(" • ")}</div>
        )}
    </div>
  );
}
