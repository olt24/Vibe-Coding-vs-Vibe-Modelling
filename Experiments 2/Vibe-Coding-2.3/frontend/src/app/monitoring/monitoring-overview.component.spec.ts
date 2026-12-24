import { ApplicationRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { BehaviorSubject } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { MonitoringOverviewComponent } from './monitoring-overview.component';

const LINE: [string, string, string][] = [
  ['SortingLine01', 'SortingLine', 'SortingLine #1'],
  ['VacuumGripper01', 'VacuumGripper', 'VacuumGripper #1'],
  ['ConveyorBelt01', 'ConveyorBelt', 'ConveyorBelt #1'],
  ['VacuumGripper02', 'VacuumGripper', 'VacuumGripper #2'],
  ['MultiProcessing01', 'MultiProcessingwithOven', 'MultiProcessingwithOven #1'],
  ['HighBay01', 'HighBay', 'HighBay #1'],
];

function machines(): Machine[] {
  return LINE.map(([machineId, name, displayName], i) => ({
    id: i + 1, machineId, lineIndex: i, registrationIndex: i, name, displayName, mqttTopic: 't', state: 'STOPPED',
    temperature: 50, rpm: 100, co2PerEvent: 1, electricityKwhPerEvent: 1, lastMaintenance: 'Never', maintenanceDue: 'Unknown',
  }));
}

describe('MonitoringOverviewComponent', () => {
  let machines$: BehaviorSubject<Machine[]>;
  let fixture: ComponentFixture<MonitoringOverviewComponent>;
  let root: HTMLElement;

  beforeEach(() => {
    machines$ = new BehaviorSubject<Machine[]>(machines());
    TestBed.configureTestingModule({
      imports: [MonitoringOverviewComponent],
      providers: [provideNoopAnimations(), { provide: LiveDataService, useValue: { machines$ } }],
    });
    fixture = TestBed.createComponent(MonitoringOverviewComponent);
    fixture.detectChanges();
    root = fixture.nativeElement;
  });

  afterEach(() => {
    document.querySelectorAll('mat-dialog-container').forEach((e) => e.remove());
  });

  function names(): string[] {
    return Array.from(root.querySelectorAll('[data-testid="machine-name"]')).map((e) => e.textContent!.trim());
  }

  it('shows the six machines in line order as cards', () => {
    expect(root.querySelector('[data-testid="machine-grid"]')).not.toBeNull();
    expect(root.querySelector('[data-testid="machine-list"]')).toBeNull();
    expect(names()).toEqual(LINE.map((l) => l[2]));
  });

  it('shows state text and an icon for the type on each entry', () => {
    const first = root.querySelector('[data-testid="machine-entry"]')!;
    expect(first.querySelector('[data-testid="machine-state"]')!.textContent!.trim()).toBe('Stopped');
    expect(first.querySelector('i.fa')!.classList).toContain('fa-random');
    const gripperIcon = root.querySelectorAll('[data-testid="machine-entry"]')[1].querySelector('i.fa')!;
    expect(gripperIcon.classList).toContain('fa-hand-grab-o');
  });

  it('switches between grid and list with the same six entries', () => {
    (root.querySelector('[data-testid="toggle-list"] button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(root.querySelector('[data-testid="machine-list"]')).not.toBeNull();
    expect(root.querySelector('[data-testid="machine-grid"]')).toBeNull();
    expect(names()).toEqual(LINE.map((l) => l[2]));
    (root.querySelector('[data-testid="toggle-grid"] button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(root.querySelector('[data-testid="machine-grid"]')).not.toBeNull();
    expect(root.querySelectorAll('[data-testid="machine-entry"]').length).toBe(6);
  });

  it('shows a changed state without reload', () => {
    const changed = machines();
    changed[2] = { ...changed[2], state: 'ERROR' };
    machines$.next(changed);
    fixture.detectChanges();
    const state = root.querySelectorAll('[data-testid="machine-state"]')[2];
    expect(state.textContent!.trim()).toBe('Error');
    expect(state.getAttribute('data-state')).toBe('ERROR');
  });

  it('opens the details dialog of the selected machine', () => {
    (root.querySelectorAll('[data-testid="machine-entry"]')[1] as HTMLElement).click();
    TestBed.inject(ApplicationRef).tick();
    expect(document.querySelector('mat-dialog-container')).not.toBeNull();
    expect(document.querySelector('[data-testid="details-title"]')!.textContent).toContain('VacuumGripper #1');
  });
});
