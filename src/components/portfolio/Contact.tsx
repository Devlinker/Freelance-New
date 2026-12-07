import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { budgets, projectTypes, site } from "@/lib/site";
import {
  buildEnquiry,
  CONTACT_COOLDOWN_MS,
  contactSchema,
  MIN_HUMAN_FILL_MS,
  submitWeb3Form,
  whatsappUrl,
  type ContactInput,
} from "@/lib/contact";
import { Magnetic, Reveal, SectionLabel, SplitWords } from "./motion";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<keyof ContactInput, string>>;
type SubmitState = {
  status: "idle" | "submitting" | "success" | "error";
  message: string;
};

const COOLDOWN_STORAGE_KEY = "devlinker_contact_last_sent";

const fieldCls =
  "peer w-full border-0 border-b border-border-strong bg-transparent px-0 pb-3 pt-7 text-base text-foreground outline-none transition-colors placeholder:text-transparent focus:border-primary focus-visible:outline-none";
const labelCls =
  "pointer-events-none absolute left-0 top-7 text-muted-foreground transition-all duration-300 peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs";

function Field({
  id,
  label,
  error,
  type = "text",
  autoComplete,
  required,
}: {
  id: keyof ContactInput;
  label: string;
  error?: string | undefined;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <input
        id={id}
        name={id}
        type={type}
        placeholder={label}
        autoComplete={autoComplete}
        className={fieldCls}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        required={required}
      />
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      {error && (
        <p id={`${id}-err`} className="mt-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function Choice({
  id,
  label,
  options,
  error,
}: {
  id: keyof ContactInput;
  label: string;
  options: string[];
  error?: string | undefined;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm text-muted-foreground">
        {label} <span className="text-primary">*</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={id} value={o} className="peer sr-only" />
            <span className="inline-block rounded-full border border-border-strong px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-foreground peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
              {o}
            </span>
          </label>
        ))}
      </div>
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </fieldset>
  );
}

function readCooldownTimestamp(): number {
  try {
    const raw = window.sessionStorage.getItem(COOLDOWN_STORAGE_KEY);
    return raw ? Number(raw) || 0 : 0;
  } catch {
    return 0;
  }
}

