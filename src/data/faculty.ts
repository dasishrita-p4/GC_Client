import kishoreImg from "../assets/Gallary/Kishore Kumar Roul -Physics Lecture.jpeg";
import gitanjaliImg from "../assets/Gallary/Gitanjali Barik - Chemistry Lecture.jpeg";
import rnSirImg from "../assets/Gallary/RN Sir- Biology Lecture.jpeg";
import biologySir2Img from "../assets/Gallary/Biology Sir 2.jpeg";
import prabhuImg from "../assets/Gallary/Prabhu Prasad Lenka -IT Lecture.jpeg";
import ranaSirImg from "../assets/Gallary/Rana Sir -Advisor.jpeg";
import santoshImg from "../assets/Gallary/Santosh Kumar Parida - Admin.jpeg";
import type { Copy } from "../lib/text";

export interface Faculty {
  id: string;
  name: Copy;
  title: Copy;
  experience: Copy;
  specialization: Copy;
  image: string;
  subject: Copy;
  /** Course subject names (see courses.ts) this person teaches. Used to list the matching courses. */
  teaches?: string[];
  /** Add only when the qualification is confirmed by the teacher. It is not shown when missing. */
  qualification?: Copy;
}

export const facultyData: Faculty[] = [
  {
    id: "f1",
    name: { en: "Kishore Kumar Roul", od: "କିଶୋର କୁମାର ରାଉଳ" },
    title: { en: "Physics Lecturer & Mentor", od: "ପଦାର୍ଥ ବିଜ୍ଞାନ ଅଧ୍ୟାପକ ଓ ମେଣ୍ଟର" },
    experience: { en: "12+ years", od: "୧୨+ ବର୍ଷ" },
    specialization: {
      en: "Mechanics, electrodynamics, and JEE/NEET physics",
      od: "ଯାନ୍ତ୍ରିକୀ, ବିଦ୍ୟୁତ୍ ଗତିବିଜ୍ଞାନ ଓ JEE/NEET ପଦାର୍ଥ ବିଜ୍ଞାନ",
    },
    image: kishoreImg,
    subject: { en: "Physics", od: "ପଦାର୍ଥ ବିଜ୍ଞାନ" },
    teaches: ["Physics"],
  },
  {
    id: "f2",
    name: { en: "Gitanjali Barik", od: "ଗୀତାଞ୍ଜଳି ବାରିକ" },
    title: { en: "Chemistry Lecturer", od: "ରସାୟନ ବିଜ୍ଞାନ ଅଧ୍ୟାପିକା" },
    experience: { en: "10+ years", od: "୧୦+ ବର୍ଷ" },
    specialization: {
      en: "Organic, inorganic, and physical chemistry",
      od: "ଜୈବ, ଅଜୈବ ଓ ଭୌତିକ ରସାୟନ",
    },
    image: gitanjaliImg,
    subject: { en: "Chemistry", od: "ରସାୟନ ବିଜ୍ଞାନ" },
    teaches: ["Chemistry"],
  },
  {
    id: "f3",
    name: { en: "R. N. Sir", od: "ଆର୍. ଏନ୍. ସାର୍" },
    title: { en: "Senior Biology Lecturer", od: "ଜ୍ୟେଷ୍ଠ ଜୀବବିଜ୍ଞାନ ଅଧ୍ୟାପକ" },
    experience: { en: "14+ years", od: "୧୪+ ବର୍ଷ" },
    specialization: {
      en: "Botany, zoology, and NEET preparation",
      od: "ଉଦ୍ଭିଦ ବିଜ୍ଞାନ, ପ୍ରାଣୀ ବିଜ୍ଞାନ ଓ NEET ପ୍ରସ୍ତୁତି",
    },
    image: rnSirImg,
    subject: { en: "Biology", od: "ଜୀବବିଜ୍ଞାନ" },
    teaches: ["Biology"],
  },
  {
    id: "f4",
    name: { en: "Senior Biology Faculty", od: "ଜ୍ୟେଷ୍ଠ ଜୀବବିଜ୍ଞାନ ଅଧ୍ୟାପକ" },
    title: { en: "Biology Lecturer", od: "ଜୀବବିଜ୍ଞାନ ଅଧ୍ୟାପକ" },
    experience: { en: "10+ years", od: "୧୦+ ବର୍ଷ" },
    specialization: {
      en: "Human physiology, genetics, and CHSE biology",
      od: "ମାନବ ଶରୀରତତ୍ତ୍ୱ, ଆନୁବଂଶିକତା ଓ CHSE ଜୀବବିଜ୍ଞାନ",
    },
    image: biologySir2Img,
    subject: { en: "Biology", od: "ଜୀବବିଜ୍ଞାନ" },
    teaches: ["Biology"],
  },
  {
    id: "f5",
    name: { en: "Prabhu Prasad Lenka", od: "ପ୍ରଭୁ ପ୍ରସାଦ ଲେଙ୍କା" },
    title: { en: "IT & CS Lecturer", od: "ଆଇଟି ଓ କମ୍ପ୍ୟୁଟର ବିଜ୍ଞାନ ଅଧ୍ୟାପକ" },
    experience: { en: "8+ years", od: "୮+ ବର୍ଷ" },
    specialization: {
      en: "Information technology, programming, and computer science",
      od: "ସୂଚନା ପ୍ରଯୁକ୍ତି, ପ୍ରୋଗ୍ରାମିଂ ଓ କମ୍ପ୍ୟୁଟର ବିଜ୍ଞାନ",
    },
    image: prabhuImg,
    subject: { en: "Information Technology", od: "ସୂଚନା ପ୍ରଯୁକ୍ତି" },
    teaches: ["IT"],
  },
  {
    id: "f6",
    name: { en: "Rana Sir", od: "ରଣା ସାର୍" },
    title: { en: "Chief Academic Advisor", od: "ମୁଖ୍ୟ ଶିକ୍ଷା ପରାମର୍ଶଦାତା" },
    experience: { en: "15+ years", od: "୧୫+ ବର୍ଷ" },
    specialization: {
      en: "Academic planning, career guidance, and curriculum",
      od: "ଶିକ୍ଷା ଯୋଜନା, କ୍ୟାରିୟର ମାର୍ଗଦର୍ଶନ ଓ ପାଠ୍ୟକ୍ରମ",
    },
    image: ranaSirImg,
    subject: { en: "Academic Advisor", od: "ଶିକ୍ଷା ପରାମର୍ଶ" },
  },
  {
    id: "f7",
    name: { en: "Santosh Kumar Parida", od: "ସନ୍ତୋଷ କୁମାର ପରିଡ଼ା" },
    title: { en: "Administrative Head", od: "ପ୍ରଶାସନିକ ମୁଖ୍ୟ" },
    experience: { en: "10+ years", od: "୧୦+ ବର୍ଷ" },
    specialization: {
      en: "Student welfare, operations, and academic coordination",
      od: "ଛାତ୍ର କଲ୍ୟାଣ, ପରିଚାଳନା ଓ ଶିକ୍ଷା ସମନ୍ୱୟ",
    },
    image: santoshImg,
    subject: { en: "Administration", od: "ପ୍ରଶାସନ" },
  },
];
