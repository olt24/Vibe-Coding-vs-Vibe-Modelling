import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

import { LiveConnectionService } from '../live/live-connection.service';

/**
 * Offers the results of every run that ends while the application is open, wherever it was started or
 * stopped (SRS SIM-10). An offer stays until it is opened or dismissed. Nothing here changes the view or
 * moves the focus by itself.
 */
@Component({
  selector: 'app-run-end-notices',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule],
  templateUrl: './run-end-notices.component.html',
  styleUrl: './run-end-notices.component.css'
})
export class RunEndNoticesComponent {
  private readonly router = inject(Router);
  private readonly viewport = inject(ViewportScroller);

  /** The ended runs that are still offered, the latest first. */
  readonly runs = signal<readonly number[]>([]);

  constructor() {
    inject(LiveConnectionService).runEnded$.pipe(takeUntilDestroyed()).subscribe((runId) =>
      this.runs.update((runs) => runs.includes(runId) ? runs : [runId, ...runs]));
  }

  dismiss(runId: number): void {
    this.runs.update((runs) => runs.filter((other) => other !== runId));
  }

  /**
   * A plain click opens the results here. With a key held down the browser does what it does with any
   * link, such as opening a new tab; the offer has then been taken up too.
   */
  open(runId: number, event: MouseEvent): void {
    this.dismiss(runId);
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    // The results are to be seen from their top. On the page of the very run the router has nowhere to go and
    // leaves it scrolled as far down as it was.
    this.router.navigate(['/runs', runId]).then(() => this.viewport.scrollToPosition([0, 0]));
  }
}
