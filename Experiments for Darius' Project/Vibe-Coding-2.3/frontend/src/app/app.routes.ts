import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MonitoringOverviewComponent } from './monitoring/monitoring-overview.component';
import { MachineFlowComponent } from './monitoring/machine-flow.component';
import { SimulationOverviewComponent } from './simulation/simulation-overview.component';
import { SimulationComparisonComponent } from './simulation/simulation-comparison.component';
import { SchedulingOverviewComponent } from './scheduling/scheduling-overview.component';
import { TimePlanningComponent } from './scheduling/time-planning.component';

export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'monitoring', component: MonitoringOverviewComponent },
  { path: 'monitoring/flow', component: MachineFlowComponent },
  { path: 'simulation', component: SimulationOverviewComponent },
  { path: 'simulation/comparison', component: SimulationComparisonComponent },
  { path: 'scheduling', component: SchedulingOverviewComponent },
  { path: 'scheduling/time-planning', component: TimePlanningComponent },
  { path: '', pathMatch: 'full', redirectTo: 'monitoring' },
  { path: '**', redirectTo: 'monitoring' },
];
