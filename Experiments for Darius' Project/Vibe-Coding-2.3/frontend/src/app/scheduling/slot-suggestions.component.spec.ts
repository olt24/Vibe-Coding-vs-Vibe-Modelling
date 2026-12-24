import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Subject } from 'rxjs';
import { Suggestions } from '../core/models';
import { PLOTLY } from '../shared/plotly';
import { dayRanges, profileFigure } from './profile-chart.component';
import { ScheduleService } from './schedule.service';
import { SlotSuggestionsComponent } from './slot-suggestions.component';

const answer = (slots: [string, string, number][]): Suggestions => ({
  windowStart: '08:00',
  windowEnd: '16:00',
  durationMinutes: 120,
  profile: [0, 50, 100],
  slots: slots.map(([start, end, depletionPercent]) => ({ start, end, depletionPercent })),
});

describe('slot suggestions', () => {
  let requests: { args: unknown[]; reply: Subject<Suggestions> }[];
  let drawn: { shapes: any[] }[];
  let purged: number;
  let fixture: ComponentFixture<SlotSuggestionsComponent>;
  let root: HTMLElement;

  beforeEach(() => {
    requests = [];
    drawn = [];
    purged = 0;
    TestBed.configureTestingModule({
      imports: [SlotSuggestionsComponent],
      providers: [
        provideNoopAnimations(),
        {
          provide: PLOTLY,
          useValue: () =>
            Promise.resolve({
              react: (_: HTMLElement, __: unknown[], layout: any) => {
                drawn.push(layout);
                return Promise.resolve();
              },
              purge: () => purged++,
            }),
        },
        {
          provide: ScheduleService,
          useValue: {
            suggestions: (...args: unknown[]) => {
              const reply = new Subject<Suggestions>();
              requests.push({ args, reply });
              return reply;
            },
          },
        },
      ],
    });
    fixture = TestBed.createComponent(SlotSuggestionsComponent);
    fixture.componentRef.setInput('duration', 120);
    fixture.componentRef.setInput('unit', 'minutes');
    fixture.detectChanges();
    root = fixture.nativeElement;
  });

  async function reply(data: Suggestions, index = requests.length - 1) {
    requests[index].reply.next(data);
    fixture.detectChanges();
    await fixture.whenStable();
  }

  const buttons = () => Array.from(root.querySelectorAll('[data-testid="slot-suggestion"]')) as HTMLElement[];
  const texts = () => buttons().map((b) => b.textContent!.replace(/\s+/g, ' ').trim());

  it('asks with the default peak window and shows both slots', async () => {
    expect(requests[0].args).toEqual([120, 'minutes', '08:00', '16:00']);
    await reply(answer([['23:00', '01:00', 6], ['00:15', '02:15', 16]]));
    expect(texts()).toEqual(['Best: 23:00–01:00 · 6 % depletion', 'Alternative: 00:15–02:15 · 16 % depletion']);
    expect(drawn.length).toBe(1);
  });

  it('follows the duration and drops an overtaken answer', async () => {
    fixture.componentRef.setInput('duration', 60);
    fixture.detectChanges();
    expect(requests[1].args).toEqual([60, 'minutes', '08:00', '16:00']);
    await reply(answer([['23:00', '01:00', 6]]), 0);
    expect(buttons().length).toBe(0);
    await reply(answer([['23:30', '00:30', 3]]));
    expect(texts()).toEqual(['Best: 23:30–00:30 · 3 % depletion']);
  });

  it('asks again for a changed window and needs both times', () => {
    fixture.componentInstance.windowStart = '10:00';
    fixture.componentInstance.update();
    expect(requests[1].args).toEqual([120, 'minutes', '10:00', '16:00']);
    fixture.componentInstance.windowEnd = '';
    fixture.componentInstance.update();
    fixture.detectChanges();
    expect(requests.length).toBe(2);
    expect(root.querySelector('[data-testid="window-missing"]')).not.toBeNull();
  });

  it('emits the start of the picked slot', async () => {
    await reply(answer([['23:30', '00:30', 3]]));
    const picked: string[] = [];
    fixture.componentInstance.picked.subscribe((t) => picked.push(t));
    buttons()[0].click();
    expect(picked).toEqual(['23:30']);
  });

  it('removes the chart with the component', async () => {
    await reply(answer([['23:30', '00:30', 3]]));
    fixture.destroy();
    expect(purged).toBe(1);
  });

  it('splits ranges that wrap past midnight and shades window and slots', () => {
    expect(dayRanges('08:00', '16:00')).toEqual([[8, 16]]);
    expect(dayRanges('23:00', '01:00')).toEqual([[23, 24], [0, 1]]);
    expect(dayRanges('22:00', '00:00')).toEqual([[22, 24]]);
    expect(dayRanges('09:00', '09:00')).toEqual([[0, 24]]);
    const figure = profileFigure(answer([['23:00', '01:00', 6], ['00:15', '02:15', 16]]));
    expect(figure.layout.shapes.map((s) => [s.x0, s.x1])).toEqual([[8, 16], [23, 24], [0, 1], [0.25, 2.25]]);
    expect(figure.data[0].y).toEqual([0, 50, 100]);
  });
});
