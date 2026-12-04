import { useMemo, useState } from 'react';
import { Box, Container, Loader, Stack, Text, Title } from '@mantine/core';
import { useHotkeys } from '@mantine/hooks';
import { useParams } from 'react-router';
import { useProjectQuery, useUpdateProjectMutation } from '../../data/hooks/useProjects';
import { useMapsByProjectQuery } from '../../data/hooks/useMaps';
import { useCharactersByProjectQuery } from '../../data/hooks/useCharacters';
import { useEventsByProjectQuery, useUpdateEventMutation } from '../../data/hooks/useEvents';
import { useCharacterStatesByProjectQuery } from '../../data/hooks/useCharacterStates';
import {
  usePositionsByProjectQuery,
  useCreatePositionMutation,
  useUpdatePositionMutation,
} from '../../data/hooks/usePositions';
import { computeTickBounds } from '../../domain/timeline/tickBounds';
import { computeEventMemberships } from '../../domain/timeline/eventMembership';
import { APP_HEADER_HEIGHT } from '../../shared/components/AppLayout';
import type { ImageCoords } from '../../shared/components/MapPanZoomPreview';
import { TimelineMapCanvas } from './TimelineMapCanvas';
import { TimelineSidebar } from './sidebar/TimelineSidebar';
import { TimelineScrubber } from './TimelineScrubber';
import { CreateCharacterModal } from './modals/CreateCharacterModal';
import { CreateEventModal } from './modals/CreateEventModal';
import type { KeyframeCommitPayload } from './modals/RecordKeyframeModal';
import { useCharacterPositionsAtTick } from './hooks/useCharacterPositionsAtTick';
import { useTimelinePlayback } from './hooks/useTimelinePlayback';

type ActiveModal =
  | { type: 'character'; imageX: number; imageY: number }
  | { type: 'event'; imageX: number; imageY: number }
  | null;

export function TimelinePage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data: project, isLoading } = useProjectQuery(projectId);
  const { data: maps } = useMapsByProjectQuery(projectId);
  const { data: characters = [] } = useCharactersByProjectQuery(projectId);
  const { data: events = [] } = useEventsByProjectQuery(projectId);
  const { data: characterStates = [] } = useCharacterStatesByProjectQuery(projectId);
  const { data: positions = [] } = usePositionsByProjectQuery(projectId);

  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [hoveredCharacterId, setHoveredCharacterId] = useState<string | null>(null);
  const createPosition = useCreatePositionMutation();
  const updatePosition = useUpdatePositionMutation();
  const updateProject = useUpdateProjectMutation();
  const updateEvent = useUpdateEventMutation();

  const tickBounds = useMemo(
    () => computeTickBounds(events, positions, project?.endTick),
    [events, positions, project?.endTick],
  );
  const playback = useTimelinePlayback({ min: tickBounds.min, max: tickBounds.max });
  const positionsAtTick = useCharacterPositionsAtTick(projectId, playback.tick);
  const modalTick = Math.floor(playback.tick);
  const eventMemberships = useMemo(
    () => computeEventMemberships(events, positionsAtTick, playback.tick),
    [events, positionsAtTick, playback.tick],
  );
  const hoveredCharacterPositions = useMemo(() => {
    if (!hoveredCharacterId) return [];
    return positions
      .filter((p) => p.characterId === hoveredCharacterId)
      .sort((a, b) => a.tick - b.tick);
  }, [positions, hoveredCharacterId]);

  // 'BUTTON' must be in the ignore list (absent from Mantine's default) since
  // ActionIcon renders a native <button> — without it, a focused play/pause
  // button pressed with Space would double-toggle (native activation + this handler).
  useHotkeys([['space', () => playback.toggle()]], ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON']);

  if (isLoading) {
    return (
      <Container py="xl">
        <Loader />
      </Container>
    );
  }

  if (!project) {
    return (
      <Container py="xl">
        <Stack gap="xs">
          <Title order={2}>Project not found</Title>
        </Stack>
      </Container>
    );
  }

  function handleRequestCreateCharacter(coords: ImageCoords) {
    setActiveModal({ type: 'character', imageX: coords.x, imageY: coords.y });
  }

  function handleRequestCreateEvent(coords: ImageCoords) {
    setActiveModal({ type: 'event', imageX: coords.x, imageY: coords.y });
  }

  async function handleCommitKeyframe({ characterId, x, y, stateId, tick }: KeyframeCommitPayload) {
    if (!project) return;
    const existing = positions.find((p) => p.characterId === characterId && p.tick === tick);
    if (existing) {
      await updatePosition.mutateAsync({ id: existing.id, patch: { x, y, stateId } });
    } else {
      await createPosition.mutateAsync({ projectId: project.id, characterId, x, y, tick, stateId });
    }
  }

  async function handleExtendEnd(newEndTick: number) {
    if (!project) return;
    await updateProject.mutateAsync({ id: project.id, patch: { endTick: newEndTick } });
  }

  async function handleZoneDragEnd({
    eventId,
    x,
    y,
    radius,
  }: {
    eventId: string;
    x: number;
    y: number;
    radius: number;
  }) {
    await updateEvent.mutateAsync({ id: eventId, patch: { zone: { x, y, radius } } });
  }

  return (
    <Box
      style={{
        height: `calc(100vh - ${APP_HEADER_HEIGHT}px)`,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Box style={{ position: 'absolute', inset: 0 }}>
        {maps?.[0] ? (
          <TimelineMapCanvas
            map={maps[0]}
            characters={characters}
            events={events}
            positionsAtTick={positionsAtTick}
            eventMemberships={eventMemberships}
            hoveredCharacterPositions={hoveredCharacterPositions}
            currentTick={playback.tick}
            timeConfig={project.timeConfig}
            characterStates={characterStates}
            onRequestCreateCharacter={handleRequestCreateCharacter}
            onRequestCreateEvent={handleRequestCreateEvent}
            onContextMenuOpen={playback.pause}
            onCommitKeyframe={handleCommitKeyframe}
            onZoneDragEnd={handleZoneDragEnd}
          />
        ) : (
          <Text c="dimmed" p="md">
            This project has no map yet.
          </Text>
        )}
      </Box>

      <TimelineSidebar
        characters={characters}
        events={events}
        timeConfig={project.timeConfig}
        eventMemberships={eventMemberships}
        onHoverCharacter={setHoveredCharacterId}
      />

      <Box
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 24,
          transform: 'translateX(-50%)',
          zIndex: 10,
        }}
      >
        <TimelineScrubber
          tick={playback.tick}
          onChange={playback.seek}
          timeConfig={project.timeConfig}
          min={tickBounds.min}
          max={tickBounds.max}
          isPlaying={playback.isPlaying}
          onTogglePlay={playback.toggle}
          speed={playback.speed}
          onSpeedChange={playback.setSpeed}
          onExtendEnd={handleExtendEnd}
        />
      </Box>

      {activeModal?.type === 'character' && (
        <CreateCharacterModal
          opened
          onClose={() => setActiveModal(null)}
          projectId={project.id}
          imageX={activeModal.imageX}
          imageY={activeModal.imageY}
          currentTick={modalTick}
          timeConfig={project.timeConfig}
          characterStates={characterStates}
        />
      )}
      {activeModal?.type === 'event' && (
        <CreateEventModal
          opened
          onClose={() => setActiveModal(null)}
          projectId={project.id}
          events={events}
          timeConfig={project.timeConfig}
          currentTick={modalTick}
          imageX={activeModal.imageX}
          imageY={activeModal.imageY}
        />
      )}
    </Box>
  );
}
