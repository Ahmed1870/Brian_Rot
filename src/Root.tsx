import React from 'react';
import { Composition } from 'remotion';
import { EiffelVideo } from './Video';
import { COMP_ID, DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={COMP_ID}
      component={EiffelVideo}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
