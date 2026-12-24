import { machine } from '../testing/fixtures';
import { machineDetailRows, machineIcon } from './machine-format';

const value = (rows: { label: string; value: string }[], label: string) => rows.find((r) => r.label === label)?.value;

describe('machine formatting (MON-3)', () => {
  it('maps every machine type to a Font Awesome icon and has a fallback', () => {
    expect(machineIcon('ConveyorBelt')).toBe('fa-exchange');
    expect(machineIcon('HighBay')).toBe('fa-archive');
    expect(machineIcon('MultiProcessingwithOven')).toBe('fa-fire');
    expect(machineIcon('SortingLine')).toBe('fa-random');
    expect(machineIcon('VacuumGripper')).toBe('fa-hand-grab-o');
    expect(machineIcon('Toaster')).toBe('fa-cog');
  });

  it('starts every machine with the common rows in the specified order and format', () => {
    const rows = machineDetailRows(machine('HighBay01', { state: 'RUNNING', temperature: 43, rpm: 100, lastMaintenance: '2026-12-01', maintenanceDue: '2027-01-01' }));
    expect(rows.slice(0, 6)).toEqual([
      { label: 'Display name', value: 'HighBay #1' },
      { label: 'State', value: 'RUNNING' },
      { label: 'Temperature', value: '43.00 °C' },
      { label: 'RPM', value: '100' },
      { label: 'Last maintenance', value: '2026-12-01' },
      { label: 'Maintenance due', value: '2027-01-01' },
    ]);
  });

  it('shows the temperature with two decimals', () => {
    expect(value(machineDetailRows(machine('HighBay01', { temperature: 52.4 })), 'Temperature')).toBe('52.40 °C');
    expect(value(machineDetailRows(machine('HighBay01', { temperature: 64.99 })), 'Temperature')).toBe('64.99 °C');
  });

  it('shows booleans as yes or no', () => {
    const rows = machineDetailRows(machine('HighBay01', { actUp: true }));
    expect(value(rows, 'Up')).toBe('yes');
    expect(value(rows, 'Down')).toBe('no');
    expect(value(rows, 'Cantilever forward')).toBe('no');
    expect(value(rows, 'Cantilever backward')).toBe('no');
  });

  it('shows the conveyor belt direction as forward or backward', () => {
    expect(value(machineDetailRows(machine('ConveyorBelt01', { forward: true })), 'Direction')).toBe('forward');
    expect(value(machineDetailRows(machine('ConveyorBelt01', { forward: false })), 'Direction')).toBe('backward');
    expect(value(machineDetailRows(machine('ConveyorBelt01', { conveyorRunning: true })), 'Conveyor running')).toBe('yes');
  });

  it('shows each gripper axis as one value', () => {
    const at = (o: object) => machineDetailRows(machine('VacuumGripper01', o));
    expect(value(at({ actVerticalUp: true }), 'Vertical axis')).toBe('up');
    expect(value(at({ actVerticalDown: true }), 'Vertical axis')).toBe('down');
    expect(value(at({}), 'Vertical axis')).toBe('none');
    expect(value(at({ actRotRight: true }), 'Rotation axis')).toBe('right');
    expect(value(at({ actRotLeft: true }), 'Rotation axis')).toBe('left');
    expect(value(at({}), 'Rotation axis')).toBe('none');
    expect(value(at({ actArmOut: true }), 'Arm axis')).toBe('out');
    expect(value(at({ actArmIn: true }), 'Arm axis')).toBe('in');
    expect(value(at({}), 'Arm axis')).toBe('none');
  });

  it('lets the first named signal win when both signals of an axis are true (I-6)', () => {
    const rows = machineDetailRows(machine('VacuumGripper01', { actVerticalUp: true, actVerticalDown: true, actRotRight: true, actRotLeft: true, actArmOut: true, actArmIn: true }));
    expect(value(rows, 'Vertical axis')).toBe('up');
    expect(value(rows, 'Rotation axis')).toBe('right');
    expect(value(rows, 'Arm axis')).toBe('out');
  });

  it('shows gripper compressor and valve as yes or no', () => {
    const rows = machineDetailRows(machine('VacuumGripper01', { compressorOn: true }));
    expect(value(rows, 'Compressor on')).toBe('yes');
    expect(value(rows, 'Valve')).toBe('no');
  });

  it('shows the gripper rotation in degrees with two decimals and height and forward in mm', () => {
    const rows = machineDetailRows(machine('VacuumGripper02', { rotation: 124.7099, height: 54, forward: 124 }));
    expect(value(rows, 'Rotation')).toBe('124.71°');
    expect(value(rows, 'Height')).toBe('54 mm');
    expect(value(rows, 'Forward')).toBe('124 mm');
    expect(value(machineDetailRows(machine('VacuumGripper02')), 'Rotation')).toBe('0.00°');
    expect(value(machineDetailRows(machine('VacuumGripper02')), 'Forward')).toBe('0 mm');
  });

  it('lists the sorting line and multi-processing attributes of Table 3.1 as yes or no', () => {
    const sorting = machineDetailRows(machine('SortingLine01', { compressorRunning: true })).slice(6);
    expect(sorting).toEqual([
      { label: 'Conveyor running', value: 'no' },
      { label: 'Compressor running', value: 'yes' },
      { label: 'Red ejector', value: 'no' },
    ]);
    const multi = machineDetailRows(machine('MultiProcessing01', { sensOven: true, conveyorForward: true })).slice(6);
    expect(multi.length).toBe(11);
    expect(multi.map((r) => r.value).filter((v) => v === 'yes').length).toBe(2);
    expect(value(multi, 'Oven sensor')).toBe('yes');
    expect(value(multi, 'Conveyor forward')).toBe('yes');
    expect(multi.every((r) => r.value === 'yes' || r.value === 'no')).toBeTrue();
  });

  it('has no type rows for an unknown type', () => {
    expect(machineDetailRows(machine('HighBay01', { name: 'Toaster' })).length).toBe(6);
  });
});
