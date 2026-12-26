import { useEffect, useState } from "react";
import {
  Building2,
  ChevronRight,
  Home,
  Info,
  Mail,
  Menu,
  Phone,
  PhoneCall,
  BriefcaseBusiness,
  Newspaper,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { contactPageData } from "@/data/contact";
import mobilelogo from "@/assets/img/mobilelogo.svg";
import ProjectsMegaMenu from "./projects-mega-menu";
import EnquiryModal from "./enquiry/components/enquiry-modal";
import { useEnquiryPopup } from "./enquiry/hooks/use-enquiry-popup";
import { Button } from "../../@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../@/components/ui/sheet";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    isOpen: enquiryOpen,
    openPopup,
    closePopup,
    markAsSubmitted,
  } = useEnquiryPopup();
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Blogs", href: "/blogs" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
  ];

  const mobileIcons: Record<string, typeof Home> = {
    Home,
    Projects: Building2,
    Blogs: Newspaper,
    About: Info,
    Contact: PhoneCall,
    Careers: BriefcaseBusiness,
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : href.startsWith("/") && pathname.startsWith(href);

  return (
    <header
      className={`fixed left-0 top-0 z-50 mx-auto w-full left-1/2 -translate-x-1/2 px-3 pt-2 md:px-6 max-w-[1522px] transition-all duration-300`}
    >
      <div
        className={`flex h-20 w-full items-center justify-between md:px-10 md:py-4 rounded-3xl  ${
          scrolled
            ? "bg-gray-800/80 shadow-lg backdrop-blur-md"
            : ""
        }`}
      >
        {/* Logo */}
        <a href="/" className="inline-flex items-center max-md:h-12 w-22">
          <img
            src={mobilelogo}
            alt="SS PRIME"
            className=" w-full h-full object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex ">
          {navLinks.map((link) =>
            link.label === "Projects" ? (
              <ProjectsMegaMenu key={link.label} />
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white transition hover:text-white/70"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <Button
          onClick={openPopup}
          className="rounded-xl bg-gold text-white hover:bg-gold-100 hidden md:block"
        >
          Enquire Now
        </Button>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="text-white hover:bg-white/10 hover:text-white"
                />
              }
            >
              <Menu className="size-6" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="group w-[85%] gap-0 overflow-hidden border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-0 text-white sm:max-w-sm"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[#D3B267]/20 blur-3xl"
              />

              <SheetHeader className="relative border-b border-white/10 px-6 pb-4 pt-5">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <a href="/" className="inline-flex w-fit items-center">
                  <img
                    src={mobilelogo}
                    alt="SS PRIME"
                    className="h-14 w-auto object-contain"
                  />
                </a>
              </SheetHeader>

              <nav className="relative flex-1 overflow-y-auto px-4 py-6">
                <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[3px] text-white/40">
                  Menu
                </p>
                <ul className="space-y-1">
                  {navLinks.map((link, index) => {
                    const Icon = mobileIcons[link.label] ?? Home;
                    const active = isActive(link.href);
                    return (
                      <li
                        key={link.label}
                        style={{ transitionDelay: `${120 + index * 60}ms` }}
                        className="transition-[opacity,translate] duration-500 ease-out group-data-starting-style:translate-x-8 group-data-starting-style:opacity-0"
                      >
                        <a
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`group/link relative flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium transition-colors ${
                            active
                              ? "bg-white/[0.07] text-white"
                              : "text-white/70 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {active && (
                            <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-[#D3B267]" />
                          )}
                          <span
                            className={`flex size-9 items-center justify-center rounded-lg transition-colors ${
                              active
                                ? "bg-[#D3B267] text-slate-950"
                                : "bg-white/5 text-[#D3B267] group-hover/link:bg-white/10"
                            }`}
                          >
                            <Icon className="size-4" />
                          </span>
                          <span className="flex-1">{link.label}</span>
                          <ChevronRight className="size-4 text-white/30 transition-transform group-hover/link:translate-x-0.5 group-hover/link:text-white/60" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div
                style={{ transitionDelay: `${120 + navLinks.length * 60}ms` }}
                className="relative space-y-4 border-t border-white/10 px-6 py-6 transition-[opacity,translate] duration-500 ease-out group-data-starting-style:translate-y-4 group-data-starting-style:opacity-0"
              >
                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openPopup();
                  }}
                  className="h-12 w-full rounded-xl bg-gold text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(182,141,55,0.9)] hover:bg-gold-100"
                >
                  Enquire Now
                </Button>

                <div className="space-y-2.5 text-sm">
                  <a
                    href={contactPageData.getInTouch.cards[0].href ?? "tel:+919236079765"}
                    className="flex items-center gap-3 text-white/70 transition hover:text-white"
                  >
                    <Phone className="size-4 text-[#D3B267]" />
                    {contactPageData.getInTouch.cards[0].value}
                  </a>
                  <a
                    href={contactPageData.email.href}
                    className="flex items-center gap-3 text-white/70 transition hover:text-white"
                  >
                    <Mail className="size-4 text-[#D3B267]" />
                    {contactPageData.email.address}
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <EnquiryModal
        open={enquiryOpen}
        onClose={closePopup}
        onSuccess={markAsSubmitted}
      />
    </header>
  );
}

export default Header;
