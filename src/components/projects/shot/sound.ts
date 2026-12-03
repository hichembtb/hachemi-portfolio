// Synthesized with Web Audio: no files to download. Off until the visitor opts in.
const KEY = "shot-sound";
let context: AudioContext | null = null;

export const isSoundOn = () => {
  try {
    return localStorage.getItem(KEY) === "on";
  } catch {
    return false;
  }
};

export const setSoundOn = (on: boolean) => {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Storage can be blocked; the choice then lasts only for this view.
  }
};

function noise(duration: number, frequency: number, type: BiquadFilterType, volume: number, delay = 0) {
  if (!isSoundOn()) return;
  context ??= new AudioContext();
  void context.resume();

  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = buffer;
  filter.type = type;
  filter.frequency.value = frequency;
  gain.gain.value = volume;
  source.connect(filter).connect(gain).connect(context.destination);
  source.start(context.currentTime + delay);
}

export const sounds = {
  lock: () => noise(0.04, 3000, "bandpass", 0.25),
  fire: () => {
    noise(0.25, 1800, "lowpass", 0.7);
    noise(0.4, 140, "lowpass", 0.9);
  },
  shatter: () => {
    noise(0.5, 4200, "highpass", 0.25);
    noise(0.2, 6000, "highpass", 0.2, 0.12);
  },
  rewind: () => noise(0.7, 900, "bandpass", 0.2),
};
