import kishoreImg from '../assets/Gallary/Kishore Kumar Roul -Physics Lecture.jpeg';
import gitanjaliImg from '../assets/Gallary/Gitanjali Barik - Chemistry Lecture.jpeg';
import rnSirImg from '../assets/Gallary/RN Sir- Biology Lecture.jpeg';
import prabhuImg from '../assets/Gallary/Prabhu Prasad Lenka -IT Lecture.jpeg';
import localVideo from '../assets/Gallary/WhatsApp Video 2026-08-23 at 12.50.20 AM.mp4';

export interface VideoLecture {
  id: string;
  title: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics' | 'Biology' | 'IT' | 'Orientation';
  faculty: string;
  duration: string;
  youtubeUrl: string; // YouTube video or playlist link
  youtubeEmbedUrl?: string; // Embedded iframe link
  localVideoUrl?: string; // Optional local video file
  thumbnail: string;
  description: string;
  views?: string;
}

export const lecturesData: VideoLecture[] = [
  {
    id: "v1",
    title: "Classroom Demo & Coaching Overview",
    subject: "Orientation",
    faculty: "Ganita Chatasali Faculty",
    duration: "Demo Clip",
    youtubeUrl: "https://www.youtube.com/@GanitaChatasali",
    localVideoUrl: localVideo,
    thumbnail: kishoreImg,
    description: "Experience the teaching methodology and interactive classroom environment at Ganita Chatasali.",
    views: "1.2k views"
  },
  {
    id: "v2",
    title: "Laws of Motion & Mechanics Concept Clarity",
    subject: "Physics",
    faculty: "Kishore Kumar Roul",
    duration: "45 mins",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    youtubeEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    thumbnail: kishoreImg,
    description: "Detailed breakdown of Newton's Laws with real-world applications and JEE/NEET problem-solving.",
    views: "2.4k views"
  },
  {
    id: "v3",
    title: "Organic Chemistry Reaction Mechanisms",
    subject: "Chemistry",
    faculty: "Gitanjali Barik",
    duration: "52 mins",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    youtubeEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    thumbnail: gitanjaliImg,
    description: "Mastering reaction pathways, electron movement, and CHSE board exam questions.",
    views: "1.8k views"
  },
  {
    id: "v4",
    title: "Cell Structure & Genetics for NEET Aspirants",
    subject: "Biology",
    faculty: "R. N. Sir",
    duration: "48 mins",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    youtubeEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    thumbnail: rnSirImg,
    description: "In-depth diagrams and conceptual clarity for NEET medical entrance and board exams.",
    views: "3.1k views"
  },
  {
    id: "v5",
    title: "Introduction to Computer Logic & Python",
    subject: "IT",
    faculty: "Prabhu Prasad Lenka",
    duration: "40 mins",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    youtubeEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    thumbnail: prabhuImg,
    description: "Foundational programming concepts, flowchart logic, and IT curriculum overview.",
    views: "950 views"
  }
];
