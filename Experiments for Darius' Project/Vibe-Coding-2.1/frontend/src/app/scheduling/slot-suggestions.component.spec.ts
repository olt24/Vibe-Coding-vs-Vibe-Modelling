import { HttpTestingController, TestRequest } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { Suggestions } from '../core/models';
import { FakeSocket } from '../core/testing';
import { SLOT_COLOURS, WINDOW_COLOUR, partsOfDay, profileChart } from './profile-chart';
import { SlotSuggestionsComponent } from './slot-suggestions.component';

const answer = (changes: Partial<Suggestions> = {}): Suggestions => ({
  durationMinutes: 120,
  windowStart: '08:00',
  windowEnd: '16:00',
  profile: Array.from({ length: 1440 }, () => 50),
  slots: [
    { start: '23:00', end: '01:00', depletion: 6 },
    { start: '00:15', end: '02:15', depletion: 16 }
  ],
  ...changes
});

describe('profile chart', () => {
  it('splits a span over midnight and takes an empty one as the whole day', () => {
    expect(partsOfDay('08:00', '16:00')).toEqual([[480, 960]]);
    expect(partsOfDay('23:00', '01:00')).toEqual([[1380, 1440], [0, 60]]);
    expect(partsOfDay('22:00', '00:00')).toEqual([[1320, 1440]]);
    expect(partsOfDay('08:00', '08:00')).toEqual([[0, 1440]]);
  });

  it('draws the profile with the window and each slot', () => {
    const chart = profileChart(answer());

    expect((chart.data[0]['y'] as number[]).length).toBe(1440);
    const shapes = chart.layout['shapes'] as { x0: number; x1: number; fillcolor: string }[];
    expect(shapes.map(shape => [shape.x0, shape.x1, shape.fillcolor])).toEqual([
      [480, 960, WINDOW_COLOUR],
      [1380, 1440, SLOT_COLOURS[0]],
      [0, 60, SLOT_COLOURS[0]],
      [15, 135, SLOT_COLOURS[1]]
    ]);
  });
});

describe('SlotSuggestionsComponent', () => {
  let fixture: ComponentFixture<SlotSuggestionsComponent>;
  let element: HTMLElement;
  let http: HttpTestingController;
  let picked: string[];

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [...new FakeSocket().providers(), provideNoopAnimations()] });
    fixture = TestBed.createComponent(SlotSuggestionsComponent);
    element = fixture.nativeElement;
    http = TestBed.inject(HttpTestingController);
    picked = [];
    fixture.componentInstance.picked.subscribe(time => picked.push(time));
    fixture.componentRef.setInput('duration', 2);
    fixture.componentRef.setInput('unit', 'hours');
    await settle();
  });

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  const asked = (): TestRequest => http.expectOne(request => request.url === '/api/schedules/suggestions');
  const texts = (field: string) =>
    Array.from(element.querySelectorAll(`[data-field="${field}"]`), each => each.textContent!.trim());

  async function enter(name: string, value: string): Promise<void> {
    const input = element.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await settle();
  }

  async function reply(suggestions = answer()): Promise<string> {
    const request = asked();
    request.flush(suggestions);
    await settle();
    return request.request.params.toString();
  }

  it('asks for the duration in the form with the default window and lists the slots', async () => {
    expect(await reply()).toBe('duration=2&unit=hours&windowStart=08:00&windowEnd=16:00');

    expect(texts('range')).toEqual(['23:00–01:00', '00:15–02:15']);
    expect(texts('depletion')).toEqual(['6 % throughput depletion', '16 % throughput depletion']);
    expect(texts('length')).toEqual(['120']);
  });

  it('draws the chart', async () => {
    await reply();

    for (let attempt = 0; attempt < 200 && !element.querySelector('.js-plotly-plot'); attempt++) {
      await new Promise(resolve => setTimeout(resolve, 25));
    }
    expect(element.querySelector('.js-plotly-plot')).not.toBeNull();
  });

  it('gives the start of a picked slot', async () => {
    await reply();

    element.querySelectorAll<HTMLButtonElement>('[data-field="slot"] button')[1].click();

    expect(picked).toEqual(['00:15']);
  });

  it('asks again when the duration or the window changes', async () => {
    await reply();

    fixture.componentRef.setInput('duration', 60);
    fixture.componentRef.setInput('unit', 'minutes');
    await settle();
    expect(await reply(answer({ slots: [] }))).toContain('duration=60&unit=minutes');
    await enter('windowStart', '22:00');
    expect(await reply()).toContain('windowStart=22:00');

    fixture.componentRef.setInput('duration', null);
    await settle();
    expect(await reply()).toContain('duration=&');
  });

  it('asks nothing for a window without two times, and says when loading fails', async () => {
    await reply();

    await enter('windowEnd', '');
    http.expectNone(request => request.url === '/api/schedules/suggestions');
    expect(texts('suggestion-problem')[0]).toContain('two times');

    await enter('windowEnd', '12:00');
    asked().flush('down', { status: 502, statusText: 'Bad Gateway' });
    await settle();
    expect(texts('suggestion-problem')[0]).toContain('could not be loaded');
  });
});
