/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { DiscardRequestTOP } from 'ftdt/commands/DiscardRequestTOP';

/**
 * {@code OptimizationService.discardRequest}: removes a request with its suggestions.
 * @param {number} requestId
 * @class
 * @extends DiscardRequestTOP
 */
export class DiscardRequest extends DiscardRequestTOP {
    public constructor(requestId: number) {
        super(requestId);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
DiscardRequest["__class"] = "ftdt.commands.DiscardRequest";



