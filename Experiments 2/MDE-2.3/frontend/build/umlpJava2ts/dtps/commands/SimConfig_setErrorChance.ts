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

export class SimConfig_setErrorChance extends Command<void> {
    gemId: number;

    errorChance: number;

    public constructor(gemId: number, errorChance: number) {
        super("dtps.commands.SimConfig_setErrorChance");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.errorChance === undefined) { this.errorChance = null; }
        this.gemId = gemId;
        this.errorChance = errorChance;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_errorChance to " + this.errorChance + " on simConfig " + this.gemId, LogUtil.getLoggerName());
        const simConfigOpt: (SimConfig | null) = await DtpsManager.simConfigOpt(this.gemId);
        if ((simConfigOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simConfigOpt).setErrorChance$java_lang_Double$umlp_backendrte_common_NotificationScope(this.errorChance, NotificationScope.LOCAL);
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

    public getErrorChance(): number {
        return this.errorChance;
    }
}
SimConfig_setErrorChance["__class"] = "dtps.commands.SimConfig_setErrorChance";




import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';


import { SimConfig } from 'dtps/SimConfig';


import { DtpsManager } from 'dtps/DtpsManager';

