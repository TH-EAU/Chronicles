import { useMemo, useRef, useState } from 'react';
import { ActionIcon, Group, Paper, SegmentedControl, Slider, Text } from '@mantine/core';
import { IconPlayerPause, IconPlayerPlay } from '@tabler/icons-react';
import { formatTicks } from '../../domain/time/ticks';
import { PLAYBACK_SPEED_OPTIONS, type PlaybackSpeed } from '../../domain/timeline/playback';
import { TimelineEndHandle } from './TimelineEndHandle';
import type { TimeConfig } from '../../data/types';

const MARK_COUNT = 9;
const FADE_WIDTH = 24;

interface TimelineScrubberProps {
  tick: number;
  onChange: (tick: number) => void;
  timeConfig: TimeConfig;
  min: number;
  max: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  speed: PlaybackSpeed;
  onSpeedChange: (speed: PlaybackSpeed) => void;
  onExtendEnd?: (newEndTick: number) => void;
}

export function TimelineScrubber({
  tick,
  onChange,
  timeConfig,
  min,
  max,
  isPlaying,
  onTogglePlay,
  speed,
  onSpeedChange,
  onExtendEnd,
}: TimelineScrubberProps) {
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const [previewEndTick, setPreviewEndTick] = useState<number | null>(null);

  const effectiveMax = previewEndTick ?? max;

  const marks = useMemo(() => {
    const span = effectiveMax - min;
    if (span <= 0) return [];
    return Array.from({ length: MARK_COUNT }, (_, i) => ({
      value: min + (span * i) / (MARK_COUNT - 1),
    }));
  }, [min, effectiveMax]);

  function handleDragMove(previewTick: number) {
    setPreviewEndTick(previewTick > max ? previewTick : null);
  }

  function handleDragEnd(finalTick: number) {
    setPreviewEndTick(null);
    if (finalTick > max) {
      onExtendEnd?.(finalTick);
    }
  }

  return (
    <Paper shadow="md" radius="xl" p="md" withBorder style={{ width: 'min(90vw, 640px)' }}>
      <Group justify="space-between" mb={4}>
        <Group gap="xs">
          <ActionIcon
            variant="filled"
            radius="xl"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <IconPlayerPause size={16} /> : <IconPlayerPlay size={16} />}
          </ActionIcon>
          <Text size="sm" fw={500}>
            {formatTicks(Math.floor(tick), timeConfig)}
          </Text>
        </Group>
        <SegmentedControl
          size="xs"
          value={String(speed)}
          onChange={(value) => onSpeedChange(Number(value) as PlaybackSpeed)}
          data={PLAYBACK_SPEED_OPTIONS.map((option) => ({ value: String(option), label: `${option}x` }))}
        />
      </Group>
      <div ref={trackWrapperRef} style={{ position: 'relative' }}>
        <div
          style={{
            maskImage: `linear-gradient(to right, transparent 0, black ${FADE_WIDTH}px, black calc(100% - ${FADE_WIDTH}px), transparent 100%)`,
            WebkitMaskImage: `linear-gradient(to right, transparent 0, black ${FADE_WIDTH}px, black calc(100% - ${FADE_WIDTH}px), transparent 100%)`,
          }}
        >
          <Slider value={tick} onChange={onChange} min={min} max={effectiveMax} marks={marks} label={null} />
        </div>
        {onExtendEnd && (
          <TimelineEndHandle
            trackRef={trackWrapperRef}
            min={min}
            max={max}
            onDragMove={handleDragMove}
            onDragEnd={handleDragEnd}
          />
        )}
      </div>
    </Paper>
  );
}
