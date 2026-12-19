import type { CSSProperties } from "react";

interface CompanyLogo {
  name: string;
  src: string;
}

/** Logos live in public/img/companyLogo — add a file there and an entry here. */
const companyLogos: CompanyLogo[] = [
  { name: "DLF", src: "/img/companyLogo/DLF.png" },
  { name: "Sobha", src: "/img/companyLogo/Sobha.png" },
  { name: "Elan", src: "/img/companyLogo/ellan.png" },
  { name: "Emaar", src: "/img/companyLogo/emaar.png" },
  { name: "Godrej Properties", src: "/img/companyLogo/godrej.png" },
  { name: "M3M", src: "/img/companyLogo/m3m_shadow.png" },
  { name: "Oberoi Realty", src: "/img/companyLogo/oberoi.png" },
];

/** Minimum logos in one loop, so a short list still fills wide screens. */
const MIN_ITEMS_PER_LOOP = 2;
/** Scroll speed: seconds per logo in one loop. */
const SECONDS_PER_ITEM = 3;

function LogoCard({ logo }: { logo: CompanyLogo }) {
  return (
    <div className="mr-4 flex h-20 w-40 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-white px-4 py-2 shadow-sm transition duration-300 hover:border-gold/60 hover:shadow-md md:mr-6 md:h-24 md:w-48">
      <img
        src={logo.src}
        alt=""
        loading="lazy"
        draggable={false}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  );
}

/** Continuously scrolling strip of developer partner logos. */
export default function BuilderLogoSlider() {
  // Repeat the list so one loop is wide enough, then render it twice for a seamless -50% scroll.
  // Spacing is a right margin on each item (not flex gap) so both halves are exactly equal width.
  const repeat = Math.ceil(MIN_ITEMS_PER_LOOP / companyLogos.length);
  const loop = Array.from({ length: repeat }, () => companyLogos).flat();
  const style = {
    "--marquee-duration": `${loop.length * SECONDS_PER_ITEM}s`,
  } as CSSProperties;

  return (
    <section
      aria-label="Our developer partners"
      className="bg-[#FFFDF9] px-5 pb-6 md:px-10"
    >
      <p className="mb-4 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-widest text-gold md:text-sm">
        <span className="h-0.5 w-8 bg-gold" />
        Our Developer Partners
        <span className="h-0.5 w-8 bg-gold" />
      </p>

      <ul className="sr-only">
        {companyLogos.map((logo) => (
          <li key={logo.name}>{logo.name}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div
          style={style}
          className="flex w-max animate-marquee py-2 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {[0, 1].map((copy) =>
            loop.map((logo, index) => (
              <LogoCard key={`${copy}-${index}`} logo={logo} />
            )),
          )}
        </div>
      </div>
    </section>
  );
}
