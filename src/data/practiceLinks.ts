import type { Copy } from "../lib/text";

export type PracticeLink = {
  id: "lab" | "daily" | "quiz" | "formulas" | "resources" | "exams" | "planner";
  to: string;
  hash?: string;
  label: Copy;
  description: Copy;
};

export const practiceLinks: PracticeLink[] = [
  {
    id: "lab",
    to: "/",
    hash: "concept-lab",
    label: { en: "Concept Lab", od: "କନ୍‌ସେପ୍ଟ ଲ୍ୟାବ୍" },
    description: {
      en: "Graphs, geometry, a maths calculator and number tools.",
      od: "ଲେଖ, ଜ୍ୟାମିତି, ଗଣିତ କାଲକୁଲେଟର ଓ ସଂଖ୍ୟା ଉପକରଣ।",
    },
  },
  {
    id: "daily",
    to: "/daily-challenge",
    label: { en: "Daily Challenge", od: "ଦୈନିକ ଚ୍ୟାଲେଞ୍ଜ" },
    description: {
      en: "One new question a day at three levels, with a streak.",
      od: "ତିନି ସ୍ତରରେ ଦିନକୁ ଗୋଟିଏ ନୂଆ ପ୍ରଶ୍ନ, ଧାରା ସହିତ।",
    },
  },
  {
    id: "quiz",
    to: "/quiz",
    label: { en: "Maths Quiz", od: "ଗଣିତ କୁଇଜ୍" },
    description: {
      en: "Pick a class and topic, then review every answer.",
      od: "କକ୍ଷା ଓ ବିଷୟ ବାଛନ୍ତୁ, ତାପରେ ପ୍ରତି ଉତ୍ତର ସମୀକ୍ଷା କରନ୍ତୁ।",
    },
  },
  {
    id: "formulas",
    to: "/formulas",
    label: { en: "Formula Library", od: "ସୂତ୍ର ସଂଗ୍ରହ" },
    description: {
      en: "Search, bookmark and print key formulas.",
      od: "ମୁଖ୍ୟ ସୂତ୍ର ଖୋଜନ୍ତୁ, ବୁକମାର୍କ ଓ ପ୍ରିଣ୍ଟ କରନ୍ତୁ।",
    },
  },
  {
    id: "resources",
    to: "/resources",
    label: { en: "Learning Resources", od: "ଶିକ୍ଷା ସାମଗ୍ରୀ" },
    description: {
      en: "Videos, formula sheets and practice sets, filtered by class.",
      od: "ଭିଡିଓ, ସୂତ୍ର ପତ୍ର ଓ ଅଭ୍ୟାସ ସେଟ୍, କକ୍ଷା ଅନୁସାରେ।",
    },
  },
  {
    id: "exams",
    to: "/exam-countdown",
    label: { en: "Exam Countdown", od: "ପରୀକ୍ଷା କାଉଣ୍ଟଡାଉନ୍" },
    description: {
      en: "Add your exam dates and see the time left for each.",
      od: "ପରୀକ୍ଷା ତାରିଖ ଯୋଡ଼ନ୍ତୁ ଓ ବାକି ସମୟ ଦେଖନ୍ତୁ।",
    },
  },
  {
    id: "planner",
    to: "/study-planner",
    label: { en: "Study Planner", od: "ଅଧ୍ୟୟନ ଯୋଜନା" },
    description: {
      en: "Plan daily study tasks and track your weekly progress.",
      od: "ଦୈନିକ ପଢ଼ା ଯୋଜନା କରନ୍ତୁ ଓ ସାପ୍ତାହିକ ପ୍ରଗତି ଦେଖନ୍ତୁ।",
    },
  },
];
