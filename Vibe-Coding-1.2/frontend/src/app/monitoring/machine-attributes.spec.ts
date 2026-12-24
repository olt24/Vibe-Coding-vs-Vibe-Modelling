import { twin } from '../live/fake-socket.testing';
import { Twin } from '../live/live.model';
import { detailLines } from './machine-attributes';

describe('detailLines', () => {
  const values = (value: Twin) => detailLines(value).map((line) => `${line.name}=${line.value}`);

  it('shows false and unset values instead of leaving them out', () => {
    expect(values(twin('SortingLine01')))
      .toEqual(['conveyorRunning=false', 'colorPresent=none', 'ejectedToBranch=none']);
    expect(values(twin('SortingLine01', {},
      { conveyorRunning: true, colorPresent: 'BLUE', ejectedToBranch: 'LEFT' })))
      .toEqual(['conveyorRunning=true', 'colorPresent=BLUE', 'ejectedToBranch=LEFT']);
  });

  it('shows zeros with the units of the table', () => {
    expect(values(twin('VacuumGripper02'))).toEqual(['rotation=0.0°', 'height=0 mm', 'forward=0 mm']);
    expect(values(twin('HighBay01', {}, { horizontal: 0, height: -41 })).slice(-2))
      .toEqual(['horizontal=0 counts', 'height=-41 counts']);
  });

  it('rounds the rotation as the cards do', () => {
    const rotation = (degrees: number) => values(twin('VacuumGripper01', {}, { rotation: degrees }))[0];

    expect(rotation(343.5294117647059)).toBe('rotation=343.5°');
    expect(rotation(359.97)).toBe('rotation=0.0°');
    expect(rotation(359.94)).toBe('rotation=359.9°');
  });

  it('keeps the conveyor belt\'s boolean "forward" apart from the gripper\'s millimetres', () => {
    expect(values(twin('ConveyorBelt01', {}, { forward: true })))
      .toEqual(['forward=true', 'conveyorRunning=false']);
  });

  it('says "unknown" for an attribute the twin does not hold, never a made-up value', () => {
    const broken: Twin = { machineName: 'VacuumGripper01', state: 'IDLE', timestamp: null, attributes: {} };

    expect(values(broken)).toEqual(['rotation=unknown', 'height=unknown', 'forward=unknown']);
  });
});
