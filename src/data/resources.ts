import { classGroups, type ClassGroup } from "./learning";
import { formulas } from "./formulas";
import { YOUTUBE_URL } from "../lib/contact";
import type { Copy } from "../lib/text";

export type ResourceType = "video" | "notes" | "formula" | "sample-paper" | "previous-paper" | "practice" | "revision";
export type ResourceSubject = "general" | "mathematics" | "physics" | "chemistry" | "biology" | "it";

/**
 * Where a resource opens:
 * - route: a page inside this site
 * - hash: a section of the home page
 * - external: another website (opens in a new tab)
 * - file: a document stored in /public/resources (add the file first, then the entry)
 */
export type ResourceAction =
  | { kind: "route"; to: string }
  | { kind: "hash"; hash: string }
  | { kind: "external"; href: string }
  | { kind: "file"; href: string };

export interface Resource {
  id: string;
  type: ResourceType;
  subject: ResourceSubject;
  groups: ClassGroup[];
  title: Copy;
  description: Copy;
  action: ResourceAction;
  actionLabel: Copy;
}

export const resourceTypes: { id: ResourceType; label: Copy; empty: Copy }[] = [
  {
    id: "video",
    label: { en: "Video lectures", od: "ଭିଡିଓ ଲେକଚର୍" },
    empty: { en: "No video lectures are published here yet.", od: "ଏଠାରେ ଏପର୍ଯ୍ୟନ୍ତ ଭିଡିଓ ଲେକଚର୍ ପ୍ରକାଶିତ ହୋଇନାହିଁ।" },
  },
  {
    id: "notes",
    label: { en: "Study notes", od: "ଅଧ୍ୟୟନ ନୋଟ୍" },
    empty: { en: "Study notes are not published online yet.", od: "ଅଧ୍ୟୟନ ନୋଟ୍ ଏପର୍ଯ୍ୟନ୍ତ ଅନଲାଇନରେ ପ୍ରକାଶିତ ହୋଇନାହିଁ।" },
  },
  {
    id: "formula",
    label: { en: "Formula sheets", od: "ସୂତ୍ର ପତ୍ର" },
    empty: { en: "No formula sheets match these filters.", od: "ଏହି ଛାଣରେ କୌଣସି ସୂତ୍ର ପତ୍ର ମେଳ ଖାଉନାହିଁ।" },
  },
  {
    id: "sample-paper",
    label: { en: "Sample papers", od: "ନମୁନା ପ୍ରଶ୍ନପତ୍ର" },
    empty: { en: "Sample question papers are not published online yet.", od: "ନମୁନା ପ୍ରଶ୍ନପତ୍ର ଏପର୍ଯ୍ୟନ୍ତ ଅନଲାଇନରେ ପ୍ରକାଶିତ ହୋଇନାହିଁ।" },
  },
  {
    id: "previous-paper",
    label: { en: "Previous-year papers", od: "ପୂର୍ବ ବର୍ଷର ପ୍ରଶ୍ନପତ୍ର" },
    empty: { en: "Previous-year papers are not published online yet.", od: "ପୂର୍ବ ବର୍ଷର ପ୍ରଶ୍ନପତ୍ର ଏପର୍ଯ୍ୟନ୍ତ ଅନଲାଇନରେ ପ୍ରକାଶିତ ହୋଇନାହିଁ।" },
  },
  {
    id: "practice",
    label: { en: "Practice questions", od: "ଅଭ୍ୟାସ ପ୍ରଶ୍ନ" },
    empty: { en: "No practice sets match these filters.", od: "ଏହି ଛାଣରେ କୌଣସି ଅଭ୍ୟାସ ସେଟ୍ ମେଳ ଖାଉନାହିଁ।" },
  },
  {
    id: "revision",
    label: { en: "Revision", od: "ପୁନରାବୃତ୍ତି" },
    empty: { en: "No revision material matches these filters.", od: "ଏହି ଛାଣରେ କୌଣସି ପୁନରାବୃତ୍ତି ସାମଗ୍ରୀ ମେଳ ଖାଉନାହିଁ।" },
  },
];

export const resourceSubjects: { id: ResourceSubject; label: Copy }[] = [
  { id: "mathematics", label: { en: "Mathematics", od: "ଗଣିତ" } },
  { id: "physics", label: { en: "Physics", od: "ପଦାର୍ଥ ବିଜ୍ଞାନ" } },
  { id: "chemistry", label: { en: "Chemistry", od: "ରସାୟନ" } },
  { id: "biology", label: { en: "Biology", od: "ଜୀବବିଜ୍ଞାନ" } },
  { id: "it", label: { en: "IT", od: "IT" } },
];

const allGroups: ClassGroup[] = classGroups.map((group) => group.id);

const formulaSheets: Resource[] = classGroups.map((group) => {
  const count = formulas.filter((formula) => formula.groups.includes(group.id)).length;
  return {
    id: `formula-${group.id}`,
    type: "formula",
    subject: "mathematics",
    groups: [group.id],
    title: { en: `Formula sheet: ${group.label.en}`, od: `ସୂତ୍ର ପତ୍ର: ${group.label.od}` },
    description: {
      en: `${count} formulas with explanations and solved examples. Search, bookmark and print the sheet.`,
      od: `ବ୍ୟାଖ୍ୟା ଓ ସମାଧାନ ଉଦାହରଣ ସହ ${count} ଟି ସୂତ୍ର। ଖୋଜନ୍ତୁ, ବୁକମାର୍କ ଓ ପ୍ରିଣ୍ଟ କରନ୍ତୁ।`,
    },
    action: { kind: "route", to: `/formulas?class=${group.id}` },
    actionLabel: { en: "Open and print", od: "ଖୋଲନ୍ତୁ ଓ ପ୍ରିଣ୍ଟ କରନ୍ତୁ" },
  };
});

