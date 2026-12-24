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

export class SimConfig_setErrorRecoveryTimeMs extends Command<void> {
    gemId: number;

    errorRecoveryTimeMs: number;

    public constructor(gemId: number, errorRecoveryTimeMs: number) {
        super("dtps.commands.SimConfig_setErrorRecoveryTimeMs");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.errorRecoveryTimeMs === undefined) { this.errorRecoveryTimeMs = null; }
        this.gemId = gemId;
        this.errorRecoveryTimeMs = errorRecoveryTimeMs;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_errorRecoveryTimeMs to " + this.errorRecoveryTimeMs + " on simConfig " + this.gemId, LogUtil.getLoggerName());
        const simConfigOpt: (SimConfig | null) = await DtpsManager.simConfigOpt(this.gemId);
        if ((simConfigOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simConfigOpt).setErrorRecoveryTimeMs$java_lang_Long$umlp_backendrte_common_NotificationScope(this.errorRecoveryTimeMs, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimConfigAccessPolicy = new SimConfigAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getErrorRecoveryTimeMs(): number {
        return this.errorRecoveryTimeMs;
    }
}
SimConfig_setErrorRecoveryTimeMs["__class"] = "dtps.commands.SimConfig_setErrorRecoveryTimeMs";




import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';


import { SimConfig } from 'dtps/SimConfig';


import { DtpsManager } from 'dtps/DtpsManager';

