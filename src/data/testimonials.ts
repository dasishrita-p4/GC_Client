import type { Copy } from "../lib/text";

/**
 * Student and parent feedback.
 *
 * `verified` must be true only after the person has confirmed the exact words and agreed to
 * have them published with their name. Entries with `verified: false` are kept here but are
 * never shown on the site.
 *
 * The three entries below came with the original project and use sample names and wording that
 * the institute has not confirmed, so they are held back until each one is verified (or replaced
 * with real feedback).
 */
export interface Testimonial {
  id: string;
  name: Copy;
  role: Copy;
  quote: Copy;
  verified: boolean;
}

export const allTestimonials: Testimonial[] = [
  {
    id: "t1",
    name: { en: "Sandeep Das", od: "ସନ୍ଦୀପ ଦାସ" },
    role: { en: "JEE aspirant", od: "JEE ଇଚ୍ଛୁକ" },
    quote: {
      en: "The teachers stay on the idea behind a chapter, and the doubt sessions are where the stuck questions finally move.",
      od: "ଶିକ୍ଷକମାନେ ଅଧ୍ୟାୟ ପଛର ଧାରଣାରେ ରୁହନ୍ତି, ଆଉ ସନ୍ଦେହ କ୍ଲାସ୍ ରେ ଅଟକିଥିବା ପ୍ରଶ୍ନ ଆଗେଇ ଯାଏ।",
    },
    verified: false,
  },
  {
    id: "t2",
    name: { en: "Ramesh Patnaik", od: "ରମେଶ ପଟ୍ଟନାୟକ" },
    role: { en: "Parent of a Class 10 student", od: "କକ୍ଷା ୧୦ ଛାତ୍ରର ଅଭିଭାବକ" },
    quote: {
      en: "The weekly tests showed me the chapters my child still had to revisit. The faculty are easy to speak with.",
      od: "ସାପ୍ତାହିକ ପରୀକ୍ଷା ଦେଖାଇଲା କେଉଁ ଅଧ୍ୟାୟରେ ପିଲାକୁ ଆଉ ଥରେ ପଢ଼ିବାକୁ ପଡ଼ିବ। ଶିକ୍ଷକଙ୍କ ସହ କଥା ହେବା ସହଜ।",
    },
    verified: false,
  },
  {
    id: "t3",
    name: { en: "Smriti Mohanty", od: "ସ୍ମୃତି ମହାନ୍ତି" },
    role: { en: "+2 Science", od: "+୨ ବିଜ୍ଞାନ" },
    quote: {
      en: "Physics started to make sense once the board work was slow enough to copy and then try alone.",
      od: "ବୋର୍ଡ କାମ ଧୀରେ ହେଲା ପରେ ପଦାର୍ଥ ବିଜ୍ଞାନ ବୁଝାଗଲା, ନକଲ କରି ପରେ ନିଜେ କରିବା ଯାଏ।",
    },
    verified: false,
  },
];

export const testimonials = allTestimonials.filter((item) => item.verified);
