import { AsyncPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { BehaviorSubject, Observable, Subject, map } from 'rxjs';

import { LiveConnectionService } from '../live/live-connection.service';
import { LoadStatusComponent } from './load-status.component';
import { Loaded, reloading, storedRunChanges } from './reloading';
import { STATE_MARKS, realDuration } from './run-text';
import { PAGE_SIZE, RunsApiService } from './runs-api.service';
import { RunPage, RunSummary } from './runs.model';

/** A page of the list with where it stands among all pages. */
interface ListData extends Loaded<RunPage> {
  /** The number of this page, from 1. */
  number: number;
  pages: number;
  /** The places of its first and last run among all runs, from 1. */
  first: number;
  last: number;
}

/** All stored runs, newest first, a page at a time (ANA-1). */
@Component({
  selector: 'app-run-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, DatePipe, MatButtonModule, RouterLink, LoadStatusComponent],
  templateUrl: './run-list.component.html',
  styleUrl: './runs.css'
})
export class RunListComponent {
  private readonly api = inject(RunsApiService);
  private readonly router = inject(Router);

  /** The page in the address, `?page=2`, counted from 1; anything else means the first. */
  @Input() set page(value: string | undefined) {
    this.number.next(/^[1-9]\d{0,8}$/.test(value ?? '') ? Number(value) : 1);
  }

  private readonly number = new BehaviorSubject(1);
  readonly retry = new Subject<void>();
  readonly marks = STATE_MARKS;
  readonly realDuration = realDuration;

  readonly data$: Observable<ListData> = reloading(
    this.number, storedRunChanges(inject(LiveConnectionService)), this.retry,
    (number) => this.api.page(number - 1)
  ).pipe(map((loaded) => this.placed(loaded)));

  private placed(loaded: Loaded<RunPage>): ListData {
    const page = loaded.data;
    const before = page ? page.page * PAGE_SIZE : 0;
    return {
      ...loaded,
      number: page ? page.page + 1 : this.number.value,
      pages: page ? Math.max(1, Math.ceil(page.total / PAGE_SIZE)) : 1,
      first: before + 1,
      last: before + (page?.runs.length ?? 0)
    };
  }

  /** The address of a page; the first has none of its own. */
  pageQuery(number: number): { page?: number } {
    return number === 1 ? {} : { page: number };
  }

  /** A click anywhere on a row opens its run. The link in it, for the keyboard, goes there by itself. */
  open(run: RunSummary, event: Event): void {
    if (!(event.target as Element).closest('a')) {
      void this.router.navigate(['/runs', run.id]);
    }
  }
}
