import { modelCard, profile } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#F8F7F4] py-20 text-[#111827] md:py-28">
      <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-12 px-4 sm:px-7 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="font-mono text-[12.5px] font-medium text-[#C2410C]">
            {profile.role}
          </p>
          <h2 className="mt-2 text-[clamp(34px,4.6vw,54px)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#111827]">
            {profile.name}
          </h2>
          <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.65] text-[#4B5563]">
            {profile.aboutText}
          </p>
        </div>

        {/* HuggingFace-inspired Model Card */}
        <article className="overflow-hidden rounded-2xl border border-black/12 bg-white">
          <header className="flex items-center justify-between border-b border-black/10 px-6 py-4">
            <span className="font-mono text-[12.5px] font-medium text-[#4B5563]">
              Model card
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#142E96]">
              <span className="h-2 w-2 rounded-full bg-[#142E96]" aria-hidden />
              verified
            </span>
          </header>

          <div className="p-6">
            <h3 className="font-mono text-[20px] font-semibold tracking-tight text-[#111827]">
              {profile.handle}
            </h3>
            <p className="mt-1 text-[14px] text-[#4B5563]">{profile.tagline}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {modelCard.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-black/10 bg-[#F8F7F4] px-2.5 py-1 font-mono text-[11.5px] text-[#374151]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <dl className="mt-6 border-t border-black/10">
              {modelCard.rows.map((row) => (
                <div
                  key={row.key}
                  className="grid grid-cols-1 gap-1 border-b border-black/10 py-3 last:border-b-0 sm:grid-cols-[120px_1fr] sm:gap-4"
                >
                  <dt className="font-mono text-[12px] text-[#6B7280]">{row.key}</dt>
                  <dd className="text-[14px] font-medium text-[#111827]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
