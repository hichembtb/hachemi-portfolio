"use client";

import React, { useRef, useState, ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const count = projects.length;
const step = 360 / count;
const wrap = (index: number) => ((index % count) + count) % count;

/** Same angle expressed between -180 and 180 degrees. */
const signed = (angle: number) => ((((angle + 180) % 360) + 360) % 360) - 180;

const turnTransition = "transition-[rotate] duration-700 ease-out";

export const ProjectWheel: React.FC = () => {
  // Unbounded so the wheel always turns the short way instead of rewinding.
  const [turn, setTurn] = useState(0);
  const [selected, setSelected] = useState(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  const project = projects[selected];

  const turnTo = (next: number) => {
    setTurn(next);
    setSelected(wrap(next));
  };

  // Steps from whichever project is selected, taking the short way to it.
  const move = (direction: 1 | -1) => {
    const offset = signed((selected - turn) * step) / step;
    turnTo(turn + Math.round(offset) + direction);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    move(direction);
    links.current[wrap(selected + direction)]?.focus({ preventScroll: true });
  };

  return (
    <section className="ui-wheel hidden lg:block pb-20" aria-labelledby="project-wheel-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between gap-6 mb-8">
          <h3 id="project-wheel-title" className="text-sm font-bold text-fg">
            Project wheel
          </h3>
          <a href="#gallery" className="link-rule text-sm text-fg-400 hover:text-fg">
            Skip to the gallery
          </a>
        </div>

        <div className="grid grid-cols-12 items-center gap-10">
          <div className="col-span-7" onKeyDown={handleKeyDown}>
            <div className="@container relative mx-auto aspect-square w-full max-w-[min(700px,calc(100svh-7rem))]">
              {/* Orbit line and the marker for the wheel position */}
              <div className="absolute inset-[19%] rounded-full border border-fg/10" />
              <div className="absolute left-1/2 top-0 -translate-x-1/2 border-x-[7px] border-t-[10px] border-x-transparent border-t-signal" />

              <ul>
                {projects.map((item, index) => {
                  const angle = (index - turn) * step;
                  // Cards lean with the wheel but never end up upside down.
                  const tilt = signed(angle) * 0.25;
                  const active = index === selected;
                  const thumb = item.showcase?.thumb;

                  return (
                    <li
                      key={item.slug}
                      className={`pointer-events-none absolute inset-0 ${turnTransition} ${active ? "z-10" : ""}`}
                      style={{ rotate: `${angle}deg` }}
                    >
                      <div
                        className={`absolute left-[39.5%] top-[5%] w-[21%] ${turnTransition}`}
                        style={{ rotate: `${tilt - angle}deg` }}
                      >
                        <Link
                          ref={(node) => {
                            links.current[index] = node;
                          }}
                          href={`/projects/${item.slug}`}
                          // Not onMouseEnter: a card turning under a resting
                          // cursor must not take the selection.
                          onMouseMove={() => setSelected(index)}
                          onFocus={() => setSelected(index)}
                          aria-current={active ? "true" : undefined}
                          data-companion-look
                          className={`ui-wheel-card pointer-events-auto flex aspect-[3/4] flex-col gap-1.5 bg-(--sheet) p-1.5 shadow-xl shadow-black/50 transition-[scale,filter,box-shadow] duration-300 ${
                            active
                              ? "scale-115 ring-2 ring-fg shadow-2xl shadow-black/80"
                              : "brightness-[0.7] ring-1 ring-fg/15"
                          }`}
                          style={{ "--sheet": item.showcase?.color } as React.CSSProperties}
                        >
                          <span className="relative block flex-1 overflow-hidden">
                            <Image
                              src={thumb?.src ?? item.coverImage}
                              alt=""
                              fill
                              sizes="400px"
                              className="object-cover"
                              style={{ objectPosition: thumb?.position }}
                            />
                          </span>
                          <span className="ui-wheel-caption line-clamp-1 px-1 pb-0.5 text-center text-xs font-semibold text-fg">
                            {item.title}
                          </span>
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Hub */}
              <div className="ui-wheel-hub absolute inset-[35%] rounded-full border border-fg/15">
                <svg viewBox="0 0 100 100" className="absolute inset-0 text-fg/40" aria-hidden="true">
                  <path id="wheel-lettering" fill="none" d="M50,50 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
                  <text fill="currentColor" fontSize="5.5" letterSpacing="2.2">
                    <textPath href="#wheel-lettering" textLength="255">
                      PROJECTS · PROJECTS · PROJECTS ·
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center gap-2">
                  <button type="button" onClick={() => move(-1)} aria-label="Previous project" className="ui-icon-button p-2.5 border border-fg/30 hover:border-signal hover:bg-signal text-fg transition-colors cursor-pointer">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="min-w-10 text-center text-sm tabular-nums text-fg">
                    {selected + 1} / {count}
                  </span>
                  <button type="button" onClick={() => move(1)} aria-label="Next project" className="ui-icon-button p-2.5 border border-fg/30 hover:border-signal hover:bg-signal text-fg transition-colors cursor-pointer">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-5 space-y-5">
            <ViewTransition name={`cover-${project.slug}`} share="auto" default="none">
            <div className="ui-frame bg-paper p-2">
            <div className="relative aspect-video overflow-hidden">
              {projects.map((item, index) => (
                <Image
                  key={item.slug}
                  src={item.coverImage}
                  alt={index === selected ? item.title : ""}
                  fill
                  sizes="(max-width: 1280px) 40vw, 500px"
                  className={`object-cover transition-opacity duration-300 ${index === selected ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
            </div>
            </ViewTransition>

            <div className="min-h-44 space-y-3" aria-live="polite">
              <p className="text-sm text-fg-400">
                {project.category} · {project.platforms?.join(" · ") ?? project.status}
              </p>
              <h4 className="display text-3xl text-fg">{project.title}</h4>
              <p className="text-base leading-relaxed text-fg-300">{project.tagline}</p>
            </div>

            <Link href={`/projects/${project.slug}`} className="btn btn-signal">
              View case study
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
