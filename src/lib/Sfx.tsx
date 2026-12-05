import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { f } from '../theme';
import { Ev } from './sheetData';

export const SfxLayer: React.FC<{ events: Ev[] }> = ({ events }) => (
  <div style={{ display: 'contents' }}>
    {events.map((e, i) => (
      <Sequence key={i} from={f(e.t)} durationInFrames={Math.max(2, f(e.dur ?? 1.0))}>
        <Audio src={staticFile(`sfx_${e.name}.wav`)} volume={e.vol} playbackRate={e.rate ?? 1} />
      </Sequence>
    ))}
  </div>
);
