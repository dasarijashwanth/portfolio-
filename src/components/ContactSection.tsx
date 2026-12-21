"use client";
import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { useToast } from "@astryxdesign/core/Toast";
import { profile, socialLinks, type SocialLink } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";
import BrandMark from "@/components/BrandMark";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  if (id === "linkedin") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (id === "github") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    );
  }
  if (id === "profile") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <circle cx="9" cy="11" r="2.2" />
        <path d="M5.5 17c.6-1.8 2-2.6 3.5-2.6s2.9.8 3.5 2.6" />
        <path d="M14.5 9.5h4M14.5 13h4" />
      </svg>
    );
  }
  if (id === "gdg") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 9l-5 3 5 3" />
        <path d="M16 9l5 3-5 3" />
        <path d="M13.5 6l-3 12" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ContactSection() {
  const showToast = useToast();
  const { tokens } = useProFinish();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast({ body: label, type: "info", uniqueID: "clipboard-copy" });
    } catch {
      showToast({ body: value, type: "info", uniqueID: "clipboard-copy" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatusMsg({ ok: false, text: "Please fill in your name, email, and message." });
      return;
    }

    setSending(true);
    setStatusMsg(null);

    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_nmqgw5a",
          template_id: "template_1vykt3k",
          user_id: "o0KiwX8aSnZJxx_6S",
          template_params: {
            user_name: name.trim(),
            user_email: email.trim(),
            subject: subject.trim() || "Portfolio Inquiry",
            message: message.trim(),
          },
        }),
      });

      if (!res.ok) {
        throw new Error(`Status ${res.status}`);
      }

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setStatusMsg({ ok: true, text: "Message sent! Thanks for reaching out — I'll reply soon." });
      showToast({ body: "Message sent!", type: "info", uniqueID: "contact-sent" });
    } catch {
      setStatusMsg({
        ok: false,
        text: `Could not send automatically. Please email ${profile.email} directly.`,
      });
      showToast({ body: "Message failed to send — try direct email", type: "info", uniqueID: "contact-err" });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section id="contact" className="mx-auto max-w-[1160px] px-4 pb-8 pt-20 sm:px-7 md:pt-24">
        <div>
          <p className="text-[13px] font-semibold tracking-wide" style={{ color: tokens.accent }}>
            Connect
          </p>
          <h2 className="apple-metallic-text mt-2 font-display text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.03] tracking-[-0.03em]">
            Let&apos;s Build What&apos;s Next.
          </h2>
          <p className="mt-3 max-w-[600px] text-[var(--color-text-secondary)]">
            Reach out directly by email, send a message below, or connect on any profile.
          </p>
        </div>

        {/* Direct Email & Location */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card padding={5} elevation="low">
            <div className="flex items-center justify-between gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex min-w-0 flex-1 items-center gap-3.5"
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] border border-white/15 text-[#f5f5f7]"
                  style={{ backgroundColor: tokens.swatch }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold text-[var(--color-text-secondary)]">
                    Email
                  </span>
                  <span className="block break-all text-[15px] font-semibold">{profile.email}</span>
                </span>
              </a>
              <Button
                size="sm"
                variant="secondary"
                label="Copy"
                onClick={() => copyText(profile.email, "Email copied")}
              />
            </div>
          </Card>

          <Card padding={5} elevation="low">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] border border-white/15 text-[#f5f5f7]"
                  style={{ backgroundColor: tokens.swatch }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold text-[var(--color-text-secondary)]">
                    Based In
                  </span>
                  <span className="block truncate text-[15px] font-semibold">{profile.location}</span>
                </span>
              </div>
              <Button
                size="sm"
                variant="secondary"
                label="Resume"
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
          </Card>
        </div>

        {/* All 5 requested profile links (skipping Portfolio) */}
        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {socialLinks.map((item) => (
            <div key={item.id} className="transition-transform duration-150 hover:-translate-y-0.5">
              <ClickableCard
                label={`Open ${item.label}`}
                href={item.url}
                target="_blank"
                padding={4}
                elevation="low"
                width="100%"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 text-[#f5f5f7]"
                    style={{ backgroundColor: tokens.swatch }}
                  >
                    <SocialIcon id={item.id} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold">{item.label}</span>
                    <span className="block truncate text-[12px] text-[var(--color-text-secondary)]">
                      {item.handle}
                    </span>
                  </span>
                </div>
              </ClickableCard>
            </div>
          ))}
        </div>

        {/* Astryx Inquiry composer */}
        <div className="mt-6">
          <Card padding={6} elevation="low">
            <h3 className="mb-4 font-display text-[19px] font-bold">Quick Inquiry</h3>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextInput
                  label="Your name"
                  autoComplete="name"
                  isRequired
                  value={name}
                  onChange={setName}
                  placeholder="Name"
                  width="100%"
                />
                <TextInput
                  type="email"
                  label="Your email"
                  autoComplete="email"
                  isRequired
                  value={email}
                  onChange={setEmail}
                  placeholder="you@company.com"
                  width="100%"
                />
              </div>
              <TextInput
                label="Subject"
                isRequired
                value={subject}
                onChange={setSubject}
                placeholder="AI engineering, dashboard, or full-stack build"
                width="100%"
              />
              <TextArea
                label="Message"
                isRequired
                rows={4}
                value={message}
                onChange={setMessage}
                placeholder="Tell me what you're building or hiring for…"
                width="100%"
              />
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isDisabled={sending}
                  label={sending ? "Sending…" : "Send Message"}
                />
                {statusMsg && (
                  <p
                    role="status"
                    className={`text-[13.5px] font-medium ${
                      statusMsg.ok ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {statusMsg.text}
                  </p>
                )}
              </div>
            </form>
          </Card>
        </div>
      </section>

      <footer className="mt-20 border-t border-white/10 bg-[#050507] py-12 text-[14px] text-[#a1a1a6]">
        <div className="mx-auto flex max-w-[1160px] flex-col justify-between gap-8 px-4 sm:flex-row sm:flex-wrap sm:px-7">
          <div className="flex items-start gap-3">
            <BrandMark accent={tokens.accent} size={34} />
            <div>
              <b className="mb-1 block font-display text-[19px] font-bold text-[#f5f5f7]">
                <span className="mr-1.5 font-bold" style={{ color: tokens.textAccent }}>
                  {profile.brand}
                </span>
                {profile.name}
              </b>
              AI Engineer &amp; Full-Stack Builder · StylecraftUS &amp; DJ FinVault.
            </div>
          </div>

          <div className="flex flex-col items-start gap-1">
            <b className="mb-1 block font-display text-[16px] font-bold text-[#f5f5f7]">
              Direct
            </b>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Send email to ${profile.email}`}
              className="inline-flex min-h-[26px] items-center underline-offset-4 hover:underline"
              style={{ color: tokens.textAccent }}
            >
              {profile.email}
            </a>
            <span className="text-[13px] text-[#a1a1a6]">{profile.location}</span>
          </div>

          <div>
            <b className="mb-1.5 block font-display text-[16px] font-bold text-[#f5f5f7]">
              Profiles
            </b>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {socialLinks.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} — ${s.handle}`}
                  className="underline-offset-4 hover:underline"
                  style={{ color: tokens.textAccent }}
                >
                  {s.label}
                </a>
              ))}
            </div>
            <div className="mt-2 text-[#86868b]">
              © {new Date().getFullYear()} {profile.name}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
