import { Type } from '@angular/core';
import { Routes } from '@angular/router';

import { MonitoringComponent } from './monitoring/monitoring.component';
import { NAVIGATION } from './navigation';
import { NotFoundComponent } from './pages/not-found.component';
import { RunComparisonComponent } from './runs/run-comparison.component';
import { RunDetailComponent } from './runs/run-detail.component';
import { RunListComponent } from './runs/run-list.component';
import { SimulationComponent } from './simulation/simulation.component';
import { TrackingComponent } from './tracking/tracking.component';

/** The view of every entry of the navigation, by path. */
const VIEWS: Readonly<Record<string, Type<unknown>>> = {
  '': MonitoringComponent,
  simulation: SimulationComponent,
  tracking: TrackingComponent,
  runs: RunListComponent,
  'runs/compare': RunComparisonComponent
};

export const routes: Routes = [
  ...NAVIGATION.map((entry) => ({
    path: entry.path,
    pathMatch: 'full' as const,
    component: VIEWS[entry.path],
    title: `${entry.label} - FT-DT`
  })),
  // After 'runs/compare', which it would otherwise take for a run.
  { path: 'runs/:id', component: RunDetailComponent, title: 'Run - FT-DT' },
  { path: '**', component: NotFoundComponent, title: 'Page not found - FT-DT' }
];
