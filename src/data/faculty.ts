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
    name: "Dr. Ananya Mishra",
    title: "Senior Physics Faculty",
    experience: "12+ Years",
    specialization: "Physics • JEE • Conceptual Learning",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=800",
    subject: "Physics"
  },
  {
    id: "f2",
    name: "Prof. Satyajit Das",
    title: "Senior Chemistry Faculty",
    experience: "10+ Years",
    specialization: "Chemistry • JEE • NEET",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600&h=800",
    subject: "Chemistry"
  },
  {
    id: "f3",
    name: "Dr. Rahul Pradhan",
    title: "Mathematics Faculty",
    experience: "14+ Years",
    specialization: "Mathematics • JEE • Olympiad",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600&h=800",
    subject: "Mathematics"
  },
  {
    id: "f4",
    name: "Dr. Sneha Mohanty",
    title: "Biology Faculty",
    experience: "9+ Years",
    specialization: "Biology • NEET • Human Physiology",
    image: "https://images.unsplash.com/photo-1594824436951-7f126f51cb32?auto=format&fit=crop&q=80&w=600&h=800",
    subject: "Biology"
  },
  {
    id: "f5",
    name: "Er. Arjun Patnaik",
    title: "IT Faculty",
    experience: "8+ Years",
    specialization: "Computer Science • Programming • IT",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=600&h=800",
    subject: "Information Technology"
  },
  {
    id: "f6",
    name: "Ms. Priyanka Rout",
    title: "Academic Coordinator",
    experience: "7+ Years",
    specialization: "Student Mentoring • Academic Planning",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600&h=800",
    subject: "Administration"
  }
];
