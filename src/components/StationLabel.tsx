import React from 'react';
import type { Station } from '@/types/radio';
import { formatFrequency } from '@/utils/audio';

interface StationLabelProps {
  station: Station | null;
  signalStrength: number;
  isPowered: boolean;
}

export const StationLabel: React.FC<StationLabelProps> = ({
  station,
  signalStrength,
  isPowered,
}) => {
  const hasSignal = isPowered && signalStrength > 0.5;

  return (
    <div className="relative w-[200px] h-[80px]">
      <div
        className="absolute inset-0 rounded-[12px] overflow-hidden"
        style={{
          background: isPowered
            ? `
              linear-gradient(180deg, #1A1A1A 0%, #0D0D0D 50%, #1A1A1A 100%)
            `
            : 'linear-gradient(180deg, #1A1A1A 0%, #0D0D0D 100%)',
          boxShadow: `
            inset 0 3px 6px rgba(0,0,0,0.8),
            inset 0 -2px 4px rgba(255,255,255,0.05),
            0 0 0 3px #2C1810,
            0 0 0 5px #1A0F0A
          `,
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isPowered
              ? `repeating-linear-gradient(
                  0deg,
                  transparent 0px,
                  transparent 2px,
                  rgba(124,252,0,0.02) 2px,
                  rgba(124,252,0,0.02) 4px
                )`
              : 'none',
          }}
        />

        <div className="absolute inset-3 flex flex-col items-center justify-center">
          {hasSignal && station ? (
            <>
              <div
                className="text-lg font-bold text-center truncate w-full"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  color: '#7CFC00',
                  textShadow: '0 0 8px rgba(124,252,0,0.8)',
                  letterSpacing: '0.1em',
                  animation: 'fadeIn 0.3s ease-out',
                }}
              >
                {station.name}
              </div>
              <div
                className="text-sm font-mono mt-1"
                style={{
                  color: '#FFD700',
                  textShadow: '0 0 4px rgba(255,215,0,0.6)',
                }}
              >
                {formatFrequency(station.frequency, station.band)}
              </div>
              {station.description && (
                <div
                  className="text-xs mt-1 text-center truncate w-full"
                  style={{
                    color: '#B8860B',
                    fontFamily: "'Roboto Mono', monospace",
                  }}
                >
                  {station.description}
                </div>
              )}
            </>
          ) : (
            <div
              className="text-sm"
              style={{
                fontFamily: "'Roboto Mono', monospace",
                color: isPowered ? '#FF6347' : '#333',
                textShadow: isPowered ? '0 0 4px rgba(255,99,71,0.5)' : 'none',
                animation: isPowered ? 'blink 1s ease-in-out infinite' : 'none',
              }}
            >
              {isPowered ? 'SEARCHING...' : '---'}
            </div>
          )}
        </div>

        <div
          className="absolute inset-0 rounded-[12px] pointer-events-none"
          style={{
            background: `
              linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};