export const resources: Resource[] = [
  {
    id: "video-classroom",
    type: "video",
    subject: "general",
    groups: allGroups,
    title: { en: "Classroom demo video", od: "ଶ୍ରେଣୀଗୃହ ଡେମୋ ଭିଡିଓ" },
    description: {
      en: "A recording from the centre that shows how a class runs.",
      od: "କେନ୍ଦ୍ରରେ କ୍ଲାସ୍ କିପରି ଚାଲେ ତାହା ଦେଖାଉଥିବା ଏକ ରେକର୍ଡିଂ।",
    },
    action: { kind: "hash", hash: "lectures" },
    actionLabel: { en: "Watch", od: "ଦେଖନ୍ତୁ" },
  },
  {
    id: "video-youtube",
    type: "video",
    subject: "general",
    groups: allGroups,
    title: { en: "Ganita Chatasali on YouTube", od: "YouTube ରେ ଗଣିତ ଚଟଶାଳୀ" },
    description: {
      en: "Subject lectures from the centre, added to the channel as they are published.",
      od: "କେନ୍ଦ୍ରର ବିଷୟ ଲେକଚର୍, ପ୍ରକାଶ ହେଲେ ଚ୍ୟାନେଲରେ ଯୋଡ଼ାଯାଏ।",
    },
    action: { kind: "external", href: YOUTUBE_URL },
    actionLabel: { en: "Open channel", od: "ଚ୍ୟାନେଲ୍ ଖୋଲନ୍ତୁ" },
  },
  ...formulaSheets,
  {
    id: "practice-quiz",
    type: "practice",
    subject: "mathematics",
    groups: allGroups,
    title: { en: "Maths quiz", od: "ଗଣିତ କୁଇଜ୍" },
    description: {
      en: "Choose a class, topic and difficulty, then review every answer with its explanation.",
      od: "କକ୍ଷା, ବିଷୟ ଓ କାଠିନ୍ୟ ବାଛନ୍ତୁ, ତାପରେ ପ୍ରତି ଉତ୍ତର ବ୍ୟାଖ୍ୟା ସହ ସମୀକ୍ଷା କରନ୍ତୁ।",
    },
    action: { kind: "route", to: "/quiz" },
    actionLabel: { en: "Start quiz", od: "କୁଇଜ୍ ଆରମ୍ଭ କରନ୍ତୁ" },
  },
  {
    id: "practice-daily",
    type: "practice",
    subject: "mathematics",
    groups: allGroups,
    title: { en: "Daily maths challenge", od: "ଦୈନିକ ଗଣିତ ଚ୍ୟାଲେଞ୍ଜ" },
    description: {
      en: "One new question a day at three levels, with step-by-step solutions and a streak.",
      od: "ତିନି ସ୍ତରରେ ଦିନକୁ ଗୋଟିଏ ନୂଆ ପ୍ରଶ୍ନ, ଷ୍ଟେପ୍ ସହ ସମାଧାନ ଓ ଧାରା ସହିତ।",
    },
    action: { kind: "route", to: "/daily-challenge" },
    actionLabel: { en: "Try today's question", od: "ଆଜିର ପ୍ରଶ୍ନ ଚେଷ୍ଟା କରନ୍ତୁ" },
  },
  {
    id: "practice-lab",
    type: "practice",
    subject: "mathematics",
    groups: allGroups,
    title: { en: "Concept Lab practice questions", od: "କନ୍‌ସେପ୍ଟ ଲ୍ୟାବ୍ ଅଭ୍ୟାସ ପ୍ରଶ୍ନ" },
    description: {
      en: "Class-wise questions in the lab, plus graph, geometry, calculator and number tools.",
      od: "ଲ୍ୟାବ୍ ରେ କକ୍ଷା ଅନୁସାରେ ପ୍ରଶ୍ନ, ଓ ଲେଖ, ଜ୍ୟାମିତି, କାଲକୁଲେଟର ଓ ସଂଖ୍ୟା ଉପକରଣ।",
    },
    action: { kind: "hash", hash: "concept-lab" },
    actionLabel: { en: "Open the lab", od: "ଲ୍ୟାବ୍ ଖୋଲନ୍ତୁ" },
  },
  {
    id: "revision-bookmarks",
    type: "revision",
    subject: "mathematics",
    groups: allGroups,
    title: { en: "My bookmarked formulas", od: "ମୋର ବୁକମାର୍କ ସୂତ୍ର" },
    description: {
      en: "Bookmark formulas in the library, then open this list to revise only those. Saved on your device.",
      od: "ସଂଗ୍ରହରେ ସୂତ୍ର ବୁକମାର୍କ କରନ୍ତୁ, ତାପରେ କେବଳ ସେଗୁଡ଼ିକୁ ପୁନରାବୃତ୍ତି କରିବାକୁ ଏହି ତାଲିକା ଖୋଲନ୍ତୁ। ଆପଣଙ୍କ ଡିଭାଇସରେ ସଞ୍ଚିତ।",
    },
    action: { kind: "route", to: "/formulas?saved=1" },
    actionLabel: { en: "Revise", od: "ପୁନରାବୃତ୍ତି କରନ୍ତୁ" },
  },
];
