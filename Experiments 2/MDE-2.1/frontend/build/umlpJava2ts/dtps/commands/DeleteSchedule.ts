/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { DeleteScheduleTOP } from 'dtps/commands/DeleteScheduleTOP';

/**
 * Deletes the schedule with the identifier; an identifier that no schedule has changes nothing.
 * @param {number} scheduleGemId
 * @class
 * @extends DeleteScheduleTOP
 */
export class DeleteSchedule extends DeleteScheduleTOP {
    public constructor(scheduleGemId: number) {
        super(scheduleGemId);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
        const handler: SchedulingCommands.Handler = SchedulingCommands.handler();
        return handler != null && await handler.deleteSchedule(this.getScheduleGemId()) ? this.replySuccess() : this.replyFail();
    }
}
DeleteSchedule["__class"] = "dtps.commands.DeleteSchedule";




import { SchedulingCommands } from 'dtps/SchedulingCommands';

