import type { Copy } from "../lib/text";

export interface Course {
  id: string;
  title: Copy;
  target: Copy;
  description: Copy;
  detail: Copy;
  seoDescription: string;
  subjects: string[];
}

export const courses: Course[] = [
  {
    id: "foundation",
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
  },
  {
    id: "high-school",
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
  },
  {
    id: "plus-two",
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
  },
  {
    id: "jee",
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
  },
  {
    id: "neet",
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
  },
  {
    id: "chse",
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
  },
  {
    id: "graduate",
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
  },
];

export function getCourse(id: string) {
  return courses.find((course) => course.id === id);
}
