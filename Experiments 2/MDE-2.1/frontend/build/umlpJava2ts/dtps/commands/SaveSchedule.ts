/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { SaveScheduleTOP } from 'dtps/commands/SaveScheduleTOP';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * Saves all fields of the schedule with the identifier; what fails the checks changes nothing.
 * @param {number} scheduleGemId
 * @param {string} description
 * @param {string} machine
 * @param {string} startDate
 * @param {string} startTimeOfDay
 * @param {number} duration
 * @param {string} durationUnit
 * @param {number} repeatEvery
 * @param {string} repeatUnit
 * @param {boolean} applyToMonitoring
 * @param {boolean} timePicked
 * @class
 * @extends SaveScheduleTOP
 */
export class SaveSchedule extends SaveScheduleTOP {
    public constructor(scheduleGemId: number, description: string, machine: string, startDate: string, startTimeOfDay: string, duration: number, durationUnit: string, repeatEvery: number, repeatUnit: string, applyToMonitoring: boolean, timePicked: boolean) {
        super(scheduleGemId, description, machine, startDate, startTimeOfDay, duration, durationUnit, repeatEvery, repeatUnit, applyToMonitoring, timePicked);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
        const handler: SchedulingCommands.Handler = SchedulingCommands.handler();
        const done: boolean = handler != null && await handler.saveSchedule(this.getScheduleGemId(), this.getDescription(), this.getMachine(), this.getStartDate(), this.getStartTimeOfDay(), this.getDuration(), this.getDurationUnit(), this.getRepeatEvery(), this.getRepeatUnit(), this.isApplyToMonitoring(), this.isTimePicked());
        return done ? this.replySuccess() : this.replyFail();
    }
}
SaveSchedule["__class"] = "dtps.commands.SaveSchedule";




import { SchedulingCommands } from 'dtps/SchedulingCommands';

