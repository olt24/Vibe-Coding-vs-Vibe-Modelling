/**
 * What the monitoring view can show of a machine: its live twin, or during a run its simulated twin
 * (MON-5). The two are never mixed.
 */

import { MachineName, Twin } from '../live/live.model';
import { HeldPackage, PackageColour, SimulatedMachine } from '../simulation/run.model';

export type ShownTwin = Twin | SimulatedMachine;

export function isSimulated(twin: ShownTwin): twin is SimulatedMachine {
  return 'stateName' in twin;
}

/** A package in the line, at the machine that holds it. */
export interface PlacedPackage {
  id: number;
  colour: PackageColour;
  machine: MachineName;
}

/** The packages the machines hold, in the order of the machines. A completed package is held by none. */
export function placedPackages(machines: readonly SimulatedMachine[]): PlacedPackage[] {
  return machines.flatMap(({ machineName, heldPackage }) =>
    heldPackage ? [{ id: heldPackage.id, colour: heldPackage.colour, machine: machineName }] : []);
}

export function describePackage(held: HeldPackage | null): string {
  return held ? `${held.id}, ${held.colour}` : 'none';
}
