import type { ComponentProps } from "react";

type Props = ComponentProps<"img"> & { src: string; alt: string };

export function media(src: string, width: number) {
  return src.replace("/images/", "/media/" + width + "/") + ".webp";
}

export default function Photo({src, alt, sizes="(max-width: 700px) 94vw, 45vw", ...props}: Props) {
  const variants = [400,960,1600].map(w => encodeURI(media(src,w)) + " " + w + "w");
  // eslint-disable-next-line @next/next/no-img-element
  return <img loading="lazy" decoding="async" {...props} src={src} alt={alt}
    sizes={sizes} srcSet={/\.(jpe?g|png)$/i.test(src) ? variants.join(", ") : undefined} />;
}
