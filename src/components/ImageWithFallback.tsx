import React, { useState } from "react";
import placeholder from "@/assets/placeholder.svg";

type Props = React.ImgHTMLAttributes<HTMLImageElement> & { fallback?: string };

export default function ImageWithFallback({ src, fallback = placeholder, alt = "", ...rest }: Props) {
  const initial = typeof src === "string" ? src : undefined;
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(initial);

  return (
    <img
      src={currentSrc || fallback}
      alt={alt}
      onError={() => {
        if (currentSrc !== fallback) setCurrentSrc(fallback);
      }}
      {...rest}
    />
  );
}
