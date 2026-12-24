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

export class SimConfig_setMaxRetriesPerPackage extends Command<void> {
    gemId: number;

    maxRetriesPerPackage: number;

    public constructor(gemId: number, maxRetriesPerPackage: number) {
        super("dtps.commands.SimConfig_setMaxRetriesPerPackage");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.maxRetriesPerPackage === undefined) { this.maxRetriesPerPackage = null; }
        this.gemId = gemId;
        this.maxRetriesPerPackage = maxRetriesPerPackage;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_maxRetriesPerPackage to " + this.maxRetriesPerPackage + " on simConfig " + this.gemId, LogUtil.getLoggerName());
        const simConfigOpt: (SimConfig | null) = await DtpsManager.simConfigOpt(this.gemId);
        if ((simConfigOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simConfigOpt).setMaxRetriesPerPackage$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.maxRetriesPerPackage, NotificationScope.LOCAL);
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

    public getMaxRetriesPerPackage(): number {
        return this.maxRetriesPerPackage;
    }
}
SimConfig_setMaxRetriesPerPackage["__class"] = "dtps.commands.SimConfig_setMaxRetriesPerPackage";




import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';


import { SimConfig } from 'dtps/SimConfig';


import { DtpsManager } from 'dtps/DtpsManager';

