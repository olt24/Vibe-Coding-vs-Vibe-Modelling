/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { CreateScheduleTOP } from 'dtps/commands/CreateScheduleTOP';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * Creates a maintenance schedule (SCH-1).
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
     * The browser only sends the command; schedules are created in the backend.
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
CreateSchedule["__class"] = "dtps.commands.CreateSchedule";




import { ScheduleActions } from 'dtps/ScheduleActions';

