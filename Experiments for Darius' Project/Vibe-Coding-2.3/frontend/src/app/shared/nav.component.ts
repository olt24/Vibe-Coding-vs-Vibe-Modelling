import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

export interface NavEntry {
  label: string;
  path: string;
  id: string;
}

export const NAV_ENTRIES: NavEntry[] = [
  { label: 'Dashboard', path: '/dashboard', id: 'dashboard' },
  { label: 'Monitoring', path: '/monitoring', id: 'monitoring' },
  { label: 'Machine Flow', path: '/monitoring/flow', id: 'monitoring-flow' },
  { label: 'Simulation', path: '/simulation', id: 'simulation' },
  { label: 'Comparison', path: '/simulation/comparison', id: 'simulation-comparison' },
  { label: 'Scheduling', path: '/scheduling', id: 'scheduling' },
  { label: 'Time Planning', path: '/scheduling/time-planning', id: 'scheduling-time-planning' },
];

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary">
      <span class="brand">DTPS</span>
      <nav>
        @for (e of entries; track e.id) {
          <a mat-button [routerLink]="e.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }"
             [attr.data-testid]="'nav-' + e.id">{{ e.label }}</a>
        }
      </nav>
    </mat-toolbar>
  `,
  styles: [`.brand { margin-right: 24px; font-weight: 500; } .active { background: rgba(255,255,255,0.2); }`],
})
export class NavComponent {
  readonly entries = NAV_ENTRIES;
}
