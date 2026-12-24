import { ApplicationRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';

import { FakeSocket, unknownStats } from '../core/testing';
import { line } from '../core/testing-line';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  let socket: FakeSocket;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({ providers: [socket.providers(), provideNoopAnimations(), provideRouter([])] });
    fixture = TestBed.createComponent(DashboardComponent);
    fixture.detectChanges();
    socket.openAndLoad(line({ ConveyorBelt01: 'RUNNING' }));
    render();
  });

  afterEach(() => TestBed.inject(MatDialog).closeAll());

  function render(): void {
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
  }

  const element = () => fixture.nativeElement as HTMLElement;
  const metric = (name: string) => element().querySelector(`[data-metric="${name}"]`)?.textContent;
  const band = () => element().querySelector('.health')?.getAttribute('data-band');
  const names = (selector: string) =>
    Array.from(element().querySelectorAll(`${selector} .name`), name => name.textContent);

  it('shows an unknown score and zero totals', () => {
    expect([metric('health'), metric('co2'), metric('energy')]).toEqual(['N/A', '0.00 g', '0.00 kWh']);
    expect(band()).toBe('unknown');
  });

  it('follows new statistics', () => {
    socket.push({ type: 'stats', data: { healthScore: 67, totalCo2Emissions: 41000, totalEnergyConsumption: 109.21 } });
    render();

    expect([metric('health'), metric('co2'), metric('energy')]).toEqual(['67 %', '41000.00 g', '109.21 kWh']);
    expect(band()).toBe('fair');

    socket.push({ type: 'stats', data: { ...unknownStats(), healthScore: 92 } });
    render();
    expect(band()).toBe('good');
  });

  it('lists the six machines in line order and marks the running ones as active', () => {
    expect(names('.strip')).toEqual(['SortingLine #1', 'VacuumGripper #1', 'ConveyorBelt #1', 'VacuumGripper #2',
      'MultiProcessingwithOven #1', 'HighBay #1']);
    const active = () => Array.from(element().querySelectorAll('.entry.active'), e => e.getAttribute('data-machine'));
    expect(active()).toEqual(['ConveyorBelt01']);

    socket.push({ type: 'machine', data: line({ HighBay01: 'RUNNING' })[5] });
    socket.push({ type: 'machine', data: line()[2] });
    render();

    expect(active()).toEqual(['HighBay01']);
  });

  it('previews the first three machines in registration order', () => {
    expect(names('.preview')).toEqual(['ConveyorBelt #1', 'HighBay #1', 'MultiProcessingwithOven #1']);
    expect(element().querySelector('a[href="/monitoring"]')).not.toBeNull();
  });

  it('opens the details of a machine from the strip', () => {
    element().querySelector<HTMLElement>('.entry[data-machine="HighBay01"]')!.click();
    render();

    expect(document.querySelector('mat-dialog-container h2')?.textContent).toContain('HighBay #1');
  });
});
