/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { CreateScheduleTOP } from 'dtps/commands/CreateScheduleTOP';
import { StringHelper } from '@umlp/commonj2ts';

export class CreateSchedule extends CreateScheduleTOP {
    public constructor(description: string, machine: string, startDate: string, duration: number, durationUnit: string, repeatEvery: number, repeatUnit: string) {
        super(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
CreateSchedule["__class"] = "dtps.commands.CreateSchedule";



