import { base, gripper } from '../core/testing';
import { Machine } from '../core/models';
import { axis, machineAttributes, yesNo } from './machine-format';
import { machineIcon } from './machine-icon';

describe('machine formatting', () => {
  const values = (machine: Machine) =>
    Object.fromEntries(machineAttributes(machine).map(attribute => [attribute.label, attribute.value]));

  it('reads booleans as yes or no', () => {
    expect([yesNo(true), yesNo(false)]).toEqual(['yes', 'no']);
  });

  it('shows a gripper axis as one value, the first direction winning', () => {
    expect(axis(true, 'up', false, 'down')).toBe('up');
    expect(axis(false, 'up', true, 'down')).toBe('down');
    expect(axis(false, 'up', false, 'down')).toBe('none');
    expect(axis(true, 'up', true, 'down')).toBe('up');
  });

  it('shows every value of a gripper', () => {
    const machine = gripper({
      actVerticalDown: true,
      actRotRight: true,
      actRotLeft: true,
      compressorOn: true,
      rotation: 296.4706,
      height: 54,
      forward: 124
    });

    expect(values(machine)).toEqual({
      State: 'STOPPED',
      Temperature: '50.50 °C',
      RPM: '120',
      'Last maintenance': 'Never',
      'Maintenance due': 'Unknown',
      'Vertical movement': 'down',
      'Rotation movement': 'right',
      'Arm movement': 'none',
      'Compressor on': 'yes',
      Valve: 'no',
      Rotation: '296.47°',
      Height: '54 mm',
      Forward: '124 mm'
    });
  });

  it('prefers right and out when both signals of an axis are on', () => {
    const both = values(gripper({ actRotRight: true, actRotLeft: true, actArmOut: true, actArmIn: true }));

    expect([both['Rotation movement'], both['Arm movement']]).toEqual(['right', 'out']);
    expect(values(gripper({ actRotLeft: true }))['Rotation movement']).toBe('left');
    expect(values(gripper({ actArmIn: true }))['Arm movement']).toBe('in');
  });

  it('reads the direction of the conveyor belt as forward or backward', () => {
    const belt: Machine = { ...base('ConveyorBelt01', 2, 'ConveyorBelt #1'), name: 'ConveyorBelt', forward: false,
      conveyorRunning: true };

    expect(values(belt)['Conveyor direction']).toBe('backward');
    expect(values({ ...belt, forward: true })['Conveyor direction']).toBe('forward');
    expect(values(belt)['Conveyor running']).toBe('yes');
  });

  it('shows all attributes of the other types as yes or no', () => {
    const sorting: Machine = { ...base('SortingLine01', 0, 'SortingLine #1'), name: 'SortingLine',
      conveyorRunning: true, compressorRunning: false, actRedEjector: true };
    const station: Machine = { ...base('MultiProcessing01', 4, 'MultiProcessingwithOven #1'),
      name: 'MultiProcessingwithOven', conveyorRunning: false, actOvenInward: false, sensOven: true, ovenLight: false,
      actGripperToOven: false, sensTurntablePosVacuum: false, actRotClockwise: false, sensTurntablePosSaw: false,
      actSaw: false, conveyorForward: true, compressor: false };
    const highBay: Machine = { ...base('HighBay01', 5, 'HighBay #1'), name: 'HighBay', actDown: false, actUp: true,
      actCantileverForward: false, actCantileverBackward: false };

    // Five common values and one per attribute of Table 3.1.
    expect(machineAttributes(sorting).length).toBe(5 + 3);
    expect(machineAttributes(station).length).toBe(5 + 11);
    expect(machineAttributes(highBay).length).toBe(5 + 4);
    for (const machine of [sorting, station, highBay]) {
      expect(machineAttributes(machine).slice(5).every(attribute => /^(yes|no)$/.test(attribute.value))).toBeTrue();
    }
    expect(values(station)['Conveyor forward']).toBe('yes');
    expect(values(station)['Oven sensor']).toBe('yes');
  });

  it('has a picture for every machine type', () => {
    const types: Machine['name'][] = ['SortingLine', 'VacuumGripper', 'ConveyorBelt', 'MultiProcessingwithOven',
      'HighBay'];

    expect(new Set(types.map(machineIcon)).size).toBe(5);
  });
});
