import React from "react";
import Image from "next/image";
import { Project } from "@/types";

interface ProjectArtworkProps {
  project: Project;
  sizes: string;
  /** Overrides the default 4:3 frame on large screens. */
  className?: string;
}

// Layers move apart when the surrounding `group` is hovered or holds focus.
const motion =
  "motion-safe:transition-[translate,rotate] motion-safe:duration-500 motion-safe:ease-out";
const lift = `${motion} motion-safe:group-hover:-translate-y-2 motion-safe:group-focus-within:-translate-y-2`;
const fanLeft = `${motion} -rotate-6 motion-safe:group-hover:-rotate-9 motion-safe:group-hover:-translate-x-2 motion-safe:group-focus-within:-rotate-9 motion-safe:group-focus-within:-translate-x-2`;
const fanRight = `${motion} rotate-6 motion-safe:group-hover:rotate-9 motion-safe:group-hover:translate-x-2 motion-safe:group-focus-within:rotate-9 motion-safe:group-focus-within:translate-x-2`;

const print = "ui-print overflow-hidden shadow-2xl shadow-black/50";

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({
  project,
  sizes,
  className = "",
}) => {
  const { showcase, coverImage, title } = project;
  const layers = showcase?.layers ?? [];
  const frame = `relative aspect-[4/3] w-full ${className}`;

  if (showcase?.type === "device") {
    const [device, backLeft, backRight] = layers;

    return (
      <div className={frame}>
        {[backLeft, backRight].map((src, index) => (
          <div
            key={src}
            className={`absolute top-[16%] w-[29%] aspect-[9/16] ${print} ${
              index === 0 ? `left-[1%] ${fanLeft}` : `right-[1%] ${fanRight}`
            }`}
          >
            <Image src={src} alt="" fill sizes="(max-width: 1024px) 30vw, 220px" className="object-cover" />
          </div>
        ))}
        {/* Taller than the frame so the device breaks out of the sheet */}
        <div className={`absolute inset-x-0 -top-[14%] -bottom-[2%] lg:-inset-x-[8%] lg:-top-[26%] lg:-bottom-[12%] ${lift}`}>
          <Image
            src={device}
            alt={`${title} app on a phone`}
            fill
            sizes={sizes}
            className="object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    );
  }

  if (showcase?.type === "screen") {
    return (
      <div className={frame}>
        <div className="absolute inset-y-[6%] left-1/2 aspect-square -translate-x-1/2 rounded-full bg-fg/10" />
        <div className={`absolute inset-x-0 -top-[8%] bottom-0 flex justify-center ${lift}`}>
          <div className="relative h-full aspect-[1104/1980] -rotate-3 rounded-[2rem] border border-fg/20 bg-black shadow-2xl shadow-black/60">
            <div className="absolute inset-1.5 overflow-hidden rounded-[1.6rem]">
              <Image src={layers[0]} alt={`${title} login screen`} fill sizes="(max-width: 768px) 50vw, 260px" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mounted print: the cover keeps its own colours inside an off-white mat.
  return (
    <div className={`${frame} flex items-center`}>
      <figure className={`ui-frame w-full bg-paper p-2 sm:p-3 ${lift}`}>
        <div className="relative aspect-video">
          <Image src={coverImage} alt={title} fill sizes={sizes} className="object-cover" />
        </div>
        <figcaption className="flex justify-between gap-4 pt-2 text-xs font-bold text-ink">
          <span>{title}</span>
          <span className="shrink-0">{project.platforms?.join(" · ") ?? project.status}</span>
        </figcaption>
      </figure>
    </div>
  );
};