function writeCooldownTimestamp(ts: number) {
  try {
    window.sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(ts));
  } catch {
    // Ignore storage unavailability in private/SSR contexts.
  }
}

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle", message: "" });
  const openedAtRef = useRef<number>(Date.now());
  const lastSentAtRef = useRef<number>(0);
  const viaRef = useRef<"whatsapp" | "email">("whatsapp");

  const isSubmitting = submitState.status === "submitting";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = submitter?.value === "email" || submitter?.value === "whatsapp" ? submitter.value : viaRef.current;

    const fd = new FormData(form);
    // Honeypot trap: silently drop automated submissions that fill hidden fields.
    if (fd.get("botcheck")) {
      return;
    }

    const raw = Object.fromEntries(
      ["name", "email", "phone", "projectType", "budget", "message"].map((k) => [k, String(fd.get(k) ?? "")]),
    );
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof ContactInput;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      setSubmitState({ status: "idle", message: "" });
      return;
    }
    setErrors({});

    if (via === "whatsapp") {
      const url = whatsappUrl(site.whatsapp, buildEnquiry(parsed.data));
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    const now = Date.now();
    if (now - openedAtRef.current < MIN_HUMAN_FILL_MS) {
      setSubmitState({
        status: "error",
        message: "Please take a moment to review your details before sending.",
      });
      return;
    }

    const lastSent = Math.max(lastSentAtRef.current, readCooldownTimestamp());
    if (lastSent > 0 && now - lastSent < CONTACT_COOLDOWN_MS) {
      setSubmitState({
        status: "error",
        message: "Enquiry already sent recently. Please wait a few seconds before sending another.",
      });
      return;
    }

    setSubmitState({ status: "submitting", message: "" });
    const result = await submitWeb3Form(parsed.data, site.web3formsKey);

    if (result.ok) {
      const sentAt = Date.now();
      lastSentAtRef.current = sentAt;
      writeCooldownTimestamp(sentAt);
      openedAtRef.current = sentAt;
      form.reset();
      setSubmitState({ status: "success", message: result.message });
      return;
    }

    setSubmitState({ status: "error", message: result.message });
  };

  return (
    <section id="contact" className="relative overflow-hidden py-12 md:py-40">
      <div className="ambient-glow absolute -left-[20%] top-[20%] -z-10 size-[50vmax] opacity-60" aria-hidden />
      <div className="container-x">
        <SectionLabel index="08">Contact</SectionLabel>
        <h2 className="mt-8 font-display text-[clamp(3.2rem,10vw,5.5rem)] font-bold leading-[0.88]">
          <SplitWords text="Let's Build" /> 
          <br />
          <SplitWords text="Your Website." wordClassName="text-primary" baseDelay={0.15} />
        </h2>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-4">
            <Reveal>
              <p className="max-w-sm text-lg leading-relaxed text-muted-foreground">
                Have a project in mind? Share a few details and our team will get back to you within a day with next
                steps.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Magnetic>
                <Button variant="line" size="xl" asChild>
                  <a
                    href={whatsappUrl(site.whatsapp, "Hi! I'd like to discuss a project.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle /> Chat on WhatsApp
                  </a>
                </Button>
              </Magnetic>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="space-y-5 border-t border-border pt-8 text-sm">
                <li className="flex items-center gap-4">
                  <Mail className="size-4 text-primary" />
                  <a href={`mailto:${site.email}`} className="link-underline">
                    {site.email}
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="size-4 text-primary" />
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <MapPin className="size-4 text-primary" />
                  <span>{site.location}</span>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-8">
            <form
              onSubmit={onSubmit}
              noValidate
              className="space-y-10 rounded-3xl border border-border bg-surface p-6 md:p-10"
              aria-label="Project enquiry"
            >
              {/* Anti-spam honeypot field — must stay hidden from human users */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                style={{ display: "none" }}
              />

              <div className="grid gap-8 md:grid-cols-3">
                <Field id="name" label="Your name" autoComplete="name" error={errors.name} required />
                <Field id="email" label="Email" type="email" autoComplete="email" error={errors.email} required />
                <Field id="phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone} />
              </div>
              <Choice id="projectType" label="Project type" options={projectTypes} error={errors.projectType} />
              <Choice id="budget" label="Budget" options={budgets} error={errors.budget} />
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Message"
                  className={cn(fieldCls, "resize-none")}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-err" : undefined}
                />
                <label htmlFor="message" className={labelCls}>
                  Tell us about your project <span className="text-primary">*</span>
                </label>
                {errors.message && (
                  <p id="message-err" className="mt-2 text-xs text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>

              {(submitState.status === "success" || submitState.status === "error") && (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm",
                    submitState.status === "success"
                      ? "border-primary/40 bg-primary-soft text-foreground"
                      : "border-destructive/40 bg-destructive/10 text-destructive",
                  )}
                >
                  {submitState.status === "success" ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  ) : (
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  )}
                  <span>{submitState.message}</span>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    type="submit"
                    name="via"
                    value="whatsapp"
                    variant="hero"
                    size="xl"
                    disabled={isSubmitting}
                    onClick={() => {
                      viaRef.current = "whatsapp";
                    }}
                  >
                    Send via WhatsApp <ArrowUpRight />
                  </Button>
                  <Button
                    type="submit"
                    name="via"
                    value="email"
                    variant="line"
                    size="xl"
                    disabled={isSubmitting}
                    onClick={() => {
                      viaRef.current = "email";
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" /> Sending...
                      </>
                    ) : (
                      "Send via Email"
                    )}
                  </Button>
                </div>

                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5 text-primary" />
                  <span>Protected against spam · Direct encrypted delivery via Web3Forms.</span>
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
