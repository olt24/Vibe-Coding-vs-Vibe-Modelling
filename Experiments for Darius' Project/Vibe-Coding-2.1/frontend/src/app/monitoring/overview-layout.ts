import { Injectable } from '@angular/core';

export type Layout = 'grid' | 'list';

/** The chosen layout of the monitoring overview; kept while the user visits other views. */
@Injectable({ providedIn: 'root' })
export class OverviewLayout {
  layout: Layout = 'grid';
}
