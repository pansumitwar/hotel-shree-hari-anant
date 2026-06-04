"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import { IMAGES } from "@/lib/images";

export function GalleryGrid() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {IMAGES.gallery.map((img, i) => (
          <button
            key={`${img.url}-${i}`}
            type="button"
            onClick={() => setSelected(img.url)}
            className="relative aspect-[4/3] overflow-hidden group cursor-pointer text-left"
          >
            <Image
              src={img.url}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <span className="absolute inset-0 bg-midnight/0 group-hover:bg-midnight/40 transition-colors flex items-end p-4">
              <span className="text-cream text-sm opacity-0 group-hover:opacity-100 transition-opacity font-medium tracking-wide uppercase">
                Enlarge
              </span>
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[60] bg-midnight/95 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-cream hover:text-saffron-light"
            onClick={() => setSelected(null)}
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <div
            className="relative w-full max-w-5xl aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected}
              alt="Gallery full view"
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </>
  );
}
