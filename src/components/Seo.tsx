import { useEffect } from "react";
import { SITE_URL } from "../lib/contact";

export function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, value: string) => {
      const node = document.querySelector(selector);
      if (node) node.setAttribute("content", value);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const path = window.location.pathname.replace(/\/$/, "") || "";
    const url = `${SITE_URL}${path || "/"}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);
    setMeta('meta[property="og:url"]', url);
  }, [title, description]);

  return null;
}
