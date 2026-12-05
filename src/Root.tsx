import React from 'react';
import { Composition } from 'remotion';
import { COMP_ID, FPS, WIDTH, HEIGHT, DURATION_FRAMES } from './theme';
import { Lesson } from './Lesson';

export const RemotionRoot: React.FC = () => (
  <Composition id="EXC-L08-ConditionalLogic" component={Lesson} durationInFrames={DURATION_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
);
export const _ID_CHECK = COMP_ID;
