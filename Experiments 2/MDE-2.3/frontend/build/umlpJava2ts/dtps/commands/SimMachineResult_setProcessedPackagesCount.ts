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

export class SimMachineResult_setProcessedPackagesCount extends Command<void> {
    gemId: number;

    processedPackagesCount: number;

    public constructor(gemId: number, processedPackagesCount: number) {
        super("dtps.commands.SimMachineResult_setProcessedPackagesCount");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.processedPackagesCount === undefined) { this.processedPackagesCount = null; }
        this.gemId = gemId;
        this.processedPackagesCount = processedPackagesCount;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_processedPackagesCount to " + this.processedPackagesCount + " on simMachineResult " + this.gemId, LogUtil.getLoggerName());
        const simMachineResultOpt: (SimMachineResult | null) = await DtpsManager.simMachineResultOpt(this.gemId);
        if ((simMachineResultOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMachineResultOpt).setProcessedPackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.processedPackagesCount, NotificationScope.LOCAL);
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

    public getProcessedPackagesCount(): number {
        return this.processedPackagesCount;
    }
}
SimMachineResult_setProcessedPackagesCount["__class"] = "dtps.commands.SimMachineResult_setProcessedPackagesCount";




import { SimMachineResultAccessPolicy } from 'dtps/SimMachineResultAccessPolicy';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { DtpsManager } from 'dtps/DtpsManager';

