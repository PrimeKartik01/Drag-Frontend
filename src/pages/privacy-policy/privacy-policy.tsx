import { Link } from "react-router-dom";
import {
  ChevronRight,
  Cookie,
  Home,
  Mail,
  Phone,
  RefreshCw,
  Settings,
  Share2,
  ShieldCheck,
  User,
} from "lucide-react";

import Header from "../../components/header";
import { contactPageData } from "@/data/contact";

const sections = [
  {
    icon: User,
    title: "Information We Collect",
    body: "We may collect personal information such as your name, email address, phone number, and property preferences when you fill out a form, enquire about a project, or interact with our website.",
  },
  {
    icon: Settings,
    title: "How We Use Your Information",
    body: "Your information helps us to: respond to your enquiries, provide project details, improve our services, and keep you updated with the latest offers and news.",
  },
  {
    icon: ShieldCheck,
    title: "Data Security",
    body: "We implement appropriate security measures to protect your personal data from unauthorized access, alteration, disclosure, or destruction.",
  },
  {
    icon: Share2,
    title: "Sharing Your Information",
    body: "We do not sell, trade, or rent your personal information to third parties. We may share your data with trusted partners only when necessary to provide our services (e.g., CRM, communication tools), and they are bound by confidentiality.",
  },
  {
    icon: Cookie,
    title: "Cookies",
    body: "Our website may use cookies to enhance your browsing experience, analyze website usage, and personalise content. You can manage cookie preferences through your browser settings.",
  },
  {
    icon: RefreshCw,
    title: "Your Rights",
    body: "You have the right to access, correct, or delete your personal information. You can also opt out of receiving marketing communications from us at any time.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#FFFDF9]">
      <Header />

      {/* ───────── Hero ───────── */}
      <section className="relative flex min-h-[300px] items-end overflow-hidden bg-slate-950 px-5 pb-10 pt-32 md:min-h-[360px] md:px-8 md:pb-12">
        <img
          src="/img/banner_images/sspi_website_banner_1.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/30" />
        <div className="relative mx-auto w-full max-w-[1440px]">
          <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
            Privacy Policy
          </h1>
          <nav aria-label="Breadcrumb" className="mt-4 flex items-center gap-2 text-sm text-slate-300">
            <Home size={15} aria-hidden="true" />
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" className="text-slate-500" />
            <span className="font-semibold text-[#D3B267]">Privacy Policy</span>
          </nav>
        </div>
      </section>

      {/* ───────── Content ───────── */}
      <section className=" w-full px-5 py-12 sm:px-8 md:py-16 ">
        <p className="leading-7 text-slate-600 md:text-base">
          At <strong className="font-semibold text-slate-900">SS Prime Infra</strong>
          , we value your privacy and are committed to protecting your
          personal information. This Privacy Policy explains how we collect,
          use, and safeguard your data when you visit our website or interact
          with us.
        </p>

        <div className="mt-10 space-y-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <article key={section.title} className="flex gap-5 border p-2 rounded-lg border-2 border-[#F7F0DE] bg-[#FFFDF9] px-5 py-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#F7F0DE] text-gold">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 md:text-xl">
                    {section.title}
                  </h2>
                  <p className="mt-1.5 leading-7 text-slate-600">
                    {section.body}
                  </p>
                </div>
              </article>
            );
          })}

          <article className="flex gap-5 border p-2 rounded-lg border-2 border-[#F7F0DE] bg-[#FFFDF9] px-5 py-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#F7F0DE] text-gold">
              <Mail size={20} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900 md:text-xl">
                Contact Us
              </h2>
              <p className="mt-1.5 leading-7 text-slate-600">
                If you have any questions or concerns about our Privacy
                Policy, please contact us at:
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <a
                  href={contactPageData.email.href}
                  className="flex items-center gap-2 font-semibold text-slate-900 transition hover:text-gold"
                >
                  <Mail size={16} className="text-gold" aria-hidden="true" />
                  {contactPageData.email.address}
                </a>
                <span className="hidden text-slate-300 sm:inline">|</span>
                <a
                  href={contactPageData.offices[0].phoneHref}
                  className="flex items-center gap-2 font-semibold text-slate-900 transition hover:text-gold"
                >
                  <Phone size={16} className="text-gold" aria-hidden="true" />
                  {contactPageData.offices[0].phone}
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ───────── Trust banner ───────── */}
      <section className=" w-full  px-5 pb-12 sm:px-8 md:pb-16">
        <div className="flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#F7F0DE] px-6 py-6 text-center md:flex-row md:px-10 md:text-left">
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold text-white">
              <ShieldCheck size={18} aria-hidden="true" />
            </span>
            <p className="text-sm font-medium text-slate-800 md:text-base">
              Your trust matters to us. We are committed to maintaining the
              highest standards of privacy and data protection.
            </p>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden h-8 w-px bg-gold/30 md:block" />
            <p className="whitespace-nowrap text-base font-semibold italic text-gold">
              Building Trust, Not Just Homes
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
