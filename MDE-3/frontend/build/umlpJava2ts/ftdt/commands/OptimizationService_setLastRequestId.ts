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

export class OptimizationService_setLastRequestId extends Command<void> {
    gemId: number;

    lastRequestId: number;

    public constructor(gemId: number, lastRequestId: number) {
        super("ftdt.commands.OptimizationService_setLastRequestId");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.lastRequestId === undefined) { this.lastRequestId = null; }
        this.gemId = gemId;
        this.lastRequestId = lastRequestId;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_lastRequestId to " + this.lastRequestId + " on optimizationService " + this.gemId, LogUtil.getLoggerName());
        const optimizationServiceOpt: (OptimizationService | null) = await FtdtManager.optimizationServiceOpt(this.gemId);
        if ((optimizationServiceOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optimizationServiceOpt).setLastRequestId$java_lang_Long$umlp_backendrte_common_NotificationScope(this.lastRequestId, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: OptimizationServiceAccessPolicy = new OptimizationServiceAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getLastRequestId(): number {
        return this.lastRequestId;
    }
}
OptimizationService_setLastRequestId["__class"] = "ftdt.commands.OptimizationService_setLastRequestId";




import { OptimizationServiceAccessPolicy } from 'ftdt/OptimizationServiceAccessPolicy';


import { OptimizationService } from 'ftdt/OptimizationService';


import { FtdtManager } from 'ftdt/FtdtManager';

