/** The seven views of the application (GEN-1). */
export interface ViewInfo {
  path: string;
  label: string;
  title: string;
}

export const VIEWS: readonly ViewInfo[] = [
  { path: '/dashboard', label: 'Dashboard', title: 'Dashboard' },
  { path: '/monitoring', label: 'Monitoring', title: 'Monitoring overview' },
  { path: '/monitoring/flow', label: 'Machine flow', title: 'Machine flow' },
  { path: '/simulation', label: 'Simulation', title: 'Simulation overview' },
  { path: '/simulation/comparison', label: 'Comparison', title: 'Simulation comparison' },
  { path: '/scheduling', label: 'Scheduling', title: 'Scheduling overview' },
  { path: '/scheduling/time-planning', label: 'Time planning', title: 'Time planning' },
];
