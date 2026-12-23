import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getBlogs } from "@/api/api";
import type { BlogPageResponse } from "@/types/blog";
import Header from "../../components/header";

function getPlainText(html: string): string {
  const document = new DOMParser().parseFromString(html, "text/html");
  return document.body.textContent?.replace(/\s+/g, " ").trim() ?? "";
}

function formatPublishedDate(date: string | null): string | null {
  if (!date) return null;

  const parsedDate = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsedDate.getTime())) return null;

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

function Blogs() {
  const [page, setPage] = useState(1);
  const [response, setResponse] = useState<BlogPageResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;

    getBlogs(page)
      .then((result) => {
        if (active) setResponse(result);
      })
      .catch((fetchError: unknown) => {
        console.error("Error fetching blogs:", fetchError);
        if (active) setError("We couldn't load the blogs. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, retryKey]);

  const paginationLinks =
    response?.meta.links.filter((link) => link.page !== null) ?? [];

  const changePage = (nextPage: number) => {
    if (nextPage === page) return;
    setLoading(true);
    setError(null);
    setPage(nextPage);
  };

  const retry = () => {
    setLoading(true);
    setError(null);
    setRetryKey((currentKey) => currentKey + 1);
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1522px] bg-[#FFFDF9]">
      <Header />

      <section className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-slate-950 px-5 pt-20 text-center text-white md:min-h-[500px]">
        <img
          src={
            response?.data[0]?.featured_image ||
            "/img/projects/projects_banner.webp"
          }
          alt=""
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-950/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(182,141,55,0.28),_transparent_55%)]"
        />
        <div className="relative z-10 max-w-3xl">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-200">
            <span className="h-px w-8 bg-gold-200" />
            SS Prime Journal
            <span className="h-px w-8 bg-gold-200" />
          </p>
          <h1 className="mt-5 text-4xl font-bold md:text-6xl">Our Blog</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/75 md:text-base">
            Stories, ideas, and insights on finding a place to call home.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
              Latest stories <span className="h-[2px] w-8 bg-gold" />
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
              Insights for your next chapter
            </h2>
          </div>

          {loading ? (
            <div
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              role="status"
              aria-label="Loading blogs"
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="aspect-[16/10] animate-pulse bg-slate-200" />
                  <div className="space-y-3 p-5">
                    <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
                    <div className="h-6 animate-pulse rounded bg-slate-200" />
                    <div className="h-4 animate-pulse rounded bg-slate-200" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
              <p className="text-sm text-red-800" role="alert">
                {error}
              </p>
              <button
                type="button"
                onClick={retry}
                className="mt-4 rounded-lg bg-gold px-5 py-2 text-sm font-semibold text-white transition hover:bg-gold-100"
              >
                Try again
              </button>
            </div>
          ) : response?.data.length ? (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {response.data.map((blog) => {
                  const excerpt = getPlainText(blog.excerpt);
                  const publishedDate = formatPublishedDate(blog.published_at);

                  return (
                    <Link
                      key={blog.id}
                      to={`/blogs/${blog.slug}`}
                      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <article className="flex h-full flex-col">
                        <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                          {blog.featured_image ? (
                            <img
                              src={blog.featured_image}
                              alt={blog.title}
                              loading="lazy"
                              className="size-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div
                              aria-hidden="true"
                              className="size-full bg-gradient-to-br from-slate-200 to-slate-100"
                            />
                          )}
                        </div>
                        <div className="flex flex-1 flex-col p-5 md:p-6">
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                            {publishedDate && (
                              <span className="inline-flex items-center gap-1.5">
                                <CalendarDays className="size-4 text-gold" />
                                {publishedDate}
                              </span>
                            )}
                            {blog.author && (
                              <span className="inline-flex items-center gap-1.5">
                                <UserRound className="size-4 text-gold" />
                                {blog.author}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-4 text-xl font-semibold leading-snug text-slate-900">
                            {blog.title}
                          </h3>
                          {excerpt && (
                            <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                              {excerpt}
                            </p>
                          )}
                          <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-gold-100">
                            Read More <ArrowRight className="size-4" />
                          </span>
                        </div>
                      </article>
                    </Link>
                  );
                })}
              </div>

              {response.meta.last_page > 1 && (
                <nav
                  aria-label="Blog pages"
                  className="mt-10 flex flex-wrap items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    disabled={!response.links.prev || loading}
                    onClick={() => changePage(page - 1)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="size-4" />
                    Previous
                  </button>
                  {paginationLinks.map((link) => (
                    <button
                      key={link.page}
                      type="button"
                      aria-current={link.active ? "page" : undefined}
                      disabled={loading}
                      onClick={() => {
                        if (link.page !== null) changePage(link.page);
                      }}
                      className={`size-10 rounded-lg border text-sm font-semibold transition ${
                        link.active
                          ? "border-gold bg-gold text-white"
                          : "border-slate-300 text-slate-700 hover:border-gold hover:text-gold"
                      }`}
                    >
                      {link.page}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={!response.links.next || loading}
                    onClick={() => changePage(page + 1)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ArrowRight className="size-4" />
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
              <h3 className="text-xl font-semibold text-slate-900">
                No blog posts yet
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Please check back soon for the latest stories.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Blogs;
