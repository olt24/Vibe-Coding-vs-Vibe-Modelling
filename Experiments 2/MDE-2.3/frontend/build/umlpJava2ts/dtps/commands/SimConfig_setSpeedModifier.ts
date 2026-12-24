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

export class SimConfig_setSpeedModifier extends Command<void> {
    gemId: number;

    speedModifier: number;

    public constructor(gemId: number, speedModifier: number) {
        super("dtps.commands.SimConfig_setSpeedModifier");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.speedModifier === undefined) { this.speedModifier = null; }
        this.gemId = gemId;
        this.speedModifier = speedModifier;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_speedModifier to " + this.speedModifier + " on simConfig " + this.gemId, LogUtil.getLoggerName());
        const simConfigOpt: (SimConfig | null) = await DtpsManager.simConfigOpt(this.gemId);
        if ((simConfigOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simConfigOpt).setSpeedModifier$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.speedModifier, NotificationScope.LOCAL);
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

    public getSpeedModifier(): number {
        return this.speedModifier;
    }
}
SimConfig_setSpeedModifier["__class"] = "dtps.commands.SimConfig_setSpeedModifier";




import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';


import { SimConfig } from 'dtps/SimConfig';


import { DtpsManager } from 'dtps/DtpsManager';

