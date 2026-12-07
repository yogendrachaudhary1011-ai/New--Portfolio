import { useResolvedMediaSrc } from "../utils/mediaStore";

export interface MediaVideoProps {
  src: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  controls?: boolean;
}

export function MediaVideo({
  src,
  className,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  controls,
}: MediaVideoProps) {
  const { resolvedSrc } = useResolvedMediaSrc(src);

  if (!resolvedSrc) {
    return <div className={className} aria-hidden="true" />;
  }

  return (
    <video
      src={resolvedSrc}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      controls={controls}
      className={className}
    />
  );
}
