import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, CalendarDays, UserRound } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getBlog, getBlogs } from "@/api/api";
import type { Blog } from "@/types/blog";
import Header from "../../components/header";

function getSafeLink(href: string | null): string | null {
  if (!href) return null;
  if (href.startsWith("#")) return href;

  try {
    const url = new URL(href, window.location.origin);
    return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol)
      ? href
      : null;
  } catch {
    return null;
  }
}

function getSafeImageSource(src: string | null): string | null {
  if (!src) return null;

  try {
    const url = new URL(src, window.location.origin);
    return ["http:", "https:"].includes(url.protocol) ? src : null;
  } catch {
    return null;
  }
}

function renderHtmlNode(node: Node, key: string): ReactNode {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent;
  if (!(node instanceof Element)) return null;

  const tag = node.tagName.toLowerCase();
  const children = Array.from(node.childNodes).map((child, index) =>
    renderHtmlNode(child, `${key}-${index}`),
  );

  switch (tag) {
    case "p":
      return (
        <p key={key} className="my-4">
          {children}
        </p>
      );
    case "br":
      return <br key={key} />;
    case "strong":
    case "b":
      return <strong key={key}>{children}</strong>;
    case "em":
    case "i":
      return <em key={key}>{children}</em>;
    case "u":
      return <u key={key}>{children}</u>;
    case "h1":
      return (
        <h1 key={key} className="my-6 text-3xl font-bold text-slate-900">
          {children}
        </h1>
      );
    case "h2":
      return (
        <h2 key={key} className="text-lg font-bold text-slate-900">
          {children}
        </h2>
      );
    case "h3":
      return (
        <h3 key={key} className="my-4 text-xl font-semibold text-slate-900">
          {children}
        </h3>
      );
    case "h4":
      return (
        <h4 key={key} className="my-4 text-lg font-semibold text-slate-900">
          {children}
        </h4>
      );
    case "h5":
      return (
        <h5 key={key} className="my-3 text-base font-semibold text-slate-900">
          {children}
        </h5>
      );
    case "h6":
      return (
        <h6 key={key} className="my-3 text-sm font-semibold text-slate-900">
          {children}
        </h6>
      );
    case "ul":
      return (
        <ul key={key} className="my-4 list-disc space-y-2 pl-6">
          {children}
        </ul>
      );
    case "ol":
      return (
        <ol key={key} className="my-4 list-decimal space-y-2 pl-6">
          {children}
        </ol>
      );
    case "li":
      return (
        <li key={key} className="pl-1">
          {children}
        </li>
      );
    case "table":
      return (
        <div
          key={key}
          className=" max-w-full overflow-x-auto rounded-xl border border-slate-200"
        >
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            {children}
          </table>
        </div>
      );
    case "caption":
      return (
        <caption
          key={key}
          className="px-4 py-3 text-left font-semibold text-slate-800"
        >
          {children}
        </caption>
      );
    case "thead":
      return (
        <thead key={key} className="bg-slate-100 text-slate-900">
          {children}
        </thead>
      );
    case "tbody":
      return (
        <tbody key={key} className="divide-y divide-slate-200">
          {children}
        </tbody>
      );
    case "tfoot":
      return (
        <tfoot key={key} className="bg-slate-50 font-medium text-slate-800">
          {children}
        </tfoot>
      );
    case "tr":
      return (
        <tr key={key} className="even:bg-slate-50">
          {children}
        </tr>
      );
    case "th":
      return (
        <th key={key} className="border border-slate-200 px-4 font-bold">
          {children}
        </th>
      );
    case "td":
      return (
        <td key={key} className="border border-slate-200 px-4 align-top">
          {children}
        </td>
      );
    case "blockquote":
      return (
        <blockquote
          key={key}
          className="my-5 border-l-4 border-gold pl-4 italic text-slate-600"
        >
          {children}
        </blockquote>
      );
    case "a": {
      const href = getSafeLink(node.getAttribute("href"));
      return href ? (
        <a
          key={key}
          href={href}
          className="text-gold underline underline-offset-2"
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      ) : (
        <span key={key}>{children}</span>
      );
    }
    case "img": {
      const src = getSafeImageSource(node.getAttribute("src"));
      return src ? (
        <img
          key={key}
          src={src}
          alt={node.getAttribute("alt") ?? ""}
          loading="lazy"
          className="my-6 h-auto max-w-full rounded-xl"
        />
      ) : null;
    }
    case "hr":
      return <hr key={key} className="my-6 border-slate-200" />;
    case "div":
    case "span":
      return tag === "div" ? (
        <div key={key}>{children}</div>
      ) : (
        <span key={key}>{children}</span>
      );
    case "script":
    case "style":
    case "iframe":
    case "object":
    case "embed":
      return null;
    default:
      return children;
  }
}

