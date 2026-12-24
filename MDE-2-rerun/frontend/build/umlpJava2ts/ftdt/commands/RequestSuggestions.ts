/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimpleResult } from '@umlp/commonj2ts';
import { RequestSuggestionsTOP } from 'ftdt/commands/RequestSuggestionsTOP';

/**
 * {@code OptimizationService.requestSuggestions}: the ID of the new request, 0 for an unknown run (OPT-1).
 * @param {number} runId
 * @param {boolean} fixG
 * @param {boolean} fixMSortingLine01
 * @param {boolean} fixMVacuumGripper02
 * @param {boolean} fixMConveyorBelt01
 * @param {boolean} fixMVacuumGripper01
 * @param {boolean} fixMMultiProcessing01
 * @param {boolean} fixMHighBay01
 * @class
 * @extends RequestSuggestionsTOP
 */
export class RequestSuggestions extends RequestSuggestionsTOP {
    public constructor(runId: number, fixG: boolean, fixMSortingLine01: boolean, fixMVacuumGripper02: boolean, fixMConveyorBelt01: boolean, fixMVacuumGripper01: boolean, fixMMultiProcessing01: boolean, fixMHighBay01: boolean) {
        super(runId, fixG, fixMSortingLine01, fixMVacuumGripper02, fixMConveyorBelt01, fixMVacuumGripper01, fixMMultiProcessing01, fixMHighBay01);
    }

    /**
     * 
     * @return {SimpleResult}
     */
    public async doAction(): Promise<SimpleResult<number>> {
throw new Error('This method can only be called in the backend!');
    }
}
RequestSuggestions["__class"] = "ftdt.commands.RequestSuggestions";



