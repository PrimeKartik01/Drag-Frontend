import { useEffect, useMemo, useState } from "react";

import { getProjects } from "@/api/api";
import type { Project } from "@/types/project";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import ProjectSearch from "@/features/projects/components/project-search";
import ProjectSlider from "@/features/projects/components/project-slider";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/effect-fade";

import Header from "../../components/header";
import { TrendingHighlights } from "../../components/trending-highlights";
import { AboutUs } from "../../components/about-us";
import { WhyChooseUs } from "../../components/why-choose-us";
import ContactEnquiryForm from "../../components/contact-enquiry-form";
import OurManagers from "../../components/our-managers";
import BuilderLogoSlider from "../../components/builder-logo-slider";

type HeroBanner = {
  desktop: string;
  mobile: string;
  alt: string;
  /** Text shown over the image; leave out for banners with text already in the image. */
  eyebrow?: string;
  title?: { lead: string; highlight: string };
  subtitle?: string;
};

const heroBanners: HeroBanner[] = [
  // {
  //   desktop: "/img/banner_images/sspi_website_banner_1.webp",
  //   mobile: "/img/banner_images/banner_mobile_images/mobile_banner_1.webp",
  //   alt: "Build trust, yes we do — Pune and Gurugram",
  // },
  // {
  //   desktop: "/img/banner_images/sspi_website_banner_2.webp",
  //   mobile: "/img/banner_images/banner_mobile_images/mobile_banner_2.webp",
  //   alt: "Give your family the space they deserve",
  // },
  // {
  //   desktop: "/img/banner_images/sspi_website_banner_3.webp",
  //   mobile: "/img/banner_images/banner_mobile_images/mobile_banner_3.webp",
  //   alt: "Peace, privacy and open skies",
  // },
  {
    desktop: "/img/banner_images/sspi_website_banner_4.webp",
    mobile: "/img/banner_images/banner_mobile_images/mobile_banner_4.webp",
    alt: "Luxury apartment living with city skyline views",
    eyebrow: "Luxury Living",
    title: { lead: "Wake Up to the", highlight: "City Skyline" },
    subtitle:
      "Premium apartments in Pune and Gurugram, designed around the way you live.",
  },
  {
    desktop: "/img/banner_images/sspi_website_banner_5.webp",
    mobile: "/img/banner_images/banner_mobile_images/mobile_banner_5.webp",
    alt: "Premium gated villa community at twilight",
    eyebrow: "Gated Communities",
    title: { lead: "Where Every Evening", highlight: "Feels Like Home" },
    subtitle:
      "Thoughtfully planned villas and residences with green, safe surroundings for your family.",
  },
  {
    desktop: "/img/banner_images/sspi_website_banner_6.webp",
    mobile: "/img/banner_images/banner_mobile_images/mobile_banner_6.webp",
    alt: "Modern commercial business district with glass office towers",
    eyebrow: "Commercial Spaces",
    title: { lead: "Build Your Business at", highlight: "Prime Addresses" },
    subtitle:
      "Grade-A offices and retail spaces in the most connected business hubs.",
  },
  {
    desktop: "/img/banner_images/sspi_website_banner_7.webp",
    mobile: "/img/banner_images/banner_mobile_images/mobile_banner_7.webp",
    alt: "Rooftop infinity pool and resort-style amenities",
    eyebrow: "Resort-Style Amenities",
    title: { lead: "Every Day Feels Like a", highlight: "Holiday" },
    subtitle:
      "Infinity pools, landscaped decks and clubhouses, right where you live.",
  },
];

