export interface CaseStudy {
  overview: string
  architecture: string
  challenges: string[]
  metrics: { label: string; value: string }[]
  codeSnippet?: string
  codeLanguage: string
}

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  image: string
  badge: { type: "version" | "status" | "type"; value: string }
  caseStudy: CaseStudy
  githubUrl?: string
  liveUrl?: string
}

export interface SkillCategory {
  id: string
  title: string
  iconName: string
  skills: string[]
}

export interface Credential {
  id: string
  title: string
  organization: string
  period: string
  details: string
  iconName: "school" | "award" | "shield"
  skillsGained: string[]
}
