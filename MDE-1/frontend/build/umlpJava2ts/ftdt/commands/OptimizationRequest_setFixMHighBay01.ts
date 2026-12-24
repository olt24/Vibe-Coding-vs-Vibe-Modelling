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

export class OptimizationRequest_setFixMHighBay01 extends Command<void> {
    gemId: number;

    fixMHighBay01: boolean;

    public constructor(gemId: number, fixMHighBay01: boolean) {
        super("ftdt.commands.OptimizationRequest_setFixMHighBay01");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.fixMHighBay01 === undefined) { this.fixMHighBay01 = null; }
        this.gemId = gemId;
        this.fixMHighBay01 = fixMHighBay01;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_fixMHighBay01 to " + this.fixMHighBay01 + " on optimizationRequest " + this.gemId, LogUtil.getLoggerName());
        const optimizationRequestOpt: (OptimizationRequest | null) = await FtdtManager.optimizationRequestOpt(this.gemId);
        if ((optimizationRequestOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optimizationRequestOpt).setFixMHighBay01$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.fixMHighBay01, NotificationScope.LOCAL);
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

    public isFixMHighBay01(): boolean {
        return this.fixMHighBay01;
    }
}
OptimizationRequest_setFixMHighBay01["__class"] = "ftdt.commands.OptimizationRequest_setFixMHighBay01";




import { OptimizationRequestAccessPolicy } from 'ftdt/OptimizationRequestAccessPolicy';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { FtdtManager } from 'ftdt/FtdtManager';

