import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { PlotlyStatic } from 'plotly.js-dist-min';

import { PLOTLY_LOADER } from '../charts/plotly-loader';
import { twin } from '../live/fake-socket.spec';
import { LiveTwin } from '../live/live.model';
import { activityChart } from './activity-chart';
import { MachineCardComponent } from './machine-card.component';
import { summarize } from './summary';

describe('MachineCardComponent', () => {
  let plotly: jasmine.SpyObj<PlotlyStatic>;
  let fixture: ComponentFixture<MachineCardComponent>;

  beforeEach(() => {
    plotly = jasmine.createSpyObj<PlotlyStatic>('plotly', ['react', 'purge']);
    plotly.react.and.resolveTo(undefined);
    TestBed.configureTestingModule({
      providers: [{ provide: PLOTLY_LOADER, useValue: () => Promise.resolve(plotly) }],
    });
  });

  /** A live twin as the view shows it. */
  const shown = (value: LiveTwin) => ({
    machineName: value.machineName,
    state: value.state,
    summary: summarize(value),
  });

  function show(value: LiveTwin, samples: boolean[] = []): HTMLElement {
    fixture = TestBed.createComponent(MachineCardComponent);
    fixture.componentRef.setInput('machine', shown(value));
    fixture.componentRef.setInput('samples', samples);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  function lines(card: HTMLElement): string[] {
    return Array.from(card.querySelectorAll('dl div')).map(
      (row) => `${row.querySelector('dt')?.textContent?.trim()}: ${row.querySelector('dd')?.textContent?.trim()}`,
    );
  }

  it('shows the machine name and its state in words', () => {
    for (const state of ['IDLE', 'RUNNING', 'OVERHEATED']) {
      const card = show(twin('ConveyorBelt01', {}, state));

      expect(card.querySelector('h2')?.textContent).toBe('ConveyorBelt01');
      expect(card.querySelector('.state')?.textContent).toBe(state);
      expect(card.querySelector('.state')?.getAttribute('data-state')).toBe(state);
    }
  });

  it('colours the state grey, green or red', () => {
    const colours = ['IDLE', 'RUNNING', 'OVERHEATED'].map((state) => {
      const card = show(twin('HighBay01', {}, state));
      document.body.appendChild(card);
      const colour = getComputedStyle(card.querySelector('.state') as Element).backgroundColor;
      card.remove();
      return colour;
    });

    expect(colours).toEqual(['rgb(97, 97, 97)', 'rgb(46, 125, 50)', 'rgb(198, 40, 40)']);
  });

  for (const name of ['VacuumGripper01', 'VacuumGripper02']) {
    it(`summarises ${name} with one decimal and units`, () => {
      const card = show(twin(name, { rotation: 124.70588235294053, height: 54, forward: 0 }));

      expect(lines(card)).toEqual(['Rotation: 124.7°', 'Height: 54 mm', 'Forward: 0 mm']);
    });
  }

  it('shows unset options of the sorting line as none', () => {
    const card = show(twin('SortingLine01', { conveyorRunning: false, colorPresent: null, ejectedToBranch: null }));

    expect(lines(card)).toEqual(['Conveyor: stopped', 'Colour: none', 'Ejected to: none']);
  });

  it('summarises a busy sorting line', () => {
    const card = show(
      twin('SortingLine01', { conveyorRunning: true, colorPresent: 'RED', ejectedToBranch: 'MIDDLE' }),
    );

    expect(lines(card)).toEqual(['Conveyor: running', 'Colour: RED', 'Ejected to: MIDDLE']);
  });

  it('summarises the conveyor belt', () => {
    expect(lines(show(twin('ConveyorBelt01', { forward: false, conveyorRunning: false })))).toEqual([
      'Conveyor: stopped',
      'Forward: no',
    ]);
    expect(lines(show(twin('ConveyorBelt01', { forward: true, conveyorRunning: true })))).toEqual([
      'Conveyor: running',
      'Forward: yes',
    ]);
  });

  it('summarises the multi-processing station, with and without a gripper position', () => {
    const idle = {
      gripperPosition: null, turntablePosVacuum: false, turntablePosBelt: false, turntablePosSaw: false,
      sensOven: false, ovenLight: false, compressorOn: false,
    };

    expect(lines(show(twin('MultiProcessing01', idle)))).toEqual([
      'Gripper: none', 'Turntable at: none', 'Oven sensor: off', 'Oven light: off', 'Compressor: off',
    ]);
    expect(
      lines(show(twin('MultiProcessing01', {
        ...idle, gripperPosition: 'TURNTABLE', turntablePosBelt: true, sensOven: true, compressorOn: true,
      }))),
    ).toEqual([
      'Gripper: TURNTABLE', 'Turntable at: belt', 'Oven sensor: on', 'Oven light: off', 'Compressor: on',
    ]);
  });

  it('summarises the high bay with raw counts and zero values', () => {
    const rest = {
      cantileverForward: false, cantileverBackward: false, cantileverUp: false, cantileverDown: false,
      conveyorForward: false, conveyorBackward: false, horizontal: 0, height: 0,
    };

    expect(lines(show(twin('HighBay01', rest)))).toEqual([
      'Horizontal: 0 counts', 'Height: 0 counts', 'Cantilever: off', 'Conveyor: off',
    ]);
    expect(
      lines(show(twin('HighBay01', { ...rest, horizontal: 780, cantileverForward: true, cantileverUp: true,
        conveyorBackward: true }))),
    ).toEqual(['Horizontal: 780 counts', 'Height: 0 counts', 'Cantilever: forward, up', 'Conveyor: backward']);
  });

  it('describes the activity in text and draws it with the newest sample at the right', async () => {
    const card = show(twin('HighBay01'), [false, true, true]);
    await fixture.whenStable();

    expect(card.querySelector('figcaption')?.textContent).toBe('Running in 2 of the last 3 samples');
    expect(card.querySelector('figure')?.getAttribute('aria-label')).toBe(
      'Recent activity: Running in 2 of the last 3 samples',
    );
    const [, data, layout] = plotly.react.calls.mostRecent().args;
    expect(data).toEqual([jasmine.objectContaining({ x: [-2, -1, 0], y: [0, 1, 1] })]);
    expect((layout as { xaxis: { range: number[] } }).xaxis.range).toEqual([-59.5, 0.5]);
  });

  it('redraws the chart for new samples only, not for twin changes', async () => {
    show(twin('HighBay01'), [true]);
    await fixture.whenStable();
    expect(plotly.react).toHaveBeenCalledTimes(1);

    fixture.componentRef.setInput('machine', shown(twin('HighBay01', { horizontal: 5 }, 'RUNNING')));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(plotly.react).toHaveBeenCalledTimes(1);

    fixture.componentRef.setInput('samples', [true, false]);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(plotly.react).toHaveBeenCalledTimes(2);
  });

  it('asks for the details once for a click on the card, on its chart or on its button', () => {
    const card = show(twin('HighBay01'));
    let asked = 0;
    fixture.componentInstance.details.subscribe(() => asked++);

    card.querySelector<HTMLElement>('h2')!.click();
    expect(asked).toBe(1);
    card.querySelector<HTMLElement>('app-plotly-chart')!.click();
    expect(asked).toBe(2);
    card.querySelector<HTMLButtonElement>('button.details')!.click();
    expect(asked).toBe(3);
  });

  it('has a real, named button, so that the details can be reached with the keyboard', () => {
    const button = show(twin('HighBay01')).querySelector<HTMLButtonElement>('button.details')!;

    expect(button.type).toBe('button');
    expect(button.getAttribute('aria-label')).toBe('Details of HighBay01');
    expect(button.getAttribute('aria-haspopup')).toBe('dialog');
    expect(button.tabIndex).toBe(0);
  });

  it('says so when there are no samples yet', () => {
    const card = show(twin('HighBay01'));

    expect(card.querySelector('figcaption')?.textContent).toBe('No activity samples yet');
    expect(activityChart([]).data).toEqual([jasmine.objectContaining({ x: [], y: [] })]);
  });
});
