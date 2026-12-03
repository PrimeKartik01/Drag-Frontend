import {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type ComponentType,
  type FormEvent,
} from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  User,
  X,
} from "lucide-react";
import { getProjects } from "@/api/api";
import type { Project } from "@/types/project";
import { ChevronDown } from "@/assets/icons/icons";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { submitEnquiry } from "../services/enquiry-service";
import logo from "@/assets/img/logo.webp";

import type {
  EnquiryFormData,
  EnquiryModalProps,
} from "../types/enquiry.types";

const initialFormData: EnquiryFormData = {
  name: "",
  email: "",
  mobile: "",
  project: "",
  city: "",
  budget: "",
};

const getBudgetForPrice = (price: string | null | undefined): string => {
  const value = Number(price);
  if (!Number.isFinite(value) || value <= 0) return "";
  if (value < 50_00_000) return "Below 50 Lakh";
  if (value < 70_00_000) return "50-70 Lakh";
  if (value < 1_00_00_000) return "70 Lakh-1 Crore";
  if (value < 2_00_00_000) return "1-2 Crore";
  return "Above 2 Crore";
};

type IconType = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

const fieldBase =
  "h-11 w-full rounded-xl border bg-slate-50 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-gold focus:bg-white focus:ring-4 focus:ring-gold/15";

interface DropdownFieldProps {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  options: string[];
  onChange: (value: string) => void;
  icon: IconType;
}

