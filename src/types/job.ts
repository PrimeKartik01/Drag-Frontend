export interface JobPost {
  id: number;
  title?: string | null;
  position?: string | null;
  job_title?: string | null;
  location?: string | null;
  city?: string | null;
  employment_type?: string | null;
  type?: string | null;
  work_mode?: string | null;
  experience?: string | null;
  experience_required?: string | null;
  description?: string | null;
  short_description?: string | null;
  responsibilities?: string | null;
  requirements?: string | null;
  salary?: string | null;
  salary_range?: string | null;
  status?: string | boolean | null;
  is_active?: boolean | null;
  application_deadline?: string | null;
  deadline?: string | null;
  created_at?: string | null;
}

export interface JobPostsResponse {
  data?: JobPost[];
  success?: boolean;
  message?: string;
}

export interface CandidateApplication {
  jobPostId: number;
  name: string;
  email: string;
  phone: string;
  experience: number;
  location: string;
  notes: string;
  photo: File;
  resume: File;
}
