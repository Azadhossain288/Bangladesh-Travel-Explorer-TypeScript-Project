"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";

export default function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative h-72 w-full overflow-hidden rounded-xl bg-slate-100 sm:h-96">
        <Image src={images[active]} alt={title} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 66vw" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {images.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setActive(i)}
              className={clsx(
                "relative h-16 overflow-hidden rounded-lg border-2 transition-all sm:h-20",
                active === i ? "border-primary" : "border-transparent opacity-80 hover:opacity-100"
              )}
            >
              <Image src={img} alt={`${title} ${i + 1}`} fill className="object-cover" sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
