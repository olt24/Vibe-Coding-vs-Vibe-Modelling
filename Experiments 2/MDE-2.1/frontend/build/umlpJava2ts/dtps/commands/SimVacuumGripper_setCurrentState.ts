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

export class SimVacuumGripper_setCurrentState extends Command<void> {
    gemId: number;

    currentState: SimMachineState;

    public constructor(gemId: number, currentState: SimMachineState) {
        super("dtps.commands.SimVacuumGripper_setCurrentState");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.currentState === undefined) { this.currentState = null; }
        this.gemId = gemId;
        this.currentState = currentState;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_currentState to " + this.currentState + " on simVacuumGripper " + this.gemId, LogUtil.getLoggerName());
        const simVacuumGripperOpt: (SimVacuumGripper | null) = await DtpsManager.simVacuumGripperOpt(this.gemId);
        if ((simVacuumGripperOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simVacuumGripperOpt).setCurrentState$dtps_SimMachineState$umlp_backendrte_common_NotificationScope(this.currentState, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimVacuumGripperAccessPolicy = new SimVacuumGripperAccessPolicy();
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
SimVacuumGripper_setCurrentState["__class"] = "dtps.commands.SimVacuumGripper_setCurrentState";




import { SimVacuumGripperAccessPolicy } from 'dtps/SimVacuumGripperAccessPolicy';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimMachineState } from 'dtps/SimMachineState';


import { DtpsManager } from 'dtps/DtpsManager';

