"use client";

import { useEffect, useState } from "react";
import { dateToDateString, dateToDatetimeString } from "@/lib/utils/date";

type ClientDateTimeProps = {
  date: Date | string;
  /** `datetime` (default) shows the time too; `date` shows the day only. */
  format?: "datetime" | "date";
};

/**
 * Formats a date only after mount so server HTML matches the initial client render.
 */
export function ClientDateTime({ date, format = "datetime" }: ClientDateTimeProps) {
  const [formatted, setFormatted] = useState<string | null>(null);

  useEffect(() => {
    setFormatted(
      format === "date" ? dateToDateString(date) : dateToDatetimeString(date),
    );
  }, [date, format]);

  if (!formatted) {
    return null;
  }

  return <time dateTime={new Date(date).toISOString()}>{formatted}</time>;
}
