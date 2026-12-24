import { Routes } from '@angular/router';

import { MonitoringComponent } from './monitoring/monitoring.component';

export const routes: Routes = [
  { path: '', component: MonitoringComponent, title: 'FT-DT' },
  {
    path: 'simulation',
    // Loaded when it is first opened, so that the monitoring view stays as quick to load.
    loadComponent: () => import('./simulation/simulation.component').then((module) => module.SimulationComponent),
    title: 'FT-DT',
  },
  {
    path: 'runs',
    loadComponent: () => import('./runs/run-list.component').then((module) => module.RunListComponent),
    title: 'FT-DT',
  },
  {
    // Before runs/:id, which would take "compare" for a run.
    path: 'runs/compare',
    loadComponent: () => import('./runs/run-comparison.component').then((module) => module.RunComparisonComponent),
    title: 'FT-DT',
  },
  {
    path: 'runs/:id',
    loadComponent: () => import('./runs/run-view.component').then((module) => module.RunViewComponent),
    title: 'FT-DT',
  },
  // An address of no view shows the monitoring view; the address is kept.
  {
    path: 'tracking',
    loadComponent: () => import('./tracking/tracking.component').then((module) => module.TrackingComponent),
    title: 'FT-DT',
  },
  { path: '**', component: MonitoringComponent, title: 'FT-DT' },
];
