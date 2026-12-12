"use client";

import { useSyncExternalStore } from "react";
import { dateToDateString, dateToDatetimeString } from "@/lib/utils/date";

type ClientDateTimeProps = {
  date: Date | string;
  /** `datetime` (default) shows the time too; `date` shows the day only. */
  format?: "datetime" | "date";
};

const subscribeToNothing = () => () => {};

/**
 * Formats a date only after mount so server HTML matches the initial client render.
 */
export function ClientDateTime({ date, format = "datetime" }: ClientDateTimeProps) {
  // false during SSR and hydration, true afterwards, without a state update in an effect.
  const mounted = useSyncExternalStore(subscribeToNothing, () => true, () => false);

  if (!mounted) {
    return null;
  }

  const formatted = format === "date" ? dateToDateString(date) : dateToDatetimeString(date);

  return <time dateTime={new Date(date).toISOString()}>{formatted}</time>;
}
