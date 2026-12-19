import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  MapPin,
  Search,
  Upload,
  X,
} from "lucide-react";

import { applyForJob, getJobPosts } from "@/api/api";
import type { JobPost } from "@/types/job";
import Header from "../../components/header";
import { Spinner } from "../../../@/index";

function jobTitle(job: JobPost): string {
  return job.title || job.job_title || job.position || "Open Position";
}

function jobDescription(job: JobPost): string {
  return job.description || job.short_description || "";
}

function jobLocation(job: JobPost): string {
  return job.location || job.city || "Location not specified";
}

function jobType(job: JobPost): string {
  return job.employment_type || job.type || "Full Time";
}

function jobExperience(job: JobPost): string {
  return job.experience || job.experience_required || "Experience not specified";
}

function formatDeadline(job: JobPost): string | null {
  const deadline = job.application_deadline || job.deadline;
  if (!deadline) return null;

  const date = new Date(deadline);
  if (Number.isNaN(date.getTime())) return deadline;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Careers() {
  const [jobs, setJobs] = useState<JobPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [expandedJobs, setExpandedJobs] = useState<Set<number>>(() => new Set());
  const [selectedJob, setSelectedJob] = useState<JobPost | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getJobPosts()
      .then((data) => setJobs(data))
      .catch((jobError) => {
        console.error("Failed to fetch job posts:", jobError);
        setError("Unable to load open positions. Please try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return jobs;

    return jobs.filter((job) => {
      const searchable = [
        jobTitle(job),
        jobLocation(job),
        jobType(job),
        jobExperience(job),
        jobDescription(job),
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [jobs, search]);

  const openApplication = (job: JobPost) => {
    setSelectedJob(job);
    setSubmitted(false);
    setSubmitError("");
  };

  const closeApplication = () => {
    if (submitting) return;
    setSelectedJob(null);
    setSubmitted(false);
    setSubmitError("");
  };

  const submitApplication = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedJob) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const experience = Number(formData.get("experience"));
    const photo = formData.get("photo");
    const resume = formData.get("resume");
    const photoFile = photo instanceof File ? photo : null;
    const resumeFile = resume instanceof File ? resume : null;

    if (!photoFile || photoFile.size > 1024 * 1024) {
      setSubmitError("Please upload a photo no larger than 1MB.");
      return;
    }
    if (!resumeFile || resumeFile.size > 2048 * 1024) {
      setSubmitError("Please upload a resume no larger than 2MB.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      await applyForJob({
        jobPostId: selectedJob.id,
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        phone: String(formData.get("phone") || "").trim(),
        experience,
        location: String(formData.get("location") || "").trim(),
        notes: String(formData.get("notes") || "").trim(),
        photo: photoFile,
        resume: resumeFile,
      });
      setSubmitted(true);
      form.reset();
    } catch (applicationError) {
      console.error("Failed to submit application:", applicationError);
      setSubmitError("Application could not be submitted. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFFDF9]">
      <Header />

      {/* Mobile height follows the portrait image so its "JOIN US" badge isn't cropped */}
      <section className="relative flex aspect-[1563/2292] max-h-[720px] w-full items-end overflow-hidden md:aspect-auto md:h-[520px] md:max-h-none">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet="/img/career/career_page_mobile_1.webp"
          />
          <img
            src="/img/career/career_page_1.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover object-[center_40%] md:object-[center_65%]"
          />
        </picture>
        {/* Images are already darkened; only shade behind the text (bottom on mobile, left on desktop) */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent md:bg-gradient-to-r md:from-slate-950/85 md:via-slate-950/30 md:to-transparent" />
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-14 md:px-8 md:pb-16">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#D3B267]">
            Careers at SS Prime
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
            Build Your Career With Us
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-200 md:text-base">
            Join a team that creates remarkable spaces and long-term value.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-gold">
              Open Positions
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Find Your Next Role
            </h2>
            <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-gradient-to-r from-gold to-gold-200" />
            {!loading && !error && (
              <p className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                </span>
                {filteredJobs.length} {filteredJobs.length === 1 ? "role" : "roles"}{" "}
                {search ? "matching your search" : "open right now"}
              </p>
            )}
          </div>

          <label className="relative block w-full md:w-[360px]">
            <span className="sr-only">Search jobs</span>
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search role or location"
              className="h-12 w-full rounded-full border border-slate-200 bg-white pl-11 pr-5 text-sm shadow-sm text-slate-900 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15"
            />
          </label>
        </div>

        {loading ? (
          <div className="flex min-h-72 items-center justify-center">
            <div className="flex items-center gap-3 text-sm text-slate-600" role="status">
              <Spinner className="size-5 text-gold" />
              Loading open positions...
            </div>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
            <p className="font-semibold text-red-700">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <BriefcaseBusiness className="mx-auto size-10 text-slate-300" />
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              No Open Positions
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              {search
                ? "Try a different role or location."
                : "Please check back for future opportunities."}
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredJobs.map((job) => {
              const deadline = formatDeadline(job);
              const description = jobDescription(job);
              const descriptionExpanded = expandedJobs.has(job.id);
              const salary = job.salary || job.salary_range;
              return (
                <article
                  key={job.id}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_16px_45px_-36px_rgba(15,23,42,0.45)] transition duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-[0_22px_50px_-30px_rgba(182,141,55,0.45)] md:p-6"
                >
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                    <div className="flex min-w-0 gap-4">
                      <div className="hidden size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7F0DE] to-[#EFE2BF] text-gold transition-transform duration-300 group-hover:scale-105 sm:flex">
                        <BriefcaseBusiness size={22} aria-hidden="true" />
                      </div>

                      <div className="min-w-0 max-w-3xl">
                        <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-gold-100 md:text-xl">
                          {jobTitle(job)}
                        </h3>

                        <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-slate-700">
                          <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                            <MapPin size={14} className="text-gold" aria-hidden="true" />
                            {jobLocation(job)}
                          </span>
                          <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                            <BriefcaseBusiness size={14} className="text-gold" aria-hidden="true" />
                            {jobType(job)}
                          </span>
                          <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                            <Clock3 size={14} className="text-gold" aria-hidden="true" />
                            {jobExperience(job)}
                          </span>
                          {salary && (
                            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-700">
                              {salary}
                            </span>
                          )}
                        </div>

                        {description && (
                          <p
                            id={`job-description-${job.id}`}
                            className={`mt-4 whitespace-pre-line text-sm leading-6 text-slate-600 ${descriptionExpanded ? "" : "line-clamp-2"}`}
                          >
                            {description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-row-reverse items-center justify-between gap-3 md:flex-col md:items-end">
                      <button
                        type="button"
                        onClick={() => openApplication(job)}
                        className="group/apply flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gold"
                      >
                        Apply Now
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover/apply:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                      {deadline && (
                        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                          <CalendarDays size={14} className="text-gold" aria-hidden="true" />
                          Apply by {deadline}
                        </span>
                      )}
                    </div>
                  </div>

                  {description && (
                    <button
                      type="button"
                      aria-expanded={descriptionExpanded}
                      aria-controls={`job-description-${job.id}`}
                      onClick={() =>
                        setExpandedJobs((current) => {
                          const next = new Set(current);
                          if (descriptionExpanded) next.delete(job.id);
                          else next.add(job.id);
                          return next;
                        })
                      }
                      className="mt-3 flex items-center gap-1 text-sm font-semibold text-gold transition hover:text-gold-100 sm:ml-16"
                    >
                      {descriptionExpanded ? "Show less" : "Read more"}
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${descriptionExpanded ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {selectedJob && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="application-title"
        >
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-100 px-5 py-5 md:px-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[2px] text-gold">
                  Job Application
                </p>
                <h2
                  id="application-title"
                  className="mt-2 text-xl font-bold text-slate-900 md:text-2xl"
                >
                  {jobTitle(selectedJob)}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeApplication}
                disabled={submitting}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                aria-label="Close application"
              >
                <X size={20} />
              </button>
            </div>

            {submitted ? (
              <div className="px-6 py-12 text-center md:px-10">
                <CheckCircle2 className="mx-auto size-14 text-green-600" />
                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  Application Submitted
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
                  Thank you for applying. Our team will contact you if your profile matches the role.
                </p>
                <button
                  type="button"
                  onClick={closeApplication}
                  className="mt-7 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submitApplication} className="px-5 py-6 md:px-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Full Name *
                    <input
                      name="name"
                      required
                      minLength={3}
                      maxLength={255}
                      autoComplete="name"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15"
                    />
                  </label>
                  <label className="text-sm font-semibold text-slate-700">
                    Email Address *
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={255}
                      autoComplete="email"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15"
                    />
                  </label>
                  <label className="text-sm font-semibold text-slate-700">
                    Phone Number *
                    <input
                      name="phone"
                      type="tel"
                      required
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      minLength={10}
                      maxLength={10}
                      autoComplete="tel"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15"
                    />
                  </label>
                  <label className="text-sm font-semibold text-slate-700">
                    Experience (years) *
                    <input
                      name="experience"
                      type="number"
                      required
                      min={0}
                      max={60}
                      step={1}
                      placeholder="e.g. 3"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15"
                    />
                  </label>
                  <label className="text-sm font-semibold text-slate-700">
                    Current Location *
                    <input
                      name="location"
                      required
                      maxLength={255}
                      autoComplete="address-level2"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 font-normal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15"
                    />
                  </label>
                </div>

                <label className="mt-5 block text-sm font-semibold text-slate-700">
                  Notes *
                  <textarea
                    name="notes"
                    required
                    rows={4}
                    className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15"
                  />
                </label>

                <label className="mt-5 block rounded-xl border border-dashed border-slate-300 px-5 py-5 text-sm font-semibold text-slate-700 transition hover:border-gold">
                  <span className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#F7F0DE] text-gold">
                      <Upload size={18} />
                    </span>
                    <span>
                      Upload Photo *
                      <span className="mt-1 block text-xs font-normal text-slate-500">
                        JPG, PNG, or WEBP (max 1MB)
                      </span>
                    </span>
                  </span>
                  <input
                    name="photo"
                    type="file"
                    required
                    accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                    className="mt-4 block w-full text-xs text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white"
                  />
                </label>

                <label className="mt-5 block rounded-xl border border-dashed border-slate-300 px-5 py-5 text-sm font-semibold text-slate-700 transition hover:border-gold">
                  <span className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#F7F0DE] text-gold">
                      <Upload size={18} />
                    </span>
                    <span>
                      Upload Resume
                      <span className="mt-1 block text-xs font-normal text-slate-500">
                        PDF, DOC, or DOCX
                      </span>
                    </span>
                  </span>
                  <input
                    name="resume"
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    className="mt-4 block w-full text-xs text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white"
                  />
                </label>

                {submitError && (
                  <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold text-sm font-semibold text-white transition hover:bg-gold-100 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Spinner className="size-4" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
