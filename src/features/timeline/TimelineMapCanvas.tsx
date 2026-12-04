import { useMemo, useRef, useState } from 'react';
import { Menu } from '@mantine/core';
import { useHotkeys } from '@mantine/hooks';
import { IconCalendarPlus, IconUserPlus } from '@tabler/icons-react';
import { MapPanZoomPreview } from '../../shared/components/MapPanZoomPreview';
import type { ImageCoords, MapPanZoomPreviewHandle } from '../../shared/components/MapPanZoomPreview';
import { useObjectUrl } from '../../shared/hooks/useObjectUrl';
import { CharacterMarker } from './CharacterMarker';
import { EventZoneOverlay } from './EventZoneOverlay';
import { PositionTrailDot } from './PositionTrailDot';
import { PositionTrailLine } from './PositionTrailLine';
import { RecordKeyframeModal, type KeyframeCommitPayload } from './modals/RecordKeyframeModal';
import { getTrailPointColor } from '../../domain/timeline/trailColor';
import type { Character, CharacterState, GameMap, Position, StoryEvent, TimeConfig } from '../../data/types';
import type { InterpolatedPoint } from '../../domain/timeline/interpolatePositionsAtTick';

interface PendingKeyframe {
  x: number;
  y: number;
}

function displayName(character: Character): string {
  return character.nickname || [character.firstName, character.lastName].filter(Boolean).join(' ');
}

interface TimelineMapCanvasProps {
  map: GameMap | undefined;
  characters: Character[];
  events: StoryEvent[];
  positionsAtTick: Record<string, InterpolatedPoint>;
  eventMemberships?: Record<string, string[]>;
  hoveredCharacterPositions?: Position[];
  currentTick: number;
  timeConfig: TimeConfig;
  characterStates: CharacterState[];
  onRequestCreateCharacter: (coords: ImageCoords) => void;
  onRequestCreateEvent: (coords: ImageCoords) => void;
  onContextMenuOpen?: () => void;
  onCommitKeyframe: (payload: KeyframeCommitPayload) => Promise<void>;
  onZoneDragEnd: (payload: { eventId: string; x: number; y: number; radius: number }) => Promise<void>;
}

