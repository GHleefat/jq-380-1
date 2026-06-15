import { useState, useRef, useCallback, useEffect } from 'react';
import { getAngleFromEvent, angleToFrequency, frequencyToAngle } from '@/utils/audio';

interface UseKnobDragOptions {
  initialFrequency: number;
  band: 'AM' | 'FM';
  minAngle?: number;
  maxAngle?: number;
  sensitivity?: number;
  onFrequencyChange?: (frequency: number) => void;
}

interface UseKnobDragReturn {
  angle: number;
  isDragging: boolean;
  handleMouseDown: (e: React.MouseEvent | React.TouchEvent) => void;
  knobRef: React.RefObject<HTMLDivElement>;
}

export function useKnobDrag({
  initialFrequency,
  band,
  minAngle = -120,
  maxAngle = 120,
  sensitivity = 1.5,
  onFrequencyChange,
}: UseKnobDragOptions): UseKnobDragReturn {
  const [angle, setAngle] = useState(() => frequencyToAngle(initialFrequency, band));
  const [isDragging, setIsDragging] = useState(false);
  const knobRef = useRef<HTMLDivElement>(null);
  const lastAngleRef = useRef(0);
  const accumulatedAngleRef = useRef(0);

  const getNormalizedAngle = useCallback((angle: number): number => {
    let normalized = angle;
    while (normalized > 180) normalized -= 360;
    while (normalized < -180) normalized += 360;
    return normalized;
  }, []);

  const clampAngle = useCallback((angle: number): number => {
    return Math.max(minAngle, Math.min(maxAngle, angle));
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

      const newFrequency = angleToFrequency(clampedAngle, band);
      onFrequencyChange?.(newFrequency);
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
  }, [isDragging, band, sensitivity, clampAngle, onFrequencyChange]);

  useEffect(() => {
    const newAngle = frequencyToAngle(initialFrequency, band);
    setAngle(newAngle);
    accumulatedAngleRef.current = newAngle;
  }, [initialFrequency, band]);

  return {
    angle,
    isDragging,
    handleMouseDown,
    knobRef,
  };
}
