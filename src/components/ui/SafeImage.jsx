"use client";

import React, { useState } from "react";
import Image from "next/image";
import { IMAGE_PLACEHOLDER } from "./imagePlaceholder.js";

export { IMAGE_PLACEHOLDER };

// Shows a neutral placeholder instead of a broken-image icon when a photo is
// missing or fails to load. Keeps the same size, so the layout never shifts.
export default function SafeImage({ src, alt, fill, sizes, priority = false, ...rest }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = !src || failedSrc === src;
  const resolved = failed ? IMAGE_PLACEHOLDER : src;

  if (fill) {
    return (
      <Image
        {...rest}
        src={resolved}
        alt={alt}
        fill
        sizes={sizes || "100vw"}
        priority={priority}
        onError={() => setFailedSrc(src)}
      />
    );
  }

  // Use next/image for local/static paths; fall back to <img> for unknown URLs.
  const isLocal = typeof resolved === "string" && (resolved.startsWith("/") || resolved.startsWith("data:"));
  if (isLocal && !resolved.startsWith("data:")) {
    return (
      <Image
        {...rest}
        src={resolved}
        alt={alt}
        width={rest.width || 800}
        height={rest.height || 1000}
        sizes={sizes || "(max-width: 768px) 100vw, 33vw"}
        priority={priority}
        onError={() => setFailedSrc(src)}
      />
    );
  }

  return <img {...rest} src={resolved} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" onError={() => setFailedSrc(src)} />;
}
