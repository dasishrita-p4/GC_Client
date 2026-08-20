export interface Course {
  id: string;
  title: string;
  target: string;
  description: string;
  subjects: string[];
}

export const courses: Course[] = [
  {
    id: "foundation",
    title: "Foundation Program",
    target: "Classes 5–8",
    description: "Build a strong base in logical reasoning, problem-solving, and fundamentals of Science and Mathematics.",
    subjects: ["Mathematics", "Science", "Logical Reasoning"]
  },
  {
    id: "high-school",
    title: "Class 9 & 10",
    target: "CBSE / ICSE / CHSE",
    description: "Comprehensive preparation oriented towards board examinations with concept clarity.",
    subjects: ["Science", "Mathematics", "English", "Social Science"]
  },
  {
    id: "plus-two",
    title: "+2 Science",
    target: "Classes 11 & 12",
    description: "In-depth coaching for higher secondary science students ensuring excellent board results.",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "IT"]
  },
  {
    id: "jee",
    title: "JEE Preparation",
    target: "Engineering Aspirants",
    description: "Rigorous training and mock tests designed to crack the Joint Entrance Examination.",
    subjects: ["Physics", "Chemistry", "Mathematics"]
  },
  {
    id: "neet",
    title: "NEET Preparation",
    target: "Medical Aspirants",
    description: "Focused preparation for the National Eligibility cum Entrance Test with expert guidance.",
    subjects: ["Physics", "Chemistry", "Biology"]
  },
  {
    id: "chse",
    title: "CHSE Odisha",
    target: "State Board Students",
    description: "Dedicated coaching strictly adhering to the CHSE Odisha syllabus for maximum scores.",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "IT"]
  },
  {
    id: "graduate",
    title: "Graduate Mathematics",
    target: "College Students",
    description: "Advanced mathematics coaching for BSc and other graduate-level programs.",
    subjects: ["Advanced Calculus", "Algebra", "Analysis"]
  }
];
