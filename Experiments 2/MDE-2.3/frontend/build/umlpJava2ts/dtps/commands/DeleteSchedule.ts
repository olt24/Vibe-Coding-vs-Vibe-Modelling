/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { DeleteScheduleTOP } from 'dtps/commands/DeleteScheduleTOP';

/**
 * Deletes a schedule (SCH-4).
 * @param {number} scheduleGemId
 * @class
 * @extends DeleteScheduleTOP
 */
export class DeleteSchedule extends DeleteScheduleTOP {
    public constructor(scheduleGemId: number) {
        super(scheduleGemId);
    }

    /**
     * The browser only sends the command; schedules are deleted in the backend.
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
DeleteSchedule["__class"] = "dtps.commands.DeleteSchedule";




import { ScheduleActions } from 'dtps/ScheduleActions';

