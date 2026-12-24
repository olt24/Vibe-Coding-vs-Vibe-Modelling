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

export class SimConveyorBelt_setCurrentState extends Command<void> {
    gemId: number;

    currentState: SimMachineState;

    public constructor(gemId: number, currentState: SimMachineState) {
        super("dtps.commands.SimConveyorBelt_setCurrentState");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.currentState === undefined) { this.currentState = null; }
        this.gemId = gemId;
        this.currentState = currentState;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_currentState to " + this.currentState + " on simConveyorBelt " + this.gemId, LogUtil.getLoggerName());
        const simConveyorBeltOpt: (SimConveyorBelt | null) = await DtpsManager.simConveyorBeltOpt(this.gemId);
        if ((simConveyorBeltOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simConveyorBeltOpt).setCurrentState$dtps_SimMachineState$umlp_backendrte_common_NotificationScope(this.currentState, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimConveyorBeltAccessPolicy = new SimConveyorBeltAccessPolicy();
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
SimConveyorBelt_setCurrentState["__class"] = "dtps.commands.SimConveyorBelt_setCurrentState";




import { SimMachineState } from 'dtps/SimMachineState';


import { SimConveyorBeltAccessPolicy } from 'dtps/SimConveyorBeltAccessPolicy';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { DtpsManager } from 'dtps/DtpsManager';

