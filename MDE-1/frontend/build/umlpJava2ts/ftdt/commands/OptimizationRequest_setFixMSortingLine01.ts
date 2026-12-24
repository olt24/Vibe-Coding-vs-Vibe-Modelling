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

export class OptimizationRequest_setFixMSortingLine01 extends Command<void> {
    gemId: number;

    fixMSortingLine01: boolean;

    public constructor(gemId: number, fixMSortingLine01: boolean) {
        super("ftdt.commands.OptimizationRequest_setFixMSortingLine01");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.fixMSortingLine01 === undefined) { this.fixMSortingLine01 = null; }
        this.gemId = gemId;
        this.fixMSortingLine01 = fixMSortingLine01;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_fixMSortingLine01 to " + this.fixMSortingLine01 + " on optimizationRequest " + this.gemId, LogUtil.getLoggerName());
        const optimizationRequestOpt: (OptimizationRequest | null) = await FtdtManager.optimizationRequestOpt(this.gemId);
        if ((optimizationRequestOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optimizationRequestOpt).setFixMSortingLine01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.fixMSortingLine01, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: OptimizationRequestAccessPolicy = new OptimizationRequestAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public isFixMSortingLine01(): boolean {
        return this.fixMSortingLine01;
    }
}
OptimizationRequest_setFixMSortingLine01["__class"] = "ftdt.commands.OptimizationRequest_setFixMSortingLine01";




import { OptimizationRequestAccessPolicy } from 'ftdt/OptimizationRequestAccessPolicy';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { FtdtManager } from 'ftdt/FtdtManager';

