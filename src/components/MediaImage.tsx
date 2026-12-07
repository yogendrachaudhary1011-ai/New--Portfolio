import type { CSSProperties } from "react";
import { cn } from "../utils/cn";
import { useResolvedMediaSrc } from "../utils/mediaStore";

export interface MediaImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  className?: string;
  style?: CSSProperties;
  draggable?: boolean;
  "aria-hidden"?: boolean;
}

export function MediaImage({
  src,
  alt,
  fill,
  width,
  height,
  sizes,
  priority,
  loading,
  className,
  style,
  draggable,
  "aria-hidden": ariaHidden,
}: MediaImageProps) {
  const { resolvedSrc } = useResolvedMediaSrc(src);

  if (!resolvedSrc) {
    return (
      <div
        aria-hidden="true"
        className={cn(fill && "absolute inset-0 h-full w-full", className)}
        style={style}
      />
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      loading={priority ? "eager" : loading ?? "lazy"}
      decoding="async"
      draggable={draggable}
      aria-hidden={ariaHidden}
      className={cn(fill && "absolute inset-0 h-full w-full", className)}
      style={style}
    />
  );
}
