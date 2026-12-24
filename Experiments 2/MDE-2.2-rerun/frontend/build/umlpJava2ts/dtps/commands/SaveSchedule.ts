/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { SaveScheduleTOP } from 'dtps/commands/SaveScheduleTOP';
import { StringHelper } from '@umlp/commonj2ts';

export class SaveSchedule extends SaveScheduleTOP {
    public constructor(scheduleId: number, description: string, machine: string, startDate: string, startTime: string, duration: number, durationUnit: string, repeatEvery: number, repeatUnit: string, applyToMonitoring: boolean, timeWasPicked: boolean) {
        super(scheduleId, description, machine, startDate, startTime, duration, durationUnit, repeatEvery, repeatUnit, applyToMonitoring, timeWasPicked);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
SaveSchedule["__class"] = "dtps.commands.SaveSchedule";



