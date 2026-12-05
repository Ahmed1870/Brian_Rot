export const COMP_ID = 'EXC-L08-ConditionalLogic';
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const AUDIO_FILE = 'voiceover_lesson_08.mp3';
export const AUDIO_SECONDS = 300.042449;
export const DURATION_FRAMES = Math.floor(AUDIO_SECONDS * FPS);
export const C = {
  navy: '#142B45',
  teal: '#20A68A',
  light: '#F3F5F7',
  accent: '#F0B84B',
  white: '#FFFFFF',
  xlGreen: '#217346',
  xlGreenDark: '#185C37',
  grid: '#D4D4D4',
  hdr: '#F0F0F0',
};
export const REF_COLORS = ['#2F6FE4', '#E0443E', '#8E44C8', '#2E9E48', '#D9822B'];
export const f = (sec: number) => Math.round(sec * FPS);
