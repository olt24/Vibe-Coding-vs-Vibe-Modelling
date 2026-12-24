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

export class SimMultiProcessing_setConfig extends Command<void> {
    gemId: number;

    configGemId: number;

    public constructor(gemId: number, configGemId: number) {
        super("dtps.commands.SimMultiProcessing_setConfig");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.configGemId === undefined) { this.configGemId = 0; }
        this.gemId = gemId;
        this.configGemId = configGemId;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_config to " + this.configGemId + " on simMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const simMultiProcessingOpt: (SimMultiProcessing | null) = await DtpsManager.simMultiProcessingOpt(this.gemId);
        if ((simMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMultiProcessingOpt).setConfigGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope((await DtpsManager.createSimConfigGem(this.configGemId)), NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public getEffectedGemIds(): Array<number> {
        return [this.gemId, this.configGemId];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap1: SimMultiProcessingAccessPolicy = new SimMultiProcessingAccessPolicy();
        const ap2: SimConfigAccessPolicy = new SimConfigAccessPolicy();
        return ap1.checkUpdatePermission(this) && ap2.checkUpdatePermission(this);
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getConfigGemId(): number {
        return this.configGemId;
    }
}
SimMultiProcessing_setConfig["__class"] = "dtps.commands.SimMultiProcessing_setConfig";




import { SimMultiProcessingAccessPolicy } from 'dtps/SimMultiProcessingAccessPolicy';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';


import { SimConfig } from 'dtps/SimConfig';


import { DtpsManager } from 'dtps/DtpsManager';

