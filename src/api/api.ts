import api from "./axios";

import type { Project, ProjectsResponse } from "@/types/project";
import type { CandidateApplication, JobPost, JobPostsResponse } from "@/types/job";

export const getProjects = async (): Promise<ProjectsResponse> => {
  const response = await api.get<ProjectsResponse>("/projects");
  return response.data;
};

export const getProject = async (slug: string): Promise<Project> => {
  const response = await api.get<{ data: Project }>(
    `/projects/${slug}`
  );

  return response.data.data;
};

export const getJobPosts = async (): Promise<JobPost[]> => {
  const response = await api.get<JobPostsResponse | JobPost[]>("/job-posts");
  const payload = response.data;

  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.data)) return payload.data;
  return [];
};

export const applyForJob = async (
  application: CandidateApplication,
): Promise<unknown> => {
  const formData = new FormData();

  formData.append("job_post_id", String(application.jobPostId));
  formData.append("name", application.name);
  formData.append("email", application.email);
  formData.append("phone", application.phone);

  if (application.experience) {
    formData.append("experience", application.experience);
  }
  if (application.coverLetter) {
    formData.append("cover_letter", application.coverLetter);
  }
  if (application.resume) {
    formData.append("resume", application.resume);
  }

  const response = await api.post("/candidates", formData);
  return response.data;
};