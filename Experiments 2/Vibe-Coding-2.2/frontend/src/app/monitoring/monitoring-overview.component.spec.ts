import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { LIVE_SOCKET_FACTORY } from '../core/live-data.service';
import { FakeSocket, LINE_ORDER, machine, snapshot } from '../testing/fixtures';
import { MonitoringOverviewComponent } from './monitoring-overview.component';

describe('MonitoringOverviewComponent', () => {
  let fixture: ComponentFixture<MonitoringOverviewComponent>;
  let root: HTMLElement;
  let socket: FakeSocket;
  let dialog: MatDialog;

  const q = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
  const text = (el: Element) => (el.textContent ?? '').replace(/\s+/g, ' ').trim();

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({
      imports: [MonitoringOverviewComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideNoopAnimations(),
        { provide: LIVE_SOCKET_FACTORY, useValue: () => socket },
      ],
    });
    fixture = TestBed.createComponent(MonitoringOverviewComponent);
    root = fixture.nativeElement;
    dialog = TestBed.inject(MatDialog);
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne('/api/machines').flush(snapshot());
    http.expectOne('/api/stats').flush({ healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 });
    fixture.detectChanges();
  });

  afterEach(() => dialog.closeAll());

  it('keeps its title and shows the six machines as cards in line order by default', () => {
    expect(text(root.querySelector('h1')!)).toBe('Monitoring overview');
    const cards = q('[data-testid=machine-card]');
    expect(cards.map((c) => c.dataset['machine'])).toEqual(LINE_ORDER);
    expect(cards.map((c) => text(c.querySelector('[data-testid=machine-name]')!))).toEqual([
      'SortingLine #1', 'VacuumGripper #1', 'ConveyorBelt #1', 'VacuumGripper #2', 'MultiProcessingwithOven #1', 'HighBay #1',
    ]);
    expect(q('[data-testid=machine-row]').length).toBe(0);
  });

  it('shows state and a Font Awesome icon per type', () => {
    const cards = q('[data-testid=machine-card]');
    expect(text(cards[0].querySelector('[data-testid=machine-state]')!)).toBe('STOPPED');
    expect(cards[0].querySelector('i.fa.fa-random')).not.toBeNull();
    expect(cards[1].querySelector('i.fa.fa-hand-grab-o')).not.toBeNull();
    expect(cards[2].querySelector('i.fa.fa-exchange')).not.toBeNull();
    expect(cards[4].querySelector('i.fa.fa-fire')).not.toBeNull();
    expect(cards[5].querySelector('i.fa.fa-archive')).not.toBeNull();
  });

  it('switches to a list of rows in the same order', () => {
    q('[data-testid=view-list] button')[0].click();
    fixture.detectChanges();
    expect(q('[data-testid=machine-card]').length).toBe(0);
    expect(q('[data-testid=machine-row]').map((r) => r.dataset['machine'])).toEqual(LINE_ORDER);
    q('[data-testid=view-grid] button')[0].click();
    fixture.detectChanges();
    expect(q('[data-testid=machine-card]').length).toBe(6);
  });

  it('indicates the connection', () => {
    expect(text(q('[data-testid=connection]')[0])).toBe('Reconnecting...');
    socket.opened.next();
    TestBed.inject(HttpTestingController).match(() => true).forEach((r) => r.flush(r.request.url === '/api/stats' ? { healthScore: -1, totalCo2Emissions: 0, totalEnergyConsumption: 0 } : snapshot()));
    fixture.detectChanges();
    expect(text(q('[data-testid=connection]')[0])).toBe('Live');
  });

  it('follows a pushed state change without a reload', () => {
    socket.send({ type: 'machine', data: machine('ConveyorBelt01', { state: 'ERROR' }) });
    fixture.detectChanges();
    const belt = q('[data-testid=machine-card]')[2];
    expect(text(belt.querySelector('[data-testid=machine-state]')!)).toBe('ERROR');
  });

  it('opens the machine details dialog when a card is selected', () => {
    q('[data-testid=machine-card]')[1].click();
    expect(dialog.openDialogs.length).toBe(1);
  });

  it('opens the machine details dialog when a list row is selected', () => {
    q('[data-testid=view-list] button')[0].click();
    fixture.detectChanges();
    q('[data-testid=machine-row]')[3].click();
    expect(dialog.openDialogs.length).toBe(1);
  });

  it('shows the details of the selected machine and updates the open dialog live', () => {
    q('[data-testid=machine-card]')[3].click(); // VacuumGripper #2
    TestBed.inject(ApplicationRef).tick();
    const rows = (): Record<string, string> =>
      Object.fromEntries(
        Array.from(document.querySelectorAll('[data-testid=detail-row]')).map((r) => [
          text(r.querySelector('dt')!),
          text(r.querySelector('dd')!),
        ]),
      );
    expect(text(document.querySelector('[data-testid=machine-details-title]')!)).toBe('VacuumGripper #2');
    expect(rows()['Temperature']).toBe('52.40 °C');
    expect(rows()['Vertical axis']).toBe('none');
    expect(rows()['Height']).toBe('0 mm');

    socket.send({ type: 'machine', data: machine('VacuumGripper02', { actVerticalUp: true, height: 54, rotation: 124.7099, state: 'RUNNING' }) });
    TestBed.inject(ApplicationRef).tick();
    expect(rows()['State']).toBe('RUNNING');
    expect(rows()['Vertical axis']).toBe('up');
    expect(rows()['Height']).toBe('54 mm');
    expect(rows()['Rotation']).toBe('124.71°');
    expect(Object.keys(rows()).length).toBe(14);
  });
});
