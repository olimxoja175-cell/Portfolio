"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useContent } from "@/components/LocaleProvider";

/** Live clock in the owner's time zone. Renders a dash until mounted, so server and client agree. */
export default function LocalTime({ className = "" }: { className?: string }) {
  const { timeZone } = useContent().profile;
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
      timeZoneName: "short",
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return <span className={`tabular-nums ${className}`}>{time ?? "--:--"}</span>;
}

export function CurrentYear() {
  // Server renders nothing; the browser fills in its own year after hydration.
  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year ?? ""}</>;
}
