import React, { useMemo } from 'react';
import { getFrequencyRange, formatFrequency, frequencyToAngle } from '@/utils/audio';
import { STATIONS } from '@/data/stations';

interface FrequencyDialProps {
  frequency: number;
  band: 'AM' | 'FM';
  isPowered: boolean;
  signalStrength: number;
}

export const FrequencyDial: React.FC<FrequencyDialProps> = ({
  frequency,
  band,
  isPowered,
  signalStrength,
}) => {
  const range = getFrequencyRange(band);
  const needleAngle = frequencyToAngle(frequency, band);

  const dialMarks = useMemo(() => {
    const marks: { value: number; major: boolean; label?: string }[] = [];
    const step = band === 'FM' ? 2 : 100;
    const labelStep = band === 'FM' ? 4 : 200;

    for (let v = range.min; v <= range.max; v += step) {
      const isMajor = (v - range.min) % labelStep === 0;
      marks.push({
        value: v,
        major: isMajor,
        label: isMajor ? (band === 'FM' ? v.toFixed(0) : Math.round(v).toString()) : undefined,
      });
    }
    return marks;
  }, [range, band]);

  const stationMarkers = useMemo(() => {
    return STATIONS.filter(s => s.band === band).map(station => ({
      ...station,
      angle: frequencyToAngle(station.frequency, band),
    }));
  }, [band]);

  return (
    <div className="relative w-full h-[200px]">
      <div
        className="absolute inset-0 rounded-[20px] overflow-hidden"
        style={{
          background: isPowered
            ? `
              radial-gradient(ellipse at center, rgba(255,140,0,0.15) 0%, rgba(255,140,0,0.05) 50%, transparent 70%),
              linear-gradient(180deg, #1A1A1A 0%, #0D0D0D 50%, #1A1A1A 100%)
            `
            : 'linear-gradient(180deg, #1A1A1A 0%, #0D0D0D 50%, #1A1A1A 100%)',
          boxShadow: `
            inset 0 4px 8px rgba(0,0,0,0.8),
            inset 0 -2px 4px rgba(255,255,255,0.05),
            0 0 0 4px #2C1810,
            0 0 0 6px #1A0F0A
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
                  rgba(255,140,0,0.03) 2px,
                  rgba(255,140,0,0.03) 4px
                )`
              : 'none',
          }}
        />

        <div className="absolute top-6 left-8 right-8 bottom-8">
          <svg className="w-full h-full" viewBox="0 0 600 140">
            <defs>
              <linearGradient id="markGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isPowered ? '#FFD700' : '#444'} />
                <stop offset="100%" stopColor={isPowered ? '#B8860B' : '#333'} />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {dialMarks.map((mark, index) => {
              const angle = frequencyToAngle(mark.value, band);
              const normalized = (angle + 120) / 240;
              const x = normalized * 600;
              const height = mark.major ? 25 : 12;
              const y1 = 0;
              const y2 = height;

              return (
                <g key={index}>
                  <line
                    x1={x}
                    y1={y1}
                    x2={x}
                    y2={y2}
                    stroke="url(#markGradient)"
                    strokeWidth={mark.major ? 2 : 1}
                    filter={isPowered ? 'url(#glow)' : undefined}
                  />
                  {mark.label && (
                    <text
                      x={x}
                      y={height + 18}
                      textAnchor="middle"
                      fill={isPowered ? '#FFD700' : '#555'}
                      fontSize="12"
                      fontFamily="'Roboto Mono', monospace"
                      fontWeight="bold"
                      style={{
                        textShadow: isPowered ? '0 0 4px rgba(255,215,0,0.5)' : 'none',
                      }}
                    >
                      {mark.label}
                    </text>
                  )}
                </g>
              );
            })}

            {stationMarkers.map(station => {
              const normalized = (station.angle + 120) / 240;
              const x = normalized * 600;
              return (
                <g key={station.id}>
                  <polygon
                    points={`${x},35 ${x - 5},50 ${x + 5},50`}
                    fill="#FF6B35"
                    opacity={signalStrength > 0.1 ? 0.8 : 0.3}
                  />
                </g>
              );
            })}

            <line
              x1="0"
              y1="140"
              x2="600"
              y2="140"
              stroke="url(#markGradient)"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div
          className="absolute left-1/2 top-6 -translate-x-1/2"
          style={{
            width: '4px',
            height: '168px',
            background: isPowered
              ? 'linear-gradient(180deg, #FF4444 0%, #CC0000 50%, #FF4444 100%)'
              : 'linear-gradient(180deg, #666 0%, #444 50%, #666 100%)',
            boxShadow: isPowered
              ? '0 0 10px rgba(255,0,0,0.6), 0 0 20px rgba(255,0,0,0.3)'
              : 'none',
            borderRadius: '2px',
            zIndex: 10,
            transition: 'all 0.15s ease-out',
            transform: `translateX(calc(-50% + ${(needleAngle / 240) * 100}% * 5.5))`,
          }}
        />

        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-lg"
          style={{
            background: 'rgba(0,0,0,0.6)',
            border: '1px solid #333',
          }}
        >
          <span
            className="text-2xl font-bold tracking-wider"
            style={{
              fontFamily: "'Roboto Mono', monospace",
              color: isPowered ? '#7CFC00' : '#333',
              textShadow: isPowered ? '0 0 8px rgba(124,252,0,0.8)' : 'none',
              letterSpacing: '0.1em',
            }}
          >
            {formatFrequency(frequency, band)}
          </span>
        </div>

        <div className="absolute top-3 left-4">
          <span
            className="text-sm font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              color: band === 'FM' ? (isPowered ? '#7CFC00' : '#333') : '#555',
              letterSpacing: '0.2em',
            }}
          >
            FM
          </span>
        </div>
        <div className="absolute top-3 right-4">
          <span
            className="text-sm font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              color: band === 'AM' ? (isPowered ? '#7CFC00' : '#333') : '#555',
              letterSpacing: '0.2em',
            }}
          >
            AM
          </span>
        </div>

        <div
          className="absolute inset-0 rounded-[20px] pointer-events-none"
          style={{
            background: `
              linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 60%)
            `,
          }}
        />
      </div>
    </div>
  );
};
