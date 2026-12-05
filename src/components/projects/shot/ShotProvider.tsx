"use client";

import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Project } from "@/types";
import type { Shot } from "./ShotStage";
import { currentTheme } from "@/themes/store";
import { signalCompanion } from "@/components/companion/events";

// The overlay is only downloaded once a visitor shows interest in a card.
const loadStage = () => import("./ShotStage");
// Only themes that reveal with the shot download its effects.
const loadPlayer = async () =>
  currentTheme().projectReveal === "shot" ? (await import("./timeline")).playShot : null;

let shotsFired = 0;

interface ShotApi {
  preload: () => void;
  shoot: (project: Project, event: React.MouseEvent<HTMLElement>) => void;
}

const ShotContext = createContext<ShotApi | null>(null);

/** Null outside a provider, where cards behave as ordinary links. */
export const useShot = () => useContext(ShotContext);

export const ShotProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const busy = useRef(false);
  const [active, setActive] = useState<(Shot & { Stage: Awaited<ReturnType<typeof loadStage>>["default"] }) | null>(null);

  const api = useMemo<ShotApi>(
    () => ({
      preload: () => void Promise.all([loadStage(), loadPlayer()]).catch(() => {}),
      shoot: (project, event) => {
        const trigger = event.currentTarget;
        const card = trigger.closest("article");
        // Without a card or <dialog> support, let the link navigate.
        if (!card || typeof HTMLDialogElement !== "function") return;
        event.preventDefault();
        if (busy.current) return;
        busy.current = true;

        // detail is 0 for keyboard activation, which has no pointer position
        const aim = event.detail === 0 ? null : { x: event.clientX, y: event.clientY };

        signalCompanion({ look: card, mood: "happy", ms: 1400, say: "Good pick!" });

        Promise.all([loadStage(), loadPlayer()]).then(
          ([{ default: Stage }, play]) => {
            if (!card.isConnected) {
              busy.current = false;
              return;
            }
            // Tab then Enter can beat the smooth scroll to the focused card. Finish
            // it before the history entry records the position Back returns to.
            if (!aim) card.scrollIntoView({ block: "nearest", behavior: "instant" });
            window.history.pushState({ shot: project.slug }, "");
            setActive({ Stage, project, card, trigger, aim, play, pace: shotsFired++ ? 0.6 : 1 });
          },
          () => router.push(`/projects/${project.slug}`),
        );
      },
    }),
    [router],
  );

  const done = useCallback(() => {
    busy.current = false;
    setActive(null);
  }, []);

  return (
    <ShotContext.Provider value={api}>
      {children}
      {active && <active.Stage {...active} onDone={done} />}
    </ShotContext.Provider>
  );
};
