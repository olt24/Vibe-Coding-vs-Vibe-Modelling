import {
  ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import type { PlotlyConfig, PlotlyLayout, PlotlyTrace } from 'plotly.js-dist-min';

import { PlotlyChartComponent } from '../chart/plotly-chart.component';
import { MAX_ACTIVITY_SAMPLES, MachineName, TwinState } from '../live/live.model';
import { ShownTwin } from './shown-twin';
import { SummaryLine, summarize } from './twin-summary';

const STATE_ICONS: Record<TwinState, string> = {
  IDLE: 'fa-pause-circle',
  RUNNING: 'fa-play-circle',
  OVERHEATED: 'fa-exclamation-triangle'
};

/** One machine, as its live or its simulated twin: its state, a summary and its recent activity. */
@Component({
  selector: 'app-machine-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatCardModule, PlotlyChartComponent],
  templateUrl: './machine-card.component.html',
  styleUrl: './machine-card.component.css'
})
export class MachineCardComponent implements OnChanges {
  @Input({ required: true }) twin!: ShownTwin;
  /** Whether the machine was RUNNING, one sample per second, oldest first. */
  @Input() samples: readonly boolean[] = [];
  /** The user asked for this machine's details. */
  @Output() readonly details = new EventEmitter<MachineName>();

  summary: SummaryLine[] = [];
  trace: PlotlyTrace[] = [];
  runningSamples = 0;

  // Plotly writes into the layout it is given, so each card has its own.
  readonly layout: PlotlyLayout = {
    height: 56,
    margin: { l: 0, r: 0, t: 2, b: 2 },
    xaxis: { range: [0, MAX_ACTIVITY_SAMPLES - 1], visible: false, fixedrange: true },
    yaxis: { range: [-0.05, 1.05], visible: false, fixedrange: true },
    showlegend: false,
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0.04)'
  };
  // A static chart is cheaper to redraw every second.
  readonly config: PlotlyConfig = { staticPlot: true, responsive: true };

  get stateIcon(): string {
    return STATE_ICONS[this.twin.state];
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['twin']) {
      this.summary = summarize(this.twin);
    }
    // The chart gets new data only when the samples change, not with every twin change.
    if (changes['samples']) {
      this.runningSamples = this.samples.filter(Boolean).length;
      const offset = MAX_ACTIVITY_SAMPLES - this.samples.length;
      this.trace = [{
        type: 'scatter',
        mode: 'lines',
        // The newest sample is at the right edge, also while there are fewer than 60.
        x: this.samples.map((_, index) => offset + index),
        y: this.samples.map((running) => (running ? 1 : 0)),
        line: { shape: 'hv', color: '#2e7d32', width: 1.5 },
        fill: 'tozeroy',
        fillcolor: 'rgba(46,125,50,0.3)'
      }];
    }
  }
}
