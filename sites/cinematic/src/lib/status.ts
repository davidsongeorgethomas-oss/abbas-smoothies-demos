import { HOURS, fmtTime } from "./data";

export type Status = { open: boolean; today: number; label: string; short: string };

/** Open/closed in London, ON time, including hours that run past midnight. */
export function getStatus(): Status {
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
  const short = (min: number) => fmtTime(min).replace(":00", "").replace(" ", "");

  if (yest.close > 1440 && now < yest.close - 1440)
    return { open: true, today: day, label: `Open till ${fmtTime(yest.close)}`, short: `Open · till ${short(yest.close)}` };
  if (now >= today.open && now < today.close)
    return { open: true, today: day, label: `Open till ${fmtTime(today.close)}`, short: `Open · till ${short(today.close)}` };
  if (now < today.open)
    return { open: false, today: day, label: `Opens today at ${fmtTime(today.open)}`, short: `Opens ${short(today.open)}` };
  const next = HOURS[(day + 1) % 7];
  return { open: false, today: day, label: `Opens tomorrow at ${fmtTime(next.open)}`, short: `Opens ${short(next.open)}` };
}
