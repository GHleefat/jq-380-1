import React from 'react';

interface PowerSwitchProps {
  isPowered: boolean;
  onToggle: () => void;
}

export const PowerSwitch: React.FC<PowerSwitchProps> = ({ isPowered, onToggle }) => {
  return (
    <div className="relative w-[80px] h-[50px]">
      <div
        className="absolute inset-0 rounded-[10px]"
        style={{
          background: 'linear-gradient(180deg, #2C1810 0%, #1A0F0A 100%)',
          boxShadow: `
            inset 0 3px 6px rgba(0,0,0,0.7),
            0 0 0 3px #1A0F0A,
            0 0 0 5px #2C1810
          `,
        }}
      />

      <button
        onClick={onToggle}
        className="absolute inset-[6px] rounded-[8px] cursor-pointer transition-all duration-200 overflow-hidden"
        style={{
          background: isPowered
            ? 'linear-gradient(180deg, #FF8C00 0%, #CC6600 50%, #994400 100%)'
            : 'linear-gradient(180deg, #444 0%, #333 50%, #222 100%)',
          boxShadow: isPowered
            ? `
              inset 0 2px 4px rgba(255,255,255,0.4),
              inset 0 -2px 4px rgba(0,0,0,0.4),
              0 0 20px rgba(255,140,0,0.5),
              0 0 40px rgba(255,140,0,0.3)
            `
            : `
              inset 0 2px 4px rgba(255,255,255,0.2),
              inset 0 -2px 4px rgba(0,0,0,0.4)
            `,
        }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: isPowered
              ? 'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.3) 0%, transparent 60%)'
              : 'none',
          }}
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            style={{
              stroke: isPowered ? '#FFF' : '#666',
              strokeWidth: 2.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              filter: isPowered ? 'drop-shadow(0 0 4px rgba(255,255,255,0.8))' : 'none',
            }}
          >
            <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
            <line x1="12" y1="2" x2="12" y2="12" />
          </svg>
        </div>

        <div
          className={`absolute inset-0 transition-opacity duration-200 ${isPowered ? 'opacity-100' : 'opacity-0'}`}
          style={{
            background: `
              linear-gradient(90deg, 
                transparent 0%, 
                rgba(255,255,255,0.2) 50%, 
                transparent 100%
              )
            `,
            animation: 'shimmer 2s ease-in-out infinite',
          }}
        />
      </button>

      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span
          className="text-sm font-bold tracking-[0.2em]"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            color: '#B8860B',
          }}
        >
          POWER
        </span>
      </div>

      <style>{`
        @keyframes shimmer {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};
