import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { AUDIO_FILE, f, DURATION_FRAMES } from './theme';
import { SCENE_BOUNDS } from './timing';
import './lib/fonts';
import { Scene1, SFX1 } from './scenes/Scene1';
import { Scene2, SFX2 } from './scenes/Scene2';
import { Scene3, SFX3 } from './scenes/Scene3';
import { Scene4, SFX4 } from './scenes/Scene4';
import { Scene5, SFX5 } from './scenes/Scene5';
import { Scene6, SFX6 } from './scenes/Scene6';
import { TitleCard, OutroCard } from './lib/Cards';
import { SfxLayer } from './lib/Sfx';

const B = SCENE_BOUNDS; // [0, s2, s3, s4, s5, s6, outro]
export const ALL_SFX = [...SFX1, ...SFX2, ...SFX3, ...SFX4, ...SFX5, ...SFX6].filter((e) => e.t > 3.0);
const scene = (i: number, el: React.ReactNode) => (
  <Sequence from={f(B[i])} durationInFrames={f(B[i + 1]) - f(B[i])}>{el}</Sequence>
);
export const Lesson: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, background: '#fff' }}>
    <Audio src={staticFile(AUDIO_FILE)} />
    {scene(0, <Scene1 />)}
    {scene(1, <Scene2 />)}
    {scene(2, <Scene3 />)}
    {scene(3, <Scene4 />)}
    {scene(4, <Scene5 />)}
    {scene(5, <Scene6 />)}
    <Sequence from={0} durationInFrames={f(3.0)}><TitleCard /></Sequence>
    <Sequence from={f(B[6])} durationInFrames={DURATION_FRAMES - f(B[6])}><OutroCard /></Sequence>
    <SfxLayer events={ALL_SFX} />
  </div>
);
