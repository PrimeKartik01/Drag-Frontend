import { useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, UserRound } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getBlog } from "@/api/api";
import type { Blog } from "@/types/blog";
import Header from "../../components/header";

function getPlainText(html: string): string {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  return (
    parsed.body.innerText?.trim() ||
    parsed.body.textContent?.replace(/\s+/g, " ").trim() ||
    ""
  );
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

function BlogDetailsLoading() {
  return (
    <main className="min-h-screen bg-[#FFFDF9]">
      <Header />
      <div className="mx-auto max-w-5xl animate-pulse px-4 pb-16 pt-32 sm:px-6">
        <div className="h-5 w-28 rounded bg-slate-200" />
        <div className="mt-8 h-10 max-w-2xl rounded bg-slate-200" />
        <div className="mt-4 h-5 max-w-sm rounded bg-slate-200" />
        <div className="mt-8 aspect-[16/8] rounded-2xl bg-slate-200" />
        <div className="mt-8 space-y-3">
          <div className="h-5 rounded bg-slate-200" />
          <div className="h-5 rounded bg-slate-200" />
          <div className="h-5 w-2/3 rounded bg-slate-200" />
        </div>
      </div>
    </main>
  );
}

export default function BlogDetails() {
  const { slug } = useParams();
  const [loadedData, setLoadedData] = useState<{
    slug: string;
    blog: Blog | null;
    error: string;
  } | null>(null);

  useEffect(() => {
    if (!slug) return;

    let active = true;

    getBlog(slug)
      .then((blog) => {
        if (active) setLoadedData({ slug, blog, error: "" });
      })
      .catch((fetchError: unknown) => {
        console.error("Error fetching blog:", fetchError);
        if (active) {
          setLoadedData({
            slug,
            blog: null,
            error: "Unable to load this blog. Please try again.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const currentData =
    slug && loadedData?.slug === slug ? loadedData : null;
  const loading = Boolean(slug) && !currentData;
  const blog = currentData?.blog ?? null;
  const error = slug
    ? currentData?.error ?? ""
    : "Blog not found.";

  if (loading) return <BlogDetailsLoading />;

  if (!blog || error) {
    return (
      <main className="min-h-screen bg-[#FFFDF9]">
        <Header />
        <div className="mx-auto max-w-5xl px-4 pb-16 pt-36 text-center sm:px-6">
          <p className="text-lg font-semibold text-slate-800" role="alert">
            {error || "Blog not found."}
          </p>
          <Link
            to="/blogs"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 font-semibold text-white transition hover:bg-gold-100"
          >
            <ArrowLeft size={18} />
            Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  const excerpt = getPlainText(blog.excerpt);
  const content = getPlainText(blog.content);
  const publishedDate = formatPublishedDate(blog.published_at);

  return (
    <main className="min-h-screen bg-[#FFFDF9]">
      <Header />
      <article className="mx-auto max-w-5xl px-4 pb-16 pt-32 sm:px-6 md:pt-36">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-gold-100"
        >
          <ArrowLeft size={16} />
          All Blogs
        </Link>

        <header className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            SS Prime Journal
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
            {blog.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
            {publishedDate && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="size-4 text-gold" />
                {publishedDate}
              </span>
            )}
            {blog.author && (
              <span className="inline-flex items-center gap-2">
                <UserRound className="size-4 text-gold" />
                {blog.author}
              </span>
            )}
          </div>
        </header>

        {blog.featured_image && (
          <img
            src={blog.featured_image}
            alt={blog.title}
            fetchPriority="high"
            className="mt-8 aspect-[16/8] w-full rounded-2xl bg-slate-100 object-cover shadow-md"
          />
        )}

        <div className="mx-auto mt-8 max-w-3xl">
          {excerpt && (
            <section aria-labelledby="blog-summary">
              <h2
                id="blog-summary"
                className="text-lg font-semibold text-slate-900"
              >
                Short Description
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-600">
                {excerpt}
              </p>
            </section>
          )}

          {content && (
            <section
              aria-labelledby="blog-content"
              className={excerpt ? "mt-8" : ""}
            >
              <h2
                id="blog-content"
                className="text-lg font-semibold text-slate-900"
              >
                Article
              </h2>
              <div className="mt-3 whitespace-pre-line text-base leading-8 text-slate-700">
                {content}
              </div>
            </section>
          )}
        </div>
      </article>
    </main>
  );
}
