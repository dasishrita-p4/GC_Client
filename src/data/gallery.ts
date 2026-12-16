import gallery1 from "../assets/Gallary/Gallary photo 1.jpeg";
import gallery2 from "../assets/Gallary/Gallary photo 2.jpeg";
import gallery3 from "../assets/Gallary/Gallary photo 3.jpeg";
import gallery4 from "../assets/Gallary/Gallary Photo 4.jpeg";
import type { Copy } from "../lib/text";

export interface GalleryItem {
  id: string;
  title: Copy;
  category: Copy;
  image: string;
  description: Copy;
}

export const galleryData: GalleryItem[] = [
  {
    id: "g1",
    title: { en: "Classroom session", od: "ଶ୍ରେଣୀଗୃହ କ୍ଲାସ୍" },
    category: { en: "Classroom", od: "ଶ୍ରେଣୀଗୃହ" },
    image: gallery1,
    description: {
      en: "A science class at the whiteboard, with students working through the steps on paper.",
      od: "ହ୍ୱାଇଟ୍ ବୋର୍ଡରେ ବିଜ୍ଞାନ କ୍ଲାସ୍, ଛାତ୍ରଛାତ୍ରୀ ଖାତାରେ ଷ୍ଟେପ୍ କରୁଛନ୍ତି।",
    },
  },
  {
    id: "g2",
    title: { en: "Faculty with students", od: "ଛାତ୍ରଛାତ୍ରୀଙ୍କ ସହ ଶିକ୍ଷକ" },
    category: { en: "Campus", od: "କ୍ୟାମ୍ପସ୍" },
    image: gallery2,
    description: {
      en: "Time with a teacher outside the main lecture, for questions that need a slower explanation.",
      od: "ମୁଖ୍ୟ କ୍ଲାସ୍ ପରେ ଶିକ୍ଷକଙ୍କ ସହ ସମୟ, ଯେଉଁ ପ୍ରଶ୍ନକୁ ଧୀରେ ବୁଝିବା ଦରକାର।",
    },
  },
  {
    id: "g3",
    title: { en: "Learning space", od: "ପଢ଼ା ଘର" },
    category: { en: "Classroom", od: "ଶ୍ରେଣୀଗୃହ" },
    image: gallery3,
    description: {
      en: "The room where daily classes run, set up for board work and note-taking.",
      od: "ଦୈନିକ କ୍ଲାସ୍ ଚାଲୁଥିବା ଘର, ବୋର୍ଡ କାମ ଓ ନୋଟ୍ ପାଇଁ।",
    },
  },
  {
    id: "g4",
    title: { en: "Study and discussion", od: "ପଢ଼ା ଓ ଆଲୋଚନା" },
    category: { en: "Campus", od: "କ୍ୟାମ୍ପସ୍" },
    image: gallery4,
    description: {
      en: "Students comparing answers and working on practice sets together.",
      od: "ଛାତ୍ରଛାତ୍ରୀ ଉତ୍ତର ମେଳାଉଛନ୍ତି ଓ ଏକାଠି ଅଭ୍ୟାସ ସେଟ୍ କରୁଛନ୍ତି।",
    },
  },
];
