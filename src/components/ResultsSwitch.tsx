"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useProFinish } from "@/lib/finishContext";

const SWITCH_ITEMS = [
  {
    beforeVal: "7 Sheets",
    beforeLabel: "Weekly siloed Excel emails",
    beforeDetail: "Sales, inventory, finance, marketing, ops & manufacturing tracked by hand.",
    beforePct: 30,
    afterVal: "1 Hub",
    afterLabel: "StyleCraft 360 KPI Engine",
    afterDetail: "Live ingestion with XLSX diff previews, additive Sheets sync, and 46 automated tests.",
    afterPct: 100,
  },
  {
    beforeVal: "Manual",
    beforeLabel: "Ad-hoc competitor lookup",
    beforeDetail: "Product team manually checked competitor Amazon listings and motor specs.",
    beforePct: 26,
    afterVal: "16+ SKUs",
    afterLabel: "CraftLens 3-Phase Engine",
    afterDetail: "Deterministic Rainforest API pricing telemetry, normalized motor specs, and PPTX exports.",
    afterPct: 100,
  },
  {
    beforeVal: "1 Tool",
    beforeLabel: "Disconnected registrar links",
    beforeDetail: "Checking IPO allotment status and yield metrics meant bouncing across nine portals.",
    beforePct: 24,
    afterVal: "67 Tools",
    afterLabel: "DJ FinVault + 9 Registrars",
    afterDetail: "Unified PAN allotment checker, live Mainboard/SME IPO board, and encrypted Redis storage.",
    afterPct: 100,
  },
] as const;

export default function ResultsSwitch() {
  const [after, setAfter] = useState(true);
  const prefersReduced = useReducedMotion();
  const { tokens } = useProFinish();

  return (
    <section
      id="results"
      className="bg-[#ECEBE6] py-20 text-[#121212] md:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-7">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono-label text-[12px] uppercase tracking-[0.12em] text-[#5D5C57]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: tokens.swatch }}
                aria-hidden
              />
              <span>Results · A / B</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(44px,6.8vw,92px)] font-bold leading-[0.94] tracking-[-0.04em] text-[#121212]">
              Flip the
              <br />
              switch.
            </h2>
          </div>

          {/* Interactive Spring-Detent Switch */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <span
              className={`font-mono-label text-[12px] uppercase tracking-wider transition-colors ${
                !after ? "font-semibold text-[#121212]" : "text-[#5D5C57]"
              }`}
            >
              A · Before
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={after}
              aria-label="Toggle before and after system metrics"
              onClick={() => setAfter((v) => !v)}
              className={`relative flex h-11 w-24 items-center rounded-full bg-[#121212] p-1.5 ${
                after ? "justify-end" : "justify-start"
              }`}
            >
              <motion.span
                layout
                transition={prefersReduced ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 32 }}
                className="block h-8 w-8 rounded-full"
                style={{ backgroundColor: after ? tokens.swatch : "#ECEBE6" }}
              />
            </button>
            <span
              className={`font-mono-label text-[12px] uppercase tracking-wider transition-colors ${
                after ? "font-semibold text-[#121212]" : "text-[#5D5C57]"
              }`}
            >
              B · After
            </span>
          </div>
        </div>

        {/* 3 Architectural Hairline Columns */}
        <div className="mt-10 grid grid-cols-1 border-t-2 border-[#121212] md:grid-cols-3">
          {SWITCH_ITEMS.map((item, idx) => {
            const val = after ? item.afterVal : item.beforeVal;
            const label = after ? item.afterLabel : item.beforeLabel;
            const detail = after ? item.afterDetail : item.beforeDetail;
            const pct = after ? item.afterPct : item.beforePct;
            return (
              <div
                key={item.afterLabel}
                className={`flex flex-col justify-between py-8 ${
                  idx < SWITCH_ITEMS.length - 1 ? "border-b border-[#121212]/15 md:border-b-0 md:border-r md:pr-8" : ""
                } ${idx > 0 ? "md:pl-8" : ""}`}
              >
                <div className="overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${item.afterLabel}-${after ? "after" : "before"}`}
                      initial={prefersReduced ? false : { y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReduced ? undefined : { y: -18, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <b className="block font-display text-[clamp(48px,6vw,76px)] font-extrabold leading-none tracking-[-0.04em] text-[#121212]">
                        {val}
                      </b>
                      <span className="mt-3 block font-mono-label text-[11.5px] uppercase tracking-[0.1em] text-[#5D5C57]">
                        {after ? "AFTER" : "BEFORE"} · {val}
                      </span>
                      <h3 className="mt-3 font-display text-[20px] font-bold text-[#121212]">
                        {label}
                      </h3>
                      <p className="mt-2 min-h-[56px] text-[14.5px] leading-relaxed text-[#5D5C57]">
                        {detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 h-1.5 w-full overflow-hidden bg-[#121212]/15">
                  <motion.div
                    initial={false}
                    animate={{ width: `${pct}%`, backgroundColor: after ? tokens.swatch : "#121212" }}
                    transition={prefersReduced ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 28 }}
                    className="h-full"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
