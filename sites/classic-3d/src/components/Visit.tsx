"use client";

import { useEffect, useState } from "react";
import { BRAND, HOURS, fmtTime } from "@/lib/data";

type Status = { open: boolean; today: number; label: string };

/** Works out open/closed in London, ON time, including the past-midnight hours. */
function getStatus(): Status {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const wd = parts.find((p) => p.type === "weekday")!.value;
  const h = Number(parts.find((p) => p.type === "hour")!.value);
  const m = Number(parts.find((p) => p.type === "minute")!.value);
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  const now = h * 60 + m;
  const today = HOURS[day];
  const yest = HOURS[(day + 6) % 7];

  if (yest.close > 1440 && now < yest.close - 1440) {
    return { open: true, today: day, label: `Open till ${fmtTime(yest.close)}` };
  }
  if (now >= today.open && now < today.close) {
    return { open: true, today: day, label: `Open till ${fmtTime(today.close)}` };
  }
  if (now < today.open) return { open: false, today: day, label: `Opens today at ${fmtTime(today.open)}` };
  const next = HOURS[(day + 1) % 7];
  return { open: false, today: day, label: `Opens tomorrow at ${fmtTime(next.open)}` };
}

export function Visit() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    setStatus(getStatus());
    const iv = setInterval(() => setStatus(getStatus()), 60_000);
    return () => clearInterval(iv);
  }, []);

  const addr = `${BRAND.address.street}, ${BRAND.address.city}, ${BRAND.address.region} ${BRAND.address.postal}`;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(BRAND.mapsQuery)}&z=16&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BRAND.mapsQuery)}`;

  return (
    <section id="visit" className="relative bg-mango px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-6xl md:text-8xl">Come see Abbas</h2>
          </div>
          {status && (
            <p
              className={`sticker-sm inline-flex items-center gap-3 rounded-full px-5 py-3 font-display text-xl md:text-2xl ${status.open ? "bg-pista" : "bg-cream"}`}
              aria-live="polite"
            >
              <span className={`h-3.5 w-3.5 rounded-full ${status.open ? "pulse-dot bg-[#1f7a1f] text-[#1f7a1f]" : "bg-straw"}`} aria-hidden />
              {status.open ? "Open now" : "Closed"} · <span className="font-sans text-base font-bold">{status.label}</span>
            </p>
          )}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="sticker rounded-[2rem] bg-cream p-6 md:p-8">
            <h3 className="font-display text-3xl">Hours</h3>
            <p className="mt-1 font-semibold text-ink/70">Open late. Study break? Night out? Abbas is up.</p>
            <table className="mt-5 w-full text-left">
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 0].map((d) => {
                  const h = HOURS[d];
                  const isToday = status?.today === d;
                  return (
                    <tr key={d} className={`border-b-2 border-dashed border-ink/15 last:border-0 ${isToday ? "font-black" : "font-semibold"}`}>
                      <th scope="row" className="py-2.5 pr-3 font-[inherit]">
                        {h.day}
                        {isToday && <span className="ml-2 rounded-full bg-dragon px-2 py-0.5 text-xs uppercase text-cream">Today</span>}
                      </th>
                      <td className="whitespace-nowrap py-2.5 text-right text-sm tabular-nums sm:text-base">
                        {fmtTime(h.open)} – {fmtTime(h.close)}
                        {h.close > 1440 && <span className="ml-1 text-xs text-dragon">late</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="mt-8 grid gap-3">
              <address className="not-italic">
                <p className="font-display text-2xl">{BRAND.address.street}</p>
                <p className="font-semibold text-ink/70">
                  Downtown {BRAND.address.city}, {BRAND.address.region} {BRAND.address.postal}
                </p>
              </address>
              <div className="mt-2 flex flex-wrap gap-3">
                <a href={directions} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-cream">
                  Directions
                </a>
                {BRAND.phone ? (
                  <a href={`tel:${BRAND.phone.tel}`} className="btn bg-mango">
                    Call {BRAND.phone.display}
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-full border-[3px] border-dashed border-ink/40 px-4 py-2 text-sm font-bold text-ink/60">
                    Phone number coming soon
                  </span>
                )}
                <a href={`mailto:${BRAND.email}`} className="btn bg-dragon text-cream">
                  Email us
                </a>
              </div>
            </div>
          </div>

          <div className="sticker relative min-h-[360px] overflow-hidden rounded-[2rem] bg-cream">
            <iframe
              title={`Map showing ${addr}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[30%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
