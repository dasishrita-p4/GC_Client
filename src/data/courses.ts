import type { Copy } from "../lib/text";

export type CourseLevel = "foundation" | "secondary" | "higher" | "entrance" | "graduate";

export interface Course {
  id: string;
  level: CourseLevel;
  title: Copy;
  target: Copy;
  description: Copy;
  detail: Copy;
  seoDescription: string;
  subjects: string[];
  /** Short points taken from the course description. */
  highlights: Copy[];
  /** What students practise, taken from the course description. */
  outcomes: Copy[];
  /** Batch information. Timings, size and fees are not published, so this says how to confirm them. */
  batch: Copy;
}

/** Display names for the subject strings used in `Course.subjects`. */
export const subjectNames: Record<string, Copy> = {
  Mathematics: { en: "Mathematics", od: "ଗଣିତ" },
  Science: { en: "Science", od: "ବିଜ୍ଞାନ" },
  "Logical Reasoning": { en: "Logical Reasoning", od: "ଯୁକ୍ତିଯୁକ୍ତ ଚିନ୍ତା" },
  English: { en: "English", od: "ଇଂରାଜୀ" },
  "Social Science": { en: "Social Science", od: "ସାମାଜିକ ବିଜ୍ଞାନ" },
  Physics: { en: "Physics", od: "ପଦାର୍ଥ ବିଜ୍ଞାନ" },
  Chemistry: { en: "Chemistry", od: "ରସାୟନ ବିଜ୍ଞାନ" },
  Biology: { en: "Biology", od: "ଜୀବବିଜ୍ଞାନ" },
  IT: { en: "IT", od: "IT" },
  "Advanced Calculus": { en: "Advanced Calculus", od: "ଉନ୍ନତ କ୍ୟାଲକୁଲସ୍" },
  Algebra: { en: "Algebra", od: "ବୀଜଗଣିତ" },
  Analysis: { en: "Analysis", od: "ଆନାଲିସିସ୍" },
};

export function subjectLabel(subject: string): Copy {
  return subjectNames[subject] ?? { en: subject, od: subject };
}

export const courseLevels: { id: CourseLevel; label: Copy }[] = [
  { id: "foundation", label: { en: "Classes 5–8", od: "କକ୍ଷା ୫–୮" } },
  { id: "secondary", label: { en: "Classes 9–10", od: "କକ୍ଷା ୯–୧୦" } },
  { id: "higher", label: { en: "+2 and CHSE", od: "+୨ ଓ CHSE" } },
  { id: "entrance", label: { en: "JEE and NEET", od: "JEE ଓ NEET" } },
  { id: "graduate", label: { en: "Graduate", od: "ସ୍ନାତକ" } },
];

