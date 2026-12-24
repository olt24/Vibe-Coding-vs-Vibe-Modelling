/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ListResult } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { NewestRunIdsTOP } from 'ftdt/commands/NewestRunIdsTOP';

/**
 * {@code SimulationService.newestRunIds}: the IDs of the newest runs, the highest first.
 * @param {number} count
 * @class
 * @extends NewestRunIdsTOP
 */
export class NewestRunIds extends NewestRunIdsTOP {
    public constructor(count: number) {
        super(count);
    }

    /**
     * 
     * @return {ListResult}
     */
    public async doAction(): Promise<ListResult<number, IUMLPList<number>>> {
throw new Error('This method can only be called in the backend!');
    }
}
NewestRunIds["__class"] = "ftdt.commands.NewestRunIds";



