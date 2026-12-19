import { useEffect, useMemo, useState } from "react";

import { getProjects } from "@/api/api";
import type { Project } from "@/types/project";

import { ProjectCard } from "@/features/projects/components/project-card";
import Header from "../../components/header";
import ProjectsFilterSidebar from "@/features/projects/components/projects-filter-sidebar";
import { useSearchParams } from "react-router-dom";
import { Spinner } from "../../../@/index";

function Projects() {
  const [searchParams] = useSearchParams();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const [search, setSearch] = useState("");
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    const category = searchParams.get("category");
    return category ? [category] : [];
  });
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>(
    [],
  );
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedHighlights, setSelectedHighlights] = useState<string[]>(() => {
    const highlight = searchParams.get("highlight");
    return highlight ? [highlight] : [];
  });

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        project.name.toLowerCase().includes(searchValue) ||
        (project.builder?.name?.toLowerCase().includes(searchValue) ?? false);

      const matchesCity =
        selectedCities.length === 0 ||
        selectedCities.includes(project.city?.name ?? "");
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(project.property_category?.name ?? "");
      const matchesPropertyType =
        selectedPropertyTypes.length === 0 ||
        selectedPropertyTypes.includes(project.property_type?.name ?? "");
      const matchesStatus =
        selectedStatuses.length === 0 ||
        selectedStatuses.includes(project.project_status ?? "");
      const matchesHighlights =
        selectedHighlights.length === 0 ||
        (project.highlights?.some((highlight) =>
          selectedHighlights.includes(highlight.slug),
        ) ??
          false);

      return (
        matchesSearch &&
        matchesCity &&
        matchesCategory &&
        matchesPropertyType &&
        matchesStatus &&
        matchesHighlights
      );
    });
  }, [
    projects,
    search,
    selectedCities,
    selectedCategories,
    selectedPropertyTypes,
    selectedStatuses,
    selectedHighlights,
  ]);

  const projectsPerPage = 8;

  useEffect(() => {
    getProjects()
      .then((response) => {
        setProjects(response.data ?? []);
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const firstVisiblePage = Math.max(
    1,
    Math.min(currentPage, totalPages - 1),
  );
  const visiblePages = Array.from(
    { length: Math.min(totalPages, 2) },
    (_, index) => firstVisiblePage + index,
  );

  const currentProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * projectsPerPage;

    return filteredProjects.slice(startIndex, startIndex + projectsPerPage);
  }, [filteredProjects, currentPage]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleCitiesChange = (values: string[]) => {
    setSelectedCities(values);
    setCurrentPage(1);
  };

  const handleCategoriesChange = (values: string[]) => {
    setSelectedCategories(values);
    setCurrentPage(1);
  };

  const handlePropertyTypesChange = (values: string[]) => {
    setSelectedPropertyTypes(values);
    setCurrentPage(1);
  };

  const handleStatusesChange = (values: string[]) => {
    setSelectedStatuses(values);
    setCurrentPage(1);
  };

  const handleHighlightsChange = (values: string[]) => {
    setSelectedHighlights(values);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1522px]">
      <Header />
      <section className="relative h-[40vh] w-full overflow-hidden md:h-[50vh]">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet="/img/projects/projects_banner_mobile.webp"
          />
          <img
            src="/img/projects/projects_banner.webp"
            alt="SS Prime Properties"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
            SS Prime Infra
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-5xl">
            Explore Our Projects
          </h1>

          <p className="mt-3 text-sm text-white/80">
            Discover exceptional residential and commercial properties.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#FFFDF0] via-[#FFFDF9] to-[#FFFDF0] px-4 py-12 md:px-6">
        {/* Page Heading */}
        <div className="mb-4">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
            Our Properties
            <span className="h-[2px] w-8 bg-gold" />
          </p>

          <h1 className="mt-2 text-2xl font-bold md:text-4xl">
            Explore Our <span className="text-gold">Projects</span>
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Discover our residential and commercial developments.
          </p>
        </div>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
          <ProjectsFilterSidebar
            projects={projects}
            search={search}
            selectedCities={selectedCities}
            selectedCategories={selectedCategories}
            selectedPropertyTypes={selectedPropertyTypes}
            selectedStatuses={selectedStatuses}
            selectedHighlights={selectedHighlights}
            setSearch={handleSearchChange}
            setSelectedCities={handleCitiesChange}
            setSelectedCategories={handleCategoriesChange}
            setSelectedPropertyTypes={handlePropertyTypesChange}
            setSelectedStatuses={handleStatusesChange}
            setSelectedHighlights={handleHighlightsChange}
          />

          {/* Loading */}
          {loading ? (
            <div className="flex-1">
              <div
                className="mb-4 flex items-center justify-center gap-2 text-sm text-slate-600"
                role="status"
                aria-live="polite"
              >
                <Spinner className="size-5 text-gold" />
                Loading projects...
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 9 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-80 animate-pulse rounded-xl bg-gray-200"
                  />
                ))}
              </div>
            </div>
          ) : currentProjects.length > 0 ? (
            <>
              {/* Project Grid */}
              <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="col-span-full flex flex-wrap items-center justify-end
                  
                  gap-2">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => handlePageChange(currentPage - 1)}
                      className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    {visiblePages.map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`size-10 rounded-lg border text-sm font-semibold transition ${
                          currentPage === page
                            ? "border-gold bg-gold text-white"
                            : "border-gray-300 hover:bg-gray-100"
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => handlePageChange(currentPage + 1)}
                      className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}

                {currentProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </>
          ) : (
            <div className="flex-1 py-20 text-center">
              <h2 className="text-xl font-semibold">No Projects Found</h2>
              <p className="mt-2 text-sm text-slate-500">
                Try adjusting your search or filters.
              </p>
            </div>
          )}
        </div>
      </section>

      <section></section>
    </main>
  );
}

export default Projects;
