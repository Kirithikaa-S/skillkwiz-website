import Image, { type ImageProps } from "next/image";

// An animated GIF that is swapped for its still frame when reduced motion is requested.
export default function MotionImage(props: ImageProps & { src: string }) {
  return (
    <picture className="contents">
      <source media="(prefers-reduced-motion: reduce)" srcSet={props.src.replace(/\.gif$/, "-still.png")} />
      <Image {...props} alt={props.alt} />
    </picture>
  );
}
