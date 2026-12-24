import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { distinctUntilChanged, map, Subject, switchMap } from 'rxjs';

import { LoadFailedComponent } from './load-failed.component';
import { RunChanges } from './run-changes.service';
import { durationText, TIME_FORMAT } from './run-format';
import { RunStateMarkComponent } from './run-state-mark.component';
import { RunsApiService } from './runs-api.service';

/** All stored runs, newest first, a page at a time (SRS ANA-1). */
@Component({
  selector: 'app-run-list',
  standalone: true,
  imports: [AsyncPipe, DatePipe, LoadFailedComponent, MatButtonModule, RouterLink, RunStateMarkComponent],
  templateUrl: './run-list.component.html',
  styleUrls: ['./runs.css', './run-list.component.css'],
})
export class RunListComponent {
  private readonly api = inject(RunsApiService);
  private readonly changes = inject(RunChanges);

  readonly timeFormat = TIME_FORMAT;
  readonly durationText = durationText;
  readonly again$ = new Subject<void>();

  /** The page is part of the address, counted from 1. */
  readonly view$ = inject(ActivatedRoute).queryParamMap.pipe(
    map((params) => pageOf(params.get('page'))),
    distinctUntilChanged(),
    switchMap((page) =>
      this.changes.load(() => this.api.list(page - 1), this.again$).pipe(
        map((loaded) => {
          const data = loaded.data;
          return { page, failed: loaded.failed, data, pages: data ? Math.max(1, Math.ceil(data.total / data.size)) : 1 };
        }),
      ),
    ),
  );
}

/** @return the page an address asks for; what is no page number means the first */
function pageOf(text: string | null): number {
  return text !== null && /^[1-9]\d{0,8}$/.test(text) ? Number(text) : 1;
}
