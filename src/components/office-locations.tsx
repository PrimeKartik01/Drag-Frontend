import { useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";

import { contactPageData, type ContactOffice } from "@/data/contact";

interface OfficeLocationsProps {
  offices?: ContactOffice[];
}

/** Office switcher: tabs on top, map + office details below. */
export default function OfficeLocations({
  offices = contactPageData.offices,
}: OfficeLocationsProps) {
  const [activeOffice, setActiveOffice] = useState(0);
  const office = offices[activeOffice];

  return (
    <>
      <div
        role="tablist"
        aria-label="Office locations"
        className="mx-auto mb-8 flex w-fit gap-1 rounded-full border border-slate-200 bg-white p-1.5"
      >
        {offices.map((o, i) => (
          <button
            key={o.name}
            type="button"
            role="tab"
            aria-selected={activeOffice === i}
            onClick={() => setActiveOffice(i)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition md:px-7 ${
              activeOffice === i
                ? "bg-slate-950 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {o.name.replace(" Office", "")}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_30px_70px_-40px_rgba(15,23,42,0.45)] lg:grid-cols-5"
      >
        <iframe
          key={office.name}
          title={`${office.name} location map`}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(
            office.address,
          )}&z=15&output=embed`}
          className="h-72 w-full border-0 md:h-96 lg:col-span-3 lg:h-full lg:min-h-[440px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />

        <div className="flex flex-col p-7 md:p-10 lg:col-span-2">
          <span className="w-fit rounded-full bg-[#F7F0DE] px-3 py-1 text-xs font-bold uppercase tracking-[2px] text-gold">
            {office.eyebrow}
          </span>
          <h3 className="mt-4 text-3xl font-bold text-slate-900">
            {office.name}
          </h3>

          <dl className="mt-8 space-y-6 text-sm">
            <div className="flex gap-4">
              <MapPin size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-slate-900">Address</dt>
                <dd className="mt-1 leading-6 text-slate-600">{office.address}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-slate-900">Phone</dt>
                <dd className="mt-1">
                  <a href={office.phoneHref} className="text-slate-600 transition hover:text-gold">
                    {office.phone}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock3 size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-slate-900">Hours</dt>
                <dd className="mt-1 text-slate-600">{office.hours}</dd>
              </div>
            </div>
          </dl>

          <a
            href={office.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gold max-lg:mt-8 lg:mt-10"
          >
            <Navigation size={16} aria-hidden="true" />
            Get {office.name.replace(" Office", "")} Directions
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </>
  );
}
