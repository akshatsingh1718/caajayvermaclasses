/** Large photos ship in two widths (see scripts/compress-images.sh). */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return width <= 750 ? src.replace(/\.webp$/, '-750.webp') : src;
}
