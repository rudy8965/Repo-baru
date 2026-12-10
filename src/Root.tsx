import React from 'react';
import { Composition } from 'remotion';
import { DUR, Tawa3 } from './Video';
import { FPS, W, H } from './kit';
import { ThumbTawa3 } from './Thumb';

export const Root: React.FC = () => (
  <>
    <Composition id="Tawa3" component={Tawa3} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="ThumbTawa3" component={ThumbTawa3} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
