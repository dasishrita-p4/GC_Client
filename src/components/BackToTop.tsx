import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className="print:hidden fixed right-4 bottom-24 md:bottom-6 z-40 w-11 h-11 rounded-full bg-navy-900 text-white shadow-lg border border-white/10 inline-flex items-center justify-center cursor-pointer hover:bg-navy-800"
      aria-label={t("navbar", "backToTop") as string}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
