"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Check,
  Copy,
  Download,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  RotateCcw,
  Send,
} from "lucide-react";
import { INIS_CRAFT, PROFILE, type SocialLink } from "@/data/portfolio";

const INQUIRY_TYPES = [
  "Fashion Tech Internship",
  "3D CLO/CAD Freelance",
  "Textile R&D Collaboration",
  "Custom Brand Order",
] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];
type CopyStatus = "idle" | "copied" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function renderSocialIcon(kind: SocialLink["kind"]) {
  switch (kind) {
    case "instagram":
      return <Instagram className="h-4 w-4 text-accent-blush" aria-hidden="true" />;
    case "linkedin":
      return <Linkedin className="h-4 w-4 text-accent-cyan" aria-hidden="true" />;
    case "behance":
      return <Briefcase className="h-4 w-4 text-accent-cobalt" aria-hidden="true" />;
    case "email":
      return <Mail className="h-4 w-4 text-ivory" aria-hidden="true" />;
  }
}

async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  const textarea = document.createElement("textarea");
  try {
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    if (textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
  }
}

export function ContactAct() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<InquiryType>(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    inquiryType: InquiryType;
    message: string;
  } | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const isPlaceholderResume = PROFILE.resumeUrl
    .toLowerCase()
    .includes("placeholder");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const sanitizedName = name.replace(/[\r\n]+/g, " ").trim();
    if (sanitizedName.length < 2) {
      next.name = "Please enter your name or studio name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please include a brief note (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const sanitizedName = name.replace(/[\r\n]+/g, " ").trim().slice(0, 120);
    const sanitizedEmail = email.replace(/[\r\n]+/g, "").trim().slice(0, 254);
    const boundedMessage = message.trim().slice(0, 1200);

    setErrors({});
    setCopyStatus("idle");
    setSubmittedPayload({
      name: sanitizedName,
      email: sanitizedEmail,
      inquiryType,
      message: boundedMessage,
    });
  };

  const formattedInquiryText = submittedPayload
    ? [
        `To: ${PROFILE.email}`,
        `Subject: [${submittedPayload.inquiryType}] Inquiry from ${submittedPayload.name}`,
        "",
        `Name: ${submittedPayload.name}`,
        `Reply Email: ${submittedPayload.email}`,
        `Inquiry Type: ${submittedPayload.inquiryType}`,
        "",
        submittedPayload.message,
      ].join("\n")
    : "";

  const mailtoSubject = submittedPayload
    ? `[${submittedPayload.inquiryType}] Inquiry from ${submittedPayload.name.replace(/[\r\n]+/g, " ")}`
    : "";

  const mailtoHref = submittedPayload
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        mailtoSubject
      )}&body=${encodeURIComponent(
        `Name: ${submittedPayload.name}\nEmail: ${submittedPayload.email}\nInquiry Type: ${submittedPayload.inquiryType}\n\n${submittedPayload.message}`
      )}`
    : `mailto:${PROFILE.email}`;

  const handleCopyInquiry = async () => {
    if (!formattedInquiryText) return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    const ok = await copyTextSafely(formattedInquiryText);
    setCopyStatus(ok ? "copied" : "error");
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus("idle");
      copyTimerRef.current = null;
    }, 2600);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 border-t border-white/10 pt-24 pb-12 sm:pt-32"
    >
      {/* Soft darkened backdrop scrim for >= 4.5:1 text contrast over final floral-couture frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/88 to-obsidian backdrop-blur-[2px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div data-reveal="" className="max-w-3xl opacity-100">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-accent-cobalt/40 bg-accent-cobalt/15 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/90">
              05 Contact {"//"} Commission &amp; Studio
            </span>
          </div>

          <h2
            id="contact-heading"
            className="mt-5 font-display text-4xl font-semibold tracking-tight text-ivory sm:text-6xl"
          >
            Engineered for Runway, Studio &amp; Craft.
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            {PROFILE.bio}
          </p>
        </div>

        {/* Main 2-Column Closing Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Education & Direct Links */}
          <div className="space-y-6 lg:col-span-5">
            {/* Education & Credentials Card */}
            <div
              data-reveal=""
              className="glass-card rounded-3xl bg-obsidian/75 p-6 opacity-100 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-accent-cyan/35 bg-accent-cyan/10 text-accent-cyan">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan">
                    Academic Credentials
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-ivory">
                    {PROFILE.education.degree}
                  </h3>
                </div>
              </div>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                    Institute
                  </dt>
                  <dd className="text-right font-medium text-ivory">
                    {PROFILE.education.institution}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Cohort
                  </dt>
                  <dd className="font-medium text-ivory">
                    {PROFILE.education.graduationYear}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Location
                  </dt>
                  <dd className="font-medium text-ivory">
                    {PROFILE.education.location}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-white/10 pt-5">
                <a
                  href={PROFILE.resumeUrl}
                  download
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-accent-cyan/45 bg-accent-cyan/15 px-5 py-3 text-sm font-semibold text-ivory transition-all hover:bg-accent-cyan hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </a>
                {isPlaceholderResume && (
                  <p className="mt-2.5 text-center font-mono text-[11px] text-muted">
                    Placeholder PDF path active — swap{" "}
                    <code className="text-ivory/80">PROFILE.resumeUrl</code> in{" "}
                    <code className="text-ivory/80">src/data/portfolio.ts</code>
                  </p>
                )}
              </div>
            </div>

            {/* Direct Channels & Social Links */}
            <div
              data-reveal=""
              className="glass-card rounded-3xl bg-obsidian/75 p-6 opacity-100 sm:p-7"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-blush">
                Direct Channels
              </p>

              <div className="mt-4 space-y-2.5">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                  >
                    <div className="flex items-center gap-3">
                      {renderSocialIcon(social.kind)}
                      <div>
                        <p className="text-sm font-medium text-ivory">
                          {social.label}
                        </p>
                        <p className="font-mono text-xs text-muted">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ivory"
                      aria-hidden="true"
                    />
                  </a>
                ))}

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-accent-cyan/40 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                >
                  <div className="flex items-center gap-3">
                    <Mail
                      className="h-4 w-4 text-accent-cyan"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-ivory">
                        Direct Email
                      </p>
                      <p className="font-mono text-xs text-muted">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ivory"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Internship / Collaboration Inquiry Form */}
          <div
            data-reveal=""
            className="glass-card rounded-3xl bg-obsidian/75 p-6 opacity-100 sm:p-8 lg:col-span-7"
          >
            <div className="border-b border-white/10 pb-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan">
                Commission &amp; Hiring Inquiry
              </p>
              <h3 className="mt-1.5 font-display text-3xl font-semibold text-ivory">
                Start a Conversation
              </h3>
              <p className="mt-1.5 text-sm text-ivory/75">
                Available for Fashion Tech internships, 3D CLO/Optitex
                sampling, textile R&amp;D, and custom {INIS_CRAFT.brandName}{" "}
                commissions.
              </p>
            </div>

            {submittedPayload ? (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl border border-accent-cyan/35 bg-accent-cyan/10 p-5">
                  <div className="flex items-center gap-2.5 text-accent-cyan">
                    <Check className="h-5 w-5" aria-hidden="true" />
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em]">
                      Inquiry Ready to Dispatch
                    </h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/85">
                    This static portfolio does not transmit emails silently in
                    the background. Launch your email client pre-filled below or
                    copy the formatted message in one click.
                  </p>
                </div>

                <pre className="whitespace-pre-wrap rounded-2xl border border-white/10 bg-obsidian/90 p-4 font-mono text-xs leading-relaxed text-ivory/90">
                  {formattedInquiryText}
                </pre>

                {copyStatus === "error" && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="inline-flex items-center gap-1.5 text-xs text-accent-blush"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Clipboard access was blocked. Please select and copy the
                      inquiry text above manually.
                    </span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-cyan px-6 py-3 text-sm font-semibold text-obsidian transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-ivory transition-colors hover:border-accent-cyan/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                  >
                    {copyStatus === "copied" ? (
                      <>
                        <Check
                          className="h-4 w-4 text-accent-cyan"
                          aria-hidden="true"
                        />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Inquiry</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCopyStatus("idle");
                      setSubmittedPayload(null);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-3 text-xs font-mono uppercase tracking-wider text-muted transition-colors hover:text-ivory"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/80"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      placeholder="Aarav Mehta / Atelier Studio"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-ivory placeholder:text-muted focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs text-accent-blush"
                      >
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/80"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      placeholder="you@studio.com"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-ivory placeholder:text-muted focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs text-accent-blush"
                      >
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/80">
                    Inquiry Focus
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => {
                      const active = inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setInquiryType(type)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                            active
                              ? "border-accent-cyan bg-accent-cyan/20 text-ivory"
                              : "border-white/15 bg-white/5 text-ivory/75 hover:border-white/30"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/80"
                  >
                    Project / Role Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={1200}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors({ ...errors, message: undefined });
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    placeholder="Share role timeline, 3D sampling requirements, or textile collaboration scope..."
                    className="mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-ivory placeholder:text-muted focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs text-accent-blush"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-mono text-[11px] text-muted">
                    Prepares a formatted email &amp; clipboard payload — zero
                    hidden tracking.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-obsidian transition-all hover:bg-accent-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Full Portfolio Footer */}
        <footer className="mt-20 border-t border-white/10 pt-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-ivory">
                {PROFILE.monogram} — {PROFILE.heroTitle}
              </p>
              <p className="mt-1.5 text-xs text-muted">
                Engineered Couture &amp; Tactile Craft — All project data
                editable in{" "}
                <code className="font-mono text-ivory/80">
                  src/data/portfolio.ts
                </code>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-muted">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  {social.label}
                </a>
              ))}
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition-colors hover:text-accent-cyan"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/5 pt-5 font-mono text-[11px] text-muted sm:flex-row">
            <span>
              &copy; {new Date().getFullYear()} {PROFILE.monogram} &bull;{" "}
              {INIS_CRAFT.brandName} ({INIS_CRAFT.handle})
            </span>
            <span>{INIS_CRAFT.orderNotice}</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
