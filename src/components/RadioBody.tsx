import React from 'react';

interface RadioBodyProps {
  children: React.ReactNode;
  isPowered: boolean;
}

export const RadioBody: React.FC<RadioBodyProps> = ({ children, isPowered }) => {
  return (
    <div className="relative w-[800px] h-[500px] select-none">
      <div
        className={`absolute inset-0 rounded-[40px] shadow-2xl transition-all duration-500 ${
          isPowered ? 'shadow-amber-900/40' : 'shadow-black/60'
        }`}
        style={{
          background: `
            linear-gradient(145deg, 
              #5D4037 0%, 
              #4E342E 25%, 
              #3E2723 50%, 
              #3E2723 75%, 
              #2C1810 100%
            )
          `,
        }}
      />

      <div
        className="absolute inset-[3px] rounded-[38px]"
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              #4A3728 0px,
              #5D4037 1px,
              #4A3728 2px,
              #5D4037 3px,
              #4A3728 4px
            )
          `,
        }}
      />

      <div
        className="absolute inset-[3px] rounded-[38px] pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 20% 10%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 90%, rgba(0,0,0,0.3) 0%, transparent 50%)
          `,
        }}
      />

      <div
        className="absolute top-0 left-0 right-0 h-[6px] rounded-t-[38px]"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 100%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-[6px] rounded-b-[38px]"
        style={{
          background: 'linear-gradient(0deg, rgba(0,0,0,0.4) 0%, transparent 100%)',
        }}
      />

      <div
        className="absolute top-[20px] left-[20px] right-[20px] h-[8px] rounded-full"
        style={{
          background: 'linear-gradient(180deg, #8B4513 0%, #654321 50%, #4A3020 100%)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), 0 1px 2px rgba(255,255,255,0.1)',
        }}
      />
      <div
        className="absolute bottom-[20px] left-[20px] right-[20px] h-[8px] rounded-full"
        style={{
          background: 'linear-gradient(180deg, #8B4513 0%, #654321 50%, #4A3020 100%)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), 0 1px 2px rgba(255,255,255,0.1)',
        }}
      />

      <div
        className="absolute top-[20px] left-[20px] bottom-[20px] w-[8px] rounded-full"
        style={{
          background: 'linear-gradient(90deg, #8B4513 0%, #654321 50%, #4A3020 100%)',
          boxShadow: 'inset 2px 0 4px rgba(0,0,0,0.5)',
        }}
      />
      <div
        className="absolute top-[20px] right-[20px] bottom-[20px] w-[8px] rounded-full"
        style={{
          background: 'linear-gradient(270deg, #8B4513 0%, #654321 50%, #4A3020 100%)',
          boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.5)',
        }}
      />

      <div className="absolute inset-[60px]">{children}</div>

      <div className="absolute top-[15px] left-1/2 -translate-x-1/2">
        <div
          className="px-6 py-1 rounded-full"
          style={{
            background: 'linear-gradient(180deg, #B8860B 0%, #8B6914 50%, #6B4F0E 100%)',
            boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.3), 0 2px 4px rgba(0,0,0,0.4)',
          }}
        >
          <span
            className="text-sm font-bold tracking-[0.3em]"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              color: '#1A1A1A',
              textShadow: '0 1px 0 rgba(255,255,255,0.3)',
            }}
          >
            VINTAGE RADIO
          </span>
        </div>
      </div>
    </div>
  );
};
