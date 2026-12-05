"use client";

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Project } from "@/types";
import { ProjectDossier } from "./ProjectDossier";
import type { playShot } from "./timeline";

export interface Shot {
  project: Project;
  card: HTMLElement;
  trigger: HTMLElement;
  aim: { x: number; y: number } | null;
  pace: number;
  /** The shot sequence, or null to open the dossier with a plain CSS transition. */
  play: typeof playShot | null;
}

interface ShotStageProps extends Shot {
  onDone: () => void;
}

// A double click must not skip the sequence it has just started.
const SKIP_GRACE_MS = 350;
const layer = "absolute inset-0";

export default function ShotStage({ project, card, trigger, aim, pace, play, onDone }: ShotStageProps) {
  const [firing, setFiring] = useState(play !== null);
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const dim = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLParagraphElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const shards = useRef<HTMLDivElement>(null);
  const fx = useRef<SVGSVGElement>(null);
  const gun = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dossier = useRef<HTMLDivElement>(null);
  const flyers = useRef<HTMLDivElement>(null);
  const run = useRef<ReturnType<typeof playShot> | null>(null);
  const startedAt = useRef(0);
  const closing = useRef(false);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const root = document.documentElement;
    // Lock before measuring; the stable gutter keeps the card from shifting.
    const { overflow, scrollbarGutter } = root.style;
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    element.showModal();
    dossier.current!.focus({ preventScroll: true });
    startedAt.current = performance.now();
    closing.current = false;

    const finishWithoutEffects = () => {
      run.current?.destroy();
      run.current = null;
      setFiring(false);
    };

    if (!play || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishWithoutEffects();
    } else {
      try {
        run.current = play({
          card,
          aim,
          pace,
          touch: window.matchMedia("(pointer: coarse)").matches,
          onSettle: () => setFiring(false),
          elements: {
            dim: dim.current!,
            ghost: ghost.current!,
            stage: stage.current!,
            shards: shards.current!,
            fx: fx.current!,
            gun: gun.current!,
            canvas: canvas.current!,
            dossier: dossier.current!,
            flyers: flyers.current!,
          },
        });
      } catch (error) {
        // The project must be readable even if the effect fails.
        console.error(error);
        // Drop whatever was set up before the failure.
        element.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
        stage.current!.style.display = flyers.current!.style.display = "none";
        finishWithoutEffects();
      }
    }

    return () => {
      run.current?.destroy();
      run.current = null;
      element.close();
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
      if (trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [card, trigger, aim, pace, play]);

  useEffect(() => {
    const width = window.innerWidth;
    const rewind = async () => {
      if (closing.current) return;
      closing.current = true;
      await run.current?.rewind();
      onDone();
    };
    const settle = () => run.current?.settle();
    const onResize = () => {
      if (window.innerWidth !== width) settle();
    };
    const onHide = () => {
      if (document.hidden) settle();
    };

    // Every close path goes through history, so Back and the button agree.
    window.addEventListener("popstate", rewind);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("popstate", rewind);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [onDone]);

  const close = () => {
    if (!closing.current) window.history.back();
  };

  const skip = () => {
    if (firing && performance.now() - startedAt.current > SKIP_GRACE_MS) run.current?.settle();
  };

  // The screenshot lightbox is a dialog inside this one: leave its events alone.
  const isNested = (target: EventTarget) =>
    target instanceof Element && target.closest("dialog") !== dialog.current;

  return createPortal(
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      data-reveal={play ? "shot" : "pop"}
      className="ui-shot-dialog fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-fg backdrop:bg-transparent"
      onPointerDown={skip}
      onKeyDown={(event) => {
        if (isNested(event.target)) return;
        if (event.key === "Escape") {
          event.preventDefault();
          if (firing) run.current?.settle();
          else close();
        } else if (firing && event.key !== "Tab" && !event.repeat) {
          event.preventDefault();
          skip();
        } else if (event.repeat && event.key === "Enter") {
          event.preventDefault();
        }
      }}
      onCancel={(event) => {
        if (isNested(event.target)) return;
        event.preventDefault();
        close();
      }}
      onClose={(event) => {
        // Browsers may force a close; the open check ignores our own remounts.
        if (event.target === dialog.current && !dialog.current.open) close();
      }}
    >
      <div ref={dim} className={`ui-dim ${layer} bg-canvas`} />
      <p
        ref={ghost}
        aria-hidden="true"
        className={`ui-ghost ${layer} display pointer-events-none flex items-center justify-center text-center text-[clamp(3.5rem,14vw,14rem)] break-words text-signal opacity-0`}
      >
        {project.title}
      </p>
      <div ref={stage} aria-hidden="true" className={`${layer} pointer-events-none overflow-hidden`}>
        <div ref={shards} className={`${layer} [perspective:1100px]`} />
        <svg ref={fx} className={`${layer} h-full w-full overflow-visible`} />
        <div ref={gun} className="absolute top-0 left-0 h-[230px] w-[360px] opacity-0" />
        <canvas ref={canvas} className={`${layer} h-full w-full`} />
      </div>
      <div
        ref={dossier}
        tabIndex={-1}
        className={`ui-dossier-scroll ${layer} overflow-y-auto overscroll-contain outline-none ${firing ? "pointer-events-none" : ""}`}
      >
        <ProjectDossier project={project} titleId={titleId} onClose={close} />
      </div>
      <div ref={flyers} aria-hidden="true" className={`${layer} pointer-events-none`} />
      {firing && (
        <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-fg/60">
          Click or press any key to skip
        </p>
      )}
    </dialog>,
    document.body,
  );
}
