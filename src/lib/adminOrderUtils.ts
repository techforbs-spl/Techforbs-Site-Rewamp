/**
 * Pure list-reordering helpers shared by Admin Portfolio and Blog Galleries.
 */

export function reorderItemsById<T>(
  items: T[],
  getId: (item: T) => string,
  draggedId: string,
  targetId: string
): T[] | null {
  if (!draggedId || !targetId || draggedId === targetId) return null;
  const fromIdx = items.findIndex((item) => getId(item) === draggedId);
  const toIdx = items.findIndex((item) => getId(item) === targetId);
  if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return null;

  const next = [...items];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  return next;
}

export function moveItemToPosition<T>(
  items: T[],
  getId: (item: T) => string,
  id: string,
  oneBasedPosition: number
): T[] | null {
  const fromIdx = items.findIndex((item) => getId(item) === id);
  if (fromIdx < 0 || !Number.isFinite(oneBasedPosition)) return null;

  const targetIdx = Math.max(
    0,
    Math.min(items.length - 1, Math.round(oneBasedPosition) - 1)
  );
  if (targetIdx === fromIdx) return null;

  const next = [...items];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(targetIdx, 0, moved);
  return next;
}
