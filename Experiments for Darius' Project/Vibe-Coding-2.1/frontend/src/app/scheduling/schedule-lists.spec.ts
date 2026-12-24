import { amountText, timeText, unconfirmed, upcoming } from './schedule-lists';
import { listed } from './testing';

describe('schedule lists', () => {
  const confirmed = (id: number, next: string | null) => listed({ id, exactTimeSpecified: true, nextOccurrence: next });

  it('gives the three confirmed schedules due soonest, soonest first', () => {
    const schedules = [
      confirmed(1, '2026-05-01T00:00'),
      confirmed(2, '2026-03-01T09:00'),
      listed({ id: 3, nextOccurrence: '2026-01-01T00:00' }),
      confirmed(4, '2026-04-01T00:00'),
      confirmed(5, '2026-03-01T08:00'),
      confirmed(6, null)
    ];

    expect(upcoming(schedules).map(each => each.id)).toEqual([5, 2, 4]);
  });

  it('keeps the creation order among equal times', () => {
    const same = '2026-03-01T08:00';

    expect(upcoming([confirmed(1, same), confirmed(2, same)]).map(each => each.id)).toEqual([1, 2]);
  });

  it('gives the first three unconfirmed schedules in creation order', () => {
    const schedules = [listed({ id: 1 }), confirmed(2, null), listed({ id: 3 }), listed({ id: 4 }), listed({ id: 5 })];

    expect(unconfirmed(schedules).map(each => each.id)).toEqual([1, 3, 4]);
  });

  it('writes amounts and times', () => {
    expect(amountText(1, 'hours')).toBe('1 hour');
    expect(amountText(30, 'minutes')).toBe('30 minutes');
    expect(timeText('2026-03-04T23:30')).toBe('2026-03-04 23:30');
  });
});
