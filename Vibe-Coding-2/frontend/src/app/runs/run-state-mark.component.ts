import { Component, Input } from '@angular/core';

import { RunState } from './run-history.model';

/** Marks a run that is active or was interrupted; an ended run needs no mark. */
@Component({
  selector: 'app-run-state-mark',
  standalone: true,
  template: `
    @if (state === 'ACTIVE') {
      <span class="mark active"><i class="fa fa-play-circle" aria-hidden="true"></i> active</span>
    } @else if (state === 'INTERRUPTED') {
      <span class="mark interrupted"><i class="fa fa-exclamation-circle" aria-hidden="true"></i> interrupted</span>
    }
  `,
  styles: `
    .mark {
      display: inline-block;
      padding: 0 8px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.6;
      white-space: nowrap;
    }

    .active {
      background: #e8f5e9;
      color: #1b5e20;
    }

    .interrupted {
      background: #fff3cd;
      color: #664d03;
    }
  `,
})
export class RunStateMarkComponent {
  @Input({ required: true }) state!: RunState;
}
