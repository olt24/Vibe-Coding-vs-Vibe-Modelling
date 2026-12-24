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

export class SimHighBay_setCurrentState extends Command<void> {
    gemId: number;

    currentState: SimMachineState;

    public constructor(gemId: number, currentState: SimMachineState) {
        super("dtps.commands.SimHighBay_setCurrentState");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.currentState === undefined) { this.currentState = null; }
        this.gemId = gemId;
        this.currentState = currentState;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_currentState to " + this.currentState + " on simHighBay " + this.gemId, LogUtil.getLoggerName());
        const simHighBayOpt: (SimHighBay | null) = await DtpsManager.simHighBayOpt(this.gemId);
        if ((simHighBayOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simHighBayOpt).setCurrentState$dtps_SimMachineState$umlp_backendrte_common_NotificationScope(this.currentState, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimHighBayAccessPolicy = new SimHighBayAccessPolicy();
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
SimHighBay_setCurrentState["__class"] = "dtps.commands.SimHighBay_setCurrentState";




import { SimMachineState } from 'dtps/SimMachineState';


import { SimHighBayAccessPolicy } from 'dtps/SimHighBayAccessPolicy';


import { SimHighBay } from 'dtps/SimHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

