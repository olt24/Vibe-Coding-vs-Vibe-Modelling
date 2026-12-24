import { Component, EventEmitter, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

/** Says that the runs could not be loaded, and offers to try again. */
@Component({
  selector: 'app-load-failed',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <p role="alert">
      <i class="fa fa-exclamation-triangle" aria-hidden="true"></i>
      The runs could not be loaded.
      <button mat-stroked-button type="button" (click)="again.emit()">Try again</button>
    </p>
  `,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 4px;
      background: #fdecea;
      color: var(--state-overheated);
      font-weight: 600;
    }
  `,
})
export class LoadFailedComponent {
  @Output() readonly again = new EventEmitter<void>();
}
