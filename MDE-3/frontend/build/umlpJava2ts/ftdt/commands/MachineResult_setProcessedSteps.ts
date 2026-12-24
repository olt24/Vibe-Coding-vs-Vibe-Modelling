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

export class MachineResult_setProcessedSteps extends Command<void> {
    gemId: number;

    processedSteps: number;

    public constructor(gemId: number, processedSteps: number) {
        super("ftdt.commands.MachineResult_setProcessedSteps");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.processedSteps === undefined) { this.processedSteps = null; }
        this.gemId = gemId;
        this.processedSteps = processedSteps;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_processedSteps to " + this.processedSteps + " on machineResult " + this.gemId, LogUtil.getLoggerName());
        const machineResultOpt: (MachineResult | null) = await FtdtManager.machineResultOpt(this.gemId);
        if ((machineResultOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(machineResultOpt).setProcessedSteps$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.processedSteps, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MachineResultAccessPolicy = new MachineResultAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getProcessedSteps(): number {
        return this.processedSteps;
    }
}
MachineResult_setProcessedSteps["__class"] = "ftdt.commands.MachineResult_setProcessedSteps";




import { MachineResultAccessPolicy } from 'ftdt/MachineResultAccessPolicy';


import { MachineResult } from 'ftdt/MachineResult';


import { FtdtManager } from 'ftdt/FtdtManager';

