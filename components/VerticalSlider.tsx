import React, { useRef, useEffect } from 'react';
import { LEVEL_DATA } from '../constants';

interface VerticalSliderProps {
  value: number;
  onChange: (val: number) => void;
  isInteracting: boolean;
  setIsInteracting: (val: boolean) => void;
}

const VerticalSlider: React.FC<VerticalSliderProps> = ({ value, onChange, isInteracting, setIsInteracting }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const info = LEVEL_DATA[value];

  // Handle touch/mouse move to calculate level based on height
  const handleMove = (clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const height = rect.height;
    const relativeY = clientY - rect.top;
    
    // Invert because slider goes bottom (1) to top (10)
    // 0px at top = 10, Height px at bottom = 1
    let percentage = 1 - (relativeY / height);
    
    // Clamp
    if (percentage < 0) percentage = 0;
    if (percentage > 1) percentage = 1;

    const rawLevel = percentage * 9 + 1; // map 0-1 to 1-10
    const newLevel = Math.round(rawLevel);
    
    if (newLevel !== value) {
      onChange(newLevel);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setIsInteracting(true);
    handleMove(e.touches[0].clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) { // Primary button pressed
      setIsInteracting(true);
      handleMove(e.clientY);
    }
  };

  const handleEnd = () => setIsInteracting(false);

  // Determine background color based on level
  const getBackgroundStyle = () => {
    return `bg-gradient-to-b ${info.bgGradient}`;
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-[50vh] touch-none select-none relative">
      {/* Background Indicators for Zones */}
      <div className="absolute right-0 top-0 bottom-0 w-full flex flex-col opacity-10 pointer-events-none z-0">
         <div className="flex-1 bg-red-500 flex items-center justify-center text-4xl">⚡</div>
         <div className="flex-1 bg-green-500 flex items-center justify-center text-4xl">☀️</div>
         <div className="flex-1 bg-blue-900 flex items-center justify-center text-4xl">🌑</div>
      </div>

      <div 
        ref={containerRef}
        className="relative w-24 h-full rounded-full bg-gray-200 shadow-inner overflow-hidden cursor-pointer z-10"
        onTouchStart={handleTouchMove}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleEnd}
        onMouseDown={(e) => { setIsInteracting(true); handleMove(e.clientY); }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
      >
        {/* Track Fill */}
        <div 
          className={`absolute bottom-0 w-full transition-all duration-200 ease-out ${getBackgroundStyle()}`}
          style={{ height: `${((value - 1) / 9) * 100}%`, minHeight: '10%' }}
        />
        
        {/* Thumb / Handle */}
        <div 
          className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full shadow-lg border-4 border-white flex items-center justify-center text-4xl transition-all duration-75"
          style={{ bottom: `${((value - 1) / 9) * 100}%` }}
        >
          {info.emoji}
        </div>

        {/* Ruler marks */}
        <div className="absolute inset-0 flex flex-col justify-between py-4 pointer-events-none opacity-30">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="w-full h-px bg-gray-800" />
          ))}
        </div>
      </div>
      
      {/* Floating Level Indicator when Interacting */}
      {isInteracting && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse z-20 whitespace-nowrap">
          Nivel {value}
        </div>
      )}
    </div>
  );
};

export default VerticalSlider;