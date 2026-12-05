"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

interface ProjectGalleryProps {
  images: string[];
  portraitImages?: string[];
  title: string;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  images,
  portraitImages = [],
  title,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selectedImage) dialogRef.current?.showModal();
  }, [selectedImage]);

  if (!images || images.length === 0) return null;

  const hasPortraits = portraitImages.length > 0;
  const close = () => dialogRef.current?.close();

  return (
    <div>
      <div
        className={`grid gap-4 sm:gap-6 ${
          hasPortraits ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1 md:grid-cols-2"
        }`}
      >
        {images.map((img, idx) => {
          const isPortrait = portraitImages.includes(img);

          return (
            <button
              key={img}
              type="button"
              className={`ui-shot group relative overflow-hidden bg-black/40 border border-fg/20 hover:border-fg transition-colors cursor-pointer ${
                isPortrait ? "aspect-[9/16]" : "aspect-video"
              } ${hasPortraits && !isPortrait ? "col-span-full" : ""}`}
              onClick={() => setSelectedImage(img)}
              aria-label={`Enlarge ${title} screenshot ${idx + 1}`}
            >
              <Image
                src={img}
                alt={`${title} Preview screenshot ${idx + 1}`}
                fill
                sizes={
                  isPortrait
                    ? "(max-width: 640px) 50vw, 260px"
                    : "(max-width: 768px) 100vw, 800px"
                }
                className="object-contain"
              />

              <span className="absolute top-3 right-3 p-2 bg-canvas text-fg opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Lightbox: the native dialog handles Escape and focus */}
      {selectedImage && (
        <dialog
          ref={dialogRef}
          className="ui-lightbox fixed inset-0 m-0 w-full h-full max-w-none max-h-none bg-canvas/95 p-4"
          aria-label={`${title} screenshot`}
          onClose={() => setSelectedImage(null)}
          onClick={close}
        >
          <button
            type="button"
            className="ui-icon-button absolute top-6 right-6 z-10 p-3 border border-fg/40 bg-canvas hover:bg-fg hover:text-canvas text-fg transition-colors cursor-pointer"
            onClick={close}
            aria-label="Close image preview"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative w-full h-full max-w-5xl mx-auto">
            <Image
              src={selectedImage}
              alt={`${title} High Resolution Preview`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </dialog>
      )}
    </div>
  );
};
