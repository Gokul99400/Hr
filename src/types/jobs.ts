export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
export type ExperienceLevel = 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Lead';

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  employmentType: EmploymentType;
  experienceLevel: ExperienceLevel;
  salaryRange: string;
  postedAt: string;
  shortDescription: string;
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  qualifications: string[];
  experienceRequirement: string;
  featured?: boolean;
}
