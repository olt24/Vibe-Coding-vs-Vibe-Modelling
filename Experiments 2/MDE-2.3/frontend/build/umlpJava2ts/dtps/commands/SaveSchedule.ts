/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { SaveScheduleTOP } from 'dtps/commands/SaveScheduleTOP';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * Saves the changed fields of a schedule (SCH-5).
 * @param {number} scheduleGemId
 * @param {string} description
 * @param {string} machine
 * @param {string} startDate
 * @param {string} startTime
 * @param {number} duration
 * @param {string} durationUnit
 * @param {number} repeatEvery
 * @param {string} repeatUnit
 * @param {boolean} applyToMonitoring
 * @param {boolean} timeWasPicked
 * @class
 * @extends SaveScheduleTOP
 */
export class SaveSchedule extends SaveScheduleTOP {
    public constructor(scheduleGemId: number, description: string, machine: string, startDate: string, startTime: string, duration: number, durationUnit: string, repeatEvery: number, repeatUnit: string, applyToMonitoring: boolean, timeWasPicked: boolean) {
        super(scheduleGemId, description, machine, startDate, startTime, duration, durationUnit, repeatEvery, repeatUnit, applyToMonitoring, timeWasPicked);
    }

    /**
     * The browser only sends the command; schedules are changed in the backend.
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
SaveSchedule["__class"] = "dtps.commands.SaveSchedule";




import { ScheduleActions } from 'dtps/ScheduleActions';

