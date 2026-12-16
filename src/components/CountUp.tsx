import { useEffect, useRef, useState } from "react";

function parts(raw: string) {
  const match = raw.match(/^(\d+)(.*)$/);
  return { value: Number(match?.[1] ?? 0), suffix: match?.[2] ?? "" };
}

export function CountUp({ raw }: { raw: string }) {
  const { value, suffix } = parts(raw);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [current, setCurrent] = useState(reduceMotion ? value : 0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 900);
          setCurrent(Math.round(value * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reduceMotion, value]);

  return (
    <span ref={ref}>
      {current}
      {suffix}
    </span>
  );
}
