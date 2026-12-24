import { twin } from '../live/fake-socket.spec';
import { MACHINES } from '../live/live.model';
import { ATTRIBUTES_BY_MACHINE, attributeRows } from './machine-attributes';

/** The initial values of SRS Table 3.1, as the backend sends them. */
export const INITIAL: Record<string, Record<string, unknown>> = {
  SortingLine01: { conveyorRunning: false, colorPresent: null, ejectedToBranch: null },
  VacuumGripper02: { rotation: 0, height: 0, forward: 0 },
  ConveyorBelt01: { forward: false, conveyorRunning: false },
  VacuumGripper01: { rotation: 0, height: 0, forward: 0 },
  MultiProcessing01: {
    gripperPosition: null, turntablePosVacuum: false, turntablePosBelt: false, turntablePosSaw: false,
    sensOven: false, ovenLight: false, compressorOn: false,
  },
  HighBay01: {
    cantileverForward: false, cantileverBackward: false, cantileverUp: false, cantileverDown: false,
    conveyorForward: false, conveyorBackward: false, horizontal: 0, height: 0,
  },
};

/** The same rows as text, for comparing. */
const text = (name: string, attributes: Record<string, unknown>) =>
  attributeRows(twin(name, attributes)).map((row) => `${row.name}=${row.value}`);

describe('attributeRows', () => {
  it('knows all six machines', () => {
    expect(Object.keys(ATTRIBUTES_BY_MACHINE).sort()).toEqual([...MACHINES].sort());
  });

  it('lists every attribute of each type in the order of Table 3.1, with false, 0 and none', () => {
    expect(text('SortingLine01', INITIAL['SortingLine01'])).toEqual([
      'conveyorRunning=false', 'colorPresent=none', 'ejectedToBranch=none',
    ]);
    for (const gripper of ['VacuumGripper01', 'VacuumGripper02']) {
      expect(text(gripper, INITIAL[gripper])).toEqual(['rotation=0.0°', 'height=0 mm', 'forward=0 mm']);
    }
    expect(text('ConveyorBelt01', INITIAL['ConveyorBelt01'])).toEqual(['forward=false', 'conveyorRunning=false']);
    expect(text('MultiProcessing01', INITIAL['MultiProcessing01'])).toEqual([
      'gripperPosition=none', 'turntablePosVacuum=false', 'turntablePosBelt=false', 'turntablePosSaw=false',
      'sensOven=false', 'ovenLight=false', 'compressorOn=false',
    ]);
    expect(text('HighBay01', INITIAL['HighBay01'])).toEqual([
      'cantileverForward=false', 'cantileverBackward=false', 'cantileverUp=false', 'cantileverDown=false',
      'conveyorForward=false', 'conveyorBackward=false', 'horizontal=0 counts', 'height=0 counts',
    ]);
  });

  it('writes set values with their units', () => {
    expect(text('VacuumGripper02', { rotation: 124.70588235294053, height: 54, forward: -7 })).toEqual([
      'rotation=124.7°', 'height=54 mm', 'forward=-7 mm',
    ]);
    expect(text('SortingLine01', { conveyorRunning: true, colorPresent: 'WHITE', ejectedToBranch: 'RIGHT' }))
      .toEqual(['conveyorRunning=true', 'colorPresent=WHITE', 'ejectedToBranch=RIGHT']);
    expect(text('HighBay01', { ...INITIAL['HighBay01'], horizontal: 780, height: -3.5 }).slice(6)).toEqual([
      'horizontal=780 counts', 'height=-3.5 counts',
    ]);
  });

  it('keeps an attribute whose value is missing or of the wrong kind in the list', () => {
    expect(text('ConveyorBelt01', {})).toEqual(['forward=–', 'conveyorRunning=–']);
    expect(text('VacuumGripper01', { rotation: '90', height: null })).toEqual([
      'rotation=–', 'height=–', 'forward=–',
    ]);
  });
});
