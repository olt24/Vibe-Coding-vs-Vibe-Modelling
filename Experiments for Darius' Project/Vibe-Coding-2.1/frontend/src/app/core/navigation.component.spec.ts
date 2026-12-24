import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { routes } from '../app.routes';
import { NavigationComponent } from './navigation.component';

describe('NavigationComponent', () => {
  it('links to all seven views', () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(NavigationComponent);
    fixture.detectChanges();

    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('a');

    expect(Array.from(links, link => link.getAttribute('href'))).toEqual([
      '/dashboard',
      '/monitoring',
      '/monitoring/flow',
      '/simulation',
      '/simulation/comparison',
      '/scheduling',
      '/scheduling/time-planning'
    ]);
  });
});
