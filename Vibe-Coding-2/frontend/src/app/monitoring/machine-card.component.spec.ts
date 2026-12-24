import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { PlotlyChartComponent } from '../chart/plotly-chart.component';
import { simulatedMachines, twin } from '../live/fake-socket.testing';
import { Twin } from '../live/twin.model';
import { MachineCardComponent } from './machine-card.component';
import { liveMachine, simulatedMachine } from './shown-machine';

describe('MachineCardComponent', () => {
  let fixture: ComponentFixture<MachineCardComponent>;

  function show(value: Twin, samples: boolean[] = []): HTMLElement {
    fixture = TestBed.createComponent(MachineCardComponent);
    fixture.componentRef.setInput('machine', liveMachine(value));
    fixture.componentRef.setInput('samples', samples);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  /** The summary as "label: value" lines. */
  function summary(card: HTMLElement): string[] {
    return Array.from(card.querySelectorAll('dl div'), (row) =>
      `${row.querySelector('dt')?.textContent?.trim()}: ${row.querySelector('dd')?.textContent?.trim()}`);
  }

  it('shows the machine name and its state as text', () => {
    const card = show(twin('ConveyorBelt01', { state: 'RUNNING' }));

    expect(card.querySelector('h2')?.textContent?.trim()).toBe('ConveyorBelt01');
    expect(card.querySelector('.state-text')?.textContent?.trim()).toBe('RUNNING');
    expect(card.querySelector('.state')?.getAttribute('data-state')).toBe('RUNNING');
  });

  it('shows "none" for the unset values of the sorting line', () => {
    expect(summary(show(twin('SortingLine01')))).toEqual([
      'Conveyor running: no',
      'Colour present: none',
      'Ejected to branch: none',
    ]);
  });

  it('shows the set values of the sorting line', () => {
    const card = show(twin('SortingLine01', {
      attributes: { conveyorRunning: true, colorPresent: 'RED', ejectedToBranch: 'MIDDLE' },
    }));

    expect(summary(card)).toEqual(['Conveyor running: yes', 'Colour present: RED', 'Ejected to branch: MIDDLE']);
  });

  for (const gripper of ['VacuumGripper01', 'VacuumGripper02'] as const) {
    it(`shows the rotation of ${gripper} with one decimal and its distances in mm`, () => {
      const card = show(twin(gripper, { attributes: { rotation: 124.70588235294053, height: 54, forward: 124 } }));

      expect(summary(card)).toEqual(['Rotation: 124.7°', 'Height: 54 mm', 'Forward: 124 mm']);
    });
  }

  it('shows zeros of a gripper and never a rotation of 360.0', () => {
    expect(summary(show(twin('VacuumGripper01')))).toEqual(['Rotation: 0.0°', 'Height: 0 mm', 'Forward: 0 mm']);
    expect(summary(show(twin('VacuumGripper01', { attributes: { rotation: 359.97 } })))[0]).toBe('Rotation: 0.0°');
    expect(summary(show(twin('VacuumGripper01', { attributes: { rotation: 359.94 } })))[0]).toBe('Rotation: 359.9°');
  });

  it('shows the values of the conveyor belt as yes or no', () => {
    const card = show(twin('ConveyorBelt01', { attributes: { forward: true } }));

    expect(summary(card)).toEqual(['Forward: yes', 'Conveyor running: no']);
  });

  it('summarizes the processing station', () => {
    expect(summary(show(twin('MultiProcessing01')))).toEqual([
      'Gripper: none', 'Turntable at: none', 'Active: none',
    ]);
    const card = show(twin('MultiProcessing01', { attributes: {
      gripperPosition: 'TURNTABLE', turntablePosBelt: true, sensOven: true, compressorOn: true,
    } }));

    expect(summary(card)).toEqual(['Gripper: TURNTABLE', 'Turntable at: belt', 'Active: oven sensor, compressor']);
  });

  it('summarizes the high-bay warehouse with its raw counts', () => {
    expect(summary(show(twin('HighBay01')))).toEqual([
      'Horizontal: 0 counts', 'Height: 0 counts', 'Cantilever: none', 'Conveyor: none',
    ]);
    const card = show(twin('HighBay01', { attributes: {
      horizontal: 1500, height: -12.5, cantileverForward: true, cantileverUp: true, conveyorBackward: true,
    } }));

    expect(summary(card)).toEqual([
      'Horizontal: 1500 counts', 'Height: -12.5 counts', 'Cantilever: forward, up', 'Conveyor: backward',
    ]);
  });

  it('charts the activity samples, newest last', async () => {
    const card = show(twin('HighBay01'), [false, true, true]);
    const chart: PlotlyChartComponent = fixture.debugElement.query(By.directive(PlotlyChartComponent)).componentInstance;
    await chart.rendered;

    expect(chart.data[0]['x']).toEqual([-2, -1, 0]);
    expect(chart.data[0]['y']).toEqual([0, 1, 1]);
    expect(card.querySelector('figcaption')?.textContent?.trim()).toBe('Running in 2 of the last 3 samples');
    expect(card.querySelector('.js-plotly-plot')).not.toBeNull();
  });

  it('labels both ends of the time axis inside the card', async () => {
    const card = show(twin('HighBay01'), [true]);
    card.style.width = '280px';
    document.body.appendChild(card);
    const chart: PlotlyChartComponent = fixture.debugElement.query(By.directive(PlotlyChartComponent)).componentInstance;
    await chart.rendered;

    const labels = Array.from(card.querySelectorAll('.xtick text'));
    expect(labels.map((label) => label.textContent)).toEqual(['-59 s', '-30 s', 'now']);
    const bounds = card.querySelector('.main-svg')!.getBoundingClientRect();
    for (const label of labels) {
      const box = label.getBoundingClientRect();
      expect(box.width).withContext(`${label.textContent} is visible`).toBeGreaterThan(0);
      expect(box.left).withContext(`${label.textContent} left edge`).toBeGreaterThanOrEqual(bounds.left);
      expect(box.right).withContext(`${label.textContent} right edge`).toBeLessThanOrEqual(bounds.right);
    }
    card.remove();
  });

  it('shows the state name and the held package of a simulated twin', () => {
    const [sortingLine, gripper] = simulatedMachines({
      SortingLine01: { state: 'OVERHEATED', stateName: 'Running', heldPackage: { id: 12, colour: 'WHITE' } },
    });
    const card = show(twin('SortingLine01'));

    fixture.componentRef.setInput('machine', simulatedMachine(sortingLine));
    fixture.detectChanges();
    expect(summary(card)).toEqual(['State name: Running', 'Package: 12 (WHITE)']);
    expect(card.querySelector('.state-text')?.textContent?.trim()).toBe('OVERHEATED');

    fixture.componentRef.setInput('machine', simulatedMachine(gripper));
    fixture.detectChanges();
    expect(summary(card)).toEqual(['State name: P1', 'Package: none']);
  });

  it('rebuilds the chart for new samples only, not for a changed machine', () => {
    const card = show(twin('HighBay01'), [false, true]);
    const component = fixture.componentInstance;
    const first = component.chart;

    fixture.componentRef.setInput('machine', liveMachine(twin('HighBay01', { attributes: { horizontal: 7 } })));
    fixture.componentRef.setInput('samples', [false, true]);
    fixture.detectChanges();
    expect(component.chart).toBe(first);
    expect(summary(card)[0]).toBe('Horizontal: 7 counts');

    fixture.componentRef.setInput('samples', [true, true]);
    fixture.detectChanges();
    expect(component.chart).not.toBe(first);
  });
});
