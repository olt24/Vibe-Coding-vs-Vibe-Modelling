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

export class SimMachineResult_setDuration extends Command<void> {
    gemId: number;

    duration: number;

    public constructor(gemId: number, duration: number) {
        super("dtps.commands.SimMachineResult_setDuration");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.duration === undefined) { this.duration = null; }
        this.gemId = gemId;
        this.duration = duration;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_duration to " + this.duration + " on simMachineResult " + this.gemId, LogUtil.getLoggerName());
        const simMachineResultOpt: (SimMachineResult | null) = await DtpsManager.simMachineResultOpt(this.gemId);
        if ((simMachineResultOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMachineResultOpt).setDuration$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.duration, NotificationScope.LOCAL);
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

    public getDuration(): number {
        return this.duration;
    }
}
SimMachineResult_setDuration["__class"] = "dtps.commands.SimMachineResult_setDuration";




import { SimMachineResultAccessPolicy } from 'dtps/SimMachineResultAccessPolicy';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { DtpsManager } from 'dtps/DtpsManager';

