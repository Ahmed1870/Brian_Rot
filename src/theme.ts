// ── EIFFEL-1925 — central config ─────────────────────────────────────────────
export const COMP_ID = 'EIFFEL-1925';

// Canvas: HORIZONTAL 1920×1080 (cinematic documentary).
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;

// Voice-over measured with ffprobe: 299.991746s → exactly 9000 frames @30fps.
export const AUDIO_SECONDS = 299.991746;
export const DURATION_IN_FRAMES = 9000;

// Period palette: aged gold, dark brown, charcoal, ivory, limited red.
export const COLORS = {
  deepBg: '#120D09',
  darkBrown: '#2A1B12',
  brown: '#4A3220',
  charcoal: '#26231F',
  smoke: '#4C463E',
  ivory: '#F3EAD8',
  paper: '#E7D9B8',
  paperDark: '#C9B489',
  gold: '#C9A227',
  brass: '#B08D3C',
  brassLight: '#E9D9A6',
  red: '#8E2F24',
  ink: '#1B140E',
  duskSky1: '#2E1E33',
  duskSky2: '#7A3B2E',
  duskSky3: '#D98E4A',
  daySky1: '#8FA3B0',
  daySky2: '#D8C9A3',
  night: '#0D0B10',
};

export const FONT = 'CairoLocal, Cairo, sans-serif';

// Scene boundaries in seconds — plan anchors from the script's word counts
// (estimates, matched so the total equals the measured audio length).
export const SCENE_SECONDS: ReadonlyArray<readonly [number, number]> = [
  [0, 37], // S1 The Impossible Offer
  [37, 73], // S2 Why It Seemed Possible
  [73, 108], // S3 Forging the Official
  [108, 142], // S4 Choosing the Victim
  [142, 181], // S5 The Fake Deal
  [181, 219], // S6 The Second Attempt
  [219, 260], // S7 Legend vs Record
  [260, 300], // S8 How the Trick Worked
];

export interface SceneTiming {
  from: number;
  duration: number;
}

export const SCENES: SceneTiming[] = (() => {
  const timings: SceneTiming[] = [];
  SCENE_SECONDS.forEach(([start, end], i) => {
    const from = i === 0 ? 0 : Math.round(start * FPS);
    const endFrame =
      i === SCENE_SECONDS.length - 1
        ? DURATION_IN_FRAMES
        : Math.round(end * FPS);
    timings.push({ from, duration: endFrame - from });
  });
  return timings;
})();
