import { useState, useEffect, useRef, useCallback } from 'react';

export function useTimer(onTimeout: () => void) {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onTimeoutRef = useRef(onTimeout);

  // Keep callback ref fresh without re-triggering effect
  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // Timer reached 0, stop and call callback
            setIsRunning(false);
            if (timerRef.current) clearInterval(timerRef.current);
            // Use setTimeout to avoid calling setState during render
            setTimeout(() => onTimeoutRef.current(), 0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, timeLeft > 0]); // only re-run when state changes between running/stopped

  const start = useCallback((seconds: number) => {
    setTimeLeft(seconds);
    setIsRunning(true);
  }, []);

  const stop = useCallback(() => {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  return { timeLeft, isRunning, start, stop };
}
