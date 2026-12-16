import classroom480 from "../assets/optimized/classroom-480.webp";
import classroom800 from "../assets/optimized/classroom-800.webp";
import classroom1200 from "../assets/optimized/classroom-1200.webp";
import faculty480 from "../assets/optimized/faculty-students-480.webp";
import faculty800 from "../assets/optimized/faculty-students-800.webp";
import faculty1200 from "../assets/optimized/faculty-students-1200.webp";
import learning480 from "../assets/optimized/learning-space-480.webp";
import learning800 from "../assets/optimized/learning-space-800.webp";
import learning1200 from "../assets/optimized/learning-space-1200.webp";
import study480 from "../assets/optimized/study-discussion-480.webp";
import study800 from "../assets/optimized/study-discussion-800.webp";
import study1200 from "../assets/optimized/study-discussion-1200.webp";
import { photoSource, type PhotoSource } from "../lib/photo";
import type { Copy } from "../lib/text";

export interface GalleryItem {
  id: string;
  title: Copy;
  category: Copy;
  image: PhotoSource;
  description: Copy;
}

export const classroomPhoto = photoSource([[classroom480, 480], [classroom800, 800], [classroom1200, 1200]], 0.7525);

export const galleryData: GalleryItem[] = [
  {
    id: "g1",
    title: { en: "Classroom session", od: "ଶ୍ରେଣୀଗୃହ କ୍ଲାସ୍" },
    category: { en: "Classroom", od: "ଶ୍ରେଣୀଗୃହ" },
    image: classroomPhoto,
    description: {
      en: "A science class at the whiteboard, with students working through the steps on paper.",
      od: "ହ୍ୱାଇଟ୍ ବୋର୍ଡରେ ବିଜ୍ଞାନ କ୍ଲାସ୍, ଛାତ୍ରଛାତ୍ରୀ ଖାତାରେ ଷ୍ଟେପ୍ କରୁଛନ୍ତି।",
    },
  },
  {
    id: "g2",
    title: { en: "Faculty with students", od: "ଛାତ୍ରଛାତ୍ରୀଙ୍କ ସହ ଶିକ୍ଷକ" },
    category: { en: "Campus", od: "କ୍ୟାମ୍ପସ୍" },
    image: photoSource([[faculty480, 480], [faculty800, 800], [faculty1200, 1200]], 0.7525),
    description: {
      en: "Time with a teacher outside the main lecture, for questions that need a slower explanation.",
      od: "ମୁଖ୍ୟ କ୍ଲାସ୍ ପରେ ଶିକ୍ଷକଙ୍କ ସହ ସମୟ, ଯେଉଁ ପ୍ରଶ୍ନକୁ ଧୀରେ ବୁଝିବା ଦରକାର।",
    },
  },
  {
    id: "g3",
    title: { en: "Learning space", od: "ପଢ଼ା ଘର" },
    category: { en: "Classroom", od: "ଶ୍ରେଣୀଗୃହ" },
    image: photoSource([[learning480, 480], [learning800, 800], [learning1200, 1200]], 0.7525),
    description: {
      en: "The room where daily classes run, set up for board work and note-taking.",
      od: "ଦୈନିକ କ୍ଲାସ୍ ଚାଲୁଥିବା ଘର, ବୋର୍ଡ କାମ ଓ ନୋଟ୍ ପାଇଁ।",
    },
  },
  {
    id: "g4",
    title: { en: "Study and discussion", od: "ପଢ଼ା ଓ ଆଲୋଚନା" },
    category: { en: "Campus", od: "କ୍ୟାମ୍ପସ୍" },
    image: photoSource([[study480, 480], [study800, 800], [study1200, 1200]], 0.7525),
    description: {
      en: "Students comparing answers and working on practice sets together.",
      od: "ଛାତ୍ରଛାତ୍ରୀ ଉତ୍ତର ମେଳାଉଛନ୍ତି ଓ ଏକାଠି ଅଭ୍ୟାସ ସେଟ୍ କରୁଛନ୍ତି।",
    },
  },
];
