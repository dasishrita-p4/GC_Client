import { useEffect, useState } from "react";

/** The current time, refreshed as each minute starts and when the student comes back to the tab. */
export function useMinuteClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      window.clearTimeout(timer);
      setNow(new Date());
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 20);
    };
    // Browsers pause timers in background tabs and while the device sleeps.
    const onReturn = () => {
      if (document.visibilityState === "visible") tick();
    };
    timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 20);
    document.addEventListener("visibilitychange", onReturn);
    window.addEventListener("pageshow", onReturn);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onReturn);
      window.removeEventListener("pageshow", onReturn);
    };
  }, []);

  return now;
}
