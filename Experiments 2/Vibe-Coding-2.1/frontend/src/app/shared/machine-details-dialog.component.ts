import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { map } from 'rxjs';

import { LiveDataService } from '../core/live-data.service';
import { machineAttributes } from './machine-format';
import { machineIcon } from './machine-icon';

export interface MachineDetailsData {
  machineId: string;
}

/** The details of one machine (SRS MON-3). It follows the live data while it is open. */
@Component({
  selector: 'app-machine-details-dialog',
  standalone: true,
  imports: [AsyncPipe, MatButtonModule, MatDialogModule],
  template: `
    @if (view$ | async; as view) {
      <h2 mat-dialog-title>
        <i class="fa {{ view.icon }}" aria-hidden="true"></i>
        {{ view.displayName }}
      </h2>
      <mat-dialog-content>
        <dl>
          @for (attribute of view.attributes; track attribute.label) {
            <dt>{{ attribute.label }}</dt>
            <dd [attr.data-attribute]="attribute.label">{{ attribute.value }}</dd>
          }
        </dl>
      </mat-dialog-content>
    }
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Close</button>
    </mat-dialog-actions>
  `,
  styles: [`
    dl { display: grid; grid-template-columns: auto auto; gap: 6px 24px; margin: 0; }
    dt { opacity: 0.7; }
    dd { margin: 0; text-align: right; }
  `]
})
export class MachineDetailsDialogComponent {
  private readonly data = inject<MachineDetailsData>(MAT_DIALOG_DATA);

  readonly view$ = inject(LiveDataService)
    .machine$(this.data.machineId)
    .pipe(
      map(machine => ({
        displayName: machine.displayName,
        icon: machineIcon(machine.name),
        attributes: machineAttributes(machine)
      }))
    );
}
