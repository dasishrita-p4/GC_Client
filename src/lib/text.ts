export type Lang = "en" | "od";

export type Copy = {
  en: string;
  od: string;
};

export function tx(lang: Lang, copy: Copy) {
  return copy[lang] || copy.en;
}
