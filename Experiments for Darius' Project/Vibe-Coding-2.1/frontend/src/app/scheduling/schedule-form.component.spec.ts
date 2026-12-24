import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { FakeSocket } from '../core/testing';
import { ScheduleFormComponent } from './schedule-form.component';

describe('ScheduleFormComponent', () => {
  let fixture: ComponentFixture<ScheduleFormComponent>;
  let element: HTMLElement;
  let http: HttpTestingController;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [...new FakeSocket().providers(), provideNoopAnimations()] });
    fixture = TestBed.createComponent(ScheduleFormComponent);
    element = fixture.nativeElement;
    http = TestBed.inject(HttpTestingController);
    loader = TestbedHarnessEnvironment.loader(fixture);
    await settle();
  });

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  const input = (name: string) => element.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  const message = () => element.querySelector('[role="alert"]')?.textContent?.trim();

  async function enter(name: string, value: string): Promise<void> {
    input(name).value = value;
    input(name).dispatchEvent(new Event('input'));
    input(name).dispatchEvent(new Event('change'));
    await settle();
  }

  async function submit(): Promise<void> {
    element.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await settle();
  }

  async function fill(): Promise<void> {
    await enter('description', 'Belt check');
    const machine = await loader.getHarness(MatSelectHarness.with({ selector: '[name="machine"]' }));
    await machine.clickOptions({ text: 'ConveyorBelt #1' });
    await enter('startDate', '2026-03-04');
    await enter('duration', '30');
    await enter('repeatEvery', '1');
  }

  it('offers no way to apply a new schedule to monitoring', () => {
    expect(element.textContent!.toLowerCase()).not.toContain('monitoring');
    expect(element.querySelector('input[type="checkbox"]')).toBeNull();
  });

  it('sends a complete schedule and then clears the form', async () => {
    await fill();

    await submit();

    const request = http.expectOne('/api/schedules');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      description: 'Belt check',
      machine: 'conveyorBelt',
      startDate: '2026-03-04',
      duration: 30,
      durationUnit: 'minutes',
      repeatEvery: 1,
      repeatUnit: 'weeks'
    });
    request.flush({});
    await settle();
    expect([input('description').value, input('startDate').value, input('duration').value]).toEqual(['', '', '']);
    expect(message()).toBeUndefined();
  });

  it('names a missing or invalid field and sends nothing', async () => {
    await fill();
    await enter('duration', '');
    await submit();
    expect(message()).toContain('duration');

    await enter('duration', '30');
    await enter('startDate', '4.3.2026');
    await submit();
    expect(message()).toContain('date');
    http.expectNone('/api/schedules');
  });

  it('keeps the entries and shows why the backend refused', async () => {
    await fill();
    await submit();

    http.expectOne('/api/schedules').flush({ message: 'duration is too long' }, { status: 400, statusText: 'Bad' });
    await settle();

    expect(message()).toBe('duration is too long');
    expect(input('description').value).toBe('Belt check');
  });
});
