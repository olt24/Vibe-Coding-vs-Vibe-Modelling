import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { PlotlyChartComponent } from '../charts/plotly-chart.component';
import { ActivityChart, activityChart, describeActivity } from './activity-chart';
import { ShownMachine } from './shown-twins';

/** One machine, live or simulated: name, state, a short summary and its recent activity. */
@Component({
  selector: 'app-machine-card',
  standalone: true,
  imports: [MatButtonModule, MatCardModule, PlotlyChartComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- A click anywhere on the card opens the details; the button is the way in from the keyboard. -->
    <mat-card (click)="details.emit()">
      <mat-card-content>
        <header>
          <h2>{{ machine.machineName }}</h2>
          <span class="state state-badge" [attr.data-state]="machine.state">{{ machine.state }}</span>
        </header>
        <dl>
          @for (line of machine.summary; track line.label) {
            <div>
              <dt>{{ line.label }}</dt>
              <dd>{{ line.value }}</dd>
            </div>
          }
        </dl>
        <figure role="img" [attr.aria-label]="'Recent activity: ' + activityText">
          <app-plotly-chart [data]="chart.data" [layout]="chart.layout" [config]="chart.config" />
          <figcaption>{{ activityText }}</figcaption>
        </figure>
      </mat-card-content>
      <mat-card-actions align="end">
        <!-- Its click reaches the card. -->
        <button mat-button type="button" class="details" aria-haspopup="dialog"
                [attr.aria-label]="'Details of ' + machine.machineName">Details</button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: `
    :host { display: block; height: 100%; }
    mat-card { height: 100%; cursor: pointer; }
    mat-card-content { flex: 1; }
    header { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    h2 { margin: 0; font-size: 18px; }
    dl { margin: 12px 0; }
    dl div { display: flex; justify-content: space-between; gap: 8px; line-height: 1.6; }
    dt { color: rgba(0, 0, 0, 0.6); }
    dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }
    figure { margin: 0; }
    app-plotly-chart { min-height: 72px; }
    figcaption { font-size: 12px; color: rgba(0, 0, 0, 0.6); }
  `,
})
export class MachineCardComponent implements OnChanges {
  @Input({ required: true }) machine!: Omit<ShownMachine, 'samples'>;
  @Input() samples: readonly boolean[] = [];
  /** The user asks for this machine's details. */
  @Output() readonly details = new EventEmitter<void>();

  chart: ActivityChart = activityChart([]);
  activityText = describeActivity([]);

  ngOnChanges(changes: SimpleChanges): void {
    // Only new samples redraw the chart; the machine's other values change far more often.
    if (changes['samples']) {
      this.chart = activityChart(this.samples);
      this.activityText = describeActivity(this.samples);
    }
  }
}
