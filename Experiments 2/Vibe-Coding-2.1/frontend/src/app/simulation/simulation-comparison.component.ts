import { Component } from '@angular/core';

import { ComparisonSideComponent } from './comparison-side.component';

/** Comparison of two runs at /simulation/comparison (SRS SIM-10). */
@Component({
  selector: 'app-simulation-comparison',
  standalone: true,
  imports: [ComparisonSideComponent],
  template: `
    <h1>Simulation comparison</h1>
    <div class="sides">
      <app-comparison-side side="first" heading="First run" />
      <app-comparison-side side="second" heading="Second run" />
    </div>
  `,
  styles: [`
    .sides { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; align-items: start; }
    @media (max-width: 700px) { .sides { grid-template-columns: minmax(0, 1fr); } }
  `]
})
export class SimulationComparisonComponent {}
