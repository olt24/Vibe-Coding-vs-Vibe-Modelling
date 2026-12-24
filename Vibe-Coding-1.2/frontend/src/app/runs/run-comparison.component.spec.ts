import { FakeSockets } from '../live/fake-socket.testing';
import { idleRun } from '../simulation/run.testing';
import { signedPercent } from './run-text';
import { configureRunViews, openView } from './run-views.testing';
import { recentRun, recentWithoutResults } from './runs.testing';

describe('RunComparisonComponent', () => {
  let sockets: FakeSockets;

  beforeEach(() => {
    sockets = configureRunViews();
  });

  const RECENT = '/api/runs/recent';

  /** What a row says, one entry for each run. */
  const row = (element: Element, key: string) => Array.from(element.querySelectorAll(`tr.${key} td`))
    .map((cell) => cell.textContent!.replace(/\s+/g, ' ').trim());

  it('shows the recent runs side by side, newest first, each linked, with every figure', async () => {
    const { element, answer, texts } = await openView('/runs/compare');

    answer(RECENT, [
      recentRun(3, { expectedPackages: 2, generatedPackages: 3, differencePercent: 50, packagesPerHour: 1.2,
        totalEnergy: 20.256, durationMillis: 15_000 }),
      recentRun(2),
      recentRun(1, { expectedPackages: 40, generatedPackages: 40, differencePercent: 0, packagesPerHour: 16 })
    ]);

    expect(texts('thead th')).toEqual(['Run', 'Run 3', 'Run 2', 'Run 1']);
    expect(Array.from(element().querySelectorAll('thead a')).map((link) => link.getAttribute('href')))
      .toEqual(['/runs/3', '/runs/2', '/runs/1']);
    expect(texts('tbody th')).toEqual(['Started', 'Real duration', 'Packages per hour', 'Total energy (Wh)',
      'Expected packages', 'Generated packages', 'Generated against expected']);
    expect(row(element(), 'started').length).toBe(3);
    expect(row(element(), 'started')[0]).toContain(`${new Date('2026-11-27T10:00:00Z').getDate()}, 2026`);
    expect(row(element(), 'duration')).toEqual(['0:00:15', '1:15:00', '1:15:00']);
    expect(row(element(), 'per-hour')).toEqual(['1.20', '58.80', '16.00']);
    expect(row(element(), 'energy')).toEqual(['20.26', '812.46', '812.46']);
    expect(row(element(), 'expected')).toEqual(['2', '150', '40']);
    expect(row(element(), 'generated')).toEqual(['3', '147', '40']);
    expect(row(element(), 'difference')).toEqual(['+50.00 %', '-2.00 %', '0.00 %']);
    expect(element().querySelector('.few')).toBeNull();
  });

  it('writes a difference with two decimals and its sign, and none for what rounds to zero', () => {
    expect([50, -2, 0, 0.004, -0.004, 0.006, -0.006, 1234.5, null].map(signedPercent))
      .toEqual(['+50.00 %', '-2.00 %', '0.00 %', '0.00 %', '0.00 %', '+0.01 %', '-0.01 %', '+1234.50 %', '—']);
  });

  it('marks active and interrupted runs and shows a dash for every figure they lack', async () => {
    const { element, answer, texts } = await openView('/runs/compare');

    answer(RECENT, [recentWithoutResults(3, 'ACTIVE'), recentWithoutResults(2, 'INTERRUPTED'), recentRun(1)]);

    expect(texts('thead th')).toEqual(['Run', 'Run 3 Active', 'Run 2 Interrupted', 'Run 1']);
    for (const key of ['duration', 'per-hour', 'energy', 'expected', 'generated', 'difference']) {
      expect(row(element(), key).slice(0, 2)).withContext(key).toEqual(['—', '—']);
    }
    expect(row(element(), 'started').every((started) => started.includes('2026'))).toBeTrue();
  });

  for (const [count, sentence] of [[1, 'Only 1 run is stored'], [2, 'Only 2 runs are stored']] as const) {
    it(`shows ${count} of 3 and says so`, async () => {
      const { element, answer, text } = await openView('/runs/compare');

      answer(RECENT, Array.from({ length: count }, (_, index) => recentRun(count - index)));

      expect(row(element(), 'generated').length).toBe(count);
      expect(text('.few')).toBe(`${sentence}; the comparison takes up to 3.`);
    });
  }

  it('says without any run that there is nothing to compare', async () => {
    const { element, answer, text } = await openView('/runs/compare');

    answer(RECENT, []);

    expect(text('.empty')).toBe(
      'No runs are stored yet, so there is nothing to compare. Start one in the simulation view.');
    expect(element().querySelector('table, .few')).toBeNull();
  });

  it('reloads when a run ends, and says why loading failed', async () => {
    const { element, answer, text, render } = await openView('/runs/compare');
    answer(RECENT, [recentRun(1)]);

    sockets.latest.send('run', idleRun());
    render();
    answer(RECENT, { message: 'The runs could not be read.' }, 500);

    expect(text('.failure')).toContain('The runs could not be read.');
    expect(row(element(), 'generated')).toEqual(['147']);
  });
});
