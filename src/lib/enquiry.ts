import type { EnquiryIntent } from "./contact";

export interface EnquiryValues {
  intent: EnquiryIntent;
  student: string;
  parent: string;
  phone: string;
  email: string;
  className: string;
  course: string;
  batch: string;
  message: string;
}

export type EnquiryField = "student" | "parent" | "phone" | "email" | "className" | "message";

export type EnquiryErrorCode =
  | "studentRequired"
  | "studentShort"
  | "nameLong"
  | "phoneRequired"
  | "phoneInvalid"
  | "emailInvalid"
  | "classRequired"
  | "messageLong";

export type EnquiryErrors = Partial<Record<EnquiryField, EnquiryErrorCode>>;

export const MESSAGE_LIMIT = 500;

const ODIA_ZERO = 0x0b66;

/** Converts Odia digits to ASCII so numbers typed on an Odia keyboard validate. */
function asciiDigits(value: string) {
  return value.replace(/[\u0B66-\u0B6F]/g, (digit) => String(digit.charCodeAt(0) - ODIA_ZERO));
}

/** Returns the 10-digit Indian mobile number, or null when the input is not one. */
export function normalisePhone(raw: string): string | null {
  let digits = asciiDigits(raw).replace(/[\s\-().]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  if (!/^\d+$/.test(digits)) return null;
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const student = values.student.trim();
  if (!student) errors.student = "studentRequired";
  else if (student.length < 2) errors.student = "studentShort";
  else if (student.length > 80) errors.student = "nameLong";

  if (values.parent.trim().length > 80) errors.parent = "nameLong";

  if (!values.phone.trim()) errors.phone = "phoneRequired";
  else if (!normalisePhone(values.phone)) errors.phone = "phoneInvalid";

  if (values.email.trim() && !isValidEmail(values.email.trim())) errors.email = "emailInvalid";
  if (!values.className) errors.className = "classRequired";
  if (values.message.trim().length > MESSAGE_LIMIT) errors.message = "messageLong";
  return errors;
}

/** Plain-text enquiry for the counsellor. Kept in English so every lead reads the same way. */
export function buildEnquiryMessage(values: EnquiryValues, courseTitle: string | undefined) {
  const phone = normalisePhone(values.phone);
  const demo = values.intent === "demo";
  const lines = [
    demo ? "Free demo class request - Ganita Chatasali" : "Admission enquiry - Ganita Chatasali",
    `Student: ${values.student.trim()}`,
    `Parent/guardian: ${values.parent.trim() || "-"}`,
    `Mobile: ${phone ? `+91 ${phone}` : values.phone.trim()}`,
    `Email: ${values.email.trim() || "-"}`,
    `Class: ${values.className}`,
    `Course: ${courseTitle ?? "-"}`,
    `${demo ? "Preferred demo day/time" : "Preferred batch"}: ${values.batch.trim() || "-"}`,
    `Message: ${values.message.trim() || "-"}`,
  ];
  return lines.join("\n");
}

export function emailLink(address: string, subject: string, body: string) {
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
