import type { Copy } from "../lib/text";

/**
 * Individual student achievements.
 *
 * Only add an entry with real, verified details taken from the official marksheet or rank card.
 * `consent: true` records that the student and family agreed to publish the name, result and photo.
 * An entry without it will not compile. The list is empty until verified results are available.
 */
export interface Achievement {
  id: string;
  /** Academic year label, for example "2024–25". Used by the year filter. */
  academicYear: string;
  student: Copy;
  exam: Copy;
  /** Marks, percentile or rank exactly as printed on the official result. */
  result: Copy;
  /** Optional photograph, imported from src/assets. Only add one the family has approved. */
  photo?: string;
  /** Optional success story, written or approved by the student. */
  story?: Copy;
  consent: true;
}

export const achievements: Achievement[] = [];
