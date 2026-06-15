import { useState, useEffect, useRef, useCallback } from 'react';
import type { Station, RadioState } from '@/types/radio';
import { FM_RANGE } from '@/types/radio';
import { STATIONS } from '@/data/stations';
import { findBestStation, createWhiteNoiseGenerator, getBandwidth } from '@/utils/audio';

interface UseRadioEngineReturn {
  state: RadioState;
  setPower: (isPowered: boolean) => void;
  setFrequency: (frequency: number) => void;
  setVolume: (volume: number) => void;
  setBand: (band: 'AM' | 'FM') => void;
}

export function useRadioEngine(): UseRadioEngineReturn {
  const [state, setState] = useState<RadioState>({
    isPowered: false,
    currentFrequency: FM_RANGE.min,
    volume: 50,
    band: 'FM',
    signalStrength: 0,
    currentStation: null,
  });

  const audioContextRef = useRef<AudioContext | null>(null);
  const noiseSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const noiseGainRef = useRef<GainNode | null>(null);
  const noiseFilterRef = useRef<BiquadFilterNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const audioElementsRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const audioSourcesRef = useRef<Map<string, MediaElementAudioSourceNode>>(new Map());
  const audioGainsRef = useRef<Map<string, GainNode>>(new Map());
  const audioFiltersRef = useRef<Map<string, BiquadFilterNode>>(new Map());

  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      masterGainRef.current = audioContextRef.current.createGain();
      masterGainRef.current.gain.value = 0;
      masterGainRef.current.connect(audioContextRef.current.destination);

      noiseFilterRef.current = audioContextRef.current.createBiquadFilter();
      noiseFilterRef.current.type = 'lowpass';
      noiseFilterRef.current.frequency.value = 2000;
      noiseFilterRef.current.Q.value = 0.7;
      noiseFilterRef.current.connect(masterGainRef.current);

      noiseGainRef.current = audioContextRef.current.createGain();
      noiseGainRef.current.gain.value = 0;
      noiseGainRef.current.connect(noiseFilterRef.current);
    }
  }, []);

  const startNoise = useCallback(() => {
    if (!audioContextRef.current || !noiseGainRef.current) return;

    if (noiseSourceRef.current) {
      noiseSourceRef.current.stop();
      noiseSourceRef.current.disconnect();
    }

    noiseSourceRef.current = createWhiteNoiseGenerator(audioContextRef.current);
    noiseSourceRef.current.connect(noiseGainRef.current);
    noiseSourceRef.current.start();
  }, []);

  const stopNoise = useCallback(() => {
    if (noiseSourceRef.current) {
      noiseSourceRef.current.stop();
      noiseSourceRef.current.disconnect();
      noiseSourceRef.current = null;
    }
  }, []);

  const loadStationAudio = useCallback((station: Station) => {
    if (!audioContextRef.current || !masterGainRef.current) return;

    if (audioElementsRef.current.has(station.id)) return;

    const audio = new Audio(station.audioUrl);
    audio.crossOrigin = 'anonymous';
    audio.loop = true;
    audio.volume = 0;

    const source = audioContextRef.current.createMediaElementSource(audio);
    const filter = audioContextRef.current.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = station.band === 'AM' ? 3000 : 15000;
    filter.Q.value = 0.5;

    const gain = audioContextRef.current.createGain();
    gain.gain.value = 0;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(masterGainRef.current);

    audioElementsRef.current.set(station.id, audio);
    audioSourcesRef.current.set(station.id, source);
    audioFiltersRef.current.set(station.id, filter);
    audioGainsRef.current.set(station.id, gain);

    audio.play().catch(() => {});
  }, []);

  const unloadStationAudio = useCallback((stationId: string) => {
    const audio = audioElementsRef.current.get(stationId);
    const source = audioSourcesRef.current.get(stationId);
    const gain = audioGainsRef.current.get(stationId);
    const filter = audioFiltersRef.current.get(stationId);

    if (audio) {
      audio.pause();
      audio.src = '';
      audioElementsRef.current.delete(stationId);
    }
    if (source) {
      source.disconnect();
      audioSourcesRef.current.delete(stationId);
    }
    if (gain) {
      gain.disconnect();
      audioGainsRef.current.delete(stationId);
    }
    if (filter) {
      filter.disconnect();
      audioFiltersRef.current.delete(stationId);
    }
  }, []);

  const updateAudioMix = useCallback((newState: RadioState) => {
    if (!audioContextRef.current) return;

    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }

    const masterVolume = newState.isPowered ? newState.volume / 100 : 0;
    if (masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(masterVolume, audioContextRef.current.currentTime, 0.05);
    }

    const { station, strength } = findBestStation(
      newState.currentFrequency,
      STATIONS,
      newState.band
    );

    if (noiseGainRef.current) {
      const noiseVolume = (1 - strength) * 0.8;
      noiseGainRef.current.gain.setTargetAtTime(noiseVolume, audioContextRef.current.currentTime, 0.1);
    }

    STATIONS.forEach(s => {
      if (s.band !== newState.band) {
        if (audioElementsRef.current.has(s.id)) {
          unloadStationAudio(s.id);
        }
        return;
      }

      if (!audioElementsRef.current.has(s.id)) {
        loadStationAudio(s);
      }

      const gain = audioGainsRef.current.get(s.id);
      const filter = audioFiltersRef.current.get(s.id);
      const audio = audioElementsRef.current.get(s.id);

      if (gain && filter && audio) {
        const bandwidth = getBandwidth(newState.band);
        const diff = Math.abs(newState.currentFrequency - s.frequency);
        const sStrength = Math.exp(-(diff * diff) / (2 * bandwidth * bandwidth));

        const musicVolume = sStrength * 1.2;
        gain.gain.setTargetAtTime(musicVolume, audioContextRef.current.currentTime, 0.1);

        const filterFreq = newState.band === 'AM' ? 3000 + sStrength * 1000 : 12000 + sStrength * 3000;
        filter.frequency.setTargetAtTime(filterFreq, audioContextRef.current.currentTime, 0.1);

        if (sStrength > 0.1 && audio.paused) {
          audio.play().catch(() => {});
        }
      }
    });

    setState(prev => ({
      ...prev,
      signalStrength: strength,
      currentStation: strength > 0.5 ? station : null,
    }));
  }, [loadStationAudio, unloadStationAudio]);

  const setPower = useCallback((isPowered: boolean) => {
    initAudioContext();
    setState(prev => {
      const newState = { ...prev, isPowered };
      if (isPowered) {
        startNoise();
      } else {
        stopNoise();
        audioElementsRef.current.forEach((_, id) => unloadStationAudio(id));
      }
      setTimeout(() => updateAudioMix(newState), 50);
      return newState;
    });
  }, [initAudioContext, startNoise, stopNoise, updateAudioMix, unloadStationAudio]);

  const setFrequency = useCallback((frequency: number) => {
    setState(prev => {
      const newState = { ...prev, currentFrequency: frequency };
      updateAudioMix(newState);
      return newState;
    });
  }, [updateAudioMix]);

  const setVolume = useCallback((volume: number) => {
    setState(prev => {
      const newState = { ...prev, volume: Math.max(0, Math.min(100, volume)) };
      updateAudioMix(newState);
      return newState;
    });
  }, [updateAudioMix]);

  const setBand = useCallback((band: 'AM' | 'FM') => {
    audioElementsRef.current.forEach((_, id) => unloadStationAudio(id));

    setState(prev => {
      const newFreq = band === 'FM' ? FM_RANGE.min : 530;
      const newState = { ...prev, band, currentFrequency: newFreq, signalStrength: 0, currentStation: null };
      updateAudioMix(newState);
      return newState;
    });
  }, [updateAudioMix, unloadStationAudio]);

  useEffect(() => {
    return () => {
      stopNoise();
      audioElementsRef.current.forEach((_, id) => unloadStationAudio(id));
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stopNoise, unloadStationAudio]);

  return {
    state,
    setPower,
    setFrequency,
    setVolume,
    setBand,
  };
}
