import type { StoryEvent } from '../../data/types';

export interface EventTreeNode {
  event: StoryEvent;
  children: EventTreeNode[];
}

/**
 * Folds a flat StoryEvent[] into a parentId-based tree, sorted by startTick
 * within each level. Events whose parentId doesn't resolve to another event
 * in the list (e.g. a deleted parent) surface as roots instead of being
 * silently dropped.
 */
export function buildEventTree(events: StoryEvent[]): EventTreeNode[] {
  const nodesById = new Map<string, EventTreeNode>();
  for (const event of events) {
    nodesById.set(event.id, { event, children: [] });
  }

  const roots: EventTreeNode[] = [];
  for (const event of events) {
    const node = nodesById.get(event.id) as EventTreeNode;
    const parentNode = event.parentId ? nodesById.get(event.parentId) : undefined;
    if (parentNode) {
      parentNode.children.push(node);
    } else {
      roots.push(node);
    }
  }

  const byStartTick = (a: EventTreeNode, b: EventTreeNode) => a.event.startTick - b.event.startTick;
  const sortTree = (nodes: EventTreeNode[]) => {
    nodes.sort(byStartTick);
    for (const node of nodes) sortTree(node.children);
  };
  sortTree(roots);

  return roots;
}
