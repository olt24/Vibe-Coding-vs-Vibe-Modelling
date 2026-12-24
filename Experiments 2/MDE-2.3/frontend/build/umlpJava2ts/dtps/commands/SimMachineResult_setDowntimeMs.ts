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

export class SimMachineResult_setDowntimeMs extends Command<void> {
    gemId: number;

    downtimeMs: number;

    public constructor(gemId: number, downtimeMs: number) {
        super("dtps.commands.SimMachineResult_setDowntimeMs");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.downtimeMs === undefined) { this.downtimeMs = null; }
        this.gemId = gemId;
        this.downtimeMs = downtimeMs;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_downtimeMs to " + this.downtimeMs + " on simMachineResult " + this.gemId, LogUtil.getLoggerName());
        const simMachineResultOpt: (SimMachineResult | null) = await DtpsManager.simMachineResultOpt(this.gemId);
        if ((simMachineResultOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMachineResultOpt).setDowntimeMs$java_lang_Long$umlp_backendrte_common_NotificationScope(this.downtimeMs, NotificationScope.LOCAL);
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

    public getDowntimeMs(): number {
        return this.downtimeMs;
    }
}
SimMachineResult_setDowntimeMs["__class"] = "dtps.commands.SimMachineResult_setDowntimeMs";




import { SimMachineResultAccessPolicy } from 'dtps/SimMachineResultAccessPolicy';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { DtpsManager } from 'dtps/DtpsManager';

