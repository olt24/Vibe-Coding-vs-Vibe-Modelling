import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

import { LiveConnection } from '../live/live-connection.service';

/**
 * For each run that ends, a notice that offers to open its results (SRS SIM-10). A notice goes only when
 * the user opens or dismisses it. Nothing here navigates by itself.
 *
 * It belongs to the application shell, so that it is there on every route and lives as long as the
 * application.
 */
@Component({
  selector: 'app-run-end-offers',
  standalone: true,
  imports: [MatButtonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- There before it has anything to say, so that screen readers announce what is added. -->
    <div role="status" aria-relevant="additions">
      @if (runs().length) {
        <ul>
          @for (runId of runs(); track runId) {
            <li [attr.data-run]="runId">
              <span><i class="fa fa-flag-checkered" aria-hidden="true"></i> Run {{ runId }} has ended.</span>
              <span class="actions">
                <a mat-flat-button color="primary" class="open" [routerLink]="['/runs', runId]" (click)="remove(runId)"
                   [attr.aria-label]="'Open results of run ' + runId">Open results</a>
                <button mat-button type="button" class="dismiss" (click)="remove(runId)"
                        [attr.aria-label]="'Dismiss the notice of run ' + runId">Dismiss</button>
              </span>
            </li>
          }
        </ul>
      }
    </div>
  `,
  styles: `
    /* After the view in the page and held at the bottom of the window: in sight wherever the user is,
       and at the end of a view below its content, so that nothing stays covered. */
    :host {
      position: sticky;
      bottom: 0;
      z-index: 5;
      display: block;
    }

    ul {
      max-height: 40vh;
      overflow-y: auto;
      margin: 0;
      padding: 8px 16px;
      list-style: none;
    }

    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 4px 16px;
      box-sizing: border-box;
      max-width: 560px;
      margin: 8px 0 0 auto;
      padding: 8px 12px;
      border-radius: 4px;
      background: #323232;
      color: #fff;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.35);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-left: auto;
    }

    .dismiss {
      --mdc-text-button-label-text-color: #fff;
    }
  `,
})
export class RunEndOffersComponent {
  /** The runs that have a notice, the one that ended last first. */
  readonly runs = signal<readonly number[]>([]);

  constructor() {
    inject(LiveConnection)
      .runEnded$.pipe(takeUntilDestroyed())
      .subscribe((runId) => this.runs.update((runs) => (runs.includes(runId) ? runs : [runId, ...runs])));
  }

  /** What the user's two actions do; nothing else removes a notice. */
  remove(runId: number): void {
    this.runs.update((runs) => runs.filter((one) => one !== runId));
  }
}
