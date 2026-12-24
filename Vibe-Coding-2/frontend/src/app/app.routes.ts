import { Routes } from '@angular/router';

import { MonitoringComponent } from './monitoring/monitoring.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { RunComparisonComponent } from './runs/run-comparison.component';
import { RunDetailComponent } from './runs/run-detail.component';
import { RunListComponent } from './runs/run-list.component';
import { SimulationComponent } from './simulation/simulation.component';
import { TrackingComponent } from './tracking/tracking.component';

export const routes: Routes = [
  { path: '', component: MonitoringComponent, title: 'FT-DT – Monitoring' },
  { path: 'simulation', component: SimulationComponent, title: 'FT-DT – Simulation' },
  { path: 'tracking', component: TrackingComponent, title: 'FT-DT – Package tracking' },
  { path: 'runs', component: RunListComponent, title: 'FT-DT – Stored runs' },
  // Before the route of one run, which would take "compare" for an ID.
  { path: 'runs/compare', component: RunComparisonComponent, title: 'FT-DT – Compare runs' },
  { path: 'runs/:id', component: RunDetailComponent, title: 'FT-DT – Run' },
  // Must stay last: it matches every path.
  { path: '**', component: NotFoundComponent, title: 'FT-DT – Page not found' },
];
