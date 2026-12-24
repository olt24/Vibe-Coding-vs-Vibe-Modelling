import { Machine } from '../core/models';
import { axis, degrees, describeMachine, millimetres, yesNo } from './machine-format';
import { iconFor, stateLabel } from './machine-icons';

function machine(name: string, extra: Record<string, unknown> = {}): Machine {
  return {
    id: 1,
    machineId: name + '01',
    lineIndex: 0,
    registrationIndex: 0,
    name,
    displayName: `${name} #1`,
    mqttTopic: 'PLC/Island 1/x/y',
    state: 'INITIALIZED_IDLE',
    temperature: 47.5,
    rpm: 120,
    co2PerEvent: 1,
    electricityKwhPerEvent: 1,
    lastMaintenance: 'Never',
    maintenanceDue: 'Unknown',
    ...extra,
  };
}

function value(rows: { label: string; value: string }[], label: string): string | undefined {
  return rows.find((r) => r.label === label)?.value;
}

describe('describeMachine', () => {
  it('starts with the common rows', () => {
    const rows = describeMachine(machine('HighBay'));
    expect(rows.slice(0, 6).map((r) => r.label)).toEqual([
      'Display name', 'State', 'Temperature', 'RPM', 'Last maintenance', 'Maintenance due',
    ]);
    expect(value(rows, 'Display name')).toBe('HighBay #1');
    expect(value(rows, 'State')).toBe('Initialized idle');
    expect(value(rows, 'Temperature')).toBe('47.50 °C');
    expect(value(rows, 'RPM')).toBe('120');
    expect(value(rows, 'Last maintenance')).toBe('Never');
    expect(value(rows, 'Maintenance due')).toBe('Unknown');
  });

  it('shows sorting line booleans as yes and no', () => {
    const rows = describeMachine(machine('SortingLine', { conveyorRunning: false, compressorRunning: true, actRedEjector: false }));
    expect(value(rows, 'Compressor running')).toBe('yes');
    expect(value(rows, 'Red ejector')).toBe('no');
    expect(value(rows, 'Conveyor running')).toBe('no');
  });

  it('shows a gripper axis as one value', () => {
    const rows = describeMachine(machine('VacuumGripper', {
      actVerticalUp: false, actVerticalDown: true, actRotRight: false, actRotLeft: true, actArmOut: false, actArmIn: false,
      compressorOn: true, valve: false, rotation: 296.4705882, height: 54, forward: 124,
    }));
    expect(value(rows, 'Vertical axis')).toBe('down');
    expect(value(rows, 'Rotation axis')).toBe('left');
    expect(value(rows, 'Arm axis')).toBe('none');
    expect(value(rows, 'Compressor on')).toBe('yes');
    expect(value(rows, 'Valve')).toBe('no');
  });

  it('shows rotation with two decimals and height and forward in mm', () => {
    const rows = describeMachine(machine('VacuumGripper', { rotation: 296.4705882, height: 54, forward: 124 }));
    expect(value(rows, 'Rotation')).toBe('296.47 °');
    expect(value(rows, 'Height')).toBe('54 mm');
    expect(value(rows, 'Forward')).toBe('124 mm');
    expect(degrees(0)).toBe('0.00 °');
    expect(millimetres(0)).toBe('0 mm');
  });

  it('lets the first named signal win when both signals of an axis are true', () => {
    const rows = describeMachine(machine('VacuumGripper', {
      actVerticalUp: true, actVerticalDown: true, actRotRight: true, actRotLeft: true, actArmOut: true, actArmIn: true,
    }));
    expect(value(rows, 'Vertical axis')).toBe('up');
    expect(value(rows, 'Rotation axis')).toBe('right');
    expect(value(rows, 'Arm axis')).toBe('out');
    expect(axis(false, false, 'a', 'b')).toBe('none');
  });

  it('shows the conveyor belt direction as forward or backward', () => {
    expect(value(describeMachine(machine('ConveyorBelt', { forward: true, conveyorRunning: true })), 'Direction')).toBe('forward');
    const backward = describeMachine(machine('ConveyorBelt', { forward: false, conveyorRunning: false }));
    expect(value(backward, 'Direction')).toBe('backward');
    expect(value(backward, 'Conveyor running')).toBe('no');
  });

  it('shows all eleven multi-processing booleans', () => {
    const rows = describeMachine(machine('MultiProcessingwithOven', { sensOven: true, conveyorForward: false }));
    expect(rows.length).toBe(6 + 11);
    expect(value(rows, 'Oven sensor')).toBe('yes');
    expect(value(rows, 'Conveyor forward')).toBe('no');
  });

  it('shows the four high bay booleans', () => {
    const rows = describeMachine(machine('HighBay', { actUp: true }));
    expect(rows.length).toBe(6 + 4);
    expect(value(rows, 'Up')).toBe('yes');
    expect(value(rows, 'Down')).toBe('no');
  });

  it('formats yes and no', () => {
    expect(yesNo(true)).toBe('yes');
    expect(yesNo(false)).toBe('no');
    expect(yesNo(undefined)).toBe('no');
  });
});

describe('machine icons and state labels', () => {
  it('has a Font Awesome icon per type', () => {
    expect(iconFor('SortingLine')).toBe('fa-random');
    expect(iconFor('VacuumGripper')).toBe('fa-hand-grab-o');
    expect(iconFor('ConveyorBelt')).toBe('fa-arrows-h');
    expect(iconFor('MultiProcessingwithOven')).toBe('fa-fire');
    expect(iconFor('HighBay')).toBe('fa-archive');
  });

  it('turns state names into text', () => {
    expect(stateLabel('RUNNING')).toBe('Running');
    expect(stateLabel('UNINITIALIZED_IDLE')).toBe('Uninitialized idle');
  });
});
