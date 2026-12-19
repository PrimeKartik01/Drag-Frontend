import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

interface Manager {
  name: string;
  role: string;
  image: string;
}

const managers: Manager[] = [
  {
    name: "Suman Bhakuni",
    role: "Founder & Director",
    image: "/img/managers/suman_mam.webp",
  },
  {
    name: "Satish Ashok Rathod",
    role: "Co-Founder & Director",
    image: "/img/managers/satish_sir.webp",
  },
  {
    name: "Yogesh Pathak",
    role: "Executive Director",
    image: "/img/managers/yogesh_sir.webp",
  },
];

function ManagerCard({ name, role, image }: Manager) {
  return (
    <article className="h-full rounded-2xl border border-gold/40 bg-white p-5">
      <div className="overflow-hidden rounded-xl bg-slate-100 h-[15rem] md:h-[20rem]">
        <img
          src={image}
          alt={name}
          className="aspect-[4/5] w-full object-cover"
          loading="lazy"
        />
      </div>
      <h3 className="mt-5 text-center text-lg font-bold text-gold">{name}</h3>
      <p className="mt-1 text-center text-sm font-bold text-slate-900">
        {role}
      </p>
    </article>
  );
}

// Repeat the managers so Swiper has enough slides for a seamless loop
const loopSlides = [...managers, ...managers, ...managers];

export default function OurManagers() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 py-6 sm:px-8">
      <div className="mb-10 flex items-center justify-center gap-4 md:mb-14">
        <span className="h-px w-10 bg-gold/40 md:w-20" />
        <span className="rounded-full border border-gold/50 px-5 py-2 text-xs font-bold uppercase tracking-[3px] text-gold md:px-6 md:text-sm">
          Our Founders
        </span>
        <span className="h-px w-10 bg-gold/40 md:w-20" />
      </div>

      <div className="hidden gap-6 sm:grid sm:grid-cols-3">
        {managers.map((manager) => (
          <ManagerCard key={manager.name} {...manager} />
        ))}
      </div>

      <div className="our-managers-carousel sm:hidden">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1.1}
          spaceBetween={16}
          centeredSlides
          // 3 slides are too few for Swiper's loop mode (it started on the last
          // slide and stopped). Repeating them 3x gives a seamless endless loop.
          loop
          initialSlide={0}
          speed={900}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onSwiper={setSwiper}
          onSlideChange={(s) => setActiveIndex(s.realIndex % managers.length)}
        >
          {loopSlides.map((manager, index) => (
            <SwiperSlide key={`${manager.name}-${index}`}>
              <ManagerCard {...manager} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* One dot per manager (not per repeated slide) */}
        <div className="mt-6 flex justify-center gap-2">
          {managers.map((manager, index) => (
            <button
              key={manager.name}
              type="button"
              aria-label={`Show ${manager.name}`}
              aria-current={activeIndex === index}
              onClick={() => swiper?.slideToLoop(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index ? "w-6 bg-gold" : "w-2 bg-gold/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
