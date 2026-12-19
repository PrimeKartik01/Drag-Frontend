import { useState } from "react";
import {
  ArrowRight,
  Car,
  Eye,
  Quote,
  Handshake,
  IndianRupee,
  MapPin,
  MessagesSquare,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

import Header from "../../components/header";
import EnquiryModal from "../../components/enquiry/components/enquiry-modal";
import OfficeLocations from "../../components/office-locations";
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
  const { hero, legacy, story, vision, difference, locations } = aboutPageData;
  const [firstFeature, ...otherFeatures] = difference.features;
  const FirstIcon = featureIcons[firstFeature.type];

  return (
    <main className="min-h-screen bg-[#FFFDF9]">
      <Header />

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-slate-950 px-5 pb-28 pt-36 text-center sm:px-8 md:pb-36 md:pt-44">
        {/* Background photo: portrait crop on mobile, wide crop from md up */}
        <picture>
          <source media="(min-width: 768px)" srcSet={hero.desktopImage} />
          <img
            src={hero.mobileImage}
            alt={hero.imageAlt}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover opacity-60 md:opacity-75"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-950/45 to-slate-950/90 md:from-slate-950/55 md:via-slate-950/35 md:to-slate-950/70"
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
      <section className="relative z-10 mx-auto -mt-16 w-full max-w-[1440px] px-5 sm:px-8">

        <ul className="relative mx-auto grid w-full max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-[0_25px_50px_-30px_rgba(15,23,42,0.45)] md:w-[calc(100%-3rem)] lg:grid-cols-4">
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

      {/* ───────── Who We Are ───────── */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[3px] text-gold">
              <span className="h-[2px] w-10 bg-gold" />
              {story.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-950 md:text-5xl">
              {story.titleBeforeHighlight}{" "}
              <span className="text-gold">{story.titleHighlight}</span>
            </h2>

            <figure className="relative mt-8 rounded-2xl border-l-4 border-gold bg-[#F7F0DE]/60 py-6 pl-14 pr-6">
              <Quote
                size={28}
                aria-hidden="true"
                className="absolute left-4 top-6 text-gold/60"
              />
              <blockquote className="text-base font-medium italic leading-7 text-slate-800 md:text-lg md:leading-8">
                {story.quote}
              </blockquote>
              <figcaption className="mt-3 text-xs font-semibold uppercase tracking-widest text-gold">
                Team SS Prime Infra
              </figcaption>
            </figure>

            {story.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-6 text-sm leading-7 text-slate-600 md:text-base md:leading-8"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(15,23,42,0.45)]">
              <img
                src={story.image}
                alt={story.imageAlt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl sm:left-auto sm:right-8 sm:max-w-xs">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#F7F0DE] text-gold">
                <ShieldCheck size={22} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-950">
                  {legacy.badge.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {legacy.badge.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Our Vision ───────── */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-16 text-white sm:px-8 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(211,178,103,0.18),transparent_60%)]"
        />
        <div className="relative mx-auto w-full max-w-[1440px]">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D3B267]/30 bg-[#D3B267]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[3px] text-[#D3B267]">
              <Eye size={14} aria-hidden="true" />
              {vision.eyebrow}
            </span>
            <p className="mt-6 text-2xl font-semibold leading-snug md:text-4xl md:leading-tight">
              {vision.statementBeforeHighlight}{" "}
              <span className="bg-gradient-to-r from-[#F3DFA6] via-[#D3B267] to-[#B68D37] bg-clip-text text-transparent">
                {vision.statementHighlight}
              </span>
            </p>
          </div>

          <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
            {vision.pillars.map((pillar, i) => (
              <li
                key={pillar.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:border-[#D3B267]/40 hover:bg-white/[0.07]"
              >
                <span className="text-4xl font-bold text-[#D3B267]/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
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

        <OfficeLocations />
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
