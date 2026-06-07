"use client";

import { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PersonalInfoForm } from "./PersonalInfoForm";
import { CareerTargetForm } from "./CareerTargetForm";
import { EducationForm } from "./EducationForm";
import { ExperienceForm } from "./ExperienceForm";
import { InternshipForm } from "./InternshipForm";
import { ProjectForm } from "./ProjectForm";
import { SkillsForm } from "./SkillsForm";
import { CertificationForm } from "./CertificationForm";
import { AchievementForm } from "./AchievementForm";
import { LanguagesForm } from "./LanguagesForm";

import { createDraftFromContent } from "@/lib/storage/resumeDraftStorage";
import { generateId } from "@/lib/storage/localStorage";
import type { ResumeContent } from "@/types/resume";

// Form values type (slightly different from final ResumeContent for easier UX)
export type StartFreshFormValues = {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
    website?: string;
  };
  careerTarget: {
    targetRole: string;
    experienceLevel: "Fresher" | "Internship seeker" | "0–1 years" | "1–3 years" | "3+ years";
    resumePurpose: "Job application" | "Internship" | "Campus placement" | "Career switch" | "Freelance profile" | "Abroad/Gulf job";
    industry?: string;
  };
  education: Array<{
    degree: string;
    institution: string;
    location?: string;
    startYear?: string;
    endYear?: string;
    score?: string;
    relevantCoursework?: string;
  }>;
  experience: Array<{
    jobTitle: string;
    company: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    currentlyWorking?: boolean;
    responsibilities?: string;
    achievements?: string;
    tools?: string;
  }>;
  internships: Array<{
    role: string;
    company: string;
    duration?: string;
    workDone?: string;
    skillsUsed?: string;
    result?: string;
  }>;
  projects: Array<{
    name: string;
    description?: string;
    problemSolved?: string;
    userRole?: string;
    technologies?: string;
    features?: string;
    result?: string;
    githubLink?: string;
    liveLink?: string;
  }>;
  skills: {
    technicalSkills: string;
    tools: string;
    softSkills: string;
    languages: string;
    industrySkills: string;
  };
  certifications: Array<{
    name: string;
    issuer?: string;
    completionDate?: string;
    url?: string;
  }>;
  achievements: Array<{
    title: string;
    description?: string;
    date?: string;
  }>;
  languages: Array<{
    language: string;
    proficiency: string;
  }>;
};

const experienceLevels = [
  "Fresher",
  "Internship seeker",
  "0–1 years",
  "1–3 years",
  "3+ years",
] as const;

const resumePurposes = [
  "Job application",
  "Internship",
  "Campus placement",
  "Career switch",
  "Freelance profile",
  "Abroad/Gulf job",
] as const;



// Zod Schema
const formSchema = z
  .object({
    personalInfo: z.object({
      fullName: z.string().min(1, "Full name is required"),
      email: z.string().min(1, "Email is required").email("Please enter a valid email"),
      phone: z.string().min(1, "Phone number is required"),
      location: z.string().min(1, "Location is required"),
      linkedin: z.string().url().optional().or(z.literal("")),
      github: z.string().url().optional().or(z.literal("")),
      portfolio: z.string().url().optional().or(z.literal("")),
      website: z.string().url().optional().or(z.literal("")),
    }),
    careerTarget: z.object({
      targetRole: z.string().min(1, "Target role is required"),
      experienceLevel: z.enum(experienceLevels),
      resumePurpose: z.enum(resumePurposes),
      industry: z.string().optional(),
    }),
    education: z.array(
      z.object({
        degree: z.string(),
        institution: z.string(),
        location: z.string().optional(),
        startYear: z.string().optional(),
        endYear: z.string().optional(),
        score: z.string().optional(),
        relevantCoursework: z.string().optional(),
      })
    ),
    experience: z.array(
      z.object({
        jobTitle: z.string(),
        company: z.string(),
        location: z.string().optional(),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        currentlyWorking: z.boolean().optional(),
        responsibilities: z.string().optional(),
        achievements: z.string().optional(),
        tools: z.string().optional(),
      })
    ),
    internships: z.array(
      z.object({
        role: z.string(),
        company: z.string(),
        duration: z.string().optional(),
        workDone: z.string().optional(),
        skillsUsed: z.string().optional(),
        result: z.string().optional(),
      })
    ),
    projects: z.array(
      z.object({
        name: z.string(),
        description: z.string().optional(),
        problemSolved: z.string().optional(),
        userRole: z.string().optional(),
        technologies: z.string().optional(),
        features: z.string().optional(),
        result: z.string().optional(),
        githubLink: z.string().optional(),
        liveLink: z.string().optional(),
      })
    ),
    skills: z.object({
      technicalSkills: z.string(),
      tools: z.string(),
      softSkills: z.string(),
      languages: z.string(),
      industrySkills: z.string(),
    }),
    certifications: z.array(
      z.object({
        name: z.string(),
        issuer: z.string().optional(),
        completionDate: z.string().optional(),
        url: z.string().optional(),
      })
    ),
    achievements: z.array(
      z.object({
        title: z.string(),
        description: z.string().optional(),
        date: z.string().optional(),
      })
    ),
    languages: z.array(
      z.object({
        language: z.string(),
        proficiency: z.string(),
      })
    ),
  })
  .refine(
    (data) => {
      const hasEducation = data.education.some(
        (e) => e.degree?.trim() || e.institution?.trim()
      );
      const hasExperience = data.experience.some(
        (e) => e.jobTitle?.trim() || e.company?.trim()
      );
      const hasProject = data.projects.some((p) => p.name?.trim());
      return hasEducation || hasExperience || hasProject;
    },
    {
      message: "Please add at least one education entry, work experience, or project.",
      path: ["education"], // show near education
    }
  );

