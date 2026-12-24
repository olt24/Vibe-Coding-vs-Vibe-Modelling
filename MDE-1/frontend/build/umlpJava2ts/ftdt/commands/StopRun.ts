/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { StopRunTOP } from 'ftdt/commands/StopRunTOP';

/**
 * Stops the active simulation run. The behaviour lives in {@link RunController}.
 * @class
 * @extends StopRunTOP
 */
export class StopRun extends StopRunTOP {
    public constructor() {
        super();
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
StopRun["__class"] = "ftdt.commands.StopRun";




import { FtdtManager } from 'ftdt/FtdtManager';

