"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Copy, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { profile } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Magnetic } from "@/components/shared/magnetic";
import { isExternal, SocialIcon } from "@/components/icons/social-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", subject: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

/**
 * Frontend-only contact form: validates input, then opens the visitor's
 * email client with a pre-filled message (no backend required).
 */
export function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [copied, setCopied] = useState(false);

  const update = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    const subject = fields.subject.trim() || `Hello from ${fields.name}`;
    const body = `${fields.message}\n\n— ${fields.name} (${fields.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Opening your email app…", { description: "Your message is pre-filled and ready to send." });
    setFields(EMPTY);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy — please copy it manually.");
    }
  };

  const fieldClass =
    "h-12 rounded-xl bg-background/50 px-4 text-base backdrop-blur focus-visible:border-neon focus-visible:ring-neon/30 md:text-sm";

  return (
    <Section id="contact" className="pb-16">
      <SectionHeading
        index="09"
        eyebrow="Contact"
        title="Let's build something"
        highlight="extraordinary."
        description="Have a project in mind, a role to fill, or just want to say hi? My inbox is always open."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl glass p-6 sm:p-8">
            <motion.span
              aria-hidden
              className="absolute -top-16 -right-16 size-48 rounded-full bg-neon-2/20 blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <Sparkles className="mb-5 size-6 text-neon" />
            <h3 className="mb-2 text-2xl font-semibold">Open to opportunities</h3>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              I&apos;m open to software development and cybersecurity roles, internships and collaborations. I usually respond within 24 hours.
            </p>

            <div className="mb-3 flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-neon/10 text-neon">
                <Mail className="size-[18px]" />
              </span>
              <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate font-mono text-[13px] hover:text-neon sm:text-sm">
                {profile.email}
              </a>
              <Button variant="ghost" size="icon" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <Check className="text-neon-3" /> : <Copy />}
              </Button>
            </div>
            {profile.phone && (
              <div className="mb-3 flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-neon-3/10 text-neon-3">
                  <Phone className="size-[18px]" />
                </span>
                <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className="font-mono text-sm hover:text-neon">
                  {profile.phone}
                </a>
              </div>
            )}
            <div className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-neon-2/10 text-neon-2">
                <MapPin className="size-[18px]" />
              </span>
              <span className="text-sm">{profile.location}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {profile.socials.map((s) => (
              <a
                key={s.platform}
                href={s.href}
                target={isExternal(s.href) ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl glass p-4 transition hover:-translate-y-0.5 hover:border-neon/50"
              >
                <SocialIcon platform={s.platform} className="size-5 transition group-hover:text-neon" />
                <span className="text-sm font-medium">{s.label}</span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.1}>
          <form
            noValidate
            onSubmit={onSubmit}
            className="relative space-y-5 rounded-2xl glass p-6 sm:p-8"
            aria-label="Contact form"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-mono text-xs tracking-wider uppercase">
                  Name
                </Label>
                <Input
                  id="name"
                  autoComplete="name"
                  placeholder="Jane Doe"
                  value={fields.name}
                  onChange={update("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={fieldClass}
                />
                {errors.name && (
                  <p id="name-error" className="text-xs text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-mono text-xs tracking-wider uppercase">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jane@company.com"
                  value={fields.email}
                  onChange={update("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={fieldClass}
                />
                {errors.email && (
                  <p id="email-error" className="text-xs text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject" className="font-mono text-xs tracking-wider uppercase">
                Subject <span className="text-muted-foreground normal-case">(optional)</span>
              </Label>
              <Input
                id="subject"
                placeholder="Project inquiry"
                value={fields.subject}
                onChange={update("subject")}
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="font-mono text-xs tracking-wider uppercase">
                Message
              </Label>
              <Textarea
                id="message"
                rows={6}
                placeholder="Tell me about your project, timeline and goals…"
                value={fields.message}
                onChange={update("message")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="min-h-40 rounded-xl bg-background/50 px-4 py-3 text-base backdrop-blur focus-visible:border-neon focus-visible:ring-neon/30 md:text-sm"
                data-lenis-prevent
              />
              {errors.message && (
                <p id="message-error" className="text-xs text-destructive">
                  {errors.message}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="font-mono text-[11px] text-muted-foreground">
                Opens your email app — no data is stored.
              </p>
              <Magnetic>
                <Button
                  type="submit"
                  size="lg"
                  className="group h-12 rounded-full px-7 font-mono text-sm tracking-wider uppercase neon-glow"
                >
                  Send message
                  <Send className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>
              </Magnetic>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
