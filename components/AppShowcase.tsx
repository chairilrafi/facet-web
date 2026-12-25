"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Copy } from "@/lib/i18n";
import { Reveal } from "./Reveal";

interface Props {
  copy: Copy;
}

type Tab = "overview" | "calendar" | "checkin";

export default function AppShowcase({ copy }: Props) {
  const [tab, setTab] = useState<Tab>("overview");
  const a = copy.appShowcase;
  const reduce = useReducedMotion();

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: a.tabs.overview },
    { id: "calendar", label: a.tabs.calendar },
    { id: "checkin", label: a.tabs.checkin },
  ];

  return (
    <section id="dashboard" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-shell px-6 md:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-facet-600">
              {a.label}
            </p>
            <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-ink md:text-3xl">
              {a.title}
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-ink/55">{a.body}</p>
          </div>

          <div
            className="flex shrink-0 flex-wrap gap-2"
            role="tablist"
            aria-label={a.label}
          >
            {tabs.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={
                    "rounded-full px-4 py-2 font-body text-xs font-medium transition " +
                    (active
                      ? "bg-ink text-white"
                      : "border border-hairline bg-white text-ink/70 hover:border-ink/25 hover:text-ink")
                  }
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Dashboard app frame */}
        <Reveal delay={0.1} className="mt-12 overflow-hidden rounded-card border border-hairline bg-white">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3 md:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="font-display text-xs font-semibold tracking-[0.18em] text-ink">
                FACET
              </span>
              <span className="hidden truncate rounded-control border border-hairline bg-paper px-2.5 py-1 font-body text-[11px] text-ink/70 sm:inline-block">
                {a.chrome.tenant} ▾
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden rounded-full bg-paper px-3 py-1 font-body text-[11px] text-ink/45 md:inline-block">
                {a.chrome.search}
              </span>
              <span aria-hidden="true" className="relative inline-flex h-2 w-2 rounded-full bg-facet-400">
                <span className="absolute inset-0 rounded-full ring-4 ring-facet-400/20" />
              </span>
              <span
                aria-hidden="true"
                className="h-6 w-6 rounded-full bg-gradient-to-br from-facet-600 to-facet-800"
              />
            </div>
          </div>

          <div className="flex">
            {/* Sidebar */}
            <nav
              aria-hidden="true"
              className="hidden w-52 shrink-0 border-r border-hairline bg-paper/60 p-4 md:block"
            >
              <ul className="space-y-0.5">
                {a.sidebar.map((item, i) => {
                  const active =
                    (tab === "overview" && i === 0) ||
                    (tab === "calendar" && i === 1) ||
                    (tab === "checkin" && i === 3);
                  return (
                    <li key={item}>
                      <span
                        className={
                          "flex items-center gap-2.5 rounded-control px-3 py-2 font-body text-xs " +
                          (active ? "bg-facet-600/8 font-semibold text-ink" : "text-ink/50")
                        }
                      >
                        <span
                          className={
                            "h-1 w-1 rounded-full " + (active ? "bg-facet-600" : "bg-ink/20")
                          }
                        />
                        {item}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Main panel */}
            <div className="min-w-0 flex-1 p-4 md:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduce ? 0.01 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {tab === "overview" ? <Overview copy={copy} /> : null}
                  {tab === "calendar" ? <CalendarView copy={copy} /> : null}
                  {tab === "checkin" ? <CheckinView copy={copy} /> : null}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <p className="mt-4 font-mono text-[11px] text-ink/40">{a.note}</p>
      </div>
    </section>
  );
}

function Overview({ copy }: { copy: Copy }) {
  const a = copy.appShowcase;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-control border border-hairline bg-hairline md:grid-cols-4">
        {a.kpi.map((k) => (
          <div key={k.label} className="bg-white p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">{k.label}</p>
            <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-ink">{k.value}</p>
            <p className="mt-1 font-body text-[11px] text-ink/45">{k.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* Chart */}
        <div className="rounded-control border border-hairline bg-paper/50 p-5">
          <div className="flex items-baseline justify-between">
            <p className="font-body text-xs font-semibold text-ink">{a.chart.title}</p>
            <p className="font-mono text-[10px] text-ink/45">{a.chart.caption}</p>
          </div>
          <div className="mt-6 flex h-32 items-end gap-2">
            {a.chart.values.map((v, i) => (
              <div key={a.chart.days[i]} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-28 w-full items-end">
                  <div
                    className={
                      "w-full rounded-[3px] " + (v >= 90 ? "bg-facet-600" : "bg-facet-400/60")
                    }
                    style={{ height: `${v}%` }}
                  />
                </div>
                <span className="font-mono text-[9px] text-ink/40">{a.chart.days[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent bookings */}
        <div className="rounded-control border border-hairline bg-white p-5">
          <p className="font-body text-xs font-semibold text-ink">{a.recent.title}</p>
          <ul className="mt-4 divide-y divide-hairline">
            {a.recent.rows.map((r) => (
              <li key={r.time} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-body text-[11px] font-medium text-ink">{r.name}</p>
                  <p className="truncate font-mono text-[10px] text-ink/45">
                    {r.time} · {r.unit}
                  </p>
                </div>
                <span
                  className={
                    "shrink-0 rounded-full border px-2 py-0.5 font-body text-[10px] font-medium " +
                    (r.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-amber-200 bg-amber-50 text-amber-700")
                  }
                >
                  {r.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function CalendarView({ copy }: { copy: Copy }) {
  const c = copy.appShowcase.calendar;
  const days = copy.appShowcase.chart.days;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-body text-xs font-semibold text-ink">{c.title}</p>
        <div className="flex items-center gap-4 font-mono text-[10px] text-ink/45">
          <span className="flex items-center gap-1.5">
            <i className="h-2 w-2 rounded-[2px] bg-facet-600" />
            {c.legend.open}
          </span>
          <span className="flex items-center gap-1.5">
            <i className="h-2 w-2 rounded-[2px] bg-surface" />
            {c.legend.full}
          </span>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-control border border-hairline">
        <div className="min-w-[520px]">
          <div className="grid grid-cols-[minmax(90px,1fr)_repeat(6,minmax(0,1fr))] border-b border-hairline bg-paper/60">
            <span className="px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-ink/40" />
            {days.slice(0, 6).map((d) => (
              <span
                key={d}
                className="px-2 py-2 text-center font-mono text-[10px] uppercase tracking-wider text-ink/40"
              >
                {d}
              </span>
            ))}
          </div>
          {c.rows.map((row) => (
            <div
              key={row.resource}
              className="grid grid-cols-[minmax(90px,1fr)_repeat(6,minmax(0,1fr))] border-b border-hairline last:border-b-0"
            >
              <span className="px-3 py-3 font-body text-[11px] font-medium text-ink/70">
                {row.resource}
              </span>
              {row.slots.map((s, i) => (
                <div key={`${row.resource}-${i}`} className="flex items-center justify-center p-1.5">
                  <span
                    className={
                      "h-7 w-full rounded-[4px] " +
                      (s === "open" ? "bg-facet-600/85" : "bg-surface")
                    }
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CheckinView({ copy }: { copy: Copy }) {
  const c = copy.appShowcase.checkin;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col items-center justify-center rounded-control border border-dashed border-hairline bg-paper/50 p-8">
        <div className="flex h-28 w-28 items-center justify-center rounded-control border border-hairline bg-white">
          <span className="grid grid-cols-4 gap-1" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, i) => (
              <i
                key={i}
                className={"h-2.5 w-2.5 " + ([0, 3, 5, 6, 9, 10, 12, 15].includes(i) ? "bg-ink" : "bg-surface")}
              />
            ))}
          </span>
        </div>
        <p className="mt-4 font-mono text-[11px] text-ink/45">{c.scan}</p>
      </div>

      <div className="flex flex-col justify-center rounded-control border border-hairline bg-white p-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-body text-[10px] font-medium text-emerald-700">
          <i className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {c.result}
        </span>
        <p className="mt-4 font-display text-base font-semibold text-ink">{c.resultName}</p>
        <p className="mt-1 font-mono text-[11px] text-ink/45">{c.resultUnit}</p>
        <div className="mt-6 rounded-full bg-ink py-2.5 text-center font-body text-xs font-semibold text-white">
          {c.done}
        </div>
      </div>
    </div>
  );
}
