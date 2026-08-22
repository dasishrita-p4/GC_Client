import kishoreImg from '../assets/Gallary/Kishore Kumar Roul -Physics Lecture.jpeg';
import gitanjaliImg from '../assets/Gallary/Gitanjali Barik - Chemistry Lecture.jpeg';
import rnSirImg from '../assets/Gallary/RN Sir- Biology Lecture.jpeg';
import biologySir2Img from '../assets/Gallary/Biology Sir 2.jpeg';
import prabhuImg from '../assets/Gallary/Prabhu Prasad Lenka -IT Lecture.jpeg';
import ranaSirImg from '../assets/Gallary/Rana Sir -Advisor.jpeg';
import santoshImg from '../assets/Gallary/Santosh Kumar Parida - Admin.jpeg';

export interface Faculty {
  id: string;
  name: string;
  title: string;
  experience: string;
  specialization: string;
  image: string;
  subject: string;
}

export const facultyData: Faculty[] = [
  {
    id: "f1",
    name: "Kishore Kumar Roul",
    title: "Physics Lecturer & Mentor",
    experience: "12+ Years",
    specialization: "Mechanics, Electrodynamics & JEE/NEET Advanced Physics",
    image: kishoreImg,
    subject: "Physics"
  },
  {
    id: "f2",
    name: "Gitanjali Barik",
    title: "Chemistry Lecturer",
    experience: "10+ Years",
    specialization: "Organic, Inorganic & Physical Chemistry Concept Specialist",
    image: gitanjaliImg,
    subject: "Chemistry"
  },
  {
    id: "f3",
    name: "R. N. Sir",
    title: "Senior Biology Lecturer",
    experience: "14+ Years",
    specialization: "Botany, Zoology & NEET Medical Exam Strategy",
    image: rnSirImg,
    subject: "Biology"
  },
  {
    id: "f4",
    name: "Senior Biology Faculty",
    title: "Biology Lecturer",
    experience: "10+ Years",
    specialization: "Human Physiology, Genetics & CHSE Biology Mastery",
    image: biologySir2Img,
    subject: "Biology"
  },
  {
    id: "f5",
    name: "Prabhu Prasad Lenka",
    title: "IT & CS Lecturer",
    experience: "8+ Years",
    specialization: "Information Technology, Programming & Computer Science",
    image: prabhuImg,
    subject: "Information Technology"
  },
  {
    id: "f6",
    name: "Rana Sir",
    title: "Chief Academic Advisor",
    experience: "15+ Years",
    specialization: "Academic Strategy, Career Guidance & Curriculum Design",
    image: ranaSirImg,
    subject: "Academic Advisor"
  },
  {
    id: "f7",
    name: "Santosh Kumar Parida",
    title: "Administrative Head",
    experience: "10+ Years",
    specialization: "Student Welfare, Operations & Academic Coordination",
    image: santoshImg,
    subject: "Administration"
  }
];
