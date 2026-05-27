import React, { Suspense } from 'react';
import { Scene3DCTA } from './Scene3DCTA';

const ThreeCanvas: React.FC = () => (
  <Suspense fallback={null}>
    <Scene3DServices />
  </Suspense>
);

export default ThreeCanvas;

