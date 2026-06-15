import React from 'react';

interface BandSwitchProps {
  band: 'AM' | 'FM';
  isPowered: boolean;
  onBandChange: (band: 'AM' | 'FM') => void;
}

export const BandSwitch: React.FC<BandSwitchProps> = ({ band, isPowered, onBandChange }) => {
  return (
    <div className="relative w-[120px] h-[50px]">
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

      <div className="absolute inset-[4px] flex">
        <button
          onClick={() => onBandChange('FM')}
          className={`relative flex-1 rounded-l-[8px] cursor-pointer transition-all duration-300 overflow-hidden ${
            band === 'FM' ? 'z-10' : ''
          }`}
          style={{
            background: band === 'FM'
              ? 'linear-gradient(180deg, #D4AF37 0%, #B8860B 50%, #8B6914 100%)'
              : 'linear-gradient(180deg, #333 0%, #222 100%)',
            boxShadow: band === 'FM' && isPowered
              ? `
                inset 0 2px 4px rgba(255,255,255,0.4),
                inset 0 -2px 4px rgba(0,0,0,0.3),
                0 0 15px rgba(212,175,55,0.5)
              `
              : `
                inset 0 2px 4px rgba(255,255,255,0.1),
                inset 0 -2px 4px rgba(0,0,0,0.3)
              `,
          }}
        >
          <span
            className="text-xl font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              color: band === 'FM' ? '#1A1A1A' : '#666',
              textShadow: band === 'FM' ? '0 1px 0 rgba(255,255,255,0.3)' : 'none',
              letterSpacing: '0.2em',
            }}
          >
            FM
          </span>
        </button>

        <button
          onClick={() => onBandChange('AM')}
          className={`relative flex-1 rounded-r-[8px] cursor-pointer transition-all duration-300 overflow-hidden ${
            band === 'AM' ? 'z-10' : ''
          }`}
          style={{
            background: band === 'AM'
              ? 'linear-gradient(180deg, #D4AF37 0%, #B8860B 50%, #8B6914 100%)'
              : 'linear-gradient(180deg, #333 0%, #222 100%)',
            boxShadow: band === 'AM' && isPowered
              ? `
                inset 0 2px 4px rgba(255,255,255,0.4),
                inset 0 -2px 4px rgba(0,0,0,0.3),
                0 0 15px rgba(212,175,55,0.5)
              `
              : `
                inset 0 2px 4px rgba(255,255,255,0.1),
                inset 0 -2px 4px rgba(0,0,0,0.3)
              `,
          }}
        >
          <span
            className="text-xl font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              color: band === 'AM' ? '#1A1A1A' : '#666',
              textShadow: band === 'AM' ? '0 1px 0 rgba(255,255,255,0.3)' : 'none',
              letterSpacing: '0.2em',
            }}
          >
            AM
          </span>
        </button>
      </div>

      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span
          className="text-sm font-bold tracking-[0.2em]"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            color: '#B8860B',
          }}
        >
          BAND
        </span>
      </div>
    </div>
  );
};