function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [propertyCategory, setPropertyCategory] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [bhk, setBhk] = useState("");

  useEffect(() => {
    getProjects()
      .then((response) => {
        if (response.data?.length > 0) {
          setProjects(response.data);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
      });
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesFeatured = project.highlights?.some(
        (highlight) => highlight.slug === "featured-project",
      );

      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        project.name.toLowerCase().includes(searchValue) ||
        project.city?.name?.toLowerCase().includes(searchValue) ||
        project.builder?.name?.toLowerCase().includes(searchValue);

      const matchesCity = !city || project.city?.name === city;

      const matchesState = !state || project.state?.name === state;

      const matchesCategory =
        !propertyCategory ||
        project.property_category?.name === propertyCategory;

      const matchesPropertyType =
        !propertyType || project.property_type?.name === propertyType;

      const matchesBhk = !bhk || project.bhk === bhk;

      return (
        matchesFeatured &&
        matchesSearch &&
        matchesCity &&
        matchesState &&
        matchesCategory &&
        matchesPropertyType &&
        matchesBhk
      );
    });
  }, [projects, search, city, state, propertyCategory, propertyType, bhk]);

  return (
    <main className="mx-auto w-full max-w-[1522px]">
      <Header />
      {/* Hero Section */}
      <section className="relative isolate flex h-[29rem] items-center overflow-hidden md:h-screen">
        <Swiper
          modules={[Autoplay, EffectFade]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1000}
          loop
          className="absolute inset-0 -z-20 size-full"
        >
          {heroBanners.map((banner) => (
            <SwiperSlide key={banner.desktop}>
              <picture className="block size-full">
                <source media="(max-width: 767px)" srcSet={banner.mobile} />
                <img
                  src={banner.desktop}
                  alt={banner.alt}
                  className="size-full object-cover"
                />
              </picture>
              <div className="absolute inset-0 bg-black/50" />
              {banner.title && (
                <div className="absolute inset-x-0 top-0 bottom-18 flex translate-y-4 flex-col items-center justify-center px-5 pt-16 text-center text-white opacity-0 transition duration-700 in-[.swiper-slide-active]:translate-y-0 in-[.swiper-slide-active]:opacity-100 in-[.swiper-slide-active]:delay-500 md:bottom-48">
                  {banner.eyebrow && (
                    <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-gold-200 md:text-sm">
                      <span className="h-px w-6 bg-gold-200 md:w-10" />
                      {banner.eyebrow}
                      <span className="h-px w-6 bg-gold-200 md:w-10" />
                    </p>
                  )}
                  <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight drop-shadow-lg md:mt-4 md:text-6xl">
                    {banner.title.lead}{" "}
                    <span className="text-gold-200">
                      {banner.title.highlight}
                    </span>
                  </h2>
                  {banner.subtitle && (
                    <p className="mt-3 hidden md:block max-w-xl text-sm text-white/85 md:mt-5 md:text-lg">
                      {banner.subtitle}
                    </p>
                  )}
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        <ProjectSearch
          projects={projects}
          search={search}
          city={city}
          state={state}
          propertyCategory={propertyCategory}
          propertyType={propertyType}
          bhk={bhk}
          setSearch={setSearch}
          setCity={setCity}
          setState={setState}
          setPropertyCategory={setPropertyCategory}
          setPropertyType={setPropertyType}
          setBhk={setBhk}
        />
      </section>

      <div className=" pt-7 bg-[#FFFDF9]">
        <BuilderLogoSlider />

        {/* Featured Projects Section */}
        <section className="px-5 md:px-10">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-widest text-gold flex items-center gap-2 mb-2">
            Properties
            <span>
              <svg
                width="32"
                height="2"
                viewBox="0 0 32 2"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line
                  x1="0"
                  y1="1"
                  x2="32"
                  y2="1"
                  stroke="#C59B27"
                  strokeWidth="2"
                />
              </svg>
            </span>
          </p>

          <div className="flex md:justify-between  flex-col w-full">
            <h2 className="text-[1.2rem] md:text-4xl font-bold">
              Our <span className="text-gold">Featured</span> Projects
            </h2>

            <div className="flex justify-between items-center">
              <p className="mt-2 text-sm text-slate-800 hidden md:block">
                Explore our latest residential and commercial projects.
              </p>

              <Link
                to="/projects"
                className="text-xs md:text-md text-white font-semibold bg-gold hover:bg-[#9a7229] cursor-pointer rounded-full px-4 py-1 md:py-2 mt-1 flex justify-center items-center gap-2 group transition-all duration-300 md:mt-0"
              >
                View All Properties
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <ProjectSlider projects={filteredProjects} loading={loading} />
        </section>

        <AboutUs />
        <TrendingHighlights projects={projects} />
        <WhyChooseUs />
        <OurManagers />
        <ContactEnquiryForm />
      </div>
    </main>
  );
}

export default Home;
