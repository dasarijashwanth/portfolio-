"use client";
import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Theme } from "@astryxdesign/core/theme";
import { useToast } from "@astryxdesign/core/Toast";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import { profile, socialLinks, type SocialLink } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";
import BrandMark from "@/components/BrandMark";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  if (id === "linkedin") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (id === "github") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    );
  }
  if (id === "profile") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <circle cx="9" cy="11" r="2.2" />
        <path d="M5.5 17c.6-1.8 2-2.6 3.5-2.6s2.9.8 3.5 2.6" />
        <path d="M14.5 9.5h4M14.5 13h4" />
      </svg>
    );
  }
  if (id === "gdg") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 9l-5 3 5 3" />
        <path d="M16 9l5 3-5 3" />
        <path d="M13.5 6l-3 12" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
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

      if (!res.ok) throw new Error(`Status ${res.status}`);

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
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <section id="contact" className="bg-[#0E0E0E] pb-16 pt-0 text-[#EDEAE3]">
        {/* Continuous Architectural Footer Marquee */}
        <div className="overflow-hidden border-y border-white/15 bg-[#141417] py-4" aria-hidden>
          <div className="editorial-marquee flex w-max items-center gap-8 whitespace-nowrap font-poster text-[clamp(28px,4vw,44px)] font-extrabold uppercase tracking-wide text-[#EDEAE3]">
            {[
              "LET'S BUILD",
              "AI ENGINEERING",
              "DATA SCIENCE",
              "FULL-STACK SYSTEMS",
              "STYLECRAFTUS",
              "FAU M.S. 3.88 GPA",
              "LET'S BUILD",
              "AI ENGINEERING",
              "DATA SCIENCE",
              "FULL-STACK SYSTEMS",
              "STYLECRAFTUS",
              "FAU M.S. 3.88 GPA",
              "LET'S BUILD",
              "AI ENGINEERING",
              "DATA SCIENCE",
              "FULL-STACK SYSTEMS",
              "STYLECRAFTUS",
              "FAU M.S. 3.88 GPA",
            ].map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-flex items-center gap-8">
                <span className={idx % 2 === 1 ? "outline-bone" : undefined}>{word}</span>
                <span style={{ color: tokens.swatch }}>▪</span>
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-[1220px] px-4 pt-16 sm:px-7 md:pt-24">
          {/* Monumental Poster Heading (gojett style) */}
          <div className="border-b border-white/15 pb-8">
            <span className="font-mono-label text-[12px] uppercase tracking-[0.14em]" style={{ color: tokens.accentDarkText }}>
              [ {profile.availability} ]
            </span>
            <h2 className="mt-2 font-poster text-[clamp(64px,12.5vw,160px)] font-extrabold uppercase leading-[0.84] tracking-[-0.01em] text-[#EDEAE3]">
              LET&apos;S TALK
            </h2>
          </div>

          {/* Direct Email & Location/Resume */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card padding={5} elevation="low">
              <div className="flex items-center justify-between gap-3">
                <a href={`mailto:${profile.email}`} className="flex min-w-0 flex-1 items-center gap-3.5">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                    style={{ backgroundColor: tokens.swatch }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono-label text-[11px] uppercase tracking-wider text-[#A19F98]">
                      Email
                    </span>
                    <span className="block break-all font-display text-[15.5px] font-bold text-[#EDEAE3]">
                      {profile.email}
                    </span>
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
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                    style={{ backgroundColor: tokens.swatch }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                      <circle cx="12" cy="11" r="2.2" />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono-label text-[11px] uppercase tracking-wider text-[#A19F98]">
                      Location
                    </span>
                    <span className="block truncate font-display text-[15.5px] font-bold text-[#EDEAE3]">
                      {profile.location}
                    </span>
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  label="Resume ↗"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </div>
            </Card>
          </div>

          {/* All 5 Profile Links */}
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
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white"
                      style={{ backgroundColor: tokens.swatch }}
                    >
                      <SocialIcon id={item.id} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[14px] font-bold text-[#EDEAE3]">
                        {item.label}
                      </span>
                      <span className="block truncate font-mono-label text-[11px] text-[#A19F98]">
                        {item.handle}
                      </span>
                    </span>
                  </div>
                </ClickableCard>
              </div>
            ))}
          </div>

          {/* Send Message Form */}
          <div className="mt-6">
            <Card padding={6} elevation="low">
              <h3 className="mb-4 font-display text-[20px] font-bold text-[#EDEAE3]">Send a Message</h3>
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
                  placeholder="AI engineering, ML research, or full-stack role"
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
        </div>

        {/* Monumental Editorial Footer */}
        <footer className="mx-auto mt-16 max-w-[1220px] border-t border-white/15 px-4 pt-10 sm:px-7">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3">
              <BrandMark accent={tokens.swatch} size={34} />
              <div>
                <b className="block font-display text-[17px] font-bold text-[#EDEAE3]">
                  {profile.name}
                </b>
                <span className="font-mono-label text-[11.5px] uppercase tracking-wider text-[#A19F98]">
                  AI Engineer · StylecraftUS · Boca Raton / Delray Beach, FL
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-label text-[11.5px] uppercase tracking-wider">
              {socialLinks.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: tokens.accentDarkText }}
                >
                  {s.label}
                </a>
              ))}
              <span className="text-[#8F8D85]">© {new Date().getFullYear()}</span>
            </div>
          </div>
        </footer>
      </section>
    </Theme>
  );
}
