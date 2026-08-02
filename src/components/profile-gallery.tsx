"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProfileGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-rose-tint">
        <Image
          src={images[active]}
          alt={`Photo of ${name}`}
          fill
          sizes="(max-width: 1024px) 100vw, 420px"
          className="object-cover"
          priority
        />
      </div>
      <div className="mt-3 flex gap-3">
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1} of ${name}`}
            className={`relative h-16 w-16 overflow-hidden rounded-lg border transition-colors ${
              active === i ? "border-rose" : "border-border hover:border-border-strong"
            }`}
          >
            <Image src={src} alt="" fill sizes="64px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
