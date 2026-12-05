"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useTheme } from "@/themes/store";
import { companionEvent, type CompanionSignal } from "./events";
import { Fallback } from "./Fallback";
import type { CompanionScene } from "./scene";

const HIDDEN_KEY = "companion-hidden";
const GREETED_KEY = "companion-greeted";

const read = (key: string) => {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
};
const write = (key: string, on: boolean) => {
  try {
    localStorage.setItem(key, on ? "1" : "0");
  } catch {
    // Storage can be blocked; the choice then lasts for this view.
  }
};

const isField = (target: EventTarget | null) =>
  target instanceof Element && target.matches("input, textarea, select");

/** The floating character of themes that have one. */
export const Companion: React.FC = () => (useTheme().companion ? <Buddy /> : null);

// Only ever rendered in the browser, so storage can be read during the first render.
const Buddy: React.FC = () => {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(() => read(HIDDEN_KEY));
  const [failed, setFailed] = useState(false);
  const [speech, setSpeech] = useState("");
  const [away, setAway] = useState(false);
  const [tucked, setTucked] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<CompanionScene | null>(null);
  const speechTimer = useRef(0);

  const speak = (text: string) => {
    clearTimeout(speechTimer.current);
    setSpeech(text);
    speechTimer.current = window.setTimeout(() => setSpeech(""), 2600);
  };

  // The 3D library is fetched once the page is idle.
  useEffect(() => {
    if (hidden || failed) return;
    let cancelled = false;
    let greeting = 0;

    const load = async () => {
      try {
        const { createCompanion } = await import("./scene");
        if (cancelled) return;
        scene.current = createCompanion(stage.current!, () => setFailed(true));
        if (!scene.current) return setFailed(true);
        if (read(GREETED_KEY)) return;
        greeting = window.setTimeout(() => {
          write(GREETED_KEY, true);
          scene.current?.react("wave", 1900);
          speak("Hi! Nice to see you.");
        }, 600);
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    const idle = "requestIdleCallback" in window;
    const handle = idle ? window.requestIdleCallback(load, { timeout: 2000 }) : window.setTimeout(load, 600);

    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(handle);
      else clearTimeout(handle);
      clearTimeout(greeting);
      scene.current?.destroy();
      scene.current = null;
    };
  }, [hidden, failed]);

  // Reactions to the rest of the page.
  useEffect(() => {
    let hovered: Element | null = null;

    const onSignal = (event: Event) => {
      const { look, mood, ms, say } = (event as CustomEvent<CompanionSignal>).detail;
      if (look) scene.current?.lookAt(look, ms);
      if (mood) scene.current?.react(mood, ms);
      if (say) speak(say);
    };
    const onOver = (event: PointerEvent) => {
      const target = (event.target as Element).closest?.("[data-companion-look]") ?? null;
      if (target && target !== hovered) {
        scene.current?.lookAt(target, 900);
        scene.current?.react("happy", 700);
      }
      hovered = target;
    };
    // Step aside while someone is typing.
    const onFocusIn = (event: FocusEvent) => setAway(isField(event.target));
    const onFocusOut = () => setAway(false);

    window.addEventListener(companionEvent, onSignal);
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      clearTimeout(speechTimer.current);
      window.removeEventListener(companionEvent, onSignal);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  // Duck down when something clickable would be underneath.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const element = box.current;
      if (!element) return;
      const { offsetWidth: width, offsetHeight: height } = element;
      const left = window.innerWidth - width * 0.85;
      const top = window.innerHeight - height;
      setTucked(
        [...document.querySelectorAll("main a, main button, main input, main textarea, footer a, footer button")].some(
          (target) => {
            const rect = target.getBoundingClientRect();
            return rect.width > 0 && rect.right > left && rect.bottom > top && rect.top < window.innerHeight;
          },
        ),
      );
    };
    const queue = () => {
      frame ||= requestAnimationFrame(check);
    };
    const onScroll = () => {
      setSpeech("");
      queue();
    };
    const settled = window.setTimeout(() => {
      queue();
      if (document.querySelector("[data-companion-mood='puzzled']")) scene.current?.react("puzzled", 2500);
    }, 900);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      clearTimeout(settled);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", queue);
    };
  }, [pathname]);

  const toggle = (next: boolean) => {
    write(HIDDEN_KEY, next);
    setSpeech("");
    setHidden(next);
  };

  if (hidden) {
    return (
      <button type="button" onClick={() => toggle(false)} className="ui-buddy-show btn">
        Show buddy
      </button>
    );
  }

  return (
    <div ref={box} className="ui-buddy" data-away={away || undefined} data-tucked={tucked || undefined}>
      <p className="ui-buddy-speech" role="status" data-on={speech ? "" : undefined}>
        {speech}
      </p>
      <div className="ui-buddy-portrait">
        <div ref={stage} className="ui-buddy-stage">
          {failed && <Fallback />}
        </div>
      </div>
      <button
        type="button"
        className="ui-buddy-poke"
        aria-label="Say hi to the companion"
        onClick={() => {
          scene.current?.react(Math.random() < 0.5 ? "wave" : "happy", 1600);
          speak("Hey there!");
        }}
      />
      <button type="button" className="ui-buddy-hide" aria-label="Hide companion" onClick={() => toggle(true)}>
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};
