import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

/** Says that loading failed and offers to try again. */
@Component({
  selector: 'app-load-failure',
  standalone: true,
  imports: [MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="failure" role="alert">
      <p><i class="fa fa-exclamation-triangle" aria-hidden="true"></i> {{ message }}</p>
      <button mat-stroked-button type="button" (click)="retry.emit()">Try again</button>
    </div>
  `,
  styles: `
    .failure { display: flex; flex-wrap: wrap; align-items: center; gap: 0 16px; padding: 0 12px;
      margin-bottom: 12px; border-radius: 4px; background: #fff3e0; color: #8d3c00; border: 1px solid #ef6c00; }
  `,
})
export class LoadFailureComponent {
  @Input({ required: true }) message!: string;
  @Output() readonly retry = new EventEmitter<void>();
}
