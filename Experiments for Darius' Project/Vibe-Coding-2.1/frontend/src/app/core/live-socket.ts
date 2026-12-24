import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { webSocket } from 'rxjs/webSocket';

/**
 * Opens the backend's WebSocket when subscribed. Calls `onOpen` once it is open; completes or fails when
 * the connection ends.
 */
export type LiveSocketFactory = (onOpen: () => void) => Observable<unknown>;

export const LIVE_SOCKET = new InjectionToken<LiveSocketFactory>('live socket', {
  providedIn: 'root',
  factory: () => (onOpen: () => void) => {
    const protocol = location.protocol === 'https:' ? 'wss' : 'ws';
    return webSocket<unknown>({ url: `${protocol}://${location.host}/ws`, openObserver: { next: onOpen } });
  }
});
