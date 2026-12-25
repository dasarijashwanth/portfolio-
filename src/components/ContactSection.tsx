"use client";
import { useEffect, useState } from "react";
import { profile, socialLinks } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("Florida, US");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          hour: "numeric",
          minute: "2-digit",
          timeZoneName: "short",
        });
        setLocalTime(`local time ${fmt.format(new Date())}`);
      } catch {
        setLocalTime("Florida, US");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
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
      setStatusMsg({ ok: true, text: "Message sent! Thanks for reaching out." });
    } catch {
      setStatusMsg({
        ok: false,
        text: `Could not send automatically. Please email ${profile.email} directly.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div id="contact-chapter" className="bg-[#F8F7F4] text-[#111827]">
      <section id="contact" className="mx-auto max-w-[1260px] px-4 pb-16 pt-20 sm:px-7 md:pt-28">
        <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[#4B5563]">
          <span className="h-2 w-2 rounded-full bg-[#15803D]" aria-hidden />
          <span>{profile.availability}</span>
        </div>

        <h2 className="mt-4 max-w-[780px] text-[clamp(36px,5.4vw,64px)] font-semibold leading-[1.06] tracking-[-0.045em] text-[#111827]">
          Got messy data and a decision to make? Let&apos;s talk.
        </h2>

        <div className="mt-7">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#142E96] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
          >
            Download CV
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Channel / Handle Ledger Table */}
          <div className="border-t border-black/15">
            <div className="grid grid-cols-[130px_1fr] border-b border-black/12 py-3 font-mono text-[11.5px] uppercase tracking-wider text-[#6B7280]">
              <span>channel</span>
              <span>handle</span>
            </div>

            <div className="grid grid-cols-[130px_1fr] items-center gap-2 border-b border-black/12 py-4">
              <span className="font-mono text-[13px] text-[#4B5563]">Email</span>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-mono text-[13.5px] font-medium text-[#111827] hover:text-[#142E96]"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="rounded-md border border-black/12 bg-white px-2.5 py-1 font-mono text-[11.5px] text-[#374151] hover:border-black/35"
                >
                  {copied ? "copied" : "copy"}
                </button>
              </div>
            </div>

            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[130px_1fr] items-center gap-2 border-b border-black/12 py-4 transition-colors hover:bg-white/60"
              >
                <span className="font-mono text-[13px] text-[#4B5563]">{link.label}</span>
                <span className="flex items-center justify-between gap-2 font-mono text-[13.5px] font-medium text-[#111827] group-hover:text-[#142E96]">
                  <span className="truncate">{link.handle}</span>
                  <span aria-hidden className="text-[#6B7280] group-hover:text-[#142E96]">
                    ↗
                  </span>
                </span>
              </a>
            ))}
          </div>

          {/* Minimal EmailJS Send Message Card */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-black/12 bg-white p-6 sm:p-7"
          >
            <h3 className="text-[19px] font-semibold tracking-tight text-[#111827]">
              Send a message
            </h3>

            <div className="mt-5 grid gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 font-mono text-[11.5px] text-[#4B5563]">
                  Name
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="rounded-lg border border-black/15 bg-[#F8F7F4] px-3 py-2 font-sans text-[14px] text-[#111827] placeholder:text-[#9CA3AF]"
                  />
                </label>
                <label className="grid gap-1.5 font-mono text-[11.5px] text-[#4B5563]">
                  Email
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="rounded-lg border border-black/15 bg-[#F8F7F4] px-3 py-2 font-sans text-[14px] text-[#111827] placeholder:text-[#9CA3AF]"
                  />
                </label>
              </div>

              <label className="grid gap-1.5 font-mono text-[11.5px] text-[#4B5563]">
                Subject
                <input
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI engineering, data science, or full-stack role"
                  className="rounded-lg border border-black/15 bg-[#F8F7F4] px-3 py-2 font-sans text-[14px] text-[#111827] placeholder:text-[#9CA3AF]"
                />
              </label>

              <label className="grid gap-1.5 font-mono text-[11.5px] text-[#4B5563]">
                Message
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what you're building or hiring for…"
                  className="resize-y rounded-lg border border-black/15 bg-[#F8F7F4] px-3 py-2 font-sans text-[14px] text-[#111827] placeholder:text-[#9CA3AF]"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={sending}
                  className="rounded-full bg-[#111827] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#142E96] disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send Message"}
                </button>
                {statusMsg && (
                  <p
                    role="status"
                    className={`font-mono text-[12px] ${
                      statusMsg.ok ? "text-[#15803D]" : "text-[#C2410C]"
                    }`}
                  >
                    {statusMsg.text}
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-black/10 py-6">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-3 px-4 font-mono text-[12px] text-[#6B7280] sm:px-7">
          <span>
            {profile.name} · {profile.role}
          </span>
          <span>
            {profile.location} · {localTime}
          </span>
        </div>
      </footer>
    </div>
  );
}
