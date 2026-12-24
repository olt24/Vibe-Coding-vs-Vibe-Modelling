import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LiveDataService } from './core/live-data.service';
import { NavComponent } from './shared/nav.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavComponent],
  template: `<app-nav /><main style="padding: 16px"><router-outlet /></main>`,
})
export class AppComponent {
  constructor() {
    inject(LiveDataService).start();
  }
}
