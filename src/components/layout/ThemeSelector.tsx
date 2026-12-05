"use client";

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Check, Palette } from "lucide-react";
import { themes, type ThemeId } from "@/themes/config";
import { applyTheme, setTheme, storedThemeId, useTheme, watchThemeColor } from "@/themes/store";
import { signalCompanion } from "@/components/companion/events";

export const ThemeSelector: React.FC = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const options = useRef<(HTMLButtonElement | null)[]>([]);
  const menuId = useId();

  // React's development remount can reset <html>.
  useLayoutEffect(() => applyTheme(storedThemeId()), []);
  useEffect(watchThemeColor, []);

  useEffect(() => {
    if (!open) return;
    const selected = themes.findIndex((item) => item.id === storedThemeId());
    options.current[selected]?.focus({ preventScroll: true });
    signalCompanion({ look: button.current!, mood: "surprised", ms: 900 });

    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  const choose = (id: ThemeId) => {
    const rect = button.current!.getBoundingClientRect();
    close();
    setTheme(id, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  // Arrows move focus; Enter or Space picks, so browsing does not repaint the site.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    const step = ["ArrowDown", "ArrowRight"].includes(event.key)
      ? 1
      : ["ArrowUp", "ArrowLeft"].includes(event.key)
        ? -1
        : 0;
    if (!step) return;
    event.preventDefault();
    const index = options.current.indexOf(document.activeElement as HTMLButtonElement);
    options.current[(index + step + themes.length) % themes.length]?.focus();
  };

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`Choose theme (current: ${theme.label})`}
        title="Choose theme"
        className="ui-theme-button block cursor-pointer p-2 text-fg-300 hover:text-fg"
      >
        <Palette className="h-5 w-5" aria-hidden="true" />
      </button>

      {open && (
        <div
          id={menuId}
          role="radiogroup"
          aria-label="Theme"
          onKeyDown={onKeyDown}
          className="ui-theme-menu absolute right-0 top-full mt-3 w-60 border border-fg/30 bg-canvas p-2 text-fg"
        >
          {themes.map((item, index) => {
            const active = item.id === theme.id;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  options.current[index] = node;
                }}
                type="button"
                role="radio"
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                onClick={() => choose(item.id)}
                className="ui-theme-option flex w-full cursor-pointer items-center gap-3 border border-transparent p-2 text-sm font-bold aria-checked:border-fg"
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-14 shrink-0 items-end gap-1 border border-fg/30 p-1.5"
                  style={{ backgroundColor: item.preview.canvas }}
                >
                  {item.preview.swatches.map((color) => (
                    <span key={color} className="h-3 w-3" style={{ backgroundColor: color }} />
                  ))}
                </span>
                {item.label}
                {active && <Check className="ml-auto h-4 w-4" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
