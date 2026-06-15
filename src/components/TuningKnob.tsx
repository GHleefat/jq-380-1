import React from 'react';
import { useKnobDrag } from '@/hooks/useKnobDrag';

interface TuningKnobProps {
  frequency: number;
  band: 'AM' | 'FM';
  isPowered: boolean;
  onFrequencyChange: (frequency: number) => void;
}

export const TuningKnob: React.FC<TuningKnobProps> = ({
  frequency,
  band,
  isPowered,
  onFrequencyChange,
}) => {
  const { angle, isDragging, handleMouseDown, knobRef } = useKnobDrag({
    initialFrequency: frequency,
    band,
    sensitivity: 1.8,
    onFrequencyChange,
  });

  const knobLines = Array.from({ length: 60 }, (_, i) => i * 6);

  return (
    <div className="relative w-[140px] h-[140px]">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'linear-gradient(145deg, #2C1810 0%, #1A0F0A 100%)',
          boxShadow: `
            inset 0 4px 8px rgba(0,0,0,0.8),
            0 0 0 4px #1A0F0A,
            0 0 0 6px #2C1810
          `,
        }}
      />

      <div
        className="absolute inset-[8px] rounded-full"
        style={{
          background: 'linear-gradient(145deg, #1A1A1A 0%, #0D0D0D 100%)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)',
        }}
      />

      <div
        ref={knobRef}
        className={`absolute inset-[16px] rounded-full cursor-grab active:cursor-grabbing transition-transform duration-75 ${
          isDragging ? 'scale-105' : ''
        }`}
        style={{
          background: `
            radial-gradient(circle at 35% 30%, #D4AF37 0%, #B8860B 25%, #8B6914 50%, #6B4F0E 75%, #4A3508 100%)
          `,
          boxShadow: `
            inset 2px 2px 8px rgba(255,255,255,0.3),
            inset -2px -2px 8px rgba(0,0,0,0.5),
            0 4px 16px rgba(0,0,0,0.6),
            0 0 0 2px rgba(0,0,0,0.3)
          `,
          transform: `rotate(${angle}deg)`,
          transition: isDragging ? 'none' : 'transform 0.1s ease-out',
        }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          {knobLines.map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const isMajor = i % 5 === 0;
            const r1 = isMajor ? 40 : 42;
            const r2 = isMajor ? 46 : 45;
            const x1 = 50 + r1 * Math.cos(rad);
            const y1 = 50 + r1 * Math.sin(rad);
            const x2 = 50 + r2 * Math.cos(rad);
            const y2 = 50 + r2 * Math.sin(rad);

            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isMajor ? '#3D2906' : '#5C4510'}
                strokeWidth={isMajor ? 2 : 1}
              />
            );
          })}
        </svg>

        <div
          className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[4px] h-[28px] rounded-full"
          style={{
            background: isPowered
              ? 'linear-gradient(180deg, #FF4444 0%, #CC0000 100%)'
              : 'linear-gradient(180deg, #666 0%, #333 100%)',
            boxShadow: isPowered
              ? '0 0 8px rgba(255,0,0,0.6)'
              : 'inset 0 1px 2px rgba(0,0,0,0.5)',
          }}
        />

        <div
          className="absolute inset-[18px] rounded-full pointer-events-none"
          style={{
            background: `
              radial-gradient(circle at 35% 30%, rgba(255,255,255,0.25) 0%, transparent 40%)
            `,
          }}
        />
      </div>

      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span
          className="text-sm font-bold tracking-[0.2em]"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            color: '#B8860B',
          }}
        >
          TUNING
        </span>
      </div>
    </div>
  );
};
