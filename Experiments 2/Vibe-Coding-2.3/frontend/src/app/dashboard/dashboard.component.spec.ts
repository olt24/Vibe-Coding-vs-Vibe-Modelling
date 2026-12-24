import { ApplicationRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Machine, Stats } from '../core/models';
import { DashboardComponent } from './dashboard.component';

const LINE: [string, string, string, number][] = [
  ['SortingLine01', 'SortingLine', 'SortingLine #1', 3],
  ['VacuumGripper01', 'VacuumGripper', 'VacuumGripper #1', 4],
  ['ConveyorBelt01', 'ConveyorBelt', 'ConveyorBelt #1', 0],
  ['VacuumGripper02', 'VacuumGripper', 'VacuumGripper #2', 5],
  ['MultiProcessing01', 'MultiProcessingwithOven', 'MultiProcessingwithOven #1', 2],
  ['HighBay01', 'HighBay', 'HighBay #1', 1],
];

function machines(states: Record<string, string> = {}): Machine[] {
  return LINE.map(([machineId, name, displayName, registrationIndex], i) => ({
    id: i + 1, machineId, lineIndex: i, registrationIndex, name, displayName, mqttTopic: 't',
    state: states[machineId] ?? 'INITIALIZED_IDLE', temperature: 50, rpm: 100, co2PerEvent: 1, electricityKwhPerEvent: 1,
    lastMaintenance: 'Never', maintenanceDue: 'Unknown',
  }));
}

describe('DashboardComponent', () => {
  let machines$: BehaviorSubject<Machine[]>;
  let stats$: BehaviorSubject<Stats | null>;
  let fixture: ComponentFixture<DashboardComponent>;
  let root: HTMLElement;

  beforeEach(() => {
    machines$ = new BehaviorSubject<Machine[]>(machines());
    stats$ = new BehaviorSubject<Stats | null>(null);
    TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [provideNoopAnimations(), provideRouter([]), { provide: LiveDataService, useValue: { machines$, stats$ } }],
    });
    fixture = TestBed.createComponent(DashboardComponent);
    fixture.detectChanges();
    root = fixture.nativeElement;
  });

  afterEach(() => {
    document.querySelectorAll('mat-dialog-container').forEach((e) => e.remove());
  });

  const text = (id: string) => root.querySelector(`[data-testid="${id}"]`)!.textContent!.trim();
  const texts = (id: string) => Array.from(root.querySelectorAll(`[data-testid="${id}"]`)).map((e) => e.textContent!.replace(/\s+/g, ' ').trim());

  function setStats(healthScore: number, co2 = 0, energy = 0) {
    stats$.next({ healthScore, totalCo2Emissions: co2, totalEnergyConsumption: energy });
    fixture.detectChanges();
  }

  it('shows N/A, the unknown band and zero totals before data arrives', () => {
    expect(text('health-value')).toBe('N/A');
    expect(root.querySelector('[data-testid="health-score"]')!.getAttribute('data-band')).toBe('unknown');
    expect(text('co2-total')).toBe('0.00 g');
    expect(text('energy-total')).toBe('0.00 kWh');
  });

  it('shows N/A for a score of -1', () => {
    setStats(-1);
    expect(text('health-value')).toBe('N/A');
    expect(text('health-band-text')).toBe('Unknown');
  });

  it('shows the score with its band', () => {
    const band = () => root.querySelector('[data-testid="health-score"]')!.getAttribute('data-band');
    setStats(63);
    expect(text('health-value')).toBe('63 %');
    expect(band()).toBe('fair');
    expect(text('health-band-text')).toBe('Fair');
    setStats(80);
    expect(band()).toBe('good');
    setStats(49);
    expect(band()).toBe('poor');
    expect(root.querySelector('[data-testid="health-score"]')!.classList).toContain('band-poor');
  });

  it('shows the totals with two decimals and updates them', () => {
    setStats(-1, 41000, 109.21);
    expect(text('co2-total')).toBe('41000.00 g');
    expect(text('energy-total')).toBe('109.21 kWh');
    setStats(-1, 41120, 109.33);
    expect(text('co2-total')).toBe('41120.00 g');
  });

  it('shows the six machines in line order in the strip', () => {
    const names = Array.from(root.querySelectorAll('[data-testid="strip-entry"] .name')).map((e) => e.textContent!.trim());
    expect(names).toEqual(LINE.map((l) => l[2]));
    expect(texts('strip-entry')[0]).toContain('Initialized idle');
  });

  it('marks only RUNNING machines as active', () => {
    machines$.next(machines({ VacuumGripper01: 'RUNNING' }));
    fixture.detectChanges();
    const entries = Array.from(root.querySelectorAll('[data-testid="strip-entry"]'));
    expect(entries.map((e) => e.getAttribute('data-active'))).toEqual(['false', 'true', 'false', 'false', 'false', 'false']);
    expect(entries[1].classList).toContain('active');
    expect(root.querySelectorAll('[data-testid="active-marker"]').length).toBe(1);
  });

  it('previews the first three machines in registration order with their states', () => {
    machines$.next(machines({ HighBay01: 'ERROR' }));
    fixture.detectChanges();
    const entries = Array.from(root.querySelectorAll('[data-testid="preview-entry"]')).map(
      (e) => `${e.querySelector('.name')!.textContent!.trim()} | ${e.querySelector('.state')!.textContent!.trim()}`,
    );
    expect(entries).toEqual([
      'ConveyorBelt #1 | Initialized idle',
      'HighBay #1 | Error',
      'MultiProcessingwithOven #1 | Initialized idle',
    ]);
  });

  it('links to the monitoring overview', () => {
    const link = root.querySelector('[data-testid="preview-link"]') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/monitoring');
    expect(TestBed.inject(Router)).toBeTruthy();
  });

  it('opens the details of a strip entry', () => {
    (root.querySelectorAll('[data-testid="strip-entry"]')[3] as HTMLElement).click();
    TestBed.inject(ApplicationRef).tick();
    expect(document.querySelector('[data-testid="details-title"]')!.textContent).toContain('VacuumGripper #2');
  });
});