function DropdownField({
  id,
  label,
  value,
  placeholder,
  options,
  onChange,
  icon: Icon,
}: DropdownFieldProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            id={id}
            type="button"
            aria-label={label}
            className={`relative justify-between border-slate-200 font-normal shadow-none hover:bg-slate-50 aria-expanded:border-gold aria-expanded:bg-white aria-expanded:ring-4 aria-expanded:ring-gold/15 ${fieldBase}`}
          />
        }
      >
        <Icon
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <span className={`truncate ${value ? "text-slate-900" : "text-slate-400"}`}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`size-4 shrink-0 text-slate-400 transition ${open ? "rotate-180" : ""}`}
        />
      </PopoverTrigger>

      <PopoverContent
        className="w-(--anchor-width) min-w-[220px] rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-slate-200"
        align="start"
        sideOffset={6}
      >
        <Command>
          <CommandInput placeholder={`Search ${label.toLowerCase()}...`} />
          <CommandList>
            <CommandEmpty>No {label.toLowerCase()} found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option}
                  value={option}
                  onSelect={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={option === value ? "font-semibold text-gold" : ""}
                >
                  {option}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

interface TextFieldProps {
  id: string;
  name: keyof EnquiryFormData;
  label: string;
  type?: string;
  value: string;
  placeholder: string;
  icon: IconType;
  autoComplete?: string;
  pattern?: string;
  maxLength?: number;
  inputMode?: "text" | "tel" | "email";
  error?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function TextField({
  id,
  label,
  icon: Icon,
  error,
  type = "text",
  ...inputProps
}: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-slate-700">
        {label}
      </label>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <input
          id={id}
          type={type}
          required
          aria-invalid={Boolean(error)}
          className={`${fieldBase} ${
            error ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : "border-slate-200"
          }`}
          {...inputProps}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

interface Props extends EnquiryModalProps {
  onSuccess?: () => void;
}

export default function EnquiryModal({
  open,
  onClose,
  projectId,
  projectName,
  projectMinPrice,
  onSuccess,
}: Props) {
  const [formData, setFormData] = useState<EnquiryFormData>(() => ({
    ...initialFormData,
    project: projectName ?? "",
    budget: getBudgetForPrice(projectMinPrice),
  }));
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({
    email: "",
    mobile: "",
  });
  const [success, setSuccess] = useState(false);

  const handleClose = useCallback(() => {
    if (loading) return;

    setFormData({
      ...initialFormData,
      project: projectName ?? "",
      budget: getBudgetForPrice(projectMinPrice),
    });
    setError("");
    setFieldErrors({ email: "", mobile: "" });
    setSuccess(false);
    onClose();
  }, [loading, onClose, projectName, projectMinPrice]);

  useEffect(() => {
    if (!open) return;

    setFormData({
      ...initialFormData,
      project: projectName ?? "",
      budget: getBudgetForPrice(projectMinPrice),
    });
  }, [open, projectName, projectMinPrice]);

  useEffect(() => {
    if (!open) return;

    getProjects()
      .then((response) => {
        if (response.success) setProjects(response.data);
      })
      .catch((projectError) => {
        console.error("Failed to load projects:", projectError);
      });
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow === "hidden" ? "" : previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !loading) {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, loading, handleClose]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const nextValue =
      name === "mobile" ? value.replace(/\D/g, "").slice(0, 10) : value;

    setFormData((previous) => ({
      ...previous,
      [name]: nextValue,
    }));

    setFieldErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const handleProjectChange = (value: string) => {
    const selectedProject = projects.find(
      (project) =>
        project.name === value ||
        (projectId != null &&
          value === projectName &&
          project.id === projectId),
    );

    setFormData((previous) => ({
      ...previous,
      project: value,
      city: selectedProject?.city?.name ?? previous.city,
      budget: getBudgetForPrice(
        selectedProject?.min_price ??
          (value === projectName ? projectMinPrice : null),
      ),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({ email: "", mobile: "" });
    setError("");

    if (!formData.project) {
      setError("Please select a project.");
      return;
    }

    try {
      setLoading(true);

      // Always send the selected project's city (and budget from its price),
      // including when the form was opened with a project pre-filled.
      const selectedProject =
        projects.find((project) => project.name === formData.project) ??
        (projectId != null && formData.project === projectName
          ? projects.find((project) => project.id === projectId)
          : undefined);

      const response = await submitEnquiry({
        ...formData,
        city: selectedProject
          ? (selectedProject.city?.name ?? "")
          : formData.city,
        budget:
          formData.budget || getBudgetForPrice(selectedProject?.min_price),
      });
      if (!response.success) {
        setError(
          response.message ||
            "Unable to submit your enquiry. Please try again.",
        );
        return;
      }

      setSuccess(true);
      onSuccess?.();
    } catch (submitError) {
      if (
        axios.isAxiosError(submitError) &&
        submitError.response?.status === 422
      ) {
        const errors = submitError.response.data.errors || {};

        setFieldErrors({
          email: errors.email?.[0] || "",
          mobile: errors.mobile?.[0] || "",
        });
      } else {
        setError("Unable to submit your enquiry. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  const labelClassName = "mb-1.5 block text-xs font-semibold text-slate-700";

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        className="relative flex max-h-[92vh] w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)] md:max-w-4xl"
      >
        <button
          type="button"
          onClick={handleClose}
          disabled={loading}
          aria-label="Close enquiry form"
          className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-50 md:bg-slate-100 md:text-slate-500 md:hover:bg-slate-200 md:hover:text-slate-900"
        >
          <X className="size-4" />
        </button>

        {/* Left image panel — desktop only */}
        <aside className="relative hidden w-2/5 shrink-0 md:block">
          <img
            src="/img/about/about.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/30" />
          <img
            src={logo}
            alt="SS Prime Infra"
            className="absolute left-5 top-5 h-14 object-contain drop-shadow-lg"
          />
          <div className="absolute inset-x-6 bottom-7 text-white">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#D3B267]">
              # Build Trust Yes We Do
            </p>
            <p className="mt-3 text-2xl font-bold leading-snug">
              Find Your Perfect Property
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
              {[
                "100% Legal & RERA Approved",
                "Direct Developer Rates",
                "Guided Site Visits",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-[#D3B267]" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Right: header + form */}
        <div className="min-w-0 flex-1 overflow-y-auto">
          {/* Mobile header strip */}
          <div className="flex items-center gap-3 bg-slate-950 px-5 py-4 md:hidden">
            <img src={logo} alt="SS Prime Infra" className="h-12 object-contain" />
            <p className="text-sm font-medium text-[#D3B267]">
              # Build Trust Yes We Do
            </p>
          </div>

          {success ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center px-6 py-12 text-center md:px-10">
              <span className="flex size-16 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/50">
                <CheckCircle2 className="size-8 text-emerald-600" />
              </span>
              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Enquiry Submitted!
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Your enquiry has been submitted successfully. Our team will
                contact you shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-8 w-full max-w-xs rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-5 sm:p-7 md:p-9">
              <div className="mb-6 md:pr-10">
                <p className="text-xs font-bold uppercase tracking-[3px] text-gold">
                  Enquire Now
                </p>
                <h2
                  id="enquiry-title"
                  className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl"
                >
                  {projectName ? (
                    <>
                      Interested in{" "}
                      <span className="text-gold">{projectName}</span>?
                    </>
                  ) : (
                    "Get Expert Advice"
                  )}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Share your details and our team will get in touch with you.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  id="enquiry-name"
                  name="name"
                  label="Full Name"
                  icon={User}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                />

                <TextField
                  id="enquiry-mobile"
                  name="mobile"
                  type="tel"
                  label="Mobile Number"
                  icon={Phone}
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  inputMode="tel"
                  autoComplete="tel"
                  error={fieldErrors.mobile}
                />

                <div className="sm:col-span-2">
                  <TextField
                    id="enquiry-email"
                    name="email"
                    type="email"
                    label="Email Address"
                    icon={Mail}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    inputMode="email"
                    autoComplete="email"
                    error={fieldErrors.email}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="enquiry-project" className={labelClassName}>
                    Project
                  </label>
                  <DropdownField
                    id="enquiry-project"
                    icon={Building2}
                    label="Interested project"
                    value={formData.project}
                    placeholder="Select project"
                    options={[
                      ...new Set([
                        ...(projectName ? [projectName] : []),
                        ...projects.map((project) => project.name),
                      ]),
                    ]}
                    onChange={handleProjectChange}
                  />
                  <input type="hidden" name="project" value={formData.project} />
                </div>

              </div>

              {error && (
                <p
                  className="mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(182,141,55,0.8)] transition hover:bg-gold-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Enquire Now
                    <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <Phone className="size-3.5 text-gold" aria-hidden />
                Prefer to talk?{" "}
                <a
                  href="tel:+919236079765"
                  className="font-semibold text-slate-900 hover:text-gold"
                >
                  +91 92360 79765
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
