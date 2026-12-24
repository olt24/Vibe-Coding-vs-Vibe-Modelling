/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class SimMultiProcessing_setCurrentState extends Command<void> {
    gemId: number;

    currentState: SimMachineState;

    public constructor(gemId: number, currentState: SimMachineState) {
        super("dtps.commands.SimMultiProcessing_setCurrentState");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.currentState === undefined) { this.currentState = null; }
        this.gemId = gemId;
        this.currentState = currentState;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_currentState to " + this.currentState + " on simMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const simMultiProcessingOpt: (SimMultiProcessing | null) = await DtpsManager.simMultiProcessingOpt(this.gemId);
        if ((simMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMultiProcessingOpt).setCurrentState$dtps_SimMachineState$umlp_backendrte_common_NotificationScope(this.currentState, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMultiProcessingAccessPolicy = new SimMultiProcessingAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getCurrentState(): SimMachineState {
        return this.currentState;
    }
}
SimMultiProcessing_setCurrentState["__class"] = "dtps.commands.SimMultiProcessing_setCurrentState";




import { SimMultiProcessingAccessPolicy } from 'dtps/SimMultiProcessingAccessPolicy';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimMachineState } from 'dtps/SimMachineState';


import { DtpsManager } from 'dtps/DtpsManager';

