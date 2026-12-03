import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Car,
  Clock3,
  Handshake,
  IndianRupee,
  MapPin,
  MessagesSquare,
  Navigation,
  Phone,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

import Header from "../../components/header";
import EnquiryModal from "../../components/enquiry/components/enquiry-modal";
import { aboutPageData } from "@/data/about";
import { contactPageData } from "@/data/contact";

const featureIcons = {
  rera: ShieldCheck,
  cost: Wallet,
  visit: Car,
  roi: TrendingUp,
} as const;

const highlightIcons = [MessagesSquare, IndianRupee, Handshake, MapPin];

export default function About() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [activeOffice, setActiveOffice] = useState(0);
  const { hero, legacy, difference, locations } = aboutPageData;
  const offices = contactPageData.offices;
  const office = offices[activeOffice];
  const [firstFeature, ...otherFeatures] = difference.features;
  const FirstIcon = featureIcons[firstFeature.type];

  return (
    <main className="min-h-screen bg-[#FFFDF9]">
      <Header />

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-slate-950 px-5 pb-28 pt-36 text-center sm:px-8 md:pb-56 md:pt-44">
        {/* Mobile-only background photo */}
        <img
          src={hero.mobileImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover opacity-40 md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950 md:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(211,178,103,0.18),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D3B267]/30 bg-[#D3B267]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[3px] text-[#D3B267]">
            <span className="size-1.5 rounded-full bg-[#D3B267]" />
            About SS Prime Infra
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] text-white sm:text-5xl md:text-7xl">
            {hero.titleBeforeHighlight}
            <br />
            <span className="bg-gradient-to-r from-[#F3DFA6] via-[#D3B267] to-[#B68D37] bg-clip-text text-transparent">
              {hero.titleHighlight}
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-300 md:text-lg md:leading-8">
            At <strong className="font-semibold text-white">SS Prime Infra</strong>
            , we empower clients with {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-gold-100"
            >
              {hero.consultationLabel}
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </button>
            <a
              href="#locations"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              {hero.officesLabel}
            </a>
          </div>
        </div>
      </section>

      {/* Overlapping image + highlights bar */}
      <section className="relative z-10 mx-auto -mt-16 w-full max-w-[1440px] px-5 sm:px-8 md:-mt-40">
        {/* Desktop-only overlapping photo (mobile shows it inside the hero) */}
        <div className="relative hidden overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(15,23,42,0.55)] md:block">
          <img
            src={hero.desktopImage}
            alt={hero.imageAlt}
            className="aspect-[16/7] w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/70 to-transparent" />
        </div>

        <ul className="relative mx-auto grid w-full max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-[0_25px_50px_-30px_rgba(15,23,42,0.45)] md:-mt-14 md:w-[calc(100%-3rem)] lg:grid-cols-4">
          {legacy.highlights.map((item, i) => {
            const Icon = highlightIcons[i];
            return (
              <li
                key={item}
                className="flex flex-col items-center gap-3 bg-white px-4 py-6 text-center md:flex-row md:px-6 md:text-left"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F0DE] text-gold">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold leading-snug text-slate-900 md:text-base">
                  {item}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ───────── Legacy & Vision ───────── */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-gold" />
                <span className="text-xs font-bold uppercase tracking-[3px] text-gold">
                  {legacy.eyebrow}
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
                {legacy.titleBeforeHighlight}{" "}
                <span className="italic text-gold">{legacy.titleHighlight}</span>
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-lg leading-8 text-slate-700 md:text-2xl md:leading-10">
              At{" "}
              <strong className="font-semibold text-slate-900">
                SS Prime Infra
              </strong>
              , {legacy.paragraphs[0]}
            </p>
            <p className="mt-6 leading-7 text-slate-600 md:text-base md:leading-8">
              {legacy.paragraphs[1]}
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-5">
              <div className="overflow-hidden rounded-2xl sm:col-span-3">
                <img
                  src={legacy.image}
                  alt={legacy.imageAlt}
                  className="h-full min-h-56 w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#D3B267] to-[#9a7229] p-6 text-white sm:col-span-2">
                <BadgeCheck size={36} aria-hidden="true" />
                <div className="mt-8">
                  <h3 className="text-xl font-bold leading-snug">
                    {legacy.badge.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/85">
                    {legacy.badge.description}
                  </p>
                  <p className="mt-5 border-t border-white/25 pt-4 text-xs font-bold uppercase tracking-[2px] text-white/90">
                    {legacy.badge.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── The SS Prime Difference (bento) ───────── */}
      <section className="bg-[#F7F0DE]/50 px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[3px] text-gold">
                {difference.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
                {difference.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-600 md:text-base">
              {difference.description}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
            <article className="relative flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-slate-950 p-8 text-white lg:row-span-2">
              <img
                src={hero.desktopImage}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 size-full object-cover opacity-35"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
              <div className="relative">
                <span className="text-6xl font-bold text-[#D3B267]/40">01</span>
                <span className="mt-4 flex size-12 items-center justify-center rounded-full bg-[#D3B267] text-slate-950">
                  <FirstIcon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-bold">{firstFeature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {firstFeature.description}
                </p>
              </div>
            </article>

            {otherFeatures.map((feature, i) => {
              const Icon = featureIcons[feature.type];
              return (
                <article
                  key={feature.title}
                  className={`group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_-30px_rgba(15,23,42,0.45)] ${
                    i === 2 ? "lg:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-[#F7F0DE] text-gold transition group-hover:bg-gold group-hover:text-white">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="text-4xl font-bold text-slate-200">
                      0{i + 2}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── Locations (tabs) ───────── */}
      <section
        id="locations"
        className="mx-auto w-full max-w-[1440px] scroll-mt-28 px-5 py-16 sm:px-8 md:py-24"
      >
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[3px] text-gold">
            {locations.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            {locations.title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
            {locations.description}
          </p>
        </div>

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
      </section>

      {/* ───────── CTA ───────── */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8 md:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#B68D37] via-[#D3B267] to-[#B68D37] px-6 py-12 text-center md:px-12 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border-[40px] border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full border-[36px] border-white/10"
          />
          <p className="relative text-xs font-bold uppercase tracking-[3px] text-slate-950/70">
            {legacy.badge.tagline}
          </p>
          <h2 className="relative mx-auto mt-3 max-w-2xl text-3xl font-bold text-slate-950 md:text-4xl">
            {contactPageData.enquiryLabel}
          </h2>
          <button
            type="button"
            onClick={() => setEnquiryOpen(true)}
            className="group relative mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {hero.consultationLabel}
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </main>
  );
}
