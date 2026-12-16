import type { ImgHTMLAttributes } from "react";
import type { PhotoSource } from "../lib/photo";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "width" | "height"> & { photo: PhotoSource; sizes: string; alt: string };

/** Loads only when it is about to scroll into view, unless `loading="eager"` is given. */
export function Photo({ photo, loading = "lazy", ...props }: Props) {
  return <img loading={loading} decoding="async" {...photo} {...props} />;
}
