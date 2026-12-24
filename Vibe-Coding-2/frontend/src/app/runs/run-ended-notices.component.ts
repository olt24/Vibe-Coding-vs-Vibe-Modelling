import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

import { LiveConnectionService } from '../live/live-connection.service';

/**
 * Offers the results of every run whose end is announced, on whatever view the
 * user is (SRS SIM-10). A notice stays until the user uses one of its two
 * actions; the view never changes by itself. It belongs to the app shell, which
 * lives as long as the page.
 */
@Component({
  selector: 'app-run-ended-notices',
  standalone: true,
  imports: [MatButtonModule, RouterLink],
  template: `
    <!-- Always there, so that a notice added to it is read out. -->
    <div class="ended-runs" aria-live="polite">
      @if (runs.length) {
        <ul>
          @for (id of runs; track id) {
            <li [attr.data-run]="id">
              <span class="ended" id="ended-run-{{ id }}">
                <i class="fa fa-flag-checkered" aria-hidden="true"></i>
                Run {{ id }} has ended.
              </span>
              <span class="actions">
                <a mat-flat-button color="primary" [routerLink]="['/runs', id]" (click)="remove(id)"
                    [attr.aria-describedby]="'ended-run-' + id">Open results</a>
                <button mat-button type="button" (click)="remove(id)" [attr.aria-describedby]="'ended-run-' + id">
                  Dismiss
                </button>
              </span>
            </li>
          }
        </ul>
      }
    </div>
  `,
  styles: `
    /*
     * At the lower edge of the window as long as the page goes on below it, and after
     * the content at its end, so that nothing stays hidden behind the notices.
     */
    :host {
      display: block;
      position: sticky;
      bottom: 0;
      z-index: 10;
    }

    ul {
      max-height: 40vh;
      overflow-y: auto;
      margin: 0;
      padding: 4px 16px;
      list-style: none;
      border-top: 2px solid #3f51b5;
      background: #e8eaf6;
      box-shadow: 0 -2px 8px rgb(0 0 0 / 15%);
    }

    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 12px;
      padding: 4px 0;
    }

    li + li {
      border-top: 1px solid #c5cae9;
    }

    /* The two actions wrap together, so that neither seems to be of another notice. */
    .actions {
      display: flex;
      gap: 12px;
    }

    .ended {
      font-weight: 600;
    }
  `,
})
export class RunEndedNoticesComponent {
  /** The runs offered, the latest end first. */
  runs: readonly number[] = [];

  constructor() {
    inject(LiveConnectionService)
      .runEnded$.pipe(takeUntilDestroyed())
      .subscribe((id) => (this.runs = [id, ...this.runs.filter((each) => each !== id)]));
  }

  remove(id: number): void {
    this.runs = this.runs.filter((each) => each !== id);
  }
}
