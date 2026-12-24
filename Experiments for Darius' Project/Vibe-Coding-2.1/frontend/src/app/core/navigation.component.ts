import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { NAVIGATION } from './navigation-entries';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [MatButtonModule, MatToolbarModule, RouterLink, RouterLinkActive],
  template: `
    <mat-toolbar color="primary">
      <nav aria-label="Main navigation">
        @for (group of groups; track group.icon) {
          <div class="group" role="group" [attr.aria-label]="group.area || null">
            <span class="area">
              <i class="fa {{ group.icon }}" aria-hidden="true"></i>
              {{ group.area }}
            </span>
            @for (entry of group.entries; track entry.path) {
              <a mat-button
                 [routerLink]="entry.path"
                 routerLinkActive="active"
                 [routerLinkActiveOptions]="{ exact: true }"
                 ariaCurrentWhenActive="page"
                 [attr.data-path]="entry.path">{{ entry.label }}</a>
            }
          </div>
        }
      </nav>
    </mat-toolbar>
  `,
  styles: [`
    mat-toolbar { height: auto; padding-top: 8px; padding-bottom: 8px; }
    nav { display: flex; flex-wrap: wrap; gap: 8px 24px; }
    .group { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
    .area { font-size: 14px; opacity: 0.8; }
    a.mat-mdc-button { color: inherit; }
    a.active { background: rgba(255, 255, 255, 0.2); }
  `]
})
export class NavigationComponent {
  readonly groups = NAVIGATION;
}
