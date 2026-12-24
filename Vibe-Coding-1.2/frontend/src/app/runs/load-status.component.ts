import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

import { LoadFailure } from './runs-api.service';

/** Says that something is loading, or why it could not be loaded, with a way to try again. */
@Component({
  selector: 'app-load-status',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule],
  template: `
    @if (failure) {
      <p class="failure" role="alert">
        <i class="fa fa-exclamation-triangle" aria-hidden="true"></i>
        Loading failed. {{ failure.message }}
        <button mat-stroked-button type="button" class="retry" (click)="retry.emit()">Try again</button>
      </p>
    } @else if (loading) {
      <p class="loading" role="status">
        <i class="fa fa-spinner fa-spin" aria-hidden="true"></i> Loading…
      </p>
    }
  `,
  styles: `
    .failure {
      padding: 8px 12px;
      border-radius: 4px;
      background: #fff3cd;
      color: #6d4c00;
    }

    .retry {
      margin-left: 8px;
    }
  `
})
export class LoadStatusComponent {
  @Input() failure: LoadFailure | null = null;
  /** Whether nothing has been loaded yet. */
  @Input() loading = false;
  @Output() readonly retry = new EventEmitter<void>();
}
