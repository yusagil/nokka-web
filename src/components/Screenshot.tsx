import Image from "next/image";

interface ScreenshotProps {
  src: string;
  alt: string;
  /** Intrinsic pixel size of the 2x render. */
  width: number;
  height: number;
  caption?: string;
  /** Preload in <head>: only for the above-the-fold LCP image. */
  preload?: boolean;
  /** Rendered width hint for responsive srcset. */
  sizes?: string;
  className?: string;
}

/**
 * A render from the app's preview tests in a window frame (the app's 12px window corner and line color). The home page
 * draws its screens in HTML for now (`examples/ExampleFigure`) until renders from the current app are made; a render
 * from an older app must not be shown as the current one.
 */
export default function Screenshot({
  src,
  alt,
  width,
  height,
  caption,
  preload = false,
  sizes = "(min-width: 1024px) 560px, 100vw",
  className = "",
}: ScreenshotProps) {
  const image = (
    <div className="overflow-hidden rounded-nk-window border border-nk-line bg-nk-paper shadow-nk">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        preload={preload}
        className="block h-auto w-full"
      />
    </div>
  );

  if (!caption) return <div className={className}>{image}</div>;

  return (
    <figure className={className}>
      {image}
      <figcaption className="mt-3 text-sm leading-relaxed text-nk-muted">{caption}</figcaption>
    </figure>
  );
}
