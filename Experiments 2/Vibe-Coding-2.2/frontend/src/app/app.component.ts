import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { VIEWS } from './core/views';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary">
      <nav>
        @for (view of views; track view.path) {
          <a mat-button [routerLink]="view.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">{{ view.label }}</a>
        }
      </nav>
    </mat-toolbar>
    <main><router-outlet /></main>
  `,
  styles: [`
    nav { display: flex; gap: 4px; flex-wrap: wrap; }
    a.active { background: rgba(255, 255, 255, 0.2); }
    main { padding: 16px; }
  `],
})
export class AppComponent {
  readonly views = VIEWS;
}
