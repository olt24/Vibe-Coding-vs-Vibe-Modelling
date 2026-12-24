import { ViewportScroller } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, TestRequest, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Router, provideRouter } from '@angular/router';

import { MACHINES } from '../live/live.model';
import { RunFormService } from '../simulation/run-form.service';
import { runParameters } from '../simulation/run-form';
import { OptimizationPanelComponent } from './optimization-panel.component';
import { runDetails, suggestions } from './runs.testing';

describe('OptimizationPanelComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideNoopAnimations(), provideHttpClient(), provideHttpClientTesting()]
    });
  });

  /** The panel of run 5, which has the default parameters. */
  function panel(run = runDetails(5)) {
    const fixture = TestBed.createComponent(OptimizationPanelComponent);
    fixture.componentRef.setInput('run', run);
    fixture.detectChanges();
    const backend = TestBed.inject(HttpTestingController);
    const element = fixture.nativeElement as HTMLElement;
    const clean = (node: Element | null) => node?.textContent?.replace(/\s+/g, ' ').trim();
    const text = (selector: string) => clean(element.querySelector(selector));
    const texts = (selector: string) => Array.from(element.querySelectorAll(selector)).map(clean);
    const click = (selector: string) => {
      const target = element.querySelector<HTMLElement>(selector);
      expect(target).withContext(selector).not.toBeNull();
      target!.click();
      fixture.detectChanges();
    };
    const tick = (...keys: string[]) => keys.forEach((key) => click(`[data-keep="${key}"] input`));
    const goal = (name: string) => click(`[data-goal="${name}"] input`);
    const button = () => element.querySelector<HTMLButtonElement>('button.suggest')!;
    /** The rows of the comparison as [parameter, this run, suggested]. */
    const rows = () => Array.from(element.querySelectorAll('.suggested-values tbody tr')).map((row) =>
      Array.from(row.querySelectorAll('th, td')).map(clean));
    const posted = () => backend.expectOne('/api/runs/5/optimize');
    const answer = (request: TestRequest = posted(), body: unknown = suggestions(5), status = 200) => {
      request.flush(body as object, { status, statusText: status === 200 ? 'OK' : 'No' });
      fixture.detectChanges();
    };
    /** Asks and is answered. */
    const suggest = () => {
      click('button.suggest');
      answer();
    };
    return { fixture, backend, element, text, texts, click, tick, goal, button, rows, posted, answer, suggest };
  }

  // ---- Choosing what to keep ------------------------------------------------------

  it('offers to keep g and each m in process order, none ticked, and asks for nothing by itself', () => {
    const { texts, element, backend, button } = panel();

    expect(texts('mat-checkbox')).toEqual(['g', ...MACHINES.map((machine) => `m of ${machine}`)]);
    expect(Array.from(element.querySelectorAll<HTMLInputElement>('mat-checkbox input')).map((box) => box.checked))
      .toEqual(Array(7).fill(false));
    expect(button().disabled).toBeFalse();
    expect(element.querySelector('.goals, .suggested-values, .predictions, button.use, .failure')).toBeNull();
    backend.verify();
  });

  // ---- Requesting -----------------------------------------------------------------

  it('keeps nothing in its one request when nothing is ticked', () => {
    const { click, posted, backend } = panel();

    click('button.suggest');

    expect(posted().request.body).toEqual({ fixG: false, fixedMachines: [] });
    backend.verify();
  });

  it('sends what is ticked, the machines in process order', () => {
    const { click, tick, posted } = panel();
    tick('HighBay01', 'g', 'SortingLine01', 'ConveyorBelt01');
    tick('ConveyorBelt01');

    click('button.suggest');

    expect(posted().request.body).toEqual({ fixG: true, fixedMachines: ['SortingLine01', 'HighBay01'] });
  });

  it('shows progress and sends nothing more while a request is under way', () => {
    const { click, text, button, backend, posted, answer } = panel();
    expect(text('[role="status"]')).toBe('');

    click('button.suggest');

    expect(text('[role="status"]')).toBe('Computing suggestions…');
    expect(button().disabled).toBeTrue();
    click('button.suggest');
    const request = posted();
    backend.verify();
    answer(request);
    expect(text('[role="status"]')).toBe('');
    expect(button().disabled).toBeFalse();
  });

  it('sends one request also when asked twice before the view has caught up', () => {
    const { fixture, posted, backend } = panel();

    fixture.componentInstance.request();
    fixture.componentInstance.request();

    posted();
    backend.verify();
  });

  it('shows why a request failed, and can be asked again', () => {
    const { click, text, element, button, answer, posted } = panel();

    click('button.suggest');
    answer(posted(), { message: 'The suggestions could not be computed.' }, 500);

    expect(element.querySelector('.failure')!.getAttribute('role')).toBe('alert');
    expect(text('.failure')).toBe('The suggestions could not be computed.');
    expect(text('[role="status"]')).toBe('');
    expect(element.querySelector('.suggested-values')).toBeNull();
    expect(button().disabled).toBeFalse();

    click('button.suggest');
    expect(element.querySelector('.failure')).toBeNull();
    answer();
    expect(element.querySelector('.failure')).toBeNull();
    expect(element.querySelector('.suggested-values')).not.toBeNull();
  });

  it('says so when the backend cannot be reached', () => {
    const { click, text, posted, fixture } = panel();

    click('button.suggest');
    posted().error(new ProgressEvent('error'));
    fixture.detectChanges();

    expect(text('.failure')).toBe('The backend cannot be reached.');
  });

  it('takes away the old suggestions when a new request starts, so that no failure stands beside them', () => {
    const { suggest, click, element, answer, posted } = panel();
    suggest();

    click('button.suggest');
    expect(element.querySelector('.suggested-values, .goals, button.use')).toBeNull();
    answer(posted(), { message: 'No.' }, 500);

    expect(element.querySelector('.suggested-values, .goals, button.use')).toBeNull();
  });

  it('gives up a request under way when it is removed', () => {
    const { click, posted, fixture } = panel();
    click('button.suggest');
    const request = posted();

    fixture.destroy();

    expect(request.cancelled).toBeTrue();
  });

  // ---- Comparing a goal -----------------------------------------------------------

  it('offers the three goals, the first selected, and lists g and each m with the run\'s and the suggested value',
    () => {
      const { suggest, texts, rows, element } = panel();

      suggest();

      expect(texts('mat-radio-button')).toEqual(
        ['Most packages per hour', 'Least energy per hour', 'Least energy per package']);
      expect(element.querySelector<HTMLInputElement>('[data-goal="MAX_PACKAGES_PER_HOUR"] input')!.checked)
        .toBeTrue();
      expect(texts('.suggested-values thead th')).toEqual(['Parameter', 'This run', 'Suggested']);
      expect(rows()).toEqual([
        ['g (min)', '1.0', '1.1'], ['m of SortingLine01', '1.0', '1.2'], ['m of VacuumGripper02', '1.0', '1.3'],
        ['m of ConveyorBelt01', '1.0', '1.4'], ['m of VacuumGripper01', '1.0', '1.5'],
        ['m of MultiProcessing01', '1.0', '1.6'], ['m of HighBay01', '1.0', '1.7']
      ]);
    });

  it('switches between the goals without any request', () => {
    const { suggest, goal, rows, text, backend } = panel();
    suggest();
    const suggestedColumn = () => rows().map((row) => row[2]);
    const predictions = () => [text('.predicted-packages'), text('.predicted-energy'),
      text('.predicted-per-package')];

    goal('MIN_ENERGY_PER_HOUR');
    expect(suggestedColumn()).toEqual(['4.2', '0.5', '0.6', '0.7', '0.8', '0.9', '2.0']);
    expect(predictions()).toEqual(['12.40', '150.25 Wh', '12.12 Wh']);

    goal('MIN_ENERGY_PER_PACKAGE');
    expect(suggestedColumn()).toEqual(['2.3', '1.8', '1.9', '2.0', '0.5', '0.6', '0.7']);
    expect(predictions()).toEqual(['30.00', '190.00 Wh', '6.33 Wh']);

    goal('MAX_PACKAGES_PER_HOUR');
    expect(suggestedColumn()).toEqual(['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7']);
    expect(predictions()).toEqual(['41.26', '300.50 Wh', '7.28 Wh']);

    // Nothing was sent by any of it.
    backend.verify();
    backend.expectNone(() => true);
  });

  it('lists no value that was kept, for any goal, and says what was kept', () => {
    const { tick, suggest, goal, rows, text } = panel();
    tick('g', 'VacuumGripper01', 'HighBay01');

    suggest();

    for (const name of ['MIN_ENERGY_PER_HOUR', 'MIN_ENERGY_PER_PACKAGE', 'MAX_PACKAGES_PER_HOUR']) {
      goal(name);
      expect(rows().map((row) => row[0])).withContext(name).toEqual(
        ['m of SortingLine01', 'm of VacuumGripper02', 'm of ConveyorBelt01', 'm of MultiProcessing01']);
    }
    expect(text('.kept')).toBe('Kept at the run\'s values: g, m of VacuumGripper01, m of HighBay01.');
  });

  it('keeps the list of the request when the ticks are changed afterwards', () => {
    const { tick, suggest, goal, rows, text, backend } = panel();
    tick('g');
    suggest();
    const listed = rows();

    tick('g', 'SortingLine01');

    expect(rows()).toEqual(listed);
    expect(text('.kept')).toBe('Kept at the run\'s values: g.');
    goal('MIN_ENERGY_PER_HOUR');
    expect(rows().map((row) => row[0])).toEqual(listed.map((row) => row[0]));
    backend.expectNone(() => true);
  });

  it('keeps what was sent, not what is ticked when the answer arrives', () => {
    const { tick, click, posted, answer, text, rows } = panel();
    tick('g');
    click('button.suggest');
    const request = posted();

    tick('g', 'HighBay01');
    answer(request);

    expect(text('.kept')).toBe('Kept at the run\'s values: g.');
    expect(rows().length).toBe(6);
  });

  it('says that there is nothing to suggest when everything was kept', () => {
    const { tick, suggest, text, element } = panel();
    tick('g', ...MACHINES);

    suggest();

    expect(element.querySelector('.suggested-values')).toBeNull();
    expect(text('.nothing')).toBe('Every value was kept, so there is nothing to suggest.');
    expect(element.querySelector('button.use')).not.toBeNull();
  });

  it('says when nothing was kept, and keeps the selected goal for the next request', () => {
    const { suggest, goal, text, rows } = panel();
    suggest();
    expect(text('.kept')).toBe('Nothing was kept: every value could change.');
    goal('MIN_ENERGY_PER_PACKAGE');

    suggest();

    expect(rows()[0][2]).toBe('2.3');
  });

  // ---- Using a suggestion ---------------------------------------------------------

  it('fills the run form with the selected goal\'s parameters, opens it and starts nothing', () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    const form = TestBed.inject(RunFormService).form;
    const { suggest, goal, click, backend } = panel();
    suggest();
    goal('MIN_ENERGY_PER_HOUR');
    expect(runParameters(form).packageGenerationInterval).toBe(1);

    click('button.use');

    expect(runParameters(form)).toEqual(suggestions(5).suggestions.MIN_ENERGY_PER_HOUR.parameters);
    expect(form.valid).toBeTrue();
    expect(navigate).toHaveBeenCalledOnceWith(['/simulation']);
    // No start, and nothing else, was sent.
    backend.expectNone(() => true);
  });

  for (const [went, scrolls] of [[true, 1], [false, 0]] as const) {
    it('scrolls to the top ' + (went ? 'once the form is open' : 'only if the form opened'), async () => {
      spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(went);
      const scroll = spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition');
      const { suggest, click } = panel();
      suggest();

      click('button.use');
      await Promise.resolve();

      expect(scroll).toHaveBeenCalledTimes(scrolls);
      if (went) {
        expect(scroll).toHaveBeenCalledWith([0, 0]);
      }
    });
  }

  it('puts a duration given as minutes alone within the form\'s limits', () => {
    spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    const form = TestBed.inject(RunFormService).form;
    const { click, posted, answer } = panel();
    const given = suggestions(5);
    const best = given.suggestions.MAX_PACKAGES_PER_HOUR;
    const long = { ...best.parameters, simulationHours: 0, simulationMinutes: 600 };

    click('button.suggest');
    answer(posted(), { ...given, suggestions: { ...given.suggestions,
      MAX_PACKAGES_PER_HOUR: { ...best, parameters: long } } });
    click('button.use');

    expect(form.valid).toBeTrue();
    expect(runParameters(form)).toEqual({ ...long, simulationHours: 10, simulationMinutes: 0 });
  });
});