export function TimelineMapCanvas({
  map,
  characters,
  events,
  positionsAtTick,
  eventMemberships,
  hoveredCharacterPositions = [],
  currentTick,
  timeConfig,
  characterStates,
  onRequestCreateCharacter,
  onRequestCreateEvent,
  onContextMenuOpen,
  onCommitKeyframe,
  onZoneDragEnd,
}: TimelineMapCanvasProps) {
  const imageUrl = useObjectUrl(map?.imageBlob);
  const pendingCoordsRef = useRef<ImageCoords>({ x: 0, y: 0 });
  const mapRef = useRef<MapPanZoomPreviewHandle>(null);

  const [pendingKeyframes, setPendingKeyframes] = useState<Record<string, PendingKeyframe>>({});
  const [pendingZonePosition, setPendingZonePosition] = useState<{
    eventId: string;
    x: number;
    y: number;
  } | null>(null);
  const [lastDraggedCharacterId, setLastDraggedCharacterId] = useState<string | null>(null);
  const [markerMenuTarget, setMarkerMenuTarget] = useState<{
    characterId: string;
    clientX: number;
    clientY: number;
  } | null>(null);
  const [recordModalCharacterId, setRecordModalCharacterId] = useState<string | null>(null);

  function handleDragMove(characterId: string, clientX: number, clientY: number) {
    const coords = mapRef.current?.screenToImageCoords(clientX, clientY);
    if (!coords) return;
    setPendingKeyframes((prev) => ({ ...prev, [characterId]: coords }));
  }

  function handleZoneDragMove(eventId: string, clientX: number, clientY: number) {
    const coords = mapRef.current?.screenToImageCoords(clientX, clientY);
    if (!coords) return;
    setPendingZonePosition({ eventId, x: coords.x, y: coords.y });
  }

  function handleZoneDragEnd(eventId: string) {
    const pending = pendingZonePosition;
    setPendingZonePosition(null);
    if (!pending || pending.eventId !== eventId) return;
    const event = events.find((e) => e.id === eventId);
    if (!event?.zone) return;
    void onZoneDragEnd({ eventId, x: pending.x, y: pending.y, radius: event.zone.radius });
  }

  async function commitKeyframe(payload: KeyframeCommitPayload) {
    try {
      await onCommitKeyframe(payload);
      setPendingKeyframes((prev) => {
        if (!(payload.characterId in prev)) return prev;
        const next = { ...prev };
        delete next[payload.characterId];
        return next;
      });
    } catch {
      // Failure already surfaced via notification by the caller; keep the
      // pending preview in place so the user doesn't lose their drag.
    }
  }

  useHotkeys([
    [
      'i',
      () => {
        if (!lastDraggedCharacterId) return;
        const pending = pendingKeyframes[lastDraggedCharacterId];
        if (!pending) return;
        const stateId = positionsAtTick[lastDraggedCharacterId]?.stateId;
        void commitKeyframe({
          characterId: lastDraggedCharacterId,
          x: pending.x,
          y: pending.y,
          stateId,
          tick: Math.floor(currentTick),
        });
      },
    ],
  ]);

  const recordModalCharacter = characters.find((c) => c.id === recordModalCharacterId);
  const recordModalPoint = recordModalCharacterId
    ? (pendingKeyframes[recordModalCharacterId] ?? positionsAtTick[recordModalCharacterId])
    : undefined;

  const maxPastDistance = useMemo(
    () =>
      Math.max(
        1,
        ...hoveredCharacterPositions.filter((p) => p.tick < currentTick).map((p) => currentTick - p.tick),
      ),
    [hoveredCharacterPositions, currentTick],
  );
  const maxFutureDistance = useMemo(
    () =>
      Math.max(
        1,
        ...hoveredCharacterPositions.filter((p) => p.tick > currentTick).map((p) => p.tick - currentTick),
      ),
    [hoveredCharacterPositions, currentTick],
  );

  return (
    <>
      <Menu shadow="md" width={200}>
        <Menu.ContextMenu>
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <MapPanZoomPreview
              ref={mapRef}
              imageSrc={imageUrl}
              imageWidth={map?.imageWidth ?? 0}
              imageHeight={map?.imageHeight ?? 0}
              grid={
                map
                  ? {
                      cellSizePixels: map.gridCellSizePixels,
                      unit: map.gridUnit,
                      unitLabel: map.gridUnitLabel,
                    }
                  : null
              }
              mode="interactive"
              height="100%"
              onImageContextMenu={(coords) => {
                onContextMenuOpen?.();
                pendingCoordsRef.current = coords;
              }}
            >
              <EventZoneOverlay
                events={events}
                currentTick={currentTick}
                eventMemberships={eventMemberships}
                pendingZonePosition={pendingZonePosition}
                onZoneDragMove={handleZoneDragMove}
                onZoneDragEnd={handleZoneDragEnd}
              />
              <PositionTrailLine
                points={hoveredCharacterPositions}
                currentTick={currentTick}
                maxPastDistance={maxPastDistance}
                maxFutureDistance={maxFutureDistance}
                imageWidth={map?.imageWidth ?? 0}
                imageHeight={map?.imageHeight ?? 0}
              />
              {hoveredCharacterPositions.map((p) => (
                <PositionTrailDot
                  key={p.id}
                  x={p.x}
                  y={p.y}
                  color={getTrailPointColor(p.tick, currentTick, p.tick < currentTick ? maxPastDistance : maxFutureDistance)}
                />
              ))}
              {characters.map((character) => {
                const point = pendingKeyframes[character.id] ?? positionsAtTick[character.id];
                if (!point) return null;
                return (
                  <CharacterMarker
                    key={character.id}
                    character={character}
                    x={point.x}
                    y={point.y}
                    isPending={character.id in pendingKeyframes}
                    onDragStart={setLastDraggedCharacterId}
                    onDragMove={handleDragMove}
                    onDragEnd={() => {}}
                    onRequestMenu={(characterId, clientX, clientY) => {
                      onContextMenuOpen?.();
                      setMarkerMenuTarget({ characterId, clientX, clientY });
                    }}
                  />
                );
              })}
            </MapPanZoomPreview>
          </div>
        </Menu.ContextMenu>
        <Menu.Dropdown>
          <Menu.Item
            leftSection={<IconUserPlus size={14} />}
            onClick={() => onRequestCreateCharacter(pendingCoordsRef.current)}
          >
            New character
          </Menu.Item>
          {/* Events are not required to have a spatial zone (organizational/
              narrative-only events can leave "Has a zone" off in the create
              modal), so "New event" stays available from any right-click
              location — the captured coords just seed the zone's default
              center if the user opts into one. */}
          <Menu.Item
            leftSection={<IconCalendarPlus size={14} />}
            onClick={() => onRequestCreateEvent(pendingCoordsRef.current)}
          >
            New event
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>

      {/* Independent, single shared marker-context menu — anchored to raw
          screen coordinates via a fixed-position 0x0 target, so it needs no
          pan/zoom coordinate conversion of its own. */}
      <Menu opened={markerMenuTarget != null} onClose={() => setMarkerMenuTarget(null)}>
        <Menu.Target>
          <div
            style={{
              position: 'fixed',
              left: markerMenuTarget?.clientX ?? 0,
              top: markerMenuTarget?.clientY ?? 0,
              width: 0,
              height: 0,
            }}
          />
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item
            onClick={() => {
              if (markerMenuTarget) setRecordModalCharacterId(markerMenuTarget.characterId);
              setMarkerMenuTarget(null);
            }}
          >
            Record keyframe here
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>

      {recordModalCharacter && recordModalPoint && (
        <RecordKeyframeModal
          opened
          onClose={() => setRecordModalCharacterId(null)}
          characterId={recordModalCharacter.id}
          characterName={displayName(recordModalCharacter)}
          x={recordModalPoint.x}
          y={recordModalPoint.y}
          currentStateId={positionsAtTick[recordModalCharacter.id]?.stateId}
          currentTick={Math.floor(currentTick)}
          timeConfig={timeConfig}
          characterStates={characterStates}
          onCommit={commitKeyframe}
        />
      )}
    </>
  );
}