function renderHtml(html: string): ReactNode {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  return Array.from(parsed.body.childNodes).map((node, index) =>
    renderHtmlNode(node, `content-${index}`),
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
  const [recentData, setRecentData] = useState<{
    slug: string;
    blogs: Blog[];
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

  useEffect(() => {
    if (!slug) return;

    let active = true;

    getBlogs(1)
      .then((response) => {
        if (active) {
          setRecentData({
            slug,
            blogs: response.data
              .filter((recentBlog) => recentBlog.slug !== slug)
              .slice(0, 4),
          });
        }
      })
      .catch((fetchError: unknown) => {
        console.error("Error fetching recent blogs:", fetchError);
        if (active) setRecentData({ slug, blogs: [] });
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const currentData = slug && loadedData?.slug === slug ? loadedData : null;
  const loading = Boolean(slug) && !currentData;
  const blog = currentData?.blog ?? null;
  const error = slug ? (currentData?.error ?? "") : "Blog not found.";
  const recentBlogs = slug && recentData?.slug === slug ? recentData.blogs : [];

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

  const publishedDate = formatPublishedDate(blog.published_at);

  return (
    <main className="bg-[#FFFDF9]">
      <Header />
      <section
        aria-label="Blog banner"
        className="relative min-h-[200px] overflow-hidden bg-slate-950 pt-20"
      >
        <img
          src="/img/projects/projects_banner.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-slate-950/60" />
        <div className="absolute inset-x-0 bottom-5 z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            to="/blogs"
            className="group inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/20 backdrop-blur-md transition hover:border-gold hover:bg-gold hover:text-white"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            All Blogs
          </Link>
        </div>
      </section>
      <article className="mx-auto max-w-7xl px-4 pb-16 pt-7 sm:px-6 sm:pt-9">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
          <div className="min-w-0">
            {(blog.featured_image || blog.mobile_image) && (
              <picture>
                {blog.mobile_image && (
                  <source
                    media="(max-width: 639px)"
                    srcSet={blog.mobile_image}
                  />
                )}
                {blog.featured_image && (
                  <img
                    src={blog.featured_image}
                    alt=""
                    fetchPriority="high"
                    className="mb-8 h-[25rem] md:h-auto w-full rounded-2xl object-cover"
                  />
                )}
              </picture>
            )}

            <header className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                SS Prime Journal
              </p>
              <h1 className="mt-3 text-xl font-bold leading-tight text-slate-900 sm:text-4xl">
                {blog.title}
              </h1>
              {(publishedDate || blog.author) && (
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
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
              )}
            </header>

            {blog.excerpt && (
              <section
                aria-label="Short description"
                className="rounded-2xl border border-[#eadcb8] bg-white p-5 shadow-sm sm:p-7"
              >
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  At a glance
                </p>
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  {renderHtml(blog.excerpt)}
                </div>
              </section>
            )}

            {blog.content && (
              <section
                aria-label="Article content"
                className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 ${
                  blog.excerpt ? "mt-6" : ""
                }`}
              >
                <div className="min-w-0 text-base leading-8 text-slate-700 [overflow-wrap:anywhere] sm:text-[17px] sm:leading-9">
                  {renderHtml(blog.content)}
                </div>
              </section>
            )}
          </div>

          {recentBlogs.length > 0 && (
            <aside className="h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-28">
              <div className="border-b border-slate-100 bg-slate-900 px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-200">
                  Keep exploring
                </p>
                <h2 className="mt-1 text-xl font-bold text-white">
                  Recent Blogs
                </h2>
              </div>
              <ul className="divide-y divide-slate-100 px-5">
                {recentBlogs.map((recentBlog) => {
                  const recentDate = formatPublishedDate(
                    recentBlog.published_at,
                  );

                  return (
                    <li
                      key={recentBlog.id}
                      className="py-4 first:pt-5 last:pb-5"
                    >
                      <Link
                        to={`/blogs/${recentBlog.slug}`}
                        className="group flex gap-3"
                      >
                        {recentBlog.featured_image ? (
                          <img
                            src={recentBlog.featured_image}
                            alt=""
                            loading="lazy"
                            className="size-[76px] shrink-0 rounded-xl bg-slate-100 object-cover transition group-hover:brightness-95"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="size-[76px] shrink-0 rounded-xl bg-gradient-to-br from-slate-200 to-slate-100"
                          />
                        )}
                        <span className="min-w-0 self-center">
                          {recentDate && (
                            <span className="block text-xs font-medium text-slate-500">
                              {recentDate}
                            </span>
                          )}
                          <span className="mt-1 line-clamp-3 block text-sm font-semibold leading-5 text-slate-800 transition group-hover:text-gold">
                            {recentBlog.title}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </aside>
          )}
        </div>
      </article>
    </main>
  );
}
