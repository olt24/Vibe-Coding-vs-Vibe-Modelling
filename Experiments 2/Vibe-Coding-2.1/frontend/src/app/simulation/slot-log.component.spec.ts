import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { SlotLogComponent } from './slot-log.component';

describe('SlotLogComponent', () => {
  let fixture: ComponentFixture<SlotLogComponent>;
  let element: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideNoopAnimations()] });
    fixture = TestBed.createComponent(SlotLogComponent);
    element = fixture.nativeElement;
    document.body.appendChild(element);
  });

  afterEach(() => element.remove());

  const numbered = (count: number) => Array.from({ length: count }, (_, i) => `line ${i + 1}`);
  const rendered = () => Array.from(element.querySelectorAll('.line'), line => line.textContent);
  const box = () => element.querySelector<HTMLElement>('.log')!;
  const atEnd = () => box().scrollHeight - box().scrollTop - box().clientHeight < 8;

  function show(lines: string[]): void {
    fixture.componentRef.setInput('lines', lines);
    fixture.detectChanges();
  }

  function toggle(): void {
    element.querySelector('button')!.click();
    fixture.detectChanges();
  }

  it('is closed at first and then renders no line', () => {
    show(numbered(3));

    expect(rendered()).toEqual([]);
    expect(element.querySelector('button')!.textContent).toContain('Show log (3 lines)');
  });

  it('shows the lines when opened, and every new window', () => {
    show(numbered(1));
    toggle();
    expect(rendered()).toEqual(['line 1']);

    show(['2 lines skipped', 'line 3']);
    expect(rendered()).toEqual(['2 lines skipped', 'line 3']);

    toggle();
    expect(rendered()).toEqual([]);
  });

  it('says when nothing is logged', () => {
    show([]);
    toggle();

    expect(element.textContent).toContain('Nothing logged yet');
  });

  it('renders at most 400 lines', () => {
    show(numbered(450));
    toggle();

    expect(rendered().length).toBe(400);
    expect(rendered()[399]).toBe('line 450');
  });

  it('follows the newest line unless the user has scrolled away', () => {
    show(numbered(100));
    toggle();
    expect(atEnd()).toBeTrue();

    show(numbered(120));
    expect(atEnd()).toBeTrue();

    box().scrollTop = 0;
    show(numbered(140));
    expect(box().scrollTop).toBe(0);
  });
});
