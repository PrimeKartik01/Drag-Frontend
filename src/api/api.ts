import api from "./axios";

import type { Project, ProjectsResponse } from "@/types/project";
import type { CandidateApplication, JobPost, JobPostsResponse } from "@/types/job";
import type { Blog, BlogPageResponse } from "@/types/blog";
import type { Testimonial, TestimonialsResponse } from "@/types/testimonial";

export const getProjects = async (): Promise<ProjectsResponse> => {
  const response = await api.get<ProjectsResponse>("/projects");
  return response.data;
};

export const getBlogs = async (page = 1): Promise<BlogPageResponse> => {
  const response = await api.get<BlogPageResponse>("/blogs", {
    params: { page },
  });
  return response.data;
};

export const getTestimonials = async (): Promise<Testimonial[]> => {
  const response = await api.get<TestimonialsResponse | Testimonial[]>(
    "/testimonials",
  );
  const payload = response.data;
  const testimonials = Array.isArray(payload) ? payload : payload.data;

  return testimonials
    .filter((testimonial) => testimonial.status !== false)
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
};

export const getBlog = async (slug: string): Promise<Blog> => {
  const response = await api.get<{ data: Blog }>(`/blogs/${slug}`);
  return response.data.data;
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
  formData.append("experience", String(application.experience));
  formData.append("location", application.location);
  formData.append("status", "new");
  formData.append("notes", application.notes);
  formData.append("photo", application.photo);
  formData.append("resume", application.resume);

  const response = await api.post("/candidates", formData);
  return response.data;
};