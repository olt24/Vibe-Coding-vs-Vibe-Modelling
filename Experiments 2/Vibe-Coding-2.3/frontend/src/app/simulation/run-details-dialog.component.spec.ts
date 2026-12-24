import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { BehaviorSubject, Subject, throwError } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { SimulationDetails, SimulationLogMessage, SimulationSlot } from '../core/models';
import { RunDetailsDialogComponent } from './run-details-dialog.component';

const KEYS = ['sortingLine', 'vacuumGripper-1', 'conveyorBelt', 'vacuumGripper-2', 'multiProcessing', 'highBay'];

function slots(id: number, log?: string[]): SimulationSlot[] {
  return KEYS.map((slotKey, i) => ({
    simMachineId: id * 10 + i, slotKey, name: slotKey.replace(/-\d$/, ''), currentState: 'INIT', running: false,
    simConfig: { redPackagesCount: 1, bluePackagesCount: 1 }, result: null, actionLog: log,
  }));
}

function run(id: number, extra: Partial<SimulationDetails> = {}): SimulationDetails {
  return {
    simulationId: id, name: 'Run ' + id, state: 'RUNNING', failureReason: null, fullSimulation: true, machineKeys: '',
    startTime: 't', duration: 0, totalConsumption: 0, avgConsumption: 0, countMachines: 6,simMachines: slots(id, []), ...extra,
  };
}

describe('RunDetailsDialogComponent', () => {
  let fake: any;
  let gets: { id: number; answer: Subject<SimulationDetails> }[];
  let fixture: ComponentFixture<RunDetailsDialogComponent>;
  let root: HTMLElement;

  beforeEach(() => {
    gets = [];
    fake = {
      runMessages$: new Subject<SimulationDetails>(),
      logMessages$: new Subject<SimulationLogMessage>(),
      connected$: new BehaviorSubject(true),
      getSimulation: (id: number) => {
        const answer = new Subject<SimulationDetails>();
        gets.push({ id, answer });
        return answer;
      },
      stopSimulation: jasmine.createSpy('stop'),
      restartSimulation: jasmine.createSpy('restart'),
    };
    TestBed.configureTestingModule({
      imports: [RunDetailsDialogComponent],
      providers: [
        provideNoopAnimations(),
        { provide: LiveDataService, useValue: fake },
        { provide: MAT_DIALOG_DATA, useValue: { simulationId: 1 } },
        { provide: MatDialogRef, useValue: { close: () => undefined } },
      ],
    });
    fixture = TestBed.createComponent(RunDetailsDialogComponent);
    fixture.detectChanges();
    root = fixture.nativeElement;
  });

  const q = (id: string) => root.querySelector(`[data-testid="${id}"]`) as HTMLElement;
  const all = (id: string) => Array.from(root.querySelectorAll(`[data-testid="${id}"]`)) as HTMLElement[];
  const text = (id: string) => q(id).textContent!.trim();
  const answer = (value: SimulationDetails) => {
    gets[gets.length - 1].answer.next(value);
    fixture.detectChanges();
  };
  const click = (el: HTMLElement) => {
    el.click();
    fixture.detectChanges();
  };

  it('shows id, summary, mode and the six slots with collapsed logs', () => {
    answer(run(1, { duration: 2, simMachines: slots(1, ['one', 'two']) }));
    expect(text('run-details-id')).toBe('1');
    expect(text('run-details-summary')).toBe('Running for 2 s');
    expect(text('run-details-mode')).toBe('full');
    expect(all('slot-name').map((e) => e.textContent!.trim())).toContain('vacuumGripper (vacuumGripper-2)');
    expect(all('run-slot').length).toBe(6);
    expect(text('slot-progress')).toBe('0 / 2');
    expect(text('slot-state')).toBe('INIT');
    expect(all('slot-log').length).toBe(0);
  });

  it('expands a log, replaces it with each pushed window and collapses it', () => {
    answer(run(1, { simMachines: slots(1, ['one']) }));
    click(q('slot-log-toggle'));
    expect(text('slot-log')).toBe('one');
    fake.logMessages$.next({ simulationId: 1, simMachineId: 10, slotKey: 'sortingLine', lines: ['5 lines skipped', 'six'] });
    fixture.detectChanges();
    expect(text('slot-log')).toBe('5 lines skipped\nsix');
    click(q('slot-log-toggle'));
    expect(all('slot-log').length).toBe(0);
  });

  it('keeps a window pushed before the run was loaded', () => {
    fake.logMessages$.next({ simulationId: 1, simMachineId: 10, slotKey: 'sortingLine', lines: ['early'] });
    answer(run(1));
    click(q('slot-log-toggle'));
    expect(text('slot-log')).toBe('early');
  });

  it('follows pushed runs of its own id and offers Stop then Restart', () => {
    answer(run(1));
    expect(q('run-details-stop')).not.toBeNull();
    expect(q('run-details-restart')).toBeNull();
    fake.runMessages$.next(run(2, { state: 'FAILED', failureReason: 'x' }));
    fake.runMessages$.next(run(1, { state: 'FINISHED', duration: 3 }));
    fixture.detectChanges();
    expect(text('run-details-summary')).toBe('Completed in 3 s');
    expect(q('run-details-stop')).toBeNull();
    expect(q('run-details-restart')).not.toBeNull();
  });

  it('does not return to running when the loaded answer is older than the push', () => {
    fake.runMessages$.next(run(1, { state: 'FINISHED', duration: 3 }));
    answer(run(1));
    expect(text('run-details-summary')).toBe('Completed in 3 s');
  });

  it('stops the run and shows it as stopped', () => {
    answer(run(1));
    const stopped = new Subject<SimulationDetails>();
    fake.stopSimulation.and.returnValue(stopped);
    click(q('run-details-stop'));
    expect(fake.stopSimulation).toHaveBeenCalledWith(1);
    stopped.next(run(1, { state: 'FAILED', failureReason: 'Stopped by user', duration: 5 }));
    fixture.detectChanges();
    expect(text('run-details-summary')).toBe('Stopped by user after 5 s');
  });

  it('shows the message of a refusal and loads the run again', () => {
    answer(run(1));
    fake.stopSimulation.and.returnValue(throwError(() => ({ error: { message: 'Simulation 1 has already ended' } })));
    click(q('run-details-stop'));
    expect(text('run-details-error')).toBe('Simulation 1 has already ended');
    expect(gets.length).toBe(2);
  });

  it('switches to the new run on restart and loads it', () => {
    answer(run(1, { state: 'FINISHED' }));
    const restarted = new Subject<SimulationDetails>();
    fake.restartSimulation.and.returnValue(restarted);
    click(q('run-details-restart'));
    restarted.next(run(2));
    fixture.detectChanges();
    expect(text('run-details-id')).toBe('2');
    expect(text('run-details-summary')).toBe('Running for 0 s');
    expect(gets[gets.length - 1].id).toBe(2);
    fake.runMessages$.next(run(2, { state: 'FINISHED', duration: 1 }));
    fixture.detectChanges();
    expect(text('run-details-summary')).toBe('Completed in 1 s');
  });

  it('offers the export of the shown run as a download', () => {
    answer(run(1));
    const link = q('run-details-export') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/api/simulations/1/export');
    expect(link.hasAttribute('download')).toBeTrue();
  });

  it('loads the run again after a reconnect', () => {
    answer(run(1));
    fake.connected$.next(false);
    fake.connected$.next(true);
    expect(gets.length).toBe(2);
  });
});
