import { FakeSockets } from '../live/fake-socket.testing';
import { activeRun, idleRun } from '../simulation/run.testing';
import { configureRunViews, openView } from './run-views.testing';
import { runPage, runSummary } from './runs.testing';

describe('RunListComponent', () => {
  let sockets: FakeSockets;

  beforeEach(() => {
    sockets = configureRunViews();
  });

  const FIRST = '/api/runs?page=0&size=50';

  const cells = (element: Element) => Array.from(element.querySelectorAll('tbody tr')).map((row) =>
    Array.from(row.querySelectorAll('td')).map((cell) => cell.textContent!.replace(/\s+/g, ' ').trim()));

  it('says that it is loading until the runs are there', async () => {
    const { text, element, answer } = await openView('/runs');
    expect(text('.loading')).toBe('Loading…');

    answer(FIRST, runPage([runSummary(1)]));

    expect(element().querySelector('.loading')).toBeNull();
  });

  it('lists the runs as the backend gives them, newest first, with every column', async () => {
    const { element, answer, texts } = await openView('/runs');

    answer(FIRST, runPage([
      runSummary(9, { speedMultiplier: 500, packageGenerationInterval: 3.5, adjustedMachines: 2,
        durationMillis: 3_661_400, timeCreated: '2026-11-27T10:05:09Z' }),
      runSummary(8, { state: 'ACTIVE', durationMillis: null }),
      runSummary(7, { state: 'INTERRUPTED', durationMillis: null })
    ]));

    expect(texts('thead th'))
      .toEqual(['Name', 'Started', 'Real duration', 's', 'g (min)', 'Machines with m ≠ 1.0']);
    const rows = cells(element());
    expect(rows.map((row) => row[0])).toEqual(['Run 9', 'Run 8 Active', 'Run 7 Interrupted']);
    expect(rows[0].slice(2)).toEqual(['1:01:01', '500', '3.5', '2']);
    expect(rows[1].slice(2)).toEqual(['—', '2', '1.0', '0']);
    expect(rows[2][2]).toBe('—');
    // The start in the browser's own time zone.
    const local = new Date('2026-11-27T10:05:09Z');
    expect(rows[0][1]).toContain(`:05:09`);
    expect(rows[0][1]).toContain(`${local.getDate()}, ${local.getFullYear()}`);
    expect(Array.from(element().querySelectorAll('.run-state')).map((mark) => mark.getAttribute('data-run-state')))
      .toEqual(['ACTIVE', 'INTERRUPTED']);
    expect(texts('caption')).toEqual(['Runs 1–3 of 3, newest first']);
    expect(element().querySelector('.pages')).toBeNull();
  });

  for (const [how, selector] of [['its name', 'a.name'], ['a click anywhere on its row', 'td.speed']]) {
    it(`opens a run through ${how}`, async () => {
      const { element, answer, router, harness } = await openView('/runs');
      answer(FIRST, runPage([runSummary(12), runSummary(11)]));
      expect(element().querySelector('a.name')!.getAttribute('href')).toBe('/runs/12');

      element().querySelector<HTMLElement>(`tr[data-run="11"] ${selector}`)!.click();
      await harness.fixture.whenStable();

      expect(router.url).toBe('/runs/11');
    });
  }

  it('offers the other pages, each with an address of its own', async () => {
    const { element, answer, texts, router, harness, render } = await openView('/runs');
    answer(FIRST, runPage([runSummary(120)], 120));
    expect(texts('.position')).toEqual(['Page 1 of 3']);
    expect(element().querySelector('.newer')).toBeNull();
    expect(element().querySelector('.older')!.getAttribute('href')).toBe('/runs?page=2');

    element().querySelector<HTMLElement>('.older')!.click();
    await harness.fixture.whenStable();
    render();

    expect(router.url).toBe('/runs?page=2');
    // Nothing of the first page is shown as the second.
    expect(element().querySelector('tbody')).toBeNull();
    const second = Array.from({ length: 50 }, (_, index) => runSummary(70 - index));
    answer('/api/runs?page=1&size=50', runPage(second, 120, 1));
    expect(texts('caption')).toEqual(['Runs 51–100 of 120, newest first']);
    expect(texts('.position')).toEqual(['Page 2 of 3']);
    expect(element().querySelector('.newer')!.getAttribute('href')).toBe('/runs');
    expect(element().querySelector('.older')!.getAttribute('href')).toBe('/runs?page=3');
  });

  it('opens the page of its address, and the first for an address that names none', async () => {
    const { answer, texts, harness, render } = await openView('/runs?page=3');
    answer('/api/runs?page=2&size=50', runPage([runSummary(1)], 101, 2));
    expect(texts('caption')).toEqual(['Runs 101–101 of 101, newest first']);
    expect(texts('.position')).toEqual(['Page 3 of 3']);

    for (const address of ['/runs?page=0', '/runs?page=-2', '/runs?page=x', '/runs?page=1.5']) {
      await harness.navigateByUrl('/runs?page=3');
      render();
      await harness.navigateByUrl(address);
      render();
      answer(FIRST, runPage([runSummary(101)], 101));
      expect(texts('.position')).withContext(address).toEqual(['Page 1 of 3']);
    }
  });

  it('says that no runs are stored, with a link to start one', async () => {
    const { element, answer, text } = await openView('/runs');

    answer(FIRST, runPage([]));

    expect(text('.empty')).toBe('No runs are stored yet. Start one in the simulation view.');
    expect(element().querySelector('.empty a')!.getAttribute('href')).toBe('/simulation');
    expect(element().querySelector('table, .pages')).toBeNull();
  });

  it('says that a page after the last has no runs, with a link to the first', async () => {
    const { element, answer, text } = await openView('/runs?page=9');

    answer('/api/runs?page=8&size=50', runPage([], 60, 8));

    expect(text('.empty')).toBe('This page has no runs. Go to the first page.');
    expect(element().querySelector('.empty a')!.getAttribute('href')).toBe('/runs');
    expect(element().querySelector('table, .pages')).toBeNull();
  });

  it('says why loading failed and loads again on request', async () => {
    const { element, answer, text, render } = await openView('/runs');
    answer(FIRST, { message: 'The runs could not be read.' }, 500);
    expect(text('.failure')).toBe('Loading failed. The runs could not be read. Try again');

    element().querySelector<HTMLButtonElement>('.retry')!.click();
    render();
    answer(FIRST, runPage([runSummary(1)]));

    expect(element().querySelector('.failure')).toBeNull();
    expect(cells(element()).length).toBe(1);
  });

  // The backend names the same run again after reconnecting, so the run messages alone say nothing new.
  it('loads again when the connection returns, also while the same run is going on', async () => {
    const { element, answer, render, text, backend } = await openView('/runs');
    sockets.latest.open();
    sockets.latest.send('run', activeRun({ runId: 2 }));
    render();
    answer(FIRST, { message: 'The runs could not be read.' }, 500);

    sockets.latest.drop();
    render();
    backend.expectNone(FIRST);
    sockets.latest.open();
    sockets.latest.send('run', activeRun({ runId: 2, elapsedSimulatedSeconds: 900 }));
    render();
    answer(FIRST, runPage([runSummary(2, { state: 'ACTIVE', durationMillis: null })]));

    expect(text('.failure')).toBeUndefined();
    expect(cells(element()).length).toBe(1);
  });

  it('reloads when a run starts or ends anywhere, keeping the list meanwhile', async () => {
    const { element, answer, render, backend } = await openView('/runs');
    answer(FIRST, runPage([runSummary(1)]));

    sockets.latest.send('run', activeRun({ runId: 2 }));
    render();
    expect(cells(element()).length).toBe(1);
    answer(FIRST, runPage([runSummary(2, { state: 'ACTIVE', durationMillis: null }), runSummary(1)]));
    expect(cells(element())[0][0]).toBe('Run 2 Active');

    sockets.latest.send('run', activeRun({ runId: 2, elapsedSimulatedSeconds: 900 }));
    render();
    backend.expectNone(FIRST);

    sockets.latest.send('run', idleRun());
    render();
    answer(FIRST, runPage([runSummary(2), runSummary(1)]));
    expect(cells(element())[0][0]).toBe('Run 2');
  });
});
