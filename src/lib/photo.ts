export type PhotoSource = { src: string; srcSet: string; width: number; height: number };

/** Lists one picture at several widths, so phones do not download the desktop size. */
export function photoSource(files: [url: string, width: number][], ratio: number): PhotoSource {
  const [src, width] = files[files.length - 1];
  return { src, srcSet: files.map(([url, w]) => `${url} ${w}w`).join(", "), width, height: Math.round(width * ratio) };
}
