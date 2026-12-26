import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import { getTestimonials } from "@/api/api";
import type { Testimonial } from "@/types/testimonial";

import "swiper/css";
import "swiper/css/pagination";

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const image = testimonial.photo_url || testimonial.photo;

  return (
    <article className="h-full rounded-[26px] border border-gold/80 bg-white p-3.5 shadow-[0_12px_30px_rgba(15,23,42,0.06)] sm:p-4">
      {image ? (
        <img
          src={image}
          alt={testimonial.name}
          className="aspect-[1.65] w-full rounded-xl object-cover"
          loading="lazy"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[1.65] w-full items-center justify-center rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 text-5xl font-semibold text-slate-500"
        >
          {testimonial.name.charAt(0).toUpperCase()}
        </div>
      )}

      <div className="px-0.5 pb-2 pt-3">
        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
          {testimonial.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-500">
          {testimonial.property_name || "Property name unavailable"}
        </p>
        {testimonial.designation && (
          <span className="mt-1 text-sm text-slate-400">
            {testimonial.designation}
          </span>
        )}
        <div
          className="mt-1 flex gap-1 text-lg leading-none text-amber-500"
          role="img"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index}>{index < testimonial.rating ? "★" : "☆"}</span>
          ))}
        </div>
        <p className="mt-2 text-sm leading-[1.6] text-slate-500">
          &ldquo;{testimonial.message}&rdquo;
        </p>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    getTestimonials()
      .then(setTestimonials)
      .catch((error) => {
        console.error("Failed to load testimonials:", error);
        setLoadError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  if (!loading && !loadError && testimonials.length === 0) return null;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[#FFFDF9] px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-8 flex items-center justify-center gap-3 sm:mb-10 sm:gap-4">
          <span className="h-px w-8 bg-gold md:w-16" />
          <h2
            id="testimonials-heading"
            className="rounded-full border border-gold/80 px-4 py-2 text-center text-base font-bold uppercase tracking-[0.12em] text-gold sm:px-6 sm:text-2xl sm:tracking-[0.14em]"
          >
            Client Testimonials
          </h2>
          <span className="h-px w-8 bg-gold md:w-16" />
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-slate-500">
            Loading testimonials...
          </p>
        ) : loadError ? (
          <p className="py-8 text-center text-sm text-slate-500">
            Testimonials are unavailable right now.
          </p>
        ) : (
          <div className="testimonials-carousel">
            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView={1.08}
              spaceBetween={18}
              loop={testimonials.length > 3}
              autoplay={
                testimonials.length > 1
                  ? {
                      delay: 4500,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }
                  : false
              }
              pagination={
                testimonials.length > 1 ? { clickable: true } : false
              }
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
              }}
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id} className="h-auto pb-10">
                  <TestimonialCard testimonial={testimonial} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </section>
  );
}
