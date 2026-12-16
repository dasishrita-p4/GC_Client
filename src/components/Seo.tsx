import { useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { pageUrl, type PageSeo } from "../lib/seo";
import { tx } from "../lib/text";

let announcedPath: string | null = null;

/** Updates the tags already in index.html, so no page ever ends up with two of the same tag. */
export function Seo({ page }: { page: PageSeo }) {
  const { language } = useLanguage();
  const title = tx(language, page.title);
  const description = tx(language, page.description);

  useEffect(() => {
    const set = (selector: string, attribute: "content" | "href", value: string) =>
      document.head.querySelector(selector)?.setAttribute(attribute, value);
    const url = pageUrl(page.path, import.meta.env.BASE_URL);

    document.title = title;
    set('meta[name="description"]', "content", description);
    set('meta[name="robots"]', "content", page.noindex ? "noindex" : "index, follow");
    set('link[rel="canonical"]', "href", url);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:url"]', "content", url);
    set('meta[property="og:locale"]', "content", language === "od" ? "or_IN" : "en_IN");
    set('meta[name="twitter:title"]', "content", title);
    set('meta[name="twitter:description"]', "content", description);

    const data = document.getElementById("page-schema");
    if (data) {
      const graph = page.schema?.(import.meta.env.BASE_URL) ?? [];
      data.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    }

    // Screen readers are not told about a page change inside a single-page app, so the new title is announced.
    if (announcedPath !== null && announcedPath !== page.path) {
      const status = document.getElementById("route-status");
      if (status) status.textContent = title;
    }
    announcedPath = page.path;
  }, [title, description, language, page]);

  return null;
}
