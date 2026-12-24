export interface NavigationEntry {
  path: string;
  label: string;
}

export interface NavigationGroup {
  /** Area name; empty for entries that belong to no area. */
  area: string;
  /** Font Awesome icon class. */
  icon: string;
  entries: NavigationEntry[];
}

export const NAVIGATION: NavigationGroup[] = [
  { area: '', icon: 'fa-home', entries: [{ path: '/dashboard', label: 'Dashboard' }] },
  {
    area: 'Monitoring',
    icon: 'fa-heartbeat',
    entries: [
      { path: '/monitoring', label: 'Overview' },
      { path: '/monitoring/flow', label: 'Machine flow' }
    ]
  },
  {
    area: 'Simulation',
    icon: 'fa-play-circle',
    entries: [
      { path: '/simulation', label: 'Overview' },
      { path: '/simulation/comparison', label: 'Comparison' }
    ]
  },
  {
    area: 'Scheduling',
    icon: 'fa-calendar',
    entries: [
      { path: '/scheduling', label: 'Overview' },
      { path: '/scheduling/time-planning', label: 'Time planning' }
    ]
  }
];
