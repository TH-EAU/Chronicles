import { useMemo } from 'react';
import { usePositionsByProjectQuery } from '../../../data/hooks/usePositions';
import {
  interpolatePositionsAtTick,
  type InterpolatedPoint,
} from '../../../domain/timeline/interpolatePositionsAtTick';

export function useCharacterPositionsAtTick(
  projectId: string | undefined,
  tick: number,
): Record<string, InterpolatedPoint> {
  const { data: positions = [] } = usePositionsByProjectQuery(projectId);
  return useMemo(() => interpolatePositionsAtTick(positions, tick), [positions, tick]);
}
