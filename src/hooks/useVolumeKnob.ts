import { useState, useRef, useCallback, useEffect } from 'react';
import { getAngleFromEvent } from '@/utils/audio';

interface UseVolumeKnobOptions {
  initialVolume: number;
  minAngle?: number;
  maxAngle?: number;
  sensitivity?: number;
  onVolumeChange?: (volume: number) => void;
}

interface UseVolumeKnobReturn {
  angle: number;
  isDragging: boolean;
  handleMouseDown: (e: React.MouseEvent | React.TouchEvent) => void;
  knobRef: React.RefObject<HTMLDivElement>;
}

export function useVolumeKnob({
  initialVolume,
  minAngle = -135,
  maxAngle = 135,
  sensitivity = 1.2,
  onVolumeChange,
}: UseVolumeKnobOptions): UseVolumeKnobReturn {
  const [angle, setAngle] = useState(() => {
    const normalized = initialVolume / 100;
    return minAngle + normalized * (maxAngle - minAngle);
  });
  const [isDragging, setIsDragging] = useState(false);
  const knobRef = useRef<HTMLDivElement>(null);
  const lastAngleRef = useRef(0);
  const accumulatedAngleRef = useRef(0);

  const clampAngle = useCallback((angle: number): number => {
    return Math.max(minAngle, Math.min(maxAngle, angle));
  }, [minAngle, maxAngle]);

  const angleToVolume = useCallback((angle: number): number => {
    const normalized = (angle - minAngle) / (maxAngle - minAngle);
    return Math.round(Math.max(0, Math.min(1, normalized)) * 100);
  }, [minAngle, maxAngle]);

  const handleMouseDown = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);

    const knob = knobRef.current;
    if (!knob) return;

    const rect = knob.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let clientX: number, clientY: number;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    lastAngleRef.current = getAngleFromEvent(clientX, clientY, centerX, centerY);
    accumulatedAngleRef.current = angle;
  }, [angle]);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent | TouchEvent) => {
      const knob = knobRef.current;
      if (!knob) return;

      const rect = knob.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      let clientX: number, clientY: number;
      if ('touches' in e) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
        e.preventDefault();
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      const currentAngle = getAngleFromEvent(clientX, clientY, centerX, centerY);
      let deltaAngle = currentAngle - lastAngleRef.current;

      if (deltaAngle > 180) deltaAngle -= 360;
      if (deltaAngle < -180) deltaAngle += 360;

      const newAccumulated = accumulatedAngleRef.current + deltaAngle * sensitivity;
      const clampedAngle = clampAngle(newAccumulated);

      accumulatedAngleRef.current = clampedAngle;
      lastAngleRef.current = currentAngle;

      setAngle(clampedAngle);

      const newVolume = angleToVolume(clampedAngle);
      onVolumeChange?.(newVolume);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleMouseMove, { passive: false });
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, sensitivity, clampAngle, angleToVolume, onVolumeChange]);

  useEffect(() => {
    const newAngle = minAngle + (initialVolume / 100) * (maxAngle - minAngle);
    setAngle(newAngle);
    accumulatedAngleRef.current = newAngle;
  }, [initialVolume, minAngle, maxAngle]);

  return {
    angle,
    isDragging,
    handleMouseDown,
    knobRef,
  };
}
