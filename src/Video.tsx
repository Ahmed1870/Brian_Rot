import './loadFont';
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { COLORS, SCENES } from './theme';
import { ip } from './fx';
import { ArchiveMark } from './ArchiveMark';
import { Scene1 } from './scenes/Scene1';
import { Scene2 } from './scenes/Scene2';
import { Scene3 } from './scenes/Scene3';
import { Scene4 } from './scenes/Scene4';
import { Scene5 } from './scenes/Scene5';
import { Scene6 } from './scenes/Scene6';
import { Scene7 } from './scenes/Scene7';
import { Scene8 } from './scenes/Scene8';

const SCENE_COMPONENTS = [
  Scene1,
  Scene2,
  Scene3,
  Scene4,
  Scene5,
  Scene6,
  Scene7,
  Scene8,
];

// one-shot sound effect placed at an absolute frame
const Sfx: React.FC<{ from: number; src: string; volume?: number; dur: number }> = ({
  from,
  src,
  volume = 0.5,
  dur,
}) => (
  <Sequence from={from} durationInFrames={dur}>
    <Audio src={staticFile(src)} volume={volume} />
  </Sequence>
);

export const EiffelVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.deepBg }}>
      {SCENE_COMPONENTS.map((Scene, i) => (
        <Sequence
          key={i}
          from={SCENES[i].from}
          durationInFrames={SCENES[i].duration}
        >
          <Scene />
        </Sequence>
      ))}

      {/* the ONLY human speech in the film — never cut, never replaced */}
      <Audio src={staticFile('voiceover.mp3')} volume={1} />
      {/* low Paris wind / city bed under the narration */}
      <Audio
        src={staticFile('sfx/ambience.mp3')}
        volume={(f) =>
          f < 150
            ? ip(f, [0, 150], [0, 0.085])
            : f > 8820
              ? ip(f, [8820, 9000], [0.085, 0.015])
              : 0.085
        }
      />

      {/* scene-linked sound design (no music anywhere) */}
      <Sfx from={318} src="sfx/paper.wav" volume={0.5} dur={45} />
      <Sfx from={985} src="sfx/hit.wav" volume={0.8} dur={60} />
      <Sfx from={2250} src="sfx/paper.wav" volume={0.38} dur={45} />
      <Sfx from={2300} src="sfx/clock.wav" volume={0.09} dur={120} />
      <Sfx from={2620} src="sfx/stamp.wav" volume={0.7} dur={20} />
      <Sfx from={2880} src="sfx/footsteps.wav" volume={0.42} dur={80} />
      <Sfx from={3560} src="sfx/car.wav" volume={0.38} dur={150} />
      <Sfx from={4400} src="sfx/clock.wav" volume={0.07} dur={120} />
      <Sfx from={5328} src="sfx/fileclose.wav" volume={0.6} dur={25} />
      <Sfx from={5386} src="sfx/door.wav" volume={0.5} dur={35} />
      <Sfx from={5530} src="sfx/train.wav" volume={0.48} dur={180} />
      <Sfx from={5940} src="sfx/paper.wav" volume={0.33} dur={45} />
      <Sfx from={6480} src="sfx/car.wav" volume={0.42} dur={150} />
      <Sfx from={6600} src="sfx/fileclose.wav" volume={0.55} dur={25} />
      <Sfx from={7150} src="sfx/typewriter.wav" volume={0.3} dur={110} />
      <Sfx from={7300} src="sfx/typewriter.wav" volume={0.22} dur={110} />
      <Sfx from={8240} src="sfx/fileclose.wav" volume={0.6} dur={25} />
      <Sfx from={8840} src="sfx/hit_quiet.wav" volume={0.7} dur={40} />

      {/* the case archive mark — frame 0 to 9000, never hidden */}
      <ArchiveMark />
    </AbsoluteFill>
  );
};
