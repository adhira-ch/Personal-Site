"use client";

import Image from "next/image";
import { useState } from "react";

interface ProjectImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ProjectImage({ src, alt, className }: ProjectImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-purple-500/30 to-purple-900/40 ${className ?? ""}`}
      >
        <span className="text-4xl opacity-50">✦</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={`object-cover ${className ?? ""}`}
      onError={() => setFailed(true)}
      sizes="(max-width: 768px) 100vw, 33vw"
    />
  );
}
