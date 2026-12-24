import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { Schedule } from '../core/models';
import { ScheduleFieldsComponent } from './schedule-fields.component';
import { ScheduleForm, emptyForm, problemOf, requestOf } from './schedule-form';

/** The form for a new schedule (SRS SCH-1). It offers no way to apply it to monitoring (I-18). */
@Component({
  selector: 'app-schedule-form',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatCardModule, ScheduleFieldsComponent],
  template: `
    <mat-card>
      <form novalidate (ngSubmit)="create()" aria-label="New schedule">
        <app-schedule-fields [form]="form" />
        @if (problem) {
          <p class="problem" role="alert">{{ problem }}</p>
        }
        <button mat-flat-button color="primary" type="submit" [disabled]="creating">Create schedule</button>
      </form>
    </mat-card>
  `,
  styles: [`
    mat-card { padding: 16px; }
    .problem { color: #c62828; margin: 0 0 12px; }
  `]
})
export class ScheduleFormComponent {
  private readonly http = inject(HttpClient);

  form: ScheduleForm = emptyForm();
  problem: string | null = null;
  creating = false;

  create(): void {
    this.problem = problemOf(this.form);
    if (this.problem || this.creating) {
      return;
    }
    this.creating = true;
    this.http.post<Schedule>('/api/schedules', requestOf(this.form)).subscribe({
      next: () => {
        this.creating = false;
        this.form = emptyForm();
      },
      error: (error: HttpErrorResponse) => {
        this.creating = false;
        this.problem = error.error?.message ?? 'The schedule could not be created: the backend did not answer.';
      }
    });
  }
}
