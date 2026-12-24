import { ApplicationRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { FakeSocket, base, gripper } from '../core/testing';
import { Machine } from '../core/models';
import { MonitoringOverviewComponent } from './monitoring-overview.component';
import { OverviewLayout } from './overview-layout';

describe('MonitoringOverviewComponent', () => {
  let socket: FakeSocket;
  let fixture: ComponentFixture<MonitoringOverviewComponent>;

  const highBay: Machine = { ...base('HighBay01', 5, 'HighBay #1', 'RUNNING'), name: 'HighBay', actDown: false,
    actUp: false, actCantileverForward: false, actCantileverBackward: false };

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({ providers: [socket.providers(), provideNoopAnimations()] });
    fixture = TestBed.createComponent(MonitoringOverviewComponent);
    fixture.detectChanges();
    socket.openAndLoad([gripper(), highBay]);
    fixture.detectChanges();
  });

  afterEach(() => TestBed.inject(MatDialog).closeAll());

  const element = () => fixture.nativeElement as HTMLElement;
  const entries = (selector: string) =>
    Array.from(element().querySelectorAll(`${selector}[data-machine]`),
      entry => [entry.querySelector('.name')?.textContent, entry.querySelector('.state')?.textContent]);
  const dialogValue = (label: string) =>
    document.querySelector(`mat-dialog-container [data-attribute="${label}"]`)?.textContent;

  it('shows the machines as cards with name and state', () => {
    expect(entries('.card')).toEqual([['VacuumGripper #1', 'STOPPED'], ['HighBay #1', 'RUNNING']]);
  });

  it('switches to rows', () => {
    TestBed.inject(OverviewLayout).layout = 'list';
    fixture.detectChanges();

    expect(entries('.card')).toEqual([]);
    expect(entries('.row')).toEqual([['VacuumGripper #1', 'STOPPED'], ['HighBay #1', 'RUNNING']]);
  });

  /** Renders the view and the dialog, which lives outside the view's own tree. */
  const render = () => {
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
  };

  it('follows pushed changes in the overview and in open details', () => {
    element().querySelector<HTMLElement>('[data-machine="VacuumGripper01"]')!.click();
    render();
    expect(dialogValue('Height')).toBe('0 mm');

    socket.push({ type: 'machine', data: gripper({ state: 'ERROR', height: 54 }) });
    render();

    expect(entries('.card')[0]).toEqual(['VacuumGripper #1', 'ERROR']);
    expect(dialogValue('Height')).toBe('54 mm');
    expect(dialogValue('State')).toBe('ERROR');
  });
});