export const courses: Course[] = [
  {
    id: "foundation",
    level: "foundation",
    title: { en: "Foundation Program", od: "ଫାଉଣ୍ଡେସନ୍ ପ୍ରୋଗ୍ରାମ୍" },
    target: { en: "Classes 5–8", od: "କକ୍ଷା ୫–୮" },
    description: {
      en: "A steady start in mathematics, science, and logical reasoning before the board years.",
      od: "ବୋର୍ଡ ପରୀକ୍ଷା ଆଗରୁ ଗଣିତ, ବିଜ୍ଞାନ ଓ ଯୁକ୍ତିଯୁକ୍ତ ଚିନ୍ତାର ଏକ ଦୃଢ଼ ଆରମ୍ଭ।",
    },
    detail: {
      en: "Classes 5 to 8 build the habits students need later for science: reading a problem carefully, writing steps, and asking when something is unclear. Batches follow the school year. Fees and timings are shared when you enquire.",
      od: "କକ୍ଷା ୫ ରୁ ୮ ରେ ଛାତ୍ରଛାତ୍ରୀ ପରବର୍ତ୍ତୀ ବିଜ୍ଞାନ ପାଇଁ ଅଭ୍ୟାସ ଗଢ଼ନ୍ତି: ପ୍ରଶ୍ନକୁ ଧୀରେ ପଢ଼ିବା, ଷ୍ଟେପ୍ ଲେଖିବା, ଓ ବୁଝାପଡ଼ି ନଥିଲେ ପଚାରିବା। ଫି ଓ ସମୟ ପଚାରିଲେ ଜଣାଇ ଦିଆଯିବ।",
    },
    seoDescription:
      "Foundation coaching for Classes 5 to 8 in Trisulia, Cuttack at Ganita Chatasali. Mathematics, science and logical reasoning.",
    subjects: ["Mathematics", "Science", "Logical Reasoning"],
    highlights: [
      { en: "Mathematics, science and logical reasoning", od: "ଗଣିତ, ବିଜ୍ଞାନ ଓ ଯୁକ୍ତିଯୁକ୍ତ ଚିନ୍ତା" },
      { en: "Batches follow the school year", od: "ବ୍ୟାଚ୍ ବିଦ୍ୟାଳୟ ଶିକ୍ଷାବର୍ଷ ଅନୁସାରେ" },
      { en: "Careful reading and written steps from the start", od: "ଆରମ୍ଭରୁ ଧୀରେ ପଢ଼ିବା ଓ ଷ୍ଟେପ୍ ଲେଖିବା" },
    ],
    outcomes: [
      { en: "Read a problem carefully before solving it", od: "ସମାଧାନ ପୂର୍ବରୁ ପ୍ରଶ୍ନକୁ ଧୀରେ ପଢ଼ିବା" },
      { en: "Write clear steps", od: "ସ୍ପଷ୍ଟ ଷ୍ଟେପ୍ ଲେଖିବା" },
      { en: "Ask when something is unclear", od: "ବୁଝାପଡ଼ି ନଥିଲେ ପଚାରିବା" },
    ],
    batch: {
      en: "Batches follow the school year. Timings and fees are shared when you enquire.",
      od: "ବ୍ୟାଚ୍ ବିଦ୍ୟାଳୟ ଶିକ୍ଷାବର୍ଷ ଅନୁସାରେ। ସମୟ ଓ ଫି ପଚାରିଲେ ଜଣାଯିବ।",
    },
  },
  {
    id: "high-school",
    level: "secondary",
    title: { en: "Class 9 & 10", od: "କକ୍ଷା ୯ ଓ ୧୦" },
    target: { en: "CBSE / ICSE / CHSE", od: "CBSE / ICSE / CHSE" },
    description: {
      en: "Board-focused science and mathematics, taught for understanding and for the exam paper.",
      od: "ବୋର୍ଡ ପରୀକ୍ଷା ଭିତ୍ତିକ ବିଜ୍ଞାନ ଓ ଗଣିତ, ବୁଝାମଣା ଓ ଉତ୍ତର ଲେଖା ଉଭୟ ପାଇଁ।",
    },
    detail: {
      en: "Class 9 and 10 cover the school syllabus with regular written practice. Students preparing for CBSE, ICSE, or the state board can ask for the batch that matches their school. A demo class can be booked on WhatsApp.",
      od: "କକ୍ଷା ୯ ଓ ୧୦ ରେ ବିଦ୍ୟାଳୟ ପାଠ୍ୟକ୍ରମ ସହ ନିୟମିତ ଲିଖିତ ଅଭ୍ୟାସ ହୁଏ। CBSE, ICSE କିମ୍ବା ରାଜ୍ୟ ବୋର୍ଡ ପାଇଁ ଉପଯୁକ୍ତ ବ୍ୟାଚ୍ ପଚାରି ପାରିବେ। ଡେମୋ କ୍ଲାସ୍ WhatsApp ରେ ବୁକ୍ କରାଯାଇପାରିବ।",
    },
    seoDescription:
      "Class 9 and 10 science coaching in Cuttack for CBSE, ICSE and state board students at Ganita Chatasali, Trisulia.",
    subjects: ["Science", "Mathematics", "English", "Social Science"],
    highlights: [
      { en: "Science, Mathematics, English and Social Science", od: "ବିଜ୍ଞାନ, ଗଣିତ, ଇଂରାଜୀ ଓ ସାମାଜିକ ବିଜ୍ଞାନ" },
      { en: "Regular written practice", od: "ନିୟମିତ ଲିଖିତ ଅଭ୍ୟାସ" },
      { en: "For CBSE, ICSE and state board students", od: "CBSE, ICSE ଓ ରାଜ୍ୟ ବୋର୍ଡ ଛାତ୍ରଛାତ୍ରୀଙ୍କ ପାଇଁ" },
    ],
    outcomes: [
      { en: "Cover the school syllabus with written practice", od: "ଲିଖିତ ଅଭ୍ୟାସ ସହ ବିଦ୍ୟାଳୟ ପାଠ୍ୟକ୍ରମ ସମ୍ପୂର୍ଣ୍ଣ କରିବା" },
      { en: "Prepare for the board exam paper", od: "ବୋର୍ଡ ପରୀକ୍ଷା ପ୍ରଶ୍ନପତ୍ର ପାଇଁ ପ୍ରସ୍ତୁତ ହେବା" },
    ],
    batch: {
      en: "Ask for the batch that matches your school board. A demo class can be booked on WhatsApp.",
      od: "ଆପଣଙ୍କ ବିଦ୍ୟାଳୟ ବୋର୍ଡ ସହ ମେଳ ଖାଉଥିବା ବ୍ୟାଚ୍ ପଚାରନ୍ତୁ। ଡେମୋ କ୍ଲାସ୍ WhatsApp ରେ ବୁକ୍ କରାଯାଇପାରିବ।",
    },
  },
  {
    id: "plus-two",
    level: "higher",
    title: { en: "+2 Science", od: "+୨ ବିଜ୍ଞାନ" },
    target: { en: "Classes 11 & 12", od: "କକ୍ଷା ୧୧ ଓ ୧୨" },
    description: {
      en: "Higher secondary science with full syllabus coverage for the board years.",
      od: "ଯୁକ୍ତ ଦୁଇ ବିଜ୍ଞାନ ପାଇଁ ସମ୍ପୂର୍ଣ୍ଣ ପାଠ୍ୟକ୍ରମ ସହ ବୋର୍ଡ ପ୍ରସ୍ତୁତି।",
    },
    detail: {
      en: "+2 Science at Ganita Chatasali covers Physics, Chemistry, Mathematics or Biology, and IT for Classes 11 and 12. Classes stay tied to the CHSE pattern, with extra problem practice for students who also have an entrance exam in mind.",
      od: "ଗଣିତ ଚଟଶାଳୀର +୨ ବିଜ୍ଞାନରେ କକ୍ଷା ୧୧ ଓ ୧୨ ପାଇଁ ପଦାର୍ଥ ବିଜ୍ଞାନ, ରସାୟନ, ଗଣିତ କିମ୍ବା ଜୀବବିଜ୍ଞାନ, ଓ IT ପଢ଼ାଯାଏ। କ୍ଲାସ୍ CHSE ଢ଼ାଞ୍ଚା ସହ ମେଳ ଖାଏ, ଏବଂ ପ୍ରବେଶିକା ପରୀକ୍ଷା ପାଇଁ ଅତିରିକ୍ତ ଅଭ୍ୟାସ ମିଳେ।",
    },
    seoDescription:
      "+2 Science coaching in Trisulia, Cuttack. Physics, Chemistry, Mathematics, Biology and IT for Classes 11 and 12 at Ganita Chatasali.",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "IT"],
    highlights: [
      { en: "Physics, Chemistry, Mathematics or Biology, and IT", od: "ପଦାର୍ଥ ବିଜ୍ଞାନ, ରସାୟନ, ଗଣିତ କିମ୍ବା ଜୀବବିଜ୍ଞାନ, ଓ IT" },
      { en: "Classes stay tied to the CHSE pattern", od: "କ୍ଲାସ୍ CHSE ଢ଼ାଞ୍ଚା ସହ ମେଳ ଖାଏ" },
      { en: "Extra problem practice for entrance exams", od: "ପ୍ରବେଶିକା ପରୀକ୍ଷା ପାଇଁ ଅତିରିକ୍ତ ଅଭ୍ୟାସ" },
    ],
    outcomes: [
      { en: "Cover the full syllabus for Classes 11 and 12", od: "କକ୍ଷା ୧୧ ଓ ୧୨ ର ସମ୍ପୂର୍ଣ୍ଣ ପାଠ୍ୟକ୍ରମ ସମାପ୍ତ କରିବା" },
      { en: "Prepare for the board exams", od: "ବୋର୍ଡ ପରୀକ୍ଷା ପାଇଁ ପ୍ରସ୍ତୁତ ହେବା" },
      { en: "Practise extra problems with an entrance exam in mind", od: "ପ୍ରବେଶିକା ପରୀକ୍ଷା ମନରେ ରଖି ଅତିରିକ୍ତ ପ୍ରଶ୍ନ ଅଭ୍ୟାସ କରିବା" },
    ],
    batch: {
      en: "Batch timings and fees are shared when you enquire.",
      od: "ବ୍ୟାଚ୍ ସମୟ ଓ ଫି ପଚାରିଲେ ଜଣାଯିବ।",
    },
  },
  {
    id: "jee",
    level: "entrance",
    title: { en: "JEE Preparation", od: "JEE ପ୍ରସ୍ତୁତି" },
    target: { en: "Engineering aspirants", od: "ଇଞ୍ଜିନିୟରିଂ ଇଚ୍ଛୁକ" },
    description: {
      en: "Physics, Chemistry, and Mathematics practice aimed at the Joint Entrance Examination.",
      od: "ଯୁଗ୍ମ ପ୍ରବେଶିକା ପରୀକ୍ଷା ପାଇଁ ପଦାର୍ଥ ବିଜ୍ଞାନ, ରସାୟନ ଓ ଗଣିତ ଅଭ୍ୟାସ।",
    },
    detail: {
      en: "JEE preparation sits alongside the +2 syllabus. Students work through numerical problems, timed papers, and doubt classes in Physics, Chemistry, and Mathematics. Ask for the current batch timing and fee when you call or message.",
      od: "JEE ପ୍ରସ୍ତୁତି +୨ ପାଠ୍ୟକ୍ରମ ସହ ଚାଲେ। ପଦାର୍ଥ ବିଜ୍ଞାନ, ରସାୟନ ଓ ଗଣିତରେ ସଂଖ୍ୟାତ୍ମକ ପ୍ରଶ୍ନ, ସମୟବଦ୍ଧ ପରୀକ୍ଷା ଓ ସନ୍ଦେହ କ୍ଲାସ୍ ହୁଏ। ବର୍ତ୍ତମାନ ବ୍ୟାଚ୍ ସମୟ ଓ ଫି ଫୋନ୍ କିମ୍ବା ମେସେଜ୍ ରେ ପଚାରନ୍ତୁ।",
    },
    seoDescription:
      "JEE coaching in Cuttack at Ganita Chatasali, Trisulia. Physics, Chemistry and Mathematics with regular tests.",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    highlights: [
      { en: "Physics, Chemistry and Mathematics", od: "ପଦାର୍ଥ ବିଜ୍ଞାନ, ରସାୟନ ଓ ଗଣିତ" },
      { en: "Runs alongside the +2 syllabus", od: "+୨ ପାଠ୍ୟକ୍ରମ ସହ ଚାଲେ" },
      { en: "Numerical problems, timed papers and doubt classes", od: "ସଂଖ୍ୟାତ୍ମକ ପ୍ରଶ୍ନ, ସମୟବଦ୍ଧ ପରୀକ୍ଷା ଓ ସନ୍ଦେହ କ୍ଲାସ୍" },
    ],
    outcomes: [
      { en: "Work through numerical problems step by step", od: "ସଂଖ୍ୟାତ୍ମକ ପ୍ରଶ୍ନ ଷ୍ଟେପ୍ ଷ୍ଟେପ୍ କରି ସମାଧାନ କରିବା" },
      { en: "Attempt papers within a time limit", od: "ସମୟ ସୀମା ଭିତରେ ପରୀକ୍ଷା ଦେବା" },
      { en: "Get doubts resolved in doubt classes", od: "ସନ୍ଦେହ କ୍ଲାସ୍ ରେ ଅସ୍ପଷ୍ଟତା ଦୂର କରିବା" },
    ],
    batch: {
      en: "Ask for the current batch timing and fee when you call or message.",
      od: "ବର୍ତ୍ତମାନ ବ୍ୟାଚ୍ ସମୟ ଓ ଫି ଫୋନ୍ କିମ୍ବା ମେସେଜ୍ ରେ ପଚାରନ୍ତୁ।",
    },
  },
  {
    id: "neet",
    level: "entrance",
    title: { en: "NEET Preparation", od: "NEET ପ୍ରସ୍ତୁତି" },
    target: { en: "Medical aspirants", od: "ମେଡିକାଲ୍ ଇଚ୍ଛୁକ" },
    description: {
      en: "Physics, Chemistry, and Biology taught for the medical entrance alongside the board course.",
      od: "ବୋର୍ଡ ପାଠ୍ୟକ୍ରମ ସହ ମେଡିକାଲ୍ ପ୍ରବେଶିକା ପାଇଁ ପଦାର୍ଥ ବିଜ୍ଞାନ, ରସାୟନ ଓ ଜୀବବିଜ୍ଞାନ।",
    },
    detail: {
      en: "NEET students cover Biology in detail, with Physics and Chemistry kept at entrance level. Diagrams, revision, and regular tests are part of the week. Batch size, fees, and a demo class are confirmed by the academic counsellor.",
      od: "NEET ଛାତ୍ରଛାତ୍ରୀ ଜୀବବିଜ୍ଞାନକୁ ବିସ୍ତାରରେ ପଢ଼ନ୍ତି, ପଦାର୍ଥ ବିଜ୍ଞାନ ଓ ରସାୟନ ପ୍ରବେଶିକା ସ୍ତରରେ ରହେ। ଚିତ୍ର, ପୁନରାବୃତ୍ତି ଓ ନିୟମିତ ପରୀକ୍ଷା ସପ୍ତାହର ଅଂଶ। ବ୍ୟାଚ୍ ଆକାର, ଫି ଓ ଡେମୋ କ୍ଲାସ୍ ପରାମର୍ଶଦାତା ଜଣାଇବେ।",
    },
    seoDescription:
      "NEET coaching in Cuttack at Ganita Chatasali, Trisulia. Physics, Chemistry and Biology for medical aspirants.",
    subjects: ["Physics", "Chemistry", "Biology"],
    highlights: [
      { en: "Physics, Chemistry and Biology", od: "ପଦାର୍ଥ ବିଜ୍ଞାନ, ରସାୟନ ଓ ଜୀବବିଜ୍ଞାନ" },
      { en: "Biology in detail, Physics and Chemistry at entrance level", od: "ଜୀବବିଜ୍ଞାନ ବିସ୍ତାରରେ, ପଦାର୍ଥ ବିଜ୍ଞାନ ଓ ରସାୟନ ପ୍ରବେଶିକା ସ୍ତରରେ" },
      { en: "Diagrams, revision and regular tests", od: "ଚିତ୍ର, ପୁନରାବୃତ୍ତି ଓ ନିୟମିତ ପରୀକ୍ଷା" },
    ],
    outcomes: [
      { en: "Learn Biology in detail", od: "ଜୀବବିଜ୍ଞାନକୁ ବିସ୍ତାରରେ ଶିଖିବା" },
      { en: "Revise regularly, with diagrams", od: "ଚିତ୍ର ସହ ନିୟମିତ ପୁନରାବୃତ୍ତି କରିବା" },
      { en: "Attempt regular tests", od: "ନିୟମିତ ପରୀକ୍ଷା ଦେବା" },
    ],
    batch: {
      en: "Batch size, fees and a demo class are confirmed by the academic counsellor.",
      od: "ବ୍ୟାଚ୍ ଆକାର, ଫି ଓ ଡେମୋ କ୍ଲାସ୍ ପରାମର୍ଶଦାତା ଜଣାଇବେ।",
    },
  },
  {
    id: "chse",
    level: "higher",
    title: { en: "CHSE Odisha", od: "CHSE ଓଡ଼ିଶା" },
    target: { en: "State board students", od: "ରାଜ୍ୟ ବୋର୍ଡ ଛାତ୍ରଛାତ୍ରୀ" },
    description: {
      en: "Coaching that follows the CHSE Odisha science syllabus for the higher secondary exams.",
      od: "ଉଚ୍ଚ ମାଧ୍ୟମିକ ପରୀକ୍ଷା ପାଇଁ CHSE ଓଡ଼ିଶା ବିଜ୍ଞାନ ପାଠ୍ୟକ୍ରମ ଅନୁସାରେ କୋଚିଂ।",
    },
    detail: {
      en: "CHSE batches stay close to the Odisha board textbook and the style of questions students meet in the exam. English-medium and Odia-medium students can ask which batch fits their school. Fees are given on enquiry.",
      od: "CHSE ବ୍ୟାଚ୍ ଓଡ଼ିଶା ବୋର୍ଡ ପୁସ୍ତକ ଓ ପରୀକ୍ଷାର ପ୍ରଶ୍ନ ଶୈଳୀ ସହ ମେଳ ଖାଏ। ଇଂରାଜୀ ଓ ଓଡ଼ିଆ ମାଧ୍ୟମର ଛାତ୍ରଛାତ୍ରୀ ନିଜ ବିଦ୍ୟାଳୟ ପାଇଁ ଉପଯୁକ୍ତ ବ୍ୟାଚ୍ ପଚାରିପାରିବେ। ଫି ପଚାରିଲେ ଜଣାଇ ଦିଆଯିବ।",
    },
    seoDescription:
      "CHSE Odisha +2 science coaching in Cuttack. Ganita Chatasali at Trisulia follows the state board syllabus.",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "IT"],
    highlights: [
      { en: "Stays close to the Odisha board textbook", od: "ଓଡ଼ିଶା ବୋର୍ଡ ପୁସ୍ତକ ସହ ମେଳ ଖାଏ" },
      { en: "Questions in the style of the exam", od: "ପରୀକ୍ଷାର ପ୍ରଶ୍ନ ଶୈଳୀରେ ଅଭ୍ୟାସ" },
      { en: "English-medium and Odia-medium students can ask for a matching batch", od: "ଇଂରାଜୀ ଓ ଓଡ଼ିଆ ମାଧ୍ୟମର ଛାତ୍ରଛାତ୍ରୀ ଉପଯୁକ୍ତ ବ୍ୟାଚ୍ ପଚାରିପାରିବେ" },
    ],
    outcomes: [
      { en: "Cover the CHSE Odisha science syllabus", od: "CHSE ଓଡ଼ିଶା ବିଜ୍ଞାନ ପାଠ୍ୟକ୍ରମ ସମାପ୍ତ କରିବା" },
      { en: "Get used to the style of questions asked in the exam", od: "ପରୀକ୍ଷାରେ ପଚରାଯାଉଥିବା ପ୍ରଶ୍ନ ଶୈଳୀ ସହ ପରିଚିତ ହେବା" },
    ],
    batch: {
      en: "Ask which batch fits your school and medium. Fees are given on enquiry.",
      od: "ଆପଣଙ୍କ ବିଦ୍ୟାଳୟ ଓ ମାଧ୍ୟମ ପାଇଁ କେଉଁ ବ୍ୟାଚ୍ ଉପଯୁକ୍ତ ପଚାରନ୍ତୁ। ଫି ପଚାରିଲେ ଜଣାଯିବ।",
    },
  },
  {
    id: "graduate",
    level: "graduate",
    title: { en: "Graduate Mathematics", od: "ସ୍ନାତକ ଗଣିତ" },
    target: { en: "College students", od: "କଲେଜ ଛାତ୍ରଛାତ୍ରୀ" },
    description: {
      en: "Higher mathematics for BSc and other graduate programmes.",
      od: "BSc ଓ ଅନ୍ୟ ସ୍ନାତକ ପାଠ୍ୟକ୍ରମ ପାଇଁ ଉଚ୍ଚ ଗଣିତ।",
    },
    detail: {
      en: "Graduate mathematics covers the college topics students usually need help with: calculus, algebra, and analysis. Tell the counsellor your semester and college so the batch can be confirmed.",
      od: "ସ୍ନାତକ ଗଣିତରେ କଲେଜ ପାଠ୍ୟର ଯେଉଁ ଅଂଶରେ ସାହାଯ୍ୟ ଲାଗେ ସେଥିରେ ଧ୍ୟାନ: କ୍ୟାଲକୁଲସ୍, ବୀଜଗଣିତ ଓ ଆନାଲିସିସ୍। ସେମିଷ୍ଟାର ଓ କଲେଜର ନାମ କହିଲେ ବ୍ୟାଚ୍ ନିଶ୍ଚିତ ହୋଇପାରିବ।",
    },
    seoDescription:
      "Graduate mathematics coaching in Cuttack for BSc students at Ganita Chatasali, Madhuban, Trisulia.",
    subjects: ["Advanced Calculus", "Algebra", "Analysis"],
    highlights: [
      { en: "Calculus, algebra and analysis", od: "କ୍ୟାଲକୁଲସ୍, ବୀଜଗଣିତ ଓ ଆନାଲିସିସ୍" },
      { en: "Focus on the college topics students usually need help with", od: "କଲେଜ ପାଠ୍ୟର ଯେଉଁ ଅଂଶରେ ସାହାଯ୍ୟ ଲାଗେ ସେଥିରେ ଧ୍ୟାନ" },
      { en: "For BSc and other graduate programmes", od: "BSc ଓ ଅନ୍ୟ ସ୍ନାତକ ପାଠ୍ୟକ୍ରମ ପାଇଁ" },
    ],
    outcomes: [
      { en: "Strengthen calculus, algebra and analysis", od: "କ୍ୟାଲକୁଲସ୍, ବୀଜଗଣିତ ଓ ଆନାଲିସିସ୍ ସୁଦୃଢ଼ କରିବା" },
      { en: "Get help with topics from your own semester", od: "ନିଜ ସେମିଷ୍ଟାରର ବିଷୟରେ ସାହାଯ୍ୟ ପାଇବା" },
    ],
    batch: {
      en: "Tell the counsellor your semester and college so a batch can be confirmed.",
      od: "ସେମିଷ୍ଟାର ଓ କଲେଜର ନାମ କହିଲେ ବ୍ୟାଚ୍ ନିଶ୍ଚିତ ହେବ।",
    },
  },
];

export function getCourse(id: string) {
  return courses.find((course) => course.id === id);
}
