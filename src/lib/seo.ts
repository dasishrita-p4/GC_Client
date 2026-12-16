import { SITE_URL } from "./contact";
import type { Copy } from "./text";

/** Everything search engines and link previews need to know about one page. */
export type PageSeo = {
  /** Path inside the site, starting with "/". */
  path: string;
  title: Copy;
  description: Copy;
  noindex?: boolean;
  /** Schema.org data for this page only. The organisation itself is described in index.html. */
  schema?: (base: string) => Record<string, unknown>[];
};

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Canonical address. The home page keeps its trailing slash, to match the sitemap. */
export function pageUrl(path: string, base: string) {
  const root = `${SITE_URL}${base.replace(/\/$/, "")}`;
  return path === "/" ? `${root}/` : `${root}${path}`;
}

export function breadcrumbs(items: { name: string; path: string }[], base: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path, base),
    })),
  };
}

function toolPage(path: string, name: string, title: Copy, description: Copy): PageSeo {
  return {
    path,
    title,
    description,
    schema: (base) => [
      breadcrumbs(
        [
          { name: "Home", path: "/" },
          { name, path },
        ],
        base,
      ),
    ],
  };
}

export const pageSeo = {
  home: {
    path: "/",
    title: {
      en: "Ganita Chatasali | +2 Science Coaching in Trisulia, Cuttack",
      od: "ଗଣିତ ଚଟଶାଳୀ | ତ୍ରିଶୁଳିଆ, କଟକରେ +୨ ବିଜ୍ଞାନ କୋଚିଂ",
    },
    description: {
      en: "Ganita Chatasali is a science coaching centre at Madhuban, Trisulia, Barang, Cuttack for Classes 5–12, +2 Science (CHSE), JEE and NEET. English and Odia medium.",
      od: "ଗଣିତ ଚଟଶାଳୀ ମଧୁବନ, ତ୍ରିଶୁଳିଆ, ବାରଙ୍ଗ, କଟକରେ କକ୍ଷା ୫–୧୨, +୨ ବିଜ୍ଞାନ (CHSE), JEE ଓ NEET ପାଇଁ ବିଜ୍ଞାନ କୋଚିଂ। ଇଂରାଜୀ ଓ ଓଡ଼ିଆ ମାଧ୍ୟମ।",
    },
  },
  dailyChallenge: toolPage(
    "/daily-challenge",
    "Daily Maths Challenge",
    { en: "Daily Maths Challenge | Ganita Chatasali", od: "ଦୈନିକ ଗଣିତ ଚ୍ୟାଲେଞ୍ଜ | ଗଣିତ ଚଟଶାଳୀ" },
    {
      en: "One new mathematics question every day at three levels, with step-by-step solutions and a learning streak. Free practice from Ganita Chatasali, Cuttack.",
      od: "ପ୍ରତିଦିନ ତିନୋଟି ସ୍ତରରେ ଗୋଟିଏ ନୂଆ ଗଣିତ ପ୍ରଶ୍ନ, ପର୍ଯ୍ୟାୟକ୍ରମେ ସମାଧାନ ଓ ଶିକ୍ଷଣ ଧାରା ସହ। ଗଣିତ ଚଟଶାଳୀ, କଟକର ମାଗଣା ଅଭ୍ୟାସ।",
    },
  ),
  quiz: toolPage(
    "/quiz",
    "Maths Quiz",
    { en: "Maths Quiz by Class and Topic | Ganita Chatasali", od: "କକ୍ଷା ଓ ବିଷୟ ଅନୁଯାୟୀ ଗଣିତ କୁଇଜ୍ | ଗଣିତ ଚଟଶାଳୀ" },
    {
      en: "Free multiple-choice maths quizzes for Classes 5 to 12 and graduate students, with a timer option, answer review and step-by-step explanations.",
      od: "କକ୍ଷା ୫ ରୁ ୧୨ ଓ ସ୍ନାତକ ଛାତ୍ରଛାତ୍ରୀଙ୍କ ପାଇଁ ମାଗଣା ବହୁବିକଳ୍ପ ଗଣିତ କୁଇଜ୍, ସମୟ ଗଣନା, ଉତ୍ତର ସମୀକ୍ଷା ଓ ପର୍ଯ୍ୟାୟକ୍ରମେ ବ୍ୟାଖ୍ୟା ସହ।",
    },
  ),
  formulas: toolPage(
    "/formulas",
    "Maths Formula Library",
    { en: "Maths Formula Library | Ganita Chatasali", od: "ଗଣିତ ସୂତ୍ର ସଂଗ୍ରହ | ଗଣିତ ଚଟଶାଳୀ" },
    { en: "Maths formulas for Classes 5 to 12 and graduates: algebra, geometry, trigonometry, statistics and calculus, with examples. Search, bookmark or print them.", od: "ଶ୍ରେଣୀ ଓ ବିଷୟ ଅନୁସାରେ ଗଣିତ ସୂତ୍ର ଖୋଜନ୍ତୁ, ବୁକମାର୍କ ଓ ପ୍ରିଣ୍ଟ କରନ୍ତୁ। ଗଣିତ ଚଟଶାଳୀ, କଟକର ମାଗଣା ସୂତ୍ର ସଂଗ୍ରହ।" },
  ),
  resources: toolPage(
    "/resources",
    "Learning Resources",
    { en: "Free Learning Resources | Ganita Chatasali", od: "ମାଗଣା ଶିକ୍ଷା ସାମଗ୍ରୀ | ଗଣିତ ଚଟଶାଳୀ" },
    {
      en: "Free video lectures, printable formula sheets and maths practice for Classes 5 to graduate from Ganita Chatasali, Trisulia, Cuttack.",
      od: "କକ୍ଷା ୫ ରୁ ସ୍ନାତକ ପର୍ଯ୍ୟନ୍ତ ମାଗଣା ଭିଡିଓ କ୍ଲାସ୍, ପ୍ରିଣ୍ଟଯୋଗ୍ୟ ସୂତ୍ର ପତ୍ର ଓ ଗଣିତ ଅଭ୍ୟାସ, ଗଣିତ ଚଟଶାଳୀ, ତ୍ରିଶୁଳିଆ, କଟକରୁ।",
    },
  ),
  examCountdown: toolPage(
    "/exam-countdown",
    "Exam Countdown",
    { en: "Exam Countdown | Ganita Chatasali", od: "ପରୀକ୍ଷା କାଉଣ୍ଟଡାଉନ୍ | ଗଣିତ ଚଟଶାଳୀ" },
    {
      en: "Add your own exam dates and see the days, hours and minutes left for each one. Free, with no sign-up, from Ganita Chatasali, Cuttack.",
      od: "ନିଜ ପରୀକ୍ଷା ତାରିଖ ଯୋଡ଼ନ୍ତୁ ଓ ପ୍ରତ୍ୟେକ ପାଇଁ ବାକି ଦିନ, ଘଣ୍ଟା ଓ ମିନିଟ୍ ଦେଖନ୍ତୁ। ମାଗଣା, ସାଇନ୍-ଅପ୍ ବିନା, ଗଣିତ ଚଟଶାଳୀ, କଟକରୁ।",
    },
  ),
  studyPlanner: toolPage(
    "/study-planner",
    "Study Planner",
    { en: "Study Planner | Ganita Chatasali", od: "ଅଧ୍ୟୟନ ଯୋଜନା | ଗଣିତ ଚଟଶାଳୀ" },
    {
      en: "Plan daily study tasks by subject, topic, priority and time, and track your daily and weekly progress. Free, with no sign-up, from Ganita Chatasali.",
      od: "ବିଷୟ, ଅଧ୍ୟାୟ, ଗୁରୁତ୍ୱ ଓ ସମୟ ଅନୁସାରେ ଦୈନିକ ପଢ଼ା ଯୋଜନା କରନ୍ତୁ ଓ ଦୈନିକ ଓ ସାପ୍ତାହିକ ପ୍ରଗତି ଦେଖନ୍ତୁ। ମାଗଣା, ଗଣିତ ଚଟଶାଳୀ, କଟକରୁ।",
    },
  ),
  notFound: {
    path: "/404",
    title: { en: "Page not found | Ganita Chatasali", od: "ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ | ଗଣିତ ଚଟଶାଳୀ" },
    description: {
      en: "This page is not on the Ganita Chatasali website.",
      od: "ଏହି ପୃଷ୍ଠା ଗଣିତ ଚଟଶାଳୀ ୱେବସାଇଟରେ ନାହିଁ।",
    },
    noindex: true,
  },
} satisfies Record<string, PageSeo>;
