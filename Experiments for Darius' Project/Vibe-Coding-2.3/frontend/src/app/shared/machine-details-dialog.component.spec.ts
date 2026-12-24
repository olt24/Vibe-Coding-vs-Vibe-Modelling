import { ApplicationRef, Component, inject } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { BehaviorSubject } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Machine } from '../core/models';
import { openMachineDetails } from './machine-details-dialog.component';

function gripper(extra: Record<string, unknown> = {}): Machine {
  return {
    id: 4, machineId: 'VacuumGripper02', lineIndex: 3, registrationIndex: 5, name: 'VacuumGripper',
    displayName: 'VacuumGripper #2', mqttTopic: 't', state: 'STOPPED', temperature: 51.25, rpm: 133, co2PerEvent: 1.2,
    electricityKwhPerEvent: 0.0012, lastMaintenance: 'Never', maintenanceDue: 'Unknown',
    actVerticalUp: false, actVerticalDown: false, actRotRight: false, actRotLeft: false, actArmOut: false, actArmIn: false,
    compressorOn: false, valve: false, rotation: 0, height: 0, forward: 0, ...extra,
  };
}

@Component({ standalone: true, template: '' })
class HostComponent {
  readonly dialog = inject(MatDialog);
}

describe('MachineDetailsDialogComponent', () => {
  let machines$: BehaviorSubject<Machine[]>;
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(() => {
    machines$ = new BehaviorSubject<Machine[]>([gripper()]);
    TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideNoopAnimations(), { provide: LiveDataService, useValue: { machines$ } }],
    });
    fixture = TestBed.createComponent(HostComponent);
  });

  afterEach(() => {
    fixture.componentInstance.dialog.closeAll();
  });

  function cell(label: string): string | undefined {
    return document.querySelector(`[data-testid="detail-${label}"]`)?.textContent?.trim();
  }

  function open() {
    const ref = openMachineDetails(fixture.componentInstance.dialog, 'VacuumGripper02');
    fixture.detectChanges();
    return ref;
  }

  it('shows the common values and the attributes of the type', () => {
    open();
    expect(document.querySelector('[data-testid="details-title"]')?.textContent).toContain('VacuumGripper #2');
    expect(cell('State')).toBe('Stopped');
    expect(cell('Temperature')).toBe('51.25 °C');
    expect(cell('RPM')).toBe('133');
    expect(cell('Last maintenance')).toBe('Never');
    expect(cell('Maintenance due')).toBe('Unknown');
    expect(cell('Vertical axis')).toBe('none');
    expect(cell('Rotation')).toBe('0.00 °');
    expect(cell('Height')).toBe('0 mm');
  });

  it('updates while it is open', () => {
    open();
    machines$.next([gripper({ state: 'RUNNING', actVerticalUp: true, rotation: 296.4705882, height: 54 })]);
    TestBed.inject(ApplicationRef).tick(); // the dialog lives in the overlay, outside the host fixture
    expect(cell('State')).toBe('Running');
    expect(cell('Vertical axis')).toBe('up');
    expect(cell('Rotation')).toBe('296.47 °');
    expect(cell('Height')).toBe('54 mm');
  });

  it('closes with the close button', async () => {
    const ref = open();
    (document.querySelector('[data-testid="details-close"]') as HTMLButtonElement).click();
    await ref.afterClosed().toPromise();
    fixture.detectChanges();
    expect(document.querySelector('mat-dialog-container')).toBeNull();
  });
});
