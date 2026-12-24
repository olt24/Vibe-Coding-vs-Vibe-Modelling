import { Machine } from '../core/models';

export const PREVIEW_COUNT = 3;

/** The first machines in registration order, which differs from the line order. */
export function previewMachines(machines: Machine[]): Machine[] {
  return [...machines].sort((a, b) => a.registrationIndex - b.registrationIndex).slice(0, PREVIEW_COUNT);
}
