/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { CreateScheduleTOP } from 'dtps/commands/CreateScheduleTOP';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * Creates a schedule that starts at 00:00 of its date; what no schedule can be creates nothing.
 * @param {string} description
 * @param {string} machine
 * @param {string} startDate
 * @param {number} duration
 * @param {string} durationUnit
 * @param {number} repeatEvery
 * @param {string} repeatUnit
 * @class
 * @extends CreateScheduleTOP
 */
export class CreateSchedule extends CreateScheduleTOP {
    public constructor(description: string, machine: string, startDate: string, duration: number, durationUnit: string, repeatEvery: number, repeatUnit: string) {
        super(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
        const handler: SchedulingCommands.Handler = SchedulingCommands.handler();
        const done: boolean = handler != null && await handler.createSchedule(this.getDescription(), this.getMachine(), this.getStartDate(), this.getDuration(), this.getDurationUnit(), this.getRepeatEvery(), this.getRepeatUnit());
        return done ? this.replySuccess() : this.replyFail();
    }
}
CreateSchedule["__class"] = "dtps.commands.CreateSchedule";




import { SchedulingCommands } from 'dtps/SchedulingCommands';

