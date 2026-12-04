import { NavLink } from '@mantine/core';
import { formatTicks } from '../../../domain/time/ticks';
import type { EventTreeNode } from '../../../domain/timeline/buildEventTree';
import type { TimeConfig } from '../../../data/types';

interface EventTreeItemProps {
  node: EventTreeNode;
  timeConfig: TimeConfig;
  eventMemberships?: Record<string, string[]>;
}

function tickRangeLabel(node: EventTreeNode, timeConfig: TimeConfig): string {
  const start = formatTicks(node.event.startTick, timeConfig);
  if (node.event.endTick == null) return start;
  return `${start} – ${formatTicks(node.event.endTick, timeConfig)}`;
}

function memberCountLabel(node: EventTreeNode, eventMemberships?: Record<string, string[]>): string | null {
  const count = eventMemberships?.[node.event.id]?.length ?? 0;
  return count > 0 ? `${count} character${count === 1 ? '' : 's'} here` : null;
}

function description(node: EventTreeNode, timeConfig: TimeConfig, eventMemberships?: Record<string, string[]>): string {
  return [tickRangeLabel(node, timeConfig), memberCountLabel(node, eventMemberships)].filter(Boolean).join(' · ');
}

export function EventTreeItem({ node, timeConfig, eventMemberships }: EventTreeItemProps) {
  // NavLink treats an empty array as "has children" (it only checks !!children),
  // so leaf nodes must omit the prop entirely to avoid a dead expand chevron.
  if (node.children.length === 0) {
    return <NavLink label={node.event.name} description={description(node, timeConfig, eventMemberships)} />;
  }

  return (
    <NavLink
      label={node.event.name}
      description={description(node, timeConfig, eventMemberships)}
      childrenOffset={16}
      defaultOpened
    >
      {node.children.map((child) => (
        <EventTreeItem
          // NavLink's `defaultOpened` is uncontrolled and only reads its
          // initial value on mount. Keying on whether this node has children
          // forces a remount (instead of a prop update) when a leaf gains its
          // first child, so newly-nested events open automatically.
          key={`${child.event.id}:${child.children.length > 0}`}
          node={child}
          timeConfig={timeConfig}
          eventMemberships={eventMemberships}
        />
      ))}
    </NavLink>
  );
}
