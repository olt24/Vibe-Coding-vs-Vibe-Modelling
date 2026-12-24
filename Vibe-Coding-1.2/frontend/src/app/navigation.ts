/** The views reachable from the navigation, with the route paths fixed in PLAN.md. */
export interface NavigationEntry {
  /** Route path without the leading slash. */
  path: string;
  label: string;
  /** Font Awesome 4.7 icon class. */
  icon: string;
}

export const NAVIGATION: readonly NavigationEntry[] = [
  { path: '', label: 'Monitoring', icon: 'fa-desktop' },
  { path: 'simulation', label: 'Simulation', icon: 'fa-play-circle' },
  { path: 'tracking', label: 'Package tracking', icon: 'fa-cube' },
  { path: 'runs', label: 'Stored runs', icon: 'fa-list' },
  { path: 'runs/compare', label: 'Run comparison', icon: 'fa-columns' }
];
