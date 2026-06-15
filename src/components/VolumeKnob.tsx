import React from 'react';
import { useVolumeKnob } from '@/hooks/useVolumeKnob';

interface VolumeKnobProps {
  volume: number;
  isPowered: boolean;
  onVolumeChange: (volume: number) => void;
}

export const VolumeKnob: React.FC<VolumeKnobProps> = ({
  volume,
  isPowered,
  onVolumeChange,
}) => {
  const { angle, isDragging, handleMouseDown, knobRef } = useVolumeKnob({
    initialVolume: volume,
    sensitivity: 1.5,
    onVolumeChange,
  });

  const knobLines = Array.from({ length: 50 }, (_, i) => i * 7.2);

  return (
    <div className="relative w-[110px] h-[110px]">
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
        className="absolute inset-[6px] rounded-full"
        style={{
          background: 'linear-gradient(145deg, #1A1A1A 0%, #0D0D0D 100%)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)',
        }}
      >
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          {knobLines.map((deg, i) => {
            const normalizedDeg = deg - 135;
            if (normalizedDeg < -135 || normalizedDeg > 135) return null;
            
            const rad = (normalizedDeg * Math.PI) / 180;
            const isMajor = i % 5 === 0;
            const r1 = isMajor ? 42 : 44;
            const r2 = isMajor ? 47 : 46;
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
      </div>

      <div
        ref={knobRef}
        className={`absolute inset-[14px] rounded-full cursor-grab active:cursor-grabbing transition-transform duration-75 ${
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
        <div
          className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[3px] h-[22px] rounded-full"
          style={{
            background: isPowered
              ? 'linear-gradient(180deg, #7CFC00 0%, #228B22 100%)'
              : 'linear-gradient(180deg, #666 0%, #333 100%)',
            boxShadow: isPowered
              ? '0 0 8px rgba(124,252,0,0.6)'
              : 'inset 0 1px 2px rgba(0,0,0,0.5)',
          }}
        />

        <div
          className="absolute inset-[14px] rounded-full pointer-events-none"
          style={{
            background: `
              radial-gradient(circle at 35% 30%, rgba(255,255,255,0.25) 0%, transparent 40%)
            `,
          }}
        />
      </div>

      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span
          className="text-sm font-bold tracking-[0.2em]"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            color: '#B8860B',
          }}
        >
          VOLUME
        </span>
      </div>

      <div className="absolute -top-6 left-1/2 -translate-x-1/2">
        <div
          className="px-2 py-0.5 rounded text-xs font-bold"
          style={{
            background: isPowered ? 'rgba(124,252,0,0.2)' : 'rgba(0,0,0,0.5)',
            color: isPowered ? '#7CFC00' : '#555',
            fontFamily: "'Roboto Mono', monospace",
            textShadow: isPowered ? '0 0 4px rgba(124,252,0,0.5)' : 'none',
          }}
        >
          {Math.round(volume)}%
        </div>
      </div>
    </div>
  );
};
