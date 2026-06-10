import React from 'react';

interface GlobalCanvasWrapperProps {
  children: React.ReactNode;
}

export const GlobalCanvasWrapper: React.FC<GlobalCanvasWrapperProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full relative">
      
      {/* LAYER 1: THE AMBIENT LIGHT BLEND MESH (Base Canvas Container) */}
      <div 
        className="canvas-ambient-mesh"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* LAYER 2: THE CYBERSECURITY MESH MATRIX LAYER (44px Geometric Coordinate Grid) */}
      <div 
        className="canvas-grid-matrix"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 2,
          opacity: 0.35, // Strict 35% line visibility token opacity shield applied
          pointerEvents: 'none',
        }}
      />

      {/* LAYER 3: FUNCTIONAL APPLICATION VIEWPORT LAYER */}
      <div 
        className="w-full relative min-h-screen"
        style={{
          zIndex: 10, // Higher positioning vector safely isolates layout context from background
        }}
      >
        {children}
      </div>
    </div>
  );
};