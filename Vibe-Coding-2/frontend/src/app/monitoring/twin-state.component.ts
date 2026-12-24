import { Component, Input } from '@angular/core';

import { TwinState } from '../live/twin.model';

/** A twin's state as a coloured dot with the state written beside it. */
@Component({
  selector: 'app-twin-state',
  standalone: true,
  template: `
    <p class="state" [attr.data-state]="state">
      <span class="dot" aria-hidden="true"></span>
      <span class="state-text">{{ state }}</span>
    </p>
  `,
  styles: `
    .state {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 8px 0;
      font-weight: 600;
    }

    .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--state-idle);
    }

    [data-state='RUNNING'] .dot {
      background: var(--state-running);
    }

    [data-state='OVERHEATED'] .dot {
      background: var(--state-overheated);
    }
  `,
})
export class TwinStateComponent {
  @Input({ required: true }) state!: TwinState;
}
