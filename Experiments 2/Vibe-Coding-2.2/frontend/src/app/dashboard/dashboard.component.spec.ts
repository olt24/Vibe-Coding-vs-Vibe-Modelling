import { TestBed } from '@angular/core/testing';
import { LINE_ORDER, machine } from '../testing/fixtures';
import { createLiveFixture, textOf } from '../testing/setup';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent (MON-1)', () => {
  const stats = (healthScore: number, co2 = 0, kwh = 0) => ({
    healthScore,
    totalCo2Emissions: co2,
    totalEnergyConsumption: kwh,
  });

  const q = (root: HTMLElement, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));

  it('has the title as its only h1', () => {
    const { root } = createLiveFixture(DashboardComponent);
    expect(q(root, 'h1').map(textOf)).toEqual(['Dashboard']);
  });

  it('shows N/A without a band while the health score is unknown', () => {
    const { root } = createLiveFixture(DashboardComponent, { stats: stats(-1) });
    expect(textOf(q(root, '[data-testid=health-score]')[0])).toBe('N/A');
    expect(q(root, '[data-testid=health-tile]')[0].dataset['band']).toBe('unknown');
    expect(q(root, '[data-testid=health-tile]')[0].classList).toContain('health-unknown');
  });

  it('shows the health score as a percentage in its band', () => {
    for (const [score, band] of [[85, 'good'], [80, 'good'], [79, 'warn'], [50, 'warn'], [49, 'bad'], [0, 'bad']] as const) {
      const { root, fixture } = createLiveFixture(DashboardComponent, { stats: stats(score) });
      const tile = q(root, '[data-testid=health-tile]')[0];
      expect(textOf(q(root, '[data-testid=health-score]')[0])).toBe(`${score}%`);
      expect(tile.dataset['band']).toBe(band);
      expect(tile.classList).toContain(`health-${band}`);
      fixture.destroy();
      TestBed.resetTestingModule();
    }
  });

  it('shows the totals with two decimals', () => {
    const { root } = createLiveFixture(DashboardComponent, { stats: stats(-1, 41000, 109.21) });
    expect(textOf(q(root, '[data-testid=co2-total]')[0])).toBe('41000.00 g');
    expect(textOf(q(root, '[data-testid=energy-total]')[0])).toBe('109.21 kWh');
  });

  it('shows 0.00 for zero totals and rounds to two decimals', () => {
    const zero = createLiveFixture(DashboardComponent, { stats: stats(-1, 0, 0) });
    expect(textOf(q(zero.root, '[data-testid=co2-total]')[0])).toBe('0.00 g');
    expect(textOf(q(zero.root, '[data-testid=energy-total]')[0])).toBe('0.00 kWh');
    zero.fixture.destroy();
    TestBed.resetTestingModule();
    const odd = createLiveFixture(DashboardComponent, { stats: stats(-1, 12.3456, 0.005) });
    expect(textOf(q(odd.root, '[data-testid=co2-total]')[0])).toBe('12.35 g');
  });

  it('follows pushed statistics', () => {
    const { root, fixture, socket } = createLiveFixture(DashboardComponent, { stats: stats(-1) });
    socket.send({ type: 'stats', data: stats(49, 120, 0.12) });
    fixture.detectChanges();
    expect(textOf(q(root, '[data-testid=health-score]')[0])).toBe('49%');
    expect(q(root, '[data-testid=health-tile]')[0].dataset['band']).toBe('bad');
    expect(textOf(q(root, '[data-testid=co2-total]')[0])).toBe('120.00 g');
    socket.send({ type: 'stats', data: stats(90, 120, 0.12) });
    fixture.detectChanges();
    expect(q(root, '[data-testid=health-tile]')[0].dataset['band']).toBe('good');
  });

  it('shows the six machines in line order in the strip', () => {
    const { root } = createLiveFixture(DashboardComponent);
    const entries = q(root, '[data-testid=strip-entry]');
    expect(entries.map((e) => e.dataset['machine'])).toEqual(LINE_ORDER);
    expect(entries.map((e) => textOf(e.querySelector('.name')))).toEqual([
      'SortingLine #1', 'VacuumGripper #1', 'ConveyorBelt #1', 'VacuumGripper #2', 'MultiProcessingwithOven #1', 'HighBay #1',
    ]);
    expect(entries.every((e) => textOf(e.querySelector('[data-testid=strip-state]')) === 'STOPPED')).toBeTrue();
  });

  it('marks only RUNNING machines as active and follows pushed state changes', () => {
    const { root, fixture, socket } = createLiveFixture(DashboardComponent);
    const active = () => q(root, '[data-testid=strip-entry]').filter((e) => e.dataset['active'] === 'true').map((e) => e.dataset['machine']);
    expect(active()).toEqual([]);
    socket.send({ type: 'machine', data: machine('ConveyorBelt01', { state: 'RUNNING' }) });
    socket.send({ type: 'machine', data: machine('HighBay01', { state: 'ERROR' }) });
    fixture.detectChanges();
    expect(active()).toEqual(['ConveyorBelt01']);
    expect(q(root, '[data-testid=strip-entry].active').length).toBe(1);
    expect(textOf(q(root, '[data-testid=strip-state]')[5])).toBe('ERROR');
    socket.send({ type: 'machine', data: machine('ConveyorBelt01', { state: 'STOPPED' }) });
    fixture.detectChanges();
    expect(active()).toEqual([]);
  });

  it('previews the first three machines in registration order, not line order', () => {
    const { root } = createLiveFixture(DashboardComponent);
    const entries = q(root, '[data-testid=preview-entry]');
    expect(entries.map((e) => textOf(e.querySelector('.name')))).toEqual(['ConveyorBelt #1', 'HighBay #1', 'MultiProcessingwithOven #1']);
    expect(entries.map((e) => textOf(e.querySelector('[data-testid=preview-state]')))).toEqual(['STOPPED', 'STOPPED', 'STOPPED']);
  });

  it('updates the preview state live and links to the monitoring overview', () => {
    const { root, fixture, socket } = createLiveFixture(DashboardComponent);
    socket.send({ type: 'machine', data: machine('HighBay01', { state: 'RUNNING' }) });
    fixture.detectChanges();
    expect(textOf(q(root, '[data-testid=preview-state]')[1])).toBe('RUNNING');
    const link = q(root, '[data-testid=preview-link]')[0];
    expect(textOf(link)).toBe('Open monitoring overview');
    expect(link.getAttribute('href')).toBe('/monitoring');
  });

  it('opens the machine details when a strip entry is selected, but not from the preview', () => {
    const { root, dialog } = createLiveFixture(DashboardComponent);
    q(root, '[data-testid=preview-entry]')[0].click();
    expect(dialog.openDialogs.length).toBe(0);
    q(root, '[data-testid=strip-entry]')[3].click();
    expect(dialog.openDialogs.length).toBe(1);
    dialog.closeAll();
  });
});
