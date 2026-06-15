import React from 'react';

interface SignalIndicatorProps {
  strength: number;
  isPowered: boolean;
}

export const SignalIndicator: React.FC<SignalIndicatorProps> = ({ strength, isPowered }) => {
  const bars = [
    { height: 8, threshold: 0.2 },
    { height: 16, threshold: 0.4 },
    { height: 24, threshold: 0.6 },
    { height: 32, threshold: 0.8 },
    { height: 40, threshold: 0.95 },
  ];

  return (
    <div className="relative flex flex-col items-center">
      <div className="flex items-end gap-[6px] h-[50px]">
        {bars.map((bar, index) => {
          const isActive = isPowered && strength >= bar.threshold;
          const isPartial = isPowered && strength >= bar.threshold - 0.1 && strength < bar.threshold;
          const intensity = Math.max(0, (strength - bar.threshold + 0.15) / 0.3);

          return (
            <div
              key={index}
              className="relative w-[12px] rounded-t-[2px]"
              style={{
                height: `${bar.height}px`,
                background: isPowered
                  ? isActive
                    ? `linear-gradient(180deg, 
                        ${intensity > 0.5 ? '#7CFC00' : '#FFD700'} 0%, 
                        ${intensity > 0.5 ? '#228B22' : '#B8860B'} 100%
                      )`
                    : isPartial
                      ? `linear-gradient(180deg, 
                          rgba(255,215,0,0.5) 0%, 
                          rgba(184,134,11,0.3) 100%
                        )`
                      : 'linear-gradient(180deg, #333 0%, #1A1A1A 100%)'
                  : 'linear-gradient(180deg, #333 0%, #1A1A1A 100%)',
                boxShadow: isActive && isPowered
                  ? `
                    0 0 ${4 + intensity * 8}px rgba(${intensity > 0.5 ? '124,252,0' : '255,215,0'}, ${0.3 + intensity * 0.5})
                  `
                  : 'inset 0 1px 2px rgba(0,0,0,0.5)',
                transition: 'all 0.2s ease-out',
              }}
            />
          );
        })}
      </div>

      <div
        className="w-[70px] h-[4px] rounded-full mt-1"
        style={{
          background: 'linear-gradient(180deg, #2C1810 0%, #1A0F0A 100%)',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.7)',
        }}
      />

      <div className="mt-2">
        <span
          className="text-sm font-bold tracking-[0.15em]"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            color: '#B8860B',
          }}
        >
          SIGNAL
        </span>
      </div>

      {isPowered && (
        <div className="mt-1">
          <div
            className="px-2 py-0.5 rounded text-xs font-bold"
            style={{
              background: strength > 0.5 
                ? 'rgba(124,252,0,0.2)' 
                : strength > 0.2 
                  ? 'rgba(255,215,0,0.2)' 
                  : 'rgba(255,69,0,0.2)',
              color: strength > 0.5 
                ? '#7CFC00' 
                : strength > 0.2 
                  ? '#FFD700' 
                  : '#FF6347',
              fontFamily: "'Roboto Mono', monospace",
              textShadow: strength > 0.5 
                ? '0 0 4px rgba(124,252,0,0.5)' 
                : strength > 0.2 
                  ? '0 0 4px rgba(255,215,0,0.5)' 
                  : '0 0 4px rgba(255,69,0,0.5)',
            }}
          >
            {Math.round(strength * 100)}%
          </div>
        </div>
      )}
    </div>
  );
};
