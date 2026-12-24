/** Font Awesome 4.7 icon class per machine type. */
const ICONS: Record<string, string> = {
  SortingLine: 'fa-random',
  VacuumGripper: 'fa-hand-grab-o',
  ConveyorBelt: 'fa-arrows-h',
  MultiProcessingwithOven: 'fa-fire',
  HighBay: 'fa-archive',
};

export function iconFor(machineType: string): string {
  return ICONS[machineType] ?? 'fa-cog';
}

/** INITIALIZED_IDLE becomes "Initialized idle". */
export function stateLabel(state: string): string {
  const text = state.toLowerCase().replace(/_/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}