const PROGRESS_KEY = "resumemate_start_fresh_progress";

export function StartFreshForm() {
  const router = useRouter();

  const form = useForm<StartFreshFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      personalInfo: {
        fullName: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        github: "",
        portfolio: "",
        website: "",
      },
      careerTarget: {
        targetRole: "",
        experienceLevel: "Fresher",
        resumePurpose: "Job application",
        industry: "",
      },
      education: [],
      experience: [],
      internships: [],
      projects: [],
      skills: {
        technicalSkills: "",
        tools: "",
        softSkills: "",
        languages: "",
        industrySkills: "",
      },
      certifications: [],
      achievements: [],
      languages: [],
    },
    mode: "onBlur",
  });

  const { handleSubmit, reset, formState: { isSubmitting } } = form;

  // Autosave progress (lightweight, proper debounce)
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | null = null;

    const subscription = form.watch((value) => {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => {
        try {
          localStorage.setItem(PROGRESS_KEY, JSON.stringify(value));
        } catch {}
      }, 600);
    });

    return () => {
      if (timeout) clearTimeout(timeout);
      subscription.unsubscribe();
    };
  }, [form]);

  // Load saved progress on mount (client only)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        reset(parsed, { keepDefaultValues: true });
      }
    } catch {}
  }, [reset]);

  const onSubmit = (values: StartFreshFormValues) => {
    try {
      // Convert form values to ResumeContent
      const content: ResumeContent = {
        personalInfo: {
          fullName: values.personalInfo.fullName.trim(),
          email: values.personalInfo.email.trim(),
          phone: values.personalInfo.phone.trim(),
          location: values.personalInfo.location.trim(),
          linkedin: values.personalInfo.linkedin?.trim() || undefined,
          github: values.personalInfo.github?.trim() || undefined,
          portfolio: values.personalInfo.portfolio?.trim() || undefined,
          website: values.personalInfo.website?.trim() || undefined,
        },
        careerTarget: {
          targetRole: values.careerTarget.targetRole.trim(),
          experienceLevel: values.careerTarget.experienceLevel as StartFreshFormValues["careerTarget"]["experienceLevel"],
          resumePurpose: values.careerTarget.resumePurpose,
          industry: values.careerTarget.industry?.trim() || undefined,
        },
        summary: undefined,
        education: values.education
          .filter((e) => e.degree || e.institution)
          .map((e) => ({
            id: generateId(),
            degree: e.degree.trim(),
            institution: e.institution.trim(),
            location: e.location?.trim() || undefined,
            startYear: e.startYear?.trim() || undefined,
            endYear: e.endYear?.trim() || undefined,
            cgpa: e.score?.trim() || undefined,
            relevantCoursework: e.relevantCoursework
              ? e.relevantCoursework.split(",").map((s) => s.trim()).filter(Boolean)
              : undefined,
          })),
        experience: values.experience
          .filter((e) => e.jobTitle || e.company)
          .map((e) => ({
            id: generateId(),
            jobTitle: e.jobTitle.trim(),
            company: e.company.trim(),
            location: e.location?.trim() || undefined,
            startDate: e.startDate?.trim() || undefined,
            endDate: e.endDate?.trim() || undefined,
            currentlyWorking: e.currentlyWorking,
            responsibilities: e.responsibilities
              ? e.responsibilities.split("\n").map((s) => s.trim()).filter(Boolean)
              : undefined,
            achievements: e.achievements
              ? e.achievements.split("\n").map((s) => s.trim()).filter(Boolean)
              : undefined,
            tools: e.tools
              ? e.tools.split(",").map((s) => s.trim()).filter(Boolean)
              : undefined,
          })),
        internships: values.internships
          .filter((e) => e.role || e.company)
          .map((e) => ({
            id: generateId(),
            role: e.role.trim(),
            company: e.company.trim(),
            duration: e.duration?.trim() || undefined,
            workDone: e.workDone
              ? e.workDone.split("\n").map((s) => s.trim()).filter(Boolean)
              : undefined,
            skillsUsed: e.skillsUsed
              ? e.skillsUsed.split(",").map((s) => s.trim()).filter(Boolean)
              : undefined,
            result: e.result?.trim() || undefined,
          })),
        projects: values.projects
          .filter((p) => p.name)
          .map((p) => ({
            id: generateId(),
            name: p.name.trim(),
            description: p.description?.trim() || undefined,
            problemSolved: p.problemSolved?.trim() || undefined,
            role: p.userRole?.trim() || undefined,
            technologies: p.technologies
              ? p.technologies.split(",").map((s) => s.trim()).filter(Boolean)
              : undefined,
            features: p.features
              ? p.features.split("\n").map((s) => s.trim()).filter(Boolean)
              : undefined,
            result: p.result?.trim() || undefined,
            githubLink: p.githubLink?.trim() || undefined,
            liveLink: p.liveLink?.trim() || undefined,
          })),
        skills: buildSkillGroups(values.skills),
        certifications: values.certifications
          .filter((c) => c.name)
          .map((c) => ({
            id: generateId(),
            name: c.name.trim(),
            platform: c.issuer?.trim() || undefined,
            completionDate: c.completionDate?.trim() || undefined,
            url: c.url?.trim() || undefined,
          })),
        achievements: values.achievements
          .filter((a) => a.title)
          .map((a) => ({
            id: generateId(),
            title: a.title.trim(),
            description: a.description?.trim() || undefined,
            date: a.date?.trim() || undefined,
          })),
        languages: values.languages
          .filter((l) => l.language)
          .map((l) => ({
            id: generateId(),
            language: l.language.trim(),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            proficiency: (l.proficiency || "Basic") as any, // cast acceptable for form -> content mapping
          })),
      };

      // Build nice title
      const name = values.personalInfo.fullName.trim();
      const role = values.careerTarget.targetRole.trim();
      const title = role
        ? `${name ? name + " — " : ""}${role} Resume`
        : name
        ? `${name} Resume`
        : "Untitled Resume";

      const draft = createDraftFromContent(content, {
        title,
        targetRole: role || undefined,
        purpose: values.careerTarget.resumePurpose,
        templateId: "ats-simple",
        source: "start-fresh",
      });

      if (draft) {
        // Clear autosaved progress
        try {
          localStorage.removeItem(PROGRESS_KEY);
        } catch {}

        router.push(`/editor/${draft.id}`);
      } else {
        alert("Failed to save draft. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while creating your draft.");
    }
  };

  function buildSkillGroups(skills: StartFreshFormValues["skills"]) {
    const groups: ResumeContent["skills"] = [];

    if (skills.technicalSkills?.trim()) {
      groups.push({
        id: generateId(),
        category: "Technical Skills",
        skills: skills.technicalSkills.split(",").map((s) => s.trim()).filter(Boolean),
      });
    }
    if (skills.tools?.trim()) {
      groups.push({
        id: generateId(),
        category: "Tools & Software",
        skills: skills.tools.split(",").map((s) => s.trim()).filter(Boolean),
      });
    }
    if (skills.softSkills?.trim()) {
      groups.push({
        id: generateId(),
        category: "Soft Skills",
        skills: skills.softSkills.split(",").map((s) => s.trim()).filter(Boolean),
      });
    }
    if (skills.languages?.trim()) {
      groups.push({
        id: generateId(),
        category: "Languages",
        skills: skills.languages.split(",").map((s) => s.trim()).filter(Boolean),
      });
    }
    if (skills.industrySkills?.trim()) {
      groups.push({
        id: generateId(),
        category: "Industry Skills",
        skills: skills.industrySkills.split(",").map((s) => s.trim()).filter(Boolean),
      });
    }

    return groups;
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Personal Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">1. Personal Details</CardTitle>
          </CardHeader>
          <CardContent>
            <PersonalInfoForm />
          </CardContent>
        </Card>

        {/* Career Target */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">2. Career Target</CardTitle>
          </CardHeader>
          <CardContent>
            <CareerTargetForm />
          </CardContent>
        </Card>

        {/* Education */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl">3. Education</CardTitle>
          </CardHeader>
          <CardContent>
            <EducationForm />
          </CardContent>
        </Card>

        {/* Work Experience */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">4. Work Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <ExperienceForm />
          </CardContent>
        </Card>

        {/* Internships */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">5. Internships</CardTitle>
          </CardHeader>
          <CardContent>
            <InternshipForm />
          </CardContent>
        </Card>

        {/* Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">6. Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <ProjectForm />
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">7. Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillsForm />
          </CardContent>
        </Card>

        {/* Certifications */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">8. Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <CertificationForm />
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">9. Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <AchievementForm />
          </CardContent>
        </Card>

        {/* Languages */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">10. Languages</CardTitle>
          </CardHeader>
          <CardContent>
            <LanguagesForm />
          </CardContent>
        </Card>

        {/* Notice */}
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          This form collects your information and creates a local draft. No AI is used in this step. 
          You will be able to edit, improve, and add AI assistance (once configured) in the editor.
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (confirm("Clear all entered data and start over?")) {
                  try { localStorage.removeItem(PROGRESS_KEY); } catch {}
                  form.reset();
                }
              }}
            >
              Clear Form
            </Button>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Cancel
            </Link>
          </div>

          <Button type="submit" disabled={isSubmitting} className="min-w-[180px]">
            {isSubmitting ? "Creating Draft..." : "Create Resume Draft"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
