import { AfterViewChecked, Component, ElementRef, Input, OnChanges, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

/** Most lines a view renders of one log (MAX_LOG_LINES). */
export const MAX_LOG_LINES = 400;

/**
 * The action log of one slot (SRS SIM-5, PER-5). While closed it renders no line. An open log keeps showing
 * the newest line, unless the user has scrolled away from the end.
 */
@Component({
  selector: 'app-slot-log',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <button mat-button type="button" [attr.aria-expanded]="open" (click)="toggle()">
      {{ open ? 'Hide log' : 'Show log' }} ({{ shown.length }} {{ shown.length === 1 ? 'line' : 'lines' }})
    </button>
    @if (open) {
      <div class="log" #box tabindex="0">
        <!-- Tracked by position: a new window then only changes texts. -->
        @for (line of shown; track $index) {
          <div class="line">{{ line }}</div>
        } @empty {
          <div class="none">Nothing logged yet.</div>
        }
      </div>
    }
  `,
  styles: [`
    .log { max-height: 220px; overflow: auto; margin-top: 4px; padding: 8px; background: #f5f5f5; border-radius: 4px;
      font-family: "Roboto Mono", Consolas, monospace; font-size: 12px; line-height: 1.5; }
    .line { white-space: pre-wrap; overflow-wrap: anywhere; }
    .none { opacity: 0.7; }
  `]
})
export class SlotLogComponent implements OnChanges, AfterViewChecked {
  @Input({ required: true }) lines: readonly string[] = [];

  @ViewChild('box') private box?: ElementRef<HTMLElement>;

  open = false;
  shown: readonly string[] = [];
  private follow = false;

  toggle(): void {
    this.open = !this.open;
    this.follow = this.open;
  }

  ngOnChanges(): void {
    // Measured before the new lines are rendered.
    const box = this.box?.nativeElement;
    this.follow = !!box && box.scrollHeight - box.scrollTop - box.clientHeight < 8;
    this.shown = this.lines.length > MAX_LOG_LINES ? this.lines.slice(-MAX_LOG_LINES) : this.lines;
  }

  ngAfterViewChecked(): void {
    if (this.follow && this.box) {
      this.box.nativeElement.scrollTop = this.box.nativeElement.scrollHeight;
      this.follow = false;
    }
  }
}
