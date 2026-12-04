import { useCallback, useEffect, useRef, useState } from 'react';
import {
  advanceTick,
  DEFAULT_PLAYBACK_SPEED,
  type PlaybackSpeed,
} from '../../../domain/timeline/playback';

interface UseTimelinePlaybackOptions {
  min: number;
  max: number;
}

interface UseTimelinePlayback {
  tick: number;
  isPlaying: boolean;
  speed: PlaybackSpeed;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  setSpeed: (speed: PlaybackSpeed) => void;
  /** Manual scrub: sets the tick AND pauses, atomically. */
  seek: (tick: number) => void;
}

export function useTimelinePlayback({ min, max }: UseTimelinePlaybackOptions): UseTimelinePlayback {
  const [tick, setTick] = useState(min);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState<PlaybackSpeed>(DEFAULT_PLAYBACK_SPEED);

  const tickRef = useRef(tick);
  const speedRef = useRef(speed);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);

  const cancelFrame = useCallback(() => {
    if (rafIdRef.current != null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    lastFrameTimeRef.current = null;

    function frame(now: number) {
      if (lastFrameTimeRef.current == null) lastFrameTimeRef.current = now;
      const deltaSeconds = (now - lastFrameTimeRef.current) / 1000;
      lastFrameTimeRef.current = now;

      const result = advanceTick(tickRef.current, deltaSeconds, speedRef.current, max);
      tickRef.current = result.tick;
      setTick(result.tick);

      if (result.finished) {
        rafIdRef.current = null;
        setIsPlaying(false);
        return;
      }
      rafIdRef.current = requestAnimationFrame(frame);
    }

    rafIdRef.current = requestAnimationFrame(frame);
    return cancelFrame;
  }, [isPlaying, max, cancelFrame]);

  const play = useCallback(() => {
    if (tickRef.current >= max) {
      tickRef.current = min;
      setTick(min);
    }
    setIsPlaying(true);
  }, [min, max]);

  const pause = useCallback(() => {
    cancelFrame();
    setIsPlaying(false);
  }, [cancelFrame]);

  const toggle = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, play, pause]);

  const setSpeed = useCallback((nextSpeed: PlaybackSpeed) => {
    speedRef.current = nextSpeed;
    setSpeedState(nextSpeed);
  }, []);

  const seek = useCallback(
    (nextTick: number) => {
      const clamped = Math.min(max, Math.max(min, nextTick));
      pause();
      tickRef.current = clamped;
      setTick(clamped);
    },
    [min, max, pause],
  );

  return { tick, isPlaying, speed, play, pause, toggle, setSpeed, seek };
}
