import React, { useState } from "react";

export const IMAGE_PLACEHOLDER = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#f4f4f2"/><text x="200" y="255" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" letter-spacing="3" fill="#9a9a94">IMAGE UNAVAILABLE</text></svg>'
)}`;

// Shows a neutral placeholder instead of a broken-image icon when a photo is
// missing or fails to load. Keeps the same size, so the layout never shifts.
export default function SafeImage({ src, alt, ...rest }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = !src || failedSrc === src;
  return <img {...rest} src={failed ? IMAGE_PLACEHOLDER : src} alt={alt} onError={() => setFailedSrc(src)} />;
}
