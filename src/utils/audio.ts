import type { Station, FrequencyRange } from '@/types/radio';
import { AM_RANGE, FM_RANGE } from '@/types/radio';

export function calculateSignalStrength(
  currentFreq: number,
  stationFreq: number,
  bandwidth: number
): number {
  const diff = Math.abs(currentFreq - stationFreq);
  return Math.exp(-(diff * diff) / (2 * bandwidth * bandwidth));
}

export function getBandwidth(band: 'AM' | 'FM'): number {
  return band === 'AM' ? 15 : 0.8;
}

export function findBestStation(
  currentFreq: number,
  stations: Station[],
  band: 'AM' | 'FM'
): { station: Station | null; strength: number } {
  const bandStations = stations.filter(s => s.band === band);
  const bandwidth = getBandwidth(band);
  
  let bestStation: Station | null = null;
  let maxStrength = 0;

  for (const station of bandStations) {
    const strength = calculateSignalStrength(currentFreq, station.frequency, bandwidth);
    if (strength > maxStrength) {
      maxStrength = strength;
      bestStation = station;
    }
  }

  return { station: bestStation, strength: maxStrength };
}

export function getFrequencyRange(band: 'AM' | 'FM'): FrequencyRange {
  return band === 'AM' ? AM_RANGE : FM_RANGE;
}

export function frequencyToAngle(
  frequency: number,
  band: 'AM' | 'FM'
): number {
  const range = getFrequencyRange(band);
  const normalized = (frequency - range.min) / (range.max - range.min);
  return -120 + normalized * 240;
}

export function angleToFrequency(
  angle: number,
  band: 'AM' | 'FM'
): number {
  const range = getFrequencyRange(band);
  const normalized = (angle + 120) / 240;
  const clamped = Math.max(0, Math.min(1, normalized));
  const freq = range.min + clamped * (range.max - range.min);
  return Math.round(freq / range.step) * range.step;
}

export function getAngleFromEvent(
  clientX: number,
  clientY: number,
  centerX: number,
  centerY: number
): number {
  const dx = clientX - centerX;
  const dy = clientY - centerY;
  return Math.atan2(dy, dx) * (180 / Math.PI);
}

export function createWhiteNoiseGenerator(
  audioContext: AudioContext
): AudioBufferSourceNode {
  const bufferSize = 2 * audioContext.sampleRate;
  const noiseBuffer = audioContext.createBuffer(
    1,
    bufferSize,
    audioContext.sampleRate
  );
  const output = noiseBuffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  const whiteNoise = audioContext.createBufferSource();
  whiteNoise.buffer = noiseBuffer;
  whiteNoise.loop = true;

  return whiteNoise;
}

export function createLowPassFilter(
  audioContext: AudioContext,
  cutoff: number
): BiquadFilterNode {
  const filter = audioContext.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = cutoff;
  filter.Q.value = 0.5;
  return filter;
}

export function formatFrequency(freq: number, band: 'AM' | 'FM'): string {
  if (band === 'FM') {
    return `${freq.toFixed(1)} MHz`;
  }
  return `${Math.round(freq)} kHz`;
}
