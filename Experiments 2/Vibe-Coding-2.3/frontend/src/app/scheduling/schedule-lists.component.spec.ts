import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Subject, of } from 'rxjs';
import { LiveDataService } from '../core/live-data.service';
import { Schedule } from '../core/models';
import { LIST_REFRESH_MS, ScheduleListsComponent } from './schedule-lists.component';
import { ScheduleService } from './schedule.service';

function schedule(id: number, confirmed: boolean): Schedule {
  return {
    scheduleId: id, description: 'S' + id, machine: 'conveyorBelt', duration: 30, durationUnit: 'minutes', repeatEvery: 1,
    repeatUnit: 'weeks', startTime: '2027-03-05T13:30', exactTimeSpecified: confirmed, applyToMonitoring: false,
    nextOccurrence: '2027-03-12T13:30',
  };
}

describe('ScheduleListsComponent', () => {
  let stored: Schedule[];
  let loads: number;
  let pushed: Subject<void>;
  let changed: Subject<void>;
  let fixture: ComponentFixture<ScheduleListsComponent>;
  let root: HTMLElement;

  function create() {
    stored = [schedule(1, true), schedule(2, false)];
    loads = 0;
    pushed = new Subject<void>();
    changed = new Subject<void>();
    TestBed.configureTestingModule({
      imports: [ScheduleListsComponent],
      providers: [
        provideNoopAnimations(),
        { provide: LiveDataService, useValue: { schedulesChanged$: pushed } },
        {
          provide: ScheduleService,
          useValue: {
            changed$: changed,
            list: () => {
              loads++;
              return of(stored);
            },
          },
        },
      ],
    });
    fixture = TestBed.createComponent(ScheduleListsComponent);
    fixture.detectChanges();
    root = fixture.nativeElement;
  }

  const text = (id: string) => (root.querySelector(`[data-testid="${id}"]`)?.textContent ?? '').replace(/\s+/g, ' ').trim();

  it('shows both lists with machine, duration, time and warning mark', () => {
    create();
    expect(text('upcoming-entry')).toContain('ConveyorBelt');
    expect(text('upcoming-entry')).toContain('30 minutes · 2027-03-12 13:30');
    expect(text('unconfirmed-entry')).toContain('ConveyorBelt');
    expect(text('unconfirmed-entry')).toContain('30 minutes');
    expect(root.querySelector('[data-testid="unconfirmed-entry"] [data-testid="warning-mark"]')).not.toBeNull();
    fixture.destroy();
  });

  it('offers editing an unconfirmed schedule', () => {
    create();
    const edited: number[] = [];
    fixture.componentInstance.edit.subscribe((id) => edited.push(id));
    (root.querySelector('[data-testid="unconfirmed-edit"]') as HTMLElement).click();
    expect(edited).toEqual([2]);
    fixture.destroy();
  });

  it('loads again on changes and every minute', fakeAsync(() => {
    create();
    expect(loads).toBe(1);
    pushed.next();
    changed.next();
    expect(loads).toBe(3);
    stored = [];
    tick(LIST_REFRESH_MS);
    expect(loads).toBe(4);
    fixture.detectChanges();
    expect(root.querySelector('[data-testid="upcoming-entry"]')).toBeNull();
    fixture.destroy();
    tick(LIST_REFRESH_MS);
    expect(loads).toBe(4);
  }));
});
