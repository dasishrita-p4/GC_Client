import type { Lang } from "./text";

export const PHONE_TEL = "+917978430977";
export const PHONE_WA = "917978430977";
export const EMAIL = "info@ganitachatasali.com";
export const YOUTUBE_URL = "https://www.youtube.com/@GanitaChatasali";
export const SITE_URL = "https://ganitachatasali.com";
export const MAPS_URL =
  "https://maps.google.com/?q=Madhuban+Trisulia+Barang+Cuttack+Odisha+754005";
export const MAPS_EMBED =
  "https://maps.google.com/maps?q=Madhuban+Trisulia+Barang+Cuttack+Odisha+754005&z=16&output=embed";

export function phoneDisplay(lang: Lang) {
  return lang === "od" ? "+୯୧ ୭୯୭୮୪ ୩୦୯୭୭" : "+91 79784 30977";
}

export function whatsappLink(message: string) {
  return `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(message)}`;
}

export function homeHash(hash: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/#${hash}`;
}

export type EnquiryIntent = "admission" | "demo";

/** Router target for the enquiry form on the home page, optionally prefilled. */
export function enquiryTo(options: { course?: string; intent?: EnquiryIntent } = {}) {
  const params = new URLSearchParams();
  if (options.course) params.set("course", options.course);
  if (options.intent === "demo") params.set("intent", "demo");
  const search = params.toString();
  return { pathname: "/", search: search ? `?${search}` : "", hash: "#enroll" };
}
