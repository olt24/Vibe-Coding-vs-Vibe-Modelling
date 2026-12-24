import { Component } from '@angular/core';

import { RunFormComponent } from './run-form.component';
import { RunImportComponent } from './run-import.component';
import { RunListComponent } from './run-list.component';

/** Simulation overview at /simulation: a new run and all runs. */
@Component({
  selector: 'app-simulation-overview',
  standalone: true,
  imports: [RunFormComponent, RunImportComponent, RunListComponent],
  template: `
    <h1>Simulation overview</h1>
    <h2>New run</h2>
    <app-run-form />
    <app-run-import />
    <h2>Runs</h2>
    <app-run-list />
  `,
  styles: ['h2 { margin-top: 28px; }']
})
export class SimulationOverviewComponent {}
