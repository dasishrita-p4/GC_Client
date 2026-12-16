import type { Copy } from "../lib/text";

export type ClassGroup = "foundation" | "secondary" | "higher" | "graduate";
export type Difficulty = "easy" | "medium" | "hard";
export type MathTopic =
  | "arithmetic"
  | "algebra"
  | "geometry"
  | "mensuration"
  | "trigonometry"
  | "statistics"
  | "coordinate"
  | "calculus";

export const classGroups: { id: ClassGroup; label: Copy; course: string }[] = [
  { id: "foundation", label: { en: "Classes 5–8", od: "କକ୍ଷା ୫–୮" }, course: "/courses/foundation" },
  { id: "secondary", label: { en: "Classes 9–10", od: "କକ୍ଷା ୯–୧୦" }, course: "/courses/high-school" },
  { id: "higher", label: { en: "Classes 11–12", od: "କକ୍ଷା ୧୧–୧୨" }, course: "/courses/plus-two" },
  { id: "graduate", label: { en: "Graduate", od: "ସ୍ନାତକ" }, course: "/courses/graduate" },
];

export const difficulties: { id: Difficulty; label: Copy }[] = [
  { id: "easy", label: { en: "Easy", od: "ସହଜ" } },
  { id: "medium", label: { en: "Medium", od: "ମଧ୍ୟମ" } },
  { id: "hard", label: { en: "Hard", od: "କଠିନ" } },
];

export const mathTopics: { id: MathTopic; label: Copy }[] = [
  { id: "arithmetic", label: { en: "Arithmetic", od: "ପାଟୀଗଣିତ" } },
  { id: "algebra", label: { en: "Algebra", od: "ବୀଜଗଣିତ" } },
  { id: "geometry", label: { en: "Geometry", od: "ଜ୍ୟାମିତି" } },
  { id: "mensuration", label: { en: "Mensuration", od: "ପରିମିତି" } },
  { id: "trigonometry", label: { en: "Trigonometry", od: "ତ୍ରିକୋଣମିତି" } },
  { id: "statistics", label: { en: "Statistics & probability", od: "ପରିସଂଖ୍ୟାନ ଓ ସମ୍ଭାବ୍ୟତା" } },
  { id: "coordinate", label: { en: "Coordinate geometry", od: "ସ୍ଥାନାଙ୍କ ଜ୍ୟାମିତି" } },
  { id: "calculus", label: { en: "Calculus", od: "କଳନ" } },
];

export function labelOf<T extends string>(list: { id: T; label: Copy }[], id: T): Copy {
  return list.find((item) => item.id === id)?.label ?? { en: id, od: id };
}
