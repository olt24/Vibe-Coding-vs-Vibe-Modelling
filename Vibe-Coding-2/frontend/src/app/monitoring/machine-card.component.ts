import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { PlotData } from 'plotly.js-dist-min';

import { PlotlyChartComponent } from '../chart/plotly-chart.component';
import { ACTIVITY_CONFIG, ACTIVITY_LAYOUT, activityData } from './activity-chart';
import { ShownMachine } from './shown-machine';
import { TwinStateComponent } from './twin-state.component';

/** The card of one machine, live or simulated: state, summary and recent activity. */
@Component({
  selector: 'app-machine-card',
  standalone: true,
  imports: [MatCardModule, PlotlyChartComponent, TwinStateComponent],
  templateUrl: './machine-card.component.html',
  styleUrl: './machine-card.component.css',
})
export class MachineCardComponent implements OnChanges {
  @Input({ required: true }) machine!: ShownMachine;
  @Input() samples: readonly boolean[] = [];
  /** The user asks for the details of this machine. */
  @Output() readonly details = new EventEmitter<void>();

  chart: PlotData[] = activityData([]);
  activityDescription = '';
  readonly chartLayout = ACTIVITY_LAYOUT;
  readonly chartConfig = ACTIVITY_CONFIG;

  private drawn = '';

  ngOnChanges(changes: SimpleChanges): void {
    // Machines change far more often than samples; the chart is rebuilt only for the latter.
    const key = this.samples.map(Number).join('');
    if (changes['samples'] && key !== this.drawn) {
      this.drawn = key;
      this.chart = activityData(this.samples);
    }
    if (changes['samples']) {
      const running = this.samples.filter(Boolean).length;
      this.activityDescription = `Running in ${running} of the last ${this.samples.length} samples`;
    }
  }
}
