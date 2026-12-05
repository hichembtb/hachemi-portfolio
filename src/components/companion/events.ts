export type Mood = "wave" | "happy" | "surprised" | "puzzled";

export interface CompanionSignal {
  mood?: Mood;
  /** Element to glance at. */
  look?: Element;
  ms?: number;
  say?: string;
}

export const companionEvent = "companion";

/** Does nothing unless a companion is on screen. */
export const signalCompanion = (detail: CompanionSignal) =>
  window.dispatchEvent(new CustomEvent<CompanionSignal>(companionEvent, { detail }));
