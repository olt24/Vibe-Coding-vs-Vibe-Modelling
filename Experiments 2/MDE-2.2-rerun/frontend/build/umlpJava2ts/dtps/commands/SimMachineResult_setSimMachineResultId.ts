/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class SimMachineResult_setSimMachineResultId extends Command<void> {
    gemId: number;

    simMachineResultId: string;

    public constructor(gemId: number, simMachineResultId: string) {
        super("dtps.commands.SimMachineResult_setSimMachineResultId");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.simMachineResultId === undefined) { this.simMachineResultId = null; }
        this.gemId = gemId;
        this.simMachineResultId = simMachineResultId;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_simMachineResultId to " + this.simMachineResultId + " on simMachineResult " + this.gemId, LogUtil.getLoggerName());
        const simMachineResultOpt: (SimMachineResult | null) = await DtpsManager.simMachineResultOpt(this.gemId);
        if ((simMachineResultOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMachineResultOpt).setSimMachineResultId$java_lang_String$umlp_backendrte_common_NotificationScope(this.simMachineResultId, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMachineResultAccessPolicy = new SimMachineResultAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getSimMachineResultId(): string {
        return this.simMachineResultId;
    }
}
SimMachineResult_setSimMachineResultId["__class"] = "dtps.commands.SimMachineResult_setSimMachineResultId";




import { SimMachineResultAccessPolicy } from 'dtps/SimMachineResultAccessPolicy';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { DtpsManager } from 'dtps/DtpsManager';

