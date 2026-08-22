import gallery1 from '../assets/Gallary/Gallary photo 1.jpeg';
import gallery2 from '../assets/Gallary/Gallary photo 2.jpeg';
import gallery3 from '../assets/Gallary/Gallary photo 3.jpeg';
import gallery4 from '../assets/Gallary/Gallary Photo 4.jpeg';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Classroom' | 'Campus' | 'Events' | 'Lab';
  image: string;
  description: string;
}

export const galleryData: GalleryItem[] = [
  {
    id: "g1",
    title: "Interactive Classroom Session",
    category: "Classroom",
    image: gallery1,
    description: "Students actively engaged in concept discussions and live problem-solving."
  },
  {
    id: "g2",
    title: "Dedicated Faculty Mentorship",
    category: "Campus",
    image: gallery2,
    description: "Personal doubt clearing and one-on-one academic mentoring for science aspirants."
  },
  {
    id: "g3",
    title: "Smart Learning Infrastructure",
    category: "Classroom",
    image: gallery3,
    description: "Technology-enabled classroom environment with focused academic ambiance."
  },
  {
    id: "g4",
    title: "Student Discussion & Study Space",
    category: "Campus",
    image: gallery4,
    description: "Collaborative peer learning and rigorous mock exam preparation sessions."
  }
];
