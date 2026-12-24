/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { DeleteScheduleTOP } from 'dtps/commands/DeleteScheduleTOP';

export class DeleteSchedule extends DeleteScheduleTOP {
    public constructor(scheduleId: number) {
        super(scheduleId);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
DeleteSchedule["__class"] = "dtps.commands.DeleteSchedule";



