/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The log of one slot (SIM-7). It holds at most {@link DtpsConstants#MAX_LOG_LINES} lines; once older
 * lines have to go, its first line tells how many were skipped (PER-5). Safe to read from another thread.
 * @class
 */
export class ActionLog {
    static TIME: DateTimeFormatter; public static TIME_$LI$(): DateTimeFormatter { if (ActionLog.TIME == null) { ActionLog.TIME = DateTimeFormatter.ofPattern("HH:mm:ss.SSS"); }  return ActionLog.TIME; }

    /*private*/ clock: Clock;

    /*private*/ lines: Array<string>;

    /*private*/ skipped: number;

    constructor(clock: Clock) {
        if (this.clock === undefined) { this.clock = null; }
        this.lines = <any>(<Array>new Array<any>());
        if (this.skipped === undefined) { this.skipped = 0; }
        this.clock = clock;
    }

    add(message: string): string {
        const line: string = LocalTime.now(this.clock).format(ActionLog.TIME_$LI$()) + " " + message;
        /* addLast */(this.lines.push(line)>0);
        while((/* size */(<number>this.lines.length) + (this.skipped > 0 ? 1 : 0) > DtpsConstants.MAX_LOG_LINES)) {{
            /* removeFirst */this.lines.splice(0, 1)[0];
            this.skipped++;
        }};
        return line;
    }

    /**
     * All lines, joined by line feeds.
     * @return {string}
     */
    public text(): string {
        const kept: string = StringHelper.join("\n", this.lines);
        return this.skipped > 0 ? this.skipped + " lines skipped\n" + kept : kept;
    }
}
ActionLog["__class"] = "dtps.simulation.ActionLog";




import { DtpsConstants } from 'dtps/DtpsConstants';

