import { Machine } from '../core/models';

/** The Font Awesome icon that stands for a machine type. */
const ICONS: Record<Machine['name'], string> = {
  SortingLine: 'fa-random',
  VacuumGripper: 'fa-hand-rock-o',
  ConveyorBelt: 'fa-exchange',
  MultiProcessingwithOven: 'fa-fire',
  HighBay: 'fa-cubes'
};

export function machineIcon(name: Machine['name']): string {
  return ICONS[name] ?? 'fa-cog';
}
