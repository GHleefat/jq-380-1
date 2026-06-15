export interface Station {
  id: string;
  name: string;
  frequency: number;
  band: 'AM' | 'FM';
  audioUrl: string;
  description?: string;
}

export interface RadioState {
  isPowered: boolean;
  currentFrequency: number;
  volume: number;
  band: 'AM' | 'FM';
  signalStrength: number;
  currentStation: Station | null;
}

export interface FrequencyRange {
  min: number;
  max: number;
  step: number;
}

export const AM_RANGE: FrequencyRange = { min: 530, max: 1710, step: 10 };
export const FM_RANGE: FrequencyRange = { min: 87.5, max: 108, step: 0.1 };
