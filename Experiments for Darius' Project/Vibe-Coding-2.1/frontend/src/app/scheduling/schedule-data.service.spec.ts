import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed, discardPeriodicTasks, fakeAsync, tick } from '@angular/core/testing';

import { FakeSocket } from '../core/testing';
import { ScheduleData } from './schedule-data.service';
import { listed } from './testing';

describe('ScheduleData', () => {
  let socket: FakeSocket;
  let http: HttpTestingController;

  beforeEach(() => {
    socket = new FakeSocket();
    TestBed.configureTestingModule({ providers: socket.providers() });
    http = TestBed.inject(HttpTestingController);
  });

  const answer = (...ids: number[]) => http.expectOne('/api/schedules').flush(ids.map(id => listed({ id })));

  it('loads at once, every minute, on announced changes and after a reconnect', fakeAsync(() => {
    let ids: number[] = [];
    const subscription = TestBed.inject(ScheduleData).schedules$.subscribe(all => (ids = all.map(each => each.id)));
    tick(0);
    answer(1);
    socket.openAndLoad([]);
    answer(1);

    tick(59_999);
    http.expectNone('/api/schedules');
    tick(1);
    answer(1, 2);
    expect(ids).toEqual([1, 2]);

    socket.push({ type: 'schedules', data: null });
    answer(3);
    expect(ids).toEqual([3]);

    subscription.unsubscribe();
    tick(60_000);
    http.expectNone('/api/schedules');
    discardPeriodicTasks();
  }));

  it('keeps going after a failed load', fakeAsync(() => {
    let ids: number[] = [];
    const subscription = TestBed.inject(ScheduleData).schedules$.subscribe(all => (ids = all.map(each => each.id)));
    tick(0);

    http.expectOne('/api/schedules').flush('down', { status: 502, statusText: 'Bad Gateway' });
    tick(60_000);
    answer(4);

    expect(ids).toEqual([4]);
    subscription.unsubscribe();
    discardPeriodicTasks();
  }));
});
