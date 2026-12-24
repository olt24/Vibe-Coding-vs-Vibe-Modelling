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

export class SimHighBay_setConfig extends Command<void> {
    gemId: number;

    configGemId: number;

    public constructor(gemId: number, configGemId: number) {
        super("dtps.commands.SimHighBay_setConfig");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.configGemId === undefined) { this.configGemId = 0; }
        this.gemId = gemId;
        this.configGemId = configGemId;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_config to " + this.configGemId + " on simHighBay " + this.gemId, LogUtil.getLoggerName());
        const simHighBayOpt: (SimHighBay | null) = await DtpsManager.simHighBayOpt(this.gemId);
        if ((simHighBayOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simHighBayOpt).setConfigGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope((await DtpsManager.createSimConfigGem(this.configGemId)), NotificationScope.LOCAL);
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
        const ap1: SimHighBayAccessPolicy = new SimHighBayAccessPolicy();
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
SimHighBay_setConfig["__class"] = "dtps.commands.SimHighBay_setConfig";




import { SimHighBayAccessPolicy } from 'dtps/SimHighBayAccessPolicy';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';


import { SimConfig } from 'dtps/SimConfig';


import { DtpsManager } from 'dtps/DtpsManager';

